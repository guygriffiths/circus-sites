import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { promises as fsPromises } from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const sitesDir = path.join(rootDir, 'sites');

async function copyDirAsync(src, dst) {
  // Remove destination if it exists
  try {
    await fsPromises.rm(dst, { recursive: true, force: true });
  } catch (error) {
    // Ignore if directory doesn't exist
  }

  await fsPromises.mkdir(dst, { recursive: true });

  const files = await fsPromises.readdir(src);
  for (const file of files) {
    const srcPath = path.join(src, file);
    const dstPath = path.join(dst, file);

    const stat = await fsPromises.stat(srcPath);
    if (stat.isDirectory()) {
      await copyDirAsync(srcPath, dstPath);
    } else {
      await fsPromises.copyFile(srcPath, dstPath);
    }
  }
}

async function main() {
  try {
    // Create dist directory if it doesn't exist
    await fsPromises.mkdir(distDir, { recursive: true });

    // Copy thefeelgoodcircus build to dist/thefeelgoodcircus
    const tgcSrcDir = path.join(sitesDir, 'thefeelgoodcircus', 'dist');
    const tgcDstDir = path.join(distDir, 'thefeelgoodcircus');
    try {
      const tgcStat = await fsPromises.stat(tgcSrcDir);
      if (tgcStat.isDirectory()) {
        console.log(`Copying thefeelgoodcircus from ${tgcSrcDir} to ${tgcDstDir}`);
        await copyDirAsync(tgcSrcDir, tgcDstDir);
      }
    } catch (error) {
      if (error.code !== 'ENOENT') {
        throw error;
      }
      console.warn(`Source directory not found: ${tgcSrcDir}`);
    }

    // Copy jugglingkindness build to dist/jugglingkindness
    const jkSrcDir = path.join(sitesDir, 'jugglingkindness', 'dist');
    const jkDstDir = path.join(distDir, 'jugglingkindness');
    try {
      const jkStat = await fsPromises.stat(jkSrcDir);
      if (jkStat.isDirectory()) {
        console.log(`Copying jugglingkindness from ${jkSrcDir} to ${jkDstDir}`);
        await copyDirAsync(jkSrcDir, jkDstDir);
      }
    } catch (error) {
      if (error.code !== 'ENOENT') {
        throw error;
      }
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
      const h1 = document.createElement('h1');
      h1.textContent = 'Circus Sites';

      const ul = document.createElement('ul');

      const li1 = document.createElement('li');
      const a1 = document.createElement('a');
      a1.href = '/thefeelgoodcircus/';
      a1.textContent = 'The Feel Good Circus';
      li1.appendChild(a1);
      ul.appendChild(li1);

      const li2 = document.createElement('li');
      const a2 = document.createElement('a');
      a2.href = '/jugglingkindness/';
      a2.textContent = 'Juggling Kindness';
      li2.appendChild(a2);
      ul.appendChild(li2);

      document.body.appendChild(h1);
      document.body.appendChild(ul);
    }
  </script>
</head>
<body></body>
</html>`;

    await fsPromises.writeFile(path.join(distDir, 'index.html'), indexContent);
    console.log('Created root index.html');
    console.log('Build merge complete!');
  } catch (error) {
    console.error('Error during build merge:', error);
    process.exit(1);
  }
}

main();