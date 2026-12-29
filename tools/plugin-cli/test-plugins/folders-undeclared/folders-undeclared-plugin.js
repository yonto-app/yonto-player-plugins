/* yonto-plugin
{
  "kind": "content-source",
  "id": "folders-undeclared",
  "name": "A source with folders nobody is told of",
  "version": "1.0.0",
  "contractVersion": 21,
  "provides": "source",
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
  async getFolder() { return { videos: [{ mediaId: 'm', name: 'M' }] }; },
};
