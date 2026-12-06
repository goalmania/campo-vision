import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Check, MessageCircle, Play } from "lucide-react";
import Logo from "@/components/Logo";
import DemoRequestForm from "@/components/DemoRequestForm";
import { SmartVideo } from "./Video";
import type { Role } from "@/data/site";
import { ARTICLES } from "@/data/articles";

export const WHATSAPP_HREF =
  "https://wa.me/393510800258?text=" +
  encodeURIComponent("Ciao, ho visto ClubIS sul sito e vorrei parlare con voi per la mia società.");
export const TRIAL_CLUB = "https://clubis.it/registrati?piano=starter";
export const TRIAL_SCUOLA = "https://clubis.it/registrati?piano=scuola_calcio";
export const TRIAL_SCOUT = "https://dmscout.it";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/* ───────── Linea laterale: l'asse che tiene in riga la pagina ───────── */
export function Touchline() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 z-0" style={{ left: "var(--touch)" }}>
      <div className="absolute inset-y-0 left-0 w-[2px]" style={{ background: "var(--c-chalk)" }} />
      {/* bandierina d'angolo: l'arco dell'angolo in cima al campo */}
      <svg className="absolute left-0 top-[64px]" width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M1 38 A37 37 0 0 0 38 1" stroke="var(--c-chalk)" strokeWidth="2" />
      </svg>
    </div>
  );
}

