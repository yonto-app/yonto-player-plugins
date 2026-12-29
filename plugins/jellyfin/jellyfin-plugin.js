/* yonto-plugin
{
  "kind": "content-source",
  "id": "jellyfin",
  "name": "Jellyfin",
  "version": "1.26.0",
  "contractVersion": 36,
  "description": "A Jellyfin media server, reached with an ordinary login or with a server-generated API key.",
  "probeQuery": "bubble",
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
// A Jellyfin media server (https://jellyfin.org), talked to through its own REST API.
// Nothing here is a scraper: the server is documented, versioned and the viewer's own.
//
// The server is wherever its owner put it, so `allowedHosts` in the manifest is empty and
// the only thing this plugin may reach is the host of the `serverUrl` a viewer filled in —
// that is the rule both hosts apply to a `url` config field. Unconfigured, it reaches
// nothing at all, which is the failure worth having.
//
// Read config on each use, never once at module scope: a module that reaches for the host
// while it is being evaluated can only be imported after the host exists, which is a rule
// every importer would then have to know.

// MainViewModel.loadHome() only ever requests page 1 — no shelf pagination or "load more"
// UI exists — so this is the hard cap on how much of a category Home can ever show.
// Anything past it is invisible until the viewer already knows the title and searches for
// it. 500 comfortably covers a typical personal library; the real fix is paging in
// ContentRepository/MainViewModel/MediaShelf, not a bigger number here.
const PAGE_SIZE = 500;
const CONTINUE_WATCHING_COUNT = 30;
const TICKS_PER_SECOND = 10000000;

/** Jellyfin calls a library a "view"; only these two hold anything this app can play. */
const LIBRARY_COLLECTION_TYPES = ['movies', 'tvshows'];

// Every listing asks for both item types; a mixed library — or a filter on one — is
// narrowed from here rather than by the library's own collection type.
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
// How many of a library's newest episodes are read for the series they belong to, and how many of those series
// lead, which keeps the `Ids` list of the second ask short enough for any server's request line.
const NEWEST_EPISODE_COUNT = 200;
const LEADING_SERIES_COUNT = 40;

// Jellyfin only includes these in a response when they are asked for by name. Omitting one
// is not a request error, it is silently-empty data — which is exactly what a missing
// Fields param on the detail call once caused: synopsis and genres came back blank against
// a real server while the list view looked perfectly correct.
//
// A listing maps to the contract's summary, which carries no genres and no synopsis, so
// asking for them would pull data across the network for up to PAGE_SIZE items per shelf
// (Overview especially, often a full paragraph) only to drop it. Only the detail call, one
// item at a time, needs the full set.
const LIST_ITEM_FIELDS = 'ProductionYear,ProviderIds';
const DETAIL_ITEM_FIELDS = 'Genres,Overview,ProductionYear,ProviderIds,People,Studios,MediaStreams';
// An episode's subtitle files are in its own streams, asked for when it is played.
const STREAM_FIELDS = 'MediaStreams';
// An episode's size, plot and air date, which a listing gives cheaply; its range is only in its own streams.
const EPISODE_FIELDS = 'Width,Height,Overview,PremiereDate,Chapters,DateModified,Container';

// Jellyfin serves the original artwork unless asked to resize, and a library's posters are
// commonly 1000x1500+ JPEGs — a shelf scroll was pulling megabytes per row only for the
// image loader to downsample every one to a 160dp card. The server-side resize (maxWidth
// keeps the aspect ratio) sends a fraction of the bytes and decodes faster, which is what
// a poster row's scroll smoothness on a TV box comes down to. Widths are sized for a 1080p
// UI at 2x density: a focused card (160dp * 1.1 * 2) is ~350px, a full-bleed hero or
// detail backdrop is 1920px.
const POSTER_MAX_WIDTH = 480;
const BACKDROP_MAX_WIDTH = 1920;
const IMAGE_QUALITY = 90;
const STILL_MAX_WIDTH = 640;

const MIME_MP4 = 'video/mp4';
const MIME_HLS = 'application/x-mpegURL';
// A claim, where the server names the container: a player that cannot open it hands it on at once.
const MIME_BY_CONTAINER = { mkv: 'video/x-matroska', webm: 'video/webm', avi: 'video/x-msvideo' };

// The contract's cap on one stream's subtitles.
const MAX_SUBTITLES = 32;
const MAX_SEGMENTS = 32;
// A subtitle file in a format the host plays is fetched as it is; any other text format is
// asked for as SubRip, which the server converts to (SAMI checked on 12.2).
const SUBTITLE_FORMATS = { subrip: 'srt', srt: 'srt', ass: 'ass', ssa: 'ssa', webvtt: 'vtt', vtt: 'vtt' };
const CONVERTED_FORMAT = 'srt';
const SUBTITLE_TYPES = { srt: 'application/x-subrip', ass: 'text/x-ssa', ssa: 'text/x-ssa', vtt: 'text/vtt' };
const UNDETERMINED_LANGUAGE = 'und';

/**
 * Every sentence this plugin hands a viewer, and nothing else it hands one.
 *
 * The contract's rules for `reason` (`contracts/content-source-http.md`): never a status
 * code, a URL or anything else meant for a log, and it names the part of the source that
 * failed rather than the source, because the headline above it already said the source's
 * name. The status and the path a bug report wants go to `yonto.log` at the throw site
 *.
 */
const SERVER_ERROR_MESSAGE = 'The server answered with an error.';
const SERVER_UNREADABLE_MESSAGE = 'The server answered with a page that is not the media server: check the server URL.';
const UNKNOWN_EVENT_MESSAGE = 'The playback report names an event this source does not send.';
const SIGN_IN_FAILED_MESSAGE = 'Signing in failed: the server answered with an error.';
const NO_TOKEN_MESSAGE = 'Signing in failed: the server accepted the sign-in but sent back no session.';
const NO_CREDENTIALS_MESSAGE =
  'This source has no credentials: fill in a username and password, or an API key and user ID.';
