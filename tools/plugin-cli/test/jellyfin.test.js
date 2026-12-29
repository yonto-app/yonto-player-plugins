import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadManifest } from '../src/manifest.js';
import { createHost } from '../src/host/index.js';
import { createReplayTransport } from '../src/transport/replay.js';
import { createEngine } from '../src/engines/quickjs.js';
import { Code } from '../src/errors.js';
import { scratchDir } from '../src/scratch-dir.js';
import { BOX_SET_ID, CONFIG, DEVICE, MOVIE_ID, PLAYLIST_ID, PLAY_SESSION, SERIES_ID } from '../scripts/write-jellyfin-fixtures.js';

// A fixtures-only regression test for a plugin that lives outside this package, the way
// iyingshi.test.js is: plugins/jellyfin is otherwise only exercised by `doctor --replay`,
// a manual command, so a regression there would not fail `npm test`.
//
// The real gate is JsJellyfinPluginAdapterTest, which runs the same plugin against
// MockWebServer with the deleted Kotlin adapter's own unedited assertions. What this file adds is
// that the URLs the plugin builds stay exactly the ones the fixtures were written for —
// fixture identity is sha256(url + "\n" + body), so a changed query parameter fails here
// as NO_FIXTURE rather than quietly against a live server.
const dir = fileURLToPath(new URL('../../../plugins/jellyfin/', import.meta.url));

/** [answer] answers what it returns a response for, and the recordings the rest. */
function engine(answer = () => null) {
  const manifest = loadManifest(dir);
  const replay = createReplayTransport({ dir: join(dir, 'fixtures') });
  // What went out, bodies included, which the host's own log of requests leaves out.
  const sent = [];
  const transport = { request: (req) => { sent.push(req); return answer(req) || replay.request(req); } };
  const storeDir = scratchDir('lp-jellyfin-');
  const host = createHost({
    pluginDir: dir,
    // The manifest as it ships, not one edited to allow the server: serverUrl is a `url`
    // field, so the configured host is contributed by the rule both hosts apply. A test
    // that arranged the allowlist would be arranging the thing it means to prove.
    manifest,
    config: CONFIG,
    transport,
    storeDir,
  });
  return { engine: createEngine({ dir, host }), requests: host.requests, sent };
}

test('only movie and tv show libraries become categories, with the server\'s collections and playlists after them', async () => {
  const categories = await engine().engine.call('getCategories', []);

  assert.deepEqual(categories.map((c) => c.id), ['lib-movies', 'lib-shows', 'collections', 'playlists']);
  assert.deepEqual(categories.slice(2), [
    { id: 'collections', name: 'Collections', meaning: 'collections', home: false },
    { id: 'playlists', name: 'Playlists', meaning: 'playlists', home: false },
  ]);
  assert.ok(categories[0].thumbnailUrl.includes('/Items/lib-movies/Images/Primary'));
});

test('filters offer type statically, and the genres and years the library actually holds', async () => {
  const filters = await engine().engine.call('getFilters', ['lib-movies']);

  assert.deepEqual(filters.map((f) => f.id), ['type', 'genre', 'year', 'sort']);
  assert.deepEqual(filters[0].options.map((o) => o.id), ['Movie', 'Series']);
  assert.deepEqual(filters[1].options.map((o) => o.id), ['Action', 'Drama']);
  assert.deepEqual(filters[2].options.map((o) => o.id), ['2014', '2010', '2008']);
  assert.deepEqual(filters[3].options.map((o) => o.id), ['added', 'title', 'year', 'rating']);
  assert.equal(filters[3].init, 'added');
  assert.deepEqual(filters.map((f) => f.meaning), ['type', 'genre', 'year', 'sort']);
  assert.deepEqual(filters[0].options.map((o) => o.meaning), ['movies', 'series']);
  assert.deepEqual(filters[3].options.map((o) => o.meaning), ['recentlyAdded', 'title', 'year', 'rating']);
});

test('a listing asks for the year and the ids alone, never the fields a summary cannot carry', async () => {
  const { engine: e, requests } = engine();
  await e.call('getMediaList', ['lib-movies', { page: 1, filters: {} }]);

  const { url } = requests[0];
  assert.ok(url.includes('Fields=ProductionYear%2CProviderIds'));
  assert.ok(!url.includes('Overview'));
  assert.ok(!url.includes('Genres'));
});

test('a title carries the database ids the server knows it by', async () => {
  const items = await engine().engine.call('getMediaList', ['lib-movies', { page: 1, filters: {} }]);

  assert.deepEqual(items.find((item) => item.id === MOVIE_ID).ids, { tmdb: '9003', imdb: 'tt9000003' });
  assert.equal(items.find((item) => item.type === 'SERIES').ids, undefined);

  const detail = await engine().engine.call('getMediaDetail', [MOVIE_ID]);
  assert.deepEqual(detail.ids, { tmdb: '9003', imdb: 'tt9000003' });
});

test('images are asked for at the size they will be drawn at, not the size they are stored at', async () => {
  const items = await engine().engine.call('getMediaList', ['lib-movies', { page: 1, filters: {} }]);

  const movie = items.find((item) => item.id === MOVIE_ID);
  assert.ok(movie.posterUrl.includes('maxWidth=480'));
  assert.ok(movie.posterUrl.includes('quality=90'));
  assert.ok(movie.backdropUrl.includes('maxWidth=1920'));
});

