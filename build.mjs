/**
 * 打包插件：esbuild 打成单文件 IIFE（Roche 插件规范：不用 npm 运行时、不用构建工具运行）。
 * 复用 focus-companion 的 esbuild，本仓库不装依赖。
 */
import { readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(join(here, 'package.json'), 'utf8'));

const FALLBACK = 'C:/Users/admin/Desktop/roche-新/focus-companion/node_modules/esbuild/lib/main.js';

async function loadEsbuild() {
  try {
    return await import('esbuild');
  } catch (error) {
    if (existsSync(FALLBACK)) {
      return await import(pathToFileURL(FALLBACK).href);
    }
    throw new Error('找不到 esbuild：请在本目录 npm i -D esbuild，或保留 fallback 路径');
  }
}

const esbuild = await loadEsbuild();

const result = await esbuild.build({
  entryPoints: [join(here, 'src', 'main.js')],
  bundle: true,
  format: 'iife',
  target: 'es2020',
  outfile: join(here, 'plugin.js'),
  charset: 'utf8',
  minify: false,
  sourcemap: false,
  define: { __VERSION__: JSON.stringify(pkg.version) },
  logLevel: 'warning'
});

if (result.errors.length) {
  console.error(result.errors);
  process.exit(1);
}

const manifestPath = join(here, 'manifest.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
manifest.version = pkg.version;
writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

const size = statSync(join(here, 'plugin.js')).size;
console.log(`built plugin.js ${(size / 1024).toFixed(1)} KB  v${pkg.version}`);