const NO_USER_ID_MESSAGE =
  'This source has an API key but no user ID: fill that in, or use a username and password instead.';
// Which credential was refused is known by whether an API key is saved: `session()` takes
// that branch before any login, so every other refusal is about a username and password.
// A refusal says what to check and where, because the app's headline above it says only
// that the source refused. `get()` meets a password profile's refusal only after a login
// was accepted, so the password is right there and the account's rights are not.
const KEY_REFUSED_MESSAGE = 'Check the API key and user ID by editing the source in Settings.';
const LOGIN_REFUSED_MESSAGE = 'Check the username and password by editing the source in Settings.';
const ACCOUNT_REFUSED_MESSAGE = "Check this account's permissions on the server.";
const SIGN_IN_FORBIDDEN_MESSAGE =
  'The server refused this sign-in for a reason other than the password. Ask whoever runs it to let this account in from Yonto Player.';

/** The address as the viewer saved it, which is what a session and a refusal are tied to. */
function server() {
  return (yonto.config.serverUrl || '').replace(/\/+$/, '');
}

/** Jellyfin's own port, which its official apps try when an address names none. */
const DEFAULT_PORT = '8096';
/** Where the server answered, on its default port or after it moved, so it is looked for once per address typed. */
const ADDRESS_KEY = 'address';

/** `{ typed, base }`: the saved address and where that server actually answered. */
let reached = null;
let finding = null;

/**
 * The same address on Jellyfin's own port, or null when it was typed in full.
 *
 * A bare `192.168.1.20` is saved as `http://192.168.1.20`, which is port 80, where a Jellyfin
 * seldom is. An address with a port or with `https://` is the viewer's own
 * choice, and an `https://` one is never tried over plain http.
 */
