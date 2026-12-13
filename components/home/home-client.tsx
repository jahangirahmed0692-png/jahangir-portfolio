"use client";

import { createContext, useContext, useMemo, useRef, useState } from "react";
import { track } from "@/lib/tracking";
import { CaseStudyGrid, EmailLink } from "@/components/portfolio-client";
import s from "./home.module.css";

/* ------------------------------------------------------------------ */
/* Shared homepage state: the visitor's business type and their         */
/* Lead Leak Check snapshot (sent along with the contact form).         */
/* ------------------------------------------------------------------ */

export type PathKey = "home" | "saas" | "ecom" | "team";

type HomeState = {
  path: PathKey | null;
  setPath: (p: PathKey) => void;
  snapshot: string;
  setSnapshot: (v: string) => void;
};

const HomeContext = createContext<HomeState | null>(null);
const useHome = () => {
  const ctx = useContext(HomeContext);
  if (!ctx) throw new Error("HomeProvider missing");
  return ctx;
};

export function HomeProvider({ children }: { children: React.ReactNode }) {
  const [path, setPathState] = useState<PathKey | null>(null);
  const [snapshot, setSnapshot] = useState("");
  const setPath = (p: PathKey) => {
    setPathState(p);
    track("path_select", { business_type: p });
  };
  return <HomeContext.Provider value={{ path, setPath, snapshot, setSnapshot }}>{children}</HomeContext.Provider>;
}

/* Case study indexes refer to caseStudies in data/content.ts:
   0 B2B SaaS, 1 AI SaaS, 2 App Growth, 3 Oaklynn, 4 Sonder Mens, 5 AimFit */
const paths: Record<PathKey, { label: string; hint: string; headline: string; intro: string; order: number[]; problem: string }> = {
  home: {
    label: "Home & local services",
    hint: "Roofing, tree, pest, tire",
    headline: "More booked jobs, fewer tire-kickers.",
    intro: "For local businesses where one good job pays for a month of ads. The results below are from roofing, tree service, tire repair and hospice care accounts.",
    order: [4, 0, 3, 1, 2, 5],
    problem: "Lots of calls and form fills, but too many aren't real jobs.",
  },
  saas: {
    label: "SaaS & apps",
    hint: "Sign-ups, trials, LTV",
    headline: "Sign-ups that turn into revenue.",
    intro: "For SaaS and subscription apps, where cost per trial means little without activation and lifetime value.",
    order: [0, 1, 5, 2, 3, 4],
    problem: "Sign-ups are coming in, but paid conversion and CAC aren't where they should be.",
  },
  ecom: {
    label: "eCommerce",
    hint: "ROAS, AOV, repeat",
    headline: "ROAS that holds up when you scale.",
    intro: "For brands that need Meta and Google working together instead of competing for the same buyer.",
    order: [3, 4, 2, 0, 1, 5],
    problem: "ROAS drops every time we push budget.",
  },
  team: {
    label: "Agency or in-house team",
    hint: "Second opinion, overflow",
    headline: "A senior second opinion for your team.",
    intro: "For agencies and in-house marketers who want an experienced audit, overflow help, or a check before raising budgets.",
    order: [3, 4, 0, 1, 2, 5],
    problem: "We want a second opinion on an account before we raise spend.",
  },
};
const pathKeys = Object.keys(paths) as PathKey[];

export function PathPicker() {
  const { path, setPath } = useHome();
  return <div className={s.picker}>
    <p className={s.pickerLabel} id="path-label">What kind of business are you?</p>
    <div className={s.pathGrid} role="group" aria-labelledby="path-label">
      {pathKeys.map((k) => <button key={k} type="button" aria-pressed={path === k} onClick={() => setPath(k)} title={paths[k].hint}>{paths[k].label}</button>)}
    </div>
  </div>;
}

/* ------------------------------------------------------------------ */
/* Lead Leak Check                                                     */
/* ------------------------------------------------------------------ */

const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

type Slider = { id: string; label: string; min: number; max: number; step: number; format: (v: number) => string };
const sliders: Slider[] = [
  { id: "spend", label: "Monthly ad spend", min: 1000, max: 60000, step: 500, format: usd },
  { id: "leads", label: "Leads per month", min: 5, max: 600, step: 5, format: (v) => String(v) },
  { id: "qual", label: "Leads that are actually qualified", min: 5, max: 100, step: 5, format: (v) => `${v}%` },
  { id: "close", label: "Qualified leads that become customers", min: 2, max: 80, step: 1, format: (v) => `${v}%` },
  { id: "value", label: "Average customer value", min: 200, max: 30000, step: 100, format: usd },
];

