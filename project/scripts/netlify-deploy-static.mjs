import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const projectDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = join(projectDir, '..');
const src = join(repoRoot, 'static-site');
const dest = join(projectDir, 'dist');

if (!existsSync(src)) {
  console.error('Build failed: static-site folder not found at', src);
  process.exit(1);
}

const imagesDir = join(src, 'images');
const jpgCount = existsSync(imagesDir)
  ? readdirSync(imagesDir).filter((f) => f.toLowerCase().endsWith('.jpg')).length
  : 0;

console.log(`static-site images: ${jpgCount} jpg file(s)`);

if (jpgCount === 0) {
  console.error('Build failed: no .jpg files in static-site/images');
  process.exit(1);
}

if (existsSync(dest)) {
  rmSync(dest, { recursive: true, force: true });
}
mkdirSync(dest, { recursive: true });
cpSync(src, dest, { recursive: true });

const deployed = existsSync(join(dest, 'images'))
  ? readdirSync(join(dest, 'images')).filter((f) => f.toLowerCase().endsWith('.jpg')).length
  : 0;

console.log(`Copied static-site to dist/ (${deployed} jpg in dist/images)`);

if (deployed !== jpgCount) {
  console.error('Build failed: image copy mismatch');
  process.exit(1);
}