# plex plugin

A [Plex Media Server](https://developer.plex.tv/pms/), read through its documented API.
Like `plugins/jellyfin/`, nothing here is scraped: the server is the viewer's own and the API has an OpenAPI spec (1.2.3 when this was written).

## Two ways to a server

Every server is one library in the app's sense, the second level behind Home's badge (not one of a Plex server's own library sections, which are this plugin's categories, with its collections and playlists after them), and a source can have both kinds at once: the typed server's library first, then one per server a login shares (2026-09-25).

**A server the viewer typed** (`serverUrl`, with the optional `token` beside it) is read exactly as it was before the sign-in existed.
This is how a viewer reaches their own server, since the host binds nothing to a server the account owns.
Its library is `typed`, named by its address, and is the one read when nothing else is picked, without asking `yonto.session`; its media ids are the bare `ratingKey`, as they always were.
The typed token goes to that library alone, never to a shared server's.
A login signed out, unreadable or no longer listing the picked server leaves the typed library standing alone, except that a picked shared server whose list cannot be read is `unreachable` rather than silently swapped for the typed one.
With no typed server a bare id is `notFound`: it was a typed server's, and a shared server's `ratingKey` of the same number is another title.
The token field's label says what the design's *The typed token* says: the token Plex shows an owner is usually their whole account's, and typing it hands that to the plugin by the viewer's choice.

**Or the viewer logs in with a code** (`{ "type": "linkLogin", "service": "plex.tv" }`, contract 18).
The host runs the sign-in from `contracts/link-logins.json`, holds the account token, and lists the account's servers for `yonto.session.servers()`; the plugin cannot reach plex.tv or clients.plex.tv at all (`lint` refuses a manifest that could), and asks neither.
Each server the account shares and does not own is a library (`getSubSources`, with `catalogsAreRemote`, since the list is the account's), and a shared server's media ids are `<server id>|<ratingKey>` so History finds a title on its own server whichever library is picked.
A server is reached over its `https` `*.plex.direct` connections only. With none remembered, the plugin probes them all at once with `GET /identity`, which a server answers without a token, as Plex's own clients do: one after another, two direct connections that drop packets (a friend behind CGNAT) spend the call's budget on connect timeouts before the relay is asked. The first direct connection to answer with a 2xx wins (an error answer counts as none); a relay wins only if no direct one answers within a second of it, since a relay is bandwidth-capped. The winner is kept in `yonto.store` (`connection:<server id>`) and asked straight away next time, a relay for ten minutes only so the direct ones are probed again; one that stops answering, or answers with an error, is let go and the connections probed once more, and none answering is `unreachable`.
**A television's call waits for every request it started**, so a probing call ends only when its dead connections time out (15 s on the device), while the CLI's returns as soon as the plugin does. That is why a relay is kept for ten minutes rather than probed past on every call.
The host attaches that server's own token to every request, poster and stream on those hosts, so the plugin sends no token there: not in its headers, not in `stream.headers`, not from `getImageHeaders()`, which signs the typed server alone.
A 401 or 403 from a shared server is `yonto.session.refused()` and then `unavailable`, and the next call's `servers()` asks plex.tv again; only the host's own request refused drops the login.
Signed out with nothing typed, every call is `unauthenticated` with a sentence saying to log in or type a server.
Logged in with nothing typed and no server shared (the account's only server is the viewer's own, which is never bound), every call, `getSubSources` included, is `misconfigured`: *No Plex server is shared with this account. For your own server, add its address and token by editing the source in Settings.* `misconfigured` because the viewer is logged in and what is missing is the form's server; the app shows it as *Plex needs attention* with that sentence, and the Settings row as *Needs more details*.

**Bundled as a named exception** (2026-09-25).
`*.plex.direct` spells the address it resolves to, so this plugin's reach is effectively any address, private ones included, and it runs with no dialog because it is our own code (`docs/agents/plugins.md`, *What is decided*).
`BundledPluginsTest` holds the manifest to exactly `*.plex.direct` plus the typed host, so widening it fails there.

**What is real and what is not.**
The typed path is measured against a real (unclaimed) server, below.
Everything past a link is **unverified**: no Plex account exists, so the resources answer, a shared server accepting the token the host attaches, whether a server minds that token beside this plugin's own `X-Plex-Client-Identifier`, and how a real relay-only server behaves have never been seen.

## Auth

- A server answers with or without a token depending on how its owner set it up: an unclaimed server answers anyone, and a claimed one answers without a token only to networks listed in *Settings → Network → List of IP addresses and networks that are allowed without auth* (`allowedNetworks`).
  Otherwise every call needs `X-Plex-Token`.
- The typed token goes **only in a header**, and only to the typed server: `X-Plex-Token` on every API call, in `stream.headers` for the player, and through `getImageHeaders()` for artwork.
  Plex also reads it from a query argument of the same name, and this plugin never uses that, because a URL ends up in logs and caches.
- Artwork of the typed server is signed because it is the typed host: the host signs `getImageHeaders()` for a profile's `url` fields and never for a `*.` entry (`ImageRequestHeaders.signableHosts`). A shared server's artwork is signed by the host with the server's own token.
- A 401 or 403 from the typed server is `unauthenticated`, with a sentence that depends on whether a token is saved: check it, or add one.
  Its body goes with it as `serverSaid`, for the app to quote after the sentence.
  Signed out it is raised with `{ signIn: false }`, since nothing is bound to a typed server then and no plex.tv sign-in can answer it: the app shows the sentence as refused access and offers no login.
  Signed in it is not, and the plugin calls `yonto.session.refused()` first: a typed IP literal matching one of the account's servers' connections is bound to that server's plex.tv credential (`LinkSignIn.bindingsOf`), which the host sends over the typed token once `/identity` confirms the server, so the refusal may be plex.tv's.
  `onImageHeadersRefused` answers `renewable: false`, since only the viewer can replace a typed token.
- Every call also sends `X-Plex-Product: Yonto Player` and `X-Plex-Client-Identifier: lantern-<installId>`, which is how Plex tells clients apart in its dashboard.

## Endpoints

| Method | Plex call |
|---|---|
| `getCategories` | `GET /library/sections/all`, kept to `type` `movie` and `show` (a music library is `artist`), then `GET /library/sections/{key}/collections` for each and `GET /playlists?playlistType=video` |
| `getFilters` | a section's: none asked, a static Sort group; Collections' and Playlists': the same calls that list them (Collections' ask for the sections first) |
| `getMediaList` | `GET /library/sections/{key}/all?sort&X-Plex-Container-Start&X-Plex-Container-Size`, 60 a page, the sort `episode.addedAt:desc` unless another is picked; a collection's is `GET /library/collections/{ratingKey}/children` and a playlist's `GET /playlists/{ratingKey}/items`, paged the same and never sorted, after the calls that list them when none is picked |
| `getMediaDetail` | `GET /library/metadata/{ratingKey}?includeMarkers=1`, plus `/allLeaves` for a show's episodes; a film's version and each episode a `track` |
| `getStream` | `GET /library/metadata/{ratingKey}?includeMarkers=1` of the film or episode, for its part, its subtitle files and its markers; with the device, then `GET /` and `GET /video/:/transcode/universal/decision` |
| `search` | `GET /hubs/search?query&limit=50`, keeping the `movie` and `show` hubs |
| `getFolder` | the sections for the root, else `GET /library/sections/{key}/folder?parent&X-Plex-Container-Start&X-Plex-Container-Size` |
| `getContinueWatching` | `GET /library/onDeck`: an episode is its show's summary with `optionId` the episode, a movie as it is |
| `reportPlayback` | `GET /:/timeline?identifier&ratingKey&key=/library/metadata/<rk>&state=playing\|paused\|stopped&time&duration` (ms), and `X-Plex-Session-Identifier` for a play the server decided; a `stop` with `finished` then `GET /:/scrobble?identifier&key=<rk>`, so the last word is watched |
| `setPlayed` | `GET /:/scrobble` or `/:/unscrobble` with `identifier=com.plexapp.plugins.library&key=<rk>` |
| artwork | `/photo/:/transcode?url=<thumb or art>&width&height&minSize=1&upscale=1` |
| playback | the part's own `key`, `/library/parts/{id}/{changestamp}/file.<container>`: Plex's direct play |
| a conversion | `/video/:/transcode/universal/start.m3u8` with the decision's own query |
| a subtitle file | the subtitle stream's own `key`, `/library/streams/{id}`: the file as stored |

Every call sends `Accept: application/json`; without it Plex answers XML.
Everything comes back inside a `MediaContainer`, and an answer without one is `unavailable`.
Paging arguments go in the query rather than as headers, which Plex accepts too, so each page is its own fixture.

## The latest first (2026-10-29)

A Home shelf is a library's first page with no filters, so a listing is the latest first, and the Sort group (Recently added, Title, Year, Rating) opens on that.
`episode.addedAt:desc` is a show section's *Last Episode Date Added*, which on PMS 1.43.4 moved a show to the top when an episode was added; a film section answers it as its own `addedAt:desc`, so one sort serves both and a listing needs no section type.
Sort and its four options and the Collection and Playlist filters each carry a `meaning`, so the app words them in the viewer's language; the English `name` beside it is what an app from before shows. A list stays as the server names it. The Collections and Playlists categories carry a `meaning` too, so Browse names them in the viewer's language; a library keeps the server's name.
`/library/sections/{key}/sorts` lists what a section takes.

## Collections and playlists (2026-11-26)

an earlier issue. The shape is the one Jellyfin's and Emby's box sets and playlists take too, and needs nothing of the contract.

- **Two categories after the sections, Collections and Playlists, each only where the server has one, in Browse and not on Home** (2026-11-26). The Apple TV's Browse and Home show and word them as the other apps do. The category's one filter names the list (`collection`, `playlist`), and its `init` is the list changed last (`updatedAt`), which a listing with nothing picked is too. The host keeps filters for a day, so after a list is edited Browse may open on the one it opened on before, and one deleted since is `notFound` until the filters are asked for again. No Sort: a list keeps the server's order. Not a filter on each section, whose Sort always sends a choice and would fight a collection's own order, and no section holds a playlist that spans them; not a category per list, since a server with fifty would put fifty shelves on Home.
- **A list is never a title.** A collection as a series of its films would be one click less, but the page has no age rating of its own, so a junior profile would play a film through it that its own page refuses, and History would hold the collection. Each card is the server's own title, weighed and opened as anywhere else. So playing one does not go on to the next in the list.
- **An episode or a season is its show**, once, where the list first has it, with the episode's `contentRating` and none of its place. An episode as a title of its own would keep its place in the list, but a grown-up's rating is kept by title id, so a show rated 18+ would still open by its episodes; and History would hold it apart from the show, and a subtitle search would take it for a film.
- **A page is never only what was listed before**: the host takes a page with nothing new as the end, and sixty episodes of one show are one card, so `curatedPage` reads on past them. It remembers how far the last list was walked (`lastWalk`), and a page asked for out of turn, as after a restart, is walked to from the start. The list ends at the server's `totalSize`, or without one at a page that is not full. A junior profile from which a whole page is hidden sees the list end there, as in a section, and a page of one hidden show does that sooner.
- A clip is a film. Anything else (a track, a photo) is dropped, and so is an episode or a season that names no show.
- An empty list is not offered (`childCount`, which Plex sends as a string, and `leafCount`), nor a playlist whose `playlistType` is not `video`. Two collections of one name, which two sections may have, are told apart as `Marvel (Movies)`.
- The lists are read with `ask`, so a server that refuses or drops them leaves its sections as they were, without Collections or Playlists, and is not a login refused; nor is a shared server's connection let go when it has answered the same call (`target.answered`). A list request that hangs does hold the call up, as any request does on a device. A list's own titles are read with `get`, like a section's.
- **Not seen on a real server.** The calls and fields are from Plex's API documentation and python-plexapi's source, with `/library/collections/{id}/children` (a collection's own `key`, smart ones included) rather than the newer `/items`. The fixtures wrap recorded items in hand-written containers. Unseen: whether the paging arguments page these two calls as they do a section (a server ignoring them answers it all at once, which is read as the end), whether `includeGuids` is read there, and what a shared server's lists look like to a friend.

## Folders (2026-12-27)

Browse's Folders: the manifest declares `browsesFolders` and still 23, since a library plays without them.
The call is Plex Web's own *By Folder* and python-plexapi's; Plex's published API leaves it out.
The root is the libraries `getCategories` lists. A folder's id is the server and the folder's own `key` (`/library/sections/1/folder?parent=3`), and an id of any other shape is `notFound` without a request, since it goes into the address.
A film and an episode are videos named by their part's `file`, or by their title where the server names none.
An episode's `mediaId` is its show, and it carries its show's `contentRating` itself. A film with several versions is one row, the first one's.

Checked against an unclaimed Plex Media Server 1.43.6 in Docker:

- **A film in a folder of its own is listed as the folder**, with the film inside. A show and a season are plain folders, with nothing that says which title they are, so an age limit weighs only the episodes in them.
- Two files of one film are two films until the server matches them online, so each is its own row.
- A folder is paged by the container's start and size, and answers `totalSize`. Without a size the server logs that the call will be a 400 in a later version, so one is always sent.
- **A folder that is gone answers 200 and empty**, exactly as an empty one does, so it reads as empty. One deleted from the disk still listed its film until the server scanned again. Only a library that is gone is a 404.

Not seen, for want of an account: a shared server's folders, and whether it tells a friend its files' names.

## Play state (contract 23)

Documented by Plex's API: [the PMS OpenAPI](https://developer.plex.tv/pms/) for `/:/timeline`, `/:/scrobble`, `/:/unscrobble` and `/library/onDeck`, and the metadata fields `viewCount`, `viewOffset` (milliseconds), `lastViewedAt` (epoch seconds), and `leafCount`/`viewedLeafCount` on a show.

- A movie or episode is `played` when `viewCount > 0` and there is no `viewOffset`; with an offset it is being watched (again), `played: false` and `position` the offset in seconds, as Plex Web shows it. Plex leaves `viewCount` out of an unwatched title, so none means `played: false`. A show is `played` only by its leaf counts (its own `viewCount` is 1 after one episode), and says nothing when it has none.
- Each option's `id` is the item's `ratingKey` (the episode's, or the film's own for every version of a film), bare even on a shared server, since the `mediaId` names the server.
- Reports are GETs, like everything here, through the same typed or shared path. **A write the server refuses is thrown as `unavailable` and never calls `yonto.session.refused()`**, so a friend's library that takes no writes cannot sign the viewer out of reading it. A shared write also takes any answer as final (`fetchShared`'s `anyAnswerStands`): a read treats a non-2xx from the kept connection as a dead one and probes again, which a refusing friend would cause on every report. A finished `stop` scrobbles even when its timeline failed.
- On Deck is Plex's own list, so it holds the next unwatched episode as well as the one half watched (a half-watched episode there keeps its own `viewOffset`, so it has a `position`; the unwatched next one has none and carries the show's `lastViewedAt`, which no real half-watched answer has confirmed since the recorded list is empty).
- **Measured on a real unclaimed server (1.43.4, 2026-10-18)**: `viewCount`, `lastViewedAt`, a show's leaf counts and the effect of scrobble and unscrobble. `/:/timeline` answered 200 with `playbackState: "ignore"` and wrote no `viewOffset`, with or without a session id, a prior fetch of the part or a play queue id, and `/:/progress` did not either; with no account the server has no user to record it for. So **the timeline's effect on `viewOffset`, `viewOffset` itself, and a shared server's answer to a write have never been seen**; the tests script them from the documentation.
- The fixtures are not re-recorded for state (an unclaimed server had none to record). `get-c7100431eb1bcbc3.json` is a real On Deck answer from that server, empty, with its URL rewritten to `localhost:18400` as the others are.

