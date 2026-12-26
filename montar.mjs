// monta o site em dist/: junta e comprime o JavaScript e enxuga o CSS da página
import { build } from 'esbuild';
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

mkdirSync('dist', { recursive: true });
cpSync('public', 'dist', { recursive: true });

// a maquete (three.js) fica num arquivo próprio, baixado só depois do primeiro gesto
await build({
  entryPoints: ['src/site.js'], outdir: 'dist/js', bundle: true, splitting: true, format: 'esm',
  minify: true, target: 'es2022', legalComments: 'eof', chunkNames: '[name]', logLevel: 'info',
});

const html = readFileSync('src/index.html', 'utf8').replace(/(<style>)(.*?)(<\/style>)/gs,
  (_, a, css, b) => a + css.replace(/\/\*.*?\*\//gs, '').replace(/\s*\n\s*/g, '') + b);
writeFileSync('dist/index.html', html);
