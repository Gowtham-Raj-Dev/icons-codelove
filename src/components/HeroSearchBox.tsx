"use client";

import { useState } from "react";
import { Search } from "lucide-react";

export const SEARCH_EVENT = "vi-search";

const POPULAR = ["camera", "arrow", "user", "cart", "chart", "heart", "cloud", "spinner"];

/** Sends a query to the library on this page (AssetExplorer listens) and keeps it in ?q= so the link can be shared. */
export function runLibrarySearch(q: string) {
  const query = q.trim();
  const url = new URL(window.location.href);
  if (query) url.searchParams.set("q", query);
  else url.searchParams.delete("q");
  url.hash = "explorer";
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new CustomEvent(SEARCH_EVENT, { detail: query }));
  document.getElementById("explorer")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function HeroSearchBox({ total }: { total: string }) {
  const [q, setQ] = useState("");

  return (
    <div className="mx-auto w-full max-w-2xl">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          runLibrarySearch(q);
        }}
        className="group flex h-14 items-center gap-2 rounded-full border border-line-strong bg-surface/95 pl-5 pr-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl transition focus-within:border-accent/70 sm:h-16 sm:pl-6 sm:pr-2"
      >
        <Search className="h-5 w-5 shrink-0 text-subtle transition group-focus-within:text-accent" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`Search ${total} icons, loaders, blocks…`}
          aria-label="Search icons, loaders and UI blocks"
          enterKeyHint="search"
          className="h-full min-w-0 flex-1 bg-transparent text-base text-fg placeholder:text-subtle focus:outline-none sm:text-lg"
        />
        <button
          type="submit"
          className="inline-flex h-11 shrink-0 items-center rounded-full bg-white px-5 text-sm font-semibold text-bg transition hover:bg-white/90 sm:h-12 sm:px-6"
        >
          Search
        </button>
      </form>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
        <span className="mr-1 text-xs text-subtle">Popular:</span>
        {POPULAR.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => {
              setQ(term);
              runLibrarySearch(term);
            }}
            className="h-8 rounded-full border border-line bg-bg/70 px-3 text-xs font-medium text-muted backdrop-blur transition hover:border-accent/60 hover:text-fg"
          >
            {term}
          </button>
        ))}
      </div>
    </div>
  );
}
