#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUB = path.join(ROOT, "public");

// Architectural blueprint vector pen + bezier anchor mark
const mark = `
  <rect x="10" y="10" width="44" height="44" rx="10" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="3 3" opacity="0.65"/>
  <path d="M18 44 C18 28, 30 18, 46 18" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round"/>
  <line x1="18" y1="20" x2="44" y2="20" stroke="#93c5fd" stroke-width="1.8" stroke-linecap="round"/>
  <rect x="14" y="40" width="8" height="8" rx="2" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>
  <rect x="42" y="14" width="8" height="8" rx="2" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>
  <circle cx="18" cy="20" r="3" fill="#ffffff"/>
`;

const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0f172a" />
  ${mark}
</svg>`;

const maskableSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#0f172a" />
  <g transform="translate(8 8) scale(0.75)">${mark}</g>
</svg>`;

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.3" fill="#cbd5e1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="#f8fafc"/>
  <rect width="1200" height="630" fill="url(#dots)"/>
  <g transform="translate(76 74)">
    <rect width="72" height="72" rx="16" fill="#0f172a"/>
    <g transform="translate(4 4)">${mark}</g>
    <text x="96" y="48" font-family="Segoe UI, Arial, sans-serif" font-size="36" font-weight="800" fill="#0f172a">VectorIcons</text>
  </g>
  <text x="1124" y="120" text-anchor="end" font-family="Consolas, monospace" font-size="22" font-weight="700" fill="#2563eb">icons.codelove.in</text>
  <text x="76" y="264" font-family="Segoe UI, Arial, sans-serif" font-size="60" font-weight="800" fill="#0f172a" letter-spacing="-1.5">3,220+ Free SVG Icons,</text>
  <text x="76" y="338" font-family="Segoe UI, Arial, sans-serif" font-size="60" font-weight="800" fill="#2563eb" letter-spacing="-1.5">CSS Loaders &amp; UI Blocks</text>
  <text x="76" y="406" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="500" fill="#475569">Copy as SVG · React JSX · Vue · Tailwind HTML · PNG Export &amp; Live SVG Optimizer</text>
  <g transform="translate(76 474)">
    <rect width="248" height="62" rx="14" fill="#2563eb"/>
    <text x="124" y="39" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="700" fill="#ffffff">2,500+ SVG Icons</text>
    <rect x="270" width="268" height="62" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
    <text x="404" y="39" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="700" fill="#0f172a">360+ CSS Loaders</text>
    <rect x="560" width="286" height="62" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
    <text x="703" y="39" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="700" fill="#0f172a">360+ UI Components</text>
  </g>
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
console.log("Generated icons-codelove branding icons & OG image");
