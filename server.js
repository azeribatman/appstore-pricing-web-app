import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import jwt from 'jsonwebtoken';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;

// In-memory config (set via /api/config)
let config = { keyId: '', issuerId: '', privateKey: '' };

// MIME types
const MIME = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

function generateJWT() {
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    iss: config.issuerId,
    iat: now,
    exp: now + 20 * 60, // 20 min max
    aud: 'appstoreconnect-v1',
  };
  return jwt.sign(payload, config.privateKey, {
    algorithm: 'ES256',
    header: { alg: 'ES256', kid: config.keyId, typ: 'JWT' },
  });
}

async function proxyAppleAPI(method, apiPath, body) {
  const token = generateJWT();
  const url = `https://api.appstoreconnect.apple.com${apiPath}`;

  const opts = {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  };
  if (body && (method === 'POST' || method === 'PATCH')) {
    opts.body = JSON.stringify(body);
  }

  const res = await fetch(url, opts);
  const text = await res.text();
  return { status: res.status, body: text };
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks).toString()));
    req.on('error', reject);
  });
}

function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  // --- API Routes ---

  // POST /api/config — set credentials
  if (req.method === 'POST' && url.pathname === '/api/config') {
    try {
      const data = JSON.parse(await readBody(req));
      config.keyId = data.keyId || '';
      config.issuerId = data.issuerId || '';

      // Handle p8 content: could be raw key or file path
      let p8 = data.privateKey || '';
      if (p8 && !p8.includes('BEGIN PRIVATE KEY') && fs.existsSync(p8)) {
        p8 = fs.readFileSync(p8, 'utf8');
      }
      config.privateKey = p8;

      // Quick validation — try generating a token
      generateJWT();
      json(res, 200, { ok: true });
    } catch (err) {
      json(res, 400, { error: err.message });
    }
    return;
  }

  // GET /api/config/status
  if (req.method === 'GET' && url.pathname === '/api/config/status') {
    json(res, 200, {
      configured: !!(config.keyId && config.issuerId && config.privateKey),
      keyId: config.keyId || null,
    });
    return;
  }

  // Proxy: GET /api/apple/*
  if (req.method === 'GET' && url.pathname.startsWith('/api/apple/')) {
    if (!config.privateKey) {
      json(res, 401, { error: 'Not configured. Upload your credentials first.' });
      return;
    }
    const apiPath = '/' + url.pathname.replace('/api/apple/', '') + url.search;
    try {
      const result = await proxyAppleAPI('GET', apiPath, null);
      res.writeHead(result.status, { 'Content-Type': 'application/json' });
      res.end(result.body);
    } catch (err) {
      json(res, 502, { error: err.message });
    }
    return;
  }

  // Proxy: POST/PATCH /api/apple/*
  if ((req.method === 'POST' || req.method === 'PATCH') && url.pathname.startsWith('/api/apple/')) {
    if (!config.privateKey) {
      json(res, 401, { error: 'Not configured.' });
      return;
    }
    const apiPath = '/' + url.pathname.replace('/api/apple/', '') + url.search;
    try {
      const body = JSON.parse(await readBody(req));
      if (apiPath.includes('subscriptionPrices')) {
        const tId = body.data?.relationships?.territory?.data?.id;
        console.log(`  ${req.method} subscriptionPrices [${tId}] startDate=${body.data?.attributes?.startDate} preserve=${body.data?.attributes?.preserveCurrentPrice}`);
      }
      const result = await proxyAppleAPI(req.method, apiPath, body);
      if (result.status >= 400 && apiPath.includes('subscriptionPrices')) {
        console.log(`  ← ${result.status}:`, result.body.slice(0, 300));
      }
      res.writeHead(result.status, { 'Content-Type': 'application/json' });
      res.end(result.body);
    } catch (err) {
      json(res, 502, { error: err.message });
    }
    return;
  }

  // Proxy: DELETE /api/apple/*
  if (req.method === 'DELETE' && url.pathname.startsWith('/api/apple/')) {
    if (!config.privateKey) {
      json(res, 401, { error: 'Not configured.' });
      return;
    }
    const apiPath = '/' + url.pathname.replace('/api/apple/', '') + url.search;
    try {
      const result = await proxyAppleAPI('DELETE', apiPath, null);
      res.writeHead(result.status, { 'Content-Type': 'application/json' });
      res.end(result.body);
    } catch (err) {
      json(res, 502, { error: err.message });
    }
    return;
  }

  // --- Static Files ---
  let filePath = url.pathname === '/' ? '/public/index.html' : `/public${url.pathname}`;
  filePath = path.join(__dirname, filePath);

  try {
    const stat = fs.statSync(filePath);
    if (stat.isFile()) {
      const ext = path.extname(filePath);
      res.writeHead(200, {
        'Content-Type': MIME[ext] || 'application/octet-stream',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      });
      fs.createReadStream(filePath).pipe(res);
      return;
    }
  } catch {}

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});

server.listen(PORT, () => {
  console.log(`\n  App Store Pricing Manager`);
  console.log(`  ────────────────────────`);
  console.log(`  Running at http://localhost:${PORT}\n`);
});
