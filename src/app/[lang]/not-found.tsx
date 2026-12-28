import Link from "next/link";
import { lang } from "next/root-params";
import { getContent } from "@/lib/content";
import { defaultLocale, hasLocale } from "@/lib/site";

export default async function NotFound() {
  const l = await lang();
  const locale = hasLocale(l) ? l : defaultLocale;
  const c = getContent(locale);

  return (
    <main className="notfound">
      <span className="eyebrow">404</span>
      <h1>{c.notFound.title}</h1>
      <p>{c.notFound.body}</p>
      <Link href={`/${locale}`} className="btn btn-primary">
        {c.notFound.back}
      </Link>
    </main>
  );
}
