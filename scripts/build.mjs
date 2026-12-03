/**
 * Build de production : bundle ES modules minifié + code-splitting.
 * main.js → assets/js/app.js ; hero3d.js (Three.js) → chunk chargé à la demande.
 *   npm run build        → build unique
 *   npm run watch        → rebuild à chaque modification
 */
import * as esbuild from 'esbuild';
import { rm } from 'node:fs/promises';

const watch = process.argv.includes('--watch');
await rm('assets/js', { recursive: true, force: true });

const options = {
  entryPoints: { app: 'src/js/main.js' },
  outdir: 'assets/js',
  bundle: true,
  splitting: true,
  format: 'esm',
  target: ['es2020', 'chrome100', 'safari15', 'firefox100'],
  minify: !watch,
  sourcemap: watch ? 'inline' : false,
  chunkNames: 'chunks/[name]-[hash]',
  legalComments: 'eof',
  logLevel: 'info',
};

if (watch) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
} else {
  await esbuild.build(options);
}