export function PitchPage({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="relative min-h-screen" style={{ overflowX: "clip" }}>
      <Touchline />
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}

/* ───────── Tabellone segnapunti ───────── */
export function Board({
  text, gold, className = "", size, label,
}: { text: string; gold?: boolean; className?: string; size?: string; label?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <span
      ref={ref}
      role="img"
      aria-label={label ?? text}
      className={`board ${gold ? "gold" : ""} ${className}`}
      style={{ fontSize: size, perspective: "400px" }}
    >
      {[...text].map((ch, i) => (
        <span
          key={i}
          aria-hidden
          className={`board-cell ${ch === " " || ch === "·" ? "sep" : ""} ${on ? "flip" : ""}`}
          style={on ? { animationDelay: `${i * 70}ms` } : { opacity: 0.35 }}
        >
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

/* ───────── Titolo di sezione: nessuna etichetta sopra, il titolo parla da solo ───────── */
export function Heading({ title, sub, as: Tag = "h2" }: { title: ReactNode; sub?: ReactNode; as?: "h1" | "h2" }) {
  return (
    <div className="max-w-[880px]">
      <Tag className={Tag === "h1" ? "display-xl text-cis-white" : "display-l text-cis-white"}>{title}</Tag>
      {sub && <p className="lead mt-6">{sub}</p>}
    </div>
  );
}

/* ───────── Metà campo: senza ClubIS a sinistra, con ClubIS a destra ───────── */
export type HalfRow = { when: string; title: string; pain: string; fix: string };

export function Halfway({ rows, rightLabel = "Con ClubIS" }: { rows: HalfRow[]; rightLabel?: string }) {
  return (
    <div className="relative mt-16">
      <div aria-hidden className="hidden lg:block absolute top-0 bottom-0 left-1/2 w-[2px] -translate-x-1/2" style={{ background: "var(--c-chalk)" }} />
      <svg aria-hidden className="hidden lg:block absolute left-1/2 -translate-x-1/2 -top-[60px]" width="120" height="120" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="58" stroke="var(--c-chalk)" strokeWidth="2" />
        <circle cx="60" cy="60" r="4" fill="var(--c-chalk)" />
      </svg>
      <div className="hidden lg:grid grid-cols-2 gap-x-24 pb-8 relative">
        <div className="text-right pr-20 font-body font-medium text-cis-muted">Oggi</div>
        <div className="pl-20 font-body font-medium text-cis-green">{rightLabel}</div>
      </div>
      <ol className="space-y-14 lg:space-y-20">
        {rows.map((r) => (
          <li key={r.title} className="fade-up grid lg:grid-cols-2 gap-x-24 gap-y-5 relative">
            <div className="lg:text-right">
              <div className="flex lg:justify-end items-center gap-4">
                <Board text={r.when} size="17px" />
              </div>
              <h3 className="display-m text-cis-white mt-4">{r.title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-cis-muted lg:ml-auto max-w-[46ch]">{r.pain}</p>
            </div>
            <div className="lg:pt-[52px] border-l-2 lg:border-l-0 pl-5 lg:pl-0" style={{ borderColor: "var(--c-green)" }}>
              <div className="lg:hidden font-body font-medium text-[13px] text-cis-green mb-1.5">{rightLabel}</div>
              <p className="text-[17px] leading-relaxed text-cis-white max-w-[46ch]">{r.fix}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ───────── Gli 11 ruoli come una formazione titolare ───────── */
export function StartingEleven({ roles, functionsOpen = true }: { roles: Role[]; functionsOpen?: boolean }) {
  const [sel, setSel] = useState(0);
  const [video, setVideo] = useState(false);
  const r = roles[sel];
  return (
    <div className="mt-14 grid lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] gap-10 lg:gap-16 items-start">
      <ol className="flex lg:flex-col overflow-x-auto lg:overflow-visible gap-1 -mx-1 px-1 pb-2 lg:pb-0 snap-x" role="tablist" aria-label="Ruoli">
        {roles.map((x, i) => {
          const on = i === sel;
          return (
            <li key={x.name} className="snap-start shrink-0">
              <button
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => { setSel(i); setVideo(false); }}
                className={`group w-full flex items-center gap-4 px-3 py-2.5 rounded-[4px] text-left transition-colors ${on ? "bg-[#151915]" : "hover:bg-[#101310]"}`}
              >
                <span className={`font-display font-extrabold text-[22px] w-7 text-right tabular-nums ${on ? "text-cis-green" : "text-[#4c524c] group-hover:text-cis-muted"}`}>{i + 1}</span>
                <span className={`font-body font-medium text-[15px] whitespace-nowrap ${on ? "text-cis-white" : "text-cis-muted group-hover:text-cis-white"}`}>{x.name}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div role="tabpanel" className="min-h-[420px]">
        <div className="flex items-baseline gap-4">
          <span className="font-display font-extrabold text-cis-green text-[56px] leading-none tabular-nums">{sel + 1}</span>
          <h3 className="display-l text-cis-white">{r.name}</h3>
        </div>
        <p className="lead mt-4">{r.desc}</p>
        {functionsOpen && (
          <ul className="mt-8 grid sm:grid-cols-2 gap-x-10 gap-y-3">
            {r.functions.map((f) => (
              <li key={f} className="flex items-start gap-3 text-[15px] leading-snug text-cis-white/90">
                <Check size={16} className="text-cis-green mt-0.5 shrink-0" strokeWidth={2.2} />
                {f}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-8">
          {video ? (
            <div className="max-w-[760px]"><SmartVideo key={r.video} src={r.video} /></div>
          ) : (
            <button type="button" onClick={() => setVideo(true)} className="btn-outline">
              <Play size={16} /> Guarda la dashboard {r.name.toLowerCase()} in azione
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ───────── Schermate vere del prodotto ───────── */
export function Gallery({ shots, gold }: { shots: { src: string; label: string; desc: string }[]; gold?: boolean }) {
  const [i, setI] = useState(0);
  const cur = shots[i];
  return (
    <div className="mt-12">
      <div className="flex gap-x-6 gap-y-2 flex-wrap border-b border-cis-line" role="tablist">
        {shots.map((s, k) => (
          <button
            key={s.label}
            type="button"
            role="tab"
            aria-selected={k === i}
            onClick={() => setI(k)}
            className={`relative pb-3 font-body font-medium text-[14px] transition-colors ${k === i ? "text-cis-white" : "text-cis-muted hover:text-cis-white"}`}
          >
            {s.label}
            {k === i && <span className="absolute left-0 right-0 -bottom-px h-[2px]" style={{ background: gold ? "var(--c-gold)" : "var(--c-green)" }} />}
          </button>
        ))}
      </div>
      <figure className="floodlit mt-10">
        <div className="screen">
          <img src={cur.src} alt={`${cur.label}: ${cur.desc}`} className="w-full h-auto block" loading="lazy" />
        </div>
        <figcaption className="mt-5 text-[15px] text-cis-muted max-w-[70ch]">{cur.desc}</figcaption>
      </figure>
    </div>
  );
}

/* ───────── Come si parte ───────── */
export function Steps({ steps }: { steps: { t: string; p: string }[] }) {
  return (
    <ol className="mt-14 grid md:grid-cols-3 gap-10 md:gap-8">
      {steps.map((s, i) => (
        <li key={s.t} className="fade-up border-t-2 pt-6" style={{ borderColor: "var(--c-chalk)" }}>
          <Board text={String(i + 1)} size="28px" label={`Passo ${i + 1}`} />
          <h3 className="display-m text-cis-white mt-5">{s.t}</h3>
          <p className="mt-3 text-[16px] leading-relaxed text-cis-muted">{s.p}</p>
        </li>
      ))}
    </ol>
  );
}

/* ───────── Domande frequenti ───────── */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="mt-12 border-t border-cis-line max-w-[880px]">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-cis-line">
          <summary className="flex items-center justify-between gap-6 cursor-pointer list-none py-6 font-display font-bold text-[22px] text-cis-white hover:text-cis-green transition-colors [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden className="relative w-4 h-4 shrink-0">
              <span className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 bg-current" />
              <span className="absolute top-0 bottom-0 left-1/2 w-[2px] -translate-x-1/2 bg-current transition-transform group-open:scale-y-0" />
            </span>
          </summary>
          <p className="pb-7 -mt-1 text-[16px] leading-relaxed text-cis-muted max-w-[68ch]">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/* ───────── Fischio d'inizio: chiusura di ogni pagina ───────── */
export function Kickoff({
  source, trialHref = TRIAL_CLUB, title, sub, cta = "Prova ClubIS gratis per 7 giorni", gold,
}: { source: string; trialHref?: string; title: ReactNode; sub?: string; cta?: string; gold?: boolean }) {
  return (
    <section id="contatti" className="relative field py-28 md:py-36 border-t border-cis-line">
      <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-14 lg:gap-20 items-start">
        <div>
          <h2 className="display-xl text-cis-white">{title}</h2>
          <p className="lead mt-6">{sub ?? "Nessuna carta di credito. Se preferisci parlarne prima, scrivici su WhatsApp: ti risponde una persona, non un bot."}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={trialHref} {...ext} className={gold ? "btn-gold" : "btn-primary"}>{cta} <ArrowRight size={16} /></a>
            <a href={WHATSAPP_HREF} {...ext} className="btn-outline"><MessageCircle size={16} /> Scrivici su WhatsApp</a>
          </div>
          <div className="mt-10 flex flex-col sm:flex-row gap-x-8 gap-y-2 text-[15px]">
            <a href="mailto:info@dmfootballservices.it" className="text-link">info@dmfootballservices.it</a>
            <a href="tel:+393510800258" className="text-link">+39 351 080 0258</a>
          </div>
        </div>
        <div className="border border-cis-line rounded-[6px] p-7 md:p-9 bg-cis-dark">
          <h3 className="display-m text-cis-white">Oppure ti richiamiamo noi</h3>
          <p className="mt-2 mb-6 text-[15px] text-cis-muted">Lascia nome e telefono: ti chiamiamo e ti mostriamo il prodotto.</p>
          <DemoRequestForm source={source} />
        </div>
      </div>
    </section>
  );
}

/* ───────── Piede di pagina ───────── */
export function SiteFooter() {
  return (
    <footer className="field pt-14 pb-10 border-t border-cis-line bg-cis-dark">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <a href="/" aria-label="DM Football Services, home"><Logo /></a>
        <nav className="flex flex-wrap gap-x-7 gap-y-3" aria-label="Piede di pagina">
          <a href="/clubis" className="nav-link">ClubIS</a>
          <a href="/clubis-scuole-calcio" className="nav-link">Scuole calcio</a>
          <a href="/dmscout" className="nav-link">DM Scout</a>
          <a href="/risorse" className="nav-link">Risorse</a>
          <a href="/#prezzi" className="nav-link">Prezzi</a>
          <a href="/#contatti" className="nav-link">Contatti</a>
        </nav>
      </div>
      <div className="my-9 h-px bg-cis-line" />
      <div className="flex flex-col md:flex-row justify-between gap-3 text-[13px] text-cis-muted">
        <div className="flex flex-wrap gap-5">
          <a href="/privacy" className="hover:text-cis-white">Privacy</a>
          <a href="/termini" className="hover:text-cis-white">Termini di servizio</a>
          <a href="/cookie" className="hover:text-cis-white">Cookie</a>
        </div>
        <div>© 2026 DM Football Services</div>
      </div>
    </footer>
  );
}

/* ───────── Riga con spunta ───────── */
export function Ticks({ items, gold }: { items: string[]; gold?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((x) => (
        <li key={x} className="flex items-start gap-3 text-[15px] leading-snug text-cis-white/90">
          <Check size={16} className={`${gold ? "text-cis-gold" : "text-cis-green"} mt-0.5 shrink-0`} strokeWidth={2.2} />
          {x}
        </li>
      ))}
    </ul>
  );
}

/* ───────── Apertura delle pagine prodotto ───────── */
export function ProductHero({
  logo, logoAlt, title, sub, children, shot, shotAlt, logoH = 44,
}: { logo: string; logoAlt: string; title: ReactNode; sub: ReactNode; children: ReactNode; shot: string; shotAlt: string; logoH?: number }) {
  return (
    <section className="field pt-28 md:pt-32 pb-24 md:pb-32">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-12 lg:gap-14 items-center">
        <div>
          <img src={logo} alt={logoAlt} style={{ height: logoH, width: "auto" }} draggable={false} />
          <h1 className="display-xl text-cis-white mt-8">{title}</h1>
          <p className="lead mt-7">{sub}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">{children}</div>
          <p className="mt-4 text-[13px] text-cis-muted">7 giorni gratis · nessuna carta di credito · disdici quando vuoi</p>
        </div>
        <figure className="floodlit lg:mr-[calc(-1*max(20px,var(--touch)))]">
          <div className="screen lg:rounded-r-none">
            <img src={shot} alt={shotAlt} className="w-full h-auto block" fetchPriority="high" />
          </div>
        </figure>
      </div>
    </section>
  );
}

/* ───────── Griglia di funzioni: righe di gesso, niente card ───────── */
export function FeatureGrid({
  items, gold,
}: { items: { icon: any; title: string; desc: string; bullets: string[] }[]; gold?: boolean }) {
  return (
    <ul className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
      {items.map((f) => (
        <li key={f.title} className="fade-up border-t-2 pt-6" style={{ borderColor: "var(--c-chalk)" }}>
          <f.icon size={20} className={gold ? "text-cis-gold" : "text-cis-green"} strokeWidth={1.75} />
          <h3 className="font-display font-bold text-[24px] text-cis-white mt-4 leading-tight">{f.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-cis-muted">{f.desc}</p>
          <div className="mt-5"><Ticks items={f.bullets} gold={gold} /></div>
        </li>
      ))}
    </ul>
  );
}

/* Guide correlate: link interni dalle pagine prodotto alle guide di /risorse */
export const Guides = ({ slugs }: { slugs: string[] }) => (
  <section className="field py-20 md:py-28 border-t border-cis-line">
    <h2 className="display-m text-cis-white">Guide <span className="text-cis-green">per chi gestisce</span></h2>
    <ul className="mt-8 grid md:grid-cols-2 gap-x-10 border-t border-cis-line max-w-5xl">
      {slugs.map((s) => ARTICLES.find((a) => a.slug === s)).filter(Boolean).map((a) => (
        <li key={a!.slug} className="border-b border-cis-line">
          <a href={`/risorse/${a!.slug}`} className="flex items-start justify-between gap-4 py-5 text-cis-white hover:text-cis-green transition-colors">
            <span className="text-[15px] leading-snug">{a!.title}</span>
            <ArrowRight size={16} className="mt-1 shrink-0" />
          </a>
        </li>
      ))}
    </ul>
    <a href="/risorse" className="text-link inline-block mt-6 text-sm">Tutte le guide</a>
  </section>
);