// A track, redeemed on Play, because what the server sends is for one play on one device and a
// detail is cached and kept.
test('a movie has one Play option, a track the direct-play endpoint redeems when no device is named', async () => {
  const { engine: e, requests } = engine();
  const detail = await e.call('getMediaDetail', [MOVIE_ID]);

  assert.equal(detail.type, 'MOVIE');
  assert.deepEqual(detail.playbackOptions, [{ label: 'Play', id: MOVIE_ID, track: MOVIE_ID, video: { width: 3840, height: 1606, range: 'dolbyVision', codec: 'hevc' } }]);
  assert.equal(requests.some((r) => r.url.includes('/MediaSegments/')), false, 'a detail asks for no stream');

  const stream = await e.call('getStream', [MOVIE_ID]);
  assert.ok(stream.url.includes(`/Videos/${MOVIE_ID}/stream`));
  assert.ok(stream.url.includes('static=true'));
  assert.equal(stream.mimeType, 'video/mp4');
  assert.equal(stream.session, undefined);
  assert.equal(requests.some((r) => r.url.includes('/PlaybackInfo')), false, 'a download asks the server nothing');
});

test('a movie offers its text subtitle files, a format the host cannot play asked for as SubRip', async () => {
  const stream = await engine().engine.call('getStream', [MOVIE_ID]);
  const subtitles = `${CONFIG.serverUrl}/Videos/${MOVIE_ID}/${MOVIE_ID}/Subtitles`;

  // The PGS file is a picture and the MOV_TEXT track is inside the video, so neither is offered.
  assert.deepEqual(stream.subtitles, [
    { url: `${subtitles}/0/Stream.srt`, label: 'English', language: 'eng', mimeType: 'application/x-subrip', forced: false, default: true },
    { url: `${subtitles}/1/Stream.srt`, label: 'Korean', language: 'kor', mimeType: 'application/x-subrip', forced: false, default: false },
  ]);
});

test('an episode is a track whose stream offers its own subtitle files, and one without any offers none', async () => {
  const { engine: e, requests } = engine();
  const options = (await e.call('getMediaDetail', [SERIES_ID])).playbackOptions;
  const first = await e.call('getStream', [options[0].track]);
  const second = await e.call('getStream', [options[1].track]);

  assert.deepEqual(options.map((o) => o.track), ['ep1', 'ep2']);
  // The listing asks for each episode's size and never its streams, which would weigh every open of the show.
  assert.ok(requests[1].url.includes('Fields=Width%2CHeight%2COverview%2CPremiereDate%2CChapters%2CDateModified%2CContainer&'), requests[1].url);
  assert.ok(!requests[1].url.includes('MediaStreams'), requests[1].url);
  assert.ok(requests[2].url.includes('/Items/ep1?Fields=MediaStreams'), requests[2].url);
  assert.ok(first.url.includes('/Videos/ep1/stream'), first.url);
  assert.equal(first.headers.Authorization, `MediaBrowser Token="${CONFIG.apiKey}"`);
  assert.deepEqual(first.subtitles, [{
    url: `${CONFIG.serverUrl}/Videos/ep1/ep1/Subtitles/0/Stream.ass`,
    label: 'Chinese',
    language: 'chi',
    mimeType: 'text/x-ssa',
    forced: true,
    default: false,
  }]);
  assert.equal(second.subtitles, undefined);
});

test('an episode says its size from the listing, and only the film its range, from its own streams', async () => {
  const options = (await engine().engine.call('getMediaDetail', [SERIES_ID])).playbackOptions;

  assert.deepEqual(options.map((o) => o.video), [{ width: 1920, height: 1080 }, { width: 3840, height: 2160 }]);
});

test('a series becomes one option per episode, labelled, seasoned and numbered', async () => {
  const detail = await engine().engine.call('getMediaDetail', [SERIES_ID]);

  assert.equal(detail.type, 'SERIES');
  assert.deepEqual(detail.playbackOptions.map((o) => o.label),
    ['S1E01 · Earthfall', 'S1E02 · Caches']);
  assert.deepEqual(detail.playbackOptions.map((o) => o.season), [1, 1]);
  assert.deepEqual(detail.playbackOptions.map((o) => o.episode), [1, 2]);
});

test('an episode says its name for its row, and no still where the server has none', async () => {
  const detail = await engine().engine.call('getMediaDetail', [SERIES_ID]);

  assert.deepEqual(detail.playbackOptions.map((o) => o.about), [{ title: 'Earthfall' }, { title: 'Caches' }]);
});

test('an episode with no still names its file as stored for a frame, the static stream with the login in a header', async () => {
  const detail = await engine().engine.call('getMediaDetail', [SERIES_ID]);

  const preview = detail.playbackOptions[0].preview;
  assert.ok(/\/Videos\/[^/]+\/stream\?static=true$/.test(preview.url), preview.url);
  assert.ok(preview.headers.Authorization.startsWith('MediaBrowser Token='), 'the login goes in a header, as a stream\'s does');
  assert.equal(preview.headers['User-Agent'], 'Yonto Player/0.1.0');
  assert.ok(!/api_key|ApiKey/i.test(preview.url));
});

