/* yonto-plugin
{
  "kind": "content-source",
  "id": "emby",
  "name": "Emby",
  "version": "1.20.0",
  "contractVersion": 36,
  "description": "An Emby media server, reached with an ordinary login or with a server-generated API key. Not affiliated with Emby.",
  "probeQuery": "pattern",
  "provides": "source-type",
  "allowedHosts": [],
  "playbackTokens": true,
  "deviceProfile": true,
  "reportsPlayback": true,
  "browsesFolders": true,
  "configSchema": [
    {
      "id": "serverUrl",
      "label": "Server URL",
      "type": "url",
      "required": true,
      "placeholder": "http://192.168.1.20:8096",
      "defaultPort": 8096,
      "stripFrom": ["web"]
    },
    {
      "id": "username",
      "label": "Username",
      "type": "text"
    },
    {
      "id": "password",
      "label": "Password",
      "type": "secret"
    },
    {
      "id": "apiKey",
      "label": "API key (only if you have one)",
      "type": "secret"
    },
    {
      "id": "userId",
      "label": "User ID (only with an API key)",
      "type": "text",
      "ascii": true
    }
  ],
  "capabilities": [],
  "translations": {
    "Server URL": {
      "zh": "服务器地址",
      "zh-Hant": "伺服器位址",
      "es": "URL del servidor",
      "pt": "URL do servidor",
      "fr": "URL du serveur",
      "de": "Server-URL",
      "ja": "サーバーの URL",
      "ko": "서버 URL",
      "ru": "URL сервера"
    },
    "Username": {
      "zh": "用户名",
      "zh-Hant": "使用者名稱",
      "es": "Usuario",
      "pt": "Usuário",
      "fr": "Identifiant",
      "de": "Benutzername",
      "ja": "ユーザー名",
      "ko": "사용자 이름",
      "ru": "Имя пользователя"
    },
    "Password": {
      "zh": "密码",
      "zh-Hant": "密碼",
      "es": "Contraseña",
      "pt": "Senha",
      "fr": "Mot de passe",
      "de": "Passwort",
      "ja": "パスワード",
      "ko": "비밀번호",
      "ru": "Пароль"
    },
    "API key (only if you have one)": {
      "zh": "API 密钥（如有）",
      "zh-Hant": "API 金鑰（如果有）",
      "es": "Clave de API (solo si tienes una)",
      "pt": "Chave de API (só se você tiver uma)",
      "fr": "Clé d’API (seulement si vous en avez une)",
      "de": "API-Schlüssel (nur falls vorhanden)",
      "ja": "API キー（お持ちの場合）",
      "ko": "API 키(있는 경우에만)",
      "ru": "Ключ API (только если он есть)"
    },
    "User ID (only with an API key)": {
      "zh": "用户 ID（仅配合 API 密钥使用）",
      "zh-Hant": "使用者 ID（僅搭配 API 金鑰使用）",
      "es": "ID de usuario (solo con una clave de API)",
      "pt": "ID de usuário (só com uma chave de API)",
      "fr": "ID utilisateur (seulement avec une clé d’API)",
      "de": "Benutzer-ID (nur mit API-Schlüssel)",
      "ja": "ユーザー ID（API キーを使う場合のみ）",
      "ko": "사용자 ID(API 키를 쓸 때만)",
      "ru": "ID пользователя (только с ключом API)"
    },
    "The server answered with an error.": {
      "zh": "服务器返回了错误。",
      "zh-Hant": "伺服器回應了錯誤。",
      "es": "El servidor respondió con un error.",
      "pt": "O servidor respondeu com um erro.",
      "fr": "Le serveur a répondu par une erreur.",
      "de": "Der Server hat mit einem Fehler geantwortet.",
      "ja": "サーバーがエラーを返しました。",
      "ko": "서버가 오류로 응답했어요.",
      "ru": "Сервер ответил ошибкой."
    },
    "The server did not answer.": {
      "zh": "服务器没有响应。",
      "zh-Hant": "伺服器沒有回應。",
      "es": "El servidor no respondió.",
      "pt": "O servidor não respondeu.",
      "fr": "Le serveur n’a pas répondu.",
      "de": "Der Server hat nicht geantwortet.",
      "ja": "サーバーから応答がありませんでした。",
      "ko": "서버가 응답하지 않았어요.",
      "ru": "Сервер не ответил."
    },
    "The server answered with a page that is not the media server: check the server URL.": {
      "zh": "服务器返回的页面不是媒体服务器：请检查服务器地址。",
      "zh-Hant": "伺服器回應的頁面不是媒體伺服器：請檢查伺服器位址。",
      "es": "El servidor respondió con una página que no es del servidor multimedia: revisa la URL del servidor.",
      "pt": "O servidor respondeu com uma página que não é do servidor de mídia: confira a URL do servidor.",
      "fr": "Le serveur a répondu par une page qui n’est pas celle du serveur multimédia : vérifiez l’URL du serveur.",
      "de": "Der Server hat mit einer Seite geantwortet, die nicht vom Medienserver stammt: Prüfen Sie die Server-URL.",
      "ja": "サーバーから返されたページはメディアサーバーのものではありません。サーバーの URL を確認してください。",
      "ko": "서버가 미디어 서버가 아닌 페이지로 응답했어요. 서버 URL을 확인하세요.",
      "ru": "Сервер ответил страницей, которая не относится к медиасерверу: проверьте URL сервера."
    },
    "The playback report names an event this source does not send.": {
      "zh": "播放报告中包含此片源不会发送的事件。",
      "zh-Hant": "播放回報中含有此來源不會傳送的事件。",
      "es": "El informe de reproducción nombra un evento que esta fuente no envía.",
      "pt": "O relatório de reprodução cita um evento que esta fonte não envia.",
      "fr": "Le rapport de lecture cite un événement que cette source n’envoie pas.",
      "de": "Die Wiedergabemeldung nennt ein Ereignis, das diese Quelle nicht sendet.",
      "ja": "再生レポートに、このソースが送信しないイベントが含まれています。",
      "ko": "재생 보고에 이 소스가 보내지 않는 이벤트가 들어 있어요.",
      "ru": "В отчёте о воспроизведении указано событие, которое этот источник не отправляет."
    },
    "Signing in failed: the server answered with an error.": {
      "zh": "登录失败：服务器返回了错误。",
      "zh-Hant": "登入失敗：伺服器回應了錯誤。",
      "es": "No se pudo iniciar sesión: el servidor respondió con un error.",
      "pt": "O login falhou: o servidor respondeu com um erro.",
      "fr": "La connexion a échoué : le serveur a répondu par une erreur.",
      "de": "Anmeldung fehlgeschlagen: Der Server hat mit einem Fehler geantwortet.",
      "ja": "サインインできませんでした。サーバーがエラーを返しました。",
      "ko": "로그인하지 못했어요. 서버가 오류로 응답했어요.",
      "ru": "Не удалось войти: сервер ответил ошибкой."
    },
    "Signing in failed: the server accepted the sign-in but sent back no session.": {
      "zh": "登录失败：服务器接受了登录，但没有返回会话。",
      "zh-Hant": "登入失敗：伺服器接受了登入，但沒有傳回工作階段。",
      "es": "No se pudo iniciar sesión: el servidor aceptó el inicio de sesión, pero no devolvió ninguna sesión.",
      "pt": "O login falhou: o servidor aceitou o login, mas não devolveu nenhuma sessão.",
      "fr": "La connexion a échoué : le serveur a accepté la connexion mais n’a renvoyé aucune session.",
      "de": "Anmeldung fehlgeschlagen: Der Server hat die Anmeldung akzeptiert, aber keine Sitzung zurückgesendet.",
      "ja": "サインインできませんでした。サーバーはサインインを受け付けましたが、セッションを返しませんでした。",
      "ko": "로그인하지 못했어요. 서버가 로그인을 받아들였지만 세션을 보내 주지 않았어요.",
      "ru": "Не удалось войти: сервер принял вход, но не вернул сеанс."
    },
    "This source has no credentials: fill in a username and password, or an API key and user ID.": {
      "zh": "此片源没有登录信息：请填写用户名和密码，或 API 密钥和用户 ID。",
      "zh-Hant": "此來源沒有登入資料：請填寫使用者名稱和密碼，或 API 金鑰和使用者 ID。",
      "es": "Esta fuente no tiene credenciales: rellena un usuario y una contraseña, o una clave de API y un ID de usuario.",
      "pt": "Esta fonte não tem credenciais: preencha um usuário e uma senha, ou uma chave de API e um ID de usuário.",
      "fr": "Cette source n’a pas d’identifiants : renseignez un identifiant et un mot de passe, ou une clé d’API et un ID utilisateur.",
      "de": "Diese Quelle hat keine Zugangsdaten: Geben Sie einen Benutzernamen und ein Passwort ein oder einen API-Schlüssel und eine Benutzer-ID.",
      "ja": "このソースにはサインイン情報がありません。ユーザー名とパスワード、または API キーとユーザー ID を入力してください。",
      "ko": "이 소스에 로그인 정보가 없어요. 사용자 이름과 비밀번호, 또는 API 키와 사용자 ID를 입력하세요.",
      "ru": "У этого источника нет данных для входа: укажите имя пользователя и пароль или ключ API и ID пользователя."
    },
    "This source has an API key but no user ID: fill that in, or use a username and password instead.": {
      "zh": "此片源有 API 密钥但没有用户 ID：请填写用户 ID，或改用用户名和密码。",
      "zh-Hant": "此來源有 API 金鑰但沒有使用者 ID：請填寫使用者 ID，或改用使用者名稱和密碼。",
      "es": "Esta fuente tiene una clave de API, pero no un ID de usuario: rellénalo, o usa un usuario y una contraseña.",
      "pt": "Esta fonte tem uma chave de API, mas não tem ID de usuário: preencha o ID, ou use um usuário e uma senha.",
      "fr": "Cette source a une clé d’API mais pas d’ID utilisateur : renseignez-le, ou utilisez plutôt un identifiant et un mot de passe.",
      "de": "Diese Quelle hat einen API-Schlüssel, aber keine Benutzer-ID: Geben Sie sie ein oder verwenden Sie stattdessen Benutzername und Passwort.",
      "ja": "このソースには API キーはありますが、ユーザー ID がありません。ユーザー ID を入力するか、代わりにユーザー名とパスワードを使ってください。",
      "ko": "이 소스에 API 키는 있지만 사용자 ID가 없어요. 사용자 ID를 입력하거나 대신 사용자 이름과 비밀번호를 사용하세요.",
      "ru": "У этого источника есть ключ API, но нет ID пользователя: укажите его или используйте вместо этого имя пользователя и пароль."
    },
    "Check the API key and user ID by editing the source in Settings.": {
      "zh": "请在设置中编辑此片源，检查 API 密钥和用户 ID。",
      "zh-Hant": "請在設定中編輯此來源，檢查 API 金鑰和使用者 ID。",
      "es": "Revisa la clave de API y el ID de usuario editando la fuente en Ajustes.",
      "pt": "Confira a chave de API e o ID de usuário editando a fonte em Ajustes.",
      "fr": "Vérifiez la clé d’API et l’ID utilisateur en modifiant la source dans les réglages.",
      "de": "Prüfen Sie API-Schlüssel und Benutzer-ID, indem Sie die Quelle in den Einstellungen bearbeiten.",
      "ja": "設定でソースを編集し、API キーとユーザー ID を確認してください。",
      "ko": "설정에서 소스를 편집해 API 키와 사용자 ID를 확인하세요.",
      "ru": "Проверьте ключ API и ID пользователя, изменив источник в настройках."
    },
    "Check the username and password by editing the source in Settings.": {
      "zh": "请在设置中编辑此片源，检查用户名和密码。",
      "zh-Hant": "請在設定中編輯此來源，檢查使用者名稱和密碼。",
      "es": "Revisa el usuario y la contraseña editando la fuente en Ajustes.",
      "pt": "Confira o usuário e a senha editando a fonte em Ajustes.",
      "fr": "Vérifiez l’identifiant et le mot de passe en modifiant la source dans les réglages.",
      "de": "Prüfen Sie Benutzername und Passwort, indem Sie die Quelle in den Einstellungen bearbeiten.",
      "ja": "設定でソースを編集し、ユーザー名とパスワードを確認してください。",
      "ko": "설정에서 소스를 편집해 사용자 이름과 비밀번호를 확인하세요.",
      "ru": "Проверьте имя пользователя и пароль, изменив источник в настройках."
    },
    "The server refused this sign-in for a reason other than the password. Ask whoever runs it to let this account in from Yonto Player.": {
      "zh": "服务器拒绝了这次登录，原因与密码无关。请联系服务器管理员，允许此账户从杨桃播放器登录。",
      "zh-Hant": "伺服器拒絕了這次登入，原因與密碼無關。請聯絡伺服器管理員，允許此帳號從楊桃播放器登入。",
      "es": "El servidor rechazó el inicio de sesión por un motivo distinto de la contraseña. Pide a quien lo administra que permita esta cuenta en Yonto Player.",
      "pt": "O servidor recusou o login por um motivo que não é a senha. Peça a quem o administra que permita esta conta no Yonto Player.",
      "fr": "Le serveur a refusé la connexion pour une autre raison que le mot de passe. Demandez à la personne qui le gère d’autoriser ce compte dans Yonto Player.",
      "de": "Der Server hat die Anmeldung aus einem anderen Grund als dem Passwort abgelehnt. Bitten Sie die Person, die ihn betreibt, dieses Konto für Yonto Player zuzulassen.",
      "ja": "サーバーがパスワード以外の理由でサインインを拒否しました。サーバーの管理者に、このアカウントを Yonto Player から使えるようにしてもらってください。",
      "ko": "서버가 비밀번호가 아닌 다른 이유로 로그인을 거부했습니다. 서버 관리자에게 Yonto Player에서 이 계정을 허용해 달라고 요청하세요.",
      "ru": "Сервер отклонил вход по причине, не связанной с паролем. Попросите того, кто им управляет, разрешить этой учётной записи вход из Yonto Player."
    },
    "Check this account's permissions on the server.": {
      "zh": "请在服务器上检查此账户的权限。",
      "zh-Hant": "請在伺服器上檢查此帳號的權限。",
      "es": "Revisa los permisos de esta cuenta en el servidor.",
      "pt": "Confira as permissões desta conta no servidor.",
      "fr": "Vérifiez les autorisations de ce compte sur le serveur.",
      "de": "Prüfen Sie die Berechtigungen dieses Kontos auf dem Server.",
      "ja": "サーバーでこのアカウントの権限を確認してください。",
      "ko": "서버에서 이 계정의 권한을 확인하세요.",
      "ru": "Проверьте права этой учётной записи на сервере."
    }
  }
}
*/
// An Emby media server (https://emby.media), through its own REST API. plugins/emby/AGENTS.md
// has what a real 4.10 server confirmed and how it differs from Jellyfin.

