import type { UiComponentAsset } from "./types";

interface PaletteTheme {
  id: string;
  label: string;
  hex: string;
  bgSoft: string;
  border: string;
  text: string;
  twBg: string;
  twSoft: string;
  twBorder: string;
  twText: string;
}

const THEMES: PaletteTheme[] = [
  { id: "cobalt", label: "Cobalt", hex: "#2563eb", bgSoft: "#eff6ff", border: "#bfdbfe", text: "#1d4ed8", twBg: "bg-blue-600", twSoft: "bg-blue-50", twBorder: "border-blue-200", twText: "text-blue-700" },
  { id: "slate", label: "Slate Ink", hex: "#0f172a", bgSoft: "#f1f5f9", border: "#cbd5e1", text: "#0f172a", twBg: "bg-slate-900", twSoft: "bg-slate-100", twBorder: "border-slate-300", twText: "text-slate-900" },
  { id: "emerald", label: "Emerald", hex: "#059669", bgSoft: "#ecfdf5", border: "#a7f3d0", text: "#047857", twBg: "bg-emerald-600", twSoft: "bg-emerald-50", twBorder: "border-emerald-200", twText: "text-emerald-700" },
  { id: "amber", label: "Amber", hex: "#d97706", bgSoft: "#fffbeb", border: "#fde68a", text: "#b45309", twBg: "bg-amber-600", twSoft: "bg-amber-50", twBorder: "border-amber-200", twText: "text-amber-700" },
  { id: "violet", label: "Violet", hex: "#7c3aed", bgSoft: "#f5f3ff", border: "#ddd6fe", text: "#6d28d9", twBg: "bg-violet-600", twSoft: "bg-violet-50", twBorder: "border-violet-200", twText: "text-violet-700" },
  { id: "rose", label: "Rose", hex: "#e11d48", bgSoft: "#fff1f2", border: "#fecdd3", text: "#be123c", twBg: "bg-rose-600", twSoft: "bg-rose-50", twBorder: "border-rose-200", twText: "text-rose-700" },
  { id: "cyan", label: "Cyan", hex: "#0891b2", bgSoft: "#ecfeff", border: "#a5f3fc", text: "#0e7490", twBg: "bg-cyan-600", twSoft: "bg-cyan-50", twBorder: "border-cyan-200", twText: "text-cyan-700" },
  { id: "indigo", label: "Indigo", hex: "#4f46e5", bgSoft: "#eef2ff", border: "#c7d2fe", text: "#4338ca", twBg: "bg-indigo-600", twSoft: "bg-indigo-50", twBorder: "border-indigo-200", twText: "text-indigo-700" },
  { id: "teal", label: "Teal", hex: "#0d9488", bgSoft: "#f0fdfa", border: "#99f6e4", text: "#0f766e", twBg: "bg-teal-600", twSoft: "bg-teal-50", twBorder: "border-teal-200", twText: "text-teal-700" },
  { id: "orange", label: "Orange", hex: "#ea580c", bgSoft: "#fff7ed", border: "#fed7aa", text: "#c2410c", twBg: "bg-orange-600", twSoft: "bg-orange-50", twBorder: "border-orange-200", twText: "text-orange-700" },
];

interface VariantShape {
  id: string;
  label: string;
  radiusPx: string;
  twRadius: string;
  styleKind: "solid" | "soft" | "outline" | "ghost" | "elevated" | "mono";
}

const SHAPES: VariantShape[] = [
  { id: "pill-solid", label: "Pill Solid", radiusPx: "9999px", twRadius: "rounded-full", styleKind: "solid" },
  { id: "rounded-soft", label: "Rounded Soft", radiusPx: "10px", twRadius: "rounded-xl", styleKind: "soft" },
  { id: "sharp-outline", label: "Sharp Outline", radiusPx: "4px", twRadius: "rounded", styleKind: "outline" },
  { id: "glass-card", label: "Minimal Ghost", radiusPx: "12px", twRadius: "rounded-xl", styleKind: "ghost" },
  { id: "elevated", label: "Elevated Surface", radiusPx: "14px", twRadius: "rounded-2xl", styleKind: "elevated" },
  { id: "brutal-mono", label: "Blueprint Crisp", radiusPx: "6px", twRadius: "rounded-md", styleKind: "mono" },
];

interface ComponentBuilder {
  id: string;
  family: string;
  build: (t: PaletteTheme, s: VariantShape) => {
    title: string;
    previewHtml: string;
    tailwindHtml: string;
  };
}

