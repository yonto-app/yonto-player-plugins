/* yonto-plugin
{
  "kind": "content-source",
  "id": "peertube",
  "name": "PeerTube",
  "version": "1.1.0",
  "contractVersion": 21,
  "description": "Your own PeerTube instance on the TV: what is new, what is trending and each of its channels, with captions. Sign in to watch your private videos too. Not affiliated with PeerTube or Framasoft.",
  "probeQuery": "tomatoes",
  "provides": "source-type",
  "allowedHosts": [],
  "configSchema": [
    {
      "id": "instanceUrl",
      "label": "Instance address",
      "type": "url",
      "required": true,
      "placeholder": "https://videos.example.com"
    },
    {
      "id": "username",
      "label": "Username (only for private videos)",
      "type": "text"
    },
    {
      "id": "password",
      "label": "Password",
      "type": "secret"
    },
    {
      "id": "federated",
      "label": "Include videos from instances it follows",
      "type": "bool",
      "default": "false"
    }
  ],
  "capabilities": [],
  "translations": {
    "Instance address": {
      "zh": "实例地址",
      "zh-Hant": "實例位址",
      "es": "Dirección de la instancia",
      "pt": "Endereço da instância",
      "fr": "Adresse de l’instance",
      "de": "Instanzadresse",
      "ja": "インスタンスのアドレス",
      "ko": "인스턴스 주소",
      "ru": "Адрес инстанса"
    },
    "Username (only for private videos)": {
      "zh": "用户名（仅用于非公开视频）",
      "zh-Hant": "使用者名稱（僅用於非公開影片）",
      "es": "Usuario (solo para vídeos privados)",
      "pt": "Usuário (só para vídeos privados)",
      "fr": "Identifiant (seulement pour les vidéos privées)",
      "de": "Benutzername (nur für private Videos)",
      "ja": "ユーザー名（非公開の動画のみ）",
      "ko": "사용자 이름(비공개 동영상에만 필요)",
      "ru": "Имя пользователя (только для приватных видео)"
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
    "Include videos from instances it follows": {
      "zh": "包含其关注的实例中的视频",
      "zh-Hant": "包含其追蹤的實例中的影片",
      "es": "Incluir vídeos de las instancias que sigue",
      "pt": "Incluir vídeos das instâncias que ela segue",
      "fr": "Inclure les vidéos des instances qu’elle suit",
      "de": "Videos von Instanzen einbeziehen, denen sie folgt",
      "ja": "フォローしているインスタンスの動画も含める",
      "ko": "이 인스턴스가 팔로우하는 인스턴스의 동영상 포함",
      "ru": "Включать видео с инстансов, на которые он подписан"
    },
    "The instance answered with an error.": {
      "zh": "实例返回了错误。",
      "zh-Hant": "實例回應了錯誤。",
      "es": "La instancia respondió con un error.",
      "pt": "A instância respondeu com um erro.",
      "fr": "L’instance a répondu par une erreur.",
      "de": "Die Instanz hat mit einem Fehler geantwortet.",
      "ja": "インスタンスがエラーを返しました。",
      "ko": "인스턴스가 오류로 응답했어요.",
      "ru": "Инстанс ответил ошибкой."
    },
    "The instance did not answer.": {
      "zh": "实例没有响应。",
      "zh-Hant": "實例沒有回應。",
      "es": "La instancia no respondió.",
      "pt": "A instância não respondeu.",
      "fr": "L’instance n’a pas répondu.",
      "de": "Die Instanz hat nicht geantwortet.",
      "ja": "インスタンスから応答がありませんでした。",
      "ko": "인스턴스가 응답하지 않았어요.",
      "ru": "Инстанс не ответил."
    },
    "The address answered with a page that is not PeerTube: check the instance address.": {
      "zh": "此地址返回的页面不是 PeerTube：请检查实例地址。",
      "zh-Hant": "此位址回應的頁面不是 PeerTube：請檢查實例位址。",
      "es": "La dirección respondió con una página que no es de PeerTube: revisa la dirección de la instancia.",
      "pt": "O endereço respondeu com uma página que não é do PeerTube: confira o endereço da instância.",
      "fr": "L’adresse a répondu par une page qui n’est pas PeerTube : vérifiez l’adresse de l’instance.",
      "de": "Die Adresse hat mit einer Seite geantwortet, die nicht PeerTube ist: Prüfen Sie die Instanzadresse.",
      "ja": "このアドレスから返されたページは PeerTube ではありません。インスタンスのアドレスを確認してください。",
      "ko": "이 주소가 PeerTube가 아닌 페이지로 응답했어요. 인스턴스 주소를 확인하세요.",
      "ru": "По этому адресу ответила страница, которая не относится к PeerTube: проверьте адрес инстанса."
    },
    "This video is still being processed on the instance. Try again later.": {
      "zh": "此视频仍在实例上处理中，请稍后重试。",
      "zh-Hant": "此影片仍在實例上處理中，請稍後再試。",
      "es": "Este vídeo aún se está procesando en la instancia. Vuelve a intentarlo más tarde.",
      "pt": "Este vídeo ainda está sendo processado na instância. Tente de novo mais tarde.",
      "fr": "Cette vidéo est encore en cours de traitement sur l’instance. Réessayez plus tard.",
      "de": "Dieses Video wird auf der Instanz noch verarbeitet. Versuchen Sie es später erneut.",
      "ja": "この動画はまだインスタンスで処理中です。しばらくしてからもう一度お試しください。",
      "ko": "이 동영상은 아직 인스턴스에서 처리 중이에요. 나중에 다시 시도하세요.",
      "ru": "Это видео ещё обрабатывается на инстансе. Повторите попытку позже."
    },
    "This video is not public. Add your username and password to this source to watch it.": {
      "zh": "此视频未公开。请在此片源中填写您的用户名和密码后观看。",
      "zh-Hant": "此影片未公開。請在此來源中填寫您的使用者名稱和密碼後觀看。",
      "es": "Este vídeo no es público. Añade tu usuario y tu contraseña a esta fuente para verlo.",
      "pt": "Este vídeo não é público. Adicione seu usuário e sua senha a esta fonte para assistir.",
      "fr": "Cette vidéo n’est pas publique. Ajoutez votre identifiant et votre mot de passe à cette source pour la regarder.",
      "de": "Dieses Video ist nicht öffentlich. Fügen Sie dieser Quelle Ihren Benutzernamen und Ihr Passwort hinzu, um es anzusehen.",
      "ja": "この動画は公開されていません。視聴するには、このソースにユーザー名とパスワードを追加してください。",
      "ko": "이 동영상은 공개 동영상이 아니에요. 보려면 이 소스에 사용자 이름과 비밀번호를 추가하세요.",
      "ru": "Это видео не публичное. Чтобы посмотреть его, добавьте в этот источник своё имя пользователя и пароль."
    },
    "This video has a password of its own, which Yonto Player cannot ask for yet.": {
      "zh": "此视频设有单独的密码，杨桃播放器暂时无法请您输入该密码。",
      "zh-Hant": "此影片設有專屬密碼，楊桃播放器目前還無法請您輸入此密碼。",
      "es": "Este vídeo tiene su propia contraseña, que Yonto Player aún no puede pedir.",
      "pt": "Este vídeo tem uma senha própria, que o Yonto Player ainda não consegue pedir.",
      "fr": "Cette vidéo a son propre mot de passe, que Yonto Player ne peut pas encore demander.",
      "de": "Dieses Video hat ein eigenes Passwort, nach dem Yonto Player noch nicht fragen kann.",
      "ja": "この動画には独自のパスワードが設定されていますが、Yonto Player はまだそれを尋ねることができません。",
      "ko": "이 동영상에는 자체 비밀번호가 있는데, Yonto Player는 아직 이를 물어볼 수 없어요.",
      "ru": "У этого видео собственный пароль, а Yonto Player пока не умеет его запрашивать."
    },
    "Fill in both the username and the password, or neither to watch public videos only.": {
      "zh": "请同时填写用户名和密码；如果只观看公开视频，请都不填写。",
      "zh-Hant": "請同時填寫使用者名稱和密碼；若只觀看公開影片，請都不要填寫。",
      "es": "Rellena el usuario y la contraseña, o ninguno de los dos para ver solo vídeos públicos.",
      "pt": "Preencha o usuário e a senha, ou nenhum dos dois para assistir só a vídeos públicos.",
      "fr": "Renseignez l’identifiant et le mot de passe, ou aucun des deux pour ne regarder que les vidéos publiques.",
      "de": "Geben Sie Benutzername und Passwort beide ein, oder keines von beiden, um nur öffentliche Videos anzusehen.",
      "ja": "ユーザー名とパスワードを両方入力してください。公開動画だけを見る場合は、どちらも空欄にしてください。",
      "ko": "사용자 이름과 비밀번호를 모두 입력하세요. 공개 동영상만 보려면 둘 다 비워 두세요.",
      "ru": "Укажите и имя пользователя, и пароль или не указывайте ничего, чтобы смотреть только публичные видео."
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
    "This account signs in with two-factor authentication, which Yonto Player cannot do yet.": {
      "zh": "此账户使用两步验证登录，杨桃播放器暂时不支持。",
      "zh-Hant": "此帳號使用雙重驗證登入，楊桃播放器目前尚不支援。",
      "es": "Esta cuenta inicia sesión con verificación en dos pasos, que Yonto Player aún no admite.",
      "pt": "Esta conta entra com autenticação de dois fatores, que o Yonto Player ainda não suporta.",
      "fr": "Ce compte se connecte avec une authentification à deux facteurs, que Yonto Player ne prend pas encore en charge.",
      "de": "Dieses Konto meldet sich mit Zwei-Faktor-Authentifizierung an, die Yonto Player noch nicht beherrscht.",
      "ja": "このアカウントは 2 段階認証でサインインしますが、Yonto Player はまだ対応していません。",
      "ko": "이 계정은 2단계 인증으로 로그인하는데, Yonto Player는 아직 이를 지원하지 않아요.",
      "ru": "Эта учётная запись входит с двухфакторной аутентификацией, которую Yonto Player пока не поддерживает."
    },
    "This account is blocked on the instance.": {
      "zh": "此账户已在实例上被封禁。",
      "zh-Hant": "此帳號已在實例上遭到封鎖。",
      "es": "Esta cuenta está bloqueada en la instancia.",
      "pt": "Esta conta está bloqueada na instância.",
      "fr": "Ce compte est bloqué sur l’instance.",
      "de": "Dieses Konto ist auf der Instanz gesperrt.",
      "ja": "このアカウントはインスタンスでブロックされています。",
      "ko": "이 계정은 인스턴스에서 차단됐어요.",
      "ru": "Эта учётная запись заблокирована на инстансе."
    },
    "The instance is refusing sign-ins for a while. Try again in a few minutes.": {
      "zh": "实例暂时拒绝登录，请几分钟后重试。",
      "zh-Hant": "實例暫時拒絕登入，請幾分鐘後再試。",
      "es": "La instancia está rechazando los inicios de sesión durante un rato. Vuelve a intentarlo en unos minutos.",
      "pt": "A instância está recusando logins por um tempo. Tente de novo em alguns minutos.",
      "fr": "L’instance refuse les connexions pour un moment. Réessayez dans quelques minutes.",
      "de": "Die Instanz lehnt Anmeldungen vorübergehend ab. Versuchen Sie es in ein paar Minuten erneut.",
      "ja": "インスタンスが一時的にサインインを拒否しています。数分してからもう一度お試しください。",
      "ko": "인스턴스가 한동안 로그인을 거부하고 있어요. 몇 분 뒤에 다시 시도하세요.",
      "ru": "Инстанс временно не принимает входы. Повторите попытку через несколько минут."
    },
    "Signing in failed: the instance answered with an error.": {
      "zh": "登录失败：实例返回了错误。",
      "zh-Hant": "登入失敗：實例回應了錯誤。",
      "es": "No se pudo iniciar sesión: la instancia respondió con un error.",
      "pt": "O login falhou: a instância respondeu com um erro.",
      "fr": "La connexion a échoué : l’instance a répondu par une erreur.",
      "de": "Anmeldung fehlgeschlagen: Die Instanz hat mit einem Fehler geantwortet.",
      "ja": "サインインできませんでした。インスタンスがエラーを返しました。",
      "ko": "로그인하지 못했어요. 인스턴스가 오류로 응답했어요.",
      "ru": "Не удалось войти: инстанс ответил ошибкой."
    },
    "Check this account's permissions on the instance.": {
      "zh": "请在实例上检查此账户的权限。",
      "zh-Hant": "請在實例上檢查此帳號的權限。",
      "es": "Revisa los permisos de esta cuenta en la instancia.",
      "pt": "Confira as permissões desta conta na instância.",
      "fr": "Vérifiez les autorisations de ce compte sur l’instance.",
      "de": "Prüfen Sie die Berechtigungen dieses Kontos auf der Instanz.",
      "ja": "インスタンスでこのアカウントの権限を確認してください。",
      "ko": "인스턴스에서 이 계정의 권한을 확인하세요.",
      "ru": "Проверьте права этой учётной записи на инстансе."
    }
  }
}
*/
// One PeerTube instance (https://joinpeertube.org), through its REST API. plugins/peertube/AGENTS.md
// has what a real PeerTube 8.3 confirmed.

