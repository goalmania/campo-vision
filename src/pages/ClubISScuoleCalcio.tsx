import { ArrowRight, ShieldCheck } from "lucide-react";
import { useFadeUp } from "@/hooks/useFadeUp";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { useJsonLd } from "@/hooks/useJsonLd";
import Nav from "@/components/Nav";
import DemoRequestDialog from "@/components/DemoRequestDialog";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import {
  PitchPage, ProductHero, Heading, Halfway, FeatureGrid, Gallery, Steps, Kickoff, SiteFooter, Board, Ticks, TRIAL_SCUOLA, type HalfRow, Guides } from "@/components/pitch/Pitch";
import { CLUBSHOTS, SCUOLA_CALCIO_FEATURES, SCUOLA_CALCIO_FAMILY_POINTS, SCUOLA_CALCIO_HIGHLIGHTS } from "@/data/site";
import { START_STEPS } from "./Index";
import logoClubis from "@/assets/logo-clubis.webp";
import clubSegreteria from "@/assets/clubis-segreteria.webp";

const TITLE = "ClubIS per Scuole Calcio — Iscrizioni, rette e app genitori | DM Football Services";
const DESCRIPTION =
  "ClubIS per le scuole calcio: iscrizioni online, rette sempre visibili, quietanze pronte per il 730 e un'app per i genitori. Da €30 al mese, 7 giorni di prova gratuita.";
const CANONICAL = "https://dmfootballservices.it/clubis-scuole-calcio";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const SEASON: HalfRow[] = [
  {
    when: "SETTEMBRE", title: "Le iscrizioni",
    pain: "Moduli di carta, fotocopie dei documenti e un foglio Excel da aggiornare a mano, una famiglia alla volta.",
    fix: "Mandi un link: la famiglia compila, paga ed è iscritta, già nella sua categoria.",
  },
  {
    when: "OGNI MESE", title: "Le rette",
    pain: "Un quaderno per chi ha pagato, telefonate a fine mese e il solito \"te lo porto la prossima volta\".",
    fix: "Vedi chi ha pagato, chi è in ritardo e chi deve ancora. I solleciti partono dall'app e il genitore paga con un tap.",
  },
  {
    when: "OGNI SETTIMANA", title: "Le domande dei genitori",
    pain: "Quando c'è allenamento? È convocato? Quanto devo ancora? Sempre le stesse domande, su WhatsApp.",
    fix: "Ogni genitore ha un'app con calendario, comunicazioni e rette del figlio, solo per la sua categoria.",
  },
  {
    when: "MARZO", title: "Le ricevute per il 730",
    pain: "Le richieste arrivano tutte insieme e le serate passano a scrivere ricevute a mano.",
    fix: "Ogni pagamento genera la sua quietanza, pronta per la detrazione.",
  },
  {
    when: "SEMPRE", title: "I certificati medici",
    pain: "Scadono in date diverse per ogni bambino e nessuno ha il calendario completo.",
    fix: "Ogni certificato ha la sua scadenza e ClubIS avvisa prima che scada.",
  },
];

