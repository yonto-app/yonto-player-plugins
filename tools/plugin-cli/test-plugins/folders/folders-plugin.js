/* yonto-plugin
{
  "kind": "content-source",
  "id": "folders",
  "name": "A source made of folders",
  "version": "1.0.0",
  "contractVersion": 23,
  "provides": "source",
  "browsesFolders": true,
  "allowedHosts": ["media.example"]
}
*/
// A source whose videos are kept in folders, three levels deep, for `getFolder`: a film in a folder of its own, a show
// whose folders are itself and its season, a folder answered in two parts, and an empty one. A video is an option of the
// title the rest of the plugin answers, so it plays under the same place wherever it was found.
const FILM = { id: 'film-1', title: 'The Harbour', type: 'MOVIE', year: '2019', rating: 'PG' };
const SHOW = { id: 'show-1', title: 'Lighthouse', type: 'SERIES', year: '2021', rating: 'TV-14' };
const CLIPS = [1, 2, 3].map((n) => ({ id: `clip-${n}`, title: `Clip ${n}`, type: 'MOVIE' }));
const TITLES = [FILM, SHOW, ...CLIPS];

const stream = (name) => ({ url: `https://media.example/${name}.mp4`, mimeType: 'video/mp4' });
const clip = ({ id, title }) => ({ mediaId: id, name: `${title}.mp4` });
const episode = (number) => ({
  mediaId: SHOW.id, optionId: `ep-${number}`, name: `Lighthouse S01E0${number}.mkv`, rating: SHOW.rating,
  size: number * 1000000000, modifiedAt: `2026-10-0${number}T08:00:00Z`,
});

const FOLDERS = {
  '': { folders: [{ id: 'films', name: 'Films' }, { id: 'shows', name: 'Shows' }, { id: 'clips', name: 'Clips' }, { id: 'empty', name: 'Empty' }] },
  films: { folders: [{ id: 'films/harbour', name: 'The Harbour (2019)' }] },
  'films/harbour': { videos: [
    { mediaId: FILM.id, optionId: '1080p', name: 'The Harbour 1080p.mkv', rating: FILM.rating, size: 2000000000 },
    { mediaId: FILM.id, optionId: '2160p', name: 'The Harbour 2160p.mkv', rating: FILM.rating, size: 9000000000 },
  ] },
  shows: { folders: [{ id: 'shows/lighthouse', name: 'Lighthouse', mediaId: SHOW.id, rating: SHOW.rating }] },
  'shows/lighthouse': { folders: [{ id: 'shows/lighthouse/1', name: 'Season 1', mediaId: SHOW.id, rating: SHOW.rating }] },
  'shows/lighthouse/1': { videos: [episode(1), episode(2)] },
  clips: { videos: [clip(CLIPS[0]), clip(CLIPS[1])], nextCursor: 'rest' },
  'clips?rest': { videos: [clip(CLIPS[2])] },
  empty: {},
};

export default {
  async getCategories() {
    return [{ id: 'all', name: 'Everything' }];
  },
  async getMediaList(categoryId, { page }) {
    return page === 1 ? TITLES : [];
  },
  async getMediaDetail(id) {
    const title = TITLES.find((it) => it.id === id);
    if (!title) throw yonto.error.notFound(`No ${id}`);
    if (title === FILM) return { ...FILM, playbackOptions: ['1080p', '2160p'].map((id) => ({ id, label: id, stream: stream(`harbour-${id}`) })) };
    if (title === SHOW) {
      return { ...SHOW, playbackOptions: [1, 2].map((n) => ({ id: `ep-${n}`, label: `Episode ${n}`, season: 1, episode: n, stream: stream(`lighthouse-${n}`) })) };
    }
    return { ...title, playbackOptions: [{ label: 'Play', stream: stream(title.id) }] };
  },
  async getFolder({ folderId = '', cursor }) {
    const folder = FOLDERS[cursor === undefined ? folderId : `${folderId}?${cursor}`];
    if (!folder) throw yonto.error.notFound(`No folder ${folderId}`);
    return folder;
  },
  async search(query) {
    return TITLES.filter((it) => it.title.toLowerCase().includes(query.toLowerCase()));
  },
};
