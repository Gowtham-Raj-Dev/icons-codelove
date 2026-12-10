import type { CustomPackIconAsset } from "./types";

const PALETTES: { name: string; c1: string; c2: string }[] = [
  { name: "Cobalt", c1: "#2563eb", c2: "#38bdf8" },
  { name: "Emerald", c1: "#059669", c2: "#34d399" },
  { name: "Violet", c1: "#7c3aed", c2: "#c084fc" },
  { name: "Amber", c1: "#d97706", c2: "#fbbf24" },
  { name: "Rose", c1: "#e11d48", c2: "#fb7185" },
  { name: "Indigo", c1: "#4f46e5", c2: "#818cf8" },
  { name: "Cyan", c1: "#0891b2", c2: "#22d3ee" },
  { name: "Orange", c1: "#ea580c", c2: "#fb923c" },
  { name: "Slate", c1: "#0f172a", c2: "#64748b" },
  { name: "Teal", c1: "#0d9488", c2: "#2dd4bf" },
];

interface MotifSpec {
  id: string;
  label: string;
  duotone: (c1: string, c2: string) => string;
  solid: (c1: string) => string;
  isometric: (c1: string, c2: string) => string;
  gradient: (c1: string, c2: string, uid: string) => string;
  geometric: (c1: string, c2: string) => string;
  pixel: (c1: string, c2: string) => string;
}

