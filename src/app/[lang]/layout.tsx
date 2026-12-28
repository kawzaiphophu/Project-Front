import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { fontVars } from "@/lib/fonts";
import { hasLocale, locales, site } from "@/lib/site";
import "../globals.css";
import "../mockups.css";

// Runs before first paint so a saved theme never flashes the wrong colors.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getContent(lang);
  return {
    metadataBase: new URL(site.url),
    manifest: "/manifest.webmanifest",
    title: c.meta.title,
    description: c.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", th: "/th", "x-default": "/en" },
    },
    openGraph: {
      title: c.meta.title,
      description: c.meta.description,
      type: "website",
      locale: lang === "th" ? "th_TH" : "en_US",
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
