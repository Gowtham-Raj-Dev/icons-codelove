const IS_PROD = process.env.NODE_ENV === "production";

export const SITE = {
  name: "VectorIcons",
  shortName: "VectorIcons",
  domain: "icons.codelove.in",
  tagline: "3,220+ Free SVG Icons, Animated CSS Loaders & Tailwind UI Components",
  description:
    "Browse 2,500+ crisp MIT/CC0 SVG vector icons, 360+ pure CSS loading spinners, and 360+ Tailwind UI blocks. Customize stroke/color, copy React JSX or SVG, and export PNGs in your browser.",
  url: IS_PROD ? "https://icons.codelove.in" : "http://localhost:3000",
  creator: "Gowtham",
  creatorUrl: "https://gowtham.codelove.in",
  brand: "CodeLove",
  brandUrl: "https://codelove.in",
  email: "gowtham@codelove.in",
} as const;

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "VectorIcons by CodeLove: 3,220+ SVG Icons, CSS Loaders & UI Components",
} as const;

export const GA_ID: string = "G-TC3V6TV1C1";

export const NAV_LINKS = [
  { label: "All Assets", href: "/" },
  { label: "CSS Loaders", href: "/loaders/" },
  { label: "UI Blocks", href: "/components/" },
  { label: "SVG Studio", href: "/studio/" },
  { label: "Developers", href: "/developers/" },
] as const;

export const SISTER_TOOLS = [
  { name: "3D HDRI Skies", href: "https://hdri.codelove.in" },
  { name: "PBR Textures", href: "https://pbr-textures.codelove.in" },
  { name: "Free 3D Models", href: "https://models.codelove.in" },
] as const;

export const NETWORK_LINKS: readonly { label: string; href: string; title?: string }[] = [
  { label: "CodeLove", href: "https://codelove.in", title: "CodeLove — Main Hub" },
  { label: "Gowtham", href: "https://gowtham.codelove.in", title: "Gowtham — Developer portfolio" },
  { label: "3D HDRI Skies", href: "https://hdri.codelove.in", title: "Free CC0 3D HDRI skies & lighting studio" },
  { label: "PBR Textures", href: "https://pbr-textures.codelove.in", title: "1,080+ seamless CC0 PBR textures" },
  { label: "Free 3D Models", href: "https://models.codelove.in", title: "Free 3D model library" },
  { label: "Audio to Text", href: "https://audiototext.codelove.in", title: "Free audio and video to text with timestamps" },
  { label: "Audio Translator", href: "https://audiotranslator.codelove.in", title: "Translate any audio or video to English" },
  { label: "Noise Remover", href: "https://noiseremover.codelove.in", title: "Free AI noise remover for voice, audio and video" },
  { label: "Video Cut", href: "https://videocut.codelove.in", title: "Free video cutter & YouTube Shorts cutter" },
  { label: "Toolkit Online Tools", href: "https://toolkit.codelove.in", title: "Free online file, image & developer converters" },
  { label: "Webly SEO Tools", href: "https://webly.codelove.in", title: "Free website analytics & SEO audit" },
  { label: "Free 3D Games", href: "https://games.codelove.in", title: "Free 3D games in browser" },
];
