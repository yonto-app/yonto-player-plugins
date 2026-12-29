import { test } from 'node:test';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadManifest } from '../src/manifest.js';
import { createHost, hostIdentityOf } from '../src/host/index.js';
import { createStore } from '../src/host/store.js';
import { createReplayTransport } from '../src/transport/replay.js';
import { createEngine } from '../src/engines/quickjs.js';
import { Code, PluginError } from '../src/errors.js';
import { scratchDir } from '../src/scratch-dir.js';
import { withoutEmbyClient } from './emby-client.js';

// Two halves: the fixtures recorded from a real Emby 4.10 (plugins/emby/AGENTS.md says which),
// replayed, for what the plugin asks and makes of the answers; and a scripted server for the
// sign-in, where what matters is how often a login is spent.
const dir = fileURLToPath(new URL('../../../plugins/emby/', import.meta.url));
const RECORDED = JSON.parse(readFileSync(join(dir, 'doctor.json'), 'utf8'));
const MOVIES = '3';
const SHOWS = '5';
const SERIES = '11';

function hostFor(config, transport, storeDir = scratchDir('lp-emby-'), app = undefined) {
  const host = createHost({ manifest: loadManifest(dir), config, transport, storeDir, pluginDir: dir, app });
  return { engine: createEngine({ dir, host }), requests: host.requests, yonto: host.yonto, logs: host.logs };
}

function replayed() {
  return hostFor(RECORDED, createReplayTransport({ dir: join(dir, 'fixtures'), identity: hostIdentityOf(dir, loadManifest(dir)) }));
}

test('only movie and tv show libraries become categories, with the server\'s collections and playlists after them', async () => {
  const categories = await replayed().engine.call('getCategories', []);

  assert.deepEqual(categories.map((c) => c.id), [MOVIES, SHOWS, 'collections', 'playlists']);
  assert.deepEqual(categories.slice(2), [
    { id: 'collections', name: 'Collections', meaning: 'collections', home: false },
    { id: 'playlists', name: 'Playlists', meaning: 'playlists', home: false },
  ]);
});

test('genres and years come from their own endpoints, since Emby has no /Items/Filters', async () => {
  const { engine, requests } = replayed();
  const filters = await engine.call('getFilters', [MOVIES]);

  assert.deepEqual(filters.map((f) => f.id), ['type', 'genre', 'year', 'sort']);
  assert.deepEqual(filters[1].options.map((o) => o.id), ['Documentary', 'Drama', 'Science Fiction']);
  assert.deepEqual(filters[2].options.map((o) => o.id), ['2014', '2010']);
  assert.deepEqual(filters[3].options.map((o) => o.id), ['added', 'title', 'year', 'rating']);
  assert.equal(filters[3].init, 'added');
  assert.deepEqual(filters.map((f) => f.meaning), ['type', 'genre', 'year', 'sort']);
  assert.deepEqual(filters[0].options.map((o) => o.meaning), ['movies', 'series']);
  assert.deepEqual(filters[3].options.map((o) => o.meaning), ['recentlyAdded', 'title', 'year', 'rating']);
  assert.deepEqual(requests.map((r) => r.url.split('?')[0].split('/emby/')[1]).sort(), ['Genres', 'Years']);
});

test('a listing names the fields a summary reads, and no more', async () => {
  const { engine, requests } = replayed();
  const listed = await engine.call('getMediaList', [MOVIES, { page: 1, filters: {} }]);

  const { url } = requests[0];
  assert.ok(url.includes('Fields=ProductionYear%2COfficialRating%2CProviderIds'), url);
  assert.ok(!url.includes('Overview') && !url.includes('Genres'), url);
  // Emby leaves both out of a listing unless asked.
  const pattern = listed.find((item) => item.title === 'Test Pattern');
  assert.equal(pattern.year, '2010');
  assert.equal(pattern.rating, 'PG');
});

test('a title the server matched carries its database ids, and one it did not carries none', async () => {
  const { engine } = replayed();
  const listed = await engine.call('getMediaList', [MOVIES, { page: 1, filters: {} }]);

  assert.deepEqual(listed.find((item) => item.title === 'Test Pattern').ids, { tmdb: '9001', imdb: 'tt9000001' });

  const shows = await engine.call('getMediaList', [SHOWS, { page: 1, filters: {} }]);
  assert.equal(shows.find((item) => item.title === 'Pioneer Clips').ids, undefined);

  const detail = await engine.call('getMediaDetail', ['9']);
  assert.deepEqual(detail.ids, { tmdb: '9002', imdb: 'tt9000002' });
});

test('search sends SearchTerm', async () => {
  const { engine, requests } = replayed();
  const found = await engine.call('search', ['pattern']);

  assert.ok(requests[0].url.includes('SearchTerm=pattern'), requests[0].url);
  assert.deepEqual(found.map((f) => f.title), ['Test Pattern']);
});

test('a series plays each episode as a track redeemed directly, with the token in a header and in no url', async () => {
  const { engine, requests } = replayed();
  const detail = await engine.call('getMediaDetail', [SERIES]);

  assert.equal(detail.type, 'SERIES');
  assert.deepEqual(detail.genres, ['Drama', 'Science Fiction']);
  assert.deepEqual(detail.playbackOptions.map((o) => o.label),
    ['S1E01 · Pioneer Clips - S01E01', 'S1E02 · Pioneer Clips - S01E02']);
  assert.deepEqual(detail.playbackOptions.map((o) => [o.season, o.episode]), [[1, 1], [1, 2]]);
  assert.deepEqual(detail.playbackOptions.map((o) => o.track), ['13', '14']);
  const stream = await engine.call('getStream', ['13']);
  // The source's own id, never the item's, which Emby answers 400 to.
  assert.equal(stream.url, `${RECORDED.serverUrl}/emby/Videos/13/stream?Static=true&MediaSourceId=mediasource_13`);
  assert.deepEqual(stream.headers, { 'X-Emby-Token': RECORDED.apiKey, 'User-Agent': 'Yonto Player/0.1.0' });

  for (const request of requests) {
    assert.equal(request.requestHeaders['X-Emby-Token'], RECORDED.apiKey);
    assert.ok(request.url.startsWith(`${RECORDED.serverUrl}/emby/`), request.url);
  }
  const urls = [...requests.map((r) => r.url), detail.posterUrl, detail.backdropUrl, stream.url];
  assert.ok(urls.every((u) => !u.includes(RECORDED.apiKey)), 'the key rides in no url');
});

// A track, redeemed on Play, because what the server sends is for one play on one device and a
// detail is cached and kept.
test('a film is one Play option, a track the direct-play endpoint redeems when no device is named', async () => {
  const { engine, requests } = replayed();
  const detail = await engine.call('getMediaDetail', ['9']);

  // As recorded: a 320x240 H.264 test clip with mono AAC, which Emby calls SDR.
  assert.deepEqual(detail.playbackOptions, [{ label: 'Play', id: '9', track: '9', video: { width: 320, height: 240, range: 'sdr', codec: 'h264' }, audio: { codec: 'aac', channels: 1 } }]);
  const stream = await engine.call('getStream', ['9']);
  assert.equal(stream.url, `${RECORDED.serverUrl}/emby/Videos/9/stream?Static=true&MediaSourceId=mediasource_9`);
  assert.equal(stream.session, undefined);
  assert.equal(requests.some((r) => r.url.includes('PlaybackInfo') || r.url.includes('Registrations')), false);
});

test('a film offers its text subtitle files, a format the host cannot play asked for as SubRip', async () => {
  const stream = await replayed().engine.call('getStream', ['9']);
  const subtitles = `${RECORDED.serverUrl}/emby/Videos/9/mediasource_9/Subtitles`;

  // The PGS file is a picture and the MOV_TEXT track is inside the video, so neither is offered.
  assert.deepEqual(stream.subtitles, [
    { url: `${subtitles}/2/Stream.srt`, label: 'English', language: 'en', mimeType: 'application/x-subrip', forced: false, default: true },
    { url: `${subtitles}/3/Stream.srt`, label: 'Korean', language: 'ko', mimeType: 'application/x-subrip', forced: false, default: false },
  ]);
});

test('an episode offers its own subtitle files when played, under its own media source, and the listing asks for none', async () => {
  const { engine, requests } = replayed();
  await engine.call('getMediaDetail', [SERIES]);
  const stream = await engine.call('getStream', ['13']);

  // The listing asks for each episode's size and never its media sources, which would weigh every open of the show.
  assert.ok(requests[1].url.includes('Fields=Width%2CHeight%2COverview%2CPremiereDate%2CChapters%2CDateModified%2CContainer&'), requests[1].url);
  assert.ok(!requests[1].url.includes('MediaSources'), requests[1].url);
  assert.ok(withoutEmbyClient(requests[2]).url.endsWith('/Items/13?Fields=MediaSources%2CChapters'), requests[2].url);
  assert.deepEqual(stream.subtitles.map(({ url, mimeType, forced }) => ({ url, mimeType, forced })), [
    { url: `${RECORDED.serverUrl}/emby/Videos/13/mediasource_13/Subtitles/2/Stream.srt`, mimeType: 'application/x-subrip', forced: false },
    { url: `${RECORDED.serverUrl}/emby/Videos/13/mediasource_13/Subtitles/3/Stream.ass`, mimeType: 'text/x-ssa', forced: true },
  ]);
});

test('artwork is asked for at the size it is drawn at', async () => {
  const detail = await replayed().engine.call('getMediaDetail', [SERIES]);

  assert.ok(detail.posterUrl.includes(`/emby/Items/${SERIES}/Images/Primary?tag=`), detail.posterUrl);
  assert.ok(detail.posterUrl.includes('maxWidth=480'));
  assert.ok(detail.backdropUrl.includes('maxWidth=1920'));
});

// ---------------------------------------------------------------------------- signing in

const SERVER = 'https://emby.test';
const TOKEN = 'token-from-login';
const USER = 'user-id-from-login';
const withPassword = { serverUrl: SERVER, username: 'demo', password: 'hunter2' };
const withKey = { serverUrl: SERVER, apiKey: 'dashboard-key', userId: 'dashboard-user' };

function body(value) {
  return Buffer.from(JSON.stringify(value), 'utf8').toString('base64');
}

const refused = { status: 401, headers: {}, bodyBase64: body({}) };
const loginOk = { status: 200, headers: {}, bodyBase64: body({ AccessToken: TOKEN, User: { Id: USER } }) };
const viewsOk = {
  status: 200,
  headers: {},
  bodyBase64: body({ Items: [
    { Id: '3', Name: 'Movies', CollectionType: 'movies' },
    { Id: '7', Name: 'Music', CollectionType: 'music' },
    { Id: '8', Name: 'Collections', CollectionType: 'boxsets' },
  ] }),
};
const namesOk = { status: 200, headers: {}, bodyBase64: body({ Items: [{ Name: 'Drama' }] }) };