// PeerTube refuses a `count` above 100.
const PAGE_SIZE = 50;
const SEARCH_COUNT = 50;
const RECOMMENDATION_COUNT = 10;
const CHANNEL_COUNT = 100;

const RECENT = 'recent';
const TRENDING = 'trending';
const MINE = 'mine';
const CHANNEL_PREFIX = 'channel:';
const SORTS = { [RECENT]: '-publishedAt', [TRENDING]: '-trending' };

const HLS_PLAYLIST_TYPE = 1;
const MIME_HLS = 'application/x-mpegURL';
// A hint for a progressive stream, not a claim about the container: the player sniffs the bytes.
const MIME_MP4 = 'video/mp4';
const MIME_VTT = 'text/vtt';
const MAX_SUBTITLES = 32;
const POSTER_MIN_WIDTH = 480;
const SQUARE = '1:1';

const SERVER_ERROR_MESSAGE = 'The instance answered with an error.';
const SERVER_SILENT_MESSAGE = 'The instance did not answer.';
const SERVER_UNREADABLE_MESSAGE = 'The address answered with a page that is not PeerTube: check the instance address.';
const NOT_READY_MESSAGE = 'This video is still being processed on the instance. Try again later.';
const NOT_PUBLIC_MESSAGE = 'This video is not public. Add your username and password to this source to watch it.';
const VIDEO_PASSWORD_MESSAGE = 'This video has a password of its own, which Yonto Player cannot ask for yet.';
const HALF_CREDENTIALS_MESSAGE = 'Fill in both the username and the password, or neither to watch public videos only.';
const LOGIN_REFUSED_MESSAGE = 'Check the username and password by editing the source in Settings.';
const TWO_FACTOR_MESSAGE = 'This account signs in with two-factor authentication, which Yonto Player cannot do yet.';
const BLOCKED_MESSAGE = 'This account is blocked on the instance.';
const TOO_MANY_MESSAGE = 'The instance is refusing sign-ins for a while. Try again in a few minutes.';
const SIGN_IN_FAILED_MESSAGE = 'Signing in failed: the instance answered with an error.';
const ACCOUNT_REFUSED_MESSAGE = "Check this account's permissions on the instance.";

