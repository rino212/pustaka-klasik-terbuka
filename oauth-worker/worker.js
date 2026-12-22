// OAuth Worker untuk Decap CMS (backend GitHub) — Pustaka Klasik Terbuka.
// Secret HANYA dari environment: GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET.
// ALLOWED_ORIGINS: daftar origin situs yang boleh menerima token (pisah koma).
// Token dan secret tidak pernah dicatat ke log.

const enc = new TextEncoder();
const b64url = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64url = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));

async function hmac(secret, data) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
}
function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
async function makeState(env, origin) {
  const payload = b64url(enc.encode(JSON.stringify({
    origin, exp: Date.now() + 10 * 60 * 1000,
    nonce: b64url(crypto.getRandomValues(new Uint8Array(16)))
  })));
  return `${payload}.${await hmac(env.GITHUB_CLIENT_SECRET, payload)}`;
}
async function readState(env, state) {
  const [payload, sig] = String(state || '').split('.');
  if (!payload || !sig) return null;
  if (!timingSafeEqual(sig, await hmac(env.GITHUB_CLIENT_SECRET, payload))) return null;
  try {
    const data = JSON.parse(new TextDecoder().decode(unb64url(payload)));
    if (!data.exp || data.exp < Date.now()) return null;
    return data;
  } catch { return null; }
}
function allowedOrigins(env) {
  return String(env.ALLOWED_ORIGINS || 'https://rino212.github.io').split(',').map(s => s.trim()).filter(Boolean);
}
function pickOrigin(env, request) {
  const allowed = allowedOrigins(env);
  const ref = request.headers.get('Referer') || request.headers.get('Origin') || '';
  try {
    const origin = new URL(ref).origin;
    if (allowed.includes(origin)) return origin;
  } catch {}
  return allowed[0];
}
function popupResult(origin, provider, ok, payload) {
  const message = `authorization:${provider}:${ok ? 'success' : 'error'}:${JSON.stringify(payload)}`;
  const html = `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Login editor</title></head><body>
<p>${ok ? 'Login berhasil. Jendela ini dapat ditutup.' : 'Login gagal. Tutup jendela ini dan coba lagi.'}</p>
<script>
(function () {
  var message = ${JSON.stringify(message)};
  var origin = ${JSON.stringify(origin)};
  function send() { if (window.opener) window.opener.postMessage(message, origin); }
  window.addEventListener('message', function (e) { if (e.origin === origin) send(); });
  send();
})();
</script></body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
      return new Response('OAuth Worker belum dikonfigurasi: isi secret GITHUB_CLIENT_ID dan GITHUB_CLIENT_SECRET.', { status: 500 });
    }
    if (url.pathname === '/auth') {
      const provider = url.searchParams.get('provider') || 'github';
      if (provider !== 'github') return new Response('Provider tidak didukung.', { status: 400 });
      const origin = pickOrigin(env, request);
      const state = await makeState(env, origin);
      const authorize = new URL('https://github.com/login/oauth/authorize');
      authorize.searchParams.set('client_id', env.GITHUB_CLIENT_ID);
      authorize.searchParams.set('redirect_uri', `${url.origin}/callback`);
      authorize.searchParams.set('scope', url.searchParams.get('scope') || 'repo');
      authorize.searchParams.set('state', state);
      return Response.redirect(authorize.toString(), 302);
    }
    if (url.pathname === '/callback') {
      const state = await readState(env, url.searchParams.get('state'));
      const origin = state && allowedOrigins(env).includes(state.origin) ? state.origin : allowedOrigins(env)[0];
      const code = url.searchParams.get('code');
      if (!state || !code) return popupResult(origin, 'github', false, { message: 'State atau kode OAuth tidak valid.' });
      const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          client_id: env.GITHUB_CLIENT_ID,
          client_secret: env.GITHUB_CLIENT_SECRET,
          code,
          redirect_uri: `${url.origin}/callback`
        })
      });
      const data = await tokenRes.json().catch(() => ({}));
      if (!data.access_token) return popupResult(origin, 'github', false, { message: 'GitHub menolak pertukaran token.' });
      return popupResult(origin, 'github', true, { token: data.access_token, provider: 'github' });
    }
    return new Response('OAuth Worker Pustaka Klasik Terbuka. Gunakan /auth dari panel editor.', { status: 200 });
  }
};