function withDefaultPort(typed) {
  const parts = /^http:\/\/([^/?#]+)(.*)$/i.exec(typed);
  if (!parts || /:\d*$/.test(parts[1])) return null;
  return `http://${parts[1]}:${DEFAULT_PORT}${parts[2]}`;
}

/** Where requests go: the typed address, or where the server answered instead. */
function base() {
  return reached && reached.typed === server() ? reached.base : server();
}

/** Settles `base()`: the address found before, else the typed one, tried first on its default port when it names none. */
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
  yonto.log('warn', 'neither the address as typed nor its default port answered as a Jellyfin');
  // The typed address's own failure, not a third request: a host that drops packets would run the call out of time.
  if (onTyped.status === 'rejected') throw onTyped.reason;
}

async function settle(at) {
  reached = { typed: server(), base: at };
  await yonto.store.set(ADDRESS_KEY, reached);
}

const PUBLIC_INFO = '/System/Info/Public';

/** Where [candidate] answers as a Jellyfin, redirects followed, or null. `/System/Info/Public` needs no sign-in, and
 *  only a Jellyfin answers it with its server id. */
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

/**
 * [send] for [path] on the server, following a server that has moved ourselves and going there from then on.
 * The host's following would turn a sign-in answered 301 or 302 into a GET with no body, and would leave the token
 * behind on a hop to another origin, as from `http` to `https`. A move from `https` down to `http` is not followed at
 * all, by us or the host: a 307 or 308 would send the password in the clear.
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

/** `yonto.fetch` as [userAgent], forgetting the address it found when that stops answering, so the next call looks again. */
async function send(address, init) {
  try {
    return await yonto.fetch(address, { ...init, headers: { 'User-Agent': userAgent(), ...init.headers } });
  } catch (error) {
    if (error?.code === 'REQUEST_FAILED' && reached) {
      reached = null;
      await yonto.store.remove(ADDRESS_KEY);
    }
    throw error;
  }
}

function apiKey() {
  return yonto.config.apiKey || '';
}

function username() {
  return yonto.config.username || '';
}

/** Where a session won from a login is kept, so a viewer logs in once rather than once per
 *  call. Keyed by nothing: `yonto.store` is already namespaced per source, and a profile
 *  pointed at a different server or username invalidates it by comparison below. */
const SESSION_KEY = 'session';

/**
 * Which credential the server has already refused, so it is offered once and not again.
 *
 * Without this a wrong password is retried on every call, and there are five before a viewer
 * has done anything: the status probe builds an adapter and asks for artwork headers and a
 * health check, then Home builds another and does the same plus its shelves. Jellyfin's
 * default maximum failed attempts is 3 for an ordinary account, and reaching it **disables
 * the account** — recoverable only by the administrator this whole feature exists to avoid
 * needing. So the first refusal is remembered and the rest are refused locally.
 *
 * A fingerprint rather than the credential: the password is hashed, so what is stored cannot
 * be replayed, and editing any of the three — server, username, password — is a different
 * credential and worth one more attempt. One is kept for each of the latest few servers and
 * usernames rather than one in all, so a viewer going back to one they tried before is not
 * asked again.
 */
const REFUSED_KEY = 'refused';
const REFUSALS_KEPT = 10;

// Changed whenever what the login sends changes, and never with the app's version: Jellyfin disables an account after
// three wrong passwords, so an update must not be one more attempt with a password already refused.
const LOGIN_SHAPE = 'MediaBrowser header encoded as the SDK writes it, with the app and a User-Agent';

/** One login per runtime however many callers want one. `loadHome` fans out a listing per
 *  category at once, so a revoked token meant one `AuthenticateByName` per category: a row
 *  each in the viewer's device list, a failed attempt each against the lockout, and — since
 *  the server replaces a session per device id — logins invalidating one another, which
 *  reaches some callers as a hard refusal for a session that was merely renewed. */
let loggingIn = null;

/** This install's own device id, so `Dashboard > Devices` can tell one box from another.
 *
 *  A constant would make every Yonto anywhere the same device to the server: the list the
 *  comment above sends a viewer to could not distinguish them, and removing "the" device
 *  would revoke every one at once.
 *
 *  The host answers this now. This plugin used to mint one and keep it in `yonto.store`,
 *  which is a cache — Clear cache took it, the next login opened a second session, and the
 *  first was left in the server's device list with nothing here able to reach it
 *. `yonto.installId()` is stable for this source on this box and
 *  survives a cache clear, which is the whole of what this needs. */
function deviceId() {
  return `lantern-${yonto.installId()}`;
}

/**
 * The only way a Jellyfin server authenticates anything.
 *
 * `X-Emby-Token` and `?api_key=` are gone: a 12.x server's own OpenAPI document declares
 * exactly one security scheme, an api key in a header named `Authorization`, and answers
 * 401 to every other form — the legacy header, `X-MediaBrowser-Token`, and the query
 * parameter, on JSON and on media alike. Verified against demo.jellyfin.org/stable 12.1.0.
 * Older servers have accepted this header for years, so there is nothing to fall back to.
 *
 * A token from a login and a key from the dashboard go in the same header, because to
 * Jellyfin they are the same kind of credential. That is what makes a login a drop-in
 * replacement for a key an ordinary account cannot mint.
 */
function authHeaders(token) {
  return { Authorization: `MediaBrowser Token="${token}"` };
}

/** What a stream or a preview is fetched with: the token, and the User-Agent every API call names, so a proxy
 *  that lets Yonto Player in lets its playback in too. */
function mediaHeaders(token) {
  return { ...authHeaders(token), 'User-Agent': userAgent() };
}

/** What the login itself is authorised by: no token yet, so the client describes itself, as `yonto.app()` says it is,
 *  in the order and encoding of Jellyfin's own SDK (`getAuthorizationHeader` in jellyfin-sdk-typescript). Jellyfin shows
 *  these in Dashboard > Devices, and the device id is stable so logging in again replaces that session. */
function clientHeader() {
  const app = yonto.app();
  const values = [['Client', app.name], ['Device', app.platform], ['DeviceId', deviceId()], ['Version', app.version]];
  return { Authorization: `MediaBrowser ${values.map(([name, value]) => `${name}="${encodeURIComponent(value)}"`).join(', ')}` };
}

/** The app by name and version, as Jellyfin's other clients name themselves, so a proxy filtering on it can let Yonto
 *  Player in. */
function userAgent() {
  const app = yonto.app();
  return `${app.name}/${app.version}`;
}

/**
 * The credential every call uses, and the user it belongs to.
 *
 * An API key and a user id, when a viewer has them — an administrator's dashboard mints
 * those, and a profile that already holds them keeps working untouched.
 *
 * Otherwise a username and password, exchanged for exactly the same kind of credential by
 * `POST /Users/AuthenticateByName`. That is the path that matters: `Dashboard > API Keys`
 * and `Dashboard > Users` are the server administrator's pages, so a viewer given an account
 * on someone else's Jellyfin — which is most people who use one — could not obtain either
 * and so could not add the source at all.
 *
 * The session is stored, not the exchange repeated: a login per call would be one session
 * per call in the server's own device list.
 */
async function session() {
  if (apiKey()) {
    // Checked here because the editor cannot: `userId` is optional in the manifest, since a
    // viewer logging in does not have one to type. Without this an API key with no user id
    // saved cleanly and every call asked for `/Users//Views` — an empty path segment, which
    // came back as "couldn't find that" rather than as the field nobody filled in.
    if (!yonto.config.userId) {
      // Logged as well as thrown: a viewer reporting "it says my login expired" left no
      // trace of which of the four guards it actually was.
      yonto.log('warn', 'an API key is saved with no user id beside it');
      // `misconfigured`, not `unauthenticated`: nothing has expired and there is no login
      // to go back to — the field they left blank is on the form they just left. The app
      // words this one "needs attention / edit the source in Settings", which is where the
      // fix is, and renders the sentence below as the line under it.
      throw yonto.error.misconfigured(NO_USER_ID_MESSAGE);
    }
    return { token: apiKey(), userId: yonto.config.userId };
  }

  const cached = await yonto.store.get(SESSION_KEY);
  // Tied to the server and the account it was won from, or a viewer who edits either keeps
  // reaching the old one with a credential that still happens to work.
  if (cached && cached.server === server() && cached.username === username()) return cached;

  return logIn();
}

/** What identifies this credential without keeping it: the password is hashed, so a stored
 *  refusal cannot be replayed, and changing any of the four is worth another attempt. The fourth is how the login is
 *  sent, [LOGIN_SHAPE], so a refusal kept under an older shape is tried once more. */
async function fingerprint() {
  const hashed = await yonto.crypto.sha256(yonto.config.password || '');
  return { server: server(), username: username(), password: hashed, client: LOGIN_SHAPE };
}

function sameAccount(a, b) {
  return a.server === b.server && a.username === b.username;
}

async function refusals() {
  const stored = await yonto.store.get(REFUSED_KEY);
  return Array.isArray(stored) ? stored : [];
}

function logIn() {
  // Shared rather than awaited in turn: every caller that wants a session gets this one.
  if (!loggingIn) {
    loggingIn = attemptLogIn();
    // Cleared whichever way it goes, so the next call after a failure can try again once
    // the viewer has edited something — the refusal marker is what stops it before then.
    loggingIn = loggingIn.then(
      (won) => { loggingIn = null; return won; },
      (error) => { loggingIn = null; throw error; }
    );
  }
  return loggingIn;
}

// What Jellyfin answers a refusal it gives no reason for (a disabled account), which says nothing a viewer could act on.
const NO_REASON = 'Error processing request.';

/** A refusal's body for the app to quote under our sentence, which it does only where the body is words: a proxy in front
 *  of Jellyfin may say why in it. */
function saidIn(response) {
  return (response.body || '').trim() === NO_REASON ? {} : { serverSaid: response.body };
}

async function attemptLogIn() {
  if (!username()) {
    yonto.log('warn', 'no username, no password and no API key are saved for this source');
    // The same shape as the user-id guard above: a profile saved with nothing in it has no
    // session to renew, so this is the form's problem and not a sign-in's.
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
    headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...clientHeader() },
    body: JSON.stringify({ Username: username(), Pw: yonto.config.password || '' }),
  });
  if (response.status < 200 || response.status >= 300) yonto.log('warn', `logging in got HTTP ${response.status}`);
  // Jellyfin answers 403 to a right password on a disabled account or a device it does not allow, and a proxy in
  // front of it to an app it filters out, so only a 401 is the password's.
  if (response.status === 403) throw yonto.error.unauthenticated(SIGN_IN_FORBIDDEN_MESSAGE, saidIn(response));
  if (response.status === 401) {
    // Remembered before throwing: the next call must not spend another of the three
    // attempts the server allows before it disables the account.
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
  // A 200 without these is a server this plugin cannot use, and saying so here is better
  // than every later call failing as an unexplained 401.
  if (!token || !id) {
    yonto.log('warn', 'logging in got a 2xx with no AccessToken or user id');
    throw yonto.error.unavailable(NO_TOKEN_MESSAGE);
  }

  const won = { token, userId: id, server: server(), username: username() };
  await yonto.store.set(SESSION_KEY, won);
  // A password that works says this account's refusals are stale, and nothing about another's.
  await yonto.store.set(REFUSED_KEY, (await refusals()).filter((r) => !sameAccount(r, credential)));
  return won;
}

