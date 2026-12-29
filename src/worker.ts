interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  GITHUB_CLIENT_ID?: string;
  GITHUB_CLIENT_SECRET?: string;
}

const SITE_ORIGIN = 'https://dinxlabs.org';
const CALLBACK_PATH = '/callback';
const COOKIE = 'dinx_decap_oauth_state';

function redirect(location: string, cookie?: string): Response {
  return new Response(null, {
    status: 302,
    headers: {
      Location: location,
      ...(cookie ? { 'Set-Cookie': cookie } : {}),
      'Cache-Control': 'no-store',
      'Referrer-Policy': 'no-referrer',
    },
  });
}

function randomState(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

function fail(message: string, status = 400): Response {
  return new Response(message, {
    status,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

async function handleAuth(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  if (request.method !== 'GET') return fail('Method not allowed', 405);
  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) return fail('GitHub OAuth is not configured', 503);

  const state = randomState();
  const callback = `${SITE_ORIGIN}${CALLBACK_PATH}`;
  const authorize = new URL('https://github.com/login/oauth/authorize');
  authorize.searchParams.set('client_id', env.GITHUB_CLIENT_ID);
  authorize.searchParams.set('redirect_uri', callback);
  authorize.searchParams.set('scope', 'public_repo');
  authorize.searchParams.set('state', state);
  return redirect(authorize.toString(), `${COOKIE}=${state}; Path=/; Max-Age=600; HttpOnly; Secure; SameSite=Lax`);
}

async function handleCallback(request: Request, env: Env): Promise<Response> {
  if (request.method !== 'GET') return fail('Method not allowed', 405);
  if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) return fail('GitHub OAuth is not configured', 503);

  const url = new URL(request.url);
  const state = url.searchParams.get('state');
  const code = url.searchParams.get('code');
  const cookie = request.headers.get('Cookie')?.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${COOKIE}=`));
  const expectedState = cookie?.slice(COOKIE.length + 1);
  const clearCookie = `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;
  if (!state || !expectedState || state !== expectedState) return fail('OAuth state check failed', 403);
  if (!code) return fail('GitHub did not return an authorization code');

  const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code, redirect_uri: `${SITE_ORIGIN}${CALLBACK_PATH}` }),
  });
  if (!tokenResponse.ok) return fail('GitHub token exchange failed', 502);
  const tokenPayload = await tokenResponse.json() as { access_token?: string; error?: string };
  if (!tokenPayload.access_token) return fail(tokenPayload.error ?? 'GitHub did not return an access token', 502);

  const authData = JSON.stringify({ token: tokenPayload.access_token, provider: 'github' });
  const message = `authorization:github:success:${authData}`;
  const html = `<!doctype html><meta charset="utf-8"><title>GitHub authorization complete</title><script>const site=${JSON.stringify(SITE_ORIGIN)};addEventListener('message',event=>{if(event.origin===site&&event.data==='authorizing:github')window.opener?.postMessage(${JSON.stringify(message)},site)});window.opener?.postMessage('authorizing:github',site)</script><p>Authorization complete. You can close this window.</p>`;
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Content-Security-Policy': `default-src 'none'; script-src 'unsafe-inline'; frame-ancestors 'none'`,
      'Referrer-Policy': 'no-referrer',
      'Set-Cookie': clearCookie,
    },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const path = new URL(request.url).pathname;
    if (path === '/auth') return handleAuth(request, env);
    if (path === CALLBACK_PATH) return handleCallback(request, env);
    return env.ASSETS.fetch(request);
  },
};
