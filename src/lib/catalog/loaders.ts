import type { LoaderAsset } from "./types";

interface LoaderFamily {
  id: string;
  title: string;
  html: (count: number) => string;
  css: (opts: { cls: string; stroke: number; gap: number; radius: number; count: number; timing: string }) => string;
}

const COLORS = [
  { name: "Cobalt", hex: "#2563eb" },
  { name: "Obsidian", hex: "#0f172a" },
  { name: "Emerald", hex: "#059669" },
  { name: "Amber", hex: "#d97706" },
  { name: "Violet", hex: "#7c3aed" },
  { name: "Rose", hex: "#e11d48" },
] as const;

const SPEEDS = [
  { name: "Snappy", val: 0.65, timing: "cubic-bezier(.4,0,.2,1)" },
  { name: "Smooth", val: 0.9, timing: "ease-in-out" },
  { name: "Steady", val: 1.2, timing: "linear" },
  { name: "Calm", val: 1.5, timing: "ease-out" },
  { name: "Heavy", val: 1.85, timing: "cubic-bezier(.65,0,.35,1)" },
] as const;

const FAMILIES: LoaderFamily[] = [
  {
    id: "ring-arc",
    title: "Ring Arc Spinner",
    html: () => `<span class="vi-loader-el"></span>`,
    css: ({ cls, stroke, timing }) =>
      `.${cls}{display:inline-block;width:var(--s,36px);height:var(--s,36px);border:${stroke}px solid rgba(148,163,184,.25);border-top-color:var(--c,#2563eb);border-radius:50%;animation:vi-spin var(--d,1s) ${timing} infinite}@keyframes vi-spin{to{transform:rotate(360deg)}}`,
  },
  {
    id: "dual-ring",
    title: "Dual Counter Ring",
    html: () => `<span class="vi-loader-el"></span>`,
    css: ({ cls, stroke, timing }) =>
      `.${cls}{position:relative;display:inline-block;width:var(--s,36px);height:var(--s,36px);border-radius:50%;border:${stroke}px solid transparent;border-top-color:var(--c,#2563eb);border-bottom-color:var(--c,#2563eb);animation:vi-spin var(--d,1s) ${timing} infinite}.${cls}::after{content:"";position:absolute;inset:4px;border-radius:50%;border:${Math.max(2, stroke - 1)}px solid transparent;border-left-color:var(--c,#2563eb);opacity:.45;animation:vi-spin-rev calc(var(--d,1s)*.7) linear infinite}@keyframes vi-spin{to{transform:rotate(360deg)}}@keyframes vi-spin-rev{to{transform:rotate(-360deg)}}`,
  },
  {
    id: "pulse-dots",
    title: "Pulse Dots Triad",
    html: () => `<span class="vi-loader-el"><i></i><i></i><i></i></span>`,
    css: ({ cls, gap, timing }) =>
      `.${cls}{display:inline-flex;align-items:center;gap:${gap}px}.${cls} i{width:calc(var(--s,36px)*.24);height:calc(var(--s,36px)*.24);border-radius:999px;background:var(--c,#2563eb);animation:vi-pulse var(--d,1s) ${timing} infinite}.${cls} i:nth-child(2){animation-delay:.16s}.${cls} i:nth-child(3){animation-delay:.32s}@keyframes vi-pulse{0%,80%,100%{transform:scale(.45);opacity:.35}40%{transform:scale(1);opacity:1}}`,
  },
  {
    id: "wave-bars",
    title: "Equalizer Wave Bars",
    html: () => `<span class="vi-loader-el"><i></i><i></i><i></i><i></i></span>`,
    css: ({ cls, gap, radius, timing }) =>
      `.${cls}{display:inline-flex;align-items:center;gap:${Math.max(2, gap - 1)}px;height:var(--s,36px)}.${cls} i{width:max(3px,calc(var(--s,36px)*.14));height:36%;border-radius:${radius}px;background:var(--c,#2563eb);animation:vi-bar var(--d,1s) ${timing} infinite}.${cls} i:nth-child(2){animation-delay:.12s}.${cls} i:nth-child(3){animation-delay:.24s}.${cls} i:nth-child(4){animation-delay:.36s}@keyframes vi-bar{0%,100%{height:30%;opacity:.45}50%{height:100%;opacity:1}}`,
  },
  {
    id: "radar-ripple",
    title: "Radar Beacon Ripple",
    html: () => `<span class="vi-loader-el"><i></i><i></i></span>`,
    css: ({ cls, stroke, timing }) =>
      `.${cls}{position:relative;display:inline-block;width:var(--s,36px);height:var(--s,36px)}.${cls} i{position:absolute;inset:0;border-radius:50%;border:${stroke}px solid var(--c,#2563eb);opacity:0;animation:vi-ripple var(--d,1.2s) ${timing} infinite}.${cls} i:nth-child(2){animation-delay:calc(var(--d,1.2s)*-.5)}@keyframes vi-ripple{0%{transform:scale(.2);opacity:.95}100%{transform:scale(1);opacity:0}}`,
  },
  {
    id: "orbit-pair",
    title: "Orbital Satellite Pair",
    html: () => `<span class="vi-loader-el"><i></i><i></i></span>`,
    css: ({ cls, timing }) =>
      `.${cls}{position:relative;display:inline-block;width:var(--s,36px);height:var(--s,36px);animation:vi-spin var(--d,1.1s) ${timing} infinite}.${cls} i{position:absolute;width:32%;height:32%;border-radius:50%;background:var(--c,#2563eb);top:0;left:34%}.${cls} i:nth-child(2){top:auto;bottom:0;opacity:.45}@keyframes vi-spin{to{transform:rotate(360deg)}}`,
  },
  {
    id: "cube-morph",
    title: "Geometric Flip Square",
    html: () => `<span class="vi-loader-el"></span>`,
    css: ({ cls, radius, timing }) =>
      `.${cls}{display:inline-block;width:calc(var(--s,36px)*.78);height:calc(var(--s,36px)*.78);border-radius:${radius}px;background:var(--c,#2563eb);animation:vi-flip var(--d,1.2s) ${timing} infinite}@keyframes vi-flip{0%{transform:perspective(120px) rotateX(0) rotateY(0)}50%{transform:perspective(120px) rotateX(-180deg) rotateY(0)}100%{transform:perspective(120px) rotateX(-180deg) rotateY(-180deg)}}`,
  },
  {
    id: "bento-grid",
    title: "2x2 Matrix Grid",
    html: () => `<span class="vi-loader-el"><i></i><i></i><i></i><i></i></span>`,
    css: ({ cls, radius, timing }) =>
      `.${cls}{display:inline-grid;grid-template-columns:repeat(2,1fr);gap:3px;width:calc(var(--s,36px)*.82);height:calc(var(--s,36px)*.82)}.${cls} i{border-radius:${Math.min(radius, 4)}px;background:var(--c,#2563eb);animation:vi-grid var(--d,1s) ${timing} infinite}.${cls} i:nth-child(2){animation-delay:.15s}.${cls} i:nth-child(3){animation-delay:.45s}.${cls} i:nth-child(4){animation-delay:.3s}@keyframes vi-grid{0%,100%{opacity:.25;transform:scale(.82)}50%{opacity:1;transform:scale(1)}}`,
  },
  {
    id: "progress-glide",
    title: "Indeterminate Rail Bar",
    html: () => `<span class="vi-loader-el"><i></i></span>`,
    css: ({ cls, timing }) =>
      `.${cls}{position:relative;display:inline-block;width:calc(var(--s,36px)*1.55);height:6px;border-radius:999px;background:rgba(148,163,184,.25);overflow:hidden}.${cls} i{position:absolute;inset-block:0;width:42%;border-radius:999px;background:var(--c,#2563eb);animation:vi-glide var(--d,1.2s) ${timing} infinite}@keyframes vi-glide{0%{left:-45%}100%{left:105%}}`,
  },
  {
    id: "squircle-spin",
    title: "Conic Gradient Halo",
    html: () => `<span class="vi-loader-el"></span>`,
    css: ({ cls, stroke, timing }) =>
      `.${cls}{display:inline-block;width:var(--s,36px);height:var(--s,36px);border-radius:50%;background:radial-gradient(farthest-side,var(--c,#2563eb) 94%,transparent) top/${stroke + 1}px ${stroke + 1}px no-repeat,conic-gradient(transparent 25%,var(--c,#2563eb));-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - ${stroke + 1}px),#000 0);mask:radial-gradient(farthest-side,transparent calc(100% - ${stroke + 1}px),#000 0);animation:vi-spin var(--d,.9s) ${timing} infinite}@keyframes vi-spin{to{transform:rotate(360deg)}}`,
  },
  {
    id: "chase-dots",
    title: "Pendulum Bounce Pair",
    html: () => `<span class="vi-loader-el"><i></i><i></i></span>`,
    css: ({ cls, gap, timing }) =>
      `.${cls}{display:inline-flex;align-items:center;gap:${gap}px;height:var(--s,36px)}.${cls} i{width:calc(var(--s,36px)*.28);height:calc(var(--s,36px)*.28);border-radius:50%;background:var(--c,#2563eb);animation:vi-hop var(--d,.85s) ${timing} infinite alternate}.${cls} i:nth-child(2){animation-delay:calc(var(--d,.85s)*-.5);opacity:.55}@keyframes vi-hop{from{transform:translateY(-6px)}to{transform:translateY(6px)}}`,
  },
  {
    id: "skeleton-card",
    title: "Skeleton Shimmer Pill",
    html: () => `<span class="vi-loader-el"></span>`,
    css: ({ cls, radius }) =>
      `.${cls}{display:inline-block;width:calc(var(--s,36px)*1.6);height:calc(var(--s,36px)*.55);border-radius:${Math.max(4, radius)}px;background:linear-gradient(90deg,rgba(148,163,184,.2) 25%,var(--c,#2563eb) 50%,rgba(148,163,184,.2) 75%);background-size:200% 100%;opacity:.45;animation:vi-shimmer var(--d,1.4s) ease infinite}@keyframes vi-shimmer{from{background-position:200% 0}to{background-position:-200% 0}}`,
  },
  {
    id: "diamond-rotate",
    title: "Diamond Core Spin",
    html: () => `<span class="vi-loader-el"><i></i></span>`,
    css: ({ cls, stroke, timing }) =>
      `.${cls}{position:relative;display:inline-grid;place-items:center;width:var(--s,36px);height:var(--s,36px)}.${cls} i{width:62%;height:62%;border:${stroke}px solid var(--c,#2563eb);border-radius:4px;animation:vi-spin var(--d,1.1s) ${timing} infinite}@keyframes vi-spin{to{transform:rotate(360deg)}}`,
  },
  {
    id: "crosshair-focus",
    title: "Corner Reticle Pulse",
    html: () => `<span class="vi-loader-el"><i></i><i></i></span>`,
    css: ({ cls, stroke, timing }) =>
      `.${cls}{position:relative;display:inline-block;width:var(--s,36px);height:var(--s,36px)}.${cls} i{position:absolute;inset:2px;border:${stroke}px dashed var(--c,#2563eb);border-radius:8px;animation:vi-spin var(--d,1.4s) ${timing} infinite}.${cls} i:nth-child(2){inset:9px;border-style:solid;border-radius:50%;opacity:.55;animation-direction:reverse}@keyframes vi-spin{to{transform:rotate(360deg)}}`,
  },
  {
    id: "stairs-step",
    title: "Escalator Step Bars",
    html: () => `<span class="vi-loader-el"><i></i><i></i><i></i></span>`,
    css: ({ cls, gap, radius, timing }) =>
      `.${cls}{display:inline-flex;align-items:flex-end;gap:${gap}px;height:var(--s,36px)}.${cls} i{width:max(4px,calc(var(--s,36px)*.18));border-radius:${radius}px;background:var(--c,#2563eb);animation:vi-step var(--d,1s) ${timing} infinite}.${cls} i:nth-child(1){height:38%}.${cls} i:nth-child(2){height:66%;animation-delay:.18s}.${cls} i:nth-child(3){height:94%;animation-delay:.36s}@keyframes vi-step{0%,100%{transform:scaleY(.45);opacity:.4}50%{transform:scaleY(1);opacity:1}}`,
  },
  {
    id: "clock-hand",
    title: "Chrono Sweep Dial",
    html: () => `<span class="vi-loader-el"></span>`,
    css: ({ cls, stroke, timing }) =>
      `.${cls}{position:relative;display:inline-block;width:var(--s,36px);height:var(--s,36px);border:${stroke}px solid rgba(148,163,184,.35);border-radius:50%}.${cls}::after{content:"";position:absolute;left:50%;top:18%;width:${Math.max(2, stroke - 1)}px;height:34%;background:var(--c,#2563eb);border-radius:99px;transform-origin:bottom center;transform:translateX(-50%);animation:vi-dial var(--d,1.1s) ${timing} infinite}@keyframes vi-dial{to{transform:translateX(-50%) rotate(360deg)}}`,
  },
];

