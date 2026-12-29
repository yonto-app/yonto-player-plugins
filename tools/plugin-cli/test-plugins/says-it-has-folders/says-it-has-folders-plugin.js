/* yonto-plugin
{
  "kind": "content-source",
  "id": "says-it-has-folders",
  "name": "A source that says it has folders and cannot open one",
  "version": "1.0.0",
  "contractVersion": 21,
  "provides": "source",
  "browsesFolders": true,
  "allowedHosts": ["example.com"]
}
*/
export default {
  async getCategories() { return [{ id: 'a', name: 'A' }]; },
  async getMediaList() { return [{ id: 'm', title: 'M' }]; },
  async getMediaDetail() {
    return { id: 'm', title: 'M', playbackOptions: [{ label: 'Play', stream: { url: 'https://example.com/m.mp4' } }] };
  },
  async search() { return [{ id: 'm', title: 'M' }]; },
};