/** Forgets the stored session if it is still `refused`, so the next call logs in again. A
 *  token from a login can be revoked server-side — removing the device in Dashboard >
 *  Devices does it — where a dashboard key cannot, so a 401 is recoverable here rather than
 *  final.
 *
 *  Only if it is still that token: a caller whose 401 arrives after another has already
 *  renewed would otherwise throw the renewed one away and log in again, and since the
 *  server keeps one session per device id that login revokes the token the first caller is
 *  retrying with. */
async function forgetSession(refused) {
  const stored = await yonto.store.get(SESSION_KEY);
  if (stored && stored.token === refused) await yonto.store.remove(SESSION_KEY);
}

/** There is no `URL` and no `URLSearchParams` on a television; this is the whole of it. */
function url(segments, params) {
  return `${base()}${route(segments, params)}`;
}

function route(segments, params) {
  const path = segments.map(encodeURIComponent).join('/');
  const query = Object.keys(params)
    .filter((key) => params[key] !== undefined)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&');
  return `/${path}${query ? `?${query}` : ''}`;
}

/**
 * The status rules are HttpJsonClient's, which is where every HTTP-backed source in the
 * app implements them — not this adapter's own former parse wrapper.
 *
 * A non-2xx used to throw a plain Error on the reasoning that METHOD_THREW becomes an
 * Unavailable carrying the status as its *cause*, so the status stayed out of the viewer's
 * way. Every step of that is true and the conclusion was wrong: an Unavailable with no
 * `reason` falls back to `error_unreachable_body`, "Check the TV's network connection,
 * then try again" — so a server answering 503 told the viewer their network was down
 *. The status goes to `yonto.log` and the throw carries a
 * sentence instead, which is what `iyingshi`'s `read()` already did.
 */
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
    // A login's token can be revoked while a key cannot, so the first 401 is worth one
    // more try: renew the session and repeat the call. Only once — the retry carries a
    // token the server accepted after this refusal, whether this call won it or another
    // call already had, so a second 401 is this account being refused rather than a
    // session that expired, and retrying that forever would log in on every attempt.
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

/** A 2xx that is not a JSON object is something in front of the server, like a proxy's sign-in page
 *  or a mistyped address that reached some other site, so the viewer is pointed at the URL. */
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

/**
 * [ME] stands in for the id of whoever this profile is logged in as, because that id is not
 * known until a session exists — and with a login it is the server that decides it rather
 * than a viewer typing it in. Substituted in both the path and the query, which is where
 * Jellyfin wants it.
 */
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

function imageUrl(itemId, tag, type, maxWidth) {
  if (!tag) return undefined;
  // No key in the URL: the app asks for these with `getImageHeaders()` on the request,
  // which is the only place a 12.x server reads one from, and keeps the token out of
  // anything that logs or caches a URL.
  return url(['Items', itemId, 'Images', type], {
    tag,
    maxWidth: String(maxWidth),
    quality: String(IMAGE_QUALITY),
  });
}

function posterUrl(item) {
  return imageUrl(item.Id, item.ImageTags && item.ImageTags.Primary, 'Primary', POSTER_MAX_WIDTH);
}