const CLIENT_KEY = 'client';
const SESSION_KEY = 'session';
// The last password the instance refused for each of the latest instances and usernames, so a
// wrong one is sent once rather than on every call.
const REFUSED_KEY = 'refused';
const REFUSALS_KEPT = 10;
// A token this close to its expiry is renewed before it is used.
const EXPIRY_MARGIN_MS = 60000;

function instance() {
  return (yonto.config.instanceUrl || '').replace(/\/+$/, '');
}

function username() {
  return yonto.config.username || '';
}

function password() {
  return yonto.config.password || '';
}

function signsIn() {
  if (!username() && !password()) return false;
  if (!username() || !password()) throw yonto.error.misconfigured(HALF_CREDENTIALS_MESSAGE);
  return true;
}

function federated() {
  return yonto.config.federated === 'true';
}

function url(path, params = {}) {
  const query = Object.keys(params)
    .filter((key) => params[key] !== undefined)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&');
  return `${instance()}/api/v1/${path}${query ? `?${query}` : ''}`;
}

function segment(value) {
  return encodeURIComponent(value);
}

/** `yonto.fetch`, with an instance that gave no answer said as `unreachable`. */
async function send(address, init) {
  try {
    return await yonto.fetch(address, init);
  } catch (error) {
    // The code, never the message, which can name the URL.
    yonto.log('warn', `the request failed: ${error?.code ?? 'no code'}`);
    if (error?.code === 'REQUEST_FAILED') throw yonto.error.unreachable(SERVER_SILENT_MESSAGE);
    throw error;
  }
}