export function LeakCheck() {
  const { setSnapshot } = useHome();
  const [v, setV] = useState<Record<string, number>>({ spend: 8000, leads: 90, qual: 45, close: 20, value: 4500 });
  const touched = useRef(false);

  const out = useMemo(() => {
    const q = v.qual / 100, c = v.close / 100;
    const customers = v.leads * q * c;
    const cpl = v.spend / v.leads;
    const cac = customers > 0 ? v.spend / customers : Infinity;
    const waste = v.spend * (1 - q);
    const roas = (customers * v.value) / v.spend;
    let title: string, body: string, ok = false;
    if (q < 0.6) {
      title = "Likely constraint: search intent and lead quality";
      body = `About ${Math.round((1 - q) * 100)}% of your leads aren't qualified, so roughly ${usd(waste)} a month pays for conversations that go nowhere. That usually points to search terms, match types, audience settings or what's being counted as a conversion.`;
    } else if (c < 0.15) {
      title = "Likely constraint: what happens after the lead";
      body = "Lead quality looks fine, but few become customers. That usually means the landing page promise, speed to follow-up, or tracking that counts the wrong action.";
    } else if (roas < 3) {
      title = "Likely constraint: the economics";
      body = `Each $1 in ads brings back about $${roas.toFixed(2)}. The funnel works, so the next step is checking bids, budget split and where extra spend would still pay off.`;
    } else {
      ok = true;
      title = "Healthy. The question is where to scale";
      body = `At about $${roas.toFixed(2)} back per $1, this account can probably take more budget. An audit would show where to add spend without losing efficiency.`;
    }
    return { cpl, cac, waste, roas, title, body, ok };
  }, [v]);

  const update = (id: string, value: number) => {
    setV((prev) => ({ ...prev, [id]: value }));
    if (!touched.current) { touched.current = true; track("leak_check_interaction", { field: id }); }
  };

  const sendSnapshot = () => {
    const text = `Spend ${usd(v.spend)}/mo, ${v.leads} leads/mo, ${v.qual}% qualified, ${v.close}% close rate, ${usd(v.value)} customer value. CPL ${usd(out.cpl)}, cost per customer ${isFinite(out.cac) ? usd(out.cac) : "n/a"}, ~${usd(out.waste)}/mo on unqualified leads, $${out.roas.toFixed(2)} revenue per $1. ${out.title}.`;
    setSnapshot(text);
    track("leak_check_cta", { verdict: out.title });
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => document.getElementById("lead-name")?.focus({ preventScroll: true }), 600);
  };

  return <div className={s.leak}>
    <div className={s.fields}>
      {sliders.map((f) => <div className={s.field} key={f.id}>
        <label htmlFor={`leak-${f.id}`}><span>{f.label}</span><output htmlFor={`leak-${f.id}`}>{f.format(v[f.id])}</output></label>
        <input id={`leak-${f.id}`} type="range" min={f.min} max={f.max} step={f.step} value={v[f.id]} onChange={(e) => update(f.id, Number(e.target.value))} />
      </div>)}
      <p className={s.note}>Example numbers to start. Your inputs stay in your browser until you choose to send them.</p>
    </div>
    <div className={s.out} aria-live="polite">
      <div className={s.kpis}>
        <div><strong>{usd(out.cpl)}</strong><span>Cost per lead (what the platform shows)</span></div>
        <div><strong>{isFinite(out.cac) ? usd(out.cac) : "n/a"}</strong><span>Cost per customer (what the business pays)</span></div>
        <div className={s.waste}><strong>{usd(out.waste)}</strong><span>Monthly spend landing on unqualified leads</span></div>
        <div><strong>${out.roas.toFixed(2)}</strong><span>Revenue per $1 of ad spend</span></div>
      </div>
      <div className={`${s.verdict} ${out.ok ? s.ok : ""}`}><h3>{out.title}</h3><p>{out.body}</p></div>
      <div className={s.ctaRow}>
        <button className="button" type="button" onClick={sendSnapshot}>Get my numbers reviewed <span aria-hidden>→</span></button>
        <a className="button button-ghost" href="#case-studies">See similar results <span aria-hidden>↓</span></a>
      </div>
    </div>
  </div>;
}

