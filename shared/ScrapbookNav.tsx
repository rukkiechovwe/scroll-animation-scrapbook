"use client";
import { usePathname } from "next/navigation";
import { entries, pad } from "./entries";

// Plain <a> tags on purpose: the day pages set up GSAP ScrollTriggers and
// pins without tearing them down, so a full page load keeps each one clean.
/* eslint-disable @next/next/no-html-link-for-pages */
export default function ScrapbookNav() {
  const pathname = usePathname();
  const index = entries.findIndex((e) => pathname?.startsWith(`/${e.slug}`));
  if (index === -1) return null;

  const entry = entries[index];
  const prev = entries[index - 1];
  const next = entries[index + 1];

  return (
    <nav className="scrapbook-nav" aria-label="Scrapbook">
      <a href="/" className="scrapbook-nav__home">
        ← scrapbook
      </a>
      <span className="scrapbook-nav__label">
        {pad(index + 1)} · {entry.title}
      </span>
      <span className="scrapbook-nav__steps">
        {prev ? (
          <a href={`/${prev.slug}`} aria-label={`Previous: ${prev.title}`}>
            ‹
          </a>
        ) : (
          <span aria-hidden>‹</span>
        )}
        {next ? (
          <a href={`/${next.slug}`} aria-label={`Next: ${next.title}`}>
            ›
          </a>
        ) : (
          <span aria-hidden>›</span>
        )}
      </span>
    </nav>
  );
}