export const LOADER_ASSETS: LoaderAsset[] = (() => {
  const list: LoaderAsset[] = [];
  let idx = 0;
  for (const fam of FAMILIES) {
    for (const col of COLORS) {
      for (const spd of SPEEDS) {
        idx += 1;
        const stroke = 2 + (idx % 4);
        const gap = 4 + (idx % 5);
        const radius = (idx % 3) * 4 + 2;
        const slug = `loader-${fam.id}-${col.name.toLowerCase()}-${spd.name.toLowerCase()}`;
        const cls = `vild-${idx}`;
        const cssTemplate = fam.css({
          cls,
          stroke,
          gap,
          radius,
          count: 3 + (idx % 2),
          timing: spd.timing,
        });
        list.push({
          kind: "loader",
          slug,
          name: `${col.name} ${fam.title} (${spd.name})`,
          category: "loaders",
          family: fam.title,
          variantLabel: `${spd.val}s · ${stroke}px`,
          html: fam.html(3).replace("vi-loader-el", cls),
          cssTemplate,
          defaultColor: col.hex,
          defaultSpeed: spd.val,
          tags: [fam.id, fam.title.toLowerCase(), col.name.toLowerCase(), spd.name.toLowerCase(), "css loader", "spinner"],
        });
      }
    }
  }
  return list;
})();