test('an episode with no artwork of its own borrows the series backdrop', async () => {
  const items = await engine().engine.call('getMediaList', ['lib-shows', { page: 1, filters: {} }]);

  const episode = items.find((item) => item.id === 'ep1');
  assert.ok(episode.backdropUrl.includes(`/Items/${SERIES_ID}/Images/Backdrop`),
    `expected the series backdrop, got ${episode.backdropUrl}`);
  assert.ok(episode.backdropUrl.includes('tag=pioneerBackdropTag'));
});

test('the api key travels as a header and never in a url', async () => {
  const { engine: e, requests } = engine();
  const detail = await e.call('getMediaDetail', [MOVIE_ID]);
  const stream = await e.call('getStream', [MOVIE_ID]);
  const expected = `MediaBrowser Token="${CONFIG.apiKey}"`;

  assert.equal(requests[0].requestHeaders.Authorization, expected);
  assert.ok(!requests[0].url.includes(CONFIG.apiKey), 'an API call carries the key in its header, not its URL');

  // A poster goes to the image loader and a stream to the player, neither of which speaks
  // yonto.fetch. A 12.x server reads a key from one place only — an `Authorization`
  // header — so those two say what to send rather than signing themselves, and the key
  // stays out of every URL that gets logged, cached or put in a bug report.
  assert.equal(stream.headers.Authorization, expected);
  assert.ok(!stream.url.includes(CONFIG.apiKey));
  assert.ok(!detail.posterUrl.includes(CONFIG.apiKey));
  assert.deepEqual(await e.call('getImageHeaders', []), { Authorization: expected });
  assert.equal(stream.headers['User-Agent'], 'Yonto Player/0.1.0');
});

test('a url the fixtures were not written for is a miss, never a silently wrong answer', async () => {
  const { engine: e } = engine();

  await assert.rejects(
    () => e.call('getMediaList', ['lib-movies', { page: 7, filters: {} }]),
    (error) => error.code === Code.NO_FIXTURE,
  );
});

test('a movie\'s intro and outro become segments in seconds, and an Unknown one is left out', async () => {
  const { engine: e, requests } = engine();
  const stream = await e.call('getStream', [MOVIE_ID]);

  assert.deepEqual(stream.segments, [{ type: 'intro', start: 5, end: 20 }, { type: 'credits', start: 580, end: 596 }]);
  assert.ok(requests.some((r) => r.url.endsWith(`/MediaSegments/${MOVIE_ID}`)));
});

test('an episode asked for by its track carries its recap, and a server that has no segments still plays it', async () => {
  const e = engine().engine;

  // The intro that ends where it starts is dropped, and the outro with no end runs to the end.
  assert.deepEqual((await e.call('getStream', ['ep1'])).segments, [{ type: 'recap', start: 0, end: 12.5 }, { type: 'credits', start: 500 }]);
  assert.equal((await e.call('getStream', ['ep3'])).segments.length, 32);
  const plain = await e.call('getStream', ['ep2']);
  assert.match(plain.url, /\/Videos\/ep2\/stream/);
  assert.equal('segments' in plain, false);
});

test('with what the device plays, the server is asked, and a stream it converts is its HLS without the key it wrote in', async () => {
  const { engine: e, requests } = engine();
  const stream = await e.call('getStream', [MOVIE_ID, { device: DEVICE }]);

  const asked = requests.find((r) => r.url.includes(`/Items/${MOVIE_ID}/PlaybackInfo`));
  assert.ok(asked, 'the server was asked to decide');
  assert.equal(asked.method, 'POST');
  assert.equal(stream.mimeType, 'application/x-mpegURL');
  assert.ok(stream.url.startsWith(`${CONFIG.serverUrl}/videos/${MOVIE_ID}/master.m3u8?`), stream.url);
  assert.ok(stream.url.includes(`PlaySessionId=${PLAY_SESSION}`), stream.url);
  assert.equal(/ApiKey|api_key/i.test(stream.url), false, stream.url);
  assert.equal(stream.headers.Authorization, `MediaBrowser Token="${CONFIG.apiKey}"`);
  assert.equal(stream.headers['User-Agent'], 'Yonto Player/0.1.0');
  assert.deepEqual(JSON.parse(stream.session), { playSessionId: PLAY_SESSION, mediaSourceId: MOVIE_ID, playMethod: 'Transcode' });
  // A conversion's HLS carries no subtitle track, so the text one inside the file is offered as a
  // file beside the two that already were, and the stream keeps its segments.
  assert.deepEqual(stream.subtitles.map((s) => s.label), ['English', 'Korean', 'German']);
  assert.equal(stream.subtitles[2].url, `${CONFIG.serverUrl}/Videos/${MOVIE_ID}/${MOVIE_ID}/Subtitles/3/Stream.srt`);
  assert.deepEqual(stream.segments, [{ type: 'intro', start: 5, end: 20 }, { type: 'credits', start: 580, end: 596 }]);
});