/** A 2xx that is not a JSON object is something in front of the instance, like a proxy's login page. */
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

/** PeerTube's errors are RFC 9457 problems carrying a `code`; anything else has none. */
function problemCode(response) {
  try {
    const problem = JSON.parse(response.body);
    return typeof problem?.code === 'string' ? problem.code : '';
  } catch {
    return '';
  }
}

// --- Signing in: OAuth 2's password grant, with the instance's own client (docs.joinpeertube.org/api/rest-getting-started).

async function client() {
  const stored = await yonto.store.get(CLIENT_KEY);
  if (stored && stored.instance === instance()) return stored;
  const response = await send(url('oauth-clients/local'), { headers: { Accept: 'application/json' } });
  if (response.status < 200 || response.status >= 300) {
    yonto.log('warn', `the OAuth client got HTTP ${response.status}`);
    throw yonto.error.unavailable(SIGN_IN_FAILED_MESSAGE);
  }
  const payload = parsed(response, 'the OAuth client');
  if (typeof payload.client_id !== 'string' || typeof payload.client_secret !== 'string') {
    throw yonto.error.unavailable(SERVER_UNREADABLE_MESSAGE);
  }
  const won = { instance: instance(), id: payload.client_id, secret: payload.client_secret };
  await yonto.store.set(CLIENT_KEY, won);
  return won;
}