// An episode carries no artwork of its own in most libraries, so it borrows the series'
// backdrop rather than showing a hero with a hole in it.
function backdropUrl(item) {
  const own = (item.BackdropImageTags || [])[0];
  if (own) return imageUrl(item.Id, own, 'Backdrop', BACKDROP_MAX_WIDTH);
  const parentTag = (item.ParentBackdropImageTags || [])[0];
  if (!item.ParentBackdropItemId || !parentTag) return undefined;
  return imageUrl(item.ParentBackdropItemId, parentTag, 'Backdrop', BACKDROP_MAX_WIDTH);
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

// The server's place for this viewer. `EnableUserData=true` asks for it by name, since
// `Fields` does not carry it. A title it says nothing about has no `UserData`, and says
// nothing here either; a position is only sent when there is one, because zero is what an
// unwatched or finished title holds and "not watched" is `played: false` on its own.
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

// The subtitle files beside the item's video. An embedded track is in the stream already, unless the
// server converts the stream, whose HLS carries none, so then the server extracts it as a file too.
// A picture format (PGS, VobSub) is not text the player can be handed.
function subtitlesOf(item, embeddedToo = false) {
  return (Array.isArray(item.MediaStreams) ? item.MediaStreams : [])
    .filter((stream) => stream && stream.Type === 'Subtitle' && (embeddedToo || stream.IsExternal === true)
      && stream.IsTextSubtitleStream === true && Number.isInteger(stream.Index))
    .slice(0, MAX_SUBTITLES)
    .map((stream) => {
      const format = SUBTITLE_FORMATS[String(stream.Codec).toLowerCase()] || CONVERTED_FORMAT;
      const language = stream.Language && stream.Language !== UNDETERMINED_LANGUAGE ? stream.Language : undefined;
      return {
        url: url(['Videos', item.Id, item.Id, 'Subtitles', String(stream.Index), `Stream.${format}`], {}),
        label: stream.Title || stream.LocalizedLanguage || language || stream.DisplayTitle || 'Subtitles',
        language,
        mimeType: SUBTITLE_TYPES[format],
        forced: stream.IsForced === true,
        default: stream.IsDefault === true,
      };
    });
}

// Jellyfin 10.10's Media Segments, in ticks. A server before that answers 404, and any failure
// here is a stream without segments, never a stream that does not play.
const SEGMENT_TYPES = { Intro: 'intro', Recap: 'recap', Outro: 'credits', Preview: 'preview', Commercial: 'commercial' };

async function segmentsOf(itemId) {
  let payload;
  try {
    payload = await get(['MediaSegments', itemId], 'media segments');
  } catch {
    return [];
  }
  return items(payload)
    .filter((segment) => segment && SEGMENT_TYPES[segment.Type] && segment.StartTicks >= 0)
    .slice(0, MAX_SEGMENTS)
    .map((segment) => {
      const found = { type: SEGMENT_TYPES[segment.Type], start: segment.StartTicks / TICKS_PER_SECOND };
      const ends = segment.EndTicks > segment.StartTicks;
      if (ends) found.end = segment.EndTicks / TICKS_PER_SECOND;
      // Only credits may run to the end: for an intro that would be a button to skip the film.
      return found.type === 'credits' || ends ? found : null;
    })
    .filter(Boolean);
}

// Segments first, then the token: a 401 on this endpoint alone renews the session and revokes the
// token a stream built before it would carry.
async function streamWithSegments(item) {
  const segments = await segmentsOf(item.Id);
  const stream = streamOf(item, (await session()).token);
  return segments.length > 0 ? { ...stream, segments } : stream;
}

// Jellyfin's static direct-play endpoint. Reusing the item id as the media source id is
// correct for the common single-file-per-item case — verified against a live server — and
// skips a PlaybackInfo negotiation round trip that direct play does not need, which is one
// fewer network hop before playback can start.
function streamOf(item, token) {
  const stream = {
    url: url(['Videos', item.Id, 'stream'], {
      static: 'true',
      mediaSourceId: item.Id,
    }),
    mimeType: MIME_BY_CONTAINER[String(item.Container || '').toLowerCase()] || MIME_MP4,
    // The token is passed in rather than read here: with a login there is no credential in
    // the config to read, and the one that exists belongs to the session that fetched this
    // item. The player speaks neither `yonto.fetch` nor this plugin, so a stream carries
    // what it needs with it.
    headers: mediaHeaders(token),
  };
  const subtitles = subtitlesOf(item);
  if (subtitles.length > 0) stream.subtitles = subtitles;
  return stream;
}

// What the device plays, in the names a DeviceProfile uses.
const CONTAINER_NAMES = { mp4: 'mp4,m4v,mov', mkv: 'mkv', webm: 'webm', ts: 'ts,mpegts,m2ts' };
const AUDIO_NAMES = { dts: 'dts,dca', wma: 'wma,wmav1,wmav2,wmapro,wmalossless' };
// A layer the device plays without the format on top counts too: HDR10+ and Dolby Vision play as
// their HDR10 or HLG layer, and as their SDR one on any screen.
const SDR_RANGES = ['SDR', 'DOVIWithSDR'];
const HDR_RANGES = {
  hdr10: ['HDR10', 'HDR10Plus', 'DOVIWithHDR10'],
  hdr10plus: ['HDR10Plus'],
  hlg: ['HLG', 'DOVIWithHLG'],
  dolbyVision: ['DOVI', 'DOVIWithHDR10', 'DOVIWithHLG', 'DOVIWithSDR'],
};
const TRANSCODE_AUDIO = ['aac', 'ac3', 'eac3'];
const SUBTITLE_PROFILE_FORMATS = ['srt', 'subrip', 'ass', 'ssa', 'vtt'];
// No limit a home network would meet, so a file is never converted for its size alone.
const MAX_STREAMING_BITRATE = 200000000;

function listOf(value) {
  return Array.isArray(value) ? value.filter((entry) => typeof entry === 'string') : [];
}

// The device as Jellyfin's own clients describe it. A video beyond a decoder's size, bit depth or
// the screen's dynamic range fails its codec profile, so the server converts it to H.264 SDR,
// tone-mapping HDR as its own settings say.
function deviceProfileOf(device, item) {
  const video = (Array.isArray(device.video) ? device.video : []).filter((v) => v && typeof v.codec === 'string');
  const audio = listOf(device.audio);
  const containers = listOf(device.containers).map((name) => CONTAINER_NAMES[name]).filter(Boolean);
  const software = softwareProfileOf(device, video, item);
  const ranges = [...new Set([...SDR_RANGES, ...listOf(device.hdr).flatMap((format) => HDR_RANGES[format] || [])])];
  const transcodeAudio = TRANSCODE_AUDIO.filter((codec) => audio.includes(codec));
  const channels = Number.isInteger(device.maxAudioChannels) && device.maxAudioChannels > 0 ? device.maxAudioChannels : 2;
  // H.264 is what a conversion encodes to. HEVC the device plays is copied rather than encoded
  // again, as a file in a container the device can't open is, and HEVC goes in fMP4, the one
  // HLS container AVPlayer takes it in.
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
        { Condition: 'EqualsAny', Property: 'VideoRangeType', Value: ranges.join('|'), IsRequired: false },
      ],
    })),
    SubtitleProfiles: SUBTITLE_PROFILE_FORMATS.flatMap((format) => [
      { Format: format, Method: 'Embed' },
      { Format: format, Method: 'External' },
    ]),
  };
}

