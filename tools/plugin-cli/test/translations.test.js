import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { headerFor } from '../src/header.js';
import { scratchDir } from '../src/scratch-dir.js';
import { unsaidTranslations } from '../src/translations.js';
import { validateManifest } from '../src/manifest.js';

const cli = fileURLToPath(new URL('../src/cli.js', import.meta.url));

const manifest = (translations) => ({
  kind: 'content-source',
  id: 'says',
  name: 'Says',
  version: '1.0.0',
  contractVersion: 21,
  provides: 'source-type',
  allowedHosts: [],
  configSchema: [
    { id: 'serverUrl', label: 'Server URL', type: 'url', placeholder: 'Your server' },
    { id: 'dialect', label: 'Format', type: 'choice', options: [{ id: 'auto', label: 'Automatic' }] },
  ],
  translations,
});

const code = [
  "const REFUSED_MESSAGE = 'Check the server\\'s password.';",
  'const DOWN_MESSAGE = "The server said \\"no\\".";',
  'export default {',
  '  async getCategories() { throw yonto.error.unauthenticated(REFUSED_MESSAGE); },',
  '  async getMediaList() { throw yonto.error.unavailable(DOWN_MESSAGE); },',
  '  async getMediaDetail(id) { throw yonto.error.notFound(id); },',
  '  async search() { return []; },',
  '};',
].join('\n');

const sources = (m) => ({ 'says-plugin.js': headerFor(m) + code });

test('every word a manifest translates is one the plugin says, in its form or as a literal however it is quoted', () => {
  const said = manifest({
    'Server URL': { zh: '服务器地址' },
    'Your server': { zh: '您的服务器' },
    Automatic: { zh: '自动' },
    "Check the server's password.": { zh: '请检查服务器的密码。' },
    'The server said "no".': { zh: '服务器说“不”。' },
  });

  assert.deepEqual(unsaidTranslations(said, sources(said)), []);
});

test('a translation of words the plugin no longer says is named, though the header and a comment still spell them', () => {
  const stale = manifest({ 'Server address': { zh: '服务器地址' }, 'Check the password.': { zh: '请检查密码。' } });
  const commented = { 'says-plugin.js': `${headerFor(stale)}// Was 'Check the password.'\n${code}` };

  assert.deepEqual(unsaidTranslations(stale, commented), ['Server address', 'Check the password.']);
});

test('the schema takes a language and a script as a tag, and refuses anything else or an empty translation', () => {
  assert.equal(validateManifest(manifest({ 'Server URL': { zh: '服务器地址', 'zh-Hant': '伺服器位址', es: 'URL del servidor' } })).valid, true);
  assert.equal(validateManifest(manifest({ 'Server URL': { zh_CN: '服务器地址' } })).valid, false);
  assert.equal(validateManifest(manifest({ 'Server URL': { 'zh-hant': '伺服器位址' } })).valid, false);
  assert.equal(validateManifest(manifest({ 'Server URL': { zh: '' } })).valid, false);
  assert.equal(validateManifest(manifest({ 'Server URL': {} })).valid, false);
});

test('lint refuses a translation of words the plugin never says, and names them', () => {
  const dir = join(scratchDir('lp-'), 'says');
  mkdirSync(dir, { recursive: true });
  const stale = manifest({ 'Server URL': { zh: '服务器地址' }, 'Check the password.': { zh: '请检查密码。' } });
  writeFileSync(join(dir, 'says-plugin.js'), headerFor(stale) + code);

  assert.throws(
    () => execFileSync('node', [cli, 'lint', dir], { encoding: 'utf8', stdio: 'pipe' }),
    (error) => {
      assert.match(error.stderr, /MANIFEST_INVALID\s+translations names words this plugin never says: "Check the password\."/);
      assert.doesNotMatch(error.stderr, /"Server URL"/);
      return true;
    },
  );
});
