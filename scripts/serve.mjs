import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { pipeline } from 'node:stream';
import { createGzip } from 'node:zlib';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const out = resolve('out');
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '0.0.0.0';
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
};
const compressible = new Set(['.html', '.js', '.css', '.svg', '.txt', '.json']);

async function fileAt(path) {
  try { return (await stat(path)).isFile() ? path : undefined; }
  catch (error) {
    if (error.code !== 'ENOENT' && error.code !== 'ENOTDIR') throw error;
  }
}

const server = createServer(async (request, response) => {
  try {
    const { pathname, search } = new URL(request.url, 'http://localhost');
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    if (base && pathname === base) {
      response.writeHead(308, { Location: `${base}/${search}` }).end();
      return;
    }
    if (!pathname.startsWith(`${base}/`)) {
      response.writeHead(404).end('Not found outside the export mount');
      return;
    }

    const relative = decodeURIComponent(pathname.slice(base.length));
    const candidate = resolve(out, `.${relative}`);
    if (candidate !== out && !candidate.startsWith(`${out}${sep}`)) {
      response.writeHead(404).end('Not found');
      return;
    }
    const directFile = candidate === out || relative.endsWith('/') ? undefined : await fileAt(candidate);
    const index = directFile ? undefined : await fileAt(resolve(candidate, 'index.html'));
    if (index && !pathname.endsWith('/')) {
      response.writeHead(308, { Location: `${pathname}/${search}` }).end();
      return;
    }
    const file = directFile || index || await fileAt(resolve(out, '404.html'));
    if (!file) {
      response.writeHead(404).end('Export missing. Run npm run build.');
      return;
    }

    const extension = extname(file);
    const headers = {
      'Content-Type': mimeTypes[extension] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': relative.startsWith('/_next/static/') ? 'public, max-age=31536000, immutable' : 'no-cache',
    };
    const compress = compressible.has(extension) && /(?:^|,\s*)gzip(?:\s*,|$)/.test(request.headers['accept-encoding'] || '');
    if (compressible.has(extension)) headers.Vary = 'Accept-Encoding';
    if (compress) headers['Content-Encoding'] = 'gzip';
    response.writeHead(directFile || index ? 200 : 404, headers);
    if (request.method === 'HEAD') {
      response.end();
      return;
    }

    const body = createReadStream(file);
    pipeline(...(compress ? [body, createGzip(), response] : [body, response]), () => {});
  } catch (error) {
    if (!response.headersSent) response.writeHead(error instanceof URIError ? 400 : 500);
    response.end();
  }
});

server.listen(port, host, () => console.log(`Static export listening on port ${port} at ${base || '/'}`));
