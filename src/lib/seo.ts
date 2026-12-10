import { SITE } from "./site";

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    publisher: {
      "@type": "Organization",
      name: SITE.brand,
      url: SITE.brandUrl,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE.url}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function assetJsonLd(opts: {
  name: string;
  description: string;
  url: string;
  category: string;
  license: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: opts.name,
    description: opts.description,
    url: opts.url,
    license: opts.license,
    isAccessibleForFree: true,
    genre: opts.category,
    creator: {
      "@type": "Organization",
      name: SITE.brand,
      url: SITE.brandUrl,
    },
  };
}