test('the device the server is told about is its decoders, sizes, bit depth and the screen\'s range', async () => {
  const { engine: e, sent } = engine();
  await e.call('getStream', [MOVIE_ID, { device: DEVICE }]);

  const { DeviceProfile, SubtitleStreamIndex } = JSON.parse(sent.find((r) => r.url.includes('/PlaybackInfo')).body);
  assert.equal(SubtitleStreamIndex, -1, 'no subtitle is ever burned in');
  assert.deepEqual(DeviceProfile.DirectPlayProfiles, [{
    Type: 'Video', Container: 'mp4,m4v,mov,mkv,webm,ts,mpegts,m2ts', VideoCodec: 'h264,hevc', AudioCodec: 'aac,mp3,ac3,eac3,dts,dca',
  }]);
  assert.deepEqual(DeviceProfile.CodecProfiles.map((p) => p.Codec), ['h264', 'hevc']);
  assert.deepEqual(DeviceProfile.CodecProfiles[1].Conditions.map((c) => [c.Property, c.Value]), [
    ['Width', '1920'], ['Height', '1080'], ['VideoBitDepth', '8'], ['VideoRangeType', 'SDR|DOVIWithSDR'],
  ]);
  // Encoded to H.264, and HEVC the device plays copied, in fMP4, the HLS container AVPlayer takes HEVC in.
  assert.equal(DeviceProfile.TranscodingProfiles[0].Protocol, 'hls');
  assert.equal(DeviceProfile.TranscodingProfiles[0].VideoCodec, 'h264,hevc');
  assert.equal(DeviceProfile.TranscodingProfiles[0].Container, 'mp4');
});

test('wma audio codec is expanded to all WMA aliases in direct play profile', async () => {
  const { engine: e, sent } = engine();
  await e.call('getStream', [MOVIE_ID, { device: { ...DEVICE, audio: ['aac', 'wma'] } }]);
  const { DeviceProfile } = JSON.parse(sent.find((r) => r.url.includes('/PlaybackInfo')).body);
  assert.equal(DeviceProfile.DirectPlayProfiles[0].AudioCodec, 'aac,wma,wmav1,wmav2,wmapro,wmalossless');
});

const SOFTWARE = { containers: ['mkv'], video: ['h264', 'hevc', 'av1'], audio: ['aac', 'dts', 'truehd'], hdr: ['hdr10'] };
const answered = (value) => ({ status: 200, headers: {}, bodyBase64: Buffer.from(JSON.stringify(value), 'utf8').toString('base64') });

/** An engine whose film is [film] and whose server plays it as stored. */
function decidingFilm(film) {
  return engine((req) => {
    if (req.url.includes(`/Items/${MOVIE_ID}/PlaybackInfo`)) {
      return answered({ PlaySessionId: 'p', MediaSources: [{ Id: MOVIE_ID, SupportsDirectPlay: true }] });
    }
    if (new URL(req.url).pathname.endsWith(`/Items/${MOVIE_ID}`)) return answered({ Id: MOVIE_ID, Name: 'Film', Type: 'Movie', ...film });
    return null;
  });
}

const softwareProfileSent = (sent) => JSON.parse(sent.findLast((r) => r.url.includes('/PlaybackInfo')).body).DeviceProfile.DirectPlayProfiles[1];

test('what the software player plays is a second direct play profile, of the video the device decodes, never Dolby Vision', async () => {
  const sdr = decidingFilm({ Container: 'mkv', MediaStreams: [{ Type: 'Video', Codec: 'hevc', VideoRangeType: 'SDR' }] });
  await sdr.engine.call('getStream', [MOVIE_ID, { device: { ...DEVICE, softwarePlayer: SOFTWARE } }]);
  assert.deepEqual(softwareProfileSent(sdr.sent), { Type: 'Video', Container: 'mkv', VideoCodec: 'h264,hevc', AudioCodec: 'aac,dts,dca,truehd' });

  const shownFor = async (VideoRangeType, hdr) => {
    const { engine: e, sent } = decidingFilm({ Container: 'mkv', MediaStreams: [{ Type: 'Video', Codec: 'hevc', VideoRangeType }] });
    await e.call('getStream', [MOVIE_ID, { device: { ...DEVICE, softwarePlayer: { ...SOFTWARE, hdr } } }]);
    return softwareProfileSent(sent) !== undefined;
  };
  assert.equal(await shownFor('HDR10', ['hdr10']), true);
  assert.equal(await shownFor('HDR10', []), false, 'a player naming no HDR range, as on an SDR screen');
  assert.equal(await shownFor('DOVIWithHDR10', ['hdr10', 'dolbyVision']), false);
  for (const type of ['DOVIWithEL', 'DOVIWithHDR10Plus', 'DOVIWithELHDR10Plus', 'DOVIInvalid']) {
    assert.equal(await shownFor(type, ['hdr10']), false, `${type}, Jellyfin 10.11's`);
  }
});

test('a file played as stored says its container where Jellyfin names it, and is a hint where it does not', async () => {
  const typeOf = async (Container) => {
    const { engine: e } = decidingFilm({ Container, MediaStreams: [] });
    return (await e.call('getStream', [MOVIE_ID, { device: DEVICE }])).mimeType;
  };

  assert.equal(await typeOf('mkv'), 'video/x-matroska');
  assert.equal(await typeOf('mov,mp4,m4a,3gp,3g2,mj2'), 'video/mp4');
  assert.equal(await typeOf(undefined), 'video/mp4');
});