// Home only ever asks for page 1, so this caps what a shelf can show (see jellyfin's AGENTS.md).
const PAGE_SIZE = 500;
const CONTINUE_WATCHING_COUNT = 30;
const TICKS_PER_SECOND = 10000000;

const LIBRARY_COLLECTION_TYPES = ['movies', 'tvshows'];
const ALL_ITEM_TYPES = 'Movie,Series';
const SERIES_TYPE = 'Series';

const TYPE_FILTER = 'type';
const GENRE_FILTER = 'genre';
const YEAR_FILTER = 'year';
const SORT_FILTER = 'sort';
const TYPE_OPTIONS = [
  { id: 'Movie', name: 'Movies', meaning: 'movies' },
  { id: 'Series', name: 'Series', meaning: 'series' },
];

// A listing with no sort is a Home shelf, so it is the latest first: a series by its newest episode.
const ADDED_SORT = 'added';
const SORTS = {
  [ADDED_SORT]: { name: 'Recently added', meaning: 'recentlyAdded', by: 'DateLastContentAdded,DateCreated', order: 'Descending' },
  title: { name: 'Title', meaning: 'title', by: 'SortName', order: 'Ascending' },
  year: { name: 'Year', meaning: 'year', by: 'ProductionYear,SortName', order: 'Descending,Ascending' },
  rating: { name: 'Rating', meaning: 'rating', by: 'CommunityRating,SortName', order: 'Descending,Ascending' },
};
const SORT_OPTIONS = Object.keys(SORTS).map((id) => ({ id, name: SORTS[id].name, meaning: SORTS[id].meaning }));

// A listing leaves these out unless they are named, CommunityRating included (unlike Jellyfin).
const LIST_ITEM_FIELDS = 'ProductionYear,OfficialRating,ProviderIds';
const DETAIL_ITEM_FIELDS = 'Genres,Overview,ProductionYear,OfficialRating,ProviderIds,People,Studios,MediaSources,Chapters';
// The media source carries the subtitle files and the id their address needs.
const STREAM_FIELDS = 'MediaSources,Chapters';
// An episode's size, plot and air date, which a listing gives cheaply; its range is only in its own media source.
const EPISODE_FIELDS = 'Width,Height,Overview,PremiereDate,Chapters,DateModified,Container';

const POSTER_MAX_WIDTH = 480;
const BACKDROP_MAX_WIDTH = 1920;
const IMAGE_QUALITY = 90;
const STILL_MAX_WIDTH = 640;

// A hint for a progressive stream, not a claim about the container: the player sniffs the bytes.
const MIME_MP4 = 'video/mp4';
// A claim, where the server names the container: a player that cannot open it hands it on at once.
const MIME_BY_CONTAINER = { mkv: 'video/x-matroska', webm: 'video/webm', avi: 'video/x-msvideo' };
const MIME_HLS = 'application/x-mpegURL';

// jellyfin-plugin.js has the why of these; Emby converts SAMI to SubRip too (checked on 4.9.3).
const MAX_SUBTITLES = 32;
const MAX_SEGMENTS = 32;
const SUBTITLE_FORMATS = { subrip: 'srt', srt: 'srt', ass: 'ass', ssa: 'ssa', webvtt: 'vtt', vtt: 'vtt' };
const CONVERTED_FORMAT = 'srt';
const SUBTITLE_TYPES = { srt: 'application/x-subrip', ass: 'text/x-ssa', ssa: 'text/x-ssa', vtt: 'text/vtt' };
const UNDETERMINED_LANGUAGE = 'und';

const SERVER_ERROR_MESSAGE = 'The server answered with an error.';
const SERVER_SILENT_MESSAGE = 'The server did not answer.';
const SERVER_UNREADABLE_MESSAGE = 'The server answered with a page that is not the media server: check the server URL.';
const UNKNOWN_EVENT_MESSAGE = 'The playback report names an event this source does not send.';
const SIGN_IN_FAILED_MESSAGE = 'Signing in failed: the server answered with an error.';
const NO_TOKEN_MESSAGE = 'Signing in failed: the server accepted the sign-in but sent back no session.';
const NO_CREDENTIALS_MESSAGE =
  'This source has no credentials: fill in a username and password, or an API key and user ID.';