/** Friendly intro card; the calculator opens on demand so the page stays calm. */
export function LeakCheckPanel() {
  const [open, setOpen] = useState(false);
  return <div className={s.toolCard}>
    <div className={s.toolIntro}>
      <div>
        <p className="kicker">Free tool · Lead Leak Check</p>
        <h2>What does a customer really cost you?</h2>
        <p>Move a few sliders to match your account. You&apos;ll see the number most reports leave out, and where the money is most likely leaking.</p>
      </div>
      {!open && <button className="button" type="button" aria-expanded={false} aria-controls="leak-tool" onClick={() => { setOpen(true); track("leak_check_interaction", { field: "open" }); }}>Try the calculator <span aria-hidden>→</span></button>}
    </div>
    <div id="leak-tool" hidden={!open}>{open && <LeakCheck />}</div>
  </div>;
}

/* ------------------------------------------------------------------ */
/* Case studies reordered by business type                             */
/* ------------------------------------------------------------------ */

export function PathCaseStudies() {
  const { path } = useHome();
  const [all, setAll] = useState(false);
  const order = path ? paths[path].order : [0, 3, 5, 1, 2, 4];
  return <>
    {path && <p className={s.pathIntro}><strong>{paths[path].headline}</strong> {paths[path].intro}</p>}
    <CaseStudyGrid order={all ? order : order.slice(0, 3)} />
    {!all && <div className={s.moreRow}><button type="button" className="button button-outline" onClick={() => setAll(true)}>See all {order.length} case studies <span aria-hidden>↓</span></button></div>}
  </>;
}

/* ------------------------------------------------------------------ */
/* Contact form → /api/lead → email                                    */
/* ------------------------------------------------------------------ */

type Status = "idle" | "sending" | "sent" | "error" | "unavailable";

export function LeadForm() {
  const { path, snapshot, setSnapshot } = useHome();
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, snapshot, path: path ? paths[path].label : "" }),
      });
      if (res.ok) {
        setStatus("sent");
        track("lead_form_submit", { business_type: path ?? "none", has_snapshot: Boolean(snapshot), spend: data.spend });
      } else {
        setStatus(res.status === 503 ? "unavailable" : "error");
        track("lead_form_error", { status: res.status });
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return <div className={s.sent} role="status"><h3>Thanks, that&apos;s with me now.</h3><p>I&apos;ll reply by email within one business day, usually with the first questions I&apos;d ask about the account.</p></div>;
  }

  return <form className={s.form} onSubmit={submit} noValidate={false}>
    {snapshot && <div className={s.snapshot}><span>Your Lead Leak Check numbers will be included</span><p>{snapshot}</p><button type="button" onClick={() => setSnapshot("")}>Remove</button></div>}
    <div className={s.row}>
      <label htmlFor="lead-name">Name<input id="lead-name" name="name" autoComplete="name" required maxLength={120} /></label>
      <label htmlFor="lead-email">Work email<input id="lead-email" name="email" type="email" autoComplete="email" required maxLength={200} /></label>
    </div>
    <div className={s.row}>
      <label htmlFor="lead-spend">Monthly ad spend<select id="lead-spend" name="spend" defaultValue=""><option value="" disabled>Choose a range</option><option>Under $3K</option><option>$3K–$10K</option><option>$10K–$30K</option><option>$30K–$100K</option><option>$100K+</option><option>Not running ads yet</option></select></label>
      <label htmlFor="lead-platform">Platforms<select id="lead-platform" name="platform" defaultValue=""><option value="" disabled>Choose one</option><option>Google Ads</option><option>Meta Ads</option><option>Google and Meta</option><option>Other / several</option></select></label>
    </div>
    <label htmlFor="lead-website">Website <small>(optional)</small><input id="lead-website" name="website" type="url" inputMode="url" placeholder="https://" maxLength={300} /></label>
    <label htmlFor="lead-problem">What&apos;s going on with the account?<textarea id="lead-problem" name="problem" rows={4} required maxLength={3000} placeholder={path ? `For example: ${paths[path].problem}` : "For example: spend is up, but lead quality has dropped since we switched bidding."} /></label>
    <div className={s.hp} aria-hidden="true"><label htmlFor="lead-company-url">Leave this empty<input id="lead-company-url" name="company_url" tabIndex={-1} autoComplete="off" /></label></div>
    <div className={s.formFoot}>
      <button className="button" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send to Jahangir"} <span aria-hidden>→</span></button>
      <p>Goes straight to my inbox. No newsletter, no sales sequence.</p>
    </div>
    {(status === "error" || status === "unavailable") && <p className={s.formError} role="alert">That didn&apos;t send. Please email me directly at <EmailLink ctaLocation="form_fallback" linkText="jahangirahmed0692@gmail.com" className="email-link">jahangirahmed0692@gmail.com</EmailLink></p>}
  </form>;
}