function form(fields) {
  return Object.keys(fields).map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(fields[key])}`).join('&');
}

/** The token endpoint's answer: the session it grants, or null when the grant itself was refused. */
async function grant(fields) {
  const { id, secret } = await client();
  const response = await send(url('users/token'), {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form({ client_id: id, client_secret: secret, ...fields }),
  });
  const code = problemCode(response);
  if (response.status === 400 && code === 'invalid_client') {
    // The instance's client changed (a reinstall); the next attempt fetches it again.
    await yonto.store.remove(CLIENT_KEY);
    throw yonto.error.unavailable(SIGN_IN_FAILED_MESSAGE);
  }
  if (response.status === 400 && code === 'invalid_grant') return null;
  // Neither is remembered as a refused password: either can be lifted on the instance without the password changing.
  if (code === 'account_blocked') throw yonto.error.unauthenticated(BLOCKED_MESSAGE);
  if (code === 'missing_two_factor') throw yonto.error.unauthenticated(TWO_FACTOR_MESSAGE);
  if (response.status === 429) throw yonto.error.unavailable(TOO_MANY_MESSAGE);
  if (response.status < 200 || response.status >= 300) {
    yonto.log('warn', `signing in got HTTP ${response.status}`);
    throw yonto.error.unavailable(SIGN_IN_FAILED_MESSAGE);
  }
  const payload = parsed(response, 'signing in');
  if (typeof payload.access_token !== 'string' || payload.access_token === '') {
    throw yonto.error.unavailable(SIGN_IN_FAILED_MESSAGE);
  }
  return {
    instance: instance(),
    username: username(),
    access: payload.access_token,
    refresh: typeof payload.refresh_token === 'string' ? payload.refresh_token : '',
    expiresAt: yonto.now() + (Number(payload.expires_in) || 0) * 1000,
  };
}

async function fingerprint() {
  return { instance: instance(), username: username(), password: await yonto.crypto.sha256(password()) };
}

function sameAccount(a, b) {
  return a.instance === b.instance && a.username === b.username;
}

async function refusals() {
  const stored = await yonto.store.get(REFUSED_KEY);
  return Array.isArray(stored) ? stored : [];
}

async function signIn(stale) {
  if (stale && stale.refresh) {
    const renewed = await grant({ grant_type: 'refresh_token', refresh_token: stale.refresh });
    if (renewed) return renewed;
  }
  const credential = await fingerprint();
  if ((await refusals()).some((r) => sameAccount(r, credential) && r.password === credential.password)) {
    yonto.log('warn', 'the same password was refused before; not spending another attempt');
    throw yonto.error.unauthenticated(LOGIN_REFUSED_MESSAGE);
  }
  const won = await grant({ grant_type: 'password', username: username(), password: password() });
  const others = (await refusals()).filter((r) => !sameAccount(r, credential));
  if (!won) {
    await yonto.store.set(REFUSED_KEY, [...others, credential].slice(-REFUSALS_KEPT));
    throw yonto.error.unauthenticated(LOGIN_REFUSED_MESSAGE);
  }
  await yonto.store.set(REFUSED_KEY, others);
  return won;
}

/** The access token to send, or null for an anonymous source. A source runs one call at a time, and a call asks
 *  for this one request at a time, so two sign-ins never race. */
async function accessToken() {
  if (!signsIn()) return null;
  const stored = await yonto.store.get(SESSION_KEY);
  const current = stored && stored.instance === instance() && stored.username === username() ? stored : null;
  if (current && current.expiresAt - EXPIRY_MARGIN_MS > yonto.now()) return current.access;
  const won = await signIn(current);
  await yonto.store.set(SESSION_KEY, won);
  return won.access;
}

async function get(path, what, params, retried) {
  const token = await accessToken();
  const response = await send(url(path, params), {
    headers: { Accept: 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
  });
  if (response.status === 401 || response.status === 403) {
    yonto.log('warn', `${what} got HTTP ${response.status}`);
    if (problemCode(response) === 'video_requires_password') throw yonto.error.unavailable(VIDEO_PASSWORD_MESSAGE);
    if (response.status === 401 && token && !retried) {
      // A token can be revoked on the instance, so the first refusal renews it once; a second is the account.
      await yonto.store.remove(SESSION_KEY);
      return get(path, what, params, true);
    }
    throw yonto.error.unauthenticated(token ? ACCOUNT_REFUSED_MESSAGE : NOT_PUBLIC_MESSAGE);
  }
  if (response.status === 404) throw yonto.error.notFound(what);
  if (response.status < 200 || response.status >= 300) {
    yonto.log('warn', `${what} got HTTP ${response.status}`);
    throw yonto.error.unavailable(SERVER_ERROR_MESSAGE);
  }
  return parsed(response, what);
}

// --- Mapping PeerTube's videos to the contract.

function videosOf(payload) {
  return Array.isArray(payload.data) ? payload.data.filter((video) => video && video.uuid && video.name) : [];
}

function absolute(path) {
  if (typeof path !== 'string' || path === '') return undefined;
  return /^https?:\/\//i.test(path) ? path : `${instance()}${path.startsWith('/') ? '' : '/'}${path}`;
}

/** The widest landscape thumbnails (PeerTube 8.1 lists several sizes), else the two paths older ones had. */
function artworkOf(video) {
  const landscape = (Array.isArray(video.thumbnails) ? video.thumbnails : [])
    .filter((t) => t && t.fileUrl && t.aspectRatio !== SQUARE)
    .sort((a, b) => (a.width || 0) - (b.width || 0));
  if (landscape.length > 0) {
    const poster = landscape.find((t) => (t.width || 0) >= POSTER_MIN_WIDTH) || landscape[landscape.length - 1];
    return { posterUrl: poster.fileUrl, backdropUrl: landscape[landscape.length - 1].fileUrl };
  }
  const preview = absolute(video.previewPath) || absolute(video.thumbnailPath);
  return { posterUrl: preview, backdropUrl: preview };
}

function yearOf(video) {
  const match = /^(\d{4})-/.exec(video.originallyPublishedAt || video.publishedAt || '');
  return match ? match[1] : undefined;
}

function toSummary(video) {
  const summary = { id: video.uuid, title: video.name, type: 'movie', ...artworkOf(video) };
  const year = yearOf(video);
  if (year) summary.year = year;
  for (const key of Object.keys(summary)) if (summary[key] === undefined) delete summary[key];
  return summary;
}

function clock(seconds) {
  const whole = Math.max(0, Math.round(Number(seconds) || 0));
  const h = Math.floor(whole / 3600);
  const m = Math.floor((whole % 3600) / 60);
  const s = String(whole % 60).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
}

/** PeerTube's descriptions are Markdown; a television shows text. */
function plainText(markdown) {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/(\*\*|__)(.+?)\1/g, '$2')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/`([^`]*)`/g, '$1')
    .trim();
}

