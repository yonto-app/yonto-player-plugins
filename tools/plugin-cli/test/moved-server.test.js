import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { loadManifest } from '../src/manifest.js';
import { createHost } from '../src/host/index.js';
import { createEngine } from '../src/engines/quickjs.js';
import { Code } from '../src/errors.js';
import { scratchDir } from '../src/scratch-dir.js';
import { withoutEmbyClient } from './emby-client.js';

// a server that answers from another address, `http` sent on to `https` or a path put in
// front, turned the sign-in into a GET with no body when the host followed it, and both servers answer that with 401,
// so the right password read as the wrong one. The plugins follow such a server themselves and go there from then on.

const SERVERS = [
  { id: 'jellyfin', prefix: '' },
  { id: 'emby', prefix: '/emby' },
];

const TOKEN = 'token';
const PASSWORD = 'hunter2';

function body(value) {
  return Buffer.from(JSON.stringify(value), 'utf8').toString('base64');
}

const info = { status: 200, headers: {}, bodyBase64: body({ ServerName: 'home', Id: 'server-id', Version: '10.10.0' }) };
const loginOk = { status: 200, headers: {}, bodyBase64: body({ AccessToken: TOKEN, User: { Id: 'user' } }) };
const viewsOk = { status: 200, headers: {}, bodyBase64: body({ Items: [{ Id: 'lib', Name: 'Films', CollectionType: 'movies' }] }) };
const refused = { status: 401, headers: {}, bodyBase64: Buffer.from('Access token is invalid or expired.').toString('base64') };

/**
 * A media server at [at], and in front of it [moves]: each origin and path prefix there answers every request with
 * [status] and a `Location` of the same path and query under the address it names. The server refuses a sign-in that
 * is not a POST carrying the password, and a call without its token, as Emby and Jellyfin do.
 */
function moved(at, moves, status = 301) {
  return {
    calls: [],
    async request(req) {
      this.calls.push(withoutEmbyClient(req));
      const from = req.url.startsWith(at) ? undefined : Object.keys(moves).find((address) => req.url.startsWith(address));
      if (from) return { status, headers: { location: `${moves[from]}${req.url.slice(from.length)}` }, bodyBase64: body({}) };
      if (!req.url.startsWith(at)) throw new Error(`connect refused: ${req.url}`);
      if (req.url.includes('/System/Info/Public')) return info;
      if (req.url.includes('AuthenticateByName')) {
        return req.method === 'POST' && JSON.parse(req.body || '{}').Pw === PASSWORD ? loginOk : refused;
      }
      const token = req.headers['X-Emby-Token'] ?? req.headers.Authorization ?? '';
      if (!token.includes(TOKEN)) return refused;
      if (req.url.includes('/Views')) return viewsOk;
      return { status: 404, headers: {}, bodyBase64: body({}) };
    },
    asked() {
      return this.calls.filter((c) => !c.url.includes('IncludeItemTypes=BoxSet')).map((c) => `${c.method} ${c.url}`);
    },
  };
}

function engineFor(server, serverUrl, transport, storeDir = scratchDir(`lp-${server.id}-moved-`)) {
  const dir = fileURLToPath(new URL(`../../../plugins/${server.id}/`, import.meta.url));
  const config = { serverUrl, username: 'demo', password: PASSWORD };
  const host = createHost({ manifest: loadManifest(dir), config, transport, storeDir, pluginDir: dir });
  return createEngine({ dir, host });
}

for (const server of SERVERS) {
  const p = server.prefix;

  for (const status of [301, 302]) {
    test(`${server.id}: a server sending http on to https with ${status} signs in with the password, and the token goes there`, async () => {
      const transport = moved('https://media.test', { 'http://media.test:80': 'https://media.test' }, status);

      const categories = await engineFor(server, 'http://media.test:80', transport).call('getCategories', []);

      assert.deepEqual(categories.map((c) => c.id), ['lib']);
      assert.deepEqual(transport.asked(), [
        `POST http://media.test:80${p}/Users/AuthenticateByName`,
        `POST https://media.test${p}/Users/AuthenticateByName`,
        `GET https://media.test${p}/Users/user/Views`,
      ]);
    });
  }

  test(`${server.id}: a server moved under a path keeps the path, and each call its own query`, async () => {
    const transport = moved('http://media.test:8080/media', { [`http://media.test:8080${p}`]: `http://media.test:8080/media${p}` }, 302);

    await engineFor(server, 'http://media.test:8080', transport).call('getCategories', []);

    const lists = transport.calls.find((c) => c.url.includes('IncludeItemTypes=BoxSet'));
    assert.ok(lists.url.startsWith(`http://media.test:8080/media${p}/Users/user/Items?Recursive=true&IncludeItemTypes=BoxSet`), lists.url);
  });

  test(`${server.id}: where the server moved to is remembered, so a later runtime goes straight there`, async () => {
    const storeDir = scratchDir(`lp-${server.id}-moved-`);
    const moves = { 'http://media.test:80': 'https://media.test' };
    await engineFor(server, 'http://media.test:80', moved('https://media.test', moves), storeDir).call('getCategories', []);
    const later = moved('https://media.test', moves);

    await engineFor(server, 'http://media.test:80', later, storeDir).call('getSourceName', []);

    assert.deepEqual(later.asked(), [`GET https://media.test${p}/System/Info/Public`]);
  });

  test(`${server.id}: an address with no port that moves is found where it answers, its probe followed`, async () => {
    const transport = moved('https://media.test', { 'http://media.test': 'https://media.test' });

    await engineFor(server, 'http://media.test', transport).call('getCategories', []);

    const after = transport.asked().filter((call) => !call.includes('/System/Info/Public'));
    assert.deepEqual(after, [`POST https://media.test${p}/Users/AuthenticateByName`, `GET https://media.test${p}/Users/user/Views`]);
  });

  for (const status of [301, 302, 307, 308]) {
    test(`${server.id}: a move from https to plain http with ${status} is not followed with the password`, async () => {
      const transport = moved('http://media.test', { 'https://media.test': 'http://media.test' }, status);

      await assert.rejects(() => engineFor(server, 'https://media.test', transport).call('getCategories', []),
        (error) => error.code === Code.UNAVAILABLE);

      assert.deepEqual(transport.calls.filter((c) => c.url.startsWith('http://')).map((c) => c.url), []);
    });
  }

  test(`${server.id}: a server that keeps moving is followed only so far`, async () => {
    const transport = moved('https://nowhere.test', {
      'http://media.test:8080': 'http://media.test:8081',
      'http://media.test:8081': 'http://media.test:8080',
    });

    await assert.rejects(() => engineFor(server, 'http://media.test:8080', transport).call('getCategories', []));

    assert.ok(transport.calls.length < 40, `${transport.calls.length} requests`);
  });

  test(`${server.id}: a move to another host is not taken as the server's address`, async () => {
    const storeDir = scratchDir(`lp-${server.id}-moved-`);
    const transport = moved('https://elsewhere.test', { 'http://media.test:80': 'https://elsewhere.test' });
    await assert.rejects(() => engineFor(server, 'http://media.test:80', transport, storeDir).call('getCategories', []));
    const later = moved('http://media.test:80', {});

    await engineFor(server, 'http://media.test:80', later, storeDir).call('getCategories', []);

    assert.ok(later.calls.every((c) => c.url.startsWith('http://media.test:80/')), later.asked().join('\n'));
  });
}
