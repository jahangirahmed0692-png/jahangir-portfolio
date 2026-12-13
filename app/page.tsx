import Image from "next/image";
import Link from "next/link";
import { BookingLink, Certifications, EmailLink, Header, TrackedLink } from "@/components/portfolio-client";
import { IntroVideo, ProofCard } from "@/components/home/hero-client";
import { HomeProvider, LeadForm, LeakCheckPanel, PathCaseStudies, PathPicker } from "@/components/home/home-client";
import { getInsights, formatPublicationDate } from "@/data/insights";
import { links } from "@/data/content";
import { SiteFooter } from "@/components/site-footer";
import { jsonLdString, personRef, siteUrl, websiteId } from "@/lib/site";
import s from "@/components/home/landing.module.css";

const industries:[string,string[]][]=[
  ["Home & local services",["Roofing","Pest Control","Tree Services","Landscape Design & Architecture","Pools","Automotive & Tire","Security Services","Real Estate","RV & Camper Dealerships"]],
  ["B2B & professional services",["Accounting","CPA Services","Fractional CFO","Financial Services","Commercial Equipment","AV & Media Technology","Office Equipment","Drone & Air Solutions"]],
  ["SaaS & technology",["B2B SaaS","AI SaaS","Recruitment Technology","Apps","Subscription Products"]],
  ["eCommerce & consumer",["Consumer Products","Kids Apparel","Personalized Products","Stone & Marble","Retail Products","Subscription Commerce"]],
];
const services=["Paid media management","PPC account audits","Campaign restructuring","Conversion tracking & attribution","Paid media strategy & consulting"];
const profilePageJsonLd={
  "@context":"https://schema.org",
  "@type":"ProfilePage",
  "@id":`${siteUrl}/#profile`,
  url:`${siteUrl}/`,
  name:"Jahangir Ahmed",
  isPartOf:{"@id":websiteId},
  mainEntity:personRef,
};

const steps=[
  ["A 20-minute call or a short note","You tell me what you spend, what you sell and what isn't working. I'll say honestly whether I can help."],
  ["An audit, usually within the first week","I review tracking, search terms, structure, bidding and lead quality, then send a prioritized list of what to fix first."],
  ["Fix, measure, then scale","Changes go in by likely impact. Budget increases come after the numbers that matter to the business improve."],
];

/* Small line icons for the "what I help with" cards. Decorative only. */
const icons={
  search:<svg viewBox="0 0 32 32" aria-hidden><circle cx="14" cy="14" r="8" fill="none" stroke="currentColor" strokeWidth="2.4"/><path d="m20 20 7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/></svg>,
  people:<svg viewBox="0 0 32 32" aria-hidden><circle cx="11" cy="11" r="5" fill="none" stroke="currentColor" strokeWidth="2.4"/><circle cx="23" cy="13" r="4" fill="none" stroke="currentColor" strokeWidth="2.4"/><path d="M3 27c0-5 3.6-8 8-8s8 3 8 8M19 27c0-3.2 1.6-6 5-6s5 2.8 5 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/></svg>,
  chart:<svg viewBox="0 0 32 32" aria-hidden><path d="M4 27h24" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/><path d="M6 21l7-7 5 5 9-10" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/><path d="M21 9h6v6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
};

const helps=[
  {icon:icons.search,tone:s.toneMint,title:"Google Ads",lead:"Show up when people search for what you sell, and stop paying for searches that never turn into customers.",tags:"Search · Performance Max · Shopping · YouTube · Local Services Ads",href:"/google-ads-consultant",link:"Google Ads consulting"},
  {icon:icons.people,tone:s.tonePeach,title:"Meta Ads",lead:"Reach the right people on Facebook and Instagram with ads and offers they actually respond to.",tags:"Prospecting · Lead generation · Creative testing · Retargeting · eCommerce",href:"/meta-ads-consultant",link:"Meta Ads consulting"},
  {icon:icons.chart,tone:s.toneSky,title:"Tracking & strategy",lead:"Know which ads bring in paying customers, so every budget decision is based on real revenue.",tags:"GA4 · GTM · Conversions API · Enhanced conversions · Looker Studio",href:"/performance-marketing-specialist",link:"Performance marketing strategy"},
];

