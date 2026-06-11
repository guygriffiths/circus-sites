import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const sitesDir = path.join(rootDir, 'sites');

// Create dist directory if it doesn't exist
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Copy thefeelgoodcircus build to dist/thefeelgoodcircus
const tgcSrcDir = path.join(sitesDir, 'thefeelgoodcircus', 'dist');
const tgcDstDir = path.join(distDir, 'thefeelgoodcircus');
if (fs.existsSync(tgcSrcDir)) {
  console.log(`Copying thefeelgoodcircus from ${tgcSrcDir} to ${tgcDstDir}`);
  copyDirSync(tgcSrcDir, tgcDstDir);
} else {
  console.warn(`Source directory not found: ${tgcSrcDir}`);
}

// Copy jugglingkindness build to dist/jugglingkindness
const jkSrcDir = path.join(sitesDir, 'jugglingkindness', 'dist');
const jkDstDir = path.join(distDir, 'jugglingkindness');
if (fs.existsSync(jkSrcDir)) {
  console.log(`Copying jugglingkindness from ${jkSrcDir} to ${jkDstDir}`);
  copyDirSync(jkSrcDir, jkDstDir);
} else {
  console.warn(`Source directory not found: ${jkSrcDir}`);
}

// Create a simple index.html at the root that can serve as a default landing page
const indexContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Circus Sites</title>
  <script>
    // Redirect based on hostname
    const host = window.location.hostname;
    if (host.includes('thefeelgoodcircus')) {
      window.location.href = '/thefeelgoodcircus/';
    } else if (host.includes('jugglingkindness')) {
      window.location.href = '/jugglingkindness/';
    } else {
      // For local development or other domains, show a list
      document.body.innerHTML = '<h1>Circus Sites</h1><ul><li><a href="/thefeelgoodcircus/">The Feel Good Circus</a></li><li><a href="/jugglingkindness/">Juggling Kindness</a></li></ul>';
    }
  </script>
</head>
<body></body>
</html>`;

fs.writeFileSync(path.join(distDir, 'index.html'), indexContent);
console.log('Created root index.html');

function copyDirSync(src, dst) {
  if (fs.existsSync(dst)) {
    fs.rmSync(dst, { recursive: true });
  }
  fs.mkdirSync(dst, { recursive: true });

  const files = fs.readdirSync(src);
  for (const file of files) {
    const srcPath = path.join(src, file);
    const dstPath = path.join(dst, file);

    const stat = fs.statSync(srcPath);
    if (stat.isDirectory()) {
      copyDirSync(srcPath, dstPath);
    } else {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

console.log('Build merge complete!');
