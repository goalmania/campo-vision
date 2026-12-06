import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useFadeUp } from "@/hooks/useFadeUp";
import { scrollToSection } from "@/lib/scrollToSection";
import Nav from "@/components/Nav";
import DemoRequestDialog from "@/components/DemoRequestDialog";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import {
  PitchPage, Board, Heading, Halfway, StartingEleven, Gallery, Steps, Faq, Kickoff, SiteFooter, Ticks,
  TRIAL_CLUB, TRIAL_SCUOLA, TRIAL_SCOUT, type HalfRow, Guides } from "@/components/pitch/Pitch";
import { ROLES, CLUBSHOTS, SCUOLA_CALCIO_HIGHLIGHTS, SCUOLA_CALCIO_FAMILY_POINTS } from "@/data/site";
import clubPresidenza from "@/assets/clubis-presidenza.webp";
import shotDmDashboard from "@/assets/dmscout-dashboard.webp";
import logoDmscout from "@/assets/logo-dmscout.webp";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export const WEEK: HalfRow[] = [
  {
    when: "GIOVEDÌ", title: "Esce il comunicato",
    pain: "Il C.U. arriva in PDF e nessuno lo legge fino in fondo. Domenica in distinta c'è uno squalificato: basta un minuto in campo e la partita si perde 0-3 a tavolino.",
    fix: "Incolli il testo del comunicato e squalifiche e diffide finiscono sulla rosa. La pagina Disponibilità ti dice chi può giocare e chi no.",
  },
  {
    when: "SABATO", title: "Il certificato scaduto",
    pain: "È scaduto da due settimane e nessuno se n'è accorto. Il ragazzo gioca. Se succede qualcosa risponde la società, e il presidente rischia l'inibizione.",
    fix: "Avvisi a 30, 7 e 0 giorni dalla scadenza. Chi ha il certificato scaduto compare tra gli indisponibili.",
  },
  {
    when: "DOMENICA", title: "Le quote al campo",
    pain: "Contanti in busta, un quaderno e genitori da rincorrere su WhatsApp. A fine stagione i conti non tornano.",
    fix: "Ogni quota ha il suo stato, con rate da 2 a 12 e solleciti dall'app. I genitori pagano dal telefono.",
  },
  {
    when: "MARZO", title: "Le ricevute per il 730",
    pain: "Le richieste arrivano tutte insieme e qualcuno passa le serate a scriverle a mano, una per famiglia.",
    fix: "Ogni pagamento genera la sua quietanza, già pronta da scaricare.",
  },
  {
    when: "SEMPRE", title: "Tutto sparso",
    pain: "Convocazioni su un gruppo, calendario su un altro, la rosa in un file che ha solo il direttore. Quando lui non risponde si ferma tutto.",
    fix: "Ognuno entra con il suo ruolo e vede la sua dashboard. Le famiglie hanno la loro app.",
  },
];

export const START_STEPS = [
  { t: "Ti registri su clubis.it", p: "Sette giorni di prova, nessuna carta. Una checklist ti guida nella configurazione della società." },
  { t: "Importi la rosa", p: "Carichi i giocatori da un file CSV, anche esportato dal foglio Excel che usi oggi." },
  { t: "Inviti staff e famiglie", p: "Mandi un link a ciascuno: entra con il suo ruolo e vede solo quello che gli serve." },
];