export default function Home(){
  const latest=getInsights().slice(0,3);
  return <><Header/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLdString(profilePageJsonLd)}}/><HomeProvider><main className={s.home}>

  {/* 1. Hero: one message, one main action */}
  <section className={s.hero} id="top">
    <div className={s.heroInner}>
      <div className={s.heroCopy}>
        <h1 className={s.eyebrow}>Jahangir Ahmed · PPC, Google Ads &amp; Meta Ads Specialist</h1>
        <p className={s.title}>Ads that bring in <span>customers</span>, not just clicks.</p>
        <p className={s.intro}>I help U.S. businesses get more paying customers from Google Ads and Meta Ads. Paid media optimized for profit, not platform metrics.</p>
        <div className={s.actions}>
          <BookingLink className="button" ctaLocation="hero">Book a 20-min call</BookingLink>
          <a className="button button-ghost" href="#results">See client results <span aria-hidden>↓</span></a>
        </div>
        <p className={s.heroAudit}><TrackedLink href={links.upworkAudit} event="upwork_click" details={{cta_location:"hero_audit",link_text:"Or start with an audit on Upwork"}} target="_blank" rel="noopener">Or start with an audit on Upwork <span aria-hidden>→</span></TrackedLink></p>
        <ul className={s.trust} aria-label="Professional credentials">
          <li><strong>9+ years</strong> in paid media</li>
          <li><strong>$5M+</strong> ad spend managed</li>
          <li><strong>50+</strong> accounts</li>
        </ul>
      </div>
      <div className={s.heroArt}>
        <span className={s.blob} aria-hidden/>
        <span className={s.dotGrid} aria-hidden/>
        <Image className={s.portrait} src="/images/jahangir-cutout-2026.webp" alt="Jahangir Ahmed, PPC and Google Ads specialist" width={1086} height={1357} priority sizes="(max-width: 900px) 86vw, 40vw"/>
        <IntroVideo/>
        <ProofCard/>
      </div>
    </div>
  </section>

  {/* 2. Upwork audit offer, right after the hero */}
  <aside className={s.strip} aria-label="Upwork audit offer"><div className="container"><div className={s.stripInner}>
    <span className={s.stripIcon}>{icons.search}</span>
    <p><strong>Not sure where your ad budget is leaking?</strong> <span>Get a Google &amp; Meta Ads profit leak audit with a 30-day fix plan. Fixed price, paid safely through Upwork.</span></p>
    <TrackedLink className="button" href={links.upworkAudit} event="upwork_click" details={{cta_location:"audit_strip",link_text:"Book the audit on Upwork"}} target="_blank" rel="noopener">Book the audit on Upwork <span aria-hidden>↗</span></TrackedLink>
  </div></div></aside>

  {/* 3. What I help with */}
  <section className={`section ${s.help}`} id="services"><div className="container">
    <div className={s.center}>
      <h2>Growing with ads is hard. I make it simpler.</h2>
      <p>Most ad accounts don&apos;t need a bigger budget. They need fewer leaks. I fix the whole system, from the first click to the final sale.</p>
    </div>
    <div className={s.helpGrid}>
      {helps.map(h=><article key={h.title} className={s.helpCard}>
        <span className={`${s.icon} ${h.tone}`}>{h.icon}</span>
        <h3>{h.title}</h3>
        <p>{h.lead}</p>
        <p className={s.tags}>{h.tags}</p>
        <Link className={s.more} href={h.href}>{h.link} <span aria-hidden>→</span></Link>
      </article>)}
    </div>
    <div className={s.serviceRow}>
      <p><strong>Ways to work together:</strong> {services.join(" · ")}</p>
      <p>Also LinkedIn, TikTok, Microsoft, X and Snapchat Ads. <Link href="/google-ads-audit">Google Ads audits</Link> and <Link href="/google-ads-for-home-services">Google Ads for home services</Link>.</p>
    </div>
  </div></section>

  {/* 4. Results */}
  <section className={`section ${s.results}`} id="results"><div className="container">
    <div className={s.center}>
      <h2>Real results for real businesses.</h2>
      <p>I judge ads by the revenue they bring in, not by how many leads the ad platform reports.</p>
    </div>
    <div className={s.proofGrid}>
      <article className={`${s.proof} ${s.proofWide}`}>
        <p className={s.proofTag}>Hospice care · 6 months</p>
        <div className={s.compare}>
          <div><span>What the ad platform reported</span><strong className={s.dim}>216 leads</strong><small>at $200 per lead</small></div>
          <span className={s.compareArrow} aria-hidden>→</span>
          <div><span>What the business got</span><strong>$889,930</strong><small>in tracked revenue</small></div>
        </div>
      </article>
      <article className={s.proof}>
        <p className={s.proofTag}>Oaklynn · kids&apos; apparel</p>
        <strong>2x → 6x</strong>
        <p>return on ad spend, on a lean budget under $3K a month</p>
      </article>
      <article className={s.proof}>
        <p className={s.proofTag}>Sonder Mens · salons</p>
        <strong>4x → 8x</strong>
        <p>Meta Ads return on ad spend in about five months</p>
      </article>
    </div>
    <div className={s.casesHead} id="case-studies">
      <h3>Case studies</h3>
      <PathPicker/>
    </div>
    <div className={s.cases}><PathCaseStudies/></div>
    <div className={s.industries} aria-label="Industry experience">
      <h3>Industries I&apos;ve worked in</h3>
      <div>{industries.map(([title,items])=><details key={title}><summary>{title}</summary><p>{items.join(" · ")}</p></details>)}</div>
    </div>
  </div></section>

  {/* 5. How it works */}
  <section className={`section ${s.how}`} id="approach"><div className="container">
    <div className={s.center}>
      <h2>Getting started is simple.</h2>
      <p>Whether you&apos;re rescuing an underperforming account, cleaning up years of campaign clutter, or scaling something that already works, it starts the same way.</p>
    </div>
    <ol className={s.steps}>{steps.map(([t,d],i)=><li key={t}><span className={s.stepNo}>{i+1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
    <div className={s.centerCta}><BookingLink className="button" ctaLocation="how_it_works">Book a 20-min call</BookingLink></div>
  </div></section>

  {/* 6. Free tool */}
  <section className={`section ${s.tool}`} id="leak-check"><div className="container">
    <LeakCheckPanel/>
  </div></section>

  {/* 7. About + reviews */}
  <section className={`section ${s.about}`} id="about"><div className="container">
    <div className={s.aboutGrid}>
      <figure className={s.aboutPhoto}><Image src="/images/google-digital-guru-event.jpg" alt="Jahangir Ahmed attending the Google Digital Guru Program in 2018" width={1320} height={1306} sizes="(max-width:900px) 100vw, 40vw"/><figcaption>Google Digital Guru Program, 2018</figcaption></figure>
      <div className={s.aboutCopy}>
        <p className="kicker">About</p>
        <h2>Hi, I&apos;m Jahangir. Nine years in, still hands-on.</h2>
        <p>I&apos;m a performance marketer specializing in paid acquisition, campaign optimization, and conversion strategy.</p>
        <p>Over 9+ years, I&apos;ve managed more than $5M in advertising spend across U.S. and international businesses, from focused local-service campaigns to eCommerce operations spending tens of thousands of dollars per day. My work spans agencies, SaaS, eCommerce, financial services, real estate, home services, and multi-account client portfolios.</p>
        <p>The common thread is simple: understand what the business actually needs from paid media, find where performance is breaking down, and fix the acquisition system rather than chasing surface-level metrics.</p>
        <p className={s.location}>Based in Lahore, working remotely with U.S. and global businesses</p>
        <div className={s.aboutActions}><TrackedLink className="button dark-button" href={links.linkedin} event="linkedin_click" details={{cta_location:"about",link_text:"View LinkedIn"}} target="_blank" rel="noopener noreferrer">View LinkedIn <span aria-hidden>↗</span></TrackedLink><TrackedLink className="button resume-button" href="/resume/jahangir-ahmed-resume.pdf" event="resume_download" details={{cta_location:"about",file_name:"jahangir-ahmed-resume.pdf"}} download>Download Resume <span aria-hidden>↓</span></TrackedLink></div>
      </div>
    </div>
    <div className={s.quotes} id="testimonials">
      <blockquote><p className={s.stars} aria-label="5 out of 5 stars">★★★★★</p><p>“Jahangir did a great job working alongside me as our media buyer for Meta and Google Ads. He helped us create structure and set up everything correctly and efficiently.”</p><footer><strong>Upwork client review</strong><span>Reliable · Collaborative · Committed to Quality</span></footer><TrackedLink href={links.upwork} event="upwork_click" details={{cta_location:"testimonials",link_text:"View Upwork Profile"}} target="_blank" rel="noopener noreferrer">View Upwork profile ↗</TrackedLink></blockquote>
      <blockquote><p className={s.stars} aria-hidden>“</p><p>“Jahangir is well informed on the latest digital trends. His media buying &amp; PPC marketing skills are excellent. He&apos;s organized with his budgeting &amp; reporting and offers key insights on how to maximize ROAS.”</p><footer><strong>Abrar Chohan</strong><span>Former colleague, LinkedIn recommendation</span></footer><TrackedLink href={links.linkedin} event="linkedin_click" details={{cta_location:"testimonials",link_text:"View LinkedIn"}} target="_blank" rel="noopener noreferrer">View LinkedIn ↗</TrackedLink></blockquote>
    </div>
    <div className={s.certs} aria-label="Certifications"><h3>Certifications</h3><Certifications/></div>
  </div></section>

  {/* 8. Insights */}
  <section className={`section ${s.insights}`} id="insights"><div className="container">
    <div className={s.rowHead}><div><p className="kicker">Insights</p><h2>How I think about the work.</h2></div><Link className={s.more} href="/insights">All articles <span aria-hidden>→</span></Link></div>
    <div className="insight-cards">{latest.map(a=><Link key={a.slug} href={`/insights/${a.slug}`} className="insight-card"><time dateTime={a.publishedAt}>{formatPublicationDate(a.publishedAt)}</time><h3>{a.title}</h3><p>{a.description}</p><span>Read article →</span></Link>)}</div>
  </div></section>

  {/* 9. Audit offer */}
  <section className={`section ${s.audit}`} id="audit" aria-labelledby="audit-title"><div className="container">
    <div className={s.auditPanel}>
      <div><p className="kicker">Profit leak audit</p><h2 id="audit-title">Not sure where your ad budget is leaking?</h2><p>Get a Google &amp; Meta Ads profit leak audit with a 30-day fix plan. I&apos;ll show you where spend is wasted and the quick wins to fix first. I optimize for profit, not platform metrics.</p></div>
      <div className={s.auditCta}>
        <TrackedLink className="button" href={links.upworkAudit} event="upwork_click" details={{cta_location:"audit_section",link_text:"Book the audit on Upwork"}} target="_blank" rel="noopener">Book the audit on Upwork <span aria-hidden>↗</span></TrackedLink>
        <p>Fixed price, paid safely through Upwork.</p>
        <BookingLink className="button button-outline" ctaLocation="audit_section">Book a Call</BookingLink>
      </div>
    </div>
  </div></section>

  {/* 10. Contact */}
  <section className={`section ${s.contact}`} id="contact"><div className="container">
    <div className={s.contactGrid}>
      <div className={s.contactCopy}>
        <p className="kicker">Let&apos;s talk</p>
        <h2>Let&apos;s find what&apos;s holding your ads back.</h2>
        <p>Pick a 20-minute slot on my calendar (weekday mornings, U.S. Eastern time), or send the form and I&apos;ll reply by email.</p>
        <BookingLink className="button" ctaLocation="contact">Book a Call</BookingLink>
        <ul>
          <li><span>Email</span><EmailLink ctaLocation="final_cta" linkText="jahangirahmed0692@gmail.com" className="email-link">jahangirahmed0692@gmail.com</EmailLink></li>
          <li><span>Upwork</span><TrackedLink href={links.upwork} event="upwork_click" details={{cta_location:"final_cta",link_text:"Hire Me on Upwork"}} target="_blank" rel="noopener noreferrer">Hire me on Upwork ↗</TrackedLink></li>
          <li><span>LinkedIn</span><TrackedLink href={links.linkedin} event="linkedin_click" details={{cta_location:"final_cta",link_text:"Connect on LinkedIn"}} target="_blank" rel="noopener noreferrer">Connect on LinkedIn ↗</TrackedLink></li>
        </ul>
      </div>
      <LeadForm/>
    </div>
  </div></section>

 </main></HomeProvider><SiteFooter/></>;
}