/** The contract has no field for who made a video or how long it is, so the synopsis opens with both. */
function synopsisOf(video) {
  const byline = [video.channel?.displayName, video.isLive ? 'Live' : video.duration ? clock(video.duration) : '']
    .filter(Boolean)
    .join(' · ');
  const description = plainText(video.description || video.truncatedDescription || '');
  return [byline, description].filter(Boolean).join('\n\n');
}

/** The highest resolution; an audio-only file is resolution 0, so it plays only when it is all there is. */
function bestFile(files) {
  return (Array.isArray(files) ? files : [])
    .filter((file) => file && file.fileUrl)
    .sort((a, b) => (b.resolution?.id || 0) - (a.resolution?.id || 0))[0];
}

/** The HLS master when there is one, which carries every resolution and, since PeerTube 7, the captions; else the best file. */
function playableOf(video) {
  const playlists = Array.isArray(video.streamingPlaylists) ? video.streamingPlaylists : [];
  const hls = playlists.find((playlist) => playlist && playlist.type === HLS_PLAYLIST_TYPE && playlist.playlistUrl);
  if (hls) return { url: hls.playlistUrl, mimeType: MIME_HLS, hls: true };
  const file = bestFile(video.files);
  return file ? { url: file.fileUrl, mimeType: MIME_MP4, hls: false } : null;
}