/** Answers by method and a fragment of the url, and keeps every request: in [sent] as sent, in [calls] without the client values. */
function scripted(answers) {
  return {
    calls: [],
    sent: [],
    async request(req) {
      this.sent.push(req);
      this.calls.push(withoutEmbyClient(req));
      const key = Object.keys(answers).find((k) => {
        const [method, fragment] = k.split(' ');
        return req.method === method && req.url.includes(fragment);
      });
      if (!key) return { status: 404, headers: {}, bodyBase64: body({}) };
      const answer = answers[key];
      return typeof answer === 'function' ? answer(req) : answer;
    },
    logins() {
      return this.calls.filter((c) => c.url.includes('AuthenticateByName')).length;
    },
  };
}

test('an episode says its size from the listing, and only a film its range, from its own media source', async () => {
  const detail = await replayed().engine.call('getMediaDetail', [SERIES]);

  assert.deepEqual(detail.playbackOptions.map((o) => o.video), [{ width: 1920, height: 1080 }, { width: 3840, height: 2160 }]);
});

test('each range Emby names becomes the contract\'s, and one it does not know says no range', async () => {
  const rangeFor = async (VideoRange) => {
    const film = { Id: '9', Name: 'Film', Type: 'Movie', MediaSources: [{ Id: 'mediasource_9', MediaStreams: [{ Type: 'Video', Width: 3840, Height: 2160, VideoRange }] }] };
    const transport = scripted({ 'GET Items/9': { status: 200, headers: {}, bodyBase64: body(film) } });
    return (await hostFor(withKey, transport).engine.call('getMediaDetail', ['9'])).playbackOptions[0].video.range;
  };

  assert.deepEqual(
    await Promise.all(['SDR', 'HDR 10', 'HDR 10+', 'HLG', 'DolbyVision', 'Dolby Vision'].map(rangeFor)),
    ['sdr', 'hdr10', 'hdr10plus', 'hlg', 'dolbyVision', undefined],
  );
});

test('an episode the server has not numbered keeps its label and season but sends no episode number', async () => {
  const transport = scripted({
    'GET ParentId=11': { status: 200, headers: {}, bodyBase64: body({ Items: [
      { Id: '12', Name: 'Unaired', Type: 'Episode', ParentIndexNumber: 2 },
      { Id: '13', Name: 'Special', Type: 'Episode', IndexNumber: 4 },
    ] }) },
    'GET Items/11': { status: 200, headers: {}, bodyBase64: body({ Id: '11', Name: 'Show', Type: 'Series' }) },
  });

  const detail = await hostFor(withKey, transport).engine.call('getMediaDetail', ['11']);

  assert.deepEqual(detail.playbackOptions.map((o) => [o.label, o.season, o.episode]),
    [['S2E00 · Unaired', 2, undefined], ['S1E04 · Special', 1, undefined]]);
});

test('an episode says its own still, name, plot, length and air date, and one with none of them says nothing', async () => {
  const transport = scripted({
    'GET ParentId=11': { status: 200, headers: {}, bodyBase64: body({ Items: [
      { Id: '12', Name: 'Pilot', Type: 'Episode', ParentIndexNumber: 1, IndexNumber: 1, ImageTags: { Primary: 'abc' },
        Overview: 'It begins.', RunTimeTicks: 13_200_000_000, PremiereDate: '2015-09-01T00:00:00.0000000Z' },
      { Id: '13', Name: ' ', Type: 'Episode', ParentIndexNumber: 1, IndexNumber: 2, ImageTags: {} },
      { Id: '14', Name: 'Special', Type: 'Episode', IndexNumber: 4, ImageTags: { Primary: 'def' } },
    ] }) },
    'GET Items/11': { status: 200, headers: {}, bodyBase64: body({ Id: '11', Name: 'Show', Type: 'Series' }) },
  });

  const detail = await hostFor(withKey, transport).engine.call('getMediaDetail', ['11']);

  const [first, second, unnumbered] = detail.playbackOptions.map((o) => o.about);
  assert.deepEqual({ ...first, still: undefined }, { title: 'Pilot', overview: 'It begins.', runtime: 22, aired: '2015-09-01', still: undefined });
  assert.ok(first.still.includes('/Items/12/Images/Primary?tag=abc&maxWidth=640'), first.still);
  assert.equal(second, undefined);
  assert.equal(unnumbered, undefined, 'an episode without its numbers is not described');
});

test('an episode with no picture names its file as stored for a frame, and one with a chapter image past the opening takes that', async () => {
  const transport = scripted({
    'GET ParentId=11': { status: 200, headers: {}, bodyBase64: body({ Items: [
      { Id: '12', Name: 'Pilot', Type: 'Episode', ParentIndexNumber: 1, IndexNumber: 1, ImageTags: { Primary: 'abc' } },
      { Id: '13', Name: 'Two', Type: 'Episode', ParentIndexNumber: 1, IndexNumber: 2, ImageTags: {}, Container: 'mkv',
        DateModified: '2026-01-02T03:04:05.0000000Z', RunTimeTicks: 27_000_000_000 },
      { Id: '14', Name: 'Three', Type: 'Episode', ParentIndexNumber: 1, IndexNumber: 3, ImageTags: {}, RunTimeTicks: 27_000_000_000,
        Chapters: [{ StartPositionTicks: 0, ImageTag: 'c0' }, { StartPositionTicks: 6_000_000_000, ImageTag: 'c1' }, { StartPositionTicks: 20_000_000_000, ImageTag: 'c2' }] },
    ] }) },
    'GET Items/11': { status: 200, headers: {}, bodyBase64: body({ Id: '11', Name: 'Show', Type: 'Series' }) },
  });

  const [pilot, two, three] = (await hostFor(withKey, transport).engine.call('getMediaDetail', ['11'])).playbackOptions;

  assert.equal(pilot.preview, undefined, 'an episode with its own picture names no file');
  assert.ok(two.preview.url.endsWith('/emby/Videos/13/stream?Static=true'), two.preview.url);
  assert.equal(two.preview.mimeType, 'video/x-matroska');
  assert.equal(two.preview.version, '2026-01-02T03:04:05.0000000Z');
  assert.deepEqual(Object.keys(two.preview.headers).sort(), ['User-Agent', 'X-Emby-Token'], 'it carries the server login and who is asking, as a stream does');
  assert.ok(!two.preview.url.includes('api_key'), 'and never in its address');
  assert.ok(three.about.still.includes('/Items/14/Images/Chapter/1?tag=c1'), 'the first chapter image from 3 minutes to 35% in');
  assert.equal(three.preview, undefined);
});

test('a username and password are exchanged for a token that later calls carry', async () => {
  const transport = scripted({ 'POST AuthenticateByName': loginOk, 'GET Views': viewsOk });
  const { engine } = hostFor(withPassword, transport);

  const categories = await engine.call('getCategories', []);

  assert.deepEqual(categories.map((c) => c.id), ['3'], 'music and collections are not libraries this app plays');
  const [login, views] = transport.calls;
  assert.equal(login.url, `${SERVER}/emby/Users/AuthenticateByName`);
  assert.deepEqual(JSON.parse(login.body), { Username: 'demo', Pw: 'hunter2' });
  assert.equal(views.headers['X-Emby-Token'], TOKEN);
  assert.equal(views.url, `${SERVER}/emby/Users/${USER}/Views`);
});

// What Emby's own apps add to every address (the apiclient in the server's dashboard-ui, 4.10.3, through
// URLSearchParams), with this app's name, platform and version.
const TV = { name: 'Yonto Player', version: '5.7.1', platform: 'Android TV' };
const officialFrom = (installId) => new URLSearchParams([
  ['X-Emby-Client', 'Yonto Player'],
  ['X-Emby-Device-Name', 'Android TV'],
  ['X-Emby-Device-Id', `lantern-${installId}`],
  ['X-Emby-Client-Version', '5.7.1'],
]).toString();
const shapedLikeEmbys = (req, official) => req.url.endsWith(`?${official}`) || req.url.endsWith(`&${official}`);

test('every call says who is asking with the fields Emby\'s own apps send, as the app the host says it is', async () => {
  const transport = scripted({ 'POST AuthenticateByName': loginOk, 'GET Views': viewsOk });
  const { engine, yonto } = hostFor(withPassword, transport, undefined, TV);

  await engine.call('getCategories', []);

  for (const call of transport.sent) {
    assert.ok(shapedLikeEmbys(call, officialFrom(yonto.installId())), call.url);
    assert.deepEqual(Object.keys(call.headers).filter((name) => /^X-Emby-(Client|Device|Authorization)/.test(name)), [], call.url);
  }
  assert.equal(transport.sent[1].headers['X-Emby-Token'], TOKEN);
});

test('the client values are written as URLSearchParams writes them, whatever they hold', async () => {
  const odd = { name: 'Yonto Player', version: '5.7.1 (beta)~!', platform: "Viewer's TV * 2" };
  const transport = scripted({ 'POST AuthenticateByName': loginOk, 'GET Views': viewsOk });
  const { engine, yonto } = hostFor(withPassword, transport, undefined, odd);

  await engine.call('getCategories', []);

  const expected = new URLSearchParams([
    ['X-Emby-Client', odd.name],
    ['X-Emby-Device-Name', odd.platform],
    ['X-Emby-Device-Id', `lantern-${yonto.installId()}`],
    ['X-Emby-Client-Version', odd.version],
  ]).toString();
  assert.ok(transport.sent[0].url.endsWith(`?${expected}`), transport.sent[0].url);
});

// A server or a proxy in front of it that lets in only what looks like Emby's own apps.
test('a server that lets in only Emby\'s own apps\' shape signs us in', async () => {
  const { yonto } = hostFor(withPassword, scripted({}));
  const official = officialFrom(yonto.installId());
  const gate = (answer) => (req) => (shapedLikeEmbys(req, official) && req.headers['X-Emby-Authorization'] === undefined
    ? answer : { status: 400, headers: {}, bodyBase64: body({}) });
  const transport = scripted({ 'POST AuthenticateByName': gate(loginOk), 'GET Views': gate(viewsOk) });

  const categories = await hostFor(withPassword, transport, undefined, TV).engine.call('getCategories', []);

  assert.deepEqual(categories.map((c) => c.id), ['3']);
});

