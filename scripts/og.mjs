#!/usr/bin/env node
/**
 * Renders the social card and the raster icons with the real typefaces,
 * using the Chromium that Playwright already ships.
 *
 *   npm run og
 *
 * Outputs are committed to static/, so neither Vercel nor CI needs a browser.
 */

import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const STATIC = path.join(root, 'static');

const ACCENT = '#1466FF';
const INK = '#0E0E0F';
const BONE = '#EDE9E2';

/* --------------------------------------------------------------- the plate
   A still of what the hero canvas animates: one page drawn twice, split down
   a seam. Left of it the rebuild, right of it what the business had. */

function pageSvg(w = 560, h = 400) {
  const th = 26;
  const px = 0;
  const py = th;
  const pw = w;
  const ph = h - th;
  const seam = px + pw * 0.54;

  const rect = (x, y, rw, rh, fill, op = 1) =>
    `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(
      1
    )}" fill="${fill}"${op === 1 ? '' : ` opacity="${op}"`}/>`;

  const dashed = (x, y, rw, rh, extra = '') =>
    `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(
      1
    )}" fill="none" stroke="rgba(14,14,15,0.34)" stroke-width="1" stroke-dasharray="4 4"${extra}/>`;

  /* -- what they had ---------------------------------------------------- */
  const before = [
    `<g transform="rotate(-1 ${px + pw * 0.5} ${py + ph * 0.085})">${dashed(
      px + pw * 0.06,
      py + ph * 0.053,
      pw * 0.88,
      ph * 0.064
    )}</g>`,
    rect(px + pw * 0.07, py + ph * 0.2, pw * 0.52, ph * 0.05, INK, 0.2),
    rect(px + pw * 0.07, py + ph * 0.27, pw * 0.68, ph * 0.05, INK, 0.2),
    ...[0.44, 0.31, 0.5, 0.27, 0.4].map((r, i) =>
      rect(px + pw * 0.07, py + ph * (0.37 + i * 0.032), pw * r, ph * 0.012, INK, 0.14)
    ),
    dashed(px + pw * 0.07, py + ph * 0.55, pw * 0.2, ph * 0.055),
    dashed(px + pw * 0.62, py + ph * 0.19, pw * 0.3, ph * 0.24),
    `<path d="M${(px + pw * 0.62).toFixed(1)} ${(py + ph * 0.19).toFixed(1)} L${(
      px +
      pw * 0.92
    ).toFixed(1)} ${(py + ph * 0.43).toFixed(1)} M${(px + pw * 0.92).toFixed(1)} ${(
      py +
      ph * 0.19
    ).toFixed(1)} L${(px + pw * 0.62).toFixed(1)} ${(py + ph * 0.43).toFixed(1)}"
      stroke="rgba(14,14,15,0.34)" stroke-width="1" fill="none"/>`,
    ...[
      [0.07, 0.7, 0.26, -0.5],
      [0.36, 0.735, 0.3, 0.7],
      [0.63, 0.715, 0.24, -0.45],
    ].map(
      ([cx, cy, cw, rot]) =>
        `<g transform="rotate(${rot} ${(px + pw * cx).toFixed(1)} ${(py + ph * cy).toFixed(
          1
        )})">${dashed(px + pw * cx, py + ph * cy, pw * cw, ph * 0.17)}</g>`
    ),
  ].join('\n    ');

  /* -- the rebuild ------------------------------------------------------ */
  const after = [
    rect(px, py, pw, ph, BONE),
    rect(px + pw * 0.07, py + ph * 0.055, pw * 0.86, ph * 0.058, INK),
    ...[0, 1, 2].map((n) =>
      rect(px + pw * (0.58 + n * 0.09), py + ph * 0.078, pw * 0.055, ph * 0.011, BONE, 0.85)
    ),
    rect(px + pw * 0.1, py + ph * 0.073, pw * 0.07, ph * 0.022, ACCENT),
    rect(px + pw * 0.07, py + ph * 0.2, pw * 0.44, ph * 0.05, INK, 0.92),
    rect(px + pw * 0.07, py + ph * 0.27, pw * 0.32, ph * 0.05, INK, 0.92),
    ...[0, 1, 2].map((i) =>
      rect(
        px + pw * 0.07,
        py + ph * (0.37 + i * 0.036),
        pw * (i === 2 ? 0.3 : 0.42),
        ph * 0.012,
        INK,
        0.34
      )
    ),
    `<rect x="${(px + pw * 0.07).toFixed(1)}" y="${(py + ph * 0.55).toFixed(1)}" width="${(
      pw * 0.22
    ).toFixed(1)}" height="${(ph * 0.058).toFixed(1)}" rx="${(ph * 0.029).toFixed(
      1
    )}" fill="${ACCENT}"/>`,
    rect(px + pw * 0.115, py + ph * 0.573, pw * 0.11, ph * 0.013, BONE, 0.95),
    `<rect x="${(px + pw * 0.62).toFixed(1)}" y="${(py + ph * 0.19).toFixed(1)}" width="${(
      pw * 0.31
    ).toFixed(1)}" height="${(ph * 0.24).toFixed(
      1
    )}" fill="rgba(14,14,15,0.05)" stroke="${INK}" stroke-width="1.4"/>`,
    `<path d="M${(px + pw * 0.657).toFixed(1)} ${(py + ph * 0.363).toFixed(1)}
      L${(px + pw * 0.732).toFixed(1)} ${(py + ph * 0.286).toFixed(1)}
      L${(px + pw * 0.794).toFixed(1)} ${(py + ph * 0.334).toFixed(1)}
      L${(px + pw * 0.862).toFixed(1)} ${(py + ph * 0.252).toFixed(1)}"
      fill="none" stroke="${ACCENT}" stroke-width="1.6"/>`,
    rect(px + pw * 0.657, py + ph * 0.394, pw * 0.155, ph * 0.012, INK, 0.4),
    ...[0, 1, 2].flatMap((c) => {
      const gx = px + pw * (0.07 + c * 0.295);
      const gy = py + ph * 0.7;
      const gw = pw * 0.265;
      return [
        `<rect x="${gx.toFixed(1)}" y="${gy.toFixed(1)}" width="${gw.toFixed(1)}" height="${(
          ph * 0.17
        ).toFixed(1)}" fill="none" stroke="rgba(14,14,15,0.5)" stroke-width="1.2"/>`,
        rect(gx + gw * 0.09, gy + ph * 0.028, gw * 0.5, ph * 0.016, INK, 0.75),
        rect(gx + gw * 0.09, gy + ph * 0.062, gw * 0.72, ph * 0.01, INK, 0.28),
        rect(gx + gw * 0.09, gy + ph * 0.083, gw * 0.55, ph * 0.01, INK, 0.28),
        rect(gx + gw * 0.09, gy + ph * 0.118, gw * 0.28, ph * 0.012, ACCENT),
      ];
    }),
  ].join('\n    ');

  return `<svg viewBox="-2 -2 ${w + 4} ${h + 4}" xmlns="http://www.w3.org/2000/svg">
  <clipPath id="page"><rect x="${px}" y="${py}" width="${pw}" height="${ph}"/></clipPath>
  <clipPath id="rebuilt"><rect x="${px}" y="${py}" width="${(seam - px).toFixed(
    1
  )}" height="${ph}"/></clipPath>

  <g clip-path="url(#page)">
    ${before}
    <g clip-path="url(#rebuilt)">
    ${after}
    </g>
  </g>

  <rect x="0" y="0" width="${w}" height="${h}" rx="8" fill="none" stroke="${INK}" stroke-width="1.6"/>
  <line x1="0" y1="${th}" x2="${w}" y2="${th}" stroke="rgba(14,14,15,0.3)" stroke-width="1"/>
  ${[0, 1, 2]
    .map(
      (d) =>
        `<circle cx="${12 + d * 11}" cy="${th / 2}" r="3.1" fill="rgba(14,14,15,0.32)"/>`
    )
    .join('')}
  <rect x="52" y="${th / 2 - 8}" width="${w - 74}" height="16" rx="8" fill="rgba(14,14,15,0.055)"/>
  <path d="M60 ${th / 2 - 1.2} a2.4 2.4 0 0 1 4.8 0" fill="none" stroke="${ACCENT}" stroke-width="1.3"/>
  <rect x="59.4" y="${th / 2 - 1.2}" width="6" height="5" fill="${ACCENT}"/>
  <text x="72" y="${th / 2 + 3.4}" font-family="Azeret Mono, monospace" font-size="9"
    fill="rgba(14,14,15,0.72)" letter-spacing="0.6">yourbusiness.com</text>

  <line x1="${seam.toFixed(1)}" y1="${py}" x2="${seam.toFixed(1)}" y2="${
    py + ph
  }" stroke="${ACCENT}" stroke-width="1.6"/>
  <rect x="${(seam - 4.5).toFixed(1)}" y="${(py + ph * 0.5 - 13).toFixed(
    1
  )}" width="9" height="26" rx="4.5" fill="${ACCENT}"/>
  <path d="M${(seam - 2).toFixed(1)} ${(py + ph * 0.5 - 3).toFixed(1)} l-2 3 l2 3
           M${(seam + 2).toFixed(1)} ${(py + ph * 0.5 - 3).toFixed(1)} l2 3 l-2 3"
    fill="none" stroke="${BONE}" stroke-width="1.3"/>

  <text x="${(seam - 9).toFixed(1)}" y="${py + 16}" text-anchor="end"
    font-family="Azeret Mono, monospace" font-size="9" fill="rgba(14,14,15,0.5)"
    letter-spacing="1">REBUILT</text>
  <text x="${(seam + 9).toFixed(1)}" y="${py + 16}"
    font-family="Azeret Mono, monospace" font-size="9" fill="rgba(14,14,15,0.34)"
    letter-spacing="1">WHAT THEY HAD</text>
</svg>`;
}

