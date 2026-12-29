import { readFileSync } from 'node:fs';
import { Ajv2020 } from 'ajv/dist/2020.js';

const schemaPath = new URL('../../../contracts/content-source.schema.json', import.meta.url);
const schema = JSON.parse(readFileSync(schemaPath, 'utf8'));

export const METHODS = [
  'getCategories', 'getFilters', 'getMediaList',
  'getMediaDetail', 'search', 'getRecommendations', 'checkHealth', 'getImageHeaders',
  'onImageHeadersRefused',
  // Its argument comes out of another step's answer — a `track` off a `getMediaDetail` —
  // and `doctor` walks this list in order, so it has to sit after that one.
  'getStream',
  // No version of its own either: `browsesFolders` says a plugin has it, and an older app never asks.
  'getFolder',
  // Exported methods of contract 23. `doctor` calls the two readers and never the writer, and
  // `getSubSources` stays last for the reason below.
  'getContinueWatching', 'reportPlayback', 'setPlayed',
  // No version of its own: an older app never asks, and names an unnamed source as it always did.
  'getSourceName',
  // Last, though it reads like a thing to ask first: `doctor` walks this list in order, and
  // `activeId` is the library a source *is reading* rather than the one it means to try.
  // Asked before anything had been read, it named the site a walk was about to start from —
  // and against the real 仓 that is 👒┃小胡┃资源┃, which does not answer, printed above four
  // steps that all came from 索尼. The app asks in this order for the same reason.
  'getSubSources',
];

/**
 * Which of those a host may find absent and carry on, read from the record rather than
 * written here — `conformance/optional-methods.json`, which `PluginOptionalMethodsTest`
 * holds the device to. Beside [METHODS] because `lint` and `doctor` both need it and a
 * third copy is how the second one drifted.
 *
 * Everything not in it is a method the app calls with nothing to fall back on.
 */
export const OPTIONAL_METHODS = new Set(
  JSON.parse(readFileSync(new URL('../conformance/optional-methods.json', import.meta.url), 'utf8')),
);

/**
 * Parts of the contract that are neither a host function a plugin calls nor a method it
 * exports: a manifest declares them, and a host answers them.
 *
 * `cookieLogin.hostHeld` is a `cookieLogin` capability with no `writesTo` — the session
 * belongs to the host, which attaches it to the capability's own site
 *. A plugin declaring one on an app from before that arrived runs
 * logged out and says nothing, so it is recorded in `contracts/contract-versions.json`
 * beside the functions and the methods, and a manifest has to declare the version.
 *
 * `catalogsAreRemote` is the same shape: it says `getSubSources` may have
 * to read a document before it can answer, and an app from before it arrived drops the key
 * and asks on the dialog's opening frame with nothing to show for the wait.
 *
 * `runsFetchedCode` is the same shape again and the one this scan can least check: code a
 * plugin downloads at run time is not in the source being read, so there is nothing here to
 * find and the declaration is the whole of the evidence. What the version buys is a line on
 * the install dialog, and an app from before it arrived drops the key and shows a dialog
 * that says less than the truth — which is why it is a version and not a silent field.
 *
 * `playbackTokens` is the last, and the one whose absence is loudest. It says this
 * source may answer an option carrying a `pan` or a `track` instead of a `stream`, and
 * nothing in the source says so — a `pan` is not a call and not an export. An app from
 * before it arrived decodes such an option with `stream` required and fails the whole
 * title rather than one row, which is why it is a floor rather than a key to drop.
 *
 * `browserCheck` is a site where the plugin may send the viewer to pass a browser check. An
 * app from before it arrived drops the capability and reads the plugin's `CHALLENGED` as a
 * method that threw, a generic error where a way back should be — which is why it is a floor.
 *
 * `linkLogin` is a sign-in the host runs and holds, whose credential never appears in the
 * plugin's code; an app from before it arrived drops the capability and runs the source signed
 * out with nothing to press, so it is a floor too.
 *
 * Keyed rather than positional. These are read by name from two files, and the first of
 * them used to be reached by destructuring the array's head — which is a lookup that keeps
 * working, wrongly, the day somebody sorts the list.
 */
export const MANIFEST_FACTS = {
  HOST_HELD_LOGIN: 'cookieLogin.hostHeld',
  CATALOGS_ARE_REMOTE: 'catalogsAreRemote',
  RUNS_FETCHED_CODE: 'runsFetchedCode',
  PLAYBACK_TOKENS: 'playbackTokens',
  BROWSER_CHECK: 'browserCheck',
  LINK_LOGIN: 'linkLogin',
  PARALLEL_CALLS: 'parallelCalls',
  BROWSES_FOLDERS: 'browsesFolders',
};

