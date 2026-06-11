import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');

function run(command, cwd) {
  try {
    console.log(`Running: ${command}`);
    execSync(command, { cwd, stdio: 'inherit', shell: true });
  } catch (error) {
    console.error(`Command failed: ${command}`);
    process.exit(1);
  }
}

try {
  console.log('📦 Installing root dependencies...');
  run('npm install', rootDir);

  console.log('📦 Installing thefeelgoodcircus dependencies...');
  run('npm install', path.join(rootDir, 'sites', 'thefeelgoodcircus'));

  console.log('📦 Installing jugglingkindness dependencies...');
  run('npm install', path.join(rootDir, 'sites', 'jugglingkindness'));

  console.log('✅ All dependencies installed successfully!');
} catch (error) {
  console.error('❌ Installation failed:', error.message);
  process.exit(1);
}