test('a refusal under another app version is worth one more attempt, and only one', async () => {
  const transport = scripted({ 'POST AuthenticateByName': refused });
  const storeDir = scratchDir('lp-emby-updated-');
  const signIn = (app) => assert.rejects(() => hostFor(withPassword, transport, storeDir, app).engine.call('getCategories', []));

  await signIn(TV);
  await signIn({ ...TV, version: '5.7.2' });
  await signIn({ ...TV, version: '5.7.2' });

  assert.equal(transport.logins(), 2);
});

test('a refusal kept before the client header changed does not stop the next attempt', async () => {
  const transport = scripted({ 'POST AuthenticateByName': loginOk, 'GET Views': viewsOk });
  const storeDir = scratchDir('lp-emby-kept-');
  const password = createHash('sha256').update(withPassword.password).digest('hex');
  await createStore({ dir: storeDir }).set('refused', [{ server: SERVER, username: 'demo', password }]);

  await hostFor(withPassword, transport, storeDir).engine.call('getCategories', []);

  assert.equal(transport.logins(), 1);
});

test('a refusal kept under the client values before the User-Agent was sent is worth one more attempt', async () => {
  const transport = scripted({ 'POST AuthenticateByName': loginOk, 'GET Views': viewsOk });
  const storeDir = scratchDir('lp-emby-kept-agent-');
  const password = createHash('sha256').update(withPassword.password).digest('hex');
  const client = `${TV.name} ${TV.version} ${TV.platform}`;
  await createStore({ dir: storeDir }).set('refused', [{ server: SERVER, username: 'demo', password, client }]);

  await hostFor(withPassword, transport, storeDir, TV).engine.call('getCategories', []);

  assert.equal(transport.logins(), 1);
});

// A right password on a disabled account or a device the account may not use is 403 on Emby 4.10.3, as is an app a
// proxy in front filters out.
test('a sign-in refused with 403 does not blame the password, and the next call asks again', async () => {
  const forbidden = { status: 403, headers: {}, bodyBase64: Buffer.from('You\'ve not been granted access to connect from this device.').toString('base64') };
  const transport = scripted({ 'POST AuthenticateByName': forbidden });
  const { engine, logs } = hostFor(withPassword, transport);

  for (let i = 0; i < 2; i++) {
    await assert.rejects(() => engine.call('getCategories', []), (error) => {
      assert.equal(error.code, Code.UNAUTHENTICATED);
      assert.match(error.message, /other than the password/);
      assert.equal(error.serverSaid, 'You\'ve not been granted access to connect from this device.');
      return true;
    });
  }
  assert.equal(transport.logins(), 2);
  assert.ok(logs.some((line) => line.message === 'logging in got HTTP 403'), JSON.stringify(logs));
});

test('every call names the app and its version as its User-Agent, as Emby\'s other clients do', async () => {
  const transport = scripted({ 'POST AuthenticateByName': loginOk, 'GET Views': viewsOk });
  const { engine } = hostFor(withPassword, transport, undefined, TV);

  await engine.call('getCategories', []);

  assert.ok(transport.sent.length > 1);
  for (const call of transport.sent) assert.equal(call.headers['User-Agent'], 'Yonto Player/5.7.1', call.url);
});

test('an address typed with /emby on the end is not given a second one', async () => {
  const transport = scripted({ 'GET Views': viewsOk });

  await hostFor({ ...withKey, serverUrl: `${SERVER}/emby/` }, transport).engine.call('getCategories', []);

  assert.equal(transport.calls[0].url, `${SERVER}/emby/Users/dashboard-user/Views`);
});

test('the session is kept, and the two filter calls share one login', async () => {
  const transport = scripted({
    'POST AuthenticateByName': loginOk, 'GET Views': viewsOk, 'GET Genres': namesOk, 'GET Years': namesOk,
  });
  const { engine } = hostFor(withPassword, transport);

  await engine.call('getFilters', ['3']);
  await engine.call('getCategories', []);

  assert.equal(transport.logins(), 1);
});

test('a revoked token logs in again and retries the call once', async () => {
  let refusals = 0;
  const transport = scripted({
    'POST AuthenticateByName': loginOk,
    'GET Views': () => (refusals++ === 0 ? refused : viewsOk),
  });

  const categories = await hostFor(withPassword, transport).engine.call('getCategories', []);

  assert.deepEqual(categories.map((c) => c.id), ['3']);
  assert.equal(transport.logins(), 2);
});

test('an episode played after its session was revoked carries the token the retry won', async () => {
  let logins = 0;
  let refusals = 0;
  const transport = scripted({
    'POST AuthenticateByName': () => {
      logins += 1;
      return { status: 200, headers: {}, bodyBase64: body({ AccessToken: `token-${logins}`, User: { Id: USER } }) };
    },
    'GET /Items/13': () => (refusals++ === 0
      ? refused
      : { status: 200, headers: {}, bodyBase64: body({ Id: '13', Type: 'Episode', MediaSources: [] }) }),
  });

  const stream = await hostFor(withPassword, transport).engine.call('getStream', ['13']);

  assert.equal(logins, 2);
  assert.deepEqual(stream.headers, { 'X-Emby-Token': 'token-2', 'User-Agent': 'Yonto Player/0.1.0' });
});

// The listing's 401 for the old token lands after the other call has renewed it; forgetting
// then would throw the renewed token away and log in a third time.
test('a late refusal of an old token does not throw away the one that replaced it', async () => {
  let logins = 0;
  let live = null;
  let answerLateRefusal;
  const renewed = new Promise((resolve) => { answerLateRefusal = resolve; });
  let releaseRetry;
  const otherCallerDone = new Promise((resolve) => { releaseRetry = resolve; });
  const itemsOk = { status: 200, headers: {}, bodyBase64: body({ Items: [{ Id: 'm1', Name: 'Film', Type: 'Movie' }] }) };
  const transport = {
    async request(req) {
      if (req.url.includes('AuthenticateByName')) {
        logins += 1;
        live = `TOKEN-${logins}`;
        return { status: 200, headers: {}, bodyBase64: body({ AccessToken: live, User: { Id: USER } }) };
      }
      const token = req.headers['X-Emby-Token'];
      if (req.url.includes('/Items?ParentId=') && token === 'TOKEN-1') await renewed;
      if (req.url.includes('/Views') && logins > 1) {
        answerLateRefusal();
        await otherCallerDone;
      }
      if (token !== live) return refused;
      return req.url.includes('/Views') ? viewsOk : itemsOk;
    },
  };
  const { engine } = hostFor(withPassword, transport);
  await engine.call('getCategories', []);
  live = null;

  const listing = engine.call('getMediaList', ['3', {}]).finally(releaseRetry);
  const [categories, media] = await Promise.all([engine.call('getCategories', []), listing]);

  assert.deepEqual(categories.map((c) => c.id), ['3']);
  assert.deepEqual(media.map((m) => m.id), ['m1']);
  assert.equal(logins, 2);
});

test('a second refusal is the account, not the password, and stops there', async () => {
  const transport = scripted({ 'POST AuthenticateByName': loginOk, 'GET Views': refused });

  await assert.rejects(() => hostFor(withPassword, transport).engine.call('getCategories', []), (error) => {
    assert.equal(error.code, Code.UNAUTHENTICATED);
    assert.match(error.message, /permissions/);
    return true;
  });
  assert.equal(transport.logins(), 2);
});

test('a refused password is sent once, and the calls after it are refused here', async () => {
  const transport = scripted({ 'POST AuthenticateByName': refused });
  const { engine } = hostFor(withPassword, transport);

  const said = [];
  for (const method of ['getCategories', 'getCategories', 'search']) {
    await assert.rejects(() => engine.call(method, []), (error) => {
      assert.equal(error.code, Code.UNAUTHENTICATED);
      return said.push(error.message) > 0;
    });
  }
  assert.match(said[0], /username and password/);
  assert.equal(new Set(said).size, 1);
  assert.equal(transport.logins(), 1);
});

test('an edited password is worth another attempt', async () => {
  const transport = scripted({ 'POST AuthenticateByName': refused });
  const storeDir = scratchDir('lp-emby-edited-');

  await assert.rejects(() => hostFor(withPassword, transport, storeDir).engine.call('getCategories', []));
  await assert.rejects(() => hostFor({ ...withPassword, password: 'fixed' }, transport, storeDir)
    .engine.call('getCategories', []));

  assert.equal(transport.logins(), 2);
});

// a viewer who saved the wrong server and corrects only the URL must
// have the new one asked, not be told locally that the password is wrong.
test('a refusal from one server does not stop the same login being tried on another', async () => {
  const transport = scripted({ 'POST AuthenticateByName': refused });
  const storeDir = scratchDir('lp-emby-server-');
  const other = 'https://other-emby.test';
  const logins = () => transport.calls.filter((c) => c.url.includes('AuthenticateByName')).map((c) => c.url);

  await assert.rejects(() => hostFor(withPassword, transport, storeDir).engine.call('getCategories', []));
  await assert.rejects(() => hostFor(withPassword, transport, storeDir).engine.call('getCategories', []));
  assert.deepEqual(logins(), [`${SERVER}/emby/Users/AuthenticateByName`], 'the same combination is not sent again');

  await assert.rejects(() => hostFor({ ...withPassword, serverUrl: other }, transport, storeDir)
    .engine.call('getCategories', []));
  assert.deepEqual(logins(), [`${SERVER}/emby/Users/AuthenticateByName`, `${other}/emby/Users/AuthenticateByName`]);
});

test('a refusal for one username does not stop another username being tried', async () => {
  const transport = scripted({ 'POST AuthenticateByName': refused });
  const storeDir = scratchDir('lp-emby-username-');
  const usernames = () =>
    transport.calls.filter((c) => c.url.includes('AuthenticateByName')).map((c) => JSON.parse(c.body).Username);

  await assert.rejects(() => hostFor(withPassword, transport, storeDir).engine.call('getCategories', []));
  await assert.rejects(() => hostFor(withPassword, transport, storeDir).engine.call('getCategories', []));
  assert.deepEqual(usernames(), ['demo'], 'the same combination is not sent again');

  await assert.rejects(() => hostFor({ ...withPassword, username: 'someone' }, transport, storeDir)
    .engine.call('getCategories', []));
  assert.deepEqual(usernames(), ['demo', 'someone']);
});

// one slot meant B's refusal forgot A's, so going back to A spent
// another attempt on the same wrong password.
test('refusals are kept for every server and username, so going back asks nobody', async () => {
  const transport = scripted({ 'POST AuthenticateByName': refused });
  const storeDir = scratchDir('lp-emby-refusals-');
  const other = { ...withPassword, serverUrl: 'https://other-emby.test' };
  const someone = { ...withPassword, username: 'someone' };

  for (const config of [withPassword, other, someone, withPassword, other, someone]) {
    await assert.rejects(() => hostFor(config, transport, storeDir).engine.call('getCategories', []), (error) => {
      assert.equal(error.code, Code.UNAUTHENTICATED);
      return true;
    });
  }

  assert.equal(transport.logins(), 3);
});

