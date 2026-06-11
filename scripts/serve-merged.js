import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { promises as fsPromises } from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const PORT = 3000;

function getMimeType(filePath) {
  const ext = path.extname(filePath);
  const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.txt': 'text/plain',
  };

  return mimeTypes[ext] || 'application/octet-stream';
}

async function serveFile(filePath, res) {
  try {
    const fileContent = await fsPromises.readFile(filePath);
    const contentType = getMimeType(filePath);
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(fileContent);
  } catch (error) {
    console.error('Error reading file:', error);
    res.writeHead(500, { 'Content-Type': 'text/html' });
    res.end('<h1>500 - Internal Server Error</h1>');
  }
}

async function handleRequest(req, res) {
  try {
    // Sanitize URL to prevent path traversal
    const decodedUrl = decodeURIComponent(req.url);
    if (decodedUrl.includes('..') || !decodedUrl.startsWith('/')) {
      res.writeHead(400, { 'Content-Type': 'text/html' });
      res.end('<h1>400 - Bad Request</h1>');
      return;
    }

    const url = decodedUrl === '/' ? '/index.html' : decodedUrl;
    let filePath = path.join(distDir, url);

    // Ensure the resolved path is still within distDir
    const resolvedPath = path.resolve(filePath);
    if (!resolvedPath.startsWith(path.resolve(distDir))) {
      res.writeHead(403, { 'Content-Type': 'text/html' });
      res.end('<h1>403 - Forbidden</h1>');
      return;
    }

    // Handle trailing slashes
    if (url.endsWith('/') && !url.endsWith('index.html')) {
      filePath = path.join(filePath, 'index.html');
    }

    try {
      const stat = await fsPromises.stat(filePath);
      if (stat.isDirectory()) {
        const indexPath = path.join(filePath, 'index.html');
        await serveFile(indexPath, res);
      } else if (stat.isFile()) {
        await serveFile(filePath, res);
      } else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 - Not Found</h1>');
      }
    } catch (error) {
      if (error.code === 'ENOENT') {
        // Try adding index.html for directories without trailing slash
        const indexPath = path.join(filePath, 'index.html');
        try {
          const indexStat = await fsPromises.stat(indexPath);
          if (indexStat.isFile()) {
            await serveFile(indexPath, res);
            return;
          }
        } catch {
          // Fall through to 404
        }
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 - Not Found</h1>');
      } else {
        throw error;
      }
    }
  } catch (error) {
    console.error('Unhandled error:', error);
    res.writeHead(500, { 'Content-Type': 'text/html' });
    res.end('<h1>500 - Internal Server Error</h1>');
  }
}

const server = http.createServer((req, res) => {
  handleRequest(req, res).catch((err) => {
    console.error('Error handling request:', err);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/html' });
      res.end('<h1>500 - Internal Server Error</h1>');
    }
  });
});

server.listen(PORT, () => {
  console.log(`\n🎪 Circus Sites Preview Server`);
  console.log(`✅ Listening on http://localhost:${PORT}`);
  console.log(`\n📍 Available at:`);
  console.log(`   - http://localhost:${PORT}/thefeelgoodcircus/`);
  console.log(`   - http://localhost:${PORT}/jugglingkindness/`);
  console.log(`\n⏱️  Press Ctrl+C to stop`);
});
