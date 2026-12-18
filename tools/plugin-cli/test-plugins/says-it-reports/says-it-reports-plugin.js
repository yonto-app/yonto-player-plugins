/* yonto-plugin
{
  "kind": "content-source",
  "id": "says-it-reports",
  "name": "A source that says it reports and exports nothing to report with",
  "version": "1.0.0",
  "contractVersion": 23,
  "provides": "source",
  "allowedHosts": ["example.com"],
  "reportsPlayback": true
}
*/
// The declaration without the exports: a switch on the form that would tell nobody anything.
export default {
  async getCategories() { return [{ id: 'a', name: 'A' }]; },
  async getMediaList() { return [{ id: 'm', title: 'M' }]; },
  async getMediaDetail() {
    return { id: 'm', title: 'M', playbackOptions: [{ label: 'Play', stream: { url: 'https://example.com/m.mp4', mimeType: 'video/mp4' } }] };
  },
  async search() { return [{ id: 'm', title: 'M' }]; },
  async getContinueWatching() { return []; },
};