test('a device with no HEVC decoder is sent H.264 in transport stream', async () => {
  const { engine: e, sent } = engine();
  // Not recorded: the request is what is checked, so the miss after it is expected.
  await e.call('getStream', [MOVIE_ID, { device: { ...DEVICE, video: [DEVICE.video[0]] } }]).catch(() => {});

  const { DeviceProfile } = JSON.parse(sent.find((r) => r.url.includes('/PlaybackInfo')).body);
  assert.equal(DeviceProfile.TranscodingProfiles[0].VideoCodec, 'h264');
  assert.equal(DeviceProfile.TranscodingProfiles[0].Container, 'ts');
});

test('a screen that shows HDR10 lets HDR10, HDR10+ and Dolby Vision with an HDR10 layer play as stored', async () => {
  const { engine: e, sent } = engine();
  // Not recorded: the request is what is checked, so the miss after it is expected.
  await e.call('getStream', [MOVIE_ID, { device: { ...DEVICE, hdr: ['hdr10'] } }]).catch(() => {});

  const { DeviceProfile } = JSON.parse(sent.find((r) => r.url.includes('/PlaybackInfo')).body);
  assert.equal(DeviceProfile.CodecProfiles[0].Conditions[3].Value, 'SDR|DOVIWithSDR|HDR10|HDR10Plus|DOVIWithHDR10');
});

test('a file the server says plays as stored is the direct-play endpoint, under the server\'s own session', async () => {
  const stream = await engine().engine.call('getStream', ['ep1', { device: DEVICE }]);

  assert.match(stream.url, /\/Videos\/ep1\/stream\?static=true/);
  assert.equal(stream.mimeType, 'video/mp4');
  assert.deepEqual(JSON.parse(stream.session), { playSessionId: 'play-session-2', mediaSourceId: 'ep1', playMethod: 'DirectPlay' });
});

test('a server that cannot decide still plays the file as stored', async () => {
  const stream = await engine().engine.call('getStream', ['ep2', { device: DEVICE }]);

  assert.match(stream.url, /\/Videos\/ep2\/stream\?static=true/);
  assert.equal(stream.session, undefined);
});

test('a report hands the server back its own play session and method, so the stop ends its conversion', async () => {
  const { engine: e, sent } = engine();
  const { session } = await e.call('getStream', [MOVIE_ID, { device: DEVICE }]);
  // The one without a session is jellyfin-play-state.test.js's, scripted: its session is made from
  // the install id, which the CLI derives from this checkout's path, so no fixture could hold it.
  await e.call('reportPlayback', [{ mediaId: MOVIE_ID, event: 'stop', paused: true, position: 30, session }]);

  const decided = JSON.parse(sent.find((r) => r.url.endsWith('/Sessions/Playing/Stopped')).body);
  assert.equal(decided.PlaySessionId, PLAY_SESSION);
  assert.equal(decided.PlayMethod, 'Transcode');
});

// Dolby Vision with any other layer is Dolby Vision, the strongest thing the file is.
test('each range type Jellyfin names becomes the contract\'s, and one it does not know says no range', async () => {
  const rangeFor = async (VideoRangeType) => {
    const film = { Id: 'f', Name: 'Film', Type: 'Movie', MediaStreams: [{ Type: 'Video', Width: 1920, Height: 1080, VideoRangeType }] };
    const transport = { async request() { return { status: 200, headers: {}, bodyBase64: Buffer.from(JSON.stringify(film)).toString('base64') }; } };
    const host = createHost({ pluginDir: dir, manifest: loadManifest(dir), config: CONFIG, transport, storeDir: scratchDir('lp-jellyfin-') });
    return (await createEngine({ dir, host }).call('getMediaDetail', ['f'])).playbackOptions[0].video.range;
  };

  assert.deepEqual(
    await Promise.all(['SDR', 'HDR10', 'HDR10Plus', 'HLG', 'DOVI', 'DOVIWithHDR10', 'DOVIWithHLG', 'DOVIWithSDR', 'Unknown'].map(rangeFor)),
    ['sdr', 'hdr10', 'hdr10plus', 'hlg', 'dolbyVision', 'dolbyVision', 'dolbyVision', 'dolbyVision', undefined],
  );
});

// Box sets and playlists: the fixtures in the shape a 12.4 server lists them, and scripted servers for the rest.
test('a box set and a video playlist are picked by name, and each lists its titles in the server\'s order', async () => {
  const { engine: e } = engine();

  assert.deepEqual(await e.call('getFilters', ['collections']), [
    { id: 'collection', name: 'Collection', meaning: 'collection', options: [{ id: BOX_SET_ID, name: 'Night Films' }], init: BOX_SET_ID },
  ]);
  assert.deepEqual(await e.call('getFilters', ['playlists']), [
    { id: 'playlist', name: 'Playlist', meaning: 'playlist', options: [{ id: PLAYLIST_ID, name: 'Weekend Mix' }], init: PLAYLIST_ID },
  ]);
  const boxSet = await e.call('getMediaList', ['collections', { page: 1, filters: { collection: BOX_SET_ID } }]);
  assert.deepEqual(boxSet.map((item) => item.title), ['Big Buck Bunny', 'The Boy in the Plastic Bubble']);
  const playlist = await e.call('getMediaList', ['playlists', { page: 1 }]);
  assert.deepEqual(playlist.map((item) => [item.id, item.type]), [[SERIES_ID, 'SERIES'], [MOVIE_ID, 'MOVIE'], ['m2', 'MOVIE']]);
});