const MOTIFS: MotifSpec[] = [
  {
    id: "vault",
    label: "Shield Vault",
    duotone: (c1, c2) =>
      `<path d="M12 2L4 5.5v6.2c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2z" fill="${c2}" fill-opacity="0.28" stroke="${c1}" stroke-width="1.8"/><path d="M9 12l2 2 4-4" fill="none" stroke="${c1}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
    solid: (c1) =>
      `<path d="M12 2L4 5.5v6.2c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2zm-1 13.4l-3.2-3.2 1.4-1.4 1.8 1.8 3.8-3.8 1.4 1.4-5.2 5.2z" fill="${c1}"/>`,
    isometric: (c1, c2) =>
      `<polygon points="16,3 28,9.5 16,16 4,9.5" fill="${c2}"/><polygon points="4,9.5 16,16 16,29 4,22.5" fill="${c1}" opacity="0.82"/><polygon points="16,16 28,9.5 28,22.5 16,29" fill="${c1}"/>`,
    gradient: (c1, c2, uid) =>
      `<defs><linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="8" fill="url(#${uid})"/><path d="M16 8l-6 2.7v4.8c0 4 2.5 7.4 6 8.5 3.5-1.1 6-4.5 6-8.5v-4.8L16 8z" fill="#ffffff" fill-opacity="0.92"/>`,
    geometric: (c1, c2) =>
      `<polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="${c2}" fill-opacity="0.22" stroke="${c1}" stroke-width="1.8"/><polygon points="12,6 17.5,9.2 17.5,14.8 12,18 6.5,14.8 6.5,9.2" fill="${c1}"/>`,
    pixel: (c1, c2) =>
      `<rect x="6" y="4" width="12" height="3" fill="${c1}"/><rect x="4" y="7" width="16" height="6" fill="${c2}"/><rect x="6" y="13" width="12" height="4" fill="${c1}"/><rect x="9" y="17" width="6" height="3" fill="${c1}"/>`,
  },
  {
    id: "cloud-node",
    label: "Cloud Engine",
    duotone: (c1, c2) =>
      `<path d="M7.5 19h9.8a4.2 4.2 0 0 0 .5-8.4A5.5 5.5 0 0 0 7 9.2 4.5 4.5 0 0 0 7.5 19z" fill="${c2}" fill-opacity="0.3" stroke="${c1}" stroke-width="1.8"/><circle cx="12" cy="14" r="2" fill="${c1}"/>`,
    solid: (c1) =>
      `<path d="M7.5 19h9.8a4.2 4.2 0 0 0 .5-8.4A5.5 5.5 0 0 0 7 9.2 4.5 4.5 0 0 0 7.5 19z" fill="${c1}"/>`,
    isometric: (c1, c2) =>
      `<polygon points="16,4 27,10 16,16 5,10" fill="${c2}"/><polygon points="5,13 16,19 27,13 27,17 16,23 5,17" fill="${c1}"/><polygon points="5,20 16,26 27,20 27,23 16,29 5,23" fill="${c1}" opacity="0.72"/>`,
    gradient: (c1, c2, uid) =>
      `<defs><linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="8" fill="url(#${uid})"/><circle cx="16" cy="16" r="7" fill="none" stroke="#ffffff" stroke-width="2.4"/><circle cx="16" cy="16" r="2.6" fill="#ffffff"/>`,
    geometric: (c1, c2) =>
      `<circle cx="12" cy="12" r="9" fill="none" stroke="${c1}" stroke-width="1.8"/><circle cx="12" cy="12" r="5" fill="${c2}"/><circle cx="12" cy="12" r="2.2" fill="#ffffff"/>`,
    pixel: (c1, c2) =>
      `<rect x="8" y="6" width="8" height="3" fill="${c2}"/><rect x="5" y="9" width="14" height="5" fill="${c1}"/><rect x="3" y="14" width="18" height="4" fill="${c2}"/>`,
  },
  {
    id: "spark-bolt",
    label: "Lightning Core",
    duotone: (c1, c2) =>
      `<polygon points="13,2 4,14 11,14 10,22 20,10 13,10" fill="${c2}" fill-opacity="0.35" stroke="${c1}" stroke-width="1.8" stroke-linejoin="round"/>`,
    solid: (c1) => `<polygon points="13,2 4,14 11,14 10,22 20,10 13,10" fill="${c1}"/>`,
    isometric: (c1, c2) =>
      `<polygon points="16,3 27,8 27,20 16,29 5,20 5,8" fill="${c2}" opacity="0.25" stroke="${c1}" stroke-width="1.5"/><polygon points="17,7 10,17 15,17 14,25 22,14 17,14" fill="${c1}"/>`,
    gradient: (c1, c2, uid) =>
      `<defs><linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="8" fill="url(#${uid})"/><polygon points="17,7 10,17 15,17 14,25 22,14 17,14" fill="#ffffff"/>`,
    geometric: (c1, c2) =>
      `<path d="M12 2l2.8 6.8L22 12l-7.2 3.2L12 22l-2.8-6.8L2 12l7.2-3.2z" fill="${c2}" fill-opacity="0.35" stroke="${c1}" stroke-width="1.6"/>`,
    pixel: (c1, c2) =>
      `<rect x="12" y="3" width="4" height="4" fill="${c2}"/><rect x="9" y="7" width="6" height="4" fill="${c1}"/><rect x="6" y="11" width="12" height="3" fill="${c2}"/><rect x="9" y="14" width="6" height="4" fill="${c1}"/><rect x="7" y="18" width="4" height="3" fill="${c2}"/>`,
  },
  {
    id: "grid-matrix",
    label: "Bento Grid",
    duotone: (c1, c2) =>
      `<rect x="3" y="3" width="8" height="8" rx="2" fill="${c1}"/><rect x="13" y="3" width="8" height="8" rx="2" fill="${c2}" fill-opacity="0.4" stroke="${c1}" stroke-width="1.6"/><rect x="3" y="13" width="8" height="8" rx="2" fill="${c2}" fill-opacity="0.4" stroke="${c1}" stroke-width="1.6"/><rect x="13" y="13" width="8" height="8" rx="2" fill="${c1}"/>`,
    solid: (c1) =>
      `<rect x="3" y="3" width="8" height="8" rx="2.2" fill="${c1}"/><rect x="13" y="3" width="8" height="8" rx="2.2" fill="${c1}"/><rect x="3" y="13" width="8" height="8" rx="2.2" fill="${c1}"/><rect x="13" y="13" width="8" height="8" rx="2.2" fill="${c1}"/>`,
    isometric: (c1, c2) =>
      `<polygon points="16,4 23,8 16,12 9,8" fill="${c2}"/><polygon points="9,12 16,16 9,20 2,16" fill="${c1}"/><polygon points="23,12 30,16 23,20 16,16" fill="${c1}" opacity="0.8"/><polygon points="16,19 23,23 16,27 9,23" fill="${c2}"/>`,
    gradient: (c1, c2, uid) =>
      `<defs><linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="8" fill="url(#${uid})"/><rect x="8" y="8" width="7" height="7" rx="1.8" fill="#ffffff"/><rect x="17" y="8" width="7" height="7" rx="1.8" fill="#ffffff" fill-opacity="0.65"/><rect x="8" y="17" width="7" height="7" rx="1.8" fill="#ffffff" fill-opacity="0.65"/><rect x="17" y="17" width="7" height="7" rx="1.8" fill="#ffffff"/>`,
    geometric: (c1, c2) =>
      `<rect x="4" y="4" width="16" height="16" rx="3" fill="none" stroke="${c1}" stroke-width="1.8"/><line x1="12" y1="4" x2="12" y2="20" stroke="${c2}" stroke-width="1.8"/><line x1="4" y1="12" x2="20" y2="12" stroke="${c2}" stroke-width="1.8"/>`,
    pixel: (c1, c2) =>
      `<rect x="4" y="4" width="6" height="6" fill="${c1}"/><rect x="14" y="4" width="6" height="6" fill="${c2}"/><rect x="4" y="14" width="6" height="6" fill="${c2}"/><rect x="14" y="14" width="6" height="6" fill="${c1}"/>`,
  },
  {
    id: "prism-gem",
    label: "Crystal Gem",
    duotone: (c1, c2) =>
      `<polygon points="12,2 21,9 12,22 3,9" fill="${c2}" fill-opacity="0.32" stroke="${c1}" stroke-width="1.8" stroke-linejoin="round"/><line x1="3" y1="9" x2="21" y2="9" stroke="${c1}" stroke-width="1.6"/>`,
    solid: (c1) =>
      `<polygon points="6,3 18,3 22,9 12,21 2,9" fill="${c1}"/>`,
    isometric: (c1, c2) =>
      `<polygon points="16,3 27,13 16,29" fill="${c1}"/><polygon points="16,3 5,13 16,29" fill="${c2}"/><polygon points="5,13 16,9 27,13 16,18" fill="#ffffff" fill-opacity="0.28"/>`,
    gradient: (c1, c2, uid) =>
      `<defs><linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="8" fill="url(#${uid})"/><polygon points="16,7 24,13 16,25 8,13" fill="#ffffff"/>`,
    geometric: (c1, c2) =>
      `<polygon points="12,2 22,12 12,22 2,12" fill="none" stroke="${c1}" stroke-width="1.8"/><polygon points="12,7 17,12 12,17 7,12" fill="${c2}"/>`,
    pixel: (c1, c2) =>
      `<rect x="10" y="3" width="4" height="3" fill="${c2}"/><rect x="7" y="6" width="10" height="4" fill="${c1}"/><rect x="4" y="10" width="16" height="4" fill="${c2}"/><rect x="8" y="14" width="8" height="4" fill="${c1}"/><rect x="10" y="18" width="4" height="3" fill="${c1}"/>`,
  },
  {
    id: "pulse-chart",
    label: "Analytics Bar",
    duotone: (c1, c2) =>
      `<rect x="4" y="12" width="4" height="9" rx="1.2" fill="${c2}"/><rect x="10" y="7" width="4" height="14" rx="1.2" fill="${c1}"/><rect x="16" y="4" width="4" height="17" rx="1.2" fill="${c2}" stroke="${c1}" stroke-width="1.4"/>`,
    solid: (c1) =>
      `<rect x="4" y="12" width="4.5" height="9" rx="1.5" fill="${c1}"/><rect x="10" y="7" width="4.5" height="14" rx="1.5" fill="${c1}"/><rect x="16" y="3" width="4.5" height="18" rx="1.5" fill="${c1}"/>`,
    isometric: (c1, c2) =>
      `<polygon points="5,18 9,15 13,18 9,21" fill="${c2}"/><rect x="5" y="18" width="4" height="9" fill="${c1}"/><polygon points="12,12 16,9 20,12 16,15" fill="${c2}"/><rect x="12" y="12" width="4" height="15" fill="${c1}"/><polygon points="19,6 23,3 27,6 23,9" fill="${c2}"/><rect x="19" y="6" width="4" height="21" fill="${c1}"/>`,
    gradient: (c1, c2, uid) =>
      `<defs><linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="8" fill="url(#${uid})"/><rect x="8" y="16" width="4" height="8" rx="1.2" fill="#ffffff"/><rect x="14" y="11" width="4" height="13" rx="1.2" fill="#ffffff"/><rect x="20" y="8" width="4" height="16" rx="1.2" fill="#ffffff" fill-opacity="0.75"/>`,
    geometric: (c1, c2) =>
      `<polyline points="3,17 9,11 14,15 21,6" fill="none" stroke="${c1}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="11" r="2.3" fill="${c2}"/><circle cx="21" cy="6" r="2.3" fill="${c1}"/>`,
    pixel: (c1, c2) =>
      `<rect x="4" y="14" width="4" height="6" fill="${c2}"/><rect x="10" y="9" width="4" height="11" fill="${c1}"/><rect x="16" y="4" width="4" height="16" fill="${c2}"/>`,
  },
  {
    id: "orbital-atom",
    label: "Orbit Core",
    duotone: (c1, c2) =>
      `<ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(35 12 12)" fill="${c2}" fill-opacity="0.2" stroke="${c1}" stroke-width="1.6"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-35 12 12)" fill="${c2}" fill-opacity="0.2" stroke="${c1}" stroke-width="1.6"/><circle cx="12" cy="12" r="2.5" fill="${c1}"/>`,
    solid: (c1) =>
      `<circle cx="12" cy="12" r="4" fill="${c1}"/><path d="M12 2a10 10 0 1 0 10 10" fill="none" stroke="${c1}" stroke-width="2.6" stroke-linecap="round"/>`,
    isometric: (c1, c2) =>
      `<circle cx="16" cy="16" r="10" fill="none" stroke="${c2}" stroke-width="2"/><polygon points="16,9 22,16 16,23 10,16" fill="${c1}"/>`,
    gradient: (c1, c2, uid) =>
      `<defs><linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="16" fill="url(#${uid})"/><circle cx="16" cy="16" r="5.5" fill="none" stroke="#ffffff" stroke-width="2.4"/><circle cx="16" cy="16" r="2.2" fill="#ffffff"/>`,
    geometric: (c1, c2) =>
      `<circle cx="12" cy="12" r="9" fill="none" stroke="${c2}" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="4.5" fill="${c1}"/>`,
    pixel: (c1, c2) =>
      `<rect x="8" y="4" width="8" height="2" fill="${c1}"/><rect x="4" y="8" width="2" height="8" fill="${c1}"/><rect x="18" y="8" width="2" height="8" fill="${c1}"/><rect x="8" y="18" width="8" height="2" fill="${c1}"/><rect x="9" y="9" width="6" height="6" fill="${c2}"/>`,
  },
  {
    id: "terminal-cmd",
    label: "Command Prompt",
    duotone: (c1, c2) =>
      `<rect x="2.5" y="4" width="19" height="16" rx="3" fill="${c2}" fill-opacity="0.28" stroke="${c1}" stroke-width="1.8"/><polyline points="7,10 10,12.5 7,15" fill="none" stroke="${c1}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><line x1="12" y1="15" x2="16.5" y2="15" stroke="${c1}" stroke-width="2" stroke-linecap="round"/>`,
    solid: (c1) =>
      `<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm2.5 5.5L9.5 12l-3 2.5 1.2 1.4 4.3-3.9-4.3-3.9-1.2 1.4zm5.5 5.5h5v-2h-5v2z" fill="${c1}"/>`,
    isometric: (c1, c2) =>
      `<polygon points="4,8 28,8 28,24 4,24" fill="${c1}"/><polygon points="4,8 28,8 24,5 8,5" fill="${c2}"/><polyline points="9,14 13,17 9,20" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>`,
    gradient: (c1, c2, uid) =>
      `<defs><linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="8" fill="url(#${uid})"/><polyline points="9,12 13,16 9,20" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/><line x1="16" y1="20" x2="22" y2="20" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>`,
    geometric: (c1, c2) =>
      `<polygon points="4,6 16,6 20,12 16,18 4,18" fill="${c2}" fill-opacity="0.3" stroke="${c1}" stroke-width="1.8"/><circle cx="10" cy="12" r="2.2" fill="${c1}"/>`,
    pixel: (c1, c2) =>
      `<rect x="3" y="5" width="18" height="14" fill="${c1}"/><rect x="5" y="7" width="14" height="10" fill="#ffffff"/><rect x="7" y="9" width="3" height="2" fill="${c2}"/><rect x="9" y="11" width="3" height="2" fill="${c2}"/><rect x="7" y="13" width="3" height="2" fill="${c2}"/><rect x="13" y="13" width="4" height="2" fill="${c1}"/>`,
  },
  {
    id: "compass-pin",
    label: "Geo Pin",
    duotone: (c1, c2) =>
      `<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" fill="${c2}" fill-opacity="0.3" stroke="${c1}" stroke-width="1.8"/><circle cx="12" cy="10" r="2.5" fill="${c1}"/>`,
    solid: (c1) =>
      `<path d="M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" fill="${c1}"/>`,
    isometric: (c1, c2) =>
      `<ellipse cx="16" cy="25" rx="9" ry="4" fill="${c2}" opacity="0.45"/><path d="M16 4a7 7 0 0 0-7 7c0 5.5 7 12 7 12s7-6.5 7-12a7 7 0 0 0-7-7z" fill="${c1}"/><circle cx="16" cy="11" r="2.6" fill="#ffffff"/>`,
    gradient: (c1, c2, uid) =>
      `<defs><linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="8" fill="url(#${uid})"/><path d="M16 8a5.5 5.5 0 0 0-5.5 5.5c0 4 5.5 9.5 5.5 9.5s5.5-5.5 5.5-9.5A5.5 5.5 0 0 0 16 8zm0 7.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" fill="#ffffff"/>`,
    geometric: (c1, c2) =>
      `<polygon points="12,3 20,19 12,15 4,19" fill="${c2}" fill-opacity="0.35" stroke="${c1}" stroke-width="1.8" stroke-linejoin="round"/>`,
    pixel: (c1, c2) =>
      `<rect x="8" y="4" width="8" height="3" fill="${c1}"/><rect x="6" y="7" width="12" height="6" fill="${c2}"/><rect x="9" y="9" width="6" height="3" fill="#ffffff"/><rect x="8" y="13" width="8" height="3" fill="${c1}"/><rect x="10" y="16" width="4" height="4" fill="${c1}"/>`,
  },
  {
    id: "layers-stack",
    label: "Stack Layers",
    duotone: (c1, c2) =>
      `<polygon points="12,3 21,8 12,13 3,8" fill="${c2}" fill-opacity="0.45" stroke="${c1}" stroke-width="1.7"/><polyline points="3,12.5 12,17.5 21,12.5" fill="none" stroke="${c1}" stroke-width="1.7"/><polyline points="3,16.5 12,21.5 21,16.5" fill="none" stroke="${c1}" stroke-width="1.7"/>`,
    solid: (c1) =>
      `<polygon points="12,3 21,8 12,13 3,8" fill="${c1}"/><polygon points="3,11.5 12,16.5 21,11.5 21,13.5 12,18.5 3,13.5" fill="${c1}"/><polygon points="3,16 12,21 21,16 21,18 12,23 3,18" fill="${c1}"/>`,
    isometric: (c1, c2) =>
      `<polygon points="16,4 27,10 16,16 5,10" fill="${c2}"/><polygon points="5,10 16,16 16,28 5,22" fill="${c1}" opacity="0.78"/><polygon points="16,16 27,10 27,22 16,28" fill="${c1}"/>`,
    gradient: (c1, c2, uid) =>
      `<defs><linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="8" fill="url(#${uid})"/><polygon points="16,8 24,13 16,18 8,13" fill="#ffffff"/><polyline points="8,18 16,23 24,18" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>`,
    geometric: (c1, c2) =>
      `<rect x="5" y="5" width="10" height="10" rx="2" fill="${c2}" fill-opacity="0.4" stroke="${c1}" stroke-width="1.7"/><rect x="9" y="9" width="10" height="10" rx="2" fill="${c1}" fill-opacity="0.88"/>`,
    pixel: (c1, c2) =>
      `<rect x="6" y="4" width="12" height="3" fill="${c2}"/><rect x="4" y="9" width="16" height="3" fill="${c1}"/><rect x="4" y="14" width="16" height="3" fill="${c2}"/><rect x="6" y="19" width="12" height="2" fill="${c1}"/>`,
  },
];