test('a login that works clears only its own server and username\'s refusals', async () => {
  const otherServer = 'https://other-emby.test';
  const transport = scripted({
    'POST other-emby.test': loginOk, 'POST AuthenticateByName': refused, 'GET Views': viewsOk,
  });
  const storeDir = scratchDir('lp-emby-cleared-own-');

  await assert.rejects(() => hostFor(withPassword, transport, storeDir).engine.call('getCategories', []));
  await hostFor({ ...withPassword, serverUrl: otherServer }, transport, storeDir).engine.call('getCategories', []);
  await assert.rejects(() => hostFor(withPassword, transport, storeDir).engine.call('getCategories', []));

  assert.equal(transport.logins(), 2, 'the first server was not asked again');
});

// The review of #819: a right password refused for another reason (a lockout, a disabled
// account) must not stay refused once another attempt on that account has been made.
test('a new refusal on a server and username replaces the last one there', async () => {
  const transport = scripted({ 'POST AuthenticateByName': refused });
  const storeDir = scratchDir('lp-emby-replaced-');
  const attempt = (password) =>
    assert.rejects(() => hostFor({ ...withPassword, password }, transport, storeDir).engine.call('getCategories', []));

  await attempt('right-but-locked');
  await attempt('wrong');
  await attempt('wrong');
  assert.equal(transport.logins(), 2);

  await attempt('right-but-locked');
  assert.equal(transport.logins(), 3, 'the earlier refusal was let go');
});

test('refusals are kept for the ten latest servers, and an older one is worth asking again', async () => {
  const transport = scripted({ 'POST AuthenticateByName': refused });
  const storeDir = scratchDir('lp-emby-kept-');
  const attempt = (n) => assert.rejects(() =>
    hostFor({ ...withPassword, serverUrl: `https://emby-${n}.test` }, transport, storeDir).engine.call('getCategories', []));

  for (let n = 0; n <= 10; n += 1) await attempt(n);
  assert.equal(transport.logins(), 11);

  await attempt(1);
  assert.equal(transport.logins(), 11, 'the tenth latest is still kept');
  await attempt(0);
  assert.equal(transport.logins(), 12, 'the eleventh latest was let go');
});

test('an API key wins, logs nobody in, and names itself when refused', async () => {
  const transport = scripted({ 'POST AuthenticateByName': loginOk, 'GET Views': refused });

  await assert.rejects(() => hostFor({ ...withPassword, ...withKey }, transport).engine.call('getCategories', []),
    (error) => {
      assert.equal(error.code, Code.UNAUTHENTICATED);
      assert.match(error.message, /API key and user ID/);
      return true;
    });
  assert.equal(transport.logins(), 0);
  assert.equal(transport.calls[0].headers['X-Emby-Token'], 'dashboard-key');
});

test('a form with no credential, or a key with no user id, asks nothing of the server', async () => {
  for (const [config, words] of [
    [{ serverUrl: SERVER }, /username and password, or an API key/],
    [{ serverUrl: SERVER, apiKey: 'dashboard-key' }, /no user ID/],
  ]) {
    const transport = scripted({});
    await assert.rejects(() => hostFor(config, transport).engine.call('getCategories', []), (error) => {
      assert.equal(error.code, Code.MISCONFIGURED);
      assert.match(error.message, words);
      return true;
    });
    assert.deepEqual(transport.calls, []);
  }
});

// Only a server that gave no answer is `unreachable`; nothing wraps a plugin profile to rest
// it, and a status is an answer.
test('a server that does not answer is unreachable, and every status is an answer', async () => {
  const html = { status: 200, headers: {}, bodyBase64: Buffer.from('<html>Sign in</html>').toString('base64') };
  const cases = [
    ['no answer', { 'GET Views': () => { throw new Error(`connect refused: ${SERVER}`); } }, Code.UNREACHABLE],
    ['a 503', { 'GET Views': { status: 503, headers: {}, bodyBase64: body({}) } }, Code.UNAVAILABLE],
    ['a 400', { 'GET Views': { status: 400, headers: {}, bodyBase64: body({}) } }, Code.UNAVAILABLE],
    ['a page that is not JSON', { 'GET Views': html }, Code.UNAVAILABLE],
    ['a 404', {}, Code.NOT_FOUND],
    ['a timeout', { 'GET Views': () => { throw new PluginError(Code.TIMEOUT, 'too slow'); } }, Code.TIMEOUT],
    ['a redirect it gave up on', {
      'GET Views': { status: 302, headers: { location: 'https://who:pw@emby.test/x' }, bodyBase64: body({}) },
    }, Code.REDIRECT_REFUSED],
  ];
  for (const [what, answers, code] of cases) {
    await assert.rejects(() => hostFor(withKey, scripted(answers)).engine.call('getCategories', []), (error) => {
      assert.equal(error.code, code, what);
      // The host's own codes keep the host's message; only the plugin's sentences are held here.
      if (code === Code.UNREACHABLE || code === Code.UNAVAILABLE) assert.ok(!error.message.includes(SERVER), error.message);
      return true;
    });
  }
});

test('a sign-in answered with a page that is not JSON says so in a sentence', async () => {
  const html = { status: 200, headers: {}, bodyBase64: Buffer.from('<html>Sign in</html>').toString('base64') };

  await assert.rejects(() => hostFor(withPassword, scripted({ 'POST AuthenticateByName': html }))
    .engine.call('getCategories', []), (error) => {
    assert.equal(error.code, Code.UNAVAILABLE);
    assert.match(error.message, /server URL/);
    return true;
  });
});

// valid JSON that is not an object got past the parse and threw on the
// next line, with no sentence.
test('an answer that is JSON but not an object points at the server URL', async () => {
  const withBody = (text) => ({ status: 200, headers: {}, bodyBase64: Buffer.from(text).toString('base64') });
  for (const text of ['null', '[]', '"ok"', '42']) {
    for (const [what, config, answers, logged] of [
      ['signing in', withPassword, { 'POST AuthenticateByName': withBody(text) }, 'logging in'],
      ['listing libraries', withKey, { 'GET Views': withBody(text) }, 'views'],
    ]) {
      const { engine, logs } = hostFor(config, scripted(answers));
      await assert.rejects(() => engine.call('getCategories', []), (error) => {
        assert.equal(error.code, Code.UNAVAILABLE, `${what}: ${text}`);
        assert.match(error.message, /check the server URL/, `${what}: ${text}`);
        return true;
      });
      assert.ok(logs.some((line) => line.message === `${logged} got a 2xx that is not a JSON object`),
        `${what}: ${JSON.stringify(logs)}`);
    }
  }
});

test('a session is not reused for another server or another username', async () => {
  const transport = scripted({ 'POST AuthenticateByName': loginOk, 'GET Views': viewsOk });
  const storeDir = scratchDir('lp-emby-cached-');

  await hostFor(withPassword, transport, storeDir).engine.call('getCategories', []);
  await hostFor({ ...withPassword, serverUrl: 'https://other.test' }, transport, storeDir).engine.call('getCategories', []);
  const someoneElse = { ...withPassword, serverUrl: 'https://other.test', username: 'someone' };
  await hostFor(someoneElse, transport, storeDir).engine.call('getCategories', []);
  await hostFor(someoneElse, transport, storeDir).engine.call('getCategories', []);

  assert.equal(transport.logins(), 3, 'one per server and username, and the last one kept');
});

test('a password that works clears the refusal, so the refused one is worth asking again', async () => {
  const accepted = new Set(['fixed']);
  const transport = scripted({
    'POST AuthenticateByName': (req) => (accepted.has(JSON.parse(req.body).Pw) ? loginOk : refused),
    'GET Views': viewsOk,
  });
  const storeDir = scratchDir('lp-emby-cleared-');

  await assert.rejects(() => hostFor(withPassword, transport, storeDir).engine.call('getCategories', []));
  await hostFor({ ...withPassword, password: 'fixed' }, transport, storeDir).engine.call('getCategories', []);
  accepted.add(withPassword.password);
  await hostFor({ ...withPassword, username: 'demo2' }, transport, storeDir).engine.call('getCategories', []);
  await hostFor(withPassword, transport, storeDir).engine.call('getCategories', []);

  assert.equal(transport.logins(), 4);
});

test('an id is one path segment, whatever it holds', async () => {
  const transport = scripted({});

  await assert.rejects(() => hostFor(withKey, transport).engine.call('getMediaDetail', ['a/b?c#d']));

  assert.equal(transport.calls[0].url.split('?')[0], `${SERVER}/emby/Users/dashboard-user/Items/a%2Fb%3Fc%23d`);
});

test('a film\'s IntroStart and IntroEnd chapters become an intro and its CreditsStart credits to the end', async () => {
  const stream = await replayed().engine.call('getStream', ['9']);

  assert.deepEqual(stream.segments, [{ type: 'intro', start: 5, end: 20 }, { type: 'credits', start: 280 }]);
});

test('an IntroStart with no IntroEnd after it is not an intro, and an ordinary chapter is not a segment', async () => {
  const stream = await replayed().engine.call('getStream', ['13']);

  assert.equal('segments' in stream, false);
});

test('segments are paired in order: an IntroStart takes only the intro mark right after it, and the cap is 32', async () => {
  const T = 10000000;
  const chapters = (marks) => marks.map(([MarkerType, seconds]) => ({ MarkerType, StartPositionTicks: seconds * T, Name: MarkerType }));
  const film = (Chapters) => ({
    Id: '9', Name: 'Film', Type: 'Movie', MediaSources: [{ Id: 'mediasource_9', MediaStreams: [] }], Chapters,
  });
  const streamOf = async (Chapters) => {
    const transport = scripted({ 'GET Items/9': { status: 200, headers: {}, bodyBase64: body(film(Chapters)) } });
    const { engine } = hostFor(withKey, transport);
    return engine.call('getStream', ['9']);
  };

  const crossed = await streamOf(chapters([['IntroStart', 3], ['CreditsStart', 50], ['IntroEnd', 9]]));
  assert.deepEqual(crossed.segments, [{ type: 'intro', start: 3, end: 9 }, { type: 'credits', start: 50 }]);
  const doubled = await streamOf(chapters([['IntroStart', 3], ['IntroStart', 5], ['IntroEnd', 9]]));
  assert.deepEqual(doubled.segments, [{ type: 'intro', start: 5, end: 9 }]);
  const many = await streamOf(chapters(Array.from({ length: 40 }, (_, i) => ['CreditsStart', i])));
  assert.equal(many.segments.length, 32);
});