test('a title in a list is the card the library shows, and an episode is its series as the library lists it', async () => {
  const { engine: e } = engine();
  const [series, film] = await e.call('getMediaList', ['playlists', { page: 1, filters: { playlist: PLAYLIST_ID } }]);
  const library = await e.call('getMediaList', ['lib-movies', { page: 1, filters: {} }]);

  assert.deepEqual(film, library.find((item) => item.id === MOVIE_ID));
  assert.deepEqual(series, library.find((item) => item.id === SERIES_ID));
});

const listing = (items, extra = {}) => answered({ Items: items, TotalRecordCount: items.length, StartIndex: 0, ...extra });
const isListsAsk = (url) => /IncludeItemTypes=[^&]*(BoxSet|Playlist)/.test(url);

/** A server whose lists are [lists] and whose list `7` holds [held], each page cut from it as a server would. */
function curated({ lists = [{ Id: '7', Name: 'Mix', Type: 'Playlist', MediaType: 'Video', ChildCount: 1 }], held = [], series = [], failLists = false, ignoresPaging = false, counted = true } = {}) {
  return engine((req) => {
    const { searchParams } = new URL(req.url);
    if (isListsAsk(req.url)) {
      if (failLists) return { status: 500, headers: {}, bodyBase64: '' };
      const types = searchParams.get('IncludeItemTypes').split(',');
      return listing(lists.filter((list) => types.includes(list.Type)));
    }
    if (searchParams.get('ParentId') === '7' || lists.some((list) => list.Id === searchParams.get('ParentId'))) {
      const start = ignoresPaging ? 0 : Number(searchParams.get('StartIndex'));
      const page = ignoresPaging ? held : held.slice(start, start + Number(searchParams.get('Limit')));
      return answered({ Items: page, StartIndex: start, ...(counted ? { TotalRecordCount: held.length } : {}) });
    }
    if (searchParams.has('Ids')) return listing(series.filter((item) => searchParams.get('Ids').split(',').includes(item.Id)));
    return null;
  });
}

test('a server with no box set and no playlist lists its libraries alone', async () => {
  const { engine: e } = curated({ lists: [] });

  assert.deepEqual((await e.call('getCategories', [])).map((c) => c.id), ['lib-movies', 'lib-shows']);
  assert.deepEqual(await e.call('getFilters', ['collections']), []);
  assert.deepEqual(await e.call('getFilters', ['playlists']), []);
  assert.deepEqual(await e.call('getMediaList', ['collections', { page: 1 }]), []);
  assert.deepEqual(await e.call('getMediaList', ['playlists', { page: 1 }]), []);
});

test('lists the server cannot give leave the libraries as they were', async () => {
  const { engine: e } = curated({ failLists: true });

  assert.deepEqual((await e.call('getCategories', [])).map((c) => c.id), ['lib-movies', 'lib-shows']);
});

test('a music playlist and an empty one are not offered, and nor is a category with only those', async () => {
  const { engine: e } = curated({
    lists: [
      { Id: '1', Name: 'Road Songs', Type: 'Playlist', MediaType: 'Audio', ChildCount: 9 },
      { Id: '2', Name: 'Emptied', Type: 'Playlist', MediaType: 'Video', ChildCount: 0 },
      { Id: '3', Name: 'Noir', Type: 'BoxSet', MediaType: 'Unknown' },
    ],
  });

  assert.deepEqual((await e.call('getCategories', [])).map((c) => c.id), ['lib-movies', 'lib-shows', 'collections']);
  assert.deepEqual(await e.call('getFilters', ['playlists']), []);
});

test('a list opens on the one made or added to last', async () => {
  const lists = [
    { Id: '1', Name: 'Older', Type: 'BoxSet', DateCreated: '2026-01-02T00:00:00.0000000Z', DateLastMediaAdded: '0001-01-01T00:00:00.0000000Z' },
    { Id: '2', Name: 'Added to', Type: 'BoxSet', DateCreated: '2025-01-01T00:00:00.0000000Z', DateLastMediaAdded: '2026-03-01T00:00:00.0000000Z' },
    { Id: '3', Name: 'Undated', Type: 'BoxSet' },
  ];
  const { engine: e, sent } = curated({ lists });
  const [{ init, options }] = await e.call('getFilters', ['collections']);
  await e.call('getMediaList', ['collections', { page: 1 }]);

  assert.equal(init, '2');
  assert.deepEqual(options.map((o) => o.id), ['1', '2', '3']);
  assert.ok(sent.some((r) => r.url.includes('ParentId=2&')), 'a listing with nothing picked is the list it opens on');
});

const film = (id) => ({ Id: id, Name: `Film ${id}`, Type: 'Movie' });
const episodeOf = (seriesId, id) => ({ Id: id, Name: `Episode ${id}`, Type: 'Episode', SeriesId: seriesId, SeriesName: `Show ${seriesId}` });
const show = (id, extra = {}) => ({ Id: id, Name: `Show ${id}`, Type: 'Series', OfficialRating: 'TV-MA', ...extra });

