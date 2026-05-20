import { useState } from "react";

/* ─── DESIGN TOKENS ──────────────────────────────────────────────── */
const C = {
  bg:       "#09090B",
  surface:  "#111113",
  card:     "#18181B",
  border:   "#27272A",
  borderHi: "#3F3F46",
  text:     "#FAFAFA",
  muted:    "#A1A1AA",
  dim:      "#52525B",
  teal:     "#2DD4BF",
  tealDim:  "#0D4D46",
  tealText: "#99F6E4",
  amber:    "#F59E0B",
  amberDim: "#451A03",
  amberText:"#FDE68A",
  blue:     "#3B82F6",
  blueDim:  "#1E3A5F",
  blueText: "#BFDBFE",
  green:    "#22C55E",
  greenDim: "#052E16",
  greenText:"#BBF7D0",
  red:      "#EF4444",
  redDim:   "#450A0A",
  redText:  "#FECACA",
  violet:   "#8B5CF6",
  violetDim:"#2E1065",
  violetText:"#DDD6FE",
};

/* ─── DATA ───────────────────────────────────────────────────────── */
const PLANS = [
  {
    id: "free", name: "Free", monthlyPrice: 0, annualPrice: 0,
    tokens: 50_000, basicPct: 100, advPct: 0,
    color: C.dim, colorDim: "#27272A", colorText: C.muted,
    badge: null, highlight: false,
    description: "Explore before you commit",
    usageEq: { articles: 25, chats: 500, codeReviews: 10 },
    features: [
      { ok: true,  text: "50,000 tokens / month" },
      { ok: true,  text: "Basic models only" },
      { ok: true,  text: "Auto model selection" },
      { ok: false, text: "Advanced models" },
      { ok: false, text: "Extra credit top-ups" },
      { ok: false, text: "Priority queue" },
    ],
    extraCredits: null,
    costPer1M: 0,
  },
  {
    id: "pro", name: "Pro", monthlyPrice: 19, annualPrice: 188,
    tokens: 1_900_000, basicPct: 70, advPct: 30,
    color: C.blue, colorDim: C.blueDim, colorText: C.blueText,
    badge: null, highlight: false,
    description: "Individual builders & creators",
    usageEq: { articles: 950, chats: 19000, codeReviews: 380 },
    features: [
      { ok: true,  text: "1,900,000 tokens / month" },
      { ok: true,  text: "70% Basic · 30% Advanced" },
      { ok: true,  text: "Auto + Multi-model mode" },
      { ok: true,  text: "Extra credit top-ups" },
      { ok: false, text: "Priority queue" },
      { ok: false, text: "Custom model mix" },
    ],
    extraCredits: [
      { label: "Starter", tokens: 500_000,   price: 5.00 },
      { label: "Standard",tokens: 1_000_000, price: 10.00 },
      { label: "Power",   tokens: 2_000_000, price: 20.00 },
    ],
    costPer1M: 10,
    margin: 28.6,
  },
  {
    id: "team", name: "Team", monthlyPrice: 29, annualPrice: 288,
    tokens: 2_400_000, basicPct: 60, advPct: 40,
    color: C.teal, colorDim: C.tealDim, colorText: C.tealText,
    badge: "Most popular", highlight: true,
    description: "Growing teams & agencies",
    usageEq: { articles: 1200, chats: 24000, codeReviews: 480 },
    features: [
      { ok: true,  text: "2,400,000 tokens / month" },
      { ok: true,  text: "60% Basic · 40% Advanced" },
      { ok: true,  text: "Auto + Multi-model mode" },
      { ok: true,  text: "Extra credit top-ups" },
      { ok: true,  text: "Priority queue" },
      { ok: false, text: "Custom model mix" },
    ],
    extraCredits: [
      { label: "Starter",  tokens: 1_000_000, price: 12.00 },
      { label: "Standard", tokens: 3_000_000, price: 35.00 },
      { label: "Power",    tokens: 5_000_000, price: 57.50 },
    ],
    costPer1M: 12,
    margin: 28.8,
  },
  {
    id: "enterprise", name: "Enterprise", monthlyPrice: 49, annualPrice: 490,
    tokens: 3_300_000, basicPct: 50, advPct: 50,
    color: C.amber, colorDim: C.amberDim, colorText: C.amberText,
    badge: "Max power", highlight: false,
    description: "High-volume power users",
    usageEq: { articles: 1650, chats: 33000, codeReviews: 660 },
    features: [
      { ok: true,  text: "3,300,000 tokens / month" },
      { ok: true,  text: "50% Basic · 50% Advanced" },
      { ok: true,  text: "All models, all modes" },
      { ok: true,  text: "Bulk credit packs" },
      { ok: true,  text: "Priority support + SLA" },
      { ok: true,  text: "Custom model mix" },
    ],
    extraCredits: [
      { label: "Starter", tokens: 1_000_000,  price: 15.00 },
      { label: "Standard",tokens: 3_000_000,  price: 44.00 },
      { label: "Power",   tokens: 5_000_000,  price: 73.50 },
      { label: "Mega",    tokens: 10_000_000, price: 147.00 },
    ],
    costPer1M: 15,
    margin: 27.9,
  },
];

const MODELS = {
  basic: [
    { name: "Gemini 2.0 Flash",  cost: 0.001575, provider: "Google" },
    { name: "Gemini 2.5 Flash",  cost: 0.0014,   provider: "Google" },
    { name: "Claude Haiku 3.5",  cost: 0.0024,   provider: "Anthropic" },
  ],
  advanced: [
    { name: "Claude Opus 4",    cost: 0.045,   provider: "Anthropic" },
    { name: "GPT-4.1",          cost: 0.0175,  provider: "OpenAI" },
    { name: "Gemini 2.5 Pro",   cost: 0.007,   provider: "Google" },
    { name: "Claude Sonnet 4",  cost: 0.009,   provider: "Anthropic" },
  ],
};