## External subtitles (contract 23)

Checked on 2026-10-18 against an unclaimed Plex Media Server 1.43.4 in Docker, with SRT and SAMI files beside a film and an episode, and played on a TV emulator.

- A part's subtitle files are its `Stream` entries with `streamType` 3 and a `key` of their own (`/library/streams/{id}`); a track inside the file has no `key`. The key is joined onto the server's address like a part key, so it must be a path on that host (the same check).
- **`allLeaves` and a season's `children` carry no streams** (measured, and the recorded `allLeaves` fixture has none), and only a title's own detail does. So an episode is a `track` (the manifest declares `playbackTokens`) whose `getStream` asks for that episode's detail when it is played: one request then, not one per episode when the show opens. The token is the episode's media id (`<server id>|<ratingKey>` on a shared server), so it is redeemed on its own server. ~~A film keeps its `stream`, since its detail has the streams.~~ A film is a `track` too since 1.6.0 (*What the device plays*).
- Plex serves the file as stored (`?format=srt` answered an empty body for a SAMI one), so only SRT, WebVTT and SSA/ASS are offered.
- The label is `displayTitle`, which **Plex words in the language the request asks for**: the same file is 中文 with no `Accept-Language` and Chinese with `en`. `language` is `languageTag` (`zh`).
- No token is put in a subtitle's address: it is fetched like the stream, with the typed token in the stream's headers or, on a shared server, the server's own token the host attaches per hop.

