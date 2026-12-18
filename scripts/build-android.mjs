import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const webDir = path.join(root, 'android', 'web');
const minify = !process.argv.includes('--no-minify');

// Fonts: reuse the regenerated Noto Serif/Sans subsets from the main project.
const srcFonts = path.join(root, 'public', 'fonts');
const dstFonts = path.join(webDir, 'fonts');
fs.mkdirSync(dstFonts, { recursive: true });
for (const name of ['NotoSerifTC-subset.woff2', 'NotoSansTC-subset.woff2']) {
  fs.copyFileSync(path.join(srcFonts, name), path.join(dstFonts, name));
}

await build({
  entryPoints: [path.join(webDir, 'src', 'main.js')],
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  outdir: webDir,
  entryNames: 'app',
  assetNames: 'assets/[name]-[hash]',
  sourcemap: false,
  minify,
  legalComments: 'none',
  logLevel: 'info',
  external: ['./fonts/*', './audio/*'],
  loader: { '.json': 'json' },
});

const js = fs.statSync(path.join(webDir, 'app.js'));
const css = fs.statSync(path.join(webDir, 'app.css'));
console.log(`Built Q雀 Android web: app.js ${(js.size / 1024).toFixed(0)} KB, app.css ${(css.size / 1024).toFixed(0)} KB`);