// What a television on a 1080p SDR screen plays.
const DEVICE = {
  video: [
    { codec: 'h264', maxWidth: 1920, maxHeight: 1080, maxBitDepth: 8 },
    { codec: 'hevc', maxWidth: 1920, maxHeight: 1080, maxBitDepth: 10 },
  ],
  audio: ['aac', 'ac3', 'eac3', 'dts'],
  maxAudioChannels: 6,
  containers: ['mp4', 'mkv', 'webm', 'ts', 'hls'],
  hdr: [],
  subtitles: ['srt', 'vtt', 'ass'],
};

// A film as Emby 4.10 answers it: its default source's id is not the item id, and one SubRip track
// is inside the file beside a SubRip file.
function decidedFilm({ subType = 'None' } = {}) {
  return {
    Id: '9', Name: 'Film', Type: 'Movie',
    MediaSources: [{
      Id: 'mediasource_9',
      MediaStreams: [
        { Type: 'Video', Index: 0, Codec: 'hevc', VideoRange: 'HDR 10', ExtendedVideoType: 'Hdr10', ExtendedVideoSubType: subType },
        { Type: 'Subtitle', Index: 2, Codec: 'subrip', Language: 'en', DisplayLanguage: 'English', IsExternal: false, IsTextSubtitleStream: true },
        { Type: 'Subtitle', Index: 3, Codec: 'subrip', Language: 'ko', DisplayLanguage: 'Korean', IsExternal: true, IsTextSubtitleStream: true },
      ],
    }],
    Chapters: [{ MarkerType: 'CreditsStart', StartPositionTicks: 280 * 10000000 }],
  };
}

const CONVERTED = {
  PlaySessionId: 'server-play-session',
  MediaSources: [{
    Id: 'mediasource_9',
    SupportsDirectPlay: false,
    SupportsTranscoding: true,
    TranscodingUrl: '/videos/9/master.m3u8?DeviceId=d&MediaSourceId=mediasource_9&PlaySessionId=server-play-session&api_key=server-written-key&VideoCodec=h264&TranscodeReasons=VideoResolutionNotSupported',
  }],
};

function deciding({ film = decidedFilm(), premiere = { IsRegistered: false }, decision = CONVERTED } = {}) {
  const answer = (value) => (typeof value === 'number'
    ? { status: value, headers: {}, bodyBase64: body({}) }
    : { status: 200, headers: {}, bodyBase64: body(value) });
  return scripted({
    'GET Items/9': answer(film),
    'GET Registrations/premiere': answer(premiere),
    'POST PlaybackInfo': answer(decision),
    'POST Sessions/Playing': { status: 204, headers: {}, bodyBase64: '' },
  });
}

// The latest play's.
function profileSent(transport) {
  return JSON.parse(transport.calls.findLast((c) => c.url.includes('/PlaybackInfo')).body).DeviceProfile;
}

test('with what the device plays, the server is asked, and a stream it converts is its HLS under /emby without the key it wrote in', async () => {
  const transport = deciding();
  const stream = await hostFor(withKey, transport).engine.call('getStream', ['9', { device: DEVICE }]);

  const asked = transport.calls.find((c) => c.url.includes('/PlaybackInfo'));
  assert.equal(asked.url, `${SERVER}/emby/Items/9/PlaybackInfo?UserId=dashboard-user`);
  assert.equal(stream.url, `${SERVER}/emby/videos/9/master.m3u8?DeviceId=d&MediaSourceId=mediasource_9&PlaySessionId=server-play-session&VideoCodec=h264&TranscodeReasons=VideoResolutionNotSupported`);
  assert.equal(stream.mimeType, 'application/x-mpegURL');
  assert.deepEqual(stream.headers, { 'X-Emby-Token': 'dashboard-key', 'User-Agent': 'Yonto Player/0.1.0' });
  assert.deepEqual(JSON.parse(stream.session), { playSessionId: 'server-play-session', mediaSourceId: 'mediasource_9', playMethod: 'Transcode' });
  // A conversion's HLS carries no subtitle track, so the one inside the file is offered as a file too.
  assert.deepEqual(stream.subtitles.map((s) => s.url), [
    `${SERVER}/emby/Videos/9/mediasource_9/Subtitles/2/Stream.srt`,
    `${SERVER}/emby/Videos/9/mediasource_9/Subtitles/3/Stream.srt`,
  ]);
  assert.deepEqual(stream.segments, [{ type: 'credits', start: 280 }]);
  assert.equal(JSON.parse(asked.body).SubtitleStreamIndex, -1, 'no subtitle is ever burned in');
});

test('the device the server is told about is its decoders, sizes and bit depth, and HEVC it plays is copied into fMP4', async () => {
  const transport = deciding();
  await hostFor(withKey, transport).engine.call('getStream', ['9', { device: DEVICE }]);

  const profile = profileSent(transport);
  assert.deepEqual(profile.DirectPlayProfiles, [{
    Type: 'Video', Container: 'mp4,m4v,mov,mkv,webm,ts,mpegts,m2ts', VideoCodec: 'h264,hevc', AudioCodec: 'aac,ac3,eac3,dts,dca',
  }]);
  assert.deepEqual(profile.CodecProfiles[1].Conditions.map((c) => [c.Property, c.Value]), [
    ['Width', '1920'], ['Height', '1080'], ['VideoBitDepth', '10'],
  ]);
  assert.equal(profile.TranscodingProfiles[0].VideoCodec, 'h264,hevc');
  assert.equal(profile.TranscodingProfiles[0].Container, 'mp4');
  assert.equal(profile.TranscodingProfiles[0].MaxAudioChannels, '6');
});

test('wma audio codec is expanded to all WMA aliases in direct play profile', async () => {
  const transport = deciding();
  await hostFor(withKey, transport).engine.call('getStream', ['9', { device: { ...DEVICE, audio: ['aac', 'wma'] } }]);
  const profile = profileSent(transport);
  assert.equal(profile.DirectPlayProfiles[0].AudioCodec, 'aac,wma,wmav1,wmav2,wmapro,wmalossless');
});

const SOFTWARE = { containers: ['mkv'], video: ['h264', 'hevc', 'av1'], audio: ['aac', 'dts', 'truehd'], hdr: ['hdr10'] };

test('what the software player plays is a second direct play profile, of the video the device decodes', async () => {
  const transport = deciding({ film: decidedFilm({ subType: 'None' }) });
  await hostFor(withKey, transport).engine.call('getStream', ['9', { device: { ...DEVICE, softwarePlayer: SOFTWARE } }]);

  assert.deepEqual(profileSent(transport).DirectPlayProfiles[1], {
    Type: 'Video', Container: 'mkv', VideoCodec: 'h264,hevc', AudioCodec: 'aac,dts,dca,truehd',
  });
});

test('a title the software player cannot show is never its: HDR it names no range for, and Dolby Vision even where named', async () => {
  const profilesFor = async (VideoRange, hdr) => {
    const film = decidedFilm();
    film.MediaSources[0].MediaStreams[0].VideoRange = VideoRange;
    const transport = deciding({ film });
    await hostFor(withKey, transport).engine.call('getStream', ['9', { device: { ...DEVICE, softwarePlayer: { ...SOFTWARE, hdr } } }]);
    return profileSent(transport).DirectPlayProfiles.length;
  };

  assert.equal(await profilesFor('HDR 10', []), 1, 'a player naming no HDR range, as on an SDR screen');
  assert.equal(await profilesFor('HLG', ['hdr10']), 1);
  assert.equal(await profilesFor('DolbyVision', ['hdr10', 'dolbyVision']), 1);
  assert.equal(await profilesFor('SDR', []), 2);
  assert.equal(await profilesFor(undefined, []), 2, 'a range the server never read is taken as SDR');

  const without = deciding();
  await hostFor(withKey, without).engine.call('getStream', ['9', { device: DEVICE }]);
  assert.equal(profileSent(without).DirectPlayProfiles.length, 1);
});

test('a file played as stored says its container where Emby names it, and is a hint where it does not', async () => {
  const typeOf = async (Container) => {
    const film = decidedFilm();
    film.MediaSources[0].Container = Container;
    const transport = deciding({ film, decision: { PlaySessionId: 'p', MediaSources: [{ Id: 'mediasource_9', SupportsDirectPlay: true }] } });
    return (await hostFor(withKey, transport).engine.call('getStream', ['9', { device: DEVICE }])).mimeType;
  };

  assert.equal(await typeOf('mkv'), 'video/x-matroska');
  assert.equal(await typeOf('MKV'), 'video/x-matroska');
  assert.equal(await typeOf('strm'), 'video/mp4', 'a .strm Emby never read');
  assert.equal(await typeOf(undefined), 'video/mp4');
});

test('a device with no HEVC decoder is sent H.264 in transport stream', async () => {
  const transport = deciding();
  await hostFor(withKey, transport).engine.call('getStream', ['9', { device: { ...DEVICE, video: [DEVICE.video[0]] } }]);

  const profile = profileSent(transport);
  assert.equal(profile.TranscodingProfiles[0].VideoCodec, 'h264');
  assert.equal(profile.TranscodingProfiles[0].Container, 'ts');
});

// Without Premiere, Emby 4.10 converts HDR to SDR without tone mapping ("requires an active Emby
// Premiere subscription"), which is no truer to the colours than the file.
test('the screen\'s range is a condition only on a server with Premiere, and an unreadable registration is none', async () => {
  for (const premiere of [{ IsRegistered: false }, 404]) {
    const transport = deciding({ premiere });
    await hostFor(withKey, transport).engine.call('getStream', ['9', { device: DEVICE }]);
    assert.equal(profileSent(transport).CodecProfiles[0].Conditions.some((c) => c.Property === 'VideoRange'), false);
  }

  const transport = deciding({ premiere: { IsRegistered: true } });
  await hostFor(withKey, transport).engine.call('getStream', ['9', { device: DEVICE }]);
  assert.deepEqual(profileSent(transport).CodecProfiles.map((p) => p.Conditions[3]), [
    { Condition: 'EqualsAny', Property: 'VideoRange', Value: 'SDR', IsRequired: false },
    { Condition: 'EqualsAny', Property: 'VideoRange', Value: 'SDR', IsRequired: false },
  ]);
});