## Intro and credits (contract 24)

A stream's `segments` are the item's `Marker` entries, asked for with `includeMarkers=1` on the metadata call (`metadataOf`, so every `getStream`).
`intro` and `credits` are kept and any other type is not; `startTimeOffset` and `endTimeOffset` are milliseconds, sent as seconds.
A credits marker with `final: true` is sent with no `end`, since Plex means the end of the file; any other marker that does not end after it starts is dropped, because a missing `end` means the end of the video and only credits may.
Declared at 23, not 24: `segments` is a result field an older app drops, so the plugin keeps its older users.
**What is measured and what is not (2026-10-22, Plex 1.43.4 on the unclaimed Docker server):** `includeMarkers=1` is accepted and the answer is otherwise unchanged. That server returned no `Marker` for a row written into its `taggings` table by hand, so the `Marker` shape (`type`, `startTimeOffset`, `endTimeOffset`, `final`) is from python-plexapi's source and Plex's support pages, not from a real answer, and the fixtures' markers are hand-written in that shape. Check it against a server that has detected markers before relying on it.

## Episode numbers (contract 25)

An episode's option carries `episode`, its `index`, beside `season`, and only when the server has both `parentIndex` and `index`: the host asks TheIntroDB by those numbers, so the label's `S1E00` defaults for an unnumbered episode are never sent as numbers.
The plugin still declares 23, since `episode` is a result field an older app drops.