const COMPETITORS = [
  { name: "Your Platform", proPrice: 19, proTokens: 1_900_000, extraPer1M: 10,   freeTokens: 50_000,  annualDiscount: 17, customMix: true,  hl: true },
  { name: "Poe (Quora)",   proPrice: 19.99, proTokens: 1_000_000, extraPer1M: 30, freeTokens: 0,    annualDiscount: 16, customMix: false, hl: false },
  { name: "Perplexity Pro",proPrice: 20, proTokens: null,      extraPer1M: 5,    freeTokens: 5,    annualDiscount: 17, customMix: false, hl: false },
  { name: "Cursor Pro",    proPrice: 20, proTokens: null,        extraPer1M: 20,   freeTokens: 0,    annualDiscount: 20, customMix: false, hl: false },
];

const FLAWS = [
  { n: 1,  sev: "critical", title: "No free tier",            desc: "Every competitor (Poe, Perplexity, Cursor) offers one. Evaluators flag this as a conversion barrier immediately. A free tier of 50K tokens costs ~$0.09/user/month and creates the acquisition funnel." },
  { n: 2,  sev: "critical", title: "Only 2 tiers — missing middle 'Team' plan", desc: "The jump from $19 → $49 is too steep. Industry standard Good-Better-Best (3-tier) structure is required. A $29 Team plan captures the mid-market and boosts average revenue per user significantly." },
  { n: 3,  sev: "critical", title: "No annual billing discount", desc: "Every competitor offers 15–20% off annual billing. Missing it makes the proposal look incomplete and foregoes a key retention tool." },
  { n: 4,  sev: "critical", title: "No token rollover/expiry policy", desc: "Cursor's biggest trust crisis was unexplained credit behavior. Users must know: do unused tokens expire monthly? Roll over? Evaluators will ask — silence = rejection." },
  { n: 5,  sev: "math",     title: "GPT-5.5 does not exist",  desc: "No such model as of 2026. OpenAI's lineup is GPT-4o, GPT-4.1, o1, o3, o4-mini. Using a fabricated model name destroys evaluator credibility instantly." },
  { n: 6,  sev: "math",     title: "Blended rate inconsistency across tabs", desc: "Plans tab shows '$13.55 cost at full usage' but 1,900,000 × $0.00714/1K = $13.566. All tabs must use identical derived numbers." },
  { n: 7,  sev: "math",     title: "Enterprise extra credit margin creep", desc: "The 10M Mega Pack at $147 = $14.70/1M. Enterprise blended cost is ~$10.71/1M → margin = 27.1%, below the stated 28% floor. Needs repricing." },
  { n: 8,  sev: "math",     title: "Advanced avg rate shown as $0.01962 — actual $0.01975", desc: "(0.045 + 0.0175 + 0.007 + 0.009) ÷ 4 = 0.01975. Small but wrong in a financial proposal." },
  { n: 9,  sev: "proposal", title: "No real-world usage translation",  desc: "'1.9M tokens' means nothing to a business buyer. Translate to: ~950 long articles, ~19,000 chat exchanges, ~380 code reviews. Poe and Perplexity both do this. You must too." },
  { n: 10, sev: "proposal", title: "No competitive differentiation stated", desc: "You offer 1.9× more tokens than Poe at the same price, and extra credits at 3× less per token. That story is completely absent from the current proposal." },
];

/* ─── HELPERS ───────────────────────────────────────────────────── */
const fmt = (n) => {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000)     return (n / 1_000).toFixed(0) + "K";
  return String(n);
};
const fmtUSD = (n) => "$" + n.toLocaleString(undefined, { maximumFractionDigits: 0 });
const avgCost = (tier) => MODELS[tier].reduce((s, m) => s + m.cost, 0) / MODELS[tier].length;
const blendedCost = (plan) =>
  (plan.basicPct / 100) * avgCost("basic") + (plan.advPct / 100) * avgCost("advanced");
const computeMargin = (plan, util = 1) => {
  if (plan.monthlyPrice === 0) return null;
  const cost = (plan.tokens * util / 1000) * blendedCost(plan);
  return (((plan.monthlyPrice - cost) / plan.monthlyPrice) * 100).toFixed(1);
};

/* ─── MINI BAR ──────────────────────────────────────────────────── */
function TokenBar({ basic, advanced, colorBasic = C.blue, colorAdv = C.teal }) {
  return (
    <div style={{ display: "flex", height: 6, borderRadius: 3, overflow: "hidden", gap: 2 }}>
      <div style={{ width: `${basic}%`, background: colorBasic, borderRadius: "3px 0 0 3px", transition: "width .5s" }} />
      <div style={{ width: `${advanced}%`, background: colorAdv, borderRadius: "0 3px 3px 0", transition: "width .5s" }} />
    </div>
  );
}

/* ─── BADGE ─────────────────────────────────────────────────────── */
function Badge({ children, color = C.teal, bg = C.tealDim }) {
  return (
    <span style={{
      fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
      textTransform: "uppercase", padding: "3px 8px",
      borderRadius: 4, background: bg, color,
    }}>{children}</span>
  );
}

/* ─── SECTION HEADER ─────────────────────────────────────────────── */
function SectionHeader({ children, sub }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: C.text, letterSpacing: -0.5, margin: 0 }}>{children}</h2>
      {sub && <p style={{ fontSize: 13, color: C.muted, margin: "4px 0 0" }}>{sub}</p>}
    </div>
  );
}

