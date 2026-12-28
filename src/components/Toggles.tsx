"use client";

import Link from "next/link";
import { useLayoutEffect } from "react";
import type { Locale } from "@/lib/site";

const YEAR = 60 * 60 * 24 * 365;

/** Links to the same page in the other language and remembers the choice for the next visit to "/". */
export function LangSwitch({ to, label }: { to: Locale; label: string }) {
  return (
    <Link
      className="tgl lang"
      href={`/${to}`}
      hrefLang={to}
      lang={to}
      onClick={() => {
        document.cookie = `lang=${to}; path=/; max-age=${YEAR}; SameSite=Lax`;
      }}
    >
      {to.toUpperCase()}
      <span className="sr-only"> · {label}</span>
    </Link>
  );
}

function effectiveTheme() {
  const set = document.documentElement.getAttribute("data-theme");
  if (set === "light" || set === "dark") return set;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Flips between light and dark. With no saved choice the site follows the system setting. */
export function ThemeToggle({ toLight, toDark }: { toLight: string; toDark: string }) {
  // React resets <html> attributes on the dev-mode remount; put the saved theme back before paint.
  useLayoutEffect(() => {
    try {
      const t = localStorage.getItem("theme");
      if (t) document.documentElement.setAttribute("data-theme", t);
    } catch {}
  }, []);

  function toggle() {
    const next = effectiveTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  // Both icons render; CSS shows the one that matches the current theme, so server and client HTML agree.
  return (
    <button type="button" className="tgl theme" onClick={toggle}>
      <svg className="sun" viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg className="moon" viewBox="0 0 24 24" aria-hidden>
        <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" />
      </svg>
      <span className="sr-only label-dark">{toLight}</span>
      <span className="sr-only label-light">{toDark}</span>
    </button>
  );
}