test('a refused Premiere read says nothing about the login: no second sign-in, and the play is still decided', async () => {
  const json = (value, status = 200) => ({ status, headers: {}, bodyBase64: body(value) });
  const transport = scripted({
    'POST AuthenticateByName': json({ AccessToken: TOKEN, User: { Id: USER } }),
    'GET Items/9': json(decidedFilm()),
    'GET Registrations/premiere': json({}, 401),
    'POST PlaybackInfo': json(CONVERTED),
  });
  const stream = await hostFor(withPassword, transport).engine.call('getStream', ['9', { device: DEVICE }]);

  assert.equal(transport.logins(), 1);
  assert.equal(stream.mimeType, 'application/x-mpegURL');
  assert.equal(profileSent(transport).CodecProfiles[0].Conditions.some((c) => c.Property === 'VideoRange'), false);
});

const premiereReads = (transport) => transport.calls.filter((c) => c.url.includes('Registrations/premiere')).length;

test('Premiere is read once per sign-in, and again for a new one', async () => {
  let logins = 0;
  const json = (value, status = 200) => ({ status, headers: {}, bodyBase64: body(value) });
  let revoked = false;
  const transport = scripted({
    'POST AuthenticateByName': () => json({ AccessToken: `token-${++logins}`, User: { Id: USER } }),
    'GET Items/9': (req) => (revoked && req.headers['X-Emby-Token'] === 'token-1' ? json({}, 401) : json(decidedFilm())),
    'GET Registrations/premiere': json({ IsRegistered: true }),
    'POST PlaybackInfo': json(CONVERTED),
  });
  const { engine } = hostFor(withPassword, transport);

  await engine.call('getStream', ['9', { device: DEVICE }]);
  await engine.call('getStream', ['9', { device: DEVICE }]);
  assert.equal(premiereReads(transport), 1);
  assert.ok(profileSent(transport).CodecProfiles[0].Conditions.some((c) => c.Property === 'VideoRange'), 'the kept answer still decides');

  revoked = true;
  await engine.call('getStream', ['9', { device: DEVICE }]);
  assert.equal(transport.logins(), 2);
  assert.equal(premiereReads(transport), 2);
});

test('a server error on the Premiere read is not kept, and a refusal is', async () => {
  const readsAfter = async (first) => {
    let status = first;
    const json = (value, code = 200) => ({ status: code, headers: {}, bodyBase64: body(value) });
    const transport = scripted({
      'GET Items/9': json(decidedFilm()),
      'GET Registrations/premiere': () => json(status === 200 ? { IsRegistered: true } : {}, status),
      'POST PlaybackInfo': json(CONVERTED),
    });
    const { engine } = hostFor(withKey, transport);
    await engine.call('getStream', ['9', { device: DEVICE }]);
    status = 200;
    await engine.call('getStream', ['9', { device: DEVICE }]);
    return [premiereReads(transport), profileSent(transport).CodecProfiles[0].Conditions.some((c) => c.Property === 'VideoRange')];
  };

  assert.deepEqual(await readsAfter(502), [2, true]);
  assert.deepEqual(await readsAfter(429), [2, true]);
  assert.deepEqual(await readsAfter(404), [1, false]);
  assert.deepEqual(await readsAfter(401), [1, false]);
});

test('a Premiere read that got no answer is not kept', async () => {
  let failing = true;
  const json = (value) => ({ status: 200, headers: {}, bodyBase64: body(value) });
  const transport = scripted({
    'GET Items/9': json(decidedFilm()),
    'GET Registrations/premiere': () => {
      if (failing) throw Object.assign(new Error('connection reset'), { code: 'REQUEST_FAILED' });
      return json({ IsRegistered: true });
    },
    'POST PlaybackInfo': json(CONVERTED),
  });
  const { engine } = hostFor(withKey, transport);

  await engine.call('getStream', ['9', { device: DEVICE }]);
  failing = false;
  await engine.call('getStream', ['9', { device: DEVICE }]);
  await engine.call('getStream', ['9', { device: DEVICE }]);
  assert.equal(premiereReads(transport), 2);
  assert.ok(profileSent(transport).CodecProfiles[0].Conditions.some((c) => c.Property === 'VideoRange'));
});

test('a screen that shows HDR10 lets HDR10 and HDR10+ play as stored, in the names Emby compares', async () => {
  const transport = deciding({ premiere: { IsRegistered: true } });
  await hostFor(withKey, transport).engine.call('getStream', ['9', { device: { ...DEVICE, hdr: ['hdr10'] } }]);

  assert.equal(profileSent(transport).CodecProfiles[0].Conditions[3].Value, 'SDR|HDR 10|HDR 10+');
});

// Emby's `VideoRange` is `DolbyVision` for every profile, so the item's own profile decides.
test('Dolby Vision plays as stored only where the screen shows its base layer', async () => {
  const rangesFor = async (subType, hdr) => {
    const transport = deciding({ film: decidedFilm({ subType }), premiere: { IsRegistered: true } });
    await hostFor(withKey, transport).engine.call('getStream', ['9', { device: { ...DEVICE, hdr } }]);
    return profileSent(transport).CodecProfiles[0].Conditions[3].Value.split('|');
  };

  assert.ok((await rangesFor('DoviProfile81', ['hdr10'])).includes('DolbyVision'));
  assert.ok((await rangesFor('DoviProfile76', ['hdr10'])).includes('DolbyVision'));
  assert.ok((await rangesFor('DoviProfile84', ['hlg'])).includes('DolbyVision'));
  assert.ok((await rangesFor('DoviProfile82', [])).includes('DolbyVision'), 'an SDR base layer plays on any screen');
  assert.equal((await rangesFor('DoviProfile50', ['hdr10'])).includes('DolbyVision'), false, 'profile 5 has no layer but its own');
  assert.equal((await rangesFor('DoviProfile81', [])).includes('DolbyVision'), false);
  assert.ok((await rangesFor('DoviProfile50', ['dolbyVision'])).includes('DolbyVision'));
});

test('a file the server says plays as stored is the direct-play endpoint, under the server\'s own session', async () => {
  const decision = { PlaySessionId: 'server-play-session', MediaSources: [{ Id: 'mediasource_9', SupportsDirectPlay: true }] };
  const stream = await hostFor(withKey, deciding({ decision })).engine.call('getStream', ['9', { device: DEVICE }]);

  assert.equal(stream.url, `${SERVER}/emby/Videos/9/stream?Static=true&MediaSourceId=mediasource_9`);
  assert.equal(stream.mimeType, 'video/mp4');
  assert.deepEqual(JSON.parse(stream.session), { playSessionId: 'server-play-session', mediaSourceId: 'mediasource_9', playMethod: 'DirectPlay' });
  assert.deepEqual(stream.subtitles.map((s) => s.url), [`${SERVER}/emby/Videos/9/mediasource_9/Subtitles/3/Stream.srt`]);
});

test('a server that cannot decide still plays the file as stored', async () => {
  const stream = await hostFor(withKey, deciding({ decision: 500 })).engine.call('getStream', ['9', { device: DEVICE }]);

  assert.equal(stream.url, `${SERVER}/emby/Videos/9/stream?Static=true&MediaSourceId=mediasource_9`);
  assert.equal(stream.session, undefined);
});

// MediaWarp, in front of an Emby of .strm files, finds the file by the source id and answers 404 without one.
test('the file as stored names its source, and an item with no source id names none', async () => {
  const noSource = { ...decidedFilm(), MediaSources: [] };
  const stream = await hostFor(withKey, deciding({ film: noSource, decision: 500 })).engine.call('getStream', ['9', { device: DEVICE }]);

  assert.equal(stream.url, `${SERVER}/emby/Videos/9/stream?Static=true`);
});

test('a report hands the server back its own play session, media source and method, so the stop ends its conversion', async () => {
  const transport = deciding();
  const { engine } = hostFor(withKey, transport);
  const { session } = await engine.call('getStream', ['9', { device: DEVICE }]);
  await engine.call('reportPlayback', [{ mediaId: '9', event: 'stop', paused: false, position: 30, session }]);
  await engine.call('reportPlayback', [{ mediaId: '9', event: 'stop', paused: false, position: 30 }]);

  const [decided, plain] = transport.calls.filter((c) => c.url.endsWith('/Sessions/Playing/Stopped')).map((c) => JSON.parse(c.body));
  assert.deepEqual([decided.PlaySessionId, decided.MediaSourceId, decided.PlayMethod], ['server-play-session', 'mediasource_9', 'Transcode']);
  // Without one, as before: an id derived from the item, and no MediaSourceId, which the item id is not.
  assert.match(plain.PlaySessionId, /^lantern-.+-9$/);
  assert.equal('MediaSourceId' in plain, false);
  assert.equal(plain.PlayMethod, 'DirectPlay');
});

// ---------------------------------------------------------------------------- box sets and playlists

// In the shape Emby 4.10.2 answered with (Docker, 2026-11-27), the library itself replayed from the fixtures.
const answeredWith = (value) => ({ status: 200, headers: {}, bodyBase64: body(value) });
const listed = (items) => answeredWith({ Items: items, TotalRecordCount: items.length });
const NIGHT_FILMS = { Id: '40', Name: 'Night Films', Type: 'BoxSet', DateCreated: '2026-11-26T23:14:43.0000000Z' };
const WEEKEND = { Id: '41', Name: 'Weekend Mix', Type: 'Playlist', DateCreated: '2026-11-26T23:14:43.0000000Z' };
const ROAD_SONGS = { Id: '42', Name: 'Road Songs', Type: 'Playlist', DateCreated: '2026-11-26T23:14:43.0000000Z' };
const recordedItems = (file) => JSON.parse(Buffer.from(JSON.parse(readFileSync(join(dir, 'fixtures', file), 'utf8')).response.bodyBase64, 'base64')).Items;
const [BLUE_HOUR, TEST_PATTERN] = recordedItems('get-f50751815e03afff.json');
const [PIONEER] = recordedItems('get-1a1acc0ef12705e1.json');
const [EPISODE_1, EPISODE_2] = recordedItems('get-5138056ed0675db9.json');