## What a copy is (contract 27)

Each version of a film carries `video`: its `Media`'s `width` and `height`, and a range from its part's video stream (`streamType` 1), `dolbyVision` where `DOVIPresent`, else `hdr10` for a `colorTrc` of `smpte2084`, `hlg` for `arib-std-b67`, and `sdr` otherwise (an SDR stream lists no `colorTrc` at all).
An episode carries its size alone, from `allLeaves`' `Media`, which lists no streams.
Plex names no HDR10+, so a file with it reads HDR10. Declared at 23 still.
A version also carries `video.codec` from its `Media`'s `videoCodec`, and `audio` from its part's sound: the stream `selected`, else `default`, else the first, else what the `Media` sums up (`audioCodec`, `audioChannels`, `audioProfile`). Plex calls DTS `dca`, and DTS-HD MA its `ma` profile or `dca-ma`; it has no field for Atmos or DTS:X, so those are read from the track's own titles, and only where they are a kind of its codec. An episode's option carries the codec too, which `allLeaves`' `Media` has, and no sound; a series' page says neither. Contract 32, declared at 23 still; checked against the recorded clip (H.264, mono AAC) and hand-written answers, so the Atmos titles in particular are unconfirmed on a real server.

An episode's option carries `about` for its row: its `thumb` at 640×360 through the server's transcoder, `title`, `summary`, `duration` in minutes and `originallyAvailableAt`; only an episode with both its numbers. Contract 33, declared at 23 still.

