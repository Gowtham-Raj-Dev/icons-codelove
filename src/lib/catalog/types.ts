export type AssetKind = "icon" | "pack-icon" | "loader" | "component";

export type SvgNodeTuple = [string, Record<string, string | number>];

export type DesignStyleLevel =
  | "outline"
  | "duotone"
  | "solid"
  | "squircle"
  | "brutal"
  | "terminal";

export interface IconAsset {
  kind: "icon";
  slug: string;
  name: string;
  category: string;
  nodes: SvgNodeTuple[];
  tags: string[];
}

export interface CustomPackIconAsset {
  kind: "pack-icon";
  slug: string;
  name: string;
  category: "duotone" | "solid" | "isometric" | "gradient" | "geometric" | "pixel";
  styleLabel: string;
  accent: string;
  accent2: string;
  svgBody: string; // clean inner SVG content on 0..24 or 0..32 viewBox
  viewBox: string;
  tags: string[];
}

export interface LoaderAsset {
  kind: "loader";
  slug: string;
  name: string;
  category: "loaders";
  family: string;
  variantLabel: string;
  html: string;
  cssTemplate: string;
  defaultColor: string;
  defaultSpeed: number;
  tags: string[];
}

export interface UiComponentAsset {
  kind: "component";
  slug: string;
  name: string;
  category: "components";
  family: string;
  accent: string;
  previewHtml: string;
  tailwindHtml: string;
  reactJsx: string;
  tags: string[];
}

export type StudioAsset = IconAsset | CustomPackIconAsset | LoaderAsset | UiComponentAsset;

export interface CategoryMeta {
  slug: string;
  label: string;
  description: string;
  kind: AssetKind | "all";
}