/** [lists] are the server's, [held] what each list holds by id, [videos] how many of a playlist's are video. */
function curated({ lists = [NIGHT_FILMS, WEEKEND, ROAD_SONGS], held = {}, videos = { 41: 4, 42: 0 }, series = [PIONEER], failLists = false, ignoresPaging = false, countFails = () => false, counted = true } = {}) {
  const replay = createReplayTransport({ dir: join(dir, 'fixtures'), identity: hostIdentityOf(dir, loadManifest(dir)) });
  const sent = [];
  const counting = { open: 0, most: 0 };
  const transport = {
    request(req) {
      sent.push(withoutEmbyClient(req));
      const { searchParams } = new URL(req.url);
      const types = (searchParams.get('IncludeItemTypes') || '').split(',');
      if (types.includes('BoxSet') || types.includes('Playlist')) {
        return failLists ? { status: 500, headers: {}, bodyBase64: body({}) } : listed(lists.filter((list) => types.includes(list.Type)));
      }
      const parent = searchParams.get('ParentId');
      if (searchParams.get('Limit') === '0') {
        if (countFails(parent)) return { status: 500, headers: {}, bodyBase64: body({}) };
        counting.open += 1;
        counting.most = Math.max(counting.most, counting.open);
        return new Promise((resolve) => setTimeout(resolve, 5)).then(() => {
          counting.open -= 1;
          return answeredWith({ Items: [], TotalRecordCount: videos[parent] ?? 0 });
        });
      }
      if (held[parent]) {
        const start = Number(searchParams.get('StartIndex'));
        const page = ignoresPaging ? held[parent] : held[parent].slice(start, start + Number(searchParams.get('Limit')));
        return answeredWith({ Items: page, ...(counted ? { TotalRecordCount: held[parent].length } : {}) });
      }
      if (searchParams.has('Ids')) return listed(series.filter((item) => searchParams.get('Ids').split(',').includes(item.Id)));
      return replay.request(req);
    },
  };
  return { ...hostFor(RECORDED, transport), sent, counting };
}

test('a box set and a playlist are picked by name, and a playlist with no video in it, as music, is not offered', async () => {
  const { engine, sent } = curated();

  assert.deepEqual(await engine.call('getFilters', ['collections']), [
    { id: 'collection', name: 'Collection', meaning: 'collection', options: [{ id: '40', name: 'Night Films' }], init: '40' },
  ]);
  assert.deepEqual(await engine.call('getFilters', ['playlists']), [
    { id: 'playlist', name: 'Playlist', meaning: 'playlist', options: [{ id: '41', name: 'Weekend Mix' }], init: '41' },
  ]);
  const counted = sent.filter((r) => r.url.includes('Limit=0')).map((r) => new URL(r.url).searchParams);
  assert.deepEqual(counted.map((p) => p.get('ParentId')).sort(), ['41', '42']);
  assert.equal(counted[0].get('IncludeItemTypes'), 'Movie,Video,Series,Episode,Season');
  assert.ok(!sent.some((r) => r.url.includes('ChildCount')), 'a count the server works out for every list is not asked for');
});

test('a list keeps the server\'s order, each card the one the library shows, an episode its series once', async () => {
  const { engine } = curated({ held: { 41: [EPISODE_2, BLUE_HOUR, EPISODE_1, TEST_PATTERN, { Id: '50', Name: 'A track', Type: 'Audio' }] } });
  const items = await engine.call('getMediaList', ['playlists', { page: 1 }]);
  const films = await engine.call('getMediaList', [MOVIES, { page: 1, filters: {} }]);
  const shows = await engine.call('getMediaList', [SHOWS, { page: 1, filters: {} }]);

  assert.deepEqual(items.map((item) => item.id), [SERIES, '9', '10']);
  assert.deepEqual(items[0], shows[0]);
  assert.deepEqual(items[1], films.find((item) => item.id === '9'));
});

test('a series the account cannot see is dropped from a list rather than shown as its episode', async () => {
  const { engine } = curated({ held: { 40: [EPISODE_1, TEST_PATTERN] }, series: [] });

  assert.deepEqual((await engine.call('getMediaList', ['collections', { page: 1 }])).map((item) => item.id), ['10']);
});

test('a server with no box set and no playlist lists its libraries alone, and one whose lists fail does too', async () => {
  const none = curated({ lists: [] }).engine;
  assert.deepEqual((await none.call('getCategories', [])).map((c) => c.id), [MOVIES, SHOWS]);
  assert.deepEqual(await none.call('getFilters', ['playlists']), []);
  assert.deepEqual(await none.call('getMediaList', ['collections', { page: 1 }]), []);

  const failing = curated({ failLists: true });
  assert.deepEqual((await failing.engine.call('getCategories', [])).map((c) => c.id), [MOVIES, SHOWS]);
  assert.ok(failing.logs.some((line) => line.message.startsWith('collections and playlists were left out')));
});

test('a list opens on the one made last, since Emby dates no change to one', async () => {
  const lists = [
    { ...NIGHT_FILMS, Id: '1', DateCreated: '2026-01-01T00:00:00.0000000Z' },
    { ...NIGHT_FILMS, Id: '2', DateCreated: '2026-05-01T00:00:00.0000000Z' },
    { ...NIGHT_FILMS, Id: '3' },
  ];
  const [{ init }] = await curated({ lists }).engine.call('getFilters', ['collections']);

  assert.equal(init, '3');
});

test('a list past one page pages, and a page that would only repeat a series reads on to something new', async () => {
  const film = (id) => ({ ...BLUE_HOUR, Id: id });
  const held = [...Array.from({ length: 499 }, (_, i) => film(`f${i}`)), EPISODE_1, ...Array.from({ length: 500 }, () => EPISODE_2), film('last')];
  const { engine, sent } = curated({ held: { 40: held } });
  const page = async (number) => (await engine.call('getMediaList', ['collections', { page: number, filters: { collection: '40' } }])).map((item) => item.id);

  assert.equal((await page(1)).length, 500);
  assert.deepEqual(await page(2), ['last']);
  assert.deepEqual(await page(3), []);
  assert.deepEqual(sent.filter((r) => r.url.includes('ParentId=40&')).map((r) => new URL(r.url).searchParams.get('StartIndex')), ['0', '500', '1000']);
});

test('a server that ignores the paging answers the whole list at once, and the list ends at its count', async () => {
  const { engine, sent } = curated({ held: { 40: Array.from({ length: 600 }, (_, i) => ({ ...BLUE_HOUR, Id: `f${i}` })) }, ignoresPaging: true });
  const page = (number) => engine.call('getMediaList', ['collections', { page: number, filters: { collection: '40' } }]);

  assert.equal((await page(1)).length, 600);
  assert.deepEqual(await page(2), []);
  assert.equal(sent.filter((r) => r.url.includes('ParentId=40&')).length, 1);
});

test('a playlist that cannot be counted is left out, and the box sets stay', async () => {
  const { engine } = curated({ countFails: (id) => id === '41' });

  assert.deepEqual((await engine.call('getCategories', [])).map((c) => c.id), [MOVIES, SHOWS, 'collections']);
});

test('playlists are counted eight at a time, however many the server has', async () => {
  const lists = Array.from({ length: 20 }, (_, i) => ({ ...WEEKEND, Id: `p${i}`, Name: `Mix ${i}` }));
  const videos = Object.fromEntries(lists.map((list) => [list.Id, 1]));
  const { engine, counting } = curated({ lists, videos });
  const [{ options }] = await engine.call('getFilters', ['playlists']);

  assert.equal(options.length, 20);
  assert.equal(counting.most, 8);
});

test('a server that ignores the paging and sends no count is read until it repeats a page', async () => {
  const held = Array.from({ length: 500 }, (_, i) => ({ ...BLUE_HOUR, Id: `f${i}` }));
  const { engine, sent } = curated({ held: { 40: held }, ignoresPaging: true, counted: false });
  const page = (number) => engine.call('getMediaList', ['collections', { page: number, filters: { collection: '40' } }]);

  assert.equal((await page(1)).length, 500);
  assert.deepEqual(await page(2), []);
  assert.equal(sent.filter((r) => r.url.includes('ParentId=40&')).length, 2);
});

test('a series asked for by id that comes back as something else is dropped, not shown as a series', async () => {
  const { engine } = curated({ held: { 40: [EPISODE_1, TEST_PATTERN] }, series: [{ ...BLUE_HOUR, Id: SERIES }] });

  assert.deepEqual((await engine.call('getMediaList', ['collections', { page: 1 }])).map((item) => item.id), ['10']);
});

test('a title passes its cast as billed with their roles and photos, its directors and writers with theirs, its studios, and no one else', async () => {
  const film = {
    Id: '9', Name: '双喜', Type: 'Movie',
    People: [
      { Name: '許承傑', Id: '1', Type: 'Director', PrimaryImageTag: 'tag1' },
      { Name: '刘冠廷', Id: '2', Role: 'Tim Kao', Type: 'Actor', PrimaryImageTag: 'tag2' },
      { Name: '余香凝', Id: '3', Role: '', Type: 'Actor' },
      { Name: '  ', Id: '4', Role: 'Nobody', Type: 'Actor' },
      { Name: '黄健玮', Id: '5', Role: 'Guest', Type: 'GuestStar' },
      { Name: 'Joe Writer', Id: '6', Type: 'Writer' },
      { Name: 'A Producer', Id: '7', Type: 'Producer' },
    ],
    Studios: [{ Name: 'Splash Pictures Inc.', Id: 642112 }],
  };
  const transport = scripted({ 'GET Items/9': { status: 200, headers: {}, bodyBase64: body(film) } });

  const detail = await hostFor(withKey, transport).engine.call('getMediaDetail', ['9']);

  assert.ok(transport.calls[0].url.includes('People%2CStudios'), transport.calls[0].url);
  assert.deepEqual(detail.credits, {
    cast: [
      { name: '刘冠廷', role: 'Tim Kao', photoUrl: `${SERVER}/emby/Items/2/Images/Primary?tag=tag2&maxWidth=240&quality=90` },
      { name: '余香凝' },
      { name: '黄健玮', role: 'Guest' },
    ],
    directors: [{ name: '許承傑', photoUrl: `${SERVER}/emby/Items/1/Images/Primary?tag=tag1&maxWidth=240&quality=90` }],
    writers: [{ name: 'Joe Writer' }],
    studios: ['Splash Pictures Inc.'],
  });
});

test('a title with no people or studios sends no credits, and a long cast is cut to the contract\'s fifty', async () => {
  const answer = (item) => scripted({ 'GET Items/9': { status: 200, headers: {}, bodyBase64: body({ Id: '9', Name: 'Film', Type: 'Movie', ...item }) } });
  const bare = await hostFor(withKey, answer({ People: [], Studios: [] })).engine.call('getMediaDetail', ['9']);
  const people = Array.from({ length: 60 }, (_, i) => ({ Name: `Actor ${i}`, Id: String(i), Type: 'Actor' }));
  const crowded = await hostFor(withKey, answer({ People: people })).engine.call('getMediaDetail', ['9']);

  assert.equal('credits' in bare, false);
  assert.deepEqual(Object.keys(crowded.credits), ['cast']);
  assert.equal(crowded.credits.cast.length, 50);
  assert.equal(crowded.credits.cast[49].name, 'Actor 49');
});

