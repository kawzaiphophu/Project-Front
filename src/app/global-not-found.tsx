import type { Metadata } from "next";
import Link from "next/link";
import { en } from "@/lib/content/en";
import { fontVars } from "@/lib/fonts";
import "./globals.css";

// Shown for URLs that match no route at all. It skips the [lang] layout, so it brings its own <html>.
export const metadata: Metadata = { title: "404 — Page not found" };

const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <main className="notfound">
          <span className="eyebrow">404</span>
          <h1>{en.notFound.title}</h1>
          <p>{en.notFound.body}</p>
          <Link href="/" className="btn btn-primary">
            {en.notFound.back}
          </Link>
        </main>
      </body>
    </html>
  );
}
