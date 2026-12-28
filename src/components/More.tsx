import { Logo } from "./Logo";
import type { Content } from "@/lib/content";
import type { Case } from "@/lib/site";

type C = { c: Content };
type D = Content["diagram"];

/* ---------- architecture diagrams (HTML + SVG, so they stay crisp and themeable) ---------- */

const I = {
  store: <path d="M4 10v9h16v-9M3 6l2-3h14l2 3v2a3 3 0 01-6 0 3 3 0 01-6 0 3 3 0 01-6 0zM10 19v-5h4v5" />,
  seller: <path d="M3 20h18M5 20V9m14 11V9M3 9l9-6 9 6M9 20v-6h6v6" />,
  box: <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12L4 7.5M12 12v9" />,
  tag: <path d="M3 12V4h8l10 10-8 8zM7.5 7.5h.01" />,
  search: <path d="M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-3.5-3.5" />,
  db: <path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />,
  index: <path d="M4 5h16M4 10h10M4 15h7M4 20h5M17 20a3 3 0 100-6 3 3 0 000 6zm2.2-.8L21 21" />,
  user: <path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0" />,
  spark: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z" />,
  form: <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h5" />,
  plus: <path d="M5 4h14v16H5zM12 8v8M8 12h8" />,
  api: <path d="M4 5h16v6H4zM4 13h16v6H4zM8 8h.01M8 16h.01" />,
};

function Nd({ icon, label, sub, hot, children }: { icon: keyof typeof I; label: string; sub?: string; hot?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`nd ${hot ? "hot" : ""}`}>
      <span className="ic"><svg viewBox="0 0 24 24">{I[icon]}</svg></span>
      <span className="tx">
        <b>{label}</b>
        {sub && <small>{sub}</small>}
      </span>
      {children}
    </div>
  );
}

/** Curved connectors between two tiers. x values are percentages of the width. */
function Link({ pairs, both }: { pairs: [number, number][]; both?: boolean }) {
  return (
    <svg className="link" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden>
      {pairs.map(([a, b], i) => {
        const d = `M${a} 0 C${a} 22 ${b} 18 ${b} 40`;
        return (
          <g key={i}>
            <path className="base" d={d} />
            <path className="flow" d={d} style={{ animationDelay: `${i * -0.35}s` }} />
            {both && <path className="flow rev" d={d} />}
          </g>
        );
      })}
    </svg>
  );
}

function AllkonsDiagram({ d }: { d: D }) {
  return (
    <div className="arch" aria-label={d.allkonsLabel}>
      <span className="lane">{d.apps}</span>
      <div className="tier c2">
        <Nd icon="store" label="Marketplace" sub={d.buyers} />
        <Nd icon="seller" label="Seller Center" sub={d.stores} />
      </div>
      <Link pairs={[[25, 25], [75, 75]]} />
      <div className="grp">
        <span className="lane">{d.services}</span>
        <div className="tier c3 ticks">
          <Nd icon="box" label="Products" />
          <Nd icon="tag" label="Pricing" hot />
          <Nd icon="search" label="Search" hot />
        </div>
        <div className="bus2">
          <i /><i /><i />
          <b>{d.bus}</b>
        </div>
      </div>
      <Link pairs={[[25, 25], [75, 75]]} />
      <span className="lane">{d.data}</span>
      <div className="tier c2">
        <Nd icon="db" label="MySQL" sub={d.truth} />
        <Nd icon="index" label="Elasticsearch" sub={d.index} hot />
      </div>
    </div>
  );
}

function AscendDiagram({ d }: { d: D }) {
  return (
    <div className="arch" aria-label={d.ascendLabel}>
      <span className="lane">{d.talk}</span>
      <div className="tier c1">
        <Nd icon="user" label={d.user} sub={d.voiceOrText}>
          <span className="wave2" aria-hidden>{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</span>
        </Nd>
      </div>
      <Link pairs={[[50, 50]]} both />
      <div className="tier c1">
        <Nd icon="spark" label="Gemini Live API" sub={d.gemini} hot />
      </div>
      <Link pairs={[[50, 16.7], [50, 50], [50, 83.3]]} />
      <div className="tier c3">
        <Nd icon="form" label={d.fill} />
        <Nd icon="plus" label={d.create} />
        <Nd icon="search" label={d.find} />
      </div>
      <Link pairs={[[16.7, 50], [50, 50], [83.3, 50]]} />
      <div className="tier c1">
        <Nd icon="api" label="Ascend360 API" sub={d.api} />
      </div>
    </div>
  );
}

const diagrams: Record<Case["id"], (p: { d: D }) => React.ReactNode> = {
  allkons: AllkonsDiagram,
  ascend: AscendDiagram,
};

/* ---------- sections ---------- */

export function CaseStudies({ c }: C) {
  return (
    <section className="block" id="cases">
      <div className="sec-head">
        <h2>{c.cases.title}</h2>
        <p>{c.cases.sub}</p>
      </div>
      <div className="cases">
        {c.cases.items.map((cs, i) => {
          const Diagram = diagrams[cs.id];
          return (
            <article key={cs.id} className="case">
              <header>
                <span className="eyebrow">
                  {String(i + 1).padStart(2, "0")} · {cs.project}
                </span>
                <h3>{cs.title}</h3>
              </header>
              <div className="case-body">
                <div className="case-text">
                  <div>
                    <h4>{c.cases.problem}</h4>
                    <p>{cs.problem}</p>
                  </div>
                  <div>
                    <h4>{c.cases.did}</h4>
                    <ol>
                      {cs.did.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ol>
                  </div>
                  <div>
                    <h4>{c.cases.outcome}</h4>
                    <ul className="outcome">
                      {cs.outcome.map((o) => (
                        <li key={o}>{o}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="stage diagram-stage">
                  <div className="px" data-speed="-0.05">
                    <Diagram d={c.diagram} />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

const icons = [
  // front end: window
  <svg key="fe" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></svg>,
  // back end: stacked disks
  <svg key="be" viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="8" ry="3" /><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /></svg>,
  // mobile
  <svg key="mo" viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="3" /><path d="M10.5 18.5h3" /></svg>,
  // ai: sparkle
  <svg key="ai" viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z" /></svg>,
];

export function WhatIDo({ c }: C) {
  return (
    <section className="block" id="services">
      <div className="sec-head">
        <h2>{c.services.title}</h2>
        <p>{c.services.sub}</p>
      </div>
      <div className="services">
        {c.services.items.map((s, i) => (
          <div key={s.title} className="service">
            <span className="ico" aria-hidden>{icons[i]}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <span className="eg">{c.services.eg} {s.eg}</span>
          </div>
        ))}
      </div>

      <div className="process">
        <h3 className="eyebrow">{c.services.processTitle}</h3>
        <ol>
          {c.services.process.map((p, i) => (
            <li key={p.step}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <b>{p.step}</b>
              <p>{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function About({ c }: C) {
  return (
    <section className="block" id="about">
      <div className="about">
        <div className="about-copy">
          <span className="eyebrow">{c.about.eyebrow}</span>
          <h2>{c.about.lead}</h2>
          {c.about.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <aside className="about-card">
          <Logo size={72} className="about-logo" />
          <dl>
            {c.about.facts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
