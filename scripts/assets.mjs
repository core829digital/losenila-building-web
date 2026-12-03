/**
 * Génère les visuels dérivés (nécessite le serveur local : npm run dev) :
 *   assets/img/og-image.jpg        1200×630 — partage Facebook / WhatsApp / LinkedIn
 *   assets/img/apple-touch-icon.png 180×180
 * Usage : npm run dev   (autre terminal)   puis   npm run assets
 */
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = process.env.SITE_URL || 'http://localhost:5173/';

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });

// 1. Rendu réel du modèle 3D (pignon à gradins flamand, structure n°2)
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await page.goto(`${BASE}?lang=fr`, { waitUntil: 'networkidle' });
await page.waitForFunction(() => document.querySelector('[data-hud-index]')?.textContent.startsWith('02'), null, { timeout: 60000 });
await page.waitForTimeout(3200);
await page.addStyleTag({ content: '.hero__hud,.hero__corner{display:none!important}' });
const render = (await page.locator('[data-hero-canvas]').screenshot({ omitBackground: true })).toString('base64');

const mark = await readFile(new URL('../assets/img/logo-mark.svg', import.meta.url), 'utf8');
const font = (await readFile(new URL('../assets/fonts/inter-tight-latin-wght-normal.woff2', import.meta.url))).toString('base64');
const serif = (await readFile(new URL('../assets/fonts/instrument-serif-latin-400-italic.woff2', import.meta.url))).toString('base64');

const og = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await og.setContent(`<!doctype html><html><head><style>
@font-face{font-family:IT;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900}
@font-face{font-family:IS;font-style:italic;src:url(data:font/woff2;base64,${serif}) format('woff2')}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#0b0b0d;color:#edeae4;font-family:IT;position:relative}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px);background-size:60px 60px;-webkit-mask-image:radial-gradient(ellipse 70% 80% at 70% 40%,#000 20%,transparent 75%)}
.glow{position:absolute;width:700px;height:700px;right:-160px;top:-120px;background:radial-gradient(circle,rgba(226,112,58,.35),transparent 65%);filter:blur(40px)}
.render{position:absolute;right:-70px;top:-10px;height:650px;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 30%),linear-gradient(0deg,transparent 0,#000 15%);-webkit-mask-composite:source-in}
.copy{position:absolute;left:72px;top:72px;bottom:72px;width:620px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:14px}.brand svg{width:46px;height:46px}
.brand b{display:block;font-size:26px;letter-spacing:-.02em;line-height:1}.brand small{display:block;margin-top:6px;font-size:12px;letter-spacing:.34em;color:#a3a09a;font-weight:600}
h1{margin-top:auto;font-size:72px;line-height:.98;letter-spacing:-.05em;font-weight:600}
h1 em{font-family:IS;font-weight:400;letter-spacing:-.01em;background:linear-gradient(100deg,#f59a63,#e2703a 60%,#ffc39b);-webkit-background-clip:text;color:transparent;padding-right:.06em}
p{margin-top:26px;font-size:22px;color:#a3a09a;letter-spacing:-.01em}
.pill{display:inline-flex;align-self:flex-start;margin-top:30px;padding:12px 22px;border-radius:999px;background:linear-gradient(180deg,#f3925c,#e2703a 55%,#d65d28);color:#180b04;font-weight:650;font-size:20px}
</style></head><body><div class="grid"></div><div class="glow"></div>
<img class="render" src="data:image/png;base64,${render}">
<div class="copy"><div class="brand">${mark}<span><b>Losenila</b><small>BUILDING</small></span></div>
<h1>Rénover avec précision.<br>Restaurer avec <em>caractère.</em></h1>
<p>Rénovation &amp; restauration · Bruxelles &amp; Brabant</p><span class="pill">Visite &amp; devis gratuits</span></div></body></html>`);
await og.waitForTimeout(400);
await og.screenshot({ path: 'assets/img/og-image.jpg', type: 'jpeg', quality: 88 });

// 2. Apple touch icon
const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
const fav = await readFile(new URL('../assets/img/favicon.svg', import.meta.url), 'utf8');
await icon.setContent(`<html><body style="margin:0;background:#0e0f11">${fav.replace('<svg ', '<svg width="180" height="180" ')}</body></html>`);
await icon.screenshot({ path: 'assets/img/apple-touch-icon.png' });

await browser.close();
console.log('✓ og-image.jpg + apple-touch-icon.png');
