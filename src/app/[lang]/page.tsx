import { notFound } from "next/navigation";
import { About, CaseStudies, WhatIDo } from "@/components/More";
import { Parallax } from "@/components/Parallax";
import {
  Contact,
  Experience,
  Footer,
  Hero,
  Nav,
  Stack,
  Ticker,
  Work,
  Worked,
} from "@/components/Sections";
import { getContent } from "@/lib/content";
import { hasLocale } from "@/lib/site";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getContent(lang);

  return (
    <>
      <Nav c={c} lang={lang} />
      <main id="top">
        <div className="wrap">
          <Hero c={c} />
          <Worked c={c} />
          <Work c={c} />
          <CaseStudies c={c} />
          <Ticker />
          <WhatIDo c={c} />
          <About c={c} />
          <Experience c={c} />
          <Stack c={c} />
          <Contact c={c} />
          <Footer c={c} />
        </div>
      </main>
      <Parallax />
    </>
  );
}
