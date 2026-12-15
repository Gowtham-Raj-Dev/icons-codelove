import type { StudioAsset } from "./catalog/types";

const INK = "#0f172a";

/** Short card label: "Cobalt Shield Vault (Duotone Layer)" → "Shield Vault". */
export function shortName(item: StudioAsset): string {
  const base = item.name.replace(/\s*\([^)]*\)\s*$/, "");
  if (item.kind === "pack-icon" || item.kind === "loader") return base.replace(/^\S+\s+/, "");
  return base;
}

/** Pack icons and loaders in dark "Slate / Obsidian" ink: flipped for display on the dark tiles (downloads keep the ink). */
export function isInk(item: StudioAsset): boolean {
  return (item.kind === "pack-icon" && item.accent === INK) || (item.kind === "loader" && item.defaultColor === INK);
}
