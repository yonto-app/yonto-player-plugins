const CLIENT = ['X-Emby-Client', 'X-Emby-Device-Name', 'X-Emby-Device-Id', 'X-Emby-Client-Version'];

/** [req] without the client values Emby's plugin adds to every address, so a test can say which address it asked for. */
export function withoutEmbyClient(req) {
  const [address, query] = req.url.split(/\?(.*)/s);
  if (query === undefined) return req;
  const kept = query.split('&').filter((pair) => !CLIENT.includes(pair.split('=')[0]));
  return { ...req, url: kept.length === 0 ? address : `${address}?${kept.join('&')}` };
}
