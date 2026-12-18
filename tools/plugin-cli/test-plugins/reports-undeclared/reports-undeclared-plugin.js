/* yonto-plugin
{
  "kind": "content-source",
  "id": "reports-undeclared",
  "name": "A source that takes reports and does not say so",
  "version": "1.0.0",
  "contractVersion": 23,
  "provides": "source",
  "allowedHosts": ["example.com"]
}
*/
// The exports without the declaration. The app tells only a plugin declaring reportsPlayback
// what is watched, so these are methods nothing would call.
export default {
  async getCategories() { return [{ id: 'a', name: 'A' }]; },
  async getMediaList() { return [{ id: 'm', title: 'M' }]; },
  async getMediaDetail() {
    return { id: 'm', title: 'M', playbackOptions: [{ label: 'Play', stream: { url: 'https://example.com/m.mp4', mimeType: 'video/mp4' } }] };
  },
  async search() { return [{ id: 'm', title: 'M' }]; },
  async reportPlayback() {},
  async setPlayed() {},
};