test('an episode or a season is its series once, with the series\' own rating, and what is not a video is dropped', async () => {
  const held = [
    episodeOf('s9', 'e1'), film('f1'), { Id: 'season', Name: 'Season 2', Type: 'Season', SeriesId: 's9' },
    episodeOf('s9', 'e2'), { Id: 'a1', Name: 'Track', Type: 'Audio' }, { Id: 'v1', Name: 'Home video', Type: 'Video' },
    episodeOf('hidden', 'e3'), { Id: 'orphan', Name: 'No series', Type: 'Episode' },
  ];
  const { engine: e, sent } = curated({ held, series: [show('s9')] });
  const items = await e.call('getMediaList', ['playlists', { page: 1, filters: { playlist: '7' } }]);

  assert.deepEqual(items.map((item) => [item.id, item.type, item.rating]), [
    ['s9', 'SERIES', 'TV-MA'], ['f1', 'MOVIE', undefined], ['v1', 'MOVIE', undefined],
  ]);
  const asked = sent.filter((r) => r.url.includes('Ids='));
  assert.equal(asked.length, 1);
  assert.ok(asked[0].url.includes('Ids=s9%2Chidden&'), 'each series is asked for once');
});

test('series are asked for forty at a time, so the address stays short enough for any server', async () => {
  const held = Array.from({ length: 85 }, (_, i) => episodeOf(`s${i}`, `e${i}`));
  const { engine: e, sent } = curated({ held, series: held.map((episode) => show(episode.SeriesId)) });
  const items = await e.call('getMediaList', ['playlists', { page: 1, filters: { playlist: '7' } }]);

  assert.equal(items.length, 85);
  assert.deepEqual(items.slice(0, 3).map((item) => item.id), ['s0', 's1', 's2']);
  assert.deepEqual(sent.filter((r) => r.url.includes('Ids=')).map((r) => new URL(r.url).searchParams.get('Ids').split(',').length), [40, 40, 5]);
});

test('a list past one page pages, and a page that would only repeat a series reads on to something new', async () => {
  const held = [
    ...Array.from({ length: 499 }, (_, i) => film(`f${i}`)), episodeOf('s1', 'e0'),
    ...Array.from({ length: 500 }, (_, i) => episodeOf('s1', `e${i + 1}`)),
    film('last'),
  ];
  const { engine: e, sent } = curated({ held, series: [show('s1')] });
  const page = async (number) => (await e.call('getMediaList', ['playlists', { page: number, filters: { playlist: '7' } }])).map((item) => item.id);

  assert.equal((await page(1)).length, 500);
  assert.deepEqual(await page(2), ['last']);
  assert.deepEqual(await page(3), []);
  assert.deepEqual(sent.filter((r) => r.url.includes('ParentId=7')).map((r) => new URL(r.url).searchParams.get('StartIndex')), ['0', '500', '1000']);
});

test('a page asked for out of turn is walked to from the start, so it holds what that page would', async () => {
  const held = [...Array.from({ length: 500 }, (_, i) => film(`f${i}`)), film('second')];
  const { engine: e } = curated({ held });

  const second = await e.call('getMediaList', ['playlists', { page: 2, filters: { playlist: '7' } }]);
  const first = await e.call('getMediaList', ['playlists', { page: 1, filters: { playlist: '7' } }]);
  assert.deepEqual(second.map((item) => item.id), ['second']);
  assert.equal(first.length, 500);
});

test('a server that ignores the paging answers the whole list at once, and the list ends at its count', async () => {
  const { engine: e, sent } = curated({ held: Array.from({ length: 600 }, (_, i) => film(`f${i}`)), ignoresPaging: true });
  const page = (number) => e.call('getMediaList', ['playlists', { page: number, filters: { playlist: '7' } }]);

  assert.equal((await page(1)).length, 600);
  assert.deepEqual(await page(2), []);
  assert.equal(sent.filter((r) => r.url.includes('ParentId=7')).length, 1);
});

test('a server that ignores the paging and sends no count is read until it repeats a page', async () => {
  const held = Array.from({ length: 500 }, (_, i) => film(`f${i}`));
  const { engine: e, sent } = curated({ held, ignoresPaging: true, counted: false });
  const page = (number) => e.call('getMediaList', ['playlists', { page: number, filters: { playlist: '7' } }]);

  assert.equal((await page(1)).length, 500);
  assert.deepEqual(await page(2), []);
  assert.deepEqual(await page(3), []);
  assert.equal(sent.filter((r) => r.url.includes('ParentId=7')).length, 2);
});

test('a series asked for by id that comes back as something else is dropped, not shown as a series', async () => {
  const { engine: e } = curated({ held: [episodeOf('s9', 'e1'), film('f1')], series: [{ ...film('s9') }] });

  assert.deepEqual((await e.call('getMediaList', ['playlists', { page: 1, filters: { playlist: '7' } }])).map((item) => item.id), ['f1']);
});

test('a title passes its cast as billed with roles and photos, its directors, writers and studios, and no composer', async () => {
  const { engine: e, requests } = engine();
  const detail = await e.call('getMediaDetail', [MOVIE_ID]);

  assert.ok(requests[0].url.includes('People%2CStudios'), requests[0].url);
  assert.equal(detail.credits.cast[0].name, 'John Travolta');
  assert.equal(detail.credits.cast[0].role, 'Tod Lubitch');
  assert.match(detail.credits.cast[0].photoUrl, /\/Items\/p1\/Images\/Primary\?tag=pt1&maxWidth=240&quality=90$/);
  assert.deepEqual(detail.credits.cast[1], { name: "Glynnis O'Connor", role: 'Gina Biggs' });
  assert.equal(detail.credits.directors.length, 1);
  assert.match(detail.credits.directors[0].photoUrl, /\/Items\/p3\/Images\/Primary\?tag=pt3&/);
  assert.deepEqual([detail.credits.directors[0].name, detail.credits.writers, detail.credits.studios], ['Randal Kleiser', [{ name: 'Douglas Day Stewart' }], ['Spelling-Goldberg Productions']]);
});

