import { build, context } from 'esbuild';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const watch = process.argv.includes('--watch');

const options = {
  entryPoints: [path.join(root, 'src/main.js')],
  bundle: true,
  format: 'esm',
  target: ['es2022'],
  outfile: path.join(root, 'public/app.js'),
  sourcemap: false,
  minify: !process.argv.includes('--no-minify'),
  legalComments: 'none',
  logLevel: 'info',
  external: ['/fonts/*', './fonts/*'],
  loader: {
    '.woff2': 'file',
    '.png': 'file',
    '.svg': 'file',
  },
};

if (watch) {
  const ctx = await context(options);
  await ctx.watch();
  console.log('Watching src/…');
} else {
  await build(options);
  console.log('Built public/app.js and public/app.css');
}