export const FAQS = [
  { q: "I miei dirigenti non sono pratici di computer", a: "Ognuno vede solo la sua dashboard, con le funzioni del suo ruolo, e la usa anche dal telefono. L'allenatore segna le presenze, il custode apre un ticket: niente di più." },
  { q: "Abbiamo già tutto su Excel", a: "Non riparti da zero: la rosa si importa da CSV, che qualsiasi foglio Excel sa esportare." },
  { q: "Quanto costa?", a: "ClubIS costa €50 al mese per una società, IVA esclusa, con il 15% di sconto pagando l'anno. Per le scuole calcio €30 al mese o €300 a stagione. Non ci sono costi di attivazione." },
  { q: "Cosa succede finiti i 7 giorni di prova?", a: "Non ti abbiamo chiesto la carta, quindi non parte nessun addebito. Se vuoi continuare scegli un piano, altrimenti non devi fare nulla." },
  { q: "Chi vede i dati dei ragazzi?", a: "Ogni ruolo vede solo la sua parte. Un genitore vede il profilo del proprio figlio e le comunicazioni della sua categoria." },
  { q: "È collegato al portale FIGC?", a: "No, non è un'integrazione ufficiale. ClubIS legge il PDF del calendario e il testo dei comunicati che la società scarica già, e ne ricava partite, squalifiche e diffide." },
];