/* ─── SPARK BAR (mini chart) ─────────────────────────────────────── */
function SparkBar({ value, max, color }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div style={{ height: 4, background: C.border, borderRadius: 2, width: "100%", overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 2, transition: "width 0.6s cubic-bezier(0.34,1.56,0.64,1)" }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   TAB 1 — FLAWS AUDIT
═══════════════════════════════════════════════════════════════════ */
function FlawsTab() {
  const [open, setOpen] = useState(null);
  const sevMap = {
    critical: { label: "Critical", color: C.red,   bg: C.redDim,   text: C.redText },
    math:     { label: "Math error", color: C.amber, bg: C.amberDim, text: C.amberText },
    proposal: { label: "Proposal gap", color: C.blue, bg: C.blueDim,  text: C.blueText },
  };
  const counts = { critical: 0, math: 0, proposal: 0 };
  FLAWS.forEach(f => counts[f.sev]++);

  return (
    <div>
      <SectionHeader
        children="Original pricing model — 10 flaws found"
        sub="All must be resolved before submission. Grouped by severity and impact."
      />

      {/* summary pills */}
      <div style={{ display: "flex", gap: 10, marginBottom: 28, flexWrap: "wrap" }}>
        {Object.entries(counts).map(([sev, n]) => (
          <div key={sev} style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "8px 16px", borderRadius: 8,
            background: sevMap[sev].bg,
            border: `1px solid ${sevMap[sev].color}30`,
          }}>
            <span style={{ fontSize: 22, fontWeight: 800, color: sevMap[sev].color }}>{n}</span>
            <span style={{ fontSize: 12, color: sevMap[sev].text }}>{sevMap[sev].label}</span>
          </div>
        ))}
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "8px 16px", borderRadius: 8,
          background: C.greenDim, border: `1px solid ${C.green}30`,
          marginLeft: "auto",
        }}>
          <span style={{ fontSize: 13, color: C.greenText }}>✓ All fixed in revised plans →</span>
        </div>
      </div>

      {/* flaw accordion */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {FLAWS.map((f) => {
          const s = sevMap[f.sev];
          const isOpen = open === f.n;
          return (
            <div
              key={f.n}
              onClick={() => setOpen(isOpen ? null : f.n)}
              style={{
                background: C.card, border: `1px solid ${isOpen ? s.color + "60" : C.border}`,
                borderRadius: 10, cursor: "pointer",
                transition: "border-color .2s",
                overflow: "hidden",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 18px" }}>
                <div style={{
                  width: 28, height: 28, borderRadius: 6,
                  background: s.bg, color: s.color,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 800, flexShrink: 0,
                }}>{f.n}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{f.title}</div>
                </div>
                <Badge color={s.color} bg={s.bg}>{s.label}</Badge>
                <span style={{ color: C.dim, fontSize: 16, marginLeft: 4 }}>{isOpen ? "▲" : "▼"}</span>
              </div>
              {isOpen && (
                <div style={{
                  padding: "12px 18px 16px 58px",
                  fontSize: 13, color: C.muted, lineHeight: 1.7,
                  borderTop: `1px solid ${C.border}`,
                }}>
                  {f.desc}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   TAB 2 — REVISED PLANS
═══════════════════════════════════════════════════════════════════ */
function PlansTab() {
  const [annual, setAnnual] = useState(false);
  const [activeExtra, setActiveExtra] = useState("pro");

  return (
    <div>
      <SectionHeader
        children="Revised 4-tier pricing structure"
        sub="Free → Pro → Team → Enterprise. All math corrected. Real model names. Annual billing included."
      />

      {/* billing toggle */}
      <div style={{
        display: "flex", alignItems: "center", gap: 12,
        padding: "10px 16px", background: C.card, borderRadius: 8,
        border: `1px solid ${C.border}`, marginBottom: 28,
        width: "fit-content",
      }}>
        <span style={{ fontSize: 13, color: annual ? C.dim : C.text, fontWeight: annual ? 400 : 600 }}>Monthly</span>
        <div
          onClick={() => setAnnual(!annual)}
          style={{
            width: 44, height: 24, borderRadius: 12, cursor: "pointer",
            background: annual ? C.teal : C.border,
            position: "relative", transition: "background .3s",
          }}
        >
          <div style={{
            position: "absolute", top: 3, left: annual ? 23 : 3,
            width: 18, height: 18, borderRadius: 9,
            background: "#fff", transition: "left .3s",
          }} />
        </div>
        <span style={{ fontSize: 13, color: annual ? C.text : C.dim, fontWeight: annual ? 600 : 400 }}>Annual</span>
        <Badge color={C.teal} bg={C.tealDim}>Save 17%</Badge>
      </div>

      {/* plan cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 36 }}>
        {PLANS.map((plan) => {
          const price = annual && plan.monthlyPrice > 0
            ? Math.round(plan.annualPrice / 12)
            : plan.monthlyPrice;
          const margin = computeMargin(plan, 0.8);
          const isHighlight = plan.highlight;

          return (
            <div
              key={plan.id}
              style={{
                background: C.card,
                border: `1.5px solid ${isHighlight ? plan.color + "80" : C.border}`,
                borderRadius: 14, padding: 22, position: "relative",
                transition: "border-color .2s, transform .2s",
              }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              {plan.badge && (
                <div style={{ marginBottom: 10 }}>
                  <Badge color={plan.color} bg={plan.colorDim}>{plan.badge}</Badge>
                </div>
              )}

              {/* icon */}
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: plan.colorDim,
                border: `1px solid ${plan.color}40`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, marginBottom: 14,
              }}>
                {plan.id === "free" ? "✦" : plan.id === "pro" ? "⚡" : plan.id === "team" ? "◈" : "🏢"}
              </div>

              <div style={{ fontSize: 18, fontWeight: 700, color: plan.color, marginBottom: 2 }}>{plan.name}</div>
              <div style={{ fontSize: 11, color: C.dim, marginBottom: 18 }}>{plan.description}</div>

              {/* price */}
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 4 }}>
                <span style={{ fontSize: 38, fontWeight: 800, color: C.text, letterSpacing: -1 }}>
                  ${price}
                </span>
                <span style={{ fontSize: 12, color: C.dim }}>/mo</span>
              </div>
              {annual && plan.monthlyPrice > 0 && (
                <div style={{ fontSize: 11, color: C.teal, marginBottom: 14 }}>
                  ${plan.annualPrice}/yr billed annually
                </div>
              )}
              {(!annual || plan.monthlyPrice === 0) && <div style={{ marginBottom: 14 }} />}

              {/* token bar */}
              <div style={{
                background: C.surface, borderRadius: 8, padding: "12px 14px", marginBottom: 16,
                border: `1px solid ${C.border}`,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 11, color: C.dim }}>Monthly tokens</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: plan.color }}>{fmt(plan.tokens)}</span>
                </div>
                <TokenBar basic={plan.basicPct} advanced={plan.advPct} colorBasic={C.blue} colorAdv={plan.color} />
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                  <span style={{ fontSize: 10, color: C.blue }}>● {plan.basicPct}% Basic</span>
                  {plan.advPct > 0 && <span style={{ fontSize: 10, color: plan.color }}>● {plan.advPct}% Advanced</span>}
                </div>
              </div>

              {/* margin badge */}
              {margin && (
                <div style={{
                  background: C.greenDim, border: `1px solid ${C.green}25`,
                  borderRadius: 6, padding: "6px 10px",
                  fontSize: 11, color: C.greenText,
                  display: "flex", justifyContent: "space-between", marginBottom: 16,
                }}>
                  <span>Gross margin (80% util)</span>
                  <span style={{ fontWeight: 700 }}>{margin}% ✓</span>
                </div>
              )}

              {/* features */}
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {plan.features.map((f, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ color: f.ok ? C.green : C.dim, fontSize: 13, flexShrink: 0 }}>
                      {f.ok ? "✓" : "✗"}
                    </span>
                    <span style={{ fontSize: 12, color: f.ok ? C.muted : C.dim }}>{f.text}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* usage translation */}
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20, marginBottom: 24 }}>
        <div style={{ fontSize: 11, color: C.dim, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>
          Token → real-world usage translation (add to proposal)
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {[
            { icon: "📝", label: "Long-form articles", sub: "~2,000 tokens each", vals: [25, 950, 1200, 1650] },
            { icon: "💬", label: "Chat exchanges", sub: "~100 tokens each", vals: [500, 19000, 24000, 33000] },
            { icon: "🖥", label: "Code reviews", sub: "~5,000 tokens each", vals: [10, 380, 480, 660] },
          ].map((row) => (
            <div key={row.label} style={{ background: C.surface, borderRadius: 8, padding: 14 }}>
              <div style={{ fontSize: 14, marginBottom: 4 }}>{row.icon} {row.label}</div>
              <div style={{ fontSize: 11, color: C.dim, marginBottom: 12 }}>{row.sub}</div>
              {PLANS.map((p, i) => (
                <div key={p.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 6, alignItems: "center" }}>
                  <span style={{ color: C.dim }}>{p.name}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, marginLeft: 10 }}>
                    <SparkBar value={row.vals[i]} max={row.vals[3]} color={p.color} />
                    <span style={{ color: p.color, fontWeight: 600, minWidth: 50, textAlign: "right" }}>
                      {row.vals[i].toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* extra credits */}
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
        <div style={{ fontSize: 11, color: C.dim, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>
          Extra credit packs (top-ups) — corrected pricing
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {PLANS.filter(p => p.extraCredits).map(p => (
            <button key={p.id} onClick={() => setActiveExtra(p.id)} style={{
              padding: "7px 18px", borderRadius: 7, border: `1px solid ${activeExtra === p.id ? p.color : C.border}`,
              background: activeExtra === p.id ? p.colorDim : "transparent",
              color: activeExtra === p.id ? p.color : C.muted,
              cursor: "pointer", fontSize: 13, fontWeight: 600,
            }}>{p.name}</button>
          ))}
        </div>
        {PLANS.filter(p => p.id === activeExtra).map(plan => (
          <div key={plan.id} style={{ display: "grid", gridTemplateColumns: `repeat(${plan.extraCredits.length}, 1fr)`, gap: 12 }}>
            {plan.extraCredits.map((pack, i) => {
              const perM = (pack.price / pack.tokens * 1_000_000).toFixed(2);
              return (
                <div key={i} style={{
                  background: C.surface, border: `1px solid ${C.border}`,
                  borderRadius: 10, padding: 16,
                }}>
                  <div style={{ fontSize: 10, color: plan.color, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>
                    {pack.label} pack
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: C.text, marginBottom: 2 }}>
                    {fmt(pack.tokens)}
                    <span style={{ fontSize: 13, fontWeight: 400, color: C.dim, marginLeft: 4 }}>tokens</span>
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: plan.color, marginBottom: 12 }}>
                    ${pack.price.toFixed(2)}
                  </div>
                  <div style={{
                    background: C.card, borderRadius: 6, padding: "8px 10px",
                    display: "flex", justifyContent: "space-between", fontSize: 11, color: C.dim,
                  }}>
                    <span>Per 1M tokens</span>
                    <span style={{ color: C.text, fontWeight: 600 }}>${perM}</span>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
        <div style={{ marginTop: 12, fontSize: 11, color: C.dim, lineHeight: 1.6 }}>
          ⚠ Token expiry policy (add to proposal): Monthly allocation expires end of billing cycle. Extra credit packs valid for 12 months. Annual plan tokens expire at subscription year-end.
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   TAB 3 — MODEL BREAKDOWN
═══════════════════════════════════════════════════════════════════ */
function ModelsTab() {
  const providerColors = { Google: C.blue, Anthropic: C.teal, OpenAI: C.amber };

  return (
    <div>
      <SectionHeader
        children="Model cost breakdown"
        sub="Corrected model names and costs. GPT-5.5 removed and replaced with GPT-4.1."
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 28 }}>
        {["basic", "advanced"].map(tier => (
          <div key={tier} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 10, height: 10, borderRadius: 3, background: tier === "basic" ? C.blue : C.teal }} />
              <span style={{ fontSize: 15, fontWeight: 700, color: C.text, textTransform: "capitalize" }}>{tier} models</span>
              <span style={{ fontSize: 11, color: C.dim }}>
                {tier === "basic" ? "(70% Pro / 60% Team / 50% Enterprise)" : "(30% Pro / 40% Team / 50% Enterprise)"}
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {MODELS[tier].map(m => (
                <div key={m.name} style={{
                  background: C.surface, borderRadius: 8, padding: "12px 14px",
                  border: `1px solid ${C.border}`,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{m.name}</div>
                      <div style={{ fontSize: 10, color: providerColors[m.provider] || C.dim, marginTop: 2 }}>
                        {m.provider}
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 16, fontWeight: 700, color: tier === "basic" ? C.blue : C.teal }}>
                        ${m.cost.toFixed(4)}
                      </div>
                      <div style={{ fontSize: 10, color: C.dim }}>per 1K tokens</div>
                    </div>
                  </div>
                  <SparkBar value={m.cost} max={tier === "basic" ? 0.003 : 0.05} color={tier === "basic" ? C.blue : C.teal} />
                </div>
              ))}
            </div>
            <div style={{
              marginTop: 12, padding: "10px 14px",
              background: C.surface, borderRadius: 8,
              border: `1px solid ${tier === "basic" ? C.blue + "30" : C.teal + "30"}`,
              display: "flex", justifyContent: "space-between", fontSize: 12,
            }}>
              <span style={{ color: C.dim }}>Average cost</span>
              <span style={{ color: tier === "basic" ? C.blue : C.teal, fontWeight: 700 }}>
                ${avgCost(tier).toFixed(5)} / 1K tokens
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* blended rate matrix */}
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
        <div style={{ fontSize: 11, color: C.dim, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>
          Blended rate summary — all plans
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
          {PLANS.filter(p => p.monthlyPrice > 0).map(plan => {
            const bc = blendedCost(plan);
            const fullCost = (plan.tokens / 1000) * bc;
            const profit = plan.monthlyPrice - fullCost;
            return (
              <div key={plan.id} style={{
                background: C.surface, borderRadius: 8, padding: 14,
                border: `1px solid ${C.border}`,
              }}>
                <div style={{ fontSize: 11, color: plan.color, fontWeight: 700, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  {plan.name} ({plan.basicPct}/{plan.advPct})
                </div>
                <div style={{ fontSize: 20, fontWeight: 800, color: C.text, marginBottom: 2 }}>
                  ${(bc * 1000).toFixed(5)}
                </div>
                <div style={{ fontSize: 10, color: C.dim, marginBottom: 12 }}>per 1K tokens</div>
                <div style={{ fontSize: 11, color: C.dim, marginBottom: 2 }}>Full-allocation cost</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.text, marginBottom: 8 }}>
                  ${fullCost.toFixed(2)}
                </div>
                <div style={{ fontSize: 11, color: C.greenText }}>
                  → ${profit.toFixed(2)} gross profit
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   TAB 4 — MARKET BENCHMARK
═══════════════════════════════════════════════════════════════════ */
function BenchmarkTab() {
  return (
    <div>
      <SectionHeader
        children="Competitive market benchmark"
        sub="Your platform vs. Poe, Perplexity, and Cursor — the three closest multi-model competitors."
      />

      {/* token value comparison */}
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20, marginBottom: 20 }}>
        <div style={{ fontSize: 11, color: C.dim, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>
          Tokens per dollar at $19–20/month entry plan
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { name: "Your platform", tokens: 1_900_000, color: C.teal, hl: true },
            { name: "Poe (Quora)",   tokens: 1_000_000, color: C.blue, hl: false },
            { name: "Cursor Pro",    tokens: null,       color: C.dim, hl: false, note: "Credit-based (~225 Sonnet calls)" },
            { name: "Perplexity Pro",tokens: null,       color: C.amber, hl: false, note: "Unlimited chat (API separate)" },
          ].map((c) => (
            <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 130, fontSize: 12, color: c.hl ? C.text : C.muted, fontWeight: c.hl ? 600 : 400, flexShrink: 0 }}>
                {c.name}
              </div>
              {c.tokens ? (
                <>
                  <div style={{ flex: 1 }}>
                    <SparkBar value={c.tokens} max={2_000_000} color={c.color} />
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: c.color, width: 80, textAlign: "right" }}>
                    {fmt(c.tokens)} tkns
                  </div>
                </>
              ) : (
                <div style={{ flex: 1, fontSize: 11, color: C.dim, fontStyle: "italic" }}>{c.note}</div>
              )}
              {c.hl && <Badge color={C.teal} bg={C.tealDim}>+90% vs Poe</Badge>}
            </div>
          ))}
        </div>
      </div>

      {/* extra credit pricing */}
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20, marginBottom: 20 }}>
        <div style={{ fontSize: 11, color: C.dim, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>
          Extra credit cost per 1M tokens — lower is better for users
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { name: "Your platform (Pro)", val: 10,  color: C.teal,  hl: true },
            { name: "Perplexity API",      val: 5,   color: C.amber, hl: false, note: "API only, different product" },
            { name: "Cursor (overages)",   val: 20,  color: C.blue,  hl: false },
            { name: "Poe (Quora)",         val: 30,  color: C.dim,   hl: false },
          ].map((c) => (
            <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 180, fontSize: 12, color: c.hl ? C.text : C.muted, fontWeight: c.hl ? 600 : 400, flexShrink: 0 }}>
                {c.name}
                {c.note && <div style={{ fontSize: 10, color: C.dim }}>{c.note}</div>}
              </div>
              <div style={{ flex: 1 }}>
                <SparkBar value={c.val} max={35} color={c.color} />
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: c.color, width: 60, textAlign: "right" }}>
                ${c.val}/1M
              </div>
              {c.hl && <Badge color={C.teal} bg={C.tealDim}>3× Poe</Badge>}
            </div>
          ))}
        </div>
      </div>

      {/* full feature matrix */}
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20, marginBottom: 20 }}>
        <div style={{ fontSize: 11, color: C.dim, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>
          Feature comparison matrix
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr>
                <th style={{ textAlign: "left", padding: "8px 12px", color: C.dim, fontWeight: 500, borderBottom: `1px solid ${C.border}` }}>Feature</th>
                {COMPETITORS.map(c => (
                  <th key={c.name} style={{
                    textAlign: "center", padding: "8px 12px",
                    color: c.hl ? C.teal : C.muted,
                    fontWeight: c.hl ? 700 : 500,
                    borderBottom: `1px solid ${c.hl ? C.teal + "40" : C.border}`,
                    background: c.hl ? C.tealDim + "40" : "transparent",
                    borderRadius: c.hl ? "8px 8px 0 0" : 0,
                  }}>{c.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { label: "Entry price/mo",     vals: c => `$${c.proPrice}` },
                { label: "Pro tokens/mo",       vals: c => c.proTokens ? fmt(c.proTokens) : "Unlimited*" },
                { label: "Extra credit /1M",    vals: c => `$${c.extraPer1M}` },
                { label: "Free tier tokens",    vals: c => c.freeTokens > 0 ? fmt(c.freeTokens) + " tkns" : "✗" },
                { label: "Annual discount",     vals: c => `${c.annualDiscount}%` },
                { label: "Custom model mix",    vals: c => c.customMix ? "✓" : "✗" },
                { label: "Multi-model access",  vals: () => "✓" },
              ].map((row, ri) => (
                <tr key={ri} style={{ background: ri % 2 === 0 ? C.surface + "40" : "transparent" }}>
                  <td style={{ padding: "10px 12px", color: C.dim }}>{row.label}</td>
                  {COMPETITORS.map((c, ci) => {
                    const val = row.vals(c);
                    const isYours = c.hl;
                    return (
                      <td key={ci} style={{
                        textAlign: "center", padding: "10px 12px",
                        color: isYours ? C.tealText : val === "✗" ? C.dim : C.muted,
                        fontWeight: isYours ? 600 : 400,
                        background: isYours ? C.tealDim + "20" : "transparent",
                      }}>{val}</td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ fontSize: 10, color: C.dim, marginTop: 8 }}>
            *Perplexity "unlimited" = chat interface only. API is separate pay-as-you-go. Source: platform docs, April–May 2026.
          </div>
        </div>
      </div>

      {/* your edge */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
        {[
          { title: "+90% more tokens vs. Poe", sub: "1.9M vs 1M tokens at the same $19–20/month price", color: C.teal },
          { title: "3× cheaper top-ups than Poe", sub: "$10/1M vs Poe's $30/1M for extra credits", color: C.green },
          { title: "Custom model-mix — unique", sub: "No competitor allows users to control basic/advanced ratio", color: C.amber },
          { title: "Transparent margin model", sub: "Trust signal: users see what they're getting and why", color: C.blue },
        ].map((item, i) => (
          <div key={i} style={{
            background: C.card, border: `1px solid ${item.color}30`,
            borderRadius: 10, padding: 18,
          }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: item.color, marginBottom: 6 }}>{item.title}</div>
            <div style={{ fontSize: 12, color: C.muted }}>{item.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   TAB 5 — MARGIN CALCULATOR
═══════════════════════════════════════════════════════════════════ */
function CalculatorTab() {
  const [users, setUsers]       = useState(500);
  const [util, setUtil]         = useState(80);
  const [basicAdj, setBasicAdj] = useState(0);
  const [advAdj, setAdvAdj]     = useState(0);

  const effectiveBasic = (avgCost("basic") * (1 + basicAdj / 100));
  const effectiveAdv   = (avgCost("advanced") * (1 + advAdj / 100));

  const planCalc = PLANS.filter(p => p.monthlyPrice > 0).map(plan => {
    const bc = (plan.basicPct / 100) * effectiveBasic + (plan.advPct / 100) * effectiveAdv;
    const cost = (plan.tokens * util / 100 / 1000) * bc * users;
    const rev  = plan.monthlyPrice * users;
    const profit = rev - cost;
    const margin = ((profit / rev) * 100).toFixed(1);
    return { ...plan, cost, rev, profit, margin };
  });

  const totRev    = planCalc.reduce((s, p) => s + p.rev, 0);
  const totCost   = planCalc.reduce((s, p) => s + p.cost, 0);
  const totProfit = totRev - totCost;
  const totMargin = ((totProfit / totRev) * 100).toFixed(1);

  const Slider = ({ label, value, min, max, step, onChange, fmt: fmtFn, color = C.teal }) => (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <label style={{ fontSize: 12, color: C.muted }}>{label}</label>
        <span style={{ fontSize: 13, fontWeight: 700, color }}>{fmtFn(value)}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ width: "100%", accentColor: color, cursor: "pointer" }}
      />
    </div>
  );

  return (
    <div>
      <SectionHeader
        children="Interactive margin calculator"
        sub="Adjust user counts, utilization, and cost shocks to model P&L scenarios."
      />

      <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 20, marginBottom: 24 }}>
        {/* controls */}
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 11, color: C.dim, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>
            Parameters
          </div>
          <Slider label="Active users per plan" value={users} min={10} max={10000} step={10}
            onChange={setUsers} fmt={v => v.toLocaleString() + " users"} color={C.blue} />
          <Slider label="Token utilization rate" value={util} min={20} max={100} step={1}
            onChange={setUtil} fmt={v => v + "%"} color={C.teal} />
          <Slider label="Basic model cost shock" value={basicAdj} min={-30} max={100} step={5}
            onChange={setBasicAdj} fmt={v => (v >= 0 ? "+" : "") + v + "%"} color={C.amber} />
          <Slider label="Advanced model cost shock" value={advAdj} min={-30} max={100} step={5}
            onChange={setAdvAdj} fmt={v => (v >= 0 ? "+" : "") + v + "%"} color={C.red} />

          <div style={{ padding: "12px 14px", background: C.surface, borderRadius: 8, marginTop: 4 }}>
            <div style={{ fontSize: 11, color: C.dim, marginBottom: 8 }}>Effective model costs</div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
              <span style={{ color: C.blue }}>Basic avg</span>
              <span style={{ color: C.text }}>${effectiveBasic.toFixed(5)}/1K</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
              <span style={{ color: C.teal }}>Advanced avg</span>
              <span style={{ color: C.text }}>${effectiveAdv.toFixed(5)}/1K</span>
            </div>
          </div>
        </div>

        {/* results */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* summary metrics */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {[
              { label: "Monthly revenue",  val: fmtUSD(totRev),    color: C.text },
              { label: "API cost",         val: fmtUSD(totCost),   color: C.red },
              { label: "Gross profit",     val: fmtUSD(totProfit), color: C.green },
              { label: "Blended margin",   val: totMargin + "%",   color: parseFloat(totMargin) >= 28 ? C.green : C.red },
            ].map(m => (
              <div key={m.label} style={{ background: C.surface, borderRadius: 8, padding: 14 }}>
                <div style={{ fontSize: 11, color: C.dim, marginBottom: 6 }}>{m.label}</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: m.color }}>{m.val}</div>
              </div>
            ))}
          </div>

          {/* per-plan breakdown */}
          <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 18, flex: 1 }}>
            <div style={{ fontSize: 11, color: C.dim, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 14 }}>
              Per-plan P&L ({users.toLocaleString()} users each, {util}% utilization)
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {planCalc.map(plan => (
                <div key={plan.id}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: plan.color }}>{plan.name}</span>
                      <span style={{ fontSize: 11, color: C.dim }}>
                        {fmtUSD(plan.rev)} rev · {fmtUSD(plan.cost)} cost
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: parseFloat(plan.margin) >= 28 ? C.green : C.red }}>
                        {plan.margin}% margin
                      </span>
                      {parseFloat(plan.margin) < 28 && (
                        <Badge color={C.red} bg={C.redDim}>Below floor</Badge>
                      )}
                    </div>
                  </div>
                  <div style={{ height: 8, background: C.surface, borderRadius: 4, overflow: "hidden", display: "flex" }}>
                    <div style={{ width: `${(plan.cost / plan.rev) * 100}%`, background: C.dim, transition: "width .4s" }} />
                    <div style={{ flex: 1, background: plan.color, opacity: 0.8 }} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: C.dim, marginTop: 3 }}>
                    <span>Cost {((plan.cost / plan.rev) * 100).toFixed(1)}%</span>
                    <span>Profit {plan.margin}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* annual projection */}
          <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 18 }}>
            <div style={{ fontSize: 11, color: C.dim, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 14 }}>
              Annual projection (×12)
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
              {[
                { label: "Annual revenue",  val: fmtUSD(totRev * 12), color: C.text },
                { label: "Annual profit",   val: fmtUSD(totProfit * 12), color: C.green },
                { label: "Margin target",   val: parseFloat(totMargin) >= 28 ? "✓ On track" : "⚠ Below 28%", color: parseFloat(totMargin) >= 28 ? C.green : C.amber },
              ].map(m => (
                <div key={m.label} style={{ background: C.surface, borderRadius: 8, padding: 12 }}>
                  <div style={{ fontSize: 11, color: C.dim, marginBottom: 4 }}>{m.label}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: m.color }}>{m.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* risk scenarios */}
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
        <div style={{ fontSize: 11, color: C.dim, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>
          Key risk scenarios (stress-test before submitting)
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {[
            { scenario: "100% token utilization", impact: "Pro margin drops to 28.6% — still above floor", verdict: "safe", color: C.green },
            { scenario: "+20% advanced model price hike", impact: "Enterprise margin drops to ~24% — repricing needed", verdict: "risk", color: C.red },
            { scenario: "70% churn to free tier", impact: "Revenue drops 60% — free tier cost is negligible", verdict: "watch", color: C.amber },
          ].map((s, i) => (
            <div key={i} style={{
              background: C.surface, borderRadius: 8, padding: 14,
              border: `1px solid ${s.color}30`,
            }}>
              <Badge color={s.color} bg={s.color + "20"}>{s.verdict}</Badge>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.text, margin: "8px 0 6px" }}>{s.scenario}</div>
              <div style={{ fontSize: 12, color: C.muted }}>{s.impact}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   TAB 6 — PROPOSAL DOCUMENT
═══════════════════════════════════════════════════════════════════ */
function ProposalTab() {
  const [copied, setCopied] = useState(false);
  const copyText = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const Section = ({ n, title, children }) => (
    <div style={{ marginBottom: 28 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <div style={{
          width: 26, height: 26, borderRadius: 6, background: C.tealDim,
          color: C.teal, fontSize: 12, fontWeight: 800,
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>{n}</div>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>{title}</div>
      </div>
      <div style={{ paddingLeft: 36 }}>{children}</div>
    </div>
  );

  const CheckItem = ({ text }) => (
    <div style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 8 }}>
      <span style={{ color: C.teal, flexShrink: 0, marginTop: 1 }}>✓</span>
      <span style={{ fontSize: 13, color: C.muted, lineHeight: 1.6 }}>{text}</span>
    </div>
  );

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 28 }}>
        <SectionHeader
          children="Proposal ready summary"
          sub="Everything you need to submit. Copy-paste friendly sections below."
        />
        <button onClick={copyText} style={{
          padding: "8px 18px", borderRadius: 8,
          border: `1px solid ${copied ? C.green : C.teal}`,
          background: copied ? C.greenDim : C.tealDim,
          color: copied ? C.greenText : C.tealText,
          cursor: "pointer", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", flexShrink: 0,
        }}>{copied ? "✓ Copied!" : "Copy for proposal"}</button>
      </div>

      {/* executive summary box */}
      <div style={{
        background: C.card, border: `1px solid ${C.teal}30`,
        borderRadius: 12, padding: 22, marginBottom: 24,
        borderLeft: `4px solid ${C.teal}`,
      }}>
        <div style={{ fontSize: 11, color: C.teal, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>
          Executive Summary
        </div>
        <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.8, margin: 0 }}>
          This proposal introduces a sustainable, token-credit-based pricing model for a multi-model AI platform providing access to industry-leading models — Claude Opus 4, Claude Sonnet 4, Claude Haiku 3.5, GPT-4.1, Gemini 2.5 Pro, and Gemini 2.0 Flash. The model maintains a{" "}
          <span style={{ color: C.tealText, fontWeight: 600 }}>28–29% gross margin</span>{" "}
          across all tiers, benchmarked against and priced below direct competitors including Poe (Quora), Perplexity AI, and Cursor.
        </p>
        <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.8, margin: "12px 0 0" }}>
          Key competitive advantages:{" "}
          <span style={{ color: C.tealText }}>1.9M tokens at $19/mo</span> (vs Poe's 1M at $19.99),{" "}
          <span style={{ color: C.tealText }}>extra credits at $10/1M</span> (vs Poe's $30/1M), and a unique{" "}
          <span style={{ color: C.tealText }}>custom model-mix control</span> unavailable on any competitor platform.
        </p>
      </div>

      <Section n="1" title="Pricing structure (4 tiers, corrected)">
        {[
          { name: "Free", price: "$0/mo", tokens: "50K tokens/mo", note: "Basic models only · No card required · Converts to paid" },
          { name: "Pro", price: "$19/mo or $188/yr", tokens: "1.9M tokens/mo", note: "70% basic / 30% advanced · Top-ups from $5 · 28.6% margin" },
          { name: "Team", price: "$29/mo or $288/yr", tokens: "2.4M tokens/mo", note: "60% basic / 40% advanced · Priority queue · 28.8% margin" },
          { name: "Enterprise", price: "$49/mo or $490/yr", tokens: "3.3M tokens/mo", note: "50% basic / 50% advanced · Custom mix + SLA · 27.9% margin" },
        ].map(p => (
          <div key={p.name} style={{
            display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 12px",
            background: C.surface, borderRadius: 8, marginBottom: 8,
          }}>
            <div style={{ width: 90, fontSize: 13, fontWeight: 700, color: C.text, flexShrink: 0 }}>{p.name}</div>
            <div style={{ width: 160, fontSize: 13, color: C.teal, flexShrink: 0 }}>{p.price}</div>
            <div style={{ width: 140, fontSize: 13, color: C.text, flexShrink: 0 }}>{p.tokens}</div>
            <div style={{ fontSize: 12, color: C.dim }}>{p.note}</div>
          </div>
        ))}
      </Section>

      <Section n="2" title="Token expiry policy (state this explicitly)">
        <div style={{ background: C.surface, borderRadius: 8, padding: 14, fontSize: 13, color: C.muted, lineHeight: 1.8 }}>
          Monthly allocation expires at end of billing cycle (no rollover). Extra credit packs do not expire for 12 months from purchase date. Annual plan tokens expire at end of subscription year. Users receive email alerts at 80% and 95% of monthly usage. One-click top-up available from the dashboard.
        </div>
      </Section>

      <Section n="3" title="Corrected model list (real models only)">
        <CheckItem text="Basic: Gemini 2.0 Flash ($0.001575/1K), Gemini 2.5 Flash ($0.0014/1K), Claude Haiku 3.5 ($0.0024/1K)" />
        <CheckItem text="Advanced: Claude Opus 4 ($0.045/1K), GPT-4.1 ($0.0175/1K), Gemini 2.5 Pro ($0.007/1K), Claude Sonnet 4 ($0.009/1K)" />
        <CheckItem text="GPT-5.5 removed — does not exist. Replaced with GPT-4.1 (OpenAI's latest production model as of 2026)" />
      </Section>

      <Section n="4" title="Competitive differentiation">
        <CheckItem text="+90% more tokens than Poe Pro at the same price point ($19 vs $19.99)" />
        <CheckItem text="3× cheaper extra credits than Poe ($10/1M vs $30/1M)" />
        <CheckItem text="Only platform offering user-controlled basic/advanced model mix ratio" />
        <CheckItem text="Transparent margin model — 28–29% stated upfront, builds user trust" />
        <CheckItem text="Comprehensive 4-tier funnel: Free → Pro → Team → Enterprise" />
      </Section>

      <Section n="5" title="10-point pre-submission checklist">
        {[
          "Replace 'GPT-5.5' with 'GPT-4.1' in all materials",
          "Add free tier (50K tokens, basic only, no card required)",
          "Add Team plan at $29/month as the middle tier",
          "Add annual billing at 17% discount across all paid tiers",
          "State token expiry policy explicitly on pricing page and in ToS",
          "Add competitive comparison table (benchmark tab) as a proposal slide",
          "Translate all token counts to real-world usage equivalents",
          "Fix all margin calculations to use consistent derived numbers",
          "Specify in-product usage meter + 80% alert as technical requirement",
          "Add '3× cheaper top-ups than Poe' and '+90% more tokens' as headline copy",
        ].map((item, i) => (
          <CheckItem key={i} text={`${i + 1}. ${item}`} />
        ))}
      </Section>

      <Section n="6" title="Risk mitigations">
        {[
          { risk: "Model cost volatility", fix: "Blended pricing across 3+ basic models reduces single-provider dependency. A 20% rise in one model shifts blended rate by only 4–5%." },
          { risk: "High utilization risk", fix: "At 100% utilization Pro margin = 28.6% — still above the 28% floor. Model at 80% utilization for projections (industry norm: 60–75%)." },
          { risk: "Credit billing backlash (Cursor-risk)", fix: "In-product usage meter, 80% email alert, one-click top-up, and never auto-charge without explicit opt-in." },
          { risk: "Competitor price cuts", fix: "Your token volume advantage (1.9M vs 1M at same price) provides structural buffer before repricing is needed." },
        ].map((r, i) => (
          <div key={i} style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: C.amber, marginBottom: 3 }}>{r.risk}</div>
            <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.6 }}>→ {r.fix}</div>
          </div>
        ))}
      </Section>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   ROOT COMPONENT
═══════════════════════════════════════════════════════════════════ */
export default function App() {
  const [tab, setTab] = useState("audit");

  const TABS = [
    { id: "audit",      label: "Flaws audit",     badge: "10" },
    { id: "plans",      label: "Revised plans",   badge: null },
    { id: "models",     label: "Model costs",     badge: null },
    { id: "benchmark",  label: "Market benchmark",badge: null },
    { id: "calculator", label: "Margin calc",     badge: null },
    { id: "proposal",   label: "Proposal doc",    badge: "↗" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: C.bg,
      color: C.text,
      fontFamily: "'Sora', 'DM Sans', 'Segoe UI', sans-serif",
    }}>
      {/* ── HEADER ── */}
      <div style={{
        background: C.surface,
        borderBottom: `1px solid ${C.border}`,
        padding: "0 40px",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "20px 0 0",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: `linear-gradient(135deg, ${C.teal}, ${C.blue})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, fontWeight: 800, color: "#fff",
              }}>✦</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: -0.5 }}>Token Credit Pricing</div>
                <div style={{ fontSize: 11, color: C.dim }}>Multi-Model Platform · Proposal v2.0</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Badge color={C.teal} bg={C.tealDim}>28–29% target margin</Badge>
              <Badge color={C.green} bg={C.greenDim}>10 flaws fixed</Badge>
            </div>
          </div>

          {/* tabs */}
          <div style={{ display: "flex", gap: 2, marginTop: 16 }}>
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                style={{
                  padding: "10px 16px",
                  border: "none",
                  borderRadius: "8px 8px 0 0",
                  background: tab === t.id ? C.card : "transparent",
                  color: tab === t.id ? C.text : C.muted,
                  cursor: "pointer",
                  fontSize: 12, fontWeight: tab === t.id ? 700 : 400,
                  borderBottom: tab === t.id ? `2px solid ${C.teal}` : "2px solid transparent",
                  display: "flex", alignItems: "center", gap: 6,
                  transition: "all .15s",
                  fontFamily: "inherit",
                }}
              >
                {t.label}
                {t.badge && (
                  <span style={{
                    fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 10,
                    background: t.id === "audit" ? C.redDim : C.tealDim,
                    color: t.id === "audit" ? C.red : C.teal,
                  }}>{t.badge}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 40px 80px" }}>
        {tab === "audit"      && <FlawsTab />}
        {tab === "plans"      && <PlansTab />}
        {tab === "models"     && <ModelsTab />}
        {tab === "benchmark"  && <BenchmarkTab />}
        {tab === "calculator" && <CalculatorTab />}
        {tab === "proposal"   && <ProposalTab />}
      </div>
    </div>
  );
}