const NO_USER_ID_MESSAGE =
  'This source has an API key but no user ID: fill that in, or use a username and password instead.';
const KEY_REFUSED_MESSAGE = 'Check the API key and user ID by editing the source in Settings.';
const LOGIN_REFUSED_MESSAGE = 'Check the username and password by editing the source in Settings.';
const ACCOUNT_REFUSED_MESSAGE = "Check this account's permissions on the server.";
const SIGN_IN_FORBIDDEN_MESSAGE =
  'The server refused this sign-in for a reason other than the password. Ask whoever runs it to let this account in from Yonto Player.';

const SESSION_KEY = 'session';
// The last credential the server refused for each of the latest servers and usernames, so a
// wrong password is sent once.
const REFUSED_KEY = 'refused';
const REFUSALS_KEPT = 10;

let loggingIn = null;

/** The typed address without its trailing slashes, and without an `/emby` a viewer pasted. */
function server() {
  return (yonto.config.serverUrl || '').replace(/\/+$/, '').replace(/\/emby$/i, '');
}

// Emby's own port, tried when a typed address names none; jellyfin-plugin.js has the why.
const DEFAULT_PORT = '8096';
const ADDRESS_KEY = 'address';

/** `{ typed, base }`: the saved address and where that server actually answers. */
let reached = null;
let finding = null;