An episode with no `thumb` carries `preview`: its first part's own path, the address direct play reads, with the typed token in `X-Plex-Token` and the part's `size` and the episode's `updatedAt` as its version, which the app reads one frame from for the row (`docs/design/2026-12-09-episode-frames.md`).
A Plex episode nearly always has a `thumb`, which the server makes from the video itself, so this is the rare one.
Chapter thumbnails are not used: `allLeaves` lists no chapters.
A live check on Plex Media Server 1.43.6 in Docker (2026-12-09) found that reading the part in ranges, and whole, opens no session in `/status/sessions`, sets no `viewCount`, `viewOffset` or `lastViewedAt`, and records no history; a `/:/timeline` and `/:/scrobble` for another episode showed at once, so the empty answers were not a blind query. The server was unclaimed, so the reads carried no `X-Plex-Token`; a claimed server with a user's token was not tried.

## Cast and crew (contract 31)

From the detail's `Role`, `Director` and `Writer` tags and its `studio`, which a detail sends unasked: a tag's `tag` is the name, a role's `role` the character, and a tag's `thumb`, usually an address on Plex's own image host, goes through the server's photo transcoder like a poster, so the app signs it the same way. Checked against hand-written answers only, with no real server.
At most 50 of the cast and 10 of each other part are sent, and a title with none sends no `credits`. Declared at 23 still.