const Index = () => {
  useFadeUp();
  const location = useLocation();
  useEffect(() => {
    if (!location.hash) return;
    return scrollToSection(location.hash.slice(1));
  }, [location.hash]);

  return (
    <PitchPage>
      <Nav />
      <ExitIntentPopup source="exit-intent-home" />

      {/* Primo sguardo: il campo la sera */}
      <section id="home" className="field pt-28 md:pt-32">
        <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-12 lg:gap-14 items-center">
          <div>
            <h1 className="display-xl text-cis-white">
              Meno serate in segreteria
              <span className="block text-cis-green mt-2">Nessuna sorpresa la domenica</span>
            </h1>
            <p className="lead mt-7">
              ClubIS è il gestionale per società di calcio e scuole calcio. Tiene in un posto solo tesseramenti,
              certificati, distinte, quote e comunicati FIGC, e ti avvisa prima che qualcosa scada.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href={TRIAL_CLUB} {...ext} className="btn-primary">Prova ClubIS gratis per 7 giorni <ArrowRight size={16} /></a>
              <DemoRequestDialog source="hero">
                <button type="button" className="btn-outline">Richiedi una demo</button>
              </DemoRequestDialog>
            </div>
            <p className="mt-4 text-[13px] text-cis-muted">Nessuna carta di credito · disdici quando vuoi</p>
          </div>
          <figure className="floodlit lg:mr-[calc(-1*max(20px,var(--touch)))]">
            <div className="screen lg:rounded-r-none">
              <img src={clubPresidenza} alt="La dashboard del presidente in ClubIS: scadenze FIGC, azioni rapide e stato del club" className="w-full h-auto block" width={1279} height={626} fetchPriority="high" />
            </div>
            <figcaption className="mt-3 text-[13px] text-cis-muted">La dashboard del presidente, con i dati del club demo</figcaption>
          </figure>
        </div>

        {/* Due porte, divise dalla linea di metà campo */}
        <div className="relative mt-20 md:mt-24 grid md:grid-cols-2 border-t-2" style={{ borderColor: "var(--c-chalk)" }}>
          <div aria-hidden className="hidden md:block absolute top-0 bottom-0 left-1/2 w-[2px]" style={{ background: "var(--c-chalk)" }} />
          {[
            { h: "Gestisci una società", p: "Eccellenza, Promozione, Serie D e settori giovanili con più squadre.", price: "€50", href: "/clubis", link: "ClubIS per le società" },
            { h: "Gestisci una scuola calcio", p: "Iscrizioni online, rette, ricevute per il 730 e un'app per i genitori.", price: "€30", href: "/clubis-scuole-calcio", link: "ClubIS per le scuole calcio" },
          ].map((d, i) => (
            <a key={d.h} href={d.href} className={`group block py-10 md:py-12 ${i === 0 ? "md:pr-12" : "md:pl-12 border-t md:border-t-0 border-cis-line"}`}>
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h2 className="display-m text-cis-white group-hover:text-cis-green transition-colors">{d.h}</h2>
                  <p className="mt-3 text-[16px] text-cis-muted max-w-[40ch]">{d.p}</p>
                </div>
                <div className="text-right shrink-0">
                  <Board text={d.price} size="34px" label={`${d.price} al mese`} />
                  <div className="text-[12px] text-cis-muted mt-1.5">al mese</div>
                </div>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 font-medium text-[15px] text-cis-white">
                {d.link} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* La settimana */}
      <section id="problemi" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading
          title={<>Una settimana normale in una <span className="text-cis-green">società dilettantistica</span></>}
          sub="I guai arrivano quasi sempre dalla carta: un comunicato non letto, una scadenza dimenticata, una quota segnata a matita."
        />
        <Halfway rows={WEEK} />
        <div className="mt-20 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={TRIAL_CLUB} {...ext} className="btn-primary">Provalo sulla tua società <ArrowRight size={16} /></a>
          <span className="text-[15px] text-cis-muted">7 giorni gratis, senza carta di credito</span>
        </div>
      </section>

      {/* Gli 11 ruoli */}
      <section id="clubis" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading
          title={<>Undici ruoli, come una <span className="text-cis-green">formazione titolare</span></>}
          sub="Ogni persona del club entra con il suo accesso e vede solo quello che le serve. Scegli un ruolo per vedere cosa fa."
        />
        <StartingEleven roles={ROLES} />
      </section>

      {/* Schermate */}
      <section id="schermate" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading title={<>Le schermate vere, <span className="text-cis-green">non un mockup</span></>} sub="Sono prese dal club demo: quello che vedi qui è quello che usi." />
        <Gallery shots={CLUBSHOTS} />
      </section>

      {/* Scuole calcio */}
      <section id="scuole-calcio" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading
          title={<>Per la scuola calcio: meno conti a mano, <span className="text-cis-green">genitori che sanno tutto</span></>}
          sub="Chi guida una scuola calcio fa il presidente, il segretario e il contabile insieme, spesso la sera dopo il lavoro. ClubIS toglie la parte di carte."
        />
        <div className="mt-14 grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] gap-14 lg:gap-20">
          <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
            {SCUOLA_CALCIO_FAMILY_POINTS.map((f) => (
              <li key={f.title} className="fade-up border-t-2 pt-5" style={{ borderColor: "var(--c-chalk)" }}>
                <f.icon size={20} className="text-cis-green" strokeWidth={1.75} />
                <h3 className="font-display font-bold text-[22px] text-cis-white mt-4 leading-tight">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-cis-muted">{f.desc}</p>
              </li>
            ))}
          </ul>
          <div>
            <Ticks items={SCUOLA_CALCIO_HIGHLIGHTS} />
            <p className="mt-8 text-[15px] leading-relaxed text-cis-muted">
              I soldi delle rette vanno dritti sul conto della società. Si paga solo una commissione dell'1,5% quando c'è un incasso,
              metà a carico del genitore e metà della società, dichiarata.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={TRIAL_SCUOLA} {...ext} className="btn-primary">Prova per la scuola calcio <ArrowRight size={16} /></a>
              <a href="/clubis-scuole-calcio" className="btn-outline">Tutti i dettagli</a>
            </div>
          </div>
        </div>
      </section>

      {/* Come si parte */}
      <section id="come-si-parte" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading title={<>Operativi <span className="text-cis-green">in un pomeriggio</span></>} />
        <Steps steps={START_STEPS} />
      </section>

      {/* DM Scout */}
      <section id="dmscout" className="field py-28 md:py-36 border-t border-cis-line">
        <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-12 lg:gap-16 items-center">
          <div>
            <img src={logoDmscout} alt="DM Scout" style={{ height: 52, width: "auto" }} draggable={false} />
            <h2 className="display-l text-cis-white mt-8">Fai scouting? I tuoi report <span className="text-cis-gold">in un database solo</span></h2>
            <p className="lead mt-6">
              DM Scout è per scout, agenti e direttori sportivi. Carichi un report in PDF, DOCX o TXT e diventa una scheda con radar
              a 6 assi, confronto fino a 6 giocatori e mappa delle osservazioni. Si collega a ClubIS.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={TRIAL_SCOUT} {...ext} className="btn-gold">Prova DM Scout gratis <ArrowRight size={16} /></a>
              <a href="/dmscout" className="btn-outline">Scopri DM Scout</a>
            </div>
          </div>
          <figure className="floodlit">
            <div className="screen"><img src={shotDmDashboard} alt="Dashboard di DM Scout con giocatori, verdetti e campionati monitorati" className="w-full h-auto block" loading="lazy" /></div>
          </figure>
        </div>
      </section>

      {/* Prezzi */}
      <section id="prezzi" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading
          title={<>Prezzi chiari, <span className="text-cis-green">IVA esclusa</span></>}
          sub="Nessun costo di attivazione, 7 giorni gratis su tutti i prodotti, disdici quando vuoi. Pagando l'anno ClubIS e DM Scout costano il 15% in meno."
        />
        <div className="mt-16 grid lg:grid-cols-3 border-t-2" style={{ borderColor: "var(--c-chalk)" }}>
          {[
            {
              name: "ClubIS per una società", price: "€50", per: "al mese", href: TRIAL_CLUB, gold: false,
              items: ["Tutte le funzioni sbloccate", "11 dashboard per ruolo", "Tesseramenti, certificati, distinte", "Analisi automatica del C.U. FIGC/LND", "Quote, rate, prima nota e registro IVA", "Settore giovanile multi-squadra"],
              note: "Gestisci più società? Multi-club €100 al mese, oltre 5 club €179 al mese.",
            },
            {
              name: "ClubIS per scuole calcio", price: "€30", per: "al mese, o €300 a stagione", href: TRIAL_SCUOLA, gold: false,
              items: SCUOLA_CALCIO_HIGHLIGHTS.slice(0, 6),
              note: "La stagione va da agosto a giugno: 11 mesi a €300 invece di €330.",
            },
            {
              name: "DM Scout", price: "€49", per: "al mese", href: TRIAL_SCOUT, gold: true,
              items: ["Report giocatori illimitati", "Schede da PDF, DOCX o TXT", "Radar a 6 assi e fit tattico", "Confronto fino a 6 giocatori", "Mappa Italia e mondo", "Export PDF, CSV, JSON"],
              note: "Per scout, agenti e direttori sportivi.",
            },
          ].map((p, i) => (
            <div key={p.name} className={`fade-up py-10 lg:py-12 flex flex-col ${i > 0 ? "border-t lg:border-t-0 lg:border-l-2 border-cis-line lg:pl-10" : ""} ${i < 2 ? "lg:pr-10" : ""}`} style={i > 0 ? { borderLeftColor: "var(--c-chalk)" } : undefined}>
              <h3 className="font-display font-bold text-[24px] text-cis-white">{p.name}</h3>
              <div className="mt-6 flex items-end gap-3">
                <Board text={p.price} gold={p.gold} size="46px" label={`${p.price} ${p.per}`} />
                <span className="text-[14px] text-cis-muted pb-1">{p.per}</span>
              </div>
              <div className="mt-8 flex-1"><Ticks items={p.items} gold={p.gold} /></div>
              <p className="mt-8 text-[13px] text-cis-muted">{p.note}</p>
              <a href={p.href} {...ext} className={`${p.gold ? "btn-gold" : "btn-primary"} mt-6 self-start`}>Inizia la prova gratuita <ArrowRight size={16} /></a>
            </div>
          ))}
        </div>
      </section>

      {/* Domande */}
      <section id="faq" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading title={<>Prima di <span className="text-cis-green">provarlo</span></>} />
        <Faq items={FAQS} />
      </section>

      <Guides slugs={["gestionale-asd-calcio", "golee-prezzi-alternativa-calcio", "gestionale-scuola-calcio-cosa-deve-fare", "squalificati-distinta-gara-calcio-dilettanti"]} />

      <Kickoff source="contatti-inline" title={<>Provalo sulla tua società<span className="block text-cis-green">per 7 giorni</span></>} />
      <SiteFooter />
    </PitchPage>
  );
};

export default Index;