/** The same address on Emby's own port, or null when it has a port or `https://`. */
function withDefaultPort(typed) {
  const parts = /^http:\/\/([^/?#]+)(.*)$/i.exec(typed);
  if (!parts || /:\d*$/.test(parts[1])) return null;
  return `http://${parts[1]}:${DEFAULT_PORT}${parts[2]}`;
}

function base() {
  return reached && reached.typed === server() ? reached.base : server();
}

async function reach() {
  const typed = server();
  if (reached && reached.typed === typed) return;
  if (!finding) finding = find(typed).finally(() => { finding = null; });
  await finding;
}

async function find(typed) {
  const stored = await yonto.store.get(ADDRESS_KEY);
  if (stored && stored.typed === typed) {
    reached = stored;
    return;
  }
  const fallback = withDefaultPort(typed);
  if (!fallback) {
    reached = { typed, base: typed };
    return;
  }
  // Both at once, so a host that drops packets costs one connect timeout, not two.
  const [onTyped, onFallback] = await Promise.allSettled([answeringBase(typed), answeringBase(fallback)]);
  for (const probe of [onTyped, onFallback]) {
    if (probe.status === 'fulfilled' && probe.value) {
      await settle(probe.value);
      return;
    }
  }
  yonto.log('warn', 'neither the address as typed nor its default port answered as an Emby');
  // The typed address's own failure, not a third request: a host that drops packets would run the call out of time.
  if (onTyped.status === 'rejected') throw onTyped.reason;
}

async function settle(at) {
  reached = { typed: server(), base: at };
  await yonto.store.set(ADDRESS_KEY, reached);
}

const PUBLIC_INFO = '/emby/System/Info/Public';

/** Where [candidate] answers as an Emby, redirects followed, or null. `/System/Info/Public` needs no sign-in, and
 *  only a media server answers it with its id. */
async function answeringBase(candidate) {
  const response = await send(`${candidate}${PUBLIC_INFO}`, { headers: { Accept: 'application/json' } });
  if (response.status < 200 || response.status >= 300) return null;
  try {
    const info = JSON.parse(response.body);
    if (typeof info?.Id !== 'string' || info.Id === '') return null;
  } catch {
    return null;
  }
  return movedBase(candidate, PUBLIC_INFO, response.url) || candidate;
}

const REDIRECTS = [301, 302, 303, 307, 308];
const MOVES_FOLLOWED = 5;

/**
 * Where a server answering [path] from [from] at [location] lives now, or null when the address is not the same
 * route under another base on the same host (another host is not one the viewer named, so the host would refuse it).
 */
function movedBase(from, path, location) {
  const route = path.split('?')[0];
  const where = (location || '').split(/[?#]/)[0];
  if (!where.endsWith(route)) return null;
  const to = where.slice(0, where.length - route.length);
  if (to === from || hostOf(to) === null || hostOf(to) !== hostOf(from)) return null;
  return to;
}

function downgrades(from, location) {
  return /^https:/i.test(from) && !/^https:/i.test(location || '');
}

function hostOf(address) {
  const authority = /^https?:\/\/([^/?#]+)/i.exec(address);
  return authority ? authority[1].replace(/:\d*$/, '').toLowerCase() : null;
}

function apiKey() {
  return yonto.config.apiKey || '';
}

function username() {
  return yonto.config.username || '';
}

function deviceId() {
  return `lantern-${yonto.installId()}`;
}

function authHeaders(token) {
  return { 'X-Emby-Token': token };
}

/** What a stream or a preview is fetched with: the token, and the User-Agent every API call names, so a proxy
 *  that lets Yonto Player in lets its playback in too. */
function mediaHeaders(token) {
  return { ...authHeaders(token), 'User-Agent': userAgent() };
}

/**
 * Who is asking, field for field as Emby's own apps say it: the values their apiclient appends to every call's
 * address, in this order and form-encoded as `URLSearchParams` writes them. The token stays in its header.
 */
function clientQuery() {
  const app = yonto.app();
  const values = [
    ['X-Emby-Client', app.name],
    ['X-Emby-Device-Name', app.platform],
    ['X-Emby-Device-Id', deviceId()],
    ['X-Emby-Client-Version', app.version],
  ];
  return values.map(([name, value]) => `${name}=${formEncoded(value)}`).join('&');
}

/** The app by name and version, as every Emby client names itself, so a proxy filtering on it can let Yonto Player in. */
function userAgent() {
  const app = yonto.app();
  return `${app.name}/${app.version}`;
}

/** [value] as `URLSearchParams` writes it, which QuickJS does not have. */
function formEncoded(value) {
  return encodeURIComponent(value)
    .replace(/[!'()~]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`)
    .replace(/%20/g, '+');
}

async function session() {
  if (apiKey()) {
    if (!yonto.config.userId) {
      yonto.log('warn', 'an API key is saved with no user id beside it');
      throw yonto.error.misconfigured(NO_USER_ID_MESSAGE);
    }
    return { token: apiKey(), userId: yonto.config.userId };
  }

  const cached = await yonto.store.get(SESSION_KEY);
  if (cached && cached.server === server() && cached.username === username()) return cached;

  return logIn();
}

// How the credential was sent is part of it, so one refused under another app version or client header is tried once more.
async function fingerprint() {
  const hashed = await yonto.crypto.sha256(yonto.config.password || '');
  const app = yonto.app();
  return { server: server(), username: username(), password: hashed, client: `${userAgent()} (${app.platform})` };
}

function sameAccount(a, b) {
  return a.server === b.server && a.username === b.username;
}

async function refusals() {
  const stored = await yonto.store.get(REFUSED_KEY);
  return Array.isArray(stored) ? stored : [];
}

/** One login however many calls want one: a fan-out of logins is a fan-out of failed attempts. */
function logIn() {
  if (!loggingIn) {
    loggingIn = attemptLogIn().then(
      (won) => { loggingIn = null; return won; },
      (error) => { loggingIn = null; throw error; }
    );
  }
  return loggingIn;
}

/** A refusal's body for the app to quote under our sentence, which it does only where the body is words: Emby says why in
 *  it (*Your account has been disabled.*), and so do proxies in front of it (*请使用群公告中允许的客户端进行访问*). */
function saidIn(response) {
  return { serverSaid: response.body };
}

async function attemptLogIn() {
  if (!username()) {
    yonto.log('warn', 'no username, no password and no API key are saved for this source');
    throw yonto.error.misconfigured(NO_CREDENTIALS_MESSAGE);
  }

  const credential = await fingerprint();
  if ((await refusals()).some((r) => sameAccount(r, credential) && r.password === credential.password && r.client === credential.client)) {
    yonto.log('warn', 'the same credential was refused before; not spending another attempt');
    throw yonto.error.unauthenticated(LOGIN_REFUSED_MESSAGE);
  }

  await reach();
  const response = await call(route(['Users', 'AuthenticateByName'], {}), {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ Username: username(), Pw: yonto.config.password || '' }),
  });
  if (response.status < 200 || response.status >= 300) yonto.log('warn', `logging in got HTTP ${response.status}`);
  // Emby answers 403 to a right password on a disabled account or a device it does not allow, and a proxy in front
  // of it to an app it filters out, so only a 401 is the password's.
  if (response.status === 403) throw yonto.error.unauthenticated(SIGN_IN_FORBIDDEN_MESSAGE, saidIn(response));
  if (response.status === 401) {
    // One per server and username, so a right password refused for another reason (a lockout)
    // is let go by the next attempt on that account, as it was when there was one slot.
    const others = (await refusals()).filter((r) => !sameAccount(r, credential));
    await yonto.store.set(REFUSED_KEY, [...others, credential].slice(-REFUSALS_KEPT));
    throw yonto.error.unauthenticated(LOGIN_REFUSED_MESSAGE, saidIn(response));
  }
  if (response.status < 200 || response.status >= 300) {
    throw yonto.error.unavailable(SIGN_IN_FAILED_MESSAGE);
  }

  const payload = parsed(response, 'logging in');
  const token = payload.AccessToken;
  const id = payload.User && payload.User.Id;
  if (!token || !id) {
    yonto.log('warn', 'logging in got a 2xx with no AccessToken or user id');
    throw yonto.error.unavailable(NO_TOKEN_MESSAGE);
  }

  const won = { token, userId: id, server: server(), username: username() };
  await yonto.store.set(SESSION_KEY, won);
  await yonto.store.set(REFUSED_KEY, (await refusals()).filter((r) => !sameAccount(r, credential)));
  return won;
}

/** Only if it is still the refused token: a call that already renewed it must keep the new one. */
async function forgetSession(refused) {
  const stored = await yonto.store.get(SESSION_KEY);
  if (stored && stored.token === refused) await yonto.store.remove(SESSION_KEY);
}

function url(segments, params) {
  return `${base()}${route(segments, params)}`;
}

function route(segments, params) {
  const path = segments.map(encodeURIComponent).join('/');
  const query = Object.keys(params)
    .filter((key) => params[key] !== undefined)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&');
  return `/emby/${path}${query ? `?${query}` : ''}`;
}

/**
 * [send] for [path] on the server, following a server that has moved ourselves and going there from then on.
 * The host's following would turn a sign-in answered 301 or 302 into a GET with no body, which Emby refuses as 401.
 * A move from `https` down to `http` is not followed at all, by us or the host: a 307 or 308 would send the password
 * in the clear.
 */
async function call(path, init) {
  for (let moves = 0; ; moves++) {
    const from = base();
    const response = await send(`${from}${path}`, { ...init, redirect: 'manual' });
    if (!REDIRECTS.includes(response.status) || downgrades(from, response.location)) return response;
    const to = moves < MOVES_FOLLOWED ? movedBase(from, path, response.location) : null;
    if (!to) return send(`${from}${path}`, init);
    yonto.log('info', `the server answered from another address (HTTP ${response.status}); using that from now on`);
    await settle(to);
  }
}

/** `yonto.fetch` with [clientQuery] and [userAgent], with a server that gave no answer said as `unreachable`, and the address it
 *  found forgotten so the next call looks again. */
async function send(address, init) {
  try {
    const headers = { 'User-Agent': userAgent(), ...init.headers };
    return await yonto.fetch(`${address}${address.includes('?') ? '&' : '?'}${clientQuery()}`, { ...init, headers });
  } catch (error) {
    // The code, never the message, which can name the URL.
    yonto.log('warn', `the request failed: ${error?.code ?? 'no code'}`);
    if (error?.code === 'REQUEST_FAILED') {
      if (reached) {
        reached = null;
        await yonto.store.remove(ADDRESS_KEY);
      }
      throw yonto.error.unreachable(SERVER_SILENT_MESSAGE);
    }
    throw error;
  }
}

async function request(method, segments, what, params, body, retried) {
  const me = await session();
  await reach();
  const response = await call(route(resolve(segments, me), resolve(params || {}, me)), {
    method,
    headers: {
      Accept: 'application/json',
      ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
      ...authHeaders(me.token),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (response.status === 401 || response.status === 403) {
    // A login's token can be revoked, so the first refusal renews it once; a second is the account.
    if (!apiKey() && !retried) {
      await forgetSession(me.token);
      return request(method, segments, what, params, body, true);
    }
    yonto.log('warn', `${what} got HTTP ${response.status}`);
    throw yonto.error.unauthenticated(apiKey() ? KEY_REFUSED_MESSAGE : ACCOUNT_REFUSED_MESSAGE, saidIn(response));
  }
  if (response.status === 404) throw yonto.error.notFound(what);
  if (response.status < 200 || response.status >= 300) {
    yonto.log('warn', `${what} got HTTP ${response.status}`);
    throw yonto.error.unavailable(SERVER_ERROR_MESSAGE);
  }
  return response;
}

async function get(segments, what, params) {
  return parsed(await request('GET', segments, what, params), what);
}

/** A 2xx that is not a JSON object is something in front of the server, like a proxy's login page. */
function parsed(response, what) {
  let payload;
  try {
    payload = JSON.parse(response.body);
  } catch {
    payload = undefined;
  }
  if (payload === null || typeof payload !== 'object' || Array.isArray(payload)) {
    yonto.log('warn', `${what} got a 2xx that is not a JSON object`);
    throw yonto.error.unavailable(SERVER_UNREADABLE_MESSAGE);
  }
  return payload;
}

// The signed-in user's id, known only once a session exists.
const ME = '{me}';

function resolve(shape, me) {
  if (Array.isArray(shape)) return shape.map((segment) => (segment === ME ? me.userId : segment));
  const resolved = {};
  Object.keys(shape).forEach((key) => {
    resolved[key] = shape[key] === ME ? me.userId : shape[key];
  });
  return resolved;
}

function items(payload) {
  return Array.isArray(payload.Items) ? payload.Items : [];
}

// Unsigned: Emby serves an image by its tag without a token.
function imageUrl(itemId, tag, type, maxWidth) {
  if (!tag) return undefined;
  return url(['Items', itemId, 'Images', type], {
    tag,
    maxWidth: String(maxWidth),
    quality: String(IMAGE_QUALITY),
  });
}

function posterUrl(item) {
  return imageUrl(item.Id, item.ImageTags && item.ImageTags.Primary, 'Primary', POSTER_MAX_WIDTH);
}

function backdropUrl(item) {
  return imageUrl(item.Id, (item.BackdropImageTags || [])[0], 'Backdrop', BACKDROP_MAX_WIDTH);
}

function mediaType(item) {
  return item.Type === SERIES_TYPE ? 'SERIES' : 'MOVIE';
}

function yearOf(item) {
  const year = item.ProductionYear;
  return year === null || year === undefined ? undefined : String(year);
}

// A title the server never matched has none, and the server only knows these three.
function idsOf(item) {
  const given = item.ProviderIds || {};
  const ids = {};
  if (given.Tmdb) ids.tmdb = String(given.Tmdb);
  if (given.Imdb) ids.imdb = String(given.Imdb);
  if (given.Tvdb) ids.tvdb = String(given.Tvdb);
  return Object.keys(ids).length === 0 ? undefined : ids;
}

// The server's place for this viewer, asked for with `EnableUserData=true`. A title it sends
// no `UserData` for says nothing here either, and a zero position is not sent: it is what an
// unwatched or finished title holds.
function playStateOf(item) {
  const data = item.UserData;
  if (data === null || typeof data !== 'object') return {};
  const state = {};
  if (typeof data.Played === 'boolean') state.played = data.Played;
  if (typeof data.PlaybackPositionTicks === 'number' && data.PlaybackPositionTicks > 0) {
    state.position = data.PlaybackPositionTicks / TICKS_PER_SECOND;
  }
  if (typeof data.LastPlayedDate === 'string' && data.LastPlayedDate) state.playedAt = data.LastPlayedDate;
  return state;
}

function toSummary(item) {
  return {
    id: item.Id,
    title: item.Name,
    type: mediaType(item),
    posterUrl: posterUrl(item),
    backdropUrl: backdropUrl(item),
    year: yearOf(item),
    rating: item.OfficialRating ?? undefined,
    ids: idsOf(item),
    ...playStateOf(item),
  };
}

function defaultSource(item) {
  return (Array.isArray(item.MediaSources) ? item.MediaSources : [])[0];
}

// The subtitle files beside the default source's video, the one the stream plays. Their
// address names that source's own id, which on Emby is not the item id. An embedded track is in
// the stream already, unless the server converts it, whose HLS carries none, so then the server
// extracts it as a file too.
function subtitlesOf(item, embeddedToo = false) {
  const source = defaultSource(item);
  if (!source || typeof source.Id !== 'string' || !source.Id) return [];
  return (Array.isArray(source.MediaStreams) ? source.MediaStreams : [])
    .filter((stream) => stream && stream.Type === 'Subtitle' && (embeddedToo || stream.IsExternal === true)
      && stream.IsTextSubtitleStream === true && Number.isInteger(stream.Index))
    .slice(0, MAX_SUBTITLES)
    .map((stream) => {
      const format = SUBTITLE_FORMATS[String(stream.Codec).toLowerCase()] || CONVERTED_FORMAT;
      const language = stream.Language && stream.Language !== UNDETERMINED_LANGUAGE ? stream.Language : undefined;
      return {
        url: url(['Videos', item.Id, source.Id, 'Subtitles', String(stream.Index), `Stream.${format}`], {}),
        label: stream.Title || stream.DisplayLanguage || language || stream.DisplayTitle || 'Subtitles',
        language,
        mimeType: SUBTITLE_TYPES[format],
        forced: stream.IsForced === true,
        default: stream.IsDefault === true,
      };
    });
}

// Emby keeps its intro and credits marks as chapters whose `MarkerType` says so, in ticks: an intro is
// an `IntroStart` and the next `IntroEnd`, and credits are a `CreditsStart` that runs to the end.
function segmentsOf(item) {
  const marks = (Array.isArray(item.Chapters) ? item.Chapters : [])
    .filter((chapter) => chapter && chapter.StartPositionTicks >= 0
      && ['IntroStart', 'IntroEnd', 'CreditsStart'].includes(chapter.MarkerType))
    .sort((a, b) => a.StartPositionTicks - b.StartPositionTicks);
  const segments = marks.filter((mark) => mark.MarkerType === 'CreditsStart')
    .map((mark) => ({ type: 'credits', start: mark.StartPositionTicks / TICKS_PER_SECOND }));
  // An IntroStart counts only when the very next intro mark is its IntroEnd.
  const intro = marks.filter((mark) => mark.MarkerType !== 'CreditsStart');
  intro.forEach((mark, index) => {
    const end = intro[index + 1];
    if (mark.MarkerType === 'IntroStart' && end && end.MarkerType === 'IntroEnd' && end.StartPositionTicks > mark.StartPositionTicks) {
      segments.push({ type: 'intro', start: mark.StartPositionTicks / TICKS_PER_SECOND, end: end.StartPositionTicks / TICKS_PER_SECOND });
    }
  });
  return segments.sort((a, b) => a.start - b.start).slice(0, MAX_SEGMENTS);
}

// The source by its own id, never the item's (Emby answers 400 to that): a proxy in front of the
// server that redirects a .strm (MediaWarp) finds the file by it, and answers 404 without it.
function streamOf(item, token) {
  const source = defaultSource(item) || {};
  const container = String(source.Container || '').toLowerCase();
  const stream = {
    url: url(['Videos', item.Id, 'stream'], { Static: 'true', MediaSourceId: source.Id }),
    mimeType: MIME_BY_CONTAINER[container] || MIME_MP4,
    headers: mediaHeaders(token),
  };
  const subtitles = subtitlesOf(item);
  if (subtitles.length > 0) stream.subtitles = subtitles;
  const segments = segmentsOf(item);
  if (segments.length > 0) stream.segments = segments;
  return stream;
}

// What the device plays, in the names an Emby DeviceProfile uses. Emby compares a video's range by
// its `VideoRange` alone (4.10 ignores the extended types as conditions), and Dolby Vision is one
// name whatever its profile, so the profiles whose base layer the screen shows are let in per item.
const CONTAINER_NAMES = { mp4: 'mp4,m4v,mov', mkv: 'mkv', webm: 'webm', ts: 'ts,mpegts,m2ts' };
const AUDIO_NAMES = { dts: 'dts,dca', wma: 'wma,wmav1,wmav2,wmapro,wmalossless' };
const SDR_RANGE = 'SDR';
const HDR_RANGES = {
  hdr10: ['HDR 10', 'HDR 10+'],
  hdr10plus: ['HDR 10+'],
  hlg: ['HLG'],
  dolbyVision: ['DolbyVision'],
};
const DOLBY_VISION_RANGE = 'DolbyVision';
const DOLBY_VISION_BASE_LAYERS = {
  DoviProfile02: 'sdr', DoviProfile22: 'sdr', DoviProfile42: 'sdr', DoviProfile82: 'sdr', DoviProfile92: 'sdr',
  DoviProfile61: 'hdr10', DoviProfile76: 'hdr10', DoviProfile81: 'hdr10',
  DoviProfile84: 'hlg',
};
const TRANSCODE_AUDIO = ['aac', 'ac3', 'eac3'];
const SUBTITLE_PROFILE_FORMATS = ['srt', 'subrip', 'ass', 'ssa', 'vtt'];
// No limit a home network would meet, so a file is never converted for its size alone.
const MAX_STREAMING_BITRATE = 200000000;

function listOf(value) {
  return Array.isArray(value) ? value.filter((entry) => typeof entry === 'string') : [];
}

function videoStreamOf(item) {
  const source = defaultSource(item);
  return (source && Array.isArray(source.MediaStreams) ? source.MediaStreams : [])
    .find((stream) => stream && stream.Type === 'Video');
}

// The ranges this item may play as stored on this screen.
function rangesFor(device, item) {
  const shown = listOf(device.hdr);
  const ranges = [SDR_RANGE, ...shown.flatMap((format) => HDR_RANGES[format] || [])];
  const layer = DOLBY_VISION_BASE_LAYERS[(videoStreamOf(item) || {}).ExtendedVideoSubType];
  if (layer === 'sdr' || shown.includes(layer)) ranges.push(DOLBY_VISION_RANGE);
  return [...new Set(ranges)];
}

// The device as Emby's own clients describe it. A video beyond a decoder's size or bit depth fails
// its codec profile, so the server converts it to H.264. The range is a condition only on a server
// that tone-maps, which takes Emby Premiere: without it a conversion is no truer to the colours
// than the file, so a range alone is not worth converting for.
function deviceProfileOf(device, item, toneMaps) {
  const video = (Array.isArray(device.video) ? device.video : []).filter((v) => v && typeof v.codec === 'string');
  const audio = listOf(device.audio);
  const containers = listOf(device.containers).map((name) => CONTAINER_NAMES[name]).filter(Boolean);
  const software = softwareProfileOf(device, video, item);
  const ranges = rangesFor(device, item);
  const transcodeAudio = TRANSCODE_AUDIO.filter((codec) => audio.includes(codec));
  const channels = Number.isInteger(device.maxAudioChannels) && device.maxAudioChannels > 0 ? device.maxAudioChannels : 2;
  // HEVC the device plays is copied rather than encoded again, in fMP4, the one HLS container
  // AVPlayer takes it in.
  const copiesHevc = video.some((v) => v.codec === 'hevc');
  return {
    Name: yonto.app().name,
    MaxStreamingBitrate: MAX_STREAMING_BITRATE,
    DirectPlayProfiles: [{
      Type: 'Video',
      Container: containers.join(','),
      VideoCodec: video.map((v) => v.codec).join(','),
      AudioCodec: audio.map((codec) => AUDIO_NAMES[codec] || codec).join(','),
    }, ...(software ? [software] : [])],
    TranscodingProfiles: [{
      Type: 'Video',
      Container: copiesHevc ? 'mp4' : 'ts',
      Protocol: 'hls',
      Context: 'Streaming',
      VideoCodec: copiesHevc ? 'h264,hevc' : 'h264',
      AudioCodec: (transcodeAudio.length > 0 ? transcodeAudio : ['aac']).join(','),
      MaxAudioChannels: String(channels),
      MinSegments: 1,
      BreakOnNonKeyFrames: true,
    }],
    CodecProfiles: video.map((v) => ({
      Type: 'Video',
      Codec: v.codec,
      Conditions: [
        { Condition: 'LessThanEqual', Property: 'Width', Value: String(v.maxWidth), IsRequired: false },
        { Condition: 'LessThanEqual', Property: 'Height', Value: String(v.maxHeight), IsRequired: false },
        { Condition: 'LessThanEqual', Property: 'VideoBitDepth', Value: String(v.maxBitDepth), IsRequired: false },
        ...(toneMaps ? [{ Condition: 'EqualsAny', Property: 'VideoRange', Value: ranges.join('|'), IsRequired: false }] : []),
      ],
    })),
    SubtitleProfiles: SUBTITLE_PROFILE_FORMATS.flatMap((format) => [
      { Format: format, Method: 'Embed' },
      { Format: format, Method: 'External' },
    ]),
  };
}

/** `{ token, registered }`: the server's answer for the sign-in that asked, kept until a new one. */
let premiere = null;

// What the device's software player also plays as stored: its containers, with the video it decodes in the device's own
// hardware and a picture it shows, SDR or a range it names, never Dolby Vision.
function softwareProfileOf(device, video, item) {
  const player = device.softwarePlayer;
  if (!player || typeof player !== 'object' || !showsRange(player, RANGE_OF[(videoStreamOf(item) || {}).VideoRange])) return null;
  const codecs = listOf(player.video).filter((codec) => video.some((v) => v.codec === codec));
  const containers = listOf(player.containers).map((name) => CONTAINER_NAMES[name]).filter(Boolean);
  if (codecs.length === 0 || containers.length === 0) return null;
  return {
    Type: 'Video',
    Container: containers.join(','),
    VideoCodec: codecs.join(','),
    AudioCodec: listOf(player.audio).map((codec) => AUDIO_NAMES[codec] || codec).join(','),
  };
}

// An unread range is taken as SDR, as a player takes a file that says nothing of its colour.
function showsRange(player, range = 'sdr') {
  return range !== 'dolbyVision' && (range === 'sdr' || listOf(player.hdr).includes(range));
}

// A viewer may read whether the server has Premiere, though not whether its tone mapping is on.
// Not through `request`: a refusal here says nothing about the login, which must not be renewed for it.
// Only a settled answer is kept: a server's error or a request that got no answer is asked again next play.
async function hasPremiere() {
  let me;
  let response;
  try {
    me = await session();
    if (premiere && premiere.token === me.token) return premiere.registered;
    response = await call(route(['Registrations', 'premiere'], {}), {
      headers: { Accept: 'application/json', ...authHeaders(me.token) },
    });
  } catch {
    return false;
  }
  const registered = response.status >= 200 && response.status < 300 && registeredIn(response.body);
  if (SETTLED.test(String(response.status))) premiere = { token: me.token, registered };
  return registered;
}

// A 2xx, or a server that refuses or lacks the read, whose answer will not change for this sign-in.
const SETTLED = /^(2\d\d|401|403|404)$/;

function registeredIn(body) {
  try {
    return JSON.parse(body).IsRegistered === true;
  } catch {
    return false;
  }
}

// The credential rides in a header on every hop, so a key the server writes into the address is
// taken out rather than left in logs and caches.
function withoutKey(path) {
  const [route, query = ''] = path.split('?');
  const kept = query.split('&').filter((pair) => pair && !/^(api_key|ApiKey)=/i.test(pair));
  return kept.length > 0 ? `${route}?${kept.join('&')}` : route;
}

// What the server decided for this device: the file as stored where it plays, or the server's own
// HLS conversion. Anything the decision cannot answer plays the file as stored, as it always did.
async function decidedStream(item, device) {
  let source;
  let playSession;
  try {
    const profile = deviceProfileOf(device, item, await hasPremiere());
    const info = parsed(await request('POST', ['Items', item.Id, 'PlaybackInfo'], 'playback info', { UserId: ME }, {
      DeviceProfile: profile,
      MaxStreamingBitrate: MAX_STREAMING_BITRATE,
      EnableDirectPlay: true,
      EnableDirectStream: true,
      EnableTranscoding: true,
      AllowVideoStreamCopy: true,
      AllowAudioStreamCopy: true,
      SubtitleStreamIndex: -1,
      AutoOpenLiveStream: true,
    }), 'playback info');
    source = (Array.isArray(info.MediaSources) ? info.MediaSources : [])[0];
    playSession = info.PlaySessionId;
  } catch (error) {
    yonto.log('warn', `playback info failed, playing the file as stored: ${error && error.message}`);
  }
  const token = (await session()).token;
  if (!source || source.SupportsDirectPlay || typeof source.TranscodingUrl !== 'string') {
    const stream = streamOf(item, token);
    return source ? { ...stream, session: sessionOf(playSession, source.Id, 'DirectPlay') } : stream;
  }
  // Under `/emby` like every other call, which a reverse proxy may be the only path it forwards.
  const stream = {
    url: `${base()}/emby${withoutKey(source.TranscodingUrl)}`,
    mimeType: MIME_HLS,
    headers: mediaHeaders(token),
    session: sessionOf(playSession, source.Id, 'Transcode'),
  };
  const subtitles = subtitlesOf(item, true);
  if (subtitles.length > 0) stream.subtitles = subtitles;
  const segments = segmentsOf(item);
  if (segments.length > 0) stream.segments = segments;
  return stream;
}

// Handed back on every report about this play, so the server keeps its own session and the stop
// ends its conversion.
function sessionOf(playSessionId, mediaSourceId, playMethod) {
  return JSON.stringify({ playSessionId, mediaSourceId, playMethod });
}

function playSessionOf(session) {
  try {
    const decoded = JSON.parse(session);
    return decoded && typeof decoded === 'object' ? decoded : {};
  } catch {
    return {};
  }
}

// An episode is a `track` that `getStream` redeems with its own media source, as Jellyfin's is.
function episodeOptions(episodes, token) {
  return episodes.map((episode) => {
    const season = episode.ParentIndexNumber ?? 1;
    const number = episode.IndexNumber ?? 0;
    return {
      label: `S${season}E${String(number).padStart(2, '0')} · ${episode.Name}`,
      id: episode.Id,
      track: episode.Id,
      season,
      ...episodeNumberOf(episode),
      ...playStateOf(episode),
      ...videoOf(episode),
      ...(Number.isInteger(episode.ParentIndexNumber) && Number.isInteger(episode.IndexNumber) ? aboutOf(episode) : {}),
      ...(stillOf(episode) ? {} : previewOf(episode, token)),
    };
  });
}

// The episode's own picture, else a chapter image the server already extracted past the opening and recap and short of
// the episode's last two thirds, so nothing is given away.
function stillOf(episode) {
  const primary = imageUrl(episode.Id, episode.ImageTags && episode.ImageTags.Primary, 'Primary', STILL_MAX_WIDTH);
  if (primary) return primary;
  const length = episode.RunTimeTicks || 0;
  const chapters = Array.isArray(episode.Chapters) ? episode.Chapters : [];
  const index = chapters.findIndex((chapter) => chapter && chapter.ImageTag
    && chapter.StartPositionTicks >= CHAPTER_EARLIEST_TICKS && chapter.StartPositionTicks <= length * CHAPTER_LATEST_SHARE);
  if (index < 0) return undefined;
  return url(['Items', episode.Id, 'Images', 'Chapter', String(index)], {
    tag: chapters[index].ImageTag,
    maxWidth: String(STILL_MAX_WIDTH),
    quality: String(IMAGE_QUALITY),
  });
}

const CHAPTER_EARLIEST_TICKS = 180 * TICKS_PER_SECOND;
const CHAPTER_LATEST_SHARE = 0.35;

// The file as stored, which the app may read one frame from for a row with no still: the static stream is a plain read
// of the file in ranges, with no playback session, no conversion and no played state (contract 34).
function previewOf(episode, token) {
  const version = [episode.Size, episode.DateModified].filter((part) => part !== undefined && part !== null && part !== '').join(':');
  return {
    preview: {
      url: url(['Videos', episode.Id, 'stream'], { Static: 'true' }),
      mimeType: MIME_BY_CONTAINER[String(episode.Container || '').toLowerCase()] || MIME_MP4,
      headers: mediaHeaders(token),
      ...(version && version.length <= 200 ? { version } : {}),
    },
  };
}

// What the episode is, for its row: its own picture, name, plot, length and air date, where the server has them.
function aboutOf(episode) {
  const still = stillOf(episode);
  const minutes = Math.round((episode.RunTimeTicks || 0) / (TICKS_PER_SECOND * 60));
  const aired = typeof episode.PremiereDate === 'string' ? episode.PremiereDate.slice(0, 10) : '';
  const about = {
    ...(still ? { still } : {}),
    ...(isName(episode.Name) ? { title: episode.Name.trim() } : {}),
    ...(isName(episode.Overview) ? { overview: episode.Overview.trim() } : {}),
    ...(minutes > 0 ? { runtime: minutes } : {}),
    ...(/^\d{4}-\d{2}-\d{2}$/.test(aired) ? { aired } : {}),
  };
  return Object.keys(about).length > 0 ? { about } : {};
}

// Only the server's own numbers, never the label's defaults: the host asks a skip-times
// database by them, and a guessed season would ask about another episode.
function episodeNumberOf(episode) {
  return Number.isInteger(episode.ParentIndexNumber) && Number.isInteger(episode.IndexNumber)
    ? { episode: episode.IndexNumber }
    : {};
}

// Emby's `VideoRange` names, as `HDR_RANGES` above sends them to its decision.
const RANGE_OF = { SDR: 'sdr', 'HDR 10': 'hdr10', 'HDR 10+': 'hdr10plus', HLG: 'hlg', DolbyVision: 'dolbyVision' };

// What the copy is: a film's default source says its size and range, an episode's listing its size alone.
function videoOf(item) {
  const stream = videoStreamOf(item) || {};
  const width = positive(stream.Width ?? item.Width);
  const height = positive(stream.Height ?? item.Height);
  const range = RANGE_OF[stream.VideoRange];
  const codec = VIDEO_CODECS[String(stream.Codec || '').toLowerCase()];
  const video = { ...(width ? { width } : {}), ...(height ? { height } : {}), ...(range ? { range } : {}), ...(codec ? { codec } : {}) };
  return Object.keys(video).length > 0 ? { video } : {};
}

// A film's default source's sound; an episode's listing says none.
function audioOf(item) {
  const source = defaultSource(item);
  return source && Array.isArray(source.MediaStreams) ? soundOf(source.MediaStreams, source.DefaultAudioStreamIndex) : {};
}

// The codec names the server's FFmpeg reports, as the contract names them; any other says nothing.
const VIDEO_CODECS = { h264: 'h264', hevc: 'hevc', vp9: 'vp9', av1: 'av1' };
const AUDIO_CODECS = {
  aac: 'aac', mp3: 'mp3', ac3: 'ac3', eac3: 'eac3', dts: 'dts', truehd: 'truehd',
  flac: 'flac', opus: 'opus', vorbis: 'vorbis', alac: 'alac', wmav2: 'wma', wmapro: 'wma',
};
// What a sound is beyond its codec, and the codecs it is a kind of.
const VARIANT_CODECS = { atmos: ['truehd', 'eac3'], dtsX: ['dts'], dtsHdMa: ['dts'] };

// FFmpeg's profile names: `DTS-HD MA`, `DTS-HD MA + DTS:X`, `Dolby TrueHD + Dolby Atmos`, `Dolby Digital Plus + Dolby Atmos`.
function variantOf(track) {
  const profile = typeof track.Profile === 'string' ? track.Profile : '';
  const spatial = track.AudioSpatialFormat;
  if (spatial === 'DolbyAtmos' || /Atmos/i.test(profile)) return 'atmos';
  if (spatial === 'DTSX' || /DTS:X/i.test(profile)) return 'dtsX';
  if (/DTS-HD MA/i.test(profile)) return 'dtsHdMa';
  return undefined;
}

// The sound the copy plays first: the one the source marks as its default, else its first.
function soundOf(streams, defaultIndex) {
  const tracks = streams.filter((stream) => stream && stream.Type === 'Audio');
  const chosen = Number.isInteger(defaultIndex) ? tracks.find((t) => t.Index === defaultIndex) : undefined;
  const track = chosen || tracks.find((t) => t.IsDefault === true) || tracks[0];
  if (!track) return {};
  const codec = AUDIO_CODECS[String(track.Codec || '').toLowerCase()];
  const channels = positive(track.Channels);
  const variant = variantOf(track);
  const audio = {
    ...(codec ? { codec } : {}),
    ...(channels ? { channels } : {}),
    ...(variant && (VARIANT_CODECS[variant] || []).includes(codec) ? { variant } : {}),
  };
  return Object.keys(audio).length > 0 ? { audio } : {};
}

function positive(value) {
  return Number.isInteger(value) && value > 0 ? value : undefined;
}

async function episodesOf(seriesId) {
  return items(await get(['Users', ME, 'Items'], seriesId, {
    ParentId: seriesId,
    IncludeItemTypes: 'Episode',
    Recursive: 'true',
    Fields: EPISODE_FIELDS,
    EnableUserData: 'true',
    SortBy: 'ParentIndexNumber,IndexNumber',
    SortOrder: 'Ascending',
  }));
}

// The contract's bounds on `credits`: the first of the cast as billed, and of each other part.
const MAX_CAST = 50;
const MAX_CREDITED_NAMES = 10;
const PERSON_MAX_WIDTH = 240;
const CAST_TYPES = ['Actor', 'GuestStar'];

function isName(value) {
  return typeof value === 'string' && value.trim() !== '';
}

// People come in billing order on one item, a series' its regulars.
function creditsOf(item) {
  const people = (item.People || []).filter((person) => person && isName(person.Name));
  const withPhoto = (person) => {
    const photoUrl = imageUrl(person.Id, person.PrimaryImageTag, 'Primary', PERSON_MAX_WIDTH);
    return { name: person.Name, ...(photoUrl ? { photoUrl } : {}) };
  };
  const named = (type) => people.filter((person) => person.Type === type).slice(0, MAX_CREDITED_NAMES).map(withPhoto);
  const cast = people.filter((person) => CAST_TYPES.includes(person.Type)).slice(0, MAX_CAST)
    .map((person) => ({ ...withPhoto(person), ...(isName(person.Role) ? { role: person.Role } : {}) }));
  const studios = (item.Studios || []).map((studio) => studio && studio.Name).filter(isName).slice(0, MAX_CREDITED_NAMES);
  const parts = Object.entries({ cast, directors: named('Director'), writers: named('Writer'), studios }).filter(([, names]) => names.length > 0);
  return parts.length > 0 ? { credits: Object.fromEntries(parts) } : {};
}

function toDetail(item, playbackOptions) {
  return {
    ...toSummary(item),
    genres: item.Genres || [],
    synopsis: item.Overview || '',
    ...creditsOf(item),
    playbackOptions,
  };
}

function names(payload) {
  return items(payload).map((item) => item.Name).filter((name) => typeof name === 'string' && name);
}

const PLAYING_PATHS = {
  start: ['Sessions', 'Playing'],
  progress: ['Sessions', 'Playing', 'Progress'],
  stop: ['Sessions', 'Playing', 'Stopped'],
};

// An episode on its own has no title worth a card, so it stands for its series, resuming at it.
function episodeResume(episode) {
  return {
    id: episode.SeriesId,
    title: episode.SeriesName,
    type: 'SERIES',
    posterUrl: imageUrl(episode.SeriesId, episode.SeriesPrimaryImageTag, 'Primary', POSTER_MAX_WIDTH),
    backdropUrl: backdropUrl(episode),
    optionId: episode.Id,
    ...playStateOf(episode),
  };
}

// Box sets and playlists, as jellyfin-plugin.js has them: a category each after the libraries, in Browse
// and not on Home, whose one filter names the list, in the server's order.
const CURATED = new Map([
  ['collections', { name: 'Collections', meaning: 'collections', type: 'BoxSet', filter: { id: 'collection', name: 'Collection', meaning: 'collection' } }],
  ['playlists', { name: 'Playlists', meaning: 'playlists', type: 'Playlist', filter: { id: 'playlist', name: 'Playlist', meaning: 'playlist' } }],
]);
// Not `ChildCount`, which the server counts for each list: 10 s over 87 box sets.
const CURATED_FIELDS = 'DateCreated';
const FILM_TYPES = ['Movie', 'Video'];
const PART_OF_SERIES = ['Episode', 'Season'];
const VIDEO_TYPES = [...FILM_TYPES, SERIES_TYPE, ...PART_OF_SERIES].join(',');
const SERIES_PER_ASK = 40;
const COUNTS_AT_ONCE = 8;

// Emby sends a playlist no `MediaType`, and `MediaTypes` makes it ignore `IncludeItemTypes`, so a playlist
// of music is told apart by holding no video, as an empty one is. One that cannot be counted is left out.
async function holdsVideo(list) {
  if (list.Type !== 'Playlist') return true;
  try {
    const payload = await get(['Users', ME, 'Items'], 'playlist', { ParentId: list.Id, IncludeItemTypes: VIDEO_TYPES, Limit: '0' });
    return payload.TotalRecordCount > 0;
  } catch (error) {
    yonto.log('warn', `a playlist could not be counted: ${error?.code ?? 'no code'}`);
    return false;
  }
}

async function videoHolders(lists) {
  const holds = [];
  for (let at = 0; at < lists.length; at += COUNTS_AT_ONCE) {
    holds.push(...await Promise.all(lists.slice(at, at + COUNTS_AT_ONCE).map(holdsVideo)));
  }
  return holds;
}

async function curatedLists(categoryIds) {
  const types = categoryIds.map((id) => CURATED.get(id).type);
  const found = items(await get(['Users', ME, 'Items'], 'lists', {
    Recursive: 'true',
    IncludeItemTypes: types.join(','),
    Fields: CURATED_FIELDS,
    SortBy: 'SortName',
  }));
  const offered = await videoHolders(found);
  return found.filter((_, index) => offered[index])
    .map((list) => ({ id: list.Id, name: list.Name, type: list.Type, changedAt: list.DateCreated || '' }));
}

async function curatedCategories() {
  let lists;
  try {
    lists = await curatedLists([...CURATED.keys()]);
  } catch (error) {
    yonto.log('warn', `collections and playlists were left out: ${error?.code ?? 'no code'}`);
    return [];
  }
  return [...CURATED].filter(([, { type }]) => lists.some((list) => list.type === type))
    .map(([id, { name, meaning }]) => ({ id, name, meaning, home: false }));
}

// Emby dates no change to a list, so the one made last.
function openingIdOf(lists) {
  return lists.reduce((latest, next) => (latest && latest.changedAt >= next.changedAt ? latest : next), undefined)?.id;
}

/** How far the last list read was walked, so its next page goes on from there. */
let lastWalk = null;

async function curatedPage(listId, page) {
  const goesOn = lastWalk?.listId === listId && lastWalk.page < page;
  const walk = goesOn ? lastWalk : { listId, page: 0, start: 0, ended: false, seen: new Set() };
  lastWalk = walk;
  let summaries = [];
  while (walk.page < page) {
    summaries = await nextSummaries(walk);
    walk.page += 1;
  }
  return summaries;
}

// A page with nothing new is the end to the host, so a page reads on past titles listed already.
async function nextSummaries(walk) {
  while (!walk.ended) {
    const payload = await get(['Users', ME, 'Items'], walk.listId, {
      ParentId: walk.listId,
      Fields: LIST_ITEM_FIELDS,
      EnableUserData: 'true',
      StartIndex: String(walk.start),
      Limit: String(PAGE_SIZE),
    });
    const listed = items(payload);
    // A server that ignores `StartIndex` and sends no count answers the same page again.
    const ids = listed.map((item) => item.Id).join(',');
    const repeated = walk.start > 0 && ids === walk.lastIds;
    walk.lastIds = ids;
    walk.start += listed.length;
    walk.ended = listed.length === 0 || repeated
      || (typeof payload.TotalRecordCount === 'number' ? walk.start >= payload.TotalRecordCount : listed.length < PAGE_SIZE);
    if (repeated) return [];
    const fresh = await titlesOf(listed, walk.seen);
    if (fresh.length > 0) return fresh;
  }
  return [];
}

function titleIdOf(item) {
  if (PART_OF_SERIES.includes(item.Type)) return item.SeriesId;
  return FILM_TYPES.includes(item.Type) || item.Type === SERIES_TYPE ? item.Id : undefined;
}

// An episode or a season is its series, as the library lists it, so what a grown-up rated the series holds.
async function titlesOf(listed, seen) {
  const titles = [];
  listed.forEach((item) => {
    const id = titleIdOf(item);
    if (!id || seen.has(id)) return;
    seen.add(id);
    titles.push({ id, item: PART_OF_SERIES.includes(item.Type) ? null : item });
  });
  const series = await seriesNamed(titles.filter(({ item }) => item === null).map(({ id }) => id));
  return titles.map(({ id, item }) => item || series.get(id)).filter(Boolean).map(toSummary);
}

async function seriesNamed(ids) {
  const asks = [];
  for (let at = 0; at < ids.length; at += SERIES_PER_ASK) {
    asks.push(get(['Users', ME, 'Items'], 'series', {
      Ids: ids.slice(at, at + SERIES_PER_ASK).join(','),
      Fields: LIST_ITEM_FIELDS,
      EnableUserData: 'true',
    }));
  }
  const found = (await Promise.all(asks)).flatMap(items);
  return new Map(found.filter((item) => item.Type === SERIES_TYPE).map((item) => [item.Id, item]));
}

// A library as the server keeps its files, for Browse's Folders (contract 39). A series and a season are folders of the
// server's too, and each names its series, whose rating is what an age limit weighs: the server puts none on an episode.
const FOLDER_TYPES = ['Folder', SERIES_TYPE, 'Season'];
const FILE_TYPES = [...FILM_TYPES, 'Episode'];
const FOLDER_FIELDS = 'Path,DateCreated,MediaSources,OfficialRating';
const FOLDER_PAGE_SIZE = 500;
// What the server lists at its top, which is what it may answer for a folder that is gone.
const TOP_TYPES = ['CollectionFolder', 'UserView'];

async function libraries() {
  return items(await get(['Users', ME, 'Views'], 'views'))
    .filter((item) => LIBRARY_COLLECTION_TYPES.indexOf(item.CollectionType) !== -1);
}

/** The file's own name, which sorts as the files do, or the item's where the server names no file: a `.strm`'s address never. */
function fileNameOf(item) {
  const path = typeof item.Path === 'string' && !item.Path.includes('://') ? item.Path : '';
  return path.split(/[\\/]/).pop() || item.Name;
}

/**
 * The title an entry is of: its series, for an episode or a season, which is left out (null) where the account cannot see
 * the series and nothing else rates it, as [titlesOf] leaves it out.
 */
function titleOf(item, series) {
  const id = titleIdOf(item);
  if (!id) return null;
  const title = PART_OF_SERIES.includes(item.Type) ? series.get(id) : item;
  const rating = (title || item).OfficialRating;
  return title || rating ? { mediaId: id, ...(rating ? { rating } : {}) } : null;
}

async function folderPage(folderId, start) {
  const found = await get(['Users', ME, 'Items'], folderId, {
    ParentId: folderId,
    Fields: FOLDER_FIELDS,
    // A server that groups films or shows into collections lists the collection in their place.
    CollapseBoxSetItems: 'false',
    SortBy: 'SortName',
    SortOrder: 'Ascending',
    StartIndex: String(start),
    Limit: String(FOLDER_PAGE_SIZE),
  });
  const listed = items(found);
  if (listed.some((item) => TOP_TYPES.includes(item.Type))) throw yonto.error.notFound(folderId);
  const series = await seriesNamed([...new Set(listed.filter((item) => PART_OF_SERIES.includes(item.Type)).map((item) => item.SeriesId).filter(Boolean))]);
  const folders = listed.filter((item) => FOLDER_TYPES.includes(item.Type))
    .map((item) => ({ item, title: item.Type === 'Folder' ? {} : titleOf(item, series) })).filter(({ title }) => title !== null)
    .map(({ item, title }) => ({ id: item.Id, name: item.Name, ...title }));
  // An episode the server only knows is missing has no file.
  const videos = listed.filter((item) => FILE_TYPES.includes(item.Type) && item.LocationType !== 'Virtual').flatMap((item) => {
    const title = titleOf(item, series);
    const size = (item.MediaSources || [])[0]?.Size;
    return title === null ? [] : [{
      ...title,
      optionId: item.Id,
      name: fileNameOf(item),
      ...(size > 0 ? { size } : {}),
      ...(item.DateCreated ? { modifiedAt: item.DateCreated } : {}),
    }];
  });
  const next = start + listed.length;
  return { folders, videos, ...(listed.length > 0 && next < found.TotalRecordCount ? { nextCursor: String(next) } : {}) };
}

export default {
  // What the server calls itself, which names a source left unnamed; no sign-in needed.
  async getSourceName() {
    await reach();
    const response = await call(PUBLIC_INFO, { headers: { Accept: 'application/json' } });
    if (response.status < 200 || response.status >= 300) return {};
    try {
      const name = JSON.parse(response.body)?.ServerName;
      return typeof name === 'string' ? { name } : {};
    } catch {
      return {};
    }
  },

  async getCategories() {
    const listed = (await libraries()).map((item) => ({ id: item.Id, name: item.Name, thumbnailUrl: posterUrl(item) }));
    return [...listed, ...await curatedCategories()];
  },

  // Emby has no /Items/Filters, so genres and years are a call each.
  async getFilters(categoryId) {
    const curated = CURATED.get(categoryId);
    if (curated) {
      const lists = await curatedLists([categoryId]);
      if (lists.length === 0) return [];
      return [{ ...curated.filter, options: lists.map(({ id, name }) => ({ id, name })), init: openingIdOf(lists) }];
    }
    const scope = { UserId: ME, ParentId: categoryId, IncludeItemTypes: ALL_ITEM_TYPES, Recursive: 'true' };
    const [genres, years] = await Promise.all([
      get(['Genres'], categoryId, scope),
      get(['Years'], categoryId, scope),
    ]);
    return [
      { id: TYPE_FILTER, name: 'Type', meaning: 'type', options: TYPE_OPTIONS },
      {
        id: GENRE_FILTER,
        name: 'Genre',
        meaning: 'genre',
        options: names(genres).sort().map((genre) => ({ id: genre, name: genre })),
      },
      {
        id: YEAR_FILTER,
        name: 'Year',
        meaning: 'year',
        options: names(years).sort((a, b) => Number(b) - Number(a)).map((year) => ({ id: year, name: year })),
      },
      { id: SORT_FILTER, name: 'Sort', meaning: 'sort', options: SORT_OPTIONS, init: ADDED_SORT },
    ];
  },

  async getMediaList(categoryId, options) {
    const { page = 1, filters = {} } = options || {};
    const curated = CURATED.get(categoryId);
    if (curated) {
      const picked = filters[curated.filter.id] || openingIdOf(await curatedLists([categoryId]));
      return picked ? curatedPage(picked, page) : [];
    }
    const sort = SORTS[filters[SORT_FILTER] || ADDED_SORT];
    return items(await get(['Users', ME, 'Items'], categoryId, {
      ParentId: categoryId,
      Recursive: 'true',
      IncludeItemTypes: filters[TYPE_FILTER] || ALL_ITEM_TYPES,
      Fields: LIST_ITEM_FIELDS,
      EnableUserData: 'true',
      SortBy: sort.by,
      SortOrder: sort.order,
      StartIndex: String(Math.max(page - 1, 0) * PAGE_SIZE),
      Limit: String(PAGE_SIZE),
      Genres: filters[GENRE_FILTER] || undefined,
      Years: filters[YEAR_FILTER] || undefined,
    })).map(toSummary);
  },

  async getMediaDetail(mediaId) {
    const item = await get(['Users', ME, 'Items', mediaId], mediaId, {
      Fields: DETAIL_ITEM_FIELDS,
      EnableUserData: 'true',
    });
    if (item.Type !== SERIES_TYPE) {
      // A track like an episode's, redeemed on Play: what the server decides to send is for one
      // play on one device, and this answer is cached and kept.
      return toDetail(item, [{ label: 'Play', id: item.Id, track: item.Id, ...videoOf(item), ...audioOf(item) }]);
    }
    return toDetail(item, episodeOptions(await episodesOf(item.Id), (await session()).token));
  },

  // A `track` is its item id. The stream carries the token this call was answered with. With what
  // the device plays, the server decides; without it (a download, an older app) the file is sent
  // as stored.
  async getStream(track, asked) {
    const item = await get(['Users', ME, 'Items', track], track, { Fields: STREAM_FIELDS });
    const device = asked && asked.device;
    return device && typeof device === 'object' ? decidedStream(item, device) : streamOf(item, (await session()).token);
  },

  // A report without a `PlaySessionId` is a 400 on Emby ("Parameter 'key'"), and one for a play it
  // never saw start is dropped. The server's own play session, media source and method come back
  // in `session` where it decided the stream, and the stop that carries them ends its conversion;
  // otherwise all three carry an id derived from the item and kept nowhere, and no
  // `MediaSourceId`, since the item id is not one (see `streamOf`).
  // `finished` is ignored: the server decides "played" from the position on stop.
  async reportPlayback({ mediaId, optionId, event, paused, position, session }) {
    const itemId = optionId || mediaId;
    const path = PLAYING_PATHS[event];
    if (!path) throw yonto.error.unavailable(UNKNOWN_EVENT_MESSAGE);
    const decided = playSessionOf(session);
    await request('POST', path, 'playback report', {}, {
      ItemId: itemId,
      ...(decided.mediaSourceId ? { MediaSourceId: decided.mediaSourceId } : {}),
      PlaySessionId: decided.playSessionId || `${deviceId()}-${itemId}`,
      PositionTicks: Math.round(position * TICKS_PER_SECOND),
      IsPaused: paused === true,
      PlayMethod: decided.playMethod || 'DirectPlay',
      CanSeek: true,
    });
  },

  async setPlayed({ mediaId, optionId, played }) {
    await request(played ? 'POST' : 'DELETE', ['Users', ME, 'PlayedItems', optionId || mediaId], 'played mark');
  },

  // What the server would resume: an episode is its series with `optionId` naming the episode.
  // Emby's list also holds titles it has nothing to resume (a position of 0, or one already
  // played), so only an unfinished place is kept. Its listings carry no `LastPlayedDate`, so
  // an item here has no `playedAt`; the server's order is the recency order.
  async getContinueWatching() {
    const resumable = items(await get(['Users', ME, 'Items', 'Resume'], 'continue watching', {
      Limit: String(CONTINUE_WATCHING_COUNT),
      MediaTypes: 'Video',
      EnableUserData: 'true',
    })).filter((item) => {
      const { played, position } = playStateOf(item);
      return played !== true && position > 0;
    });
    return {
      items: resumable.map((item) => (item.Type === 'Episode' ? episodeResume(item) : toSummary(item))),
    };
  },

  // The root is the libraries Browse lists, so a home video library stays out of both.
  async getFolder({ folderId, cursor }) {
    if (folderId === undefined) return { folders: (await libraries()).map((item) => ({ id: item.Id, name: item.Name })) };
    return folderPage(folderId, Number(cursor) || 0);
  },

  async search(query) {
    return items(await get(['Users', ME, 'Items'], 'search', {
      SearchTerm: query,
      Recursive: 'true',
      IncludeItemTypes: ALL_ITEM_TYPES,
      Fields: LIST_ITEM_FIELDS,
      EnableUserData: 'true',
      Limit: String(PAGE_SIZE),
    })).map(toSummary);
  },
};