const BUILDERS: ComponentBuilder[] = [
  {
    id: "action-button",
    family: "Buttons & CTAs",
    build: (t, s) => {
      const isSolid = s.styleKind === "solid" || s.styleKind === "elevated";
      const bg = isSolid ? t.hex : s.styleKind === "soft" ? t.bgSoft : "#ffffff";
      const fg = isSolid ? "#ffffff" : t.text;
      const brd = s.styleKind === "mono" ? `2px solid ${t.hex}` : `1px solid ${isSolid ? t.hex : t.border}`;
      const shadow = s.styleKind === "elevated" ? `0 8px 20px -6px ${t.hex}55` : "0 1px 2px rgba(15,23,42,.06)";
      const previewHtml = `<button type="button" style="display:inline-flex;align-items:center;gap:8px;padding:9px 18px;font:600 13px/1.2 system-ui,sans-serif;border-radius:${s.radiusPx};background:${bg};color:${fg};border:${brd};box-shadow:${shadow};cursor:pointer">Deploy Build <span aria-hidden="true">-&gt;</span></button>`;
      const twClass = isSolid ? `${t.twBg} text-white border border-transparent shadow-sm hover:opacity-95` : `${t.twSoft} ${t.twText} border ${t.twBorder} hover:opacity-90`;
      const tailwindHtml = `<button type="button" class="inline-flex items-center gap-2 ${s.twRadius} px-4 py-2 text-xs font-semibold transition ${twClass}">\n  Deploy Build\n  <span aria-hidden="true">-&gt;</span>\n</button>`;
      return { title: `${t.label} ${s.label} Action Button`, previewHtml, tailwindHtml };
    },
  },
  {
    id: "status-badge",
    family: "Status Badges",
    build: (t, s) => {
      const isSolid = s.styleKind === "solid";
      const bg = isSolid ? t.hex : t.bgSoft;
      const fg = isSolid ? "#ffffff" : t.text;
      const dot = isSolid ? "#ffffff" : t.hex;
      const previewHtml = `<span style="display:inline-flex;align-items:center;gap:6px;padding:5px 11px;font:600 11px/1 system-ui,sans-serif;border-radius:${s.radiusPx};background:${bg};color:${fg};border:1px solid ${t.border}"><span style="width:6px;height:6px;border-radius:99px;background:${dot}"></span>Production Live</span>`;
      const tailwindHtml = `<span class="inline-flex items-center gap-1.5 ${s.twRadius} border ${t.twBorder} ${isSolid ? `${t.twBg} text-white` : `${t.twSoft} ${t.twText}`} px-2.5 py-1 text-xs font-semibold">\n  <span class="h-1.5 w-1.5 rounded-full ${isSolid ? "bg-white" : t.twBg}"></span>\n  Production Live\n</span>`;
      return { title: `${t.label} ${s.label} Status Pill`, previewHtml, tailwindHtml };
    },
  },
  {
    id: "kpi-tile",
    family: "KPI Metric Cards",
    build: (t, s) => {
      const previewHtml = `<div style="width:186px;padding:12px 14px;border-radius:${s.radiusPx};background:#ffffff;border:1px solid ${s.styleKind === "mono" ? t.hex : "#e2e8f0"};text-align:left"><div style="font:600 10px/1.2 monospace;color:#64748b;text-transform:uppercase;letter-spacing:.08em">Monthly Views</div><div style="margin-top:6px;display:flex;align-items:baseline;justify-content:space-between"><strong style="font:700 20px/1 system-ui,sans-serif;color:#0f172a">142.8K</strong><span style="font:600 11px/1 system-ui,sans-serif;color:${t.hex}">+24.5%</span></div></div>`;
      const tailwindHtml = `<div class="${s.twRadius} border border-slate-200 bg-white p-4 shadow-xs">\n  <p class="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">Monthly Views</p>\n  <div class="mt-2 flex items-baseline justify-between">\n    <span class="text-xl font-bold text-slate-900">142.8K</span>\n    <span class="text-xs font-semibold ${t.twText}">+24.5%</span>\n  </div>\n</div>`;
      return { title: `${t.label} ${s.label} KPI Stat Tile`, previewHtml, tailwindHtml };
    },
  },
  {
    id: "alert-banner",
    family: "Alert Banners",
    build: (t, s) => {
      const previewHtml = `<div style="width:220px;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:${s.radiusPx};background:${t.bgSoft};border:1px solid ${t.border};text-align:left"><span style="width:8px;height:8px;border-radius:99px;background:${t.hex};flex-shrink:0"></span><div style="font:600 11.5px/1.35 system-ui,sans-serif;color:${t.text}">API deployment verified cleanly.</div></div>`;
      const tailwindHtml = `<div role="status" class="flex items-center gap-3 ${s.twRadius} border ${t.twBorder} ${t.twSoft} px-3.5 py-2.5 text-xs font-medium ${t.twText}">\n  <span class="h-2 w-2 shrink-0 rounded-full ${t.twBg}"></span>\n  <span>API deployment verified cleanly.</span>\n</div>`;
      return { title: `${t.label} ${s.label} Alert Notice`, previewHtml, tailwindHtml };
    },
  },
  {
    id: "search-input",
    family: "Input Groups",
    build: (t, s) => {
      const previewHtml = `<div style="width:210px;display:flex;align-items:center;justify-content:space-between;padding:6px 8px 6px 12px;border-radius:${s.radiusPx};background:#ffffff;border:1.5px solid ${s.styleKind === "solid" ? t.hex : "#cbd5e1"}"><span style="font:500 12px/1 system-ui,sans-serif;color:#64748b">Filter assets...</span><kbd style="padding:3px 6px;border-radius:4px;background:${t.bgSoft};color:${t.text};font:600 10px/1 monospace">Ctrl K</kbd></div>`;
      const tailwindHtml = `<label class="flex items-center justify-between ${s.twRadius} border border-slate-300 bg-white px-3 py-1.5 text-xs focus-within:border-current ${t.twText}">\n  <input type="search" placeholder="Filter assets..." class="w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400" />\n  <kbd class="rounded ${t.twSoft} px-1.5 py-0.5 font-mono text-[10px] font-semibold ${t.twText}">Ctrl K</kbd>\n</label>`;
      return { title: `${t.label} ${s.label} Search Input`, previewHtml, tailwindHtml };
    },
  },
  {
    id: "toggle-switch",
    family: "Toggle Switches",
    build: (t, s) => {
      const previewHtml = `<div style="display:inline-flex;align-items:center;gap:10px;padding:7px 12px;border-radius:${s.radiusPx};background:#ffffff;border:1px solid #e2e8f0"><span style="font:600 12px/1 system-ui,sans-serif;color:#0f172a">Auto Sync</span><span style="display:inline-flex;align-items:center;justify-content:flex-end;width:36px;height:20px;padding:2px;border-radius:999px;background:${t.hex}"><span style="width:16px;height:16px;border-radius:50%;background:#ffffff"></span></span></div>`;
      const tailwindHtml = `<label class="inline-flex cursor-pointer items-center gap-3 ${s.twRadius} border border-slate-200 bg-white px-3 py-2">\n  <span class="text-xs font-semibold text-slate-900">Auto Sync</span>\n  <span class="flex h-5 w-9 items-center justify-end rounded-full ${t.twBg} p-0.5">\n    <span class="h-4 w-4 rounded-full bg-white shadow-xs"></span>\n  </span>\n</label>`;
      return { title: `${t.label} ${s.label} Switch Control`, previewHtml, tailwindHtml };
    },
  },
  {
    id: "progress-meter",
    family: "Progress Bars",
    build: (t, s) => {
      const previewHtml = `<div style="width:205px;padding:10px 12px;border-radius:${s.radiusPx};background:#ffffff;border:1px solid #e2e8f0;text-align:left"><div style="display:flex;justify-content:space-between;font:600 11px/1 system-ui,sans-serif;color:#0f172a"><span>Bundle Budget</span><span style="color:${t.hex}">76%</span></div><div style="margin-top:8px;height:6px;border-radius:99px;background:#e2e8f0;overflow:hidden"><div style="width:76%;height:100%;border-radius:99px;background:${t.hex}"></div></div></div>`;
      const tailwindHtml = `<div class="${s.twRadius} border border-slate-200 bg-white p-3">\n  <div class="flex justify-between text-xs font-semibold text-slate-900">\n    <span>Bundle Budget</span>\n    <span class="${t.twText}">76%</span>\n  </div>\n  <div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">\n    <div class="h-full w-3/4 rounded-full ${t.twBg}"></div>\n  </div>\n</div>`;
      return { title: `${t.label} ${s.label} Progress Bar`, previewHtml, tailwindHtml };
    },
  },
  {
    id: "avatar-chip",
    family: "Avatar & Team Chips",
    build: (t, s) => {
      const previewHtml = `<div style="display:inline-flex;align-items:center;gap:8px;padding:6px 12px 6px 6px;border-radius:${s.radiusPx};background:#ffffff;border:1px solid ${t.border}"><span style="display:grid;place-items:center;width:28px;height:28px;border-radius:999px;background:${t.hex};color:#ffffff;font:700 11px/1 system-ui,sans-serif">CL</span><div style="text-align:left"><div style="font:700 11.5px/1.1 system-ui,sans-serif;color:#0f172a">Design Team</div><div style="font:500 10px/1.2 monospace;color:${t.text}">4 active editors</div></div></div>`;
      const tailwindHtml = `<div class="inline-flex items-center gap-2.5 ${s.twRadius} border ${t.twBorder} bg-white py-1.5 pl-1.5 pr-3">\n  <span class="grid h-7 w-7 place-items-center rounded-full ${t.twBg} text-[11px] font-bold text-white">CL</span>\n  <div>\n    <p class="text-xs font-bold text-slate-900">Design Team</p>\n    <p class="font-mono text-[10px] ${t.twText}">4 active editors</p>\n  </div>\n</div>`;
      return { title: `${t.label} ${s.label} Team Chip`, previewHtml, tailwindHtml };
    },
  },
  {
    id: "pill-tabs",
    family: "Navigation Tabs",
    build: (t, s) => {
      const previewHtml = `<div style="display:inline-flex;gap:4px;padding:4px;border-radius:${s.radiusPx};background:#f1f5f9;border:1px solid #e2e8f0"><span style="padding:5px 11px;border-radius:${s.radiusPx};background:${t.hex};color:#ffffff;font:600 11px/1 system-ui,sans-serif">Preview</span><span style="padding:5px 11px;font:600 11px/1 system-ui,sans-serif;color:#475569">Code</span><span style="padding:5px 11px;font:600 11px/1 system-ui,sans-serif;color:#475569">Tokens</span></div>`;
      const tailwindHtml = `<nav class="inline-flex gap-1 ${s.twRadius} border border-slate-200 bg-slate-100 p-1">\n  <button class="${s.twRadius} ${t.twBg} px-3 py-1 text-xs font-semibold text-white">Preview</button>\n  <button class="${s.twRadius} px-3 py-1 text-xs font-semibold text-slate-600 hover:text-slate-900">Code</button>\n  <button class="${s.twRadius} px-3 py-1 text-xs font-semibold text-slate-600 hover:text-slate-900">Tokens</button>\n</nav>`;
      return { title: `${t.label} ${s.label} Segmented Tabs`, previewHtml, tailwindHtml };
    },
  },
  {
    id: "pricing-badge",
    family: "Pricing Tier Cards",
    build: (t, s) => {
      const previewHtml = `<div style="width:190px;padding:12px 14px;border-radius:${s.radiusPx};background:#ffffff;border:1.5px solid ${t.hex};text-align:left"><span style="display:inline-block;padding:2px 7px;border-radius:99px;background:${t.bgSoft};color:${t.text};font:700 9.5px/1.2 monospace">PRO TIER</span><div style="margin-top:6px;font:800 20px/1 system-ui,sans-serif;color:#0f172a">$19<span style="font:500 11px/1 system-ui,sans-serif;color:#64748b">/mo</span></div></div>`;
      const tailwindHtml = `<div class="${s.twRadius} border-2 ${t.twBorder} bg-white p-4">\n  <span class="inline-block rounded-full ${t.twSoft} px-2 py-0.5 font-mono text-[10px] font-bold ${t.twText}">PRO TIER</span>\n  <p class="mt-2 text-2xl font-extrabold text-slate-900">$19<span class="text-xs font-medium text-slate-500">/mo</span></p>\n</div>`;
      return { title: `${t.label} ${s.label} Pricing Card`, previewHtml, tailwindHtml };
    },
  },
  {
    id: "bento-tile",
    family: "Bento Feature Cards",
    build: (t, s) => {
      const previewHtml = `<div style="width:205px;padding:12px 14px;border-radius:${s.radiusPx};background:${s.styleKind === "soft" ? t.bgSoft : "#ffffff"};border:1px solid ${t.border};text-align:left"><div style="font:700 12.5px/1.2 system-ui,sans-serif;color:#0f172a">Edge Caching</div><div style="margin-top:4px;font:400 11px/1.4 system-ui,sans-serif;color:#475569">Sub-20ms static asset delivery across regions.</div></div>`;
      const tailwindHtml = `<article class="${s.twRadius} border ${t.twBorder} bg-white p-4">\n  <h3 class="text-sm font-bold text-slate-900">Edge Caching</h3>\n  <p class="mt-1 text-xs leading-relaxed text-slate-600">Sub-20ms static asset delivery across regions.</p>\n</article>`;
      return { title: `${t.label} ${s.label} Feature Tile`, previewHtml, tailwindHtml };
    },
  },
  {
    id: "breadcrumb-bar",
    family: "Breadcrumb Trails",
    build: (t, s) => {
      const previewHtml = `<nav style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:${s.radiusPx};background:#ffffff;border:1px solid #e2e8f0;font:600 11.5px/1 system-ui,sans-serif;color:#64748b"><span>Docs</span><span>/</span><span>UI</span><span>/</span><span style="color:${t.hex}">Buttons</span></nav>`;
      const tailwindHtml = `<nav aria-label="Breadcrumb" class="inline-flex items-center gap-2 ${s.twRadius} border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500">\n  <a href="#">Docs</a><span>/</span><a href="#">UI</a><span>/</span><span class="font-semibold ${t.twText}">Buttons</span>\n</nav>`;
      return { title: `${t.label} ${s.label} Breadcrumb`, previewHtml, tailwindHtml };
    },
  },
  {
    id: "kbd-shortcut",
    family: "Shortcut & Tag Chips",
    build: (t, s) => {
      const previewHtml = `<div style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:${s.radiusPx};background:${t.bgSoft};border:1px solid ${t.border};font:600 11px/1 monospace;color:${t.text}"><span>CMD</span><span>+</span><span>SHIFT</span><span>+</span><span>P</span></div>`;
      const tailwindHtml = `<kbd class="inline-flex items-center gap-1.5 ${s.twRadius} border ${t.twBorder} ${t.twSoft} px-2.5 py-1 font-mono text-[11px] font-semibold ${t.twText}">\n  CMD + SHIFT + P\n</kbd>`;
      return { title: `${t.label} ${s.label} Shortcut Key`, previewHtml, tailwindHtml };
    },
  },
  {
    id: "empty-state",
    family: "Empty States",
    build: (t, s) => {
      const previewHtml = `<div style="width:205px;padding:12px 14px;border-radius:${s.radiusPx};background:#ffffff;border:1.5px dashed ${t.border};text-align:center"><div style="font:700 12px/1.2 system-ui,sans-serif;color:#0f172a">No saved collections</div><div style="margin-top:4px;font:500 10.5px/1.3 system-ui,sans-serif;color:${t.hex}">+ Create New Folder</div></div>`;
      const tailwindHtml = `<div class="${s.twRadius} border-2 border-dashed ${t.twBorder} bg-white p-6 text-center">\n  <p class="text-sm font-bold text-slate-900">No saved collections</p>\n  <button class="mt-2 text-xs font-semibold ${t.twText}">+ Create New Folder</button>\n</div>`;
      return { title: `${t.label} ${s.label} Empty State`, previewHtml, tailwindHtml };
    },
  },
];

function toReactJsx(html: string): string {
  return html.replace(/\bclass="/g, 'className="').replace(/\bfor="/g, 'htmlFor="');
}

export const COMPONENT_ASSETS: UiComponentAsset[] = (() => {
  const list: UiComponentAsset[] = [];
  for (const b of BUILDERS) {
    for (const theme of THEMES) {
      for (const shape of SHAPES) {
        const res = b.build(theme, shape);
        list.push({
          kind: "component",
          slug: `ui-${b.id}-${theme.id}-${shape.id}`,
          name: res.title,
          category: "components",
          family: b.family,
          accent: theme.hex,
          previewHtml: res.previewHtml,
          tailwindHtml: res.tailwindHtml,
          reactJsx: `export function Component() {\n  return (\n    ${toReactJsx(res.tailwindHtml).replace(/\n/g, "\n    ")}\n  );\n}`,
          tags: [b.id, b.family.toLowerCase(), theme.id, shape.id, "tailwind", "ui component", "react"],
        });
      }
    }
  }
  return list;
})();
