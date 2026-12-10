export type AssetKind = "icon" | "loader" | "component";

export type SvgNodeTuple = [string, Record<string, string | number>];

export interface IconAsset {
  kind: "icon";
  slug: string;
  name: string;
  category: string;
  nodes: SvgNodeTuple[];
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

export type StudioAsset = IconAsset | LoaderAsset | UiComponentAsset;

export interface CategoryMeta {
  slug: string;
  label: string;
  description: string;
  kind: AssetKind | "all";
}
