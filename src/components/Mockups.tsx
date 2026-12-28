// Illustrative app screens built in HTML/CSS, in each product's real brand colors.
// Real screenshots live in /public/work.

function Building({ variant }: { variant: number }) {
  // Simple skyline silhouettes for the unit thumbnails.
  const shapes = [
    "M0 40V14h8V6h10v8h6V2h10v38z M40 40V18h8v22z",
    "M0 40V22h12V10h14v12h6v18z M34 40V16h6v24z",
    "M0 40V26h10V18h8v8h4V12h12v28z M36 40V24h4v16z",
  ];
  return (
    <svg viewBox="0 0 40 40" preserveAspectRatio="none" aria-hidden>
      <path d={shapes[variant]} fill="#12343b" opacity=".85" />
    </svg>
  );
}

const units = [
  { name: "Condo · Sukhumvit 39", sub: "12B · ฿18,000/mo", tag: "Rented", cls: "ok", th: "a" },
  { name: "Condo · Ari", sub: "7A · ฿14,500/mo", tag: "Ends in 30d", cls: "warn", th: "b" },
  { name: "Townhome · Bangna", sub: "Repair · Mon 10:00", tag: "Repair", cls: "fix", th: "c" },
  { name: "Condo · Thonglor", sub: "21C · ฿22,000/mo", tag: "Rented", cls: "ok", th: "b" },
];

export function AssetmeScreen() {
  return (
    <div className="ui ph" aria-hidden>
      <div className="ph-status"><span>9:41</span><i /></div>

      <div className="ph-top">
        <span className="ph-av">N</span>
        <div><small>Good evening</small><b>Nok</b></div>
        <span className="ph-bell">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M4 11V7a4 4 0 018 0v4l1 1.5H3z" /><path d="M6.5 14a1.5 1.5 0 003 0" />
          </svg>
        </span>
      </div>

      <div className="inc">
        <span>Rental income · December</span>
        <b>฿42,500</b>
        <span className="chip">▲ 8%</span>
        <svg viewBox="0 0 100 24" preserveAspectRatio="none">
          <defs>
            <linearGradient id="amFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#e8a33d" stopOpacity=".35" />
              <stop offset="1" stopColor="#e8a33d" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="ar" d="M0 18 L14 15 L28 17 L42 11 L56 13 L70 7 L84 9 L100 3 V24 H0Z" />
          <path className="ln" d="M0 18 L14 15 L28 17 L42 11 L56 13 L70 7 L84 9 L100 3" />
        </svg>
      </div>

      <div className="ph-stats">
        <div>
          <svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="14" /><circle cx="18" cy="18" r="14" className="v" strokeDasharray="66 88" /></svg>
          <p><b>3 / 4</b><small>Occupied</small></p>
        </div>
        <div>
          <span className="ic">1</span>
          <p><b>Lease</b><small>Ending soon</small></p>
        </div>
      </div>

      <div className="ph-sec"><b>My assets</b><span>See all</span></div>
      <div className="units">
        {units.map((u, i) => (
          <div key={u.name} className="unit">
            <div className={`th ${u.th}`}><Building variant={i % 3} /></div>
            <p><b>{u.name}</b><small>{u.sub}</small></p>
            <em className={u.cls}>{u.tag}</em>
          </div>
        ))}
      </div>

      <div className="tabbar">
        <span className="on">Home</span><span>Assets</span><span>Contracts</span><span>Profile</span>
      </div>
    </div>
  );
}

const apps: { car: string; amount: string; step: number; status: "review" | "approved" | "funded" }[] = [
  { car: "Toyota Fortuner 2.8", amount: "1,600,000", step: 4, status: "funded" },
  { car: "Mazda CX-5 2.0", amount: "1,300,000", step: 3, status: "approved" },
  { car: "Honda Civic e:HEV", amount: "1,050,000", step: 2, status: "review" },
  { car: "Isuzu D-Max Hi-Lander", amount: "760,000", step: 2, status: "review" },
];

const months = [42, 55, 48, 63, 71, 88];

export function FloorPlanScreen() {
  return (
    <div className="ui fp" aria-hidden>
      <aside className="fp-side">
        <b className="fp-logo"><i />Floor Plan</b>
        {["Overview", "Stock units", "Applications", "Repayments", "Reports"].map((n, i) => (
          <span key={n} className={i === 0 ? "on" : ""}>{n}</span>
        ))}
        <div className="fp-dealer"><i>RM</i><div><b>Ratchada Motors</b><span>Dealer</span></div></div>
      </aside>

      <main className="fp-main">
        <div className="fp-head">
          <div><span>Overview</span><h4>Good morning, Ratchada Motors</h4></div>
          <span className="fp-btn">+ New application</span>
        </div>

        <div className="fp-kpis">
          <div className="kpi line">
            <svg viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15" />
              <circle cx="18" cy="18" r="15" className="v" strokeDasharray="67.9 94.3" />
            </svg>
            <div><span>Credit line used</span><b>฿18.0M</b><small>of ฿25.0M · 72%</small></div>
          </div>
          <div className="kpi"><span>Cars financed</span><b>24</b><small className="up">▲ 3 this week</small></div>
          <div className="kpi"><span>Next repayment</span><b>฿412,000</b><small>Due in 5 days</small></div>
        </div>

        <div className="fp-grid">
          <div className="fp-card chart">
            <div className="ch"><b>Funded per month</b><span>฿M</span></div>
            <div className="bars">
              {months.map((m, i) => (
                <div key={i} className={i === months.length - 1 ? "on" : ""}>
                  <i style={{ height: `${m}%` }} />
                  <span>{["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="fp-card">
            <div className="ch"><b>Applications</b><span>View all</span></div>
            {apps.map((a) => (
              <div key={a.car} className="app">
                <div><b>{a.car}</b><span>฿{a.amount}</span></div>
                <div className="steps">{[1, 2, 3, 4].map((n) => <i key={n} className={n <= a.step ? "on" : ""} />)}</div>
                <em className={a.status}>{a.status === "funded" ? "Funded" : a.status === "approved" ? "Approved" : "In review"}</em>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export function FloorPlanToast() {
  return (
    <div className="fp-toast" aria-hidden>
      <i>✓</i>
      <div><b>Loan funded</b><span>Toyota Fortuner · ฿1,600,000</span></div>
    </div>
  );
}