/**
 * Parts of the contract that live in a method's answer: nothing in a plugin's source or
 * manifest says it uses one, so `lint` can only say a plugin may, from what it exports.
 *
 * `getFilters.init` is a filter group naming the option it is already on (contract 13). An
 * older app ignores it and shows "All" over a listing that is not, which is today's
 * behaviour rather than a new failure.
 *
 * `stream.live` (contract 22) is on a stream, which both `getMediaDetail` and `getStream` answer
 * with, so it is keyed by `getMediaDetail`, the one every plugin exports. An older app drops it
 * and plays the stream as a title with a length, which is what it always did.
 *
 * `played` (contract 23) stands for the read fields on a summary, a detail and a playback option
 * (`played`, `position`, `playedAt`) and the option's `id`: a plugin that sends one sends the
 * rest. `stream.subtitles` (contract 23) is on a stream, keyed by `getMediaDetail` like `live`.
 * `stream.segments` (contract 24) is keyed the same way, and a playback option's `episode` (contract 25) by
 * `getMediaDetail` too. An older app drops them and shows what it always did.
 * `stream.session` (contract 26) too, and a host that reads it hands it back as `reportPlayback`'s
 * `session`; an older app drops it and reports as it always did. A playback option's `video`
 * (contract 27), what its copy is, is one more: an older app drops it and says nothing of the format.
 *
 * `getCategories.home` (contract 30) is a category saying it is not for Home. An older app drops
 * it and makes a shelf of it. A title's `credits` (contract 31) is one more on `getMediaDetail`: an
 * older app drops it and shows only what the online lookup found. A playback option's `audio` and its
 * `video.codec` (contract 32) are two more: an older app drops them and says the copy's size and range alone.
 * A playback option's `about` (contract 33), its episode's still, title and plot, is one more: an older app drops it
 * and draws the episode's number in place of its still. Its `preview` (contract 34), a copy of the episode's video a
 * frame may be read from with no playback session, is one more: an older app drops it and draws the number.
 * A filter group's or option's `meaning` (contract 35) names one the app words in the viewer's language: an older app
 * drops it and shows the group's own `name`. A category's `meaning` (contract 38) is the same for a category: an older
 * app drops it and shows the category's own `name`.
 */
export const RESULT_FIELDS = {
  FILTER_INIT: 'getFilters.init',
  FILTER_MEANING: 'getFilters.meaning',
  STREAM_LIVE: 'getMediaDetail.stream.live',
  PLAYED: 'getMediaDetail.played',
  STREAM_SUBTITLES: 'getMediaDetail.stream.subtitles',
  STREAM_SEGMENTS: 'getMediaDetail.stream.segments',
  EPISODE: 'getMediaDetail.episode',
  STREAM_SESSION: 'getMediaDetail.stream.session',
  VIDEO: 'getMediaDetail.video',
  CATEGORY_HOME: 'getCategories.home',
  CREDITS: 'getMediaDetail.credits',
  AUDIO: 'getMediaDetail.audio',
  VIDEO_CODEC: 'getMediaDetail.video.codec',
  ABOUT: 'getMediaDetail.about',
  PREVIEW: 'getMediaDetail.preview',
  CATEGORY_MEANING: 'getCategories.meaning',
};

const ajv = new Ajv2020({ allErrors: true, strict: false });
const validators = Object.fromEntries(
  METHODS.map((method) => [method, ajv.compile({ $defs: schema.$defs, ...schema.properties[method] })]),
);

export function validateResult(method, value) {
  const validate = validators[method];
  if (!validate(value)) {
    const errors = validate.errors.map((e) => ({
      path: e.instancePath || '/',
      message: `${e.instancePath || '/'} ${e.message}` +
        (e.params?.missingProperty ? `: ${e.params.missingProperty}` : ''),
    }));
    return { valid: false, errors };
  }
  const errors = method === 'getFilters' ? unofferedInits(value) : [];
  return { valid: errors.length === 0, errors };
}

// What the schema cannot say: an `init` names one of its own group's options.
function unofferedInits(groups) {
  return groups.flatMap((group, index) => {
    if (group.init === undefined || group.options.some((option) => option.id === group.init)) return [];
    const path = `/${index}/init`;
    return [{ path, message: `${path} ${JSON.stringify(group.init)} is not one of this group's option ids` }];
  });
}

/**
 * The titles in a listing, whichever shape it came in.
 *
 * `getMediaList` may answer a bare array or `{ items, nextCursor }` — a source whose API
 * hands out an opaque token cannot be paged by number — so everything that reads a
 * listing reads it through here rather than assuming an array.
 */
export function itemsOf(result) {
  if (Array.isArray(result)) return result;
  return Array.isArray(result?.items) ? result.items : [];
}

/** What a listing says the next page starts at, or null. */
export function cursorOf(result) {
  const cursor = Array.isArray(result) ? null : result?.nextCursor;
  return typeof cursor === 'string' && cursor.trim() !== '' ? cursor : null;
}

// Which methods are suspicious when they answer with nothing. getFilters and
// getRecommendations are legitimately empty on plenty of sources; the rest are not.
const EMPTY_IS_A_FAILURE = new Set(['getCategories', 'getMediaList', 'search']);

export function isEmptyResult(method, value) {
  if (method === 'getMediaDetail') return (value?.playbackOptions ?? []).length === 0;
  // A source that exports this and offers nothing has handed a television an empty picker,
  // which is a defect rather than a library with no parts — such a source exports nothing.
  if (method === 'getSubSources') return (value?.items ?? []).length === 0;
  if (!EMPTY_IS_A_FAILURE.has(method)) return false;
  if (method === 'getMediaList') return itemsOf(value).length === 0;
  return Array.isArray(value) && value.length === 0;
}
