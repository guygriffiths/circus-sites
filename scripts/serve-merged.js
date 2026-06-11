import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const PORT = 3000;

function serveFile(filePath, res) {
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

  const contentType = mimeTypes[ext] || 'application/octet-stream';

  const fileContent = fs.readFileSync(filePath);
  res.writeHead(200, { 'Content-Type': contentType });
  res.end(fileContent);
}

function handleRequest(req, res) {
  const url = req.url === '/' ? '/index.html' : req.url;
  let filePath = path.join(distDir, url);

  // Handle trailing slashes
  if (url.endsWith('/') && !url.endsWith('index.html')) {
    filePath = path.join(filePath, 'index.html');
  }

  try {
    if (fs.existsSync(filePath)) {
      serveFile(filePath, res);
    } else {
      // Try index.html for directories
      const indexPath = path.join(filePath, 'index.html');
      if (fs.existsSync(indexPath)) {
        serveFile(indexPath, res);
      } else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 - Not Found</h1>');
      }
    }
  } catch (error) {
    console.error('Error:', error);
    res.writeHead(500, { 'Content-Type': 'text/html' });
    res.end('<h1>500 - Internal Server Error</h1>');
  }
}

const server = http.createServer(handleRequest);

server.listen(PORT, () => {
  console.log(`\n🎪 Circus Sites Preview Server`);
  console.log(`✅ Listening on http://localhost:${PORT}`);
  console.log(`\n📍 Available at:`);
  console.log(`   - http://localhost:${PORT}/thefeelgoodcircus/`);
  console.log(`   - http://localhost:${PORT}/jugglingkindness/`);
  console.log(`\n⏱️  Press Ctrl+C to stop`);
});