/* ------------------------------------------------------------------- card */

async function fontFace(family, file) {
  const buf = await fs.readFile(path.join(STATIC, 'fonts', file));
  return `@font-face{font-family:'${family}';font-style:normal;font-weight:300 700;
    src:url(data:font/woff2;base64,${buf.toString('base64')}) format('woff2');}`;
}

async function cardHtml() {
  const faces = [
    await fontFace('Space Grotesk', 'space-grotesk-latin.woff2'),
    await fontFace('Azeret Mono', 'azeret-mono-latin.woff2'),
  ].join('\n');

  return `<!doctype html><html><head><meta charset="utf-8"><style>
${faces}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;background:${BONE};color:${INK};
  font-family:'Space Grotesk',sans-serif;overflow:hidden;position:relative;
  -webkit-font-smoothing:antialiased}
.wash{position:absolute;inset:0;
  background-image:linear-gradient(rgba(14,14,15,.05) 1px,transparent 1px),
    linear-gradient(90deg,rgba(14,14,15,.05) 1px,transparent 1px);
  background-size:64px 64px;
  -webkit-mask-image:radial-gradient(120% 90% at 40% 30%,#000 30%,transparent 100%)}
.frame{position:relative;height:100%;display:grid;
  grid-template-columns:1fr 540px;align-items:center;gap:48px;padding:56px 64px 0}
.eyebrow{display:flex;align-items:center;gap:12px;margin-bottom:26px;
  font:500 15px/1 'Azeret Mono',monospace;letter-spacing:.2em;text-transform:uppercase}
.dot{width:10px;height:10px;border-radius:50%;background:${ACCENT}}
h1{font:600 64px/1 'Space Grotesk',sans-serif;letter-spacing:-.04em}
.stop{color:${ACCENT}}
p{margin-top:24px;max-width:27ch;font:300 21px/1.45 'Space Grotesk',sans-serif;color:#3A3835}
.plate{display:flex;align-items:center;justify-content:center;height:100%;padding-bottom:72px}
.plate svg{width:100%;height:auto;display:block}
.strip{position:absolute;left:0;right:0;bottom:0;display:flex;gap:44px;
  padding:20px 64px;background:${ACCENT};border-top:1px solid ${INK};color:${BONE};
  font:500 15px/1 'Azeret Mono',monospace;letter-spacing:.16em;text-transform:uppercase}
.strip span:last-child{margin-left:auto}
</style></head><body>
<div class="wash"></div>
<div class="frame">
  <div>
    <div class="eyebrow"><span class="dot"></span>Ahmed Ramadan — Egypt</div>
    <h1>Web design<br>&amp; development<br>for business<span class="stop">.</span></h1>
    <p>No website, or one that is losing you customers. I replace it.</p>
  </div>
  <div class="plate">${pageSvg()}</div>
</div>
<div class="strip">
  <span>Web Design</span><span>Front-End</span><span>Storefronts</span>
  <span>12 sites live</span>
</div>
</body></html>`;
}