const PACK_DEFS: {
  category: CustomPackIconAsset["category"];
  styleLabel: string;
  viewBox: string;
  build: (m: MotifSpec, c1: string, c2: string, uid: string) => string;
}[] = [
  { category: "duotone", styleLabel: "Duotone Layer", viewBox: "0 0 24 24", build: (m, c1, c2) => m.duotone(c1, c2) },
  { category: "solid", styleLabel: "Solid Glyph", viewBox: "0 0 24 24", build: (m, c1) => m.solid(c1) },
  { category: "isometric", styleLabel: "Isometric 3D", viewBox: "0 0 32 32", build: (m, c1, c2) => m.isometric(c1, c2) },
  { category: "gradient", styleLabel: "Gradient Badge", viewBox: "0 0 32 32", build: (m, c1, c2, uid) => m.gradient(c1, c2, uid) },
  { category: "geometric", styleLabel: "Geometric Mark", viewBox: "0 0 24 24", build: (m, c1, c2) => m.geometric(c1, c2) },
  { category: "pixel", styleLabel: "Crisp Pixel", viewBox: "0 0 24 24", build: (m, c1, c2) => m.pixel(c1, c2) },
];

export const CUSTOM_PACK_ICONS: CustomPackIconAsset[] = (() => {
  const list: CustomPackIconAsset[] = [];
  for (const pack of PACK_DEFS) {
    for (const motif of MOTIFS) {
      for (const pal of PALETTES) {
        const slug = `${pack.category}-${motif.id}-${pal.name.toLowerCase()}`;
        const uid = `g_${slug.replace(/[^a-z0-9]/g, "_")}`;
        list.push({
          kind: "pack-icon",
          slug,
          name: `${pal.name} ${motif.label} (${pack.styleLabel})`,
          category: pack.category,
          styleLabel: pack.styleLabel,
          accent: pal.c1,
          accent2: pal.c2,
          viewBox: pack.viewBox,
          svgBody: pack.build(motif, pal.c1, pal.c2, uid),
          tags: [pack.category, motif.id, pal.name.toLowerCase(), "svg", "multi-style icon"],
        });
      }
    }
  }
  return list;
})();