// What the device's software player also plays as stored: its containers, with the video it decodes in the device's own
// hardware and a picture it shows, SDR or a range it names, never Dolby Vision.
function softwareProfileOf(device, video, item) {
  const player = device.softwarePlayer;
  const stream = (Array.isArray(item.MediaStreams) ? item.MediaStreams : []).find((s) => s && s.Type === 'Video') || {};
  if (!player || typeof player !== 'object' || !showsRange(player, VIDEO_RANGES[stream.VideoRangeType])) return null;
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

// The credential rides in the Authorization header on every hop, so a key the server writes into
// the address is taken out rather than left in logs and caches.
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
    const info = parsed(await request('POST', ['Items', item.Id, 'PlaybackInfo'], 'playback info', { UserId: ME }, {
      DeviceProfile: deviceProfileOf(device, item),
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
  if (!source || source.SupportsDirectPlay || typeof source.TranscodingUrl !== 'string') {
    const stream = await streamWithSegments(item);
    return source ? { ...stream, session: sessionOf(playSession, source.Id, 'DirectPlay') } : stream;
  }
  const segments = await segmentsOf(item.Id);
  const stream = {
    url: `${base()}${withoutKey(source.TranscodingUrl)}`,
    mimeType: MIME_HLS,
    headers: mediaHeaders((await session()).token),
    session: sessionOf(playSession, source.Id, 'Transcode'),
  };
  const subtitles = subtitlesOf(item, true);
  if (subtitles.length > 0) stream.subtitles = subtitles;
  return segments.length > 0 ? { ...stream, segments } : stream;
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

// An episode is a `track` that `getStream` redeems with its own streams, so a show's listing
// does not carry every episode's streams on every open.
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
      url: url(['Videos', episode.Id, 'stream'], { static: 'true' }),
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

// Jellyfin's range types, a Dolby Vision file with another layer counted as Dolby Vision.
const VIDEO_RANGES = {
  SDR: 'sdr', HDR10: 'hdr10', HDR10Plus: 'hdr10plus', HLG: 'hlg',
  DOVI: 'dolbyVision', DOVIWithHDR10: 'dolbyVision', DOVIWithHLG: 'dolbyVision', DOVIWithSDR: 'dolbyVision',
  // Jellyfin 10.11's.
  DOVIWithEL: 'dolbyVision', DOVIWithHDR10Plus: 'dolbyVision', DOVIWithELHDR10Plus: 'dolbyVision', DOVIInvalid: 'dolbyVision',
};

// What the copy is: a film's own streams say its size and range, an episode's listing its size alone.
function videoOf(item) {
  const stream = (Array.isArray(item.MediaStreams) ? item.MediaStreams : []).find((s) => s && s.Type === 'Video') || {};
  const width = positive(stream.Width ?? item.Width);
  const height = positive(stream.Height ?? item.Height);
  const range = VIDEO_RANGES[stream.VideoRangeType];
  const codec = VIDEO_CODECS[String(stream.Codec || '').toLowerCase()];
  const video = { ...(width ? { width } : {}), ...(height ? { height } : {}), ...(range ? { range } : {}), ...(codec ? { codec } : {}) };
  return Object.keys(video).length > 0 ? { video } : {};
}

// A film's own streams' sound; an episode's listing says none.
function audioOf(item) {
  return Array.isArray(item.MediaStreams) ? soundOf(item.MediaStreams) : {};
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

// Jellyfin dates a series by when it was first added however many episodes arrive after (only its own Latest
// row reads the episodes), so the series of the library's newest episodes are found here, newest first.
// A lead that fails leaves the listing as the server sorts it rather than failing it.
async function seriesWithNewEpisodes(categoryId, narrowed) {
  try {
    const episodes = items(await get(['Users', ME, 'Items'], categoryId, {
      ParentId: categoryId,
      Recursive: 'true',
      IncludeItemTypes: 'Episode',
      IsMissing: 'false',
      EnableImages: 'false',
      EnableUserData: 'false',
      SortBy: 'DateCreated',
      SortOrder: 'Descending',
      Limit: String(NEWEST_EPISODE_COUNT),
    }));
    const seriesIds = [...new Set(episodes.map((episode) => episode.SeriesId).filter(Boolean))].slice(0, LEADING_SERIES_COUNT);
    if (seriesIds.length === 0) return [];
    const found = items(await get(['Users', ME, 'Items'], categoryId, { ...narrowed, Ids: seriesIds.join(',') }));
    return seriesIds.map((id) => found.find((item) => item.Id === id)).filter(Boolean);
  } catch (error) {
    yonto.log('warn', `the newest episodes could not be read, so the library is listed as the server sorts it: ${error.code || error}`);
    return [];
  }
}

// Each episode's size, plot and air date are asked for, for its row; nothing here reads a genre per episode.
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

const PLAYING_PATHS = {
  start: ['Sessions', 'Playing'],
  progress: ['Sessions', 'Playing', 'Progress'],
  stop: ['Sessions', 'Playing', 'Stopped'],
};

// An episode on its own has no title worth a card, so it stands for its series, resuming at it.
function episodeResume(episode) {
  const poster = imageUrl(episode.SeriesId, episode.SeriesPrimaryImageTag, 'Primary', POSTER_MAX_WIDTH);
  return {
    id: episode.SeriesId,
    title: episode.SeriesName,
    type: 'SERIES',
    posterUrl: poster,
    backdropUrl: backdropUrl(episode),
    optionId: episode.Id,
    ...playStateOf(episode),
  };
}

// What was curated on the server: a category after the libraries, in Browse and not on Home, whose one
// filter names the list it shows. It offers no Sort, since a list keeps the server's order.
const CURATED = new Map([
  ['collections', { name: 'Collections', meaning: 'collections', type: 'BoxSet', filter: { id: 'collection', name: 'Collection', meaning: 'collection' } }],
  ['playlists', { name: 'Playlists', meaning: 'playlists', type: 'Playlist', filter: { id: 'playlist', name: 'Playlist', meaning: 'playlist' } }],
]);
// Not `ChildCount`, which a server counts for each list: Emby took 10 s over 87 box sets.
const CURATED_FIELDS = 'DateCreated,DateLastMediaAdded';
const VIDEO_MEDIA = 'Video';
const FILM_TYPES = ['Movie', 'Video'];
const PART_OF_SERIES = ['Episode', 'Season'];
// How many series one ask names by `Ids`, short enough for any server's request line.
const SERIES_PER_ASK = 40;

// A playlist of music is not offered, nor one with nothing in it, which Jellyfin counts for a playlist unasked.
function isOffered(list) {
  return list.Type !== 'Playlist' || (list.MediaType === VIDEO_MEDIA && list.ChildCount !== 0);
}

// Neither server dates a change to a box set, so a list is as new as it was made, or as its newest title is.
function changedAtOf(list) {
  return [list.DateLastMediaAdded, list.DateCreated].filter((date) => typeof date === 'string').sort().pop() || '';
}

async function curatedLists(categoryIds) {
  const types = categoryIds.map((id) => CURATED.get(id).type);
  const found = items(await get(['Users', ME, 'Items'], 'lists', {
    Recursive: 'true',
    IncludeItemTypes: types.join(','),
    Fields: CURATED_FIELDS,
    SortBy: 'SortName',
  }));
  return found.filter(isOffered).map((list) => ({ id: list.Id, name: list.Name, type: list.Type, changedAt: changedAtOf(list) }));
}

// Only the categories the server has lists for, and lists that cannot be read leave the libraries as they are.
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

// The list changed last: what the category opens on, and what a listing with nothing picked is.
function openingIdOf(lists) {
  return lists.reduce((latest, next) => (latest && latest.changedAt >= next.changedAt ? latest : next), undefined)?.id;
}

/** How far the last list read was walked, so its next page goes on from there. */
let lastWalk = null;

// A list's page, each title once in the server's order. The host takes a page with nothing new as the
// end, and a page of episodes of a show already listed is nothing new, so a page reads on past them.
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

// An episode or a season is its series, as the library lists it: as a title of its own it would escape what
// a grown-up rated the series. A series the account cannot see is dropped, and so is anything not a video.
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

function titleIdOf(item) {
  if (PART_OF_SERIES.includes(item.Type)) return item.SeriesId;
  return FILM_TYPES.includes(item.Type) || item.Type === SERIES_TYPE ? item.Id : undefined;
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
// What the server lists at its top, and in a view its user grouped libraries into: also what it may answer for a folder that is gone.
const TOP_TYPES = ['CollectionFolder', 'UserView'];

async function libraries() {
  return items(await get(['Users', ME, 'Views'], 'views'))
    .filter((item) => LIBRARY_COLLECTION_TYPES.indexOf(item.CollectionType) !== -1);
}

const asFolder = (library) => ({ id: library.Id, name: library.Name });

/**
 * The libraries behind *Movies* or *TV Shows*, the one view a user's settings can group theirs into. The view's own children
 * are Latest, Genres and the like, so they are read from the server's top, of the view's kind alone: a mixed library can be
 * in the group too, and is in no other list here.
 */
async function groupedLibraries(viewId) {
  const view = await get(['Users', ME, 'Items', viewId], viewId);
  if (view.Type !== 'UserView' || !LIBRARY_COLLECTION_TYPES.includes(view.CollectionType)) throw yonto.error.notFound(viewId);
  const [top, user] = await Promise.all([get(['Users', ME, 'Items'], 'libraries'), get(['Users', ME], 'user')]);
  const grouped = user.Configuration?.GroupedFolders || [];
  return items(top).filter((item) => item.CollectionType === view.CollectionType && grouped.includes(item.Id));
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

/** The listing, or `notFound` for a folder that is gone, which Jellyfin 12 answers with 400: the folder itself is a 404 then. */
async function folderAnswer(folderId, params) {
  try {
    return await get(['Users', ME, 'Items'], folderId, params);
  } catch (error) {
    if (error?.code === 'UNAVAILABLE') await get(['Users', ME, 'Items', folderId], folderId);
    throw error;
  }
}

async function folderPage(folderId, start) {
  const found = await folderAnswer(folderId, {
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
  if (listed.some((item) => TOP_TYPES.includes(item.Type))) return { folders: (await groupedLibraries(folderId)).map(asFolder) };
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
  /**
   * What the app has to send to fetch the artwork this plugin hands back, since a poster
   * URL cannot carry a key any more and the image loader is not this plugin's code.
   *
   * The app applies these only to hosts this profile is allowed to reach, so the token
   * cannot ride along to anywhere else a URL might point.
   */
  async getImageHeaders() {
    // Awaits a session rather than reading a key, so an ordinary login authenticates its
    // artwork too. A source with no credentials at all signs nothing instead of throwing:
    // the host asks for these when the plugin starts, and a profile half-filled-in should
    // draw grey posters rather than fail to start.
    if (!apiKey() && !username()) return {};
    return authHeaders((await session()).token);
  },

  /**
   * The host saying the headers it was given were refused, so the next ask wins a new one.
   *
   * Without this the host could only ask again, and `session()` answers from the store
   * whenever the server and username still match — which a revoked token does, so asking
   * again returns the very token that was just refused. This is the same move `get()`
   * makes for itself on a 401, made available to the one caller that cannot: artwork is
   * fetched by the image loader, outside every request this plugin makes.
   *
   * An api key cannot be renewed by logging in, so there is nothing to forget: saying so
   * is what stops the host from asking a second time for a credential only its owner can
   * replace.
   */
  async onImageHeadersRefused(refused) {
    // Only the server's owner can replace an api key, so there is nothing here to forget
    // and nothing a second ask could win. Saying so is what stops the host asking again.
    if (apiKey() || !username()) return { renewable: false };

    // What is held *now*, which is not necessarily what was refused: an ordinary call that
    // met a 401 has already logged in and stored a live session. Forgetting that would
    // throw away a token the rest of the app is carrying and win another — and the server
    // replaces a session per device id, so a login invalidates the one in flight. The host
    // only needs to be told it may ask again.
    const { token } = await session();
    if (authHeaders(token).Authorization !== (refused || {}).Authorization) return { renewable: true };

    // Genuinely stale: this is the token that was refused, and nothing else has renewed it.
    await forgetSession(token);
    return { renewable: true };
  },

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

  // Type is static; genres and years are whatever this library's items actually carry, so
  // no option can lead to an empty grid. Years newest first, the order a viewer scans them.
  async getFilters(categoryId) {
    const curated = CURATED.get(categoryId);
    if (curated) {
      const lists = await curatedLists([categoryId]);
      if (lists.length === 0) return [];
      return [{ ...curated.filter, options: lists.map(({ id, name }) => ({ id, name })), init: openingIdOf(lists) }];
    }
    const available = await get(['Items', 'Filters'], categoryId, {
      UserId: ME,
      ParentId: categoryId,
      IncludeItemTypes: ALL_ITEM_TYPES,
    });
    return [
      { id: TYPE_FILTER, name: 'Type', meaning: 'type', options: TYPE_OPTIONS },
      {
        id: GENRE_FILTER,
        name: 'Genre',
        meaning: 'genre',
        options: (available.Genres || []).slice().sort()
          .map((genre) => ({ id: genre, name: genre })),
      },
      {
        id: YEAR_FILTER,
        name: 'Year',
        meaning: 'year',
        options: (available.Years || []).slice().sort((a, b) => b - a)
          .map((year) => ({ id: String(year), name: String(year) })),
      },
      { id: SORT_FILTER, name: 'Sort', meaning: 'sort', options: SORT_OPTIONS, init: ADDED_SORT },
    ];
  },

  // Jellyfin pages by offset, so the manifest says nothing about pagination and the
  // cursor an options object may carry is never read.
  async getMediaList(categoryId, options) {
    const { page = 1, filters = {} } = options || {};
    const curated = CURATED.get(categoryId);
    if (curated) {
      const picked = filters[curated.filter.id] || openingIdOf(await curatedLists([categoryId]));
      return picked ? curatedPage(picked, page) : [];
    }
    const sortId = filters[SORT_FILTER] || ADDED_SORT;
    const narrowed = {
      IncludeItemTypes: filters[TYPE_FILTER] || ALL_ITEM_TYPES,
      Fields: LIST_ITEM_FIELDS,
      EnableUserData: 'true',
      Genres: filters[GENRE_FILTER] || undefined,
      Years: filters[YEAR_FILTER] || undefined,
    };
    const [listed, leading] = await Promise.all([
      get(['Users', ME, 'Items'], categoryId, {
        ParentId: categoryId,
        Recursive: 'true',
        ...narrowed,
        SortBy: SORTS[sortId].by,
        SortOrder: SORTS[sortId].order,
        StartIndex: String(Math.max(page - 1, 0) * PAGE_SIZE),
        Limit: String(PAGE_SIZE),
      }).then(items),
      sortId === ADDED_SORT && page <= 1 && narrowed.IncludeItemTypes.split(',').includes(SERIES_TYPE)
        ? seriesWithNewEpisodes(categoryId, narrowed)
        : [],
    ]);
    const led = new Set(leading.map((item) => item.Id));
    return [...leading, ...listed.filter((item) => !led.has(item.Id))].map(toSummary);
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

  // A `track` is its item id. The stream carries the credential this call was answered with.
  // With what the device plays, the server decides; without it (a download, an older app) the
  // file is sent as stored.
  async getStream(track, asked) {
    const item = await get(['Users', ME, 'Items', track], track, { Fields: STREAM_FIELDS });
    const device = asked && asked.device;
    return device && typeof device === 'object' ? decidedStream(item, device) : streamWithSegments(item);
  },

  // Written to the server as Jellyfin's own clients do, `Sessions/Playing` and its two
  // siblings. The server's own play session and method come back in `session` where it decided
  // the stream, and the stop that carries them ends its conversion; otherwise a `PlaySessionId`
  // derived from the item keeps the three of one play together without state here. `finished`
  // is ignored on purpose: the server decides "played" from the position on stop.
  async reportPlayback({ mediaId, optionId, event, paused, position, session }) {
    const itemId = optionId || mediaId;
    const path = PLAYING_PATHS[event];
    if (!path) throw yonto.error.unavailable(UNKNOWN_EVENT_MESSAGE);
    const decided = playSessionOf(session);
    await request('POST', path, 'playback report', {}, {
      ItemId: itemId,
      MediaSourceId: decided.mediaSourceId || itemId,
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
  async getContinueWatching() {
    const resumable = items(await get(['Users', ME, 'Items', 'Resume'], 'continue watching', {
      Limit: String(CONTINUE_WATCHING_COUNT),
      MediaTypes: 'Video',
      EnableUserData: 'true',
    }));
    return {
      items: resumable.map((item) => (item.Type === 'Episode' ? episodeResume(item) : toSummary(item))),
    };
  },

  // The root is the libraries Browse lists, so a home video library stays out of both.
  async getFolder({ folderId, cursor }) {
    if (folderId === undefined) return { folders: (await libraries()).map(asFolder) };
    return folderPage(folderId, Number(cursor) || 0);
  },

  async search(query) {
    return items(await get(['Users', ME, 'Items'], 'search', {
      searchTerm: query,
      Recursive: 'true',
      IncludeItemTypes: ALL_ITEM_TYPES,
      Fields: LIST_ITEM_FIELDS,
      EnableUserData: 'true',
      Limit: String(PAGE_SIZE),
    })).map(toSummary);
  },
};
