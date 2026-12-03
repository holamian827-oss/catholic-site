/**
 * Catholic Site Admin API Proxy (Cloudflare Worker)
 * - Password-only login from any device (no GitHub token ever exposed to browser)
 * - Secrets stored encrypted in Cloudflare: ADMIN_PASSWORD, GITHUB_TOKEN, SESSION_SECRET
 * - Strict path allowlist: only src/content/articles/*.md, src/content/saints/*.md, public/uploads/*
 */

const SESSION_TTL_SECONDS = 12 * 60 * 60; // 12 hours
const MAX_LOGIN_FAILS = 8;
const LOCK_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const loginAttempts = new Map();

const VALID_MD_PATH = /^src\/content\/(articles|saints)\/[a-z0-9][a-z0-9_-]*\.md$/;
const VALID_IMG_NAME = /^[a-z0-9][a-z0-9._-]*\.(png|jpg|jpeg|webp|gif)$/;

function getCorsHeaders(request, env) {
  const origin = request.headers.get('Origin') || '';
  const allowed = (env.ALLOWED_ORIGINS || 'https://173682.xyz')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const headers = {
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };

  if (allowed.includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }
  return headers;
}

function jsonResponse(data, status, request, env) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...getCorsHeaders(request, env),
    },
  });
}

function base64UrlEncode(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlDecodeToBytes(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function hmacSha256(secret, message) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message));
  return new Uint8Array(sig);
}

async function constantTimeEqual(a, b, secret) {
  const [sigA, sigB] = await Promise.all([hmacSha256(secret, a), hmacSha256(secret, b)]);
  if (sigA.length !== sigB.length) return false;
  return crypto.subtle.timingSafeEqual(sigA, sigB);
}

async function createSessionToken(env) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = base64UrlEncode(new TextEncoder().encode(JSON.stringify({ role: 'admin', exp })));
  const sig = base64UrlEncode(await hmacSha256(env.SESSION_SECRET, payload));
  return { token: `${payload}.${sig}`, expiresAt: exp * 1000 };
}

async function verifySessionToken(request, env) {
  const auth = request.headers.get('Authorization') || '';
  if (!auth.startsWith('Bearer ')) return false;
  const token = auth.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  const expectedSig = await hmacSha256(env.SESSION_SECRET, payloadB64);
  let actualSig;
  try {
    actualSig = base64UrlDecodeToBytes(sigB64);
  } catch {
    return false;
  }
  if (expectedSig.length !== actualSig.length) return false;
  if (!crypto.subtle.timingSafeEqual(expectedSig, actualSig)) return false;

  try {
    const payload = JSON.parse(new TextDecoder().decode(base64UrlDecodeToBytes(payloadB64)));
    if (payload.role !== 'admin' || typeof payload.exp !== 'number') return false;
    return payload.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

function checkRateLimit(ip) {
  const now = Date.now();
  const record = loginAttempts.get(ip);
  if (!record || now > record.resetAt) {
    return { blocked: false };
  }
  if (record.count >= MAX_LOGIN_FAILS) {
    return { blocked: true, retryAfterSec: Math.ceil((record.resetAt - now) / 1000) };
  }
  return { blocked: false };
}

function recordLoginFailure(ip) {
  const now = Date.now();
  const record = loginAttempts.get(ip);
  if (!record || now > record.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + LOCK_WINDOW_MS });
  } else {
    record.count += 1;
  }
}

function clearLoginFailures(ip) {
  loginAttempts.delete(ip);
}

