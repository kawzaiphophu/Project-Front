import Image from "next/image";
import type { Content } from "@/lib/content";
import { site, ticker, type Locale, type Project } from "@/lib/site";
import { CopyEmail } from "./CopyEmail";
import { Browser, Laptop, Phone } from "./Devices";
import { AssetmeScreen, FloorPlanScreen, FloorPlanToast } from "./Mockups";
import { Logo } from "./Logo";
import { LangSwitch, ThemeToggle } from "./Toggles";

type C = { c: Content };

export function Nav({ c, lang }: C & { lang: Locale }) {
  return (
    <nav className="nav" aria-label="Main">
      <div className="wrap">
        <a className="brand" href="#top" aria-label={`${site.name} (${site.nickname})`}>
          <Logo size={34} />
        </a>
        <div className="nav-links">
          <a href="#work">{c.nav.work}</a>
          <a href="#cases">{c.nav.cases}</a>
          <a href="#about">{c.nav.about}</a>
          <a href="#experience">{c.nav.experience}</a>
        </div>
        <div className="nav-end">
          <LangSwitch to={lang === "th" ? "en" : "th"} label={c.nav.lang} />
          <ThemeToggle toLight={c.nav.themeLight} toDark={c.nav.themeDark} />
          <a className="btn btn-primary btn-sm" href="#contact">
            {c.nav.cta}
          </a>
        </div>
      </div>
      <div className="progress" id="progress" />
    </nav>
  );
}

