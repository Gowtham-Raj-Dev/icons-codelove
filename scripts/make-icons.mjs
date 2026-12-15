#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUB = path.join(ROOT, "public");

// Same mark as the header logo (src/components/Logo.tsx): blue → violet tile + white vector nib
const mark = `
  <defs>
    <linearGradient id="viBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#4f8cff"/>
      <stop offset="100%" stop-color="#8b5cf6"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#viBg)"/>
  <path d="M32 13 L50 31 L42 48 L22 48 L14 31 Z" fill="#ffffff"/>
  <line x1="32" y1="13" x2="32" y2="33" stroke="#3b2a8f" stroke-width="3.6" stroke-linecap="round"/>
  <circle cx="32" cy="34" r="4.5" fill="#6d73fb"/>
  <rect x="20" y="49" width="24" height="5" rx="2.5" fill="#c7d2fe"/>
`;

const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${mark}</svg>`;

const maskableSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#07070b"/>
  <g transform="translate(8 8) scale(0.75)">${mark}</g>
</svg>`;

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="ogGlowA" cx="0.1" cy="0" r="0.8"><stop offset="0" stop-color="#4f8cff" stop-opacity="0.28"/><stop offset="1" stop-color="#4f8cff" stop-opacity="0"/></radialGradient>
    <radialGradient id="ogGlowB" cx="0.95" cy="0.05" r="0.7"><stop offset="0" stop-color="#8b5cf6" stop-opacity="0.26"/><stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/></radialGradient>
    <linearGradient id="ogText" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7fa9ff"/><stop offset="1" stop-color="#a78bfa"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#07070b"/>
  <rect width="1200" height="630" fill="url(#ogGlowA)"/>
  <rect width="1200" height="630" fill="url(#ogGlowB)"/>
  <g transform="translate(76 74)">
    <g transform="scale(1.15)">${mark}</g>
    <text x="98" y="50" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="800" fill="#ededf3">VectorIcons</text>
  </g>
  <text x="1124" y="122" text-anchor="end" font-family="Consolas, monospace" font-size="22" font-weight="700" fill="#a0a0b2">icons.codelove.in</text>
  <text x="76" y="274" font-family="Segoe UI, Arial, sans-serif" font-size="60" font-weight="800" fill="#ededf3" letter-spacing="-1.5">4,100+ Free SVG Icons,</text>
  <text x="76" y="346" font-family="Segoe UI, Arial, sans-serif" font-size="60" font-weight="800" fill="url(#ogText)" letter-spacing="-1.5">CSS Loaders &amp; UI Blocks</text>
  <text x="76" y="414" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="500" fill="#a0a0b2">6 live styles · Copy SVG, React JSX, CSS &amp; PNG · MIT &amp; CC0</text>
</svg>`;

function ico(pngs) {
  const head = Buffer.alloc(6 + pngs.length * 16);
  head.writeUInt16LE(0, 0);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(pngs.length, 4);
  let offset = head.length;
  pngs.forEach(({ size, buf }, i) => {
    const o = 6 + i * 16;
    head.writeUInt8(size >= 256 ? 0 : size, o);
    head.writeUInt8(size >= 256 ? 0 : size, o + 1);
    head.writeUInt8(0, o + 2);
    head.writeUInt8(0, o + 3);
    head.writeUInt16LE(1, o + 4);
    head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(buf.length, o + 8);
    head.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  return Buffer.concat([head, ...pngs.map((p) => p.buf)]);
}

const png = (svg, size) => sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

fs.mkdirSync(path.join(PUB, "icons"), { recursive: true });
fs.writeFileSync(path.join(PUB, "icon.svg"), iconSvg);
fs.writeFileSync(path.join(PUB, "favicon.ico"), ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await png(iconSvg, size) })))));
fs.writeFileSync(path.join(PUB, "apple-icon.png"), await png(maskableSvg, 180));
fs.writeFileSync(path.join(PUB, "icons", "icon-192.png"), await png(iconSvg, 192));
fs.writeFileSync(path.join(PUB, "icons", "icon-512.png"), await png(iconSvg, 512));
fs.writeFileSync(path.join(PUB, "icons", "icon-maskable-512.png"), await png(maskableSvg, 512));
fs.writeFileSync(path.join(PUB, "og-image.png"), await sharp(Buffer.from(ogSvg)).png({ compressionLevel: 9 }).toBuffer());
console.log("Updated sharp VectorIcons favicons & OG");
