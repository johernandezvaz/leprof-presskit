/**
 * Genera public/og.jpg (1200×630, < 300 KB) a partir de scripts/og/template.html.
 * Uso: node scripts/og/build-og.mjs
 * Sin dependencias nuevas: captura con Chrome headless (Edge en Windows no escribe la captura) y comprime con sharp (ya viene con Astro).
 * Ruta del navegador configurable con la variable BROWSER.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(fileURLToPath(import.meta.url), '../../..');
const template = join(root, 'scripts/og/template.html');
const out = join(root, 'public/og.jpg');
const MAX_BYTES = 300 * 1024;

const candidates = [
  process.env.BROWSER,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) throw new Error('No se encontró Chrome. Define BROWSER con la ruta del ejecutable.');

const tmp = mkdtempSync(join(tmpdir(), 'og-'));
const png = join(tmp, 'og.png');
try {
  execFileSync(browser, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--force-device-scale-factor=1',
    '--window-size=1200,630',
    '--virtual-time-budget=10000',
    `--user-data-dir=${join(tmp, 'profile')}`,
    `--screenshot=${png}`,
    pathToFileURL(template).href,
  ], { stdio: 'ignore' });

  const meta = await sharp(png).metadata();
  if (meta.width !== 1200 || meta.height !== 630) {
    throw new Error(`La captura salió de ${meta.width}×${meta.height}, se esperaba 1200×630.`);
  }

  for (const quality of [86, 82, 78, 74, 70]) {
    await sharp(png).jpeg({ quality, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(out);
    const size = statSync(out).size;
    if (size <= MAX_BYTES) {
      console.log(`public/og.jpg: 1200×630, ${Math.round(size / 1024)} KB (calidad ${quality})`);
      break;
    }
  }
  if (statSync(out).size > MAX_BYTES) throw new Error('No se pudo bajar de 300 KB.');
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
