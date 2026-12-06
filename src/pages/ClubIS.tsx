import { ArrowRight } from "lucide-react";
import { useFadeUp } from "@/hooks/useFadeUp";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { useJsonLd } from "@/hooks/useJsonLd";
import Nav from "@/components/Nav";
import DemoRequestDialog from "@/components/DemoRequestDialog";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import {
  PitchPage, ProductHero, Heading, Halfway, StartingEleven, Gallery, Steps, Faq, Kickoff, SiteFooter, Board, Ticks, TRIAL_CLUB, Guides } from "@/components/pitch/Pitch";
import { ROLES, CLUBSHOTS } from "@/data/site";
import { WEEK, START_STEPS, FAQS } from "./Index";
import logoClubis from "@/assets/logo-clubis.webp";
import clubDisponibilita from "@/assets/clubis-disponibilita.webp";

const TITLE = "ClubIS — Gestionale per società di calcio: funzioni, ruoli e prezzi | DM Football Services";
const DESCRIPTION =
  "ClubIS è il gestionale per società di calcio dilettantistiche: 11 dashboard per ruolo, analisi dei comunicati FIGC/LND, certificati con avvisi, distinte, quote e rimborsi SEPA. €50 al mese, 7 giorni di prova gratuita.";
const CANONICAL = "https://dmfootballservices.it/clubis";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const PLANS = [
  {
    name: "ClubIS", tag: "Per una società", price: "€50", href: "https://clubis.it/registrati?piano=starter",
    items: [
      "Tutte le funzioni sbloccate, nessun limite artificiale", "Gestione rosa e tesseramenti", "Certificati medici con avvisi automatici",
      "Quote iscrizione e piani rateali", "Calendario e distinte gara", "Prima nota e rendiconto", "11 dashboard per ruolo",
      "Settore giovanile multi-squadra", "Analisi automatica C.U. FIGC/LND", "Rimborsi SEPA batch", "Registro IVA sincronizzato", "Supporto email 24h",
    ],
  },
  {
    name: "Multi-club", tag: "Per chi gestisce più società", price: "€100", href: "https://clubis.it/registrati?piano=pro",
    items: ["Tutto ClubIS", "Più società nello stesso account", "Passaggio rapido tra i club", "Supporto prioritario"],
  },
  {
    name: "5+ club", tag: "Oltre 5 società", price: "€179", href: "https://clubis.it/registrati?piano=elite",
    items: ["Tutto Multi-club", "Utenti illimitati", "Onboarding dedicato in 2 sessioni", "Supporto prioritario in 4 ore su WhatsApp", "Report mensile esecutivo automatico", "Accesso anticipato alle nuove funzioni"],
  },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const ClubIS = () => {
  useFadeUp();
  useDocumentMeta({ title: TITLE, description: DESCRIPTION, canonical: CANONICAL });
  useJsonLd({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://dmfootballservices.it/" },
      { "@type": "ListItem", position: 2, name: "ClubIS", item: CANONICAL },
    ],
  });
  useJsonLd(FAQ_LD);

  return (
    <PitchPage>
      <Nav />
      <ExitIntentPopup source="exit-intent-clubis" />

      <ProductHero
        logo={logoClubis} logoAlt="ClubIS"
        title={<>Tutta la società<span className="block text-cis-green mt-2">in un posto solo</span></>}
        sub="ClubIS sostituisce fogli Excel, gruppi WhatsApp e PDF sparsi con una piattaforma condivisa tra presidenza, segreteria, area tecnica, staff medico e famiglie. È fatto per Eccellenza, Promozione, Serie D e i settori giovanili con più squadre."
        shot={clubDisponibilita} shotAlt="La pagina Disponibilità di ClubIS: squalificati, diffidati, infortunati e certificati scaduti"
      >
        <a href={TRIAL_CLUB} {...ext} className="btn-primary">Prova ClubIS gratis per 7 giorni <ArrowRight size={16} /></a>
        <DemoRequestDialog source="header-clubis">
          <button type="button" className="btn-outline">Richiedi una demo</button>
        </DemoRequestDialog>
      </ProductHero>

      <section id="problemi" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading title={<>Cosa cambia nella <span className="text-cis-green">settimana del club</span></>} sub="Gli stessi cinque momenti che oggi costano punti, multe e serate." />
        <Halfway rows={WEEK} />
      </section>

      <section id="ruoli" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading title={<>Undici ruoli, <span className="text-cis-green">una dashboard ciascuno</span></>} sub="Ogni ruolo vede solo le funzioni che gli servono. Scegli un ruolo per l'elenco completo e il video della sua dashboard." />
        <StartingEleven roles={ROLES} />
      </section>

      <section id="schermate" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading title={<>Com'è fatto <span className="text-cis-green">ClubIS</span></>} sub="Ogni schermata è presa dal prodotto in uso, con i dati del club demo." />
        <Gallery shots={CLUBSHOTS} />
      </section>

      <section id="prezzi" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading title={<>Un piano, <span className="text-cis-green">tutto sbloccato</span></>} sub="Cambia solo il numero di società che gestisci nello stesso account. IVA esclusa, 15% in meno pagando l'anno, nessun costo di attivazione." />
        <div className="mt-16 grid lg:grid-cols-3 border-t-2" style={{ borderColor: "var(--c-chalk)" }}>
          {PLANS.map((p, i) => (
            <div key={p.name} className={`fade-up py-10 lg:py-12 flex flex-col ${i > 0 ? "border-t lg:border-t-0 lg:border-l-2 border-cis-line lg:pl-10" : ""} ${i < 2 ? "lg:pr-10" : ""}`} style={i > 0 ? { borderLeftColor: "var(--c-chalk)" } : undefined}>
              <h3 className="font-display font-bold text-[26px] text-cis-white">{p.name}</h3>
              <p className="text-[14px] text-cis-muted mt-1">{p.tag}</p>
              <div className="mt-6 flex items-end gap-3">
                <Board text={p.price} size="46px" label={`${p.price} al mese`} />
                <span className="text-[14px] text-cis-muted pb-1">al mese</span>
              </div>
              <div className="mt-8 flex-1"><Ticks items={p.items} /></div>
              <a href={p.href} {...ext} className={`${i === 0 ? "btn-primary" : "btn-outline"} mt-10 self-start`}>Inizia la prova gratuita <ArrowRight size={16} /></a>
            </div>
          ))}
        </div>
      </section>

      <section id="come-si-parte" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading title={<>Operativi <span className="text-cis-green">in un pomeriggio</span></>} />
        <Steps steps={START_STEPS} />
      </section>

      <section id="faq" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading title={<>Prima di <span className="text-cis-green">provarlo</span></>} />
        <Faq items={FAQS} />
      </section>

      <Guides slugs={["gestionale-asd-calcio", "squalificati-distinta-gara-calcio-dilettanti", "certificati-medici-scadenza-societa-calcio", "app-per-allenatori-calcio", "golee-prezzi-alternativa-calcio", "come-scegliere-gestionale-societa-calcio"]} />

      <Kickoff source="footer-clubis" title={<>Provalo sulla tua società<span className="block text-cis-green">per 7 giorni</span></>} />
      <SiteFooter />
    </PitchPage>
  );
};

export default ClubIS;