async function githubFetch(env, path, init = {}) {
  const res = await fetch(`https://api.github.com${path}`, {
    ...init,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'catholic-site-admin-worker',
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...(init.headers || {}),
    },
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { message: text };
  }
  return { ok: res.ok, status: res.status, data };
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: getCorsHeaders(request, env) });
    }

    const url = new URL(request.url);
    const pathname = url.pathname;
    const owner = env.GITHUB_OWNER || 'holamian827-oss';
    const repo = env.GITHUB_REPO || 'catholic-site';
    const branch = env.GITHUB_BRANCH || 'main';
    const fullRepo = `${owner}/${repo}`;

    // Public health / setup status endpoint (exposes booleans only, never secrets)
    if (pathname === '/health' && request.method === 'GET') {
      return jsonResponse(
        {
          ok: true,
          repo: fullRepo,
          branch,
          configured: {
            password: Boolean(env.ADMIN_PASSWORD),
            githubToken: Boolean(env.GITHUB_TOKEN),
            sessionSecret: Boolean(env.SESSION_SECRET),
          },
        },
        200,
        request,
        env
      );
    }

    // Password login endpoint
    if (pathname === '/login' && request.method === 'POST') {
      if (!env.ADMIN_PASSWORD || !env.SESSION_SECRET || !env.GITHUB_TOKEN) {
        return jsonResponse(
          {
            error: '服务端尚未完成初始化配置（请在 Cloudflare Worker 中设置 ADMIN_PASSWORD 和 GITHUB_TOKEN）。',
          },
          503,
          request,
          env
        );
      }

      const clientIp = request.headers.get('CF-Connecting-IP') || 'unknown';
      const limit = checkRateLimit(clientIp);
      if (limit.blocked) {
        return jsonResponse(
          { error: `密码错误次数过多，请 ${limit.retryAfterSec} 秒后再试。` },
          429,
          request,
          env
        );
      }

      let body;
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ error: '请求格式错误。' }, 400, request, env);
      }

      const password = typeof body?.password === 'string' ? body.password : '';
      const valid = await constantTimeEqual(password, env.ADMIN_PASSWORD, env.SESSION_SECRET);
      if (!valid) {
        recordLoginFailure(clientIp);
        console.log(JSON.stringify({ event: 'admin_login_failed', ip: clientIp }));
        return jsonResponse({ error: '管理员密码错误。' }, 401, request, env);
      }

      clearLoginFailures(clientIp);
      const session = await createSessionToken(env);
      console.log(JSON.stringify({ event: 'admin_login_success', ip: clientIp }));
      return jsonResponse({ ...session, repo: fullRepo, branch }, 200, request, env);
    }

    // All routes below require a valid signed session token
    if (!env.SESSION_SECRET || !env.GITHUB_TOKEN) {
      return jsonResponse({ error: '服务端未配置完成。' }, 503, request, env);
    }

    const authorized = await verifySessionToken(request, env);
    if (!authorized) {
      return jsonResponse({ error: '会话已过期或未登录，请重新输入管理员密码。' }, 401, request, env);
    }

    // GET /list?collection=articles|saints
    if (pathname === '/list' && request.method === 'GET') {
      const collection = url.searchParams.get('collection');
      if (collection !== 'articles' && collection !== 'saints') {
        return jsonResponse({ error: '不支持的内容分类。' }, 400, request, env);
      }
      const gh = await githubFetch(
        env,
        `/repos/${fullRepo}/contents/src/content/${collection}?ref=${encodeURIComponent(branch)}`
      );
      if (!gh.ok) {
        return jsonResponse({ error: gh.data?.message || '读取仓库失败' }, gh.status, request, env);
      }
      const files = Array.isArray(gh.data)
        ? gh.data
            .filter((i) => i.type === 'file' && i.name.endsWith('.md'))
            .map((i) => ({ name: i.name, path: i.path, sha: i.sha }))
        : [];
      return jsonResponse({ files }, 200, request, env);
    }

    // GET /file?path=src/content/articles/xxx.md
    if (pathname === '/file' && request.method === 'GET') {
      const path = url.searchParams.get('path') || '';
      if (!VALID_MD_PATH.test(path)) {
        return jsonResponse({ error: '非法文件路径。' }, 400, request, env);
      }
      const gh = await githubFetch(
        env,
        `/repos/${fullRepo}/contents/${path}?ref=${encodeURIComponent(branch)}`
      );
      if (!gh.ok) {
        return jsonResponse({ error: gh.data?.message || '读取文件失败' }, gh.status, request, env);
      }
      return jsonResponse(
        { name: gh.data.name, path: gh.data.path, sha: gh.data.sha, content: gh.data.content },
        200,
        request,
        env
      );
    }

    // PUT /file  { path, contentBase64, message, sha? }
    if (pathname === '/file' && request.method === 'PUT') {
      let body;
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ error: '请求格式错误。' }, 400, request, env);
      }
      const path = String(body?.path || '');
      const contentBase64 = String(body?.contentBase64 || '');
      const message = String(body?.message || 'Update content via admin');
      const sha = body?.sha ? String(body.sha) : undefined;

      if (!VALID_MD_PATH.test(path) || !contentBase64) {
        return jsonResponse({ error: '非法路径或内容为空。' }, 400, request, env);
      }

      const payload = { message, content: contentBase64, branch };
      if (sha) payload.sha = sha;

      const gh = await githubFetch(env, `/repos/${fullRepo}/contents/${path}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
      if (!gh.ok) {
        return jsonResponse({ error: gh.data?.message || '提交失败' }, gh.status, request, env);
      }
      return jsonResponse(
        {
          path: gh.data.content?.path,
          sha: gh.data.content?.sha,
          commitUrl: gh.data.commit?.html_url,
        },
        200,
        request,
        env
      );
    }

    // DELETE /file  { path, sha, message }
    if (pathname === '/file' && request.method === 'DELETE') {
      let body;
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ error: '请求格式错误。' }, 400, request, env);
      }
      const path = String(body?.path || '');
      const sha = String(body?.sha || '');
      const message = String(body?.message || `Delete ${path}`);

      if (!VALID_MD_PATH.test(path) || !sha) {
        return jsonResponse({ error: '非法路径或缺少文件 SHA。' }, 400, request, env);
      }

      const gh = await githubFetch(env, `/repos/${fullRepo}/contents/${path}`, {
        method: 'DELETE',
        body: JSON.stringify({ message, sha, branch }),
      });
      if (!gh.ok) {
        return jsonResponse({ error: gh.data?.message || '删除失败' }, gh.status, request, env);
      }
      return jsonResponse({ deleted: path }, 200, request, env);
    }

    // POST /upload-image  { filename, contentBase64 }
    if (pathname === '/upload-image' && request.method === 'POST') {
      let body;
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ error: '请求格式错误。' }, 400, request, env);
      }
      const filename = String(body?.filename || '').toLowerCase();
      const contentBase64 = String(body?.contentBase64 || '');

      if (!VALID_IMG_NAME.test(filename) || !contentBase64) {
        return jsonResponse({ error: '仅支持 PNG/JPG/WEBP/GIF 图片文件。' }, 400, request, env);
      }
      if (contentBase64.length > 7 * 1024 * 1024) {
        return jsonResponse({ error: '图片体积超过 5 MB 限制。' }, 413, request, env);
      }

      const repoPath = `public/uploads/${filename}`;
      const gh = await githubFetch(env, `/repos/${fullRepo}/contents/${repoPath}`, {
        method: 'PUT',
        body: JSON.stringify({
          message: `上传文章插图：${filename}`,
          content: contentBase64,
          branch,
        }),
      });
      if (!gh.ok) {
        return jsonResponse({ error: gh.data?.message || '图片上传失败' }, gh.status, request, env);
      }
      return jsonResponse({ url: `/uploads/${filename}`, path: repoPath }, 200, request, env);
    }

    // GET /deploy-status
    if (pathname === '/deploy-status' && request.method === 'GET') {
      const gh = await githubFetch(env, `/repos/${fullRepo}/actions/runs?per_page=1`);
      if (!gh.ok) {
        return jsonResponse({ run: null, note: '未授予 Actions 只读权限（不影响发布）' }, 200, request, env);
      }
      const run = gh.data?.workflow_runs?.[0] || null;
      return jsonResponse(
        {
          run: run
            ? {
                status: run.status,
                conclusion: run.conclusion,
                updated_at: run.updated_at,
                html_url: run.html_url,
              }
            : null,
        },
        200,
        request,
        env
      );
    }

    return jsonResponse({ error: 'Not Found' }, 404, request, env);
  },
};