/* ------------------------------------------------------------------- icons
   The mark is a pair of brackets on the ground rule the site draws under
   every heading — the two halves of the job, design and code. */

const iconHtml = (size) => `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0}body{width:${size}px;height:${size}px;overflow:hidden}
svg{display:block;width:${size}px;height:${size}px}
</style></head><body>
<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
  <rect width="64" height="64" fill="${INK}"/>
  <path d="M12 50h40" stroke="${ACCENT}" stroke-width="4" stroke-linecap="round"/>
  <path d="M25 16 13 29l12 13M39 16l12 13-12 13" stroke="${BONE}" stroke-width="5"
    fill="none" stroke-linejoin="round" stroke-linecap="round"/>
</svg></body></html>`;

/* -------------------------------------------------------------------- run */

const browser = await chromium.launch(
  process.env.PLAYWRIGHT_CHROMIUM ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM } : {}
);

async function shot(html, width, height, out) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(STATIC, out), type: 'png' });
  await page.close();
  const { size } = await fs.stat(path.join(STATIC, out));
  console.log(`  ${out} — ${width}×${height}, ${(size / 1024).toFixed(1)} kB`);
}

console.log('rendering social card and icons…');
await shot(await cardHtml(), 1200, 630, 'og.png');
await shot(iconHtml(180), 180, 180, 'apple-touch-icon.png');
await shot(iconHtml(512), 512, 512, 'icon-512.png');
await browser.close();
console.log('done');