export function Hero({ c }: C) {
  return (
    <header className="hero">
      <div className="hero-copy" id="heroCopy">
        <span className="pill rise">
          <i />
          {c.hero.pill}
        </span>
        <h1 className="rise" style={{ animationDelay: ".08s" }}>
          {c.hero.h1} <span>{c.hero.h1b}</span>
        </h1>
        <p className="sub rise" style={{ animationDelay: ".16s" }}>
          {c.hero.intro}
        </p>
        <div className="ctas rise" style={{ animationDelay: ".24s" }}>
          <a className="btn btn-primary" href="#work">{c.hero.ctaWork}</a>
          <a className="btn btn-ghost" href="#contact">{c.hero.ctaContact}</a>
        </div>
      </div>

      <div className="hero-stage rise" style={{ animationDelay: ".32s" }}>
        <div className="tilt" id="tilt">
          <Laptop>
            <Image
              className="shot-img"
              src="/work/ascend360-dashboard.webp"
              alt={c.alts.heroDash}
              width={1600}
              height={1000}
              sizes="(max-width: 900px) 76vw, 820px"
              preload
            />
          </Laptop>
          <div className="phone-pos" id="heroPhone">
            <div className="float">
              <Phone>
                <AssetmeScreen />
              </Phone>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Worked({ c }: C) {
  return (
    <div className="worked">
      <span>{c.worked.label}</span>
      <b>Techflow Solution</b>
      <b>KNACX Corporation</b>
      <span>{c.worked.years}</span>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (project.links.length === 0) return null;
  return (
    <div className="links">
      {project.links.map((l) => (
        <a key={l.href} className="btn btn-ghost btn-sm" href={l.href} target="_blank" rel="noreferrer">
          {l.label} ↗
        </a>
      ))}
    </div>
  );
}

function Feature({ project, flip, children }: { project: Project; flip?: boolean; children: React.ReactNode }) {
  return (
    <article className={`feature ${flip ? "flip" : ""}`}>
      <div className="copy" data-speed="0.06">
        <span className="eyebrow">{project.kind}</span>
        <h3>{project.name}</h3>
        <p className="sum">{project.summary}</p>
        {project.highlights && (
          <ul className="checks">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        {project.tags && (
          <div className="tags">
            {project.tags.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        )}
        <ProjectLinks project={project} />
      </div>
      <div className="stage">
        <div className="px" data-speed="-0.1">{children}</div>
      </div>
    </article>
  );
}

function Card({ project, speed, children }: { project: Project; speed: number; children: React.ReactNode }) {
  return (
    <article className="card">
      <div className="stage">
        <div className="px" data-speed={speed}>{children}</div>
      </div>
      <span className="eyebrow">{project.kind}</span>
      <h3>{project.name}</h3>
      <p className="sum">{project.summary}</p>
      <ProjectLinks project={project} />
    </article>
  );
}

export function Work({ c }: C) {
  const p = c.projects;
  return (
    <section className="block" id="work">
      <div className="sec-head">
        <h2>{c.work.title}</h2>
        <p>{c.work.sub}</p>
      </div>

      <Feature project={p.allkons}>
        <div className="shots">
          <figure className="shot back">
            <Image
              src="/work/allkons-seller.jpg"
              alt={c.alts.allkonsSeller}
              width={1227}
              height={960}
              sizes="(max-width: 900px) 70vw, 380px"
            />
            <figcaption>Seller Center</figcaption>
          </figure>
          <figure className="shot front">
            <Image
              src="/work/allkons-buyer.jpg"
              alt={c.alts.allkonsBuyer}
              width={1227}
              height={960}
              sizes="(max-width: 900px) 70vw, 380px"
            />
            <figcaption>Marketplace</figcaption>
          </figure>
        </div>
      </Feature>
      <Feature project={p.ascendhr} flip>
        <Browser url="admin.ascendhr.asia">
          <Image
            className="shot-img"
            src="/work/ascend360-assistant.webp"
            alt={c.alts.ascend}
            width={1600}
            height={1000}
            sizes="(max-width: 900px) 90vw, 640px"
          />
        </Browser>
      </Feature>

      <div className="duo">
        <Card project={p.assetme} speed={-0.14}>
          <Image
            className="real"
            src="/work/assetme-hero.webp"
            alt={c.alts.assetme}
            width={1400}
            height={1050}
            sizes="(max-width: 900px) 90vw, 520px"
          />
        </Card>
        <Card project={p.floorplan} speed={-0.06}>
          <div className="fp-wrap">
            <Browser url={c.alts.dealerPortal}>
              <FloorPlanScreen />
            </Browser>
            <FloorPlanToast />
          </div>
        </Card>
      </div>
    </section>
  );
}

function TickerRow({ words, speed, outline }: { words: string[]; speed: number; outline?: boolean }) {
  // Repeat so the row stays wider than the screen while it drifts.
  const all = [...words, ...words];
  return (
    <div className={`row ${outline ? "outline" : ""}`} data-x={speed}>
      {all.map((w, i) => (
        <span key={i}>
          {w.startsWith("*") ? <span className="hl">{w.slice(1)}</span> : w}
          {" · "}
        </span>
      ))}
    </div>
  );
}

export function Ticker() {
  return (
    <div className="ticker" aria-hidden lang="en">
      <TickerRow words={ticker.top} speed={-0.3} />
      <TickerRow words={ticker.bottom} speed={0.3} outline />
    </div>
  );
}

export function Experience({ c }: C) {
  return (
    <section className="block" id="experience">
      <div className="sec-head">
        <h2>{c.experience.title}</h2>
        <p>{c.experience.sub}</p>
      </div>
      <div className="xp">
        {c.experience.items.map((job) => (
          <div key={job.company} className="xp-row">
            <span className="when">{job.period}</span>
            <div>
              <h3>{job.role}</h3>
              <span className="co">
                {job.company}
                {job.level && ` · ${job.level}`}
              </span>
            </div>
            {job.current ? <span className="now">{c.experience.current}</span> : <span />}
            <ul>
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Stack({ c }: C) {
  return (
    <section className="block" id="stack">
      <div className="sec-head">
        <h2>{c.stack.title}</h2>
        <p>{c.stack.sub}</p>
      </div>
      <div className="stack">
        {c.stack.groups.map((s) => (
          <div key={s.group}>
            <h4>{s.group}</h4>
            <p>{s.items.join(", ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Contact({ c }: C) {
  return (
    <section className="contact" id="contact">
      <h2>{c.contact.title}</h2>
      <p>{c.contact.sub}</p>
      <div className="mail">
        <code>{site.email}</code>
        <CopyEmail email={site.email} labels={{ idle: c.contact.copy, done: c.contact.copied, fail: c.contact.copyFail }} />
        <a className="btn btn-light" href={`mailto:${site.email}`}>{c.contact.email}</a>
        <a className="btn btn-light" href={`https://github.com/${site.github}`} target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
      </div>
    </section>
  );
}

export function Footer({ c }: C) {
  return (
    <footer className="footer">
      <span>© 2026 {site.name}</span>
      <span>{c.footer.location}</span>
    </footer>
  );
}