/** A caption the HLS master already names (it has an `m3u8Url`) is the player's already, so it is not offered twice. */
function subtitlesOf(captions, playable) {
  return captions
    .filter((caption) => caption && caption.language && !(playable.hls && caption.m3u8Url))
    .map((caption) => {
      const address = caption.fileUrl || absolute(caption.captionPath);
      const label = caption.language.label || caption.language.id;
      return address && label
        ? {
          url: address,
          label: caption.automaticallyGenerated ? `${label} (auto-generated)` : label,
          ...(caption.language.id ? { language: caption.language.id } : {}),
          mimeType: MIME_VTT,
        }
        : null;
    })
    .filter(Boolean)
    .slice(0, MAX_SUBTITLES);
}

async function captionsOf(id) {
  try {
    const payload = await get(`videos/${segment(id)}/captions`, 'the captions');
    return Array.isArray(payload.data) ? payload.data : [];
  } catch (error) {
    // A video plays without its captions rather than not at all.
    yonto.log('warn', `the captions could not be read: ${error?.code ?? 'no code'}`);
    return [];
  }
}

/** A private or internal video's files are under `/private/` on the instance itself, which wants the session there. */
async function streamOf(video) {
  const playable = playableOf(video);
  if (!playable) return null;
  const stream = { url: playable.url, mimeType: playable.mimeType };
  if (video.isLive === true) stream.live = true;
  const token = video.isLocal && playable.url.includes('/private/') ? await accessToken() : null;
  if (token) stream.headers = { Authorization: `Bearer ${token}` };
  const subtitles = subtitlesOf(await captionsOf(video.uuid), playable);
  if (subtitles.length > 0) stream.subtitles = subtitles;
  return stream;
}

