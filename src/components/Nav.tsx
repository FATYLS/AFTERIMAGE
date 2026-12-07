"use client";

import { useBag } from "@/components/BagProvider";

const LINKS = [
  { href: "#collection", label: "Collection" },
  { href: "#lookbook", label: "Lookbook" },
  { href: "#shop", label: "Shop" },
];

/** Navigation en mix-blend « difference » : toujours lisible, sur photo comme sur fond clair. */
export function Nav() {
  const { count, open } = useBag();

  return (
    <header className="gutter pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between py-4 text-white mix-blend-difference">
      <a href="#top" className="label pointer-events-auto text-[13px] no-underline">
        AFTERIMAGE™
      </a>
      <nav aria-label="Navigation principale" className="pointer-events-auto flex items-center gap-1">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} className="label inline-flex min-h-11 items-center px-3 no-underline hover:underline max-sm:hidden">
            {link.label}
          </a>
        ))}
        <button type="button" onClick={open} className="label inline-flex min-h-11 items-center px-3 hover:underline">
          Bag ({count})
        </button>
      </nav>
    </header>
  );
}