test('a film says its codec and its default sound, Jellyfin\'s spatial format or the profile saying what it is beyond its codec', async () => {
  const soundOf = async (MediaStreams) => {
    const film = { Id: 'f', Name: 'Film', Type: 'Movie', MediaStreams };
    const transport = { async request() { return { status: 200, headers: {}, bodyBase64: Buffer.from(JSON.stringify(film)).toString('base64') }; } };
    const host = createHost({ pluginDir: dir, manifest: loadManifest(dir), config: CONFIG, transport, storeDir: scratchDir('lp-jellyfin-') });
    return (await createEngine({ dir, host }).call('getMediaDetail', ['f'])).playbackOptions[0];
  };
  const film = await soundOf([
    { Type: 'Video', Codec: 'av1', Width: 1920, Height: 1080 },
    { Type: 'Audio', Codec: 'aac', Channels: 2 },
    { Type: 'Audio', Codec: 'dts', Channels: 8, IsDefault: true, Profile: 'DTS-HD MA', AudioSpatialFormat: 'DTSX' },
  ]);

  assert.equal(film.video.codec, 'av1');
  assert.deepEqual(film.audio, { codec: 'dts', channels: 8, variant: 'dtsX' });
  assert.deepEqual((await soundOf([{ Type: 'Audio', Codec: 'truehd', Channels: 8, AudioSpatialFormat: 'DolbyAtmos' }])).audio, { codec: 'truehd', channels: 8, variant: 'atmos' });
  assert.equal((await soundOf([{ Type: 'Video', Codec: 'mpeg2video', Width: 720, Height: 576 }])).video.codec, undefined);
});

// Browse's Folders (contract 39), in the shape Jellyfin 12.4 answered (Docker, 2026-12-27), fields the plugin does not read left out.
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
  return { engine: createEngine({ dir, host: createHost({ pluginDir: dir, manifest: loadManifest(dir), config: CONFIG, transport, storeDir: scratchDir('lp-jellyfin-') }) }), sent };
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

// Jellyfin 12.4 answers a folder that is gone with 400, and older ones with their libraries.
test('a folder that is gone says so, and a server only refusing the listing does not', async () => {
  const askedFor = (gone) => foldered({}, gone).engine.call('getFolder', [{ folderId: 'gone' }]);

  await assert.rejects(askedFor((path) => ({ status: path.endsWith('/Items/gone') ? 404 : 400, value: {} })), { code: Code.NOT_FOUND });
  await assert.rejects(askedFor((path) => (path.endsWith('/Items/gone') ? { status: 404, value: {} } : { status: 200, value: { Items: FOLDER_VIEWS, TotalRecordCount: 3 } })), { code: Code.NOT_FOUND });
  await assert.rejects(askedFor((path) => ({ status: path.endsWith('/Items/gone') ? 200 : 500, value: { Id: 'gone' } })), { code: Code.UNAVAILABLE });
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

// A user's settings can put libraries into one view, whose own children are no libraries.
test('a view of grouped libraries opens on them, a mixed one in neither', async () => {
  const library = (Id, CollectionType) => ({ Id, Name: Id, Type: 'CollectionFolder', CollectionType });
  const user = { Configuration: { GroupedFolders: ['films', 'more', 'mixed', 'shows'] } };
  const top = [library('films', 'movies'), library('more', 'movies'), library('alone', 'movies'), library('mixed'), library('shows', 'tvshows'), library('clips', 'homevideos')];
  const { engine: e } = foldered({
    movies: [{ Id: 'resume', Name: 'Continue Watching', Type: 'UserView', CollectionType: 'movieresume' }],
    films: [HARBOUR],
  }, (path) => {
    if (path.endsWith('/Items/movies')) return { status: 200, value: { Id: 'movies', Name: 'Movies', Type: 'UserView', CollectionType: 'movies' } };
    if (path.endsWith('/Items')) return { status: 200, value: { Items: top, TotalRecordCount: top.length } };
    return { status: 200, value: user };
  });

  const { folders } = await e.call('getFolder', [{ folderId: 'movies' }]);

  assert.deepEqual(folders, [{ id: 'films', name: 'films' }, { id: 'more', name: 'more' }]);
  assert.equal((await e.call('getFolder', [{ folderId: folders[0].id }])).videos.length, 1);
});

test('a library that lists libraries of its own is no view of grouped ones', async () => {
  const listing = { films: [{ Id: 'resume', Name: 'Continue Watching', Type: 'UserView', CollectionType: 'movieresume' }] };
  const { engine: e } = foldered(listing, (path) => (path.endsWith('/Items/films')
    ? { status: 200, value: { Id: 'films', Name: 'Films', Type: 'CollectionFolder', CollectionType: 'movies' } }
    : { status: 200, value: { Items: [], TotalRecordCount: 0 } }));

  await assert.rejects(e.call('getFolder', [{ folderId: 'films' }]), { code: Code.NOT_FOUND });
});
