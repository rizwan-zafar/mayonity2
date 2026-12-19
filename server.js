'use strict';

// Production entry point for cPanel / CreemHost: `node server.js`.
// For local development keep using `npm run dev`.
process.env.NODE_ENV = 'production';
process.chdir(__dirname);

const { createServer } = require('node:http');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');
const { parse } = require('node:url');
const next = require('next');

const port = Number(process.env.PORT) || 3000;
// not HOSTNAME: on Linux that is the machine's own name
const hostname = process.env.HOST || '127.0.0.1';

const app = next({ dev: false, hostname, port });
const handle = app.getRequestHandler();

// Files that admins upload after the app has started are not known to Next's static
// server until the next restart, so serve /uploads/* straight from disk.
const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');
const TYPES = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

async function serveUpload(req, res, pathname) {
  let rel;
  try {
    rel = decodeURIComponent(pathname.slice('/uploads/'.length));
  } catch {
    return false;
  }
  const file = path.normalize(path.join(UPLOAD_DIR, rel));
  if (!file.startsWith(UPLOAD_DIR + path.sep)) return false; // no path traversal
  const type = TYPES[path.extname(file).toLowerCase()];
  if (!type) return false;
  let info;
  try {
    info = await fsp.stat(file);
  } catch {
    return false;
  }
  if (!info.isFile()) return false;
  const headers = {
    'Content-Type': type,
    'Content-Length': info.size,
    'Cache-Control': 'public, max-age=3600',
    'X-Content-Type-Options': 'nosniff',
  };
  if (type === 'image/svg+xml') {
    headers['Content-Security-Policy'] = "default-src 'none'; style-src 'unsafe-inline'";
  }
  res.writeHead(200, headers);
  if (req.method === 'HEAD') res.end();
  else fs.createReadStream(file).pipe(res);
  return true;
}

app
  .prepare()
  .then(() => {
    createServer(async (req, res) => {
      if (req.method === 'GET' || req.method === 'HEAD') {
        const pathname = (req.url || '').split('?')[0];
        if (pathname.startsWith('/uploads/')) {
          try {
            if (await serveUpload(req, res, pathname)) return;
          } catch {
            // fall through to Next
          }
        }
      }
      handle(req, res, parse(req.url, true));
    }).listen(port, hostname, () => {
      console.log(`Mayonity ready on ${hostname}:${port}`);
    });
  })
  .catch((error) => {
    console.error('Could not start the app:', error);
    process.exit(1);
  });