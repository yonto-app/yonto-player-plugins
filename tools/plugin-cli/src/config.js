import { Code, PluginError } from './errors.js';
import { hostOf } from './hostname.js';
import { FIELD_TYPE_CHOICE, FIELD_TYPE_URL } from './manifest.js';

const FIELD_TYPE_BOOL = 'bool';
const FIELD_TYPE_SECRET = 'secret';

/**
 * What a plugin reads as `yonto.config` for a form's answers: `PluginConfigForm.validate`
 * on a device, field by field in the same order of steps, and held to the same record
 *.
 *
 * Walked over the declared fields rather than the answers, as the device does, so a key no
 * field declares reaches a plugin nowhere and a bool nobody touched is still `'false'`. Every
 * answer but a `secret` is trimmed, since a password may start or end with a space, and a blank
 * one is left out entirely, so a plugin reading `yonto.config.x || FALLBACK` gets its fallback
 * on both hosts and `'x' in yonto.config` says the same thing on both. A required field left
 * unanswered is not this function's to refuse; `hostAndEngine` does that before a plugin runs.
 */
export function configOf(configSchema, values) {
  const config = {};
  for (const field of configSchema) {
    const answer = normalized(field, Object.hasOwn(values, field.id) ? values[field.id] : '');
    const value = answer.trim();
    if (value === '') continue;
    if (field.type === FIELD_TYPE_SECRET) config[field.id] = answer;
    else if (field.type === FIELD_TYPE_URL) config[field.id] = sourceUrl(field, value);
    else config[field.id] = value;
  }
  return config;
}

/** A bool is one of two words and a choice an option the field still offers, as on a device. */
function normalized(field, value) {
  if (field.type === FIELD_TYPE_BOOL) return value.trim() === 'true' ? 'true' : 'false';
  // A renamed option leaves a saved answer naming one that is gone, and the device blanks it
  // rather than hand a plugin a value its own manifest no longer offers.
  if (field.type === FIELD_TYPE_CHOICE) {
    return (field.options ?? []).some((option) => option.id === value.trim()) ? value.trim() : '';
  }
  return value;
}

/**
 * A `url` the way `SourceUrl.normalize` saves it under the field's `defaultPort`, `defaultScheme` and `stripFrom`:
 * a mangled `http:/` mended, a scheme filled in when it was left off (`http` with a port, for a field with a usual
 * port, which is added too, and for a host on the viewer's network, `https` for any other name), the path's doubled
 * and trailing slashes dropped, and the path cut at a `stripFrom` segment, with its query and fragment. One that names
 * no host the gate would recognise is refused, as the form refuses to save it, rather than handed to a plugin a
 * television could never have run with it.
 */
function sourceUrl(field, trimmed) {
  const url = normalizedAddress(trimmed, field);
  if (url === null || hostOf(url) === null) {
    throw new PluginError(Code.CONFIG_INVALID,
      `${field.id} is not an address a television would save: ${trimmed}`, { id: field.id });
  }
  return url;
}

const TYPED_SCHEME = /^(https?)(?::\/*|\/\/)/i;
// Kotlin's `canParseAsIpAddress`, character for character.
const IP_ADDRESS = /^(?:[0-9a-fA-F]*:[0-9a-fA-F:.]*|[\d.]+)$/;
const LOCAL_SUFFIXES = ['.local', '.lan', '.home', '.internal', '.localdomain', '.home.arpa'];

function normalizedAddress(text, { defaultPort, defaultScheme, stripFrom = [] }) {
  const prefix = TYPED_SCHEME.exec(text);
  if (prefix === null && text.includes('://')) return null;
  const rest = prefix ? text.slice(prefix[0].length) : text;
  const pathAt = rest.search(/[/?#]/) === -1 ? rest.length : rest.search(/[/?#]/);
  const tailFrom = rest.slice(pathAt).search(/[?#]/);
  const tailAt = tailFrom === -1 ? rest.length : pathAt + tailFrom;
  const authority = rest.slice(0, pathAt);
  const at = authority.lastIndexOf('@');
  const login = at === -1 ? '' : authority.slice(0, at + 1);
  const hostPort = authority.slice(at + 1);
  const colon = hostPort.lastIndexOf(':');
  const portAt = colon > hostPort.lastIndexOf(']') ? colon : -1;
  let port = null;
  if (portAt !== -1) {
    if (!/^\d+$/.test(hostPort.slice(portAt + 1))) return null;
    port = Number(hostPort.slice(portAt + 1));
    if (port < 1 || port > 65535) return null;
  }
  const host = portAt === -1 ? hostPort : hostPort.slice(0, portAt);
  if (host === '') return null;

  const segments = rest.slice(pathAt, tailAt).split('/').filter((segment) => segment !== '');
  const cutAt = segments.findIndex((segment) => stripFrom.some((cut) => cut.toLowerCase() === segment.toLowerCase()));
  const path = (cutAt === -1 ? segments : segments.slice(0, cutAt)).map((segment) => `/${segment}`).join('');
  const tail = cutAt === -1 ? rest.slice(tailAt) : '';

  const typedScheme = prefix ? prefix[1].toLowerCase() : null;
  const local = host.startsWith('[') || IP_ADDRESS.test(host) || !host.includes('.')
    || LOCAL_SUFFIXES.some((suffix) => host.toLowerCase().endsWith(suffix));
  let scheme = typedScheme;
  if (scheme === null) {
    if (port === 443) scheme = 'https';
    else if (defaultScheme !== undefined) scheme = defaultScheme;
    else scheme = port !== null || local ? 'http' : 'https';
  }
  const shownPort = port ?? (typedScheme === null && local ? defaultPort ?? null : null);
  return `${scheme}://${login}${host}${shownPort === null ? '' : `:${shownPort}`}${path}${tail}`;
}