## The server's name

`getSourceName` answers a typed server's `friendlyName` from `/`, with the typed token, signed in through plex.tv beside it or not, since the typed server is the one the viewer named; signed in with no server typed, the source is the account's servers, so it answers no name and an unnamed source stays Plex.
It has no contract version, since an older app never asks.

## What the device plays (2026-10-24)

`docs/design/2026-10-24-a-server-converts-what-the-device-cannot-play.md` is the design; Jellyfin's and Emby's `AGENTS.md` have the same section for their servers.
Measured against the unclaimed Docker Plex 1.43.4 with the 8K, HDR10, HLG, AVI and HEVC MKV clips, Dolby Vision 8.1 and 5 clips made with `dovi_tool`, and an H.264 MKV.

- **The manifest declares `deviceProfile`**, so a player's `getStream(track, { device })` asks `GET /video/:/transcode/universal/decision` and reads the first part's `decision`: `directplay` is the part as before, `transcode` (which includes copying the video into HLS) is `start.m3u8`, and anything else, or a failure, is the file as stored. A film is a `track`, one per version, redeemed on Play.
- **The device is the profile extras over `Generic`.** Plex answers 400 to a decision with no `X-Plex-Platform`, and a named platform brings its own profile (`Android`'s converts every MP4 not `optimizedForStreaming`); `Generic`'s is empty (`Resources/Profiles/Generic.xml`), so the device is only what `X-Plex-Client-Profile-Extra` says (`profileExtraOf`): an HLS `add-transcode-target` of H.264, `append-transcode-target-codec` for HEVC when the device decodes it (a codec list in the target is not read), an `add-direct-play-profile` of the device's containers and codecs in Plex's names (`mpegts`, `mov`, DTS as `dca`), and per video codec `add-limitation`s on `video.width`, `video.height` and `video.bitDepth`. Plex logs which limitation applied (`video.width limitation applies: 7680 > 1920`).
- **The software player's containers**: where the device sends `softwarePlayer` (the Apple apps, for VLCKit), a second `add-direct-play-profile` of its containers, the video codecs it lists that the device also decodes, and its audio, so an H.264 or HEVC MKV plays as stored, only where the version's range (`videoOf`: `DOVIPresent`, else its `colorTrc`) is SDR or one the player's `hdr` names (on the Mac as on iOS, what its screen shows), and never Dolby Vision, which VLC cannot show, so those are still converted for AVPlayer. Checked against the Docker 1.43.4 for an Apple device: the HEVC and H.264 MKVs went from `transcode` to `directplay`, the Dolby Vision 8.1 and 5 MKVs and the AVI stayed converted.
- **A resumed play's place is the decision's `offset`**, on `start.m3u8` too since it takes the decision's query. Without it Plex starts its transcoder at 0 for the first request and then kills it and starts again at `-ss` the place when the player seeks there (`Killing job` in the log); with it there is one job at the place, and the playlist stays the whole title with `#EXT-X-START:TIME-OFFSET` at it, so the player's own seek lands where it expects. Checked against the Docker 1.43.4 with a 91 s AVI resumed at 60 s.
- **No bitrate cap.** With `maxVideoBitrate`, Plex counts a file it has not deeply analysed as `2147483647kbps` (*media requires deep analysis*) and turns direct streaming off, converting an MKV it would otherwise copy; without one it copies (H.264 from an MKV, HEVC into fMP4). `videoResolution` is the largest decoder's size, which caps a conversion.
- **Tone mapping needs Plex Pass.** Without it the server has no tone-mapping setting and converts HDR to 8-bit H.264 untouched (`format=pix_fmts=yuv420p`). So the range is a limitation only when the root (`GET /`) says `myPlexSubscription: true`, read once per server and token while the plugin runs and asked again after a failed read: `video.colorTrc` not in the transfers the screen cannot show (`smpte2084` for HDR10, HDR10+ and Dolby Vision's PQ layer, `arib-std-b67` for HLG), and `video.DOVIBLCompatID` not `0` (profile 5, whose only layer is its own) unless the screen shows Dolby Vision. Plex honoured both, and `video.DOVIProfile` and `video.DOVIPresent` too. A Plex Pass server whose owner turned tone mapping off converts HDR for its range all the same, untouched, as Jellyfin does with its setting off; whether it is on is not a viewer's to read.
- **The conversion's address carries everything.** `start.m3u8` refuses a session the decision has not seen (*Denying access due to session lacking decision*), so it takes the decision's own query: the session, `X-Plex-Session-Identifier`, the product, client id, platform and profile, all of which Plex reads from the query. The player sends only the typed token in a header, as for a file. Plex names fMP4 segments `.ts` and serves them as `video/MP2T` after an `EXT-X-MAP` of `header`; ExoPlayer and AVPlayer both play them.
- **The session** is fresh for each play (the install id, the time and a random part; Plex keys its conversion by it). `session` is `{ playSession, method }`, and a report names it as `X-Plex-Session-Identifier`: the stopped timeline then ends the conversion (*Stopping transcode session*, *Whacked session*), as `/video/:/transcode/universal/stop?session` does.
- **Subtitles**: `subtitles=none`, so nothing is burned in. Plex serves no file for a track inside the video (`/library/streams/{id}` answers 501 for one), and none of `auto`, `segmented`, `sidecar` or `embedded` put one in its HLS, so a conversion offers only the subtitle files beside the video.
- **The decision and the root are read with `ask`**, for which any answer is final: a refusal never calls `yonto.session.refused()` or lets go of the kept connection, since a friend's server refusing a conversion is not the login refused (a connection that does not answer at all is still probed past, as for any call).

Not seen: a tone-mapped conversion (no Plex Pass), a shared server's decision (no account), and a real Dolby Vision file.

## Things that will bite you


- **Genres are on the detail call only.** A listing's items carry no `Genre`, so the detail is where genres come from.
- **An episode's title is often just "Episode 1"** when the TV agent found nothing to match, which is what the fixtures' show looks like; the label still leads with `S1E01` so the list reads in order.
- **A part key must be a path on the server.** It is the one string from Plex that is joined straight onto the server's address, so a key not starting with a single `/` (`@evil.example/x`, `//evil.example/x`) would move the stream's host, and the token in its headers with it; such a part is not offered. Every other path is built here with its ids encoded, and a poster's `thumb` travels as an encoded query argument to the same server.
- **A stream names its type.** The contract reads a stream with no `mimeType` as HLS, and the player then fails a plain file with *Parsing manifest malformed*; so every option carries one, from the `Media`'s `container` (`video/mp4` when Plex names nothing this maps).
- ~~**Direct play only.** The part is the file as stored, so a container or codec the television cannot decode will not play.
  Plex's transcoder (`/video/:/transcode/universal/start.*`) needs session parameters nobody here has verified.~~ The server decides since 1.6.0 (*What the device plays*).
- **A movie with several versions** (`Media`, one per file) gets one option each, labelled by `videoResolution`, each a track naming its version (`<id>#<media id>`).
- **Remote playback**: Plex says playing from outside the server's own network needs Plex Pass or a Remote Watch Pass since 2025-04-29.
  Unverified whether a server enforces that against a third-party client; this version was only tried on the LAN.

## Fixtures

Recorded with `doctor --record` and `run --record` on 2026-09-24 from a throwaway Plex Media Server 1.43.4 (`plexinc/pms-docker`), **unclaimed**, so no account and no token was involved and none can be in them.
Its libraries were two Blender titles and a two-episode show made from 20-second test clips, plus an empty music library so the category filter has something to drop.
`doctor.json` names `http://localhost:18400`, the port it listened on, because fixture identity is the URL; nothing listens there now and nothing needs to.
An unclaimed server answers every request whatever token it carries, so a refused token has never been seen from a real server here; `test/plex.test.js` scripts it.

For external subtitles the film's detail gained an external SRT stream, and `get-b7bab93c7ac6b47f.json` (an episode's own detail, `/library/metadata/6`) was written from the recorded `allLeaves` item with the streams a 1.43.4 server lists for an episode (SRT, a forced ASS and a SAMI, which is not offered): hand-written in a real server's shape, not recorded.

`get-91a18714dcc88bbd.json` (`/`, the server's `friendlyName`, for `getSourceName`) is hand-written in the shape Plex documents for the server's root, not recorded.

`fixtures/linked/resources.json` is **NOT A RECORDING**: the account's server list written by hand from Plex's documentation, since there is no account to record one (two shared servers, one owned, a player; documentation addresses, made-up tokens).
`test/plex.test.js` and `JsPlexPluginAdapterTest` answer the host's discovery with it and serve each shared server the recordings above under its own address.

A title's `ids` come from its `Guid` entries (`tmdb://10378`, `imdb://tt…`, `tvdb://…`).
A detail lists them without being asked, as recorded, but a listing and a search leave them out unless asked with `includeGuids=1`, so those two send it.
The listing and search were recorded before that, so their fixtures were re-keyed to the `includeGuids` request and `Big Buck Bunny` was given its own `Guid`s by hand, copied from its recorded detail; a re-recording replaces both.

For collections and playlists five fixtures are **NOT RECORDINGS**: `get-cace85fb26ce3062` and `get-7271bba129035c60` (the two sections' collections, the second empty), `get-c2891c7480e9d65b` (the collection's titles), `get-180959e168589ee6` (the playlists) and `get-e5fbcd2d9cb9ddc2` (the playlist's items), written by hand in the documented shape around the recorded films and episode.

To record again, run a server the same way and add the libraries through the API:

```sh
docker run -d --name plex -p 127.0.0.1:18400:32400 --dns 127.0.0.1 -v <your clips>:/data:ro plexinc/pms-docker
curl -X POST -H 'Accept: application/json' \
  'http://127.0.0.1:18400/library/sections?name=Movies&type=movie&agent=tv.plex.agents.movie&scanner=Plex%20Movie&language=en-US&location=/data/Movies'
```

It needs no account: an unclaimed server answers without a sign-in. `--dns 127.0.0.1` keeps it from looking anything up online, at the cost of a slow scan while each lookup fails.

The TV library is the same call with `type=show`, `agent=tv.plex.agents.series` and `scanner=Plex%20TV%20Series`.
For segments the three metadata fixtures (`/library/metadata/1`, `/3` and `/6`) were re-keyed by hand to `?includeMarkers=1`, and the film's and the first episode's answers gained a `Marker` array written in the shape python-plexapi documents (an intro, a final credits marker and a `commercial` one on the film), not recorded.
