#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ICONS_DIR = path.join(ROOT, "node_modules", "lucide-react", "dist", "esm", "icons");
const OUT_FILE = path.join(ROOT, "src", "data", "lucide-icons.json");

const CATEGORY_RULES = [
  ["arrows", /^(arrow|chevron|chevrons|move|corner|undo|redo|refresh|rotate|repeat|shuffle|expand|shrink|maximize|minimize|trending|git-branch|git-merge|arrow-up-down)/],
  ["media", /^(play|pause|stop|skip|volume|mic|video|camera|film|music|disc|radio|speaker|headphones|tv|airplay|cast|clapperboard|podcast|voicemail|audio)/],
  ["files", /^(file|folder|archive|clipboard|copy|scissors|save|download|upload|hard-drive|paperclip|book|notebook|newspaper|sticky-note|sheet|receipt)/],
  ["code", /^(code|terminal|braces|brackets|bug|cpu|database|server|git|webhook|binary|regex|command|blocks|box|boxes|package|puzzle|workflow|api|layers|component|square-code)/],
  ["commerce", /^(shopping|cart|bag|credit-card|wallet|banknote|coins|dollar|euro|pound|indian-rupee|percent|tag|tags|ticket|store|badge-dollar|gem|gift|package-check)/],
  ["communication", /^(mail|inbox|send|message|messages|phone|at-sign|bell|megaphone|rss|share|hash|globe|link|unlink|qr-code|scan|wifi|bluetooth|signal)/],
  ["charts", /^(bar-chart|chart|line-chart|pie-chart|activity|gauge|trending|radar|sigma|calculator|percent|table|kanban|gantt|sliders)/],
  ["devices", /^(monitor|laptop|smartphone|tablet|watch|keyboard|mouse|printer|router|usb|battery|plug|power|flashlight|lamp|lightbulb|fan|gamepad)/],
  ["design", /^(pen|pencil|brush|palette|pipette|eraser|crop|wand|sparkles|contrast|sun-moon|blend|circle|square|triangle|hexagon|octagon|pentagon|diamond|star|shapes|ruler|compass)/],
  ["users", /^(user|users|contact|smile|frown|meh|laugh|angry|heart|thumbs|hand|eye|lock|unlock|key|shield|fingerprint|scan-face|award|crown|trophy|medal)/],
  ["weather", /^(sun|moon|cloud|rain|snow|wind|flame|droplet|waves|zap|tornado|umbrella|thermometer|sprout|leaf|tree|flower|mountain|feather|bird|fish|cat|dog)/],
  ["travel", /^(map|pin|navigation|compass|plane|car|bus|train|bike|ship|anchor|rocket|flag|building|home|house|warehouse|hotel|tent|luggage|clock|timer|calendar|watch)/],
  ["health", /^(heart-pulse|stethoscope|pill|syringe|bandage|microscope|dna|atom|flask|test-tube|brain|bone|accessibility|cross|hospital|ambulance)/],
  ["typography", /^(type|align|bold|italic|underline|strikethrough|heading|list|indent|outdent|quote|pilcrow|subscript|superscript|font|case|text|pilcrow|wrap)/],
];

function classify(name) {
  for (const [cat, re] of CATEGORY_RULES) {
    if (re.test(name)) return cat;
  }
  return "interface";
}

function toTitle(slug) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

const files = fs
  .readdirSync(ICONS_DIR)
  .filter((f) => f.endsWith(".mjs") && !f.endsWith(".map"))
  .sort();

const seen = new Set();
const icons = [];

for (const file of files) {
  const src = fs.readFileSync(path.join(ICONS_DIR, file), "utf8");
  const slug = file.replace(/\.mjs$/, "");
  if (seen.has(slug)) continue;
  const startIdx = src.indexOf("node:");
  if (startIdx === -1) continue;
  const arrStart = src.indexOf("[", startIdx);
  if (arrStart === -1) continue;
  let depth = 0;
  let inStr = false;
  let quote = "";
  let arrEnd = -1;
  for (let i = arrStart; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      if (ch === "\\" ) { i++; continue; }
      if (ch === quote) inStr = false;
    } else {
      if (ch === '"' || ch === "'") { inStr = true; quote = ch; }
      else if (ch === "[") depth++;
      else if (ch === "]") {
        depth--;
        if (depth === 0) { arrEnd = i; break; }
      }
    }
  }
  if (arrEnd === -1) continue;
  let nodes;
  try {
    const jsonText = src
      .slice(arrStart, arrEnd + 1)
      .replace(/([{,]\s*)([a-zA-Z_][a-zA-Z0-9_-]*)\s*:/g, '$1"$2":');
    nodes = JSON.parse(jsonText);
  } catch {
    continue;
  }
  if (!Array.isArray(nodes) || nodes.length === 0) continue;
  const compactNodes = nodes.map(([tag, attrs]) => {
    const clean = {};
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k !== "key") clean[k] = v;
    }
    return [tag, clean];
  });
  seen.add(slug);
  icons.push({
    s: slug,
    n: toTitle(slug),
    c: classify(slug),
    g: compactNodes,
  });
}

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, JSON.stringify(icons));
const kb = Math.round(fs.statSync(OUT_FILE).size / 1024);
console.log(`Extracted ${icons.length} unique Lucide SVG icons -> ${OUT_FILE} (${kb} KB)`);