function localOnly() {
  return federated() ? undefined : 'true';
}

function page(number) {
  return { start: (Math.max(1, Number(number) || 1) - 1) * PAGE_SIZE, count: PAGE_SIZE };
}

async function channels() {
  const payload = await get('video-channels', 'the channels', { start: 0, count: CHANNEL_COUNT, sort: 'name' });
  return (Array.isArray(payload.data) ? payload.data : []).filter((channel) => channel && channel.isLocal && channel.name);
}

function avatarOf(channel) {
  const avatars = (Array.isArray(channel.avatars) ? channel.avatars : []).filter((a) => a && (a.fileUrl || a.path));
  const widest = avatars.sort((a, b) => (b.width || 0) - (a.width || 0))[0];
  return widest ? widest.fileUrl || absolute(widest.path) : undefined;
}

export default {
  async getCategories() {
    const categories = [
      { id: RECENT, name: 'Recently added' },
      { id: TRENDING, name: 'Trending' },
    ];
    if (signsIn()) categories.push({ id: MINE, name: 'My videos' });
    for (const channel of await channels()) {
      const category = { id: `${CHANNEL_PREFIX}${channel.name}`, name: channel.displayName || channel.name };
      const thumbnailUrl = avatarOf(channel);
      if (thumbnailUrl) category.thumbnailUrl = thumbnailUrl;
      categories.push(category);
    }
    return categories;
  },

  async getMediaList(categoryId, options) {
    const paging = page(options?.page);
    if (categoryId === MINE) {
      return videosOf(await get('users/me/videos', 'your videos', { ...paging, sort: '-publishedAt' })).map(toSummary);
    }
    if (categoryId.startsWith(CHANNEL_PREFIX)) {
      const name = categoryId.slice(CHANNEL_PREFIX.length);
      return videosOf(await get(`video-channels/${segment(name)}/videos`, 'the channel', { ...paging, sort: '-publishedAt' }))
        .map(toSummary);
    }
    const sort = SORTS[categoryId];
    if (!sort) throw yonto.error.notFound('the category');
    return videosOf(await get('videos', 'the videos', { ...paging, sort, isLocal: localOnly() })).map(toSummary);
  },

  async getMediaDetail(id) {
    const video = await get(`videos/${segment(id)}`, 'the video');
    const stream = await streamOf(video);
    if (!stream) throw yonto.error.unavailable(NOT_READY_MESSAGE);
    const detail = { ...toSummary(video), synopsis: synopsisOf(video), playbackOptions: [{ label: 'Play', stream }] };
    if (video.category && video.category.id !== null && video.category.label) detail.genres = [video.category.label];
    return detail;
  },

  async search(query) {
    const payload = await get('search/videos', 'the search', {
      search: query, searchTarget: 'local', start: 0, count: SEARCH_COUNT, isLocal: localOnly(),
    });
    return videosOf(payload).map(toSummary);
  },

  async getRecommendations() {
    const payload = await get('videos', 'the trending videos', {
      start: 0, count: RECOMMENDATION_COUNT, sort: '-trending', isLocal: localOnly(),
    });
    return videosOf(payload).map(toSummary);
  },
};