const ClubISScuoleCalcio = () => {
  useFadeUp();
  useDocumentMeta({ title: TITLE, description: DESCRIPTION, canonical: CANONICAL });
  useJsonLd({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://dmfootballservices.it/" },
      { "@type": "ListItem", position: 2, name: "ClubIS per Scuole Calcio", item: CANONICAL },
    ],
  });

  return (
    <PitchPage>
      <Nav />
      <ExitIntentPopup source="exit-intent-clubis-scuole-calcio" />

      <ProductHero
        logo={logoClubis} logoAlt="ClubIS"
        title={<>Tu pensi ai ragazzi<span className="block text-cis-green mt-2">Alle carte pensa ClubIS</span></>}
        sub="Chi gestisce una scuola calcio fa il presidente, il segretario, il contabile e il centralino, spesso gratis e la sera dopo il lavoro. ClubIS mette iscrizioni, rette, ricevute e genitori in un posto solo."
        shot={clubSegreteria} shotAlt="La segreteria di ClubIS: anagrafica, contabilità, documenti e settore giovanile"
      >
        <a href={TRIAL_SCUOLA} {...ext} className="btn-primary">Prova gratis per 7 giorni <ArrowRight size={16} /></a>
        <DemoRequestDialog source="header-clubis-scuole-calcio">
          <button type="button" className="btn-outline">Richiedi una demo</button>
        </DemoRequestDialog>
      </ProductHero>

      <section id="problemi" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading title={<>Una stagione di scuola calcio, <span className="text-cis-green">senza le serate perse</span></>} sub="Il problema non è che manca un software. È che le serate passano a fare i conti a mano e i genitori non sanno mai niente." />
        <Halfway rows={SEASON} />
      </section>

      <section id="funzioni" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading title={<>Tutto quello che serve a <span className="text-cis-green">chi guida la scuola calcio</span></>} sub="Presidenti e dirigenti, spesso volontari e spesso genitori anche loro: uno strumento che toglie lavoro invece di aggiungerne." />
        <FeatureGrid items={SCUOLA_CALCIO_FEATURES} />
      </section>

      <section id="famiglie" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading title={<>Un'app che dice a un genitore <span className="text-cis-green">solo quello che gli serve</span></>} />
        <ul className="mt-14 grid sm:grid-cols-2 gap-x-10 gap-y-12 max-w-[1040px]">
          {SCUOLA_CALCIO_FAMILY_POINTS.map((f) => (
            <li key={f.title} className="fade-up border-t-2 pt-5" style={{ borderColor: "var(--c-chalk)" }}>
              <f.icon size={20} className="text-cis-green" strokeWidth={1.75} />
              <h3 className="font-display font-bold text-[24px] text-cis-white mt-4 leading-tight">{f.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-cis-muted">{f.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="pagamenti" className="field py-28 md:py-36 border-t border-cis-line">
        <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-12 lg:gap-20 items-start">
          <Heading title={<>Dove vanno <span className="text-cis-green">i soldi delle rette</span></>} />
          <div className="max-w-[60ch]">
            <p className="flex items-start gap-4 text-[18px] leading-relaxed text-cis-white">
              <ShieldCheck size={24} className="text-cis-green shrink-0 mt-1" strokeWidth={1.75} />
              Dritti sul conto corrente della società. Non passano da noi e non restano in sospeso in attesa di un bonifico.
            </p>
            <div className="mt-8 pt-8 border-t border-cis-line space-y-4 text-[16px] leading-relaxed text-cis-muted">
              <p>Nessun canone sui pagamenti e nessun costo fisso: si paga una commissione dell'1,5% solo quando c'è un incasso.</p>
              <p>Metà commissione (0,75%) la vede il genitore come piccolo sovrapprezzo al pagamento, l'altra metà (0,75%) è trattenuta sull'incasso della società. È dichiarata e visibile, mai nascosta in un contratto.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="schermate" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading title={<>La stessa piattaforma <span className="text-cis-green">ClubIS</span></>} sub="Ogni schermata è presa dal prodotto in uso, con i dati del club demo." />
        <Gallery shots={CLUBSHOTS} />
      </section>

      <section id="prezzi-scuole-calcio" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading title={<>Un prezzo <span className="text-cis-green">semplice</span></>} sub="IVA esclusa, nessun costo di attivazione, 7 giorni gratis senza carta." />
        <div className="mt-16 grid md:grid-cols-2 max-w-[1040px] border-t-2" style={{ borderColor: "var(--c-chalk)" }}>
          {[
            { name: "Mensile", tag: "Disattivabile quando vuoi", price: "€30", per: "al mese", href: `${TRIAL_SCUOLA}&ciclo=mensile`, note: "" },
            { name: "Stagionale", tag: "Da agosto a giugno, 11 mesi", price: "€300", per: "a stagione", href: `${TRIAL_SCUOLA}&ciclo=stagionale`, note: "Invece di €330 pagando mese per mese." },
          ].map((p, i) => (
            <div key={p.name} className={`fade-up py-10 lg:py-12 flex flex-col ${i === 0 ? "md:pr-10" : "md:pl-10 border-t md:border-t-0 md:border-l-2 border-cis-line"}`} style={i ? { borderLeftColor: "var(--c-chalk)" } : undefined}>
              <h3 className="font-display font-bold text-[26px] text-cis-white">{p.name}</h3>
              <p className="text-[14px] text-cis-muted mt-1">{p.tag}</p>
              <div className="mt-6 flex items-end gap-3">
                <Board text={p.price} size="46px" label={`${p.price} ${p.per}`} />
                <span className="text-[14px] text-cis-muted pb-1">{p.per}</span>
              </div>
              {p.note && <p className="text-[13px] text-cis-green mt-3">{p.note}</p>}
              <div className="mt-8 flex-1"><Ticks items={SCUOLA_CALCIO_HIGHLIGHTS} /></div>
              <a href={p.href} {...ext} className={`${i === 1 ? "btn-primary" : "btn-outline"} mt-10 self-start`}>Inizia la prova gratuita <ArrowRight size={16} /></a>
            </div>
          ))}
        </div>
      </section>

      <section id="come-si-parte" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading title={<>Operativi <span className="text-cis-green">in un pomeriggio</span></>} />
        <Steps steps={START_STEPS} />
      </section>

      <Guides slugs={["gestionale-scuola-calcio-cosa-deve-fare", "quote-rette-scuola-calcio-quietanze-730", "certificati-medici-scadenza-societa-calcio", "golee-prezzi-alternativa-calcio"]} />

      <Kickoff source="footer-clubis-scuole-calcio" trialHref={TRIAL_SCUOLA} cta="Prova gratis per 7 giorni" title={<>Prova ClubIS sulla tua scuola calcio<span className="block text-cis-green">per 7 giorni</span></>} />
      <SiteFooter />
    </PitchPage>
  );
};

export default ClubISScuoleCalcio;