test('a film says its codec and the sound its source plays first, with what the sound is beyond its codec', async () => {
  const filmWith = (MediaStreams, DefaultAudioStreamIndex) => ({ Id: '9', Name: 'Film', Type: 'Movie', MediaSources: [{ Id: 'mediasource_9', DefaultAudioStreamIndex, MediaStreams }] });
  const optionOf = async (film) => {
    const transport = scripted({ 'GET Items/9': { status: 200, headers: {}, bodyBase64: body(film) } });
    return (await hostFor(withKey, transport).engine.call('getMediaDetail', ['9'])).playbackOptions[0];
  };
  const video = { Type: 'Video', Index: 0, Codec: 'hevc', Width: 3840, Height: 2160, VideoRange: 'DolbyVision' };
  const stereo = { Type: 'Audio', Index: 1, Codec: 'aac', Channels: 2, IsDefault: true };
  const atmos = { Type: 'Audio', Index: 2, Codec: 'truehd', Channels: 8, Profile: 'Dolby TrueHD + Dolby Atmos' };

  const film = await optionOf(filmWith([video, stereo, atmos], 2));
  assert.deepEqual(film.video, { width: 3840, height: 2160, range: 'dolbyVision', codec: 'hevc' });
  assert.deepEqual(film.audio, { codec: 'truehd', channels: 8, variant: 'atmos' }, 'the source\'s default index wins over a track marked default');
  assert.deepEqual((await optionOf(filmWith([video, atmos, stereo]))).audio, { codec: 'aac', channels: 2 }, 'without an index, the track marked default');

  const sound = async (Codec, Profile) => (await optionOf(filmWith([{ Type: 'Audio', Index: 1, Codec, Channels: 6, Profile }]))).audio;
  assert.deepEqual(
    await Promise.all([['dts', 'DTS-HD MA'], ['dts', 'DTS-HD MA + DTS:X'], ['eac3', 'Dolby Digital Plus + Dolby Atmos'], ['aac', 'Dolby Atmos'], ['DTS', 'DTS'], ['pcm_s24le', undefined]].map(([c, p]) => sound(c, p))),
    [
      { codec: 'dts', channels: 6, variant: 'dtsHdMa' },
      { codec: 'dts', channels: 6, variant: 'dtsX' },
      { codec: 'eac3', channels: 6, variant: 'atmos' },
      { codec: 'aac', channels: 6 },
      { codec: 'dts', channels: 6 },
      { channels: 6 },
    ],
  );
});

test('an episode says no sound or codec, which its listing does not carry', async () => {
  const detail = await replayed().engine.call('getMediaDetail', [SERIES]);

  assert.ok(detail.playbackOptions.every((o) => o.audio === undefined && o.video.codec === undefined), JSON.stringify(detail.playbackOptions));
});

// Browse's Folders (contract 39), in the shape Emby 4.10.3 answered (Docker, 2026-12-27), fields the plugin does not read left out.
const FOLDER_VIEWS = [
  { Id: 'films', Name: 'Films', Type: 'CollectionFolder', CollectionType: 'movies' },
  { Id: 'shows', Name: 'Shows', Type: 'CollectionFolder', CollectionType: 'tvshows' },
  { Id: 'clips', Name: 'Home clips', Type: 'CollectionFolder', CollectionType: 'homevideos' },
];
const LIGHTHOUSE = { Id: 'light', Name: 'Lighthouse', Type: 'Series', Path: '/media/Series/Lighthouse (2021)', OfficialRating: 'TV-14', IsFolder: true };
const HARBOUR = {
  Id: 'harbour', Name: 'Big Harbour', Type: 'Movie', Path: '/media/Films/Big Harbour (2019)/Big Harbour (2019).mkv', OfficialRating: 'PG',
  DateCreated: '2026-12-27T07:07:18.2992178Z', LocationType: 'FileSystem', MediaSources: [{ Id: 'harbour', Size: 7216620 }],
};
const lighthouseEpisode = (n, extra) => ({
  Id: `light-${n}`, Name: `Episode ${n}`, Type: 'Episode', SeriesId: 'light', Path: `/media/Series/Lighthouse (2021)/Season 01/Lighthouse S01E0${n}.mkv`, LocationType: 'FileSystem', ...extra,
});

/** A server whose folders are [held], by id, answering any other id as [gone] does. */
function foldered(held, gone = () => ({ status: 404, value: {} })) {
  const sent = [];
  const transport = {
    async request(req) {
      sent.push(new URL(req.url));
      const { pathname, searchParams: asked } = sent.at(-1);
      const parent = asked.get('ParentId');
      const listing = (Items, TotalRecordCount = Items.length) => ({ status: 200, value: { Items, TotalRecordCount } });
      const { status, value } = pathname.endsWith('/Views') ? listing(FOLDER_VIEWS)
        : asked.has('Ids') ? listing([LIGHTHOUSE].filter((item) => asked.get('Ids').split(',').includes(item.Id)))
          : held[parent] ? listing(held[parent].slice(Number(asked.get('StartIndex')), Number(asked.get('StartIndex')) + Number(asked.get('Limit'))), held[parent].length)
            : gone(pathname);
      return { status, headers: {}, bodyBase64: Buffer.from(JSON.stringify(value)).toString('base64') };
    },
  };
  return { engine: hostFor(withKey, transport).engine, sent };
}

test('folders start at the libraries Browse lists, a home video one in neither', async () => {
  const { engine: e } = foldered({});

  assert.deepEqual(await e.call('getFolder', [{}]), { folders: [{ id: 'films', name: 'Films' }, { id: 'shows', name: 'Shows' }] });
});

test('a folder lists its folders and its films by their files\' names, with the size and date where the server knows them', async () => {
  const { engine: e, sent } = foldered({ films: [
    { Id: 'boxed', Name: 'Boxed', Type: 'Folder', Path: '/media/Films/Boxed', IsFolder: true },
    HARBOUR,
    // A Windows server's path, a file it has not probed, a .strm it gives by its address, and what is no video.
    { Id: 'win', Name: 'Loose Film', Type: 'Movie', Path: 'D:\\Films\\Loose Film (2018).mkv', MediaSources: [{ Id: 'win', Size: 0 }] },
    { Id: 'strm', Name: 'Far Film', Type: 'Movie', Path: 'https://drive.example/secret-token/file.mkv' },
    { Id: 'poster', Name: 'Poster', Type: 'Photo', Path: '/media/Films/poster.jpg' },
  ] });

  const answer = await e.call('getFolder', [{ folderId: 'films' }]);

  assert.deepEqual(answer, {
    folders: [{ id: 'boxed', name: 'Boxed' }],
    videos: [
      { mediaId: 'harbour', optionId: 'harbour', name: 'Big Harbour (2019).mkv', rating: 'PG', size: 7216620, modifiedAt: '2026-12-27T07:07:18.2992178Z' },
      { mediaId: 'win', optionId: 'win', name: 'Loose Film (2018).mkv' },
      { mediaId: 'strm', optionId: 'strm', name: 'Far Film' },
    ],
  });
  assert.equal(sent.length, 1, 'a folder of films asks for no series');
});

test('a series, its seasons and its episodes name the series and carry its rating, which the server puts on none of them', async () => {
  const { engine: e } = foldered({
    shows: [LIGHTHOUSE],
    light: [{ Id: 'season', Name: 'Season 1', Type: 'Season', SeriesId: 'light', IsFolder: true }],
    season: [lighthouseEpisode(1), lighthouseEpisode(2, { Path: undefined, LocationType: 'Virtual' })],
  });

  assert.deepEqual((await e.call('getFolder', [{ folderId: 'shows' }])).folders, [{ id: 'light', name: 'Lighthouse', mediaId: 'light', rating: 'TV-14' }]);
  assert.deepEqual((await e.call('getFolder', [{ folderId: 'light' }])).folders, [{ id: 'season', name: 'Season 1', mediaId: 'light', rating: 'TV-14' }]);
  assert.deepEqual((await e.call('getFolder', [{ folderId: 'season' }])).videos,
    [{ mediaId: 'light', optionId: 'light-1', name: 'Lighthouse S01E01.mkv', rating: 'TV-14' }], 'an episode the server only knows is missing is no file');
});

test('a long folder is read on by its cursor, to the server\'s own count', async () => {
  const { engine: e, sent } = foldered({ films: Array.from({ length: 1000 }, (_, n) => ({ ...HARBOUR, Id: `film-${n}` })) });

  const first = await e.call('getFolder', [{ folderId: 'films' }]);
  const second = await e.call('getFolder', [{ folderId: 'films', cursor: first.nextCursor }]);

  assert.deepEqual([first.videos.length, second.videos.length], [500, 500]);
  assert.equal(new Set([...first.videos, ...second.videos].map((video) => video.mediaId)).size, 1000);
  assert.equal('nextCursor' in second, false);
  assert.deepEqual(sent.map((url) => url.searchParams.get('SortBy')), ['SortName', 'SortName'], 'pages of no fixed order could repeat a film');
});

test('a folder that is gone says so, where Emby answers with its libraries', async () => {
  const { engine: e } = foldered({}, () => ({ status: 200, value: { Items: FOLDER_VIEWS, TotalRecordCount: 3 } }));

  await assert.rejects(e.call('getFolder', [{ folderId: 'gone' }]), { code: Code.NOT_FOUND });
});

test('an episode or a season of a series the account cannot see is left out unless it has a rating of its own', async () => {
  const { engine: e } = foldered({ films: [
    { Id: 'season', Name: 'Season 1', Type: 'Season', SeriesId: 'hidden', IsFolder: true },
    { Id: 'rated-season', Name: 'Season 2', Type: 'Season', SeriesId: 'hidden', OfficialRating: 'TV-MA', IsFolder: true },
    lighthouseEpisode(1, { SeriesId: 'hidden' }),
    lighthouseEpisode(2, { SeriesId: 'hidden', OfficialRating: 'TV-MA' }),
    { Id: 'extras', Name: 'Extras', Type: 'Folder', IsFolder: true },
  ] });

  assert.deepEqual(await e.call('getFolder', [{ folderId: 'films' }]), {
    folders: [{ id: 'rated-season', name: 'Season 2', mediaId: 'hidden', rating: 'TV-MA' }, { id: 'extras', name: 'Extras' }],
    videos: [{ mediaId: 'hidden', optionId: 'light-2', name: 'Lighthouse S01E02.mkv', rating: 'TV-MA' }],
  });
});

test('a server that groups films or shows into collections is asked for them one by one', async () => {
  const { engine: e, sent } = foldered({ films: [HARBOUR] });
  await e.call('getFolder', [{ folderId: 'films' }]);

  assert.equal(sent[0].searchParams.get('CollapseBoxSetItems'), 'false');
});
