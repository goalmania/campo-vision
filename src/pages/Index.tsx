import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useFadeUp } from "@/hooks/useFadeUp";
import { scrollToSection } from "@/lib/scrollToSection";
import Nav from "@/components/Nav";
import Logo from "@/components/Logo";
import DemoRequestDialog from "@/components/DemoRequestDialog";
import DemoRequestForm from "@/components/DemoRequestForm";
import ExitIntentPopup from "@/components/ExitIntentPopup";

import logoClubis from "@/assets/logo-clubis.webp";
import logoDmscout from "@/assets/logo-dmscout.webp";
import shotDashboard from "@/assets/dmscout-dashboard.webp";
import shotDatabase from "@/assets/dmscout-database.webp";
import shotScheda from "@/assets/dmscout-scheda.webp";
import shotRadar from "@/assets/dmscout-radar.webp";
import shotConfronto from "@/assets/dmscout-confronto.webp";
import shotAggiungi from "@/assets/dmscout-aggiungi.webp";
import shotMappa from "@/assets/dmscout-mappa.webp";
import clubPresidenza from "@/assets/clubis-presidenza.webp";
import clubSegreteria from "@/assets/clubis-segreteria.webp";
import clubKpi from "@/assets/clubis-kpi.webp";
import clubAzioni from "@/assets/clubis-azioni.webp";
import clubTeamManager from "@/assets/clubis-teammanager-new.webp";
import clubDisponibilita from "@/assets/clubis-disponibilita.webp";
import clubRosa from "@/assets/clubis-rosa.webp";
import clubMercato from "@/assets/clubis-mercato.webp";
import clubTracker from "@/assets/clubis-tracker.webp";
import clubBudget from "@/assets/clubis-budget.webp";
import clubComunicati from "@/assets/clubis-comunicati.webp";
import clubDocumenti from "@/assets/clubis-documenti.webp";
import {
  ArrowRight, Check, Crown, ClipboardList, Target, FolderOpen, Search, Trophy,
  ClipboardCheck, Users, Stethoscope, Newspaper, Wrench, ChevronDown,
  Database, Radar, GitCompare, FileText, MapPin, Brain, Filter, Star, Download, Tag as TagIcon,
  Volume2, MessageCircle, Euro, CalendarDays, Smartphone, HeartHandshake, Wallet,
} from "lucide-react";

const TRIAL_HREF = "https://clubis.it/registrati?piano=starter";

const WHATSAPP_HREF =
  "https://wa.me/393510800258?text=" +
  encodeURIComponent("Ciao, ho visto ClubIS sul sito e vorrei parlare con voi per la mia società.");

/* ───────────── helpers ───────────── */
export const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="tag">{children}</span>
);

export const SectionTitle = ({
  tag, title, sub, align = "left",
}: { tag: string; title: React.ReactNode; sub?: string; align?: "left" | "center" }) => (
  <div className={align === "center" ? "text-center" : ""}>
    <div className="fade-up"><Tag>{tag}</Tag></div>
    <h2
      className="fade-up font-display font-semibold text-cis-white mt-5"
      data-delay="80"
      style={{ fontSize: "clamp(40px, 6vw, 5.5rem)", lineHeight: 0.92, letterSpacing: "-0.01em" }}
    >
      {title}
    </h2>
    {sub && (
      <p className={`fade-up font-body text-cis-muted mt-5 max-w-2xl text-[1.05rem] ${align === "center" ? "mx-auto" : ""}`} data-delay="160">
        {sub}
      </p>
    )}
  </div>
);

/* ───────────── 11 RUOLI con FUNZIONI ───────────── */
export type Role = { icon: any; name: string; desc: string; functions: string[]; video: string };

export const ROLES: Role[] = [
  {
    icon: Crown, name: "Presidente",
    desc: "Visione esecutiva: KPI, budget, conformità.",
    functions: [
      "Dashboard esecutiva con KPI sportivi e finanziari",
      "Budget annuale e Financial Fair Play in tempo reale",
      "Avvisi automatici: certificati, contratti, quote arretrate",
      "Gestione sponsor (gold, silver, bronze) con contratti",
      "Organigramma club e inviti staff via link",
      "Obiettivi stagionali: pianificati vs ottenuti",
      "Compliance iscrizione campionato con checklist",
      "Notifica immediata ticket urgenti dagli impianti",
      "Report mensile esecutivo esportabile",
    ],
    video: "/videos/presidente.mp4",
  },
  {
    icon: FolderOpen, name: "Segretario",
    desc: "Anagrafiche, FIGC, contabilità, documenti.",
    functions: [
      "Anagrafica giocatori con import CSV in blocco",
      "Tesseramenti FIGC: definitivo, prestito, prova, svincolo",
      "Certificati medici con avvisi a 30 / 7 / 0 giorni",
      "Importazione calendario partite da PDF FIGC",
      "Distinte gara generate e stampabili in 1 click",
      "Quote iscrizione con piano rateale 2-12 rate",
      "Solleciti pagamento in-app o email",
      "Analisi automatica del C.U. FIGC con applicazione squalifiche",
      "Generazione file XML SEPA per bonifici in batch",
      "Registro IVA sincronizzato dalla prima nota",
      "Quietanze in blocco e libreria documenti",
      "Comunicazioni massive con scelta canale",
    ],
    video: "/videos/segretario.mp4",
  },
  {
    icon: Target, name: "Direttore Sportivo",
    desc: "Rosa, contratti, scouting, mercato.",
    functions: [
      "Rosa completa con filtri reparto e tesseramento",
      "Contratti staff con avviso scadenza 90 giorni",
      "Ingaggi, bonus, opzioni rinnovo e clausole rescissorie",
      "Pipeline trattative entrata / uscita",
      "Database giocatori osservati e movimenti mercato",
      "Esiti scouting: in valutazione, ingaggiato, rifiutato",
      "Voto complessivo, potenziale, punti di forza/debolezze",
      "Integrazione DM Scout con import schede",
      "Export PDF report giocatore brandizzato",
    ],
    video: "/videos/direttore-sportivo.mp4",
  },
  {
    icon: ClipboardCheck, name: "Allenatore",
    desc: "Allenamenti, presenze, tattica, valutazioni.",
    functions: [
      "Pianificazione sessioni: tecnico, tattico, fisico, partitella",
      "Registrazione presenze digitale con motivo assenza",
      "Convocazioni con risposte in tempo reale",
      "Statistiche individuali: presenze, gol, assist, cartellini",
      "Valutazioni 1-10 su tecnica, tattica, fisico, mentalità",
      "Scelta visibilità valutazioni alla famiglia",
      "Schema tattico interattivo drag-and-drop",
      "Cronologia valutazioni per crescita giocatore",
    ],
    video: "/videos/allenatore.mp4",
  },
  {
    icon: Search, name: "Osservatore",
    desc: "Report scouting, confronto, mappa.",
    functions: [
      "Report osservazione con voto, potenziale, punti forza",
      "Esiti report: in valutazione, ingaggiato, rifiutato, lista d'attesa",
      "Mappa geografica delle osservazioni",
      "Confronto fianco a fianco di 2+ giocatori osservati",
      "Dashboard personale con tasso di conversione",
      "Export PDF report professionale",
    ],
    video: "/videos/osservatore.mp4",
  },
  {
    icon: Stethoscope, name: "Medico",
    desc: "Cartelle cliniche, infortuni, idoneità.",
    functions: [
      "Cartelle cliniche digitali con anamnesi ed esami",
      "Registro infortuni con gravità e data rientro stimata",
      "Calendario visite mediche programmate",
      "Certificati di idoneità con upload PDF",
      "Avvisi automatici scadenze certificati",
      "Piani di prevenzione personalizzati per giocatore",
    ],
    video: "/videos/medico.mp4",
  },
  {
    icon: ClipboardList, name: "Team Manager",
    desc: "Calendario, trasferte, materiale, accrediti.",
    functions: [
      "Calendario partite e allenamenti condiviso",
      "Convocazioni con stato risposte (conferma/in attesa)",
      "Distinte gara nel formato regolamentare",
      "Trasferte: destinazione, mezzo, costi previsti",
      "Richieste materiale sportivo con livello urgenza",
      "Accrediti gara: famiglie, sponsor, giornalisti",
      "Totale costi trasferte stagionali",
    ],
    video: "/videos/team-manager.mp4",
  },
  {
    icon: Trophy, name: "Giocatore",
    desc: "Profilo, calendario, stat, pagamenti.",
    functions: [
      "Profilo personale con codice tessera FIGC",
      "Calendario allenamenti e percentuale presenze",
      "Notifiche convocazione con conferma 1-click",
      "Statistiche personali: presenze, gol, assist",
      "Valutazioni ricevute dall'allenatore",
      "Stato quota con barra di progresso",
      "Comunicazioni dirette dal club",
    ],
    video: "/videos/giocatore.mp4",
  },
  {
    icon: Users, name: "Famiglia",
    desc: "App per i genitori: tutto in un posto.",
    functions: [
      "Profilo del figlio con presenze ultimi 30 giorni",
      "Valutazioni tecniche condivise con cronologia",
      "Stato quota: pagato, in corso, scadenze rate",
      "Avviso quando una rata sta per scadere",
      "Calendario partite e allenamenti del figlio",
      "Comunicazioni ufficiali e bacheca del club",
    ],
    video: "/videos/famiglia.mp4",
  },
  {
    icon: Newspaper, name: "Ufficio Stampa",
    desc: "Media, interviste, locandine, accrediti.",
    functions: [
      "Calendario media: interviste, conferenze, podcast",
      "Stato eventi: da confermare, confermato, completato",
      "Suggerimenti AI per preparare interviste",
      "Brief locandine partita per il grafico",
      "Generazione automatica template articoli partita",
      "Gestione accrediti stampa con approvazione",
    ],
    video: "/videos/ufficio-stampa.mp4",
  },
  {
    icon: Wrench, name: "Custode",
    desc: "Impianti, checklist, ticket urgenti.",
    functions: [
      "Checklist giornaliere, settimanali e pre-gara",
      "Apertura ticket con livello urgenza",
      "Notifica automatica al presidente sui ticket urgenti",
      "Stato impianti: spogliatoi, campo, palestra",
      "Storico interventi e ticket risolti",
    ],
    video: "/videos/custode.mp4",
  },
];

/* ───────────── ClubIS screenshots ───────────── */
export const CLUBSHOTS = [
  { src: clubPresidenza, label: "Presidenza", desc: "Riepilogo esecutivo del presidente: setup, scadenze FIGC critiche e azioni rapide finanziarie con organigrammi e sponsor a portata di click." },
  { src: clubSegreteria, label: "Segreteria", desc: "Hub operativo del segretario: anagrafica, contabilità, FIGC, documenti, comunicazioni e settore giovanile in un'unica vista a colonne." },
  { src: clubKpi, label: "KPI & FIGC", desc: "Card KPI in tempo reale: tesserati, certificati in scadenza, quote arretrate, prossime partite e portafoglio FIGC con saldo stimato." },
  { src: clubAzioni, label: "Azioni rapide", desc: "Banner scadenze FIGC e azioni rapide raggruppate per area: nessun click sprecato per le operazioni quotidiane." },
  { src: clubTeamManager, label: "Team Manager", desc: "Logistica squadra: convocazioni, trasferte, presenze, materiale. KPI sulla rosa attiva e sulle trasferte in programma." },
  { src: clubDisponibilita, label: "Disponibilità", desc: "Chi può giocare: stato in tempo reale di squalificati, diffidati, infortunati e certificati scaduti, con motivazioni e dettaglio per giocatore." },
  { src: clubRosa, label: "Gestione rosa", desc: "Rosa completa con filtri età, ruolo, piede, nazionalità, contratto e tipo tesseramento. KPI sintetici su tesserati e scadenze." },
  { src: clubMercato, label: "Budget mercato", desc: "Budget di mercato per stagione: assegnato dal presidente, totale acquisti e cessioni, saldo disponibile e trattative in corso." },
  { src: clubTracker, label: "Tracker movimenti", desc: "Monitoraggio completo delle operazioni: acquisti, cessioni, prestiti in/out e flusso finanziario di mercato per stagione." },
  { src: clubBudget, label: "Budget stagionale", desc: "Pianificazione finanziaria: tetto budget, uscite effettive, saldo previsto, % di consumo e riepilogo entrate/uscite previste vs effettive." },
  { src: clubComunicati, label: "Comunicati FIGC", desc: "Incolla il testo del C.U. FIGC: il sistema estrae squalifiche e diffide e le applica automaticamente alla rosa." },
  { src: clubDocumenti, label: "Documenti", desc: "Libreria documenti per categoria (Riforma dello Sport, fiscali, tesseramenti, GDPR…) con template verificati e generazione 1-click." },
];

/* ───────────── DM Scout screenshots ───────────── */
export const DMSHOTS = [
  { src: shotDashboard, label: "Dashboard", desc: "Cruscotto scouting con KPI in tempo reale: giocatori totali, verdetti BUY, high potential, campionati monitorati." },
  { src: shotDatabase,  label: "Database",  desc: "Database giocatori filtrabile per ruolo, piede, età, tag, verdetto, ruolo tattico, campionato. Vista grid, list o mapping." },
  { src: shotScheda,    label: "Scheda giocatore", desc: "Scheda completa: anagrafica, posizione in campo, ruoli tattici con Fit Score % per modulo." },
  { src: shotRadar,     label: "Radar & Skills", desc: "Radar a 6 assi (Tecnica, Tattica, Fisico, Mentalità, Decisioni, Potenziale) e valutazione a stelle." },
  { src: shotConfronto, label: "Confronto", desc: "Confronto fino a 6 giocatori sulle 100+ skills, evidenziando il vincitore di ogni metrica." },
  { src: shotAggiungi,  label: "AI Report", desc: "Carica un PDF / DOCX / TXT: l'AI genera la scheda completa e la salva nel database. Zero inserimento manuale." },
  { src: shotMappa,     label: "Mappa",     desc: "Mappa interattiva Italia o Mondo con clustering automatico dei giocatori e filtri rapidi." },
];

/* ───────────── ClubIS per Scuole Calcio ───────────── */
export const SCUOLA_CALCIO_HIGHLIGHTS = [
  "Iscrizioni online: link, la famiglia compila e paga, è dentro",
  "Quote sempre visibili: chi ha pagato, chi è in ritardo, chi deve ancora",
  "Quietanze automatiche, già pronte per il 730 dei genitori",
  "Prima Nota che si aggiorna da sola ad ogni pagamento",
  "App genitori filtrata per la categoria del figlio",
  "Retta pagata con un tap, dal telefono",
];

export const SCUOLA_CALCIO_FEATURES = [
  {
    icon: Users, title: "Anagrafica & Categorie",
    desc: "Ragazzi, gruppi per categoria federale, certificati medici: tutto tracciato, niente più fogli sparsi.",
    bullets: [
      "Anagrafica completa per ogni ragazzo",
      "Gruppi per categoria federale (Pulcini, Primi Calci, Esordienti...)",
      "Certificati medici con avvisi automatici",
    ],
  },
  {
    icon: ClipboardList, title: "Iscrizioni online",
    desc: "Condividi un link, la famiglia compila, paga, è dentro. Zero moduli cartacei.",
    bullets: [
      "Modulo iscrizione condivisibile via link",
      "Pagamento contestuale all'iscrizione",
      "Zero moduli cartacei da archiviare",
    ],
  },
  {
    icon: Euro, title: "Quote & Pagamenti",
    desc: "Quote mensili e di iscrizione con stato sempre visibile: chi ha pagato, chi è in ritardo, chi deve ancora.",
    bullets: [
      "Stato pagamento in tempo reale per ogni famiglia",
      "Solleciti automatici ai ritardatari",
      "Pagamento con un tap dal telefono per i genitori",
    ],
  },
  {
    icon: FileText, title: "Documenti automatici",
    desc: "Quietanze pronte per il 730 dei genitori, generate da sole ad ogni incasso. Rendiconti e budget con un click.",
    bullets: [
      "Quietanze e ricevute pronte per la detrazione fiscale",
      "Rendiconti, budget stagionale e registro IVA con un click",
      "Prima Nota che si aggiorna da sola ad ogni pagamento",
    ],
  },
  {
    icon: CalendarDays, title: "Calendario",
    desc: "Allenamenti, partite, tornei e trasferte in un posto solo, diviso per categoria.",
    bullets: [
      "Calendario unico per tutte le categorie",
      "Vista dedicata per ogni gruppo",
      "Trasferte e tornei sempre a portata di mano",
    ],
  },
];

export const SCUOLA_CALCIO_FAMILY_POINTS = [
  {
    icon: Smartphone, title: "Tutto quello che serve a un genitore",
    desc: "Quando si allena mio figlio, quanto devo pagare, come sta andando. Un'app che dice esattamente questo, niente di più.",
  },
  {
    icon: Users, title: "Solo la categoria di tuo figlio",
    desc: "Se il figlio è dei Pulcini, non si perde tra allenamenti e comunicazioni degli Esordienti.",
  },
  {
    icon: HeartHandshake, title: "Progressi a misura di bambino",
    desc: "Niente gergo da spogliatoio professionistico su un bambino di 8 anni: coordinazione, divertimento, gioco di squadra.",
  },
  {
    icon: Wallet, title: "Paga con un tap",
    desc: "Niente più bonifici da ricordarsi, niente contanti in busta, niente \"te lo porto la prossima volta\".",
  },
];

/* ───────────── DM Scout funzionalità ───────────── */
export const DM_FEATURES = [
  {
    icon: Database, title: "Database giocatori",
    desc: "Tutti i tuoi osservati in un unico posto, sempre filtrabili per ciò che ti serve davvero.",
    bullets: [
      "Filtri per ruolo, piede, età, nazionalità, campionato",
      "Vista grid, lista o mappa geografica",
      "Tag personalizzati e liste dinamiche",
    ],
  },
  {
    icon: Brain, title: "AI Report da PDF",
    desc: "Carichi un report in PDF, DOCX o TXT: l'AI estrae i dati e crea la scheda completa nel database.",
    bullets: [
      "Riconoscimento automatico di skills, voti e note",
      "Compilazione scheda in pochi secondi",
      "Zero inserimento manuale ripetitivo",
    ],
  },
  {
    icon: Radar, title: "Radar a 6 assi",
    desc: "Visualizzi punti di forza e debolezze su Tecnica, Tattica, Fisico, Mentalità, Decisioni, Potenziale.",
    bullets: [
      "100+ skills mappate per ogni giocatore",
      "Valutazione a stelle e voto complessivo",
      "Confronto immediato con la media del ruolo",
    ],
  },
  {
    icon: GitCompare, title: "Confronto multi-giocatore",
    desc: "Metti fianco a fianco fino a 6 giocatori sulle stesse metriche. Il vincitore di ogni voce è evidenziato.",
    bullets: [
      "Confronto su 100+ skills",
      "Highlight automatico del migliore per metrica",
      "Export confronto in PDF",
    ],
  },
  {
    icon: Target, title: "Fit Score tattico",
    desc: "Per ogni modulo (4-3-3, 3-5-2, 4-2-3-1…) il sistema calcola la % di compatibilità con i ruoli tattici.",
    bullets: [
      "60+ ruoli tattici mappati",
      "Fit Score % per ogni modulo",
      "Suggerimenti su ruolo ottimale e alternativo",
    ],
  },
  {
    icon: MapPin, title: "Mappa interattiva",
    desc: "Vedi su mappa Italia o mondo dove si trovano i tuoi giocatori, con clustering e filtri rapidi.",
    bullets: [
      "Cluster automatici per area",
      "Filtri per verdetto, ruolo, fascia d'età",
      "Pianificazione trasferte di osservazione",
    ],
  },
  {
    icon: TagIcon, title: "Verdetti & shortlist",
    desc: "Assegna BUY, MONITOR o PASS. Crei shortlist dinamiche per direttori sportivi e agenti.",
    bullets: [
      "Verdetti con motivazione e data",
      "Shortlist condivisibili via link",
      "Storico decisioni per giocatore",
    ],
  },
  {
    icon: Filter, title: "Ricerca avanzata",
    desc: "Trovi in pochi secondi il giocatore giusto incrociando criteri tecnici, fisici e contrattuali.",
    bullets: [
      "Ricerca booleana su 30+ campi",
      "Salvataggio query come liste vive",
      "Alert quando un nuovo giocatore matcha",
    ],
  },
  {
    icon: Download, title: "Export PDF brandizzato",
    desc: "Generi report giocatore in PDF con il tuo logo, pronti da inviare a club o famiglie.",
    bullets: [
      "Template professionale personalizzabile",
      "Esportazione in 1 click",
      "Versione sintetica e versione completa",
    ],
  },
];

/* ───────────── Page ───────────── */
const Index = () => {
  useFadeUp();
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    return scrollToSection(location.hash.slice(1));
  }, [location.hash]);

  return (
    <div id="top" className="relative">
      <Nav />
      <ExitIntentPopup source="exit-intent-home" />

      {/* HERO */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-[60px] overflow-hidden"
      >

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-24 w-full grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-12 lg:gap-16 items-center">
          <div>
          <div className="fade-up"><Tag>Gestionale per società di calcio e scuole calcio</Tag></div>
          <h1
            className="font-display font-semibold mt-7 fade-up"
            data-delay="80"
            aria-label="Meno serate in segreteria, nessuna sorpresa la domenica"
            style={{
              fontSize: "clamp(2.6rem, 5.6vw, 5.2rem)",
              lineHeight: 0.92,
              letterSpacing: "-0.015em",
            }}
          >
            <span className="block text-cis-white" aria-hidden="true">Meno serate in segreteria</span>
            <span className="block text-cis-green" aria-hidden="true">Nessuna sorpresa la domenica</span>
          </h1>
          <p className="fade-up mt-8 font-body text-cis-muted text-[1.1rem] max-w-[600px]" data-delay="160">
            <span className="text-cis-white">ClubIS</span> mette in un posto solo tesseramenti, certificati medici, distinte, quote e comunicati FIGC. Ti avvisa prima che qualcosa scada e dà a ogni ruolo del club la sua dashboard, famiglie comprese.
          </p>
          <div className="fade-up mt-10 flex flex-wrap gap-3" data-delay="240">
            <a href={TRIAL_HREF} target="_blank" rel="noopener noreferrer" className="btn-primary">Prova ClubIS gratis per 7 giorni <ArrowRight size={15} /></a>
            <DemoRequestDialog source="hero">
              <button type="button" className="btn-outline">Richiedi una demo</button>
            </DemoRequestDialog>
          </div>
          <p className="fade-up mt-4 font-body text-[13px] text-cis-muted" data-delay="280">
            Nessuna carta di credito · da €30 al mese · ti rispondiamo di persona su WhatsApp
          </p>

          {/* Cosa fa, in numeri verificabili */}
          <div className="mt-12 fade-up grid grid-cols-3 gap-6 border-t border-cis-line pt-8" data-delay="320">
            {[
              { v: "30 · 7 · 0", l: "Giorni prima della scadenza di un certificato in cui arriva l'avviso" },
              { v: "C.U.", l: "Incolli il comunicato FIGC, squalifiche e diffide vanno sulla rosa" },
              { v: "11", l: "Ruoli, ognuno con la sua dashboard" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display font-semibold text-cis-white text-[1.6rem] sm:text-[2.4rem] leading-none tabular-nums whitespace-nowrap">{s.v}</div>
                <div className="font-body text-cis-muted text-[13px] mt-2">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
          </div>

          {/* Product view: real ClubIS president dashboard */}
          <figure className="fade-up" data-delay="200">
            <div className="rounded-2xl border border-white/10 bg-cis-card p-2">
              <img
                src={clubPresidenza}
                alt="Dashboard del presidente in ClubIS: scadenze, pagamenti, risultati e stato degli impianti"
                className="w-full h-auto rounded-xl block"
                width={1279}
                height={626}
                fetchPriority="high"
              />
            </div>
            <figcaption className="mt-3 font-body text-sm text-cis-muted">La dashboard del presidente, con i dati del club demo</figcaption>
          </figure>
        </div>
      </section>

      <PainSection />
      <StartSteps />

      {/* ═══════════════ CLUBIS ═══════════════ */}
      <section id="clubis" className="relative py-28 md:py-36 border-t border-cis-line" style={{ background: "#0c0c0c" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="fade-up flex items-center gap-4 mb-6">
            <img src={logoClubis} alt="ClubIS" style={{ height: 46, width: "auto" }} className="select-none" draggable={false} />
            <span className="badge-green">Per società strutturate</span>
          </div>
          <SectionTitle
            tag="Gestionale per società strutturate"
            title={<><span>Gestisci tutto il club</span></>}
            sub="La piattaforma operativa completa per società di calcio strutturate di Eccellenza, Promozione, Serie D e settore giovanile multi-squadra."
          />

          {/* ClubIS screenshot gallery — schermate reali */}
          <div className="mt-20 fade-up">
            <ScreenshotGallery shots={CLUBSHOTS} accent="green" />
          </div>

          {/* Roles — click to expand */}
          <div className="mt-28">
            <div className="fade-up"><Tag>Dashboard per ruolo</Tag></div>
            <h3 className="fade-up font-display font-semibold text-cis-white mt-5 text-3xl md:text-4xl" data-delay="80" style={{ letterSpacing: "-0.005em" }}>
              11 ruoli, una dashboard per ciascuno
            </h3>
            <p className="fade-up font-body text-cis-muted mt-4 max-w-2xl" data-delay="160">
              Ogni ruolo ha la sua dashboard con permessi e funzioni dedicate. Apri ogni card per vedere cosa può fare.
            </p>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
              {ROLES.map((r, i) => (
                <RoleCard role={r} key={r.name} delay={(i % 3) * 60} compact />
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-20 fade-up flex flex-wrap items-center gap-3">
            <a href="#prezzi" className="btn-primary">Scopri ClubIS <ArrowRight size={15} /></a>
            <DemoRequestDialog source="mid-clubis-section">
              <button type="button" className="btn-outline">Richiedi una demo <ArrowRight size={15} /></button>
            </DemoRequestDialog>
            <a href="/clubis" className="nav-link">Pagina dedicata a ClubIS →</a>
          </div>
        </div>
      </section>

      {/* ═══════════════ CLUBIS PER SCUOLE CALCIO ═══════════════ */}
      <section id="scuole-calcio" className="relative py-28 md:py-36 border-t border-cis-line">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="fade-up flex items-center gap-4 mb-6">
            <img src={logoClubis} alt="ClubIS" style={{ height: 46, width: "auto" }} className="select-none" draggable={false} />
            <span className="badge-green">ClubIS per scuole calcio</span>
          </div>
          <SectionTitle
            tag="Gestionale per scuole calcio giovanili"
            title={<span>Tu pensi alla crescita dei tuoi ragazzi. A tutto il resto, ci pensa ClubIS</span>}
            sub="La stessa piattaforma ClubIS, pensata per chi gestisce una scuola calcio giovanile: iscrizioni online, quote sempre visibili, quietanze pronte per il 730 e un'app dedicata alle famiglie. Da €30/mese o €300 a stagione."
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SCUOLA_CALCIO_FEATURES.map((f, i) => (
              <div key={f.title} className="card-cis fade-up p-6" data-delay={String((i % 3) * 60)}>
                <f.icon size={22} className="text-cis-green" strokeWidth={1.6} />
                <div className="font-display font-semibold text-cis-white text-[15px] mt-4" style={{ letterSpacing: "0.01em" }}>
                  {f.title}
                </div>
                <p className="font-body text-[13.5px] text-cis-muted mt-2 leading-relaxed">{f.desc}</p>
                <ul className="mt-4 space-y-1.5">
                  {f.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <Check size={12} className="text-cis-green mt-1 flex-shrink-0" strokeWidth={2.6} />
                      <span className="font-body text-[12.5px] text-cis-white/80 leading-snug">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Per le famiglie */}
          <div className="mt-24">
            <div className="fade-up"><Tag>Per le famiglie</Tag></div>
            <h3 className="fade-up font-display font-semibold text-cis-white mt-5 text-3xl md:text-4xl" data-delay="80" style={{ letterSpacing: "-0.005em" }}>
              Un'app che dice esattamente quello che serve a un genitore
            </h3>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SCUOLA_CALCIO_FAMILY_POINTS.map((f, i) => (
                <div key={f.title} className="card-cis fade-up p-6 flex items-start gap-4" data-delay={String((i % 2) * 80)}>
                  <f.icon size={22} className="text-cis-green mt-1 flex-shrink-0" strokeWidth={1.6} />
                  <div>
                    <div className="font-display font-semibold text-cis-white text-[15px]" style={{ letterSpacing: "0.01em" }}>
                      {f.title}
                    </div>
                    <p className="font-body text-[13.5px] text-cis-muted mt-2 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 fade-up flex flex-wrap items-center gap-3">
            <a href="/clubis-scuole-calcio" className="btn-primary">Scopri ClubIS Scuole Calcio <ArrowRight size={15} /></a>
            <DemoRequestDialog source="mid-scuole-calcio-section">
              <button type="button" className="btn-outline">Richiedi una demo <ArrowRight size={15} /></button>
            </DemoRequestDialog>
            <a href="/clubis-scuole-calcio" className="nav-link">Pagina dedicata a ClubIS per Scuole Calcio →</a>
          </div>
        </div>
      </section>

      {/* ═══════════════ DM SCOUT ═══════════════ */}
      <section id="dmscout" className="relative py-28 md:py-36 border-t border-cis-line">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="fade-up flex items-center gap-4 mb-6">
            <img src={logoDmscout} alt="DM Scout" style={{ height: 56, width: "auto" }} className="select-none" draggable={false} />
            <span className="badge-gold">Per agenzie & scout</span>
          </div>
          <SectionTitle
            tag="Piattaforma di scouting"
            title="DM Scout"
            sub="Il software di scouting che gli scout professionisti usano davvero. AI, radar, confronto fino a 6 giocatori, mappa interattiva."
          />

          {/* DM Scout features grid */}
          <div className="mt-20">
            <div className="fade-up"><Tag>Cosa puoi fare</Tag></div>
            <h3 className="fade-up font-display font-semibold text-cis-white mt-5 text-3xl md:text-4xl" data-delay="80" style={{ letterSpacing: "-0.005em" }}>
              Database, report e confronti per chi fa scouting
            </h3>
            <p className="fade-up font-body text-cis-muted mt-4 max-w-2xl" data-delay="160">
              Ogni funzione è pensata per il flusso reale di scout, agenti e direttori sportivi. Niente rumore, solo decisioni.
            </p>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {DM_FEATURES.map((f, i) => (
                <div
                  key={f.title}
                  className="card-cis gold fade-up p-6"
                  data-delay={String((i % 3) * 60)}
                >
                  <f.icon size={22} className="text-cis-gold" strokeWidth={1.6} />
                  <div className="font-display font-semibold text-cis-white text-[15px] mt-4" style={{ letterSpacing: "0.01em" }}>
                    {f.title}
                  </div>
                  <p className="font-body text-[13.5px] text-cis-muted mt-2 leading-relaxed">
                    {f.desc}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {f.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <Check size={12} className="text-cis-gold mt-1 flex-shrink-0" strokeWidth={2.6} />
                        <span className="font-body text-[12.5px] text-cis-white/80 leading-snug">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Screenshot gallery */}
          <div className="mt-24 fade-up">
            <div className="fade-up mb-8"><Tag>Schermate reali</Tag></div>
            <ScreenshotGallery shots={DMSHOTS} />
          </div>

          <div className="mt-16 fade-up flex flex-wrap items-center gap-3">
            <a href="#prezzi" className="btn-gold">Scopri DM Scout <ArrowRight size={15} /></a>
            <DemoRequestDialog source="mid-dmscout-section">
              <button type="button" className="btn-outline">Richiedi una demo <ArrowRight size={15} /></button>
            </DemoRequestDialog>
            <a href="/dmscout" className="nav-link">Pagina dedicata a DM Scout →</a>
          </div>
        </div>
      </section>

      {/* ═══════════════ PREZZI ═══════════════ */}
      <Pricing />

      <Faq />

      {/* ═══════════════ CTA FINALE ═══════════════ */}
      <section id="contatti" className="relative py-32 md:py-40 border-t border-cis-line overflow-hidden">
        <div className="relative max-w-5xl mx-auto px-6 md:px-10 text-center">
          <div className="fade-up"><Tag>Prova gratuita</Tag></div>
          <h2
            className="fade-up font-display font-semibold text-cis-white mt-6"
            data-delay="80"
            style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)", lineHeight: 0.92, letterSpacing: "-0.01em" }}
          >
            <span className="block">Provalo sulla tua società</span>
            <span className="block text-cis-green">per 7 giorni</span>
          </h2>
          <p className="fade-up font-body text-cis-muted mt-7 max-w-xl mx-auto text-[1.05rem]" data-delay="160">
            Nessuna carta di credito richiesta. Se preferisci parlarne prima, scrivici su WhatsApp: ti rispondiamo di persona.
          </p>
          <div className="fade-up mt-10 flex flex-wrap items-center justify-center gap-3" data-delay="240">
            <a href="https://clubis.it/registrati?piano=pro" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Prova ClubIS gratis <ArrowRight size={15} />
            </a>
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <MessageCircle size={15} /> Scrivici su WhatsApp
            </a>
          </div>
          <a href="https://dmscout.it" target="_blank" rel="noopener noreferrer" className="fade-up mt-6 inline-block nav-link">
            Fai scouting? Prova DM Scout per 7 giorni →
          </a>
          <div className="fade-up mt-10 flex flex-col sm:flex-row items-center justify-center gap-x-8 gap-y-2 font-body text-sm" data-delay="320">
            <a href="mailto:info@dmfootballservices.it" className="text-cis-white hover:text-cis-green underline underline-offset-4">
              info@dmfootballservices.it
            </a>
            <span className="hidden sm:inline text-cis-muted">·</span>
            <a href="tel:+393510800258" className="text-cis-white hover:text-cis-green underline underline-offset-4">
              +39 351 080 0258
            </a>
          </div>

          <div className="fade-up mt-16 max-w-lg mx-auto card-cis p-7 md:p-9 text-left" data-delay="380">
            <p className="font-display font-semibold text-[11px] tracking-[0.14em] text-cis-muted text-center mb-6">
              Oppure lascia i tuoi contatti, ti richiamiamo noi
            </p>
            <DemoRequestForm source="contatti-inline" />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative pt-14 pb-10 border-t border-cis-line" style={{ background: "#111111" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <Logo />
            <div className="flex flex-wrap items-center gap-7">
              <a href="#clubis" className="nav-link">ClubIS</a>
              <a href="/clubis-scuole-calcio" className="nav-link">Scuole calcio</a>
              <a href="#dmscout" className="nav-link">DM Scout</a>
              <a href="/risorse" className="nav-link">Risorse</a>
              <a href="#prezzi" className="nav-link">Prezzi</a>
              <a href="#contatti" className="nav-link">Contatti</a>
            </div>
          </div>
          <div className="my-9 h-px bg-cis-line" />
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-cis-muted">
            <div className="flex flex-wrap gap-5 font-display font-semibold text-[11px]" style={{ letterSpacing: "0.01em" }}>
              <a href="/privacy" className="hover:text-cis-white">Privacy Policy</a>
              <a href="/termini" className="hover:text-cis-white">Termini di Servizio</a>
              <a href="/cookie" className="hover:text-cis-white">Cookie Policy</a>
            </div>
            <div className="font-body text-xs">
              © 2026 DM Football Services — Tutti i diritti riservati.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

/* ───────────── Video autoplay (con gestione policy audio browser) ─────────────
   I browser bloccano l'autoplay con audio finché l'utente non ha interagito con
   la pagina. Ad ogni mount proviamo a partire con l'audio attivo; se il browser
   lo blocca, ripieghiamo su muto + pulsante "Attiva audio". Una sola istanza per
   volta può avere l'audio: aprendone una nuova, le altre vengono messe in pausa. */
let currentlyPlaying: HTMLVideoElement | null = null;
function claimPlayback(v: HTMLVideoElement) {
  if (currentlyPlaying && currentlyPlaying !== v) currentlyPlaying.pause();
  currentlyPlaying = v;
}

export function SmartVideo({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [needsTap, setNeedsTap] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let cancelled = false;

    const attempt = async () => {
      v.muted = false;
      try {
        await v.play();
        if (!cancelled) claimPlayback(v);
      } catch {
        if (cancelled) return;
        v.muted = true;
        setNeedsTap(true);
        try {
          await v.play();
          claimPlayback(v);
        } catch {
          /* nothing more we can do without a user gesture */
        }
      }
    };
    attempt();

    return () => {
      cancelled = true;
      v.pause();
      if (currentlyPlaying === v) currentlyPlaying = null;
    };
  }, [src]);

  const unlock = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    v.play().catch(() => {});
    claimPlayback(v);
    setNeedsTap(false);
  };

  return (
    <div className="relative rounded-xl overflow-hidden border border-cis-line bg-black">
      <video
        ref={ref}
        src={src}
        playsInline
        loop
        preload="metadata"
        className={className ?? "w-full h-auto block"}
      />
      {needsTap && (
        <button
          type="button"
          onClick={unlock}
          className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cis-black/85 border border-cis-line text-cis-white text-[11px] font-display font-semibold backdrop-blur-sm hover:border-cis-green hover:text-cis-green transition-colors"
          style={{ letterSpacing: "0.01em" }}
        >
          <Volume2 size={13} /> Attiva audio
        </button>
      )}
    </div>
  );
}

/* ───────────── Video mostrato quando entra nello scroll ───────────── */
export function ScrollVideo({ src, className }: { src: string; className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef}>
      {visible && <SmartVideo src={src} className={className} />}
    </div>
  );
}

/* ───────────── Role Card (expandable) ───────────── */
export function RoleCard({ role, delay, compact }: { role: Role; delay: number; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="card-cis fade-up overflow-hidden"
      data-delay={String(delay)}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left p-5 flex items-start gap-4 group"
        aria-expanded={open}
      >
        <role.icon size={24} className="text-cis-green mt-0.5 flex-shrink-0" strokeWidth={1.6} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="font-display font-semibold text-cis-white text-[15px]" style={{ letterSpacing: "0.01em" }}>
              {role.name}
            </div>
            <ChevronDown
              size={18}
              className={`text-cis-muted group-hover:text-cis-green transition-transform duration-200 ${open ? "rotate-180 text-cis-green" : ""}`}
            />
          </div>
          <div className="font-body text-[13px] text-cis-muted mt-1.5 leading-snug">
            {role.desc}
          </div>
        </div>
      </button>
      <div
        style={{
          maxHeight: open ? 2000 : 0,
          transition: "max-height 0.4s ease",
        }}
        className="overflow-hidden"
      >
        <div className="px-5 pb-5 pt-1 border-t border-cis-line/70">
          {open && (
            <div className="mt-4 mb-5">
              <SmartVideo src={role.video} />
              <div className="font-body text-[11px] text-cis-muted mt-2 tracking-normal">
                Dashboard {role.name} in azione
              </div>
            </div>
          )}
          {compact ? (
            <a
              href="/clubis"
              className="font-display font-semibold text-cis-green text-[11px] inline-flex items-center gap-2 hover:underline"
              style={{ letterSpacing: "0.01em" }}
            >
              Vedi tutte le funzioni di {role.name} <ArrowRight size={12} />
            </a>
          ) : (
            <>
              <div className="font-display font-semibold text-cis-green text-[10px] mt-3 mb-2.5" style={{ letterSpacing: "0.01em" }}>
                Funzioni incluse
              </div>
              <ul className="space-y-2">
                {role.functions.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check size={13} className="text-cis-green mt-1 flex-shrink-0" strokeWidth={2.4} />
                    <span className="font-body text-[13.5px] text-cis-white/85 leading-snug">{f}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ───────────── Screenshot Gallery ───────────── */
export function ScreenshotGallery({
  shots,
  accent = "gold",
}: {
  shots: { src: string; label: string; desc: string }[];
  accent?: "green" | "gold";
}) {
  const [idx, setIdx] = useState(0);
  const cur = shots[idx];
  const activeBg = accent === "green" ? "bg-cis-green" : "bg-cis-gold";
  return (
    <div className="card-cis overflow-hidden">
      {/* Tabs */}
      <div className="flex flex-wrap gap-1 p-2 border-b border-cis-line bg-[#101010]">
        {shots.map((s, i) => (
          <button
            key={s.label}
            onClick={() => setIdx(i)}
            className={`font-body font-medium text-[13px] px-3 py-2 rounded-full transition-colors ${
              i === idx
                ? `${activeBg} text-cis-black`
                : "text-cis-muted hover:text-cis-white"
            }`}
            style={{ letterSpacing: "0.01em" }}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="p-3 sm:p-5 bg-[#0a0a0a]">
        <div className="rounded-xl overflow-hidden border border-cis-line">
          <img
            src={cur.src}
            alt={`${cur.label} — ${cur.desc}`}
            className="w-full h-auto block"
            loading="lazy"
          />
        </div>
        <p className="font-body text-cis-muted text-sm mt-4 px-1">{cur.desc}</p>
      </div>
    </div>
  );
}

/* ───────────── Pricing ───────────── */
function Pricing() {
  const [annual, setAnnual] = useState(false);
  const discount = 0.85; // 15% off
  const fmt = (m: number) => {
    const monthly = annual ? Math.round(m * discount) : m;
    return monthly;
  };

  return (
    <section id="prezzi" className="relative py-28 md:py-36 border-t border-cis-line" style={{ background: "#0c0c0c" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionTitle
          tag="Prezzi"
          title="Piani semplici, senza sorprese"
          sub="Nessun costo di attivazione. Cancellazione in qualsiasi momento. 7 giorni di prova gratuita su entrambi i prodotti."
          align="center"
        />

        {/* Video panoramica prodotto */}
        <div className="fade-up mt-14 max-w-3xl mx-auto" data-delay="120">
          <ScrollVideo src="/videos/pricing.mp4" />
          <div className="font-body text-[11px] text-cis-muted mt-2.5 text-center tracking-normal">
            ClubIS e DM Scout — il prodotto in 60 secondi
          </div>
        </div>

        {/* Billing toggle */}
        <div className="mt-12 flex justify-center fade-up">
          <div className="inline-flex items-center gap-2 p-1 rounded-full border border-cis-line bg-cis-card">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full font-body font-medium text-[13px] transition-colors ${
                !annual ? "bg-cis-green text-cis-black" : "text-cis-muted hover:text-cis-white"
              }`}
              style={{ letterSpacing: "0.01em" }}
            >
              Mensile
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-full font-body font-medium text-[13px] transition-colors flex items-center gap-2 ${
                annual ? "bg-cis-green text-cis-black" : "text-cis-muted hover:text-cis-white"
              }`}
              style={{ letterSpacing: "0.01em" }}
            >
              Annuale
              <span
                className="px-1.5 py-0.5 rounded text-[9px]"
                style={{
                  background: annual ? "rgba(10,10,10,0.18)" : "rgba(200,240,0,0.18)",
                  color: annual ? "#0a0a0a" : "#c8f000",
                }}
              >
                -15%
              </span>
            </button>
          </div>
        </div>

        {/* ClubIS plans */}
        <div className="mt-16">
          <div className="fade-up flex items-center gap-3 mb-8">
            <img src={logoClubis} alt="ClubIS" style={{ height: 36, width: "auto" }} draggable={false} />
            <span className="font-display font-semibold text-cis-muted text-xs" style={{ letterSpacing: "0.01em" }}>— Piani per i Club</span>
          </div>

          <p className="fade-up font-body text-cis-muted text-sm mb-6 max-w-2xl">
            Un unico piano, tutto sbloccato: cambia solo in base a quante società gestisci nello stesso account.
          </p>
          <div className="grid lg:grid-cols-3 gap-5">
            <PlanCard
              name="ClubIS"
              tagline="Per una società"
              price={fmt(50)}
              annual={annual}
              variant="featured"
              ribbon="Consigliato"
              cta="Inizia la prova gratuita"
              href="https://clubis.it/registrati?piano=starter"
              features={[
                "Tutte le funzionalità sbloccate, nessun limite artificiale",
                "Gestione rosa e tesseramenti",
                "Certificati medici con avvisi automatici",
                "Quote iscrizione e piani rateali",
                "Calendario e distinte gara",
                "Prima nota e rendiconto",
                "11 dashboard role-based (presidente, team manager, DS, segretario, osservatore, giocatore, allenatore, famiglie, medico, ufficio stampa, custode)",
                "Settore giovanile multi-squadra",
                "Analisi automatica C.U. FIGC/LND",
                "Rimborsi SEPA batch",
                "Registro IVA sincronizzato",
                "Supporto email 24h",
              ]}
            />
            <PlanCard
              name="Multi-club"
              tagline="Per chi gestisce più società"
              price={fmt(100)}
              annual={annual}
              variant="default"
              cta="Inizia la prova gratuita"
              href="https://clubis.it/registrati?piano=pro"
              features={[
                "Tutto ClubIS, più:",
                "Gestione centralizzata di più società nello stesso account",
                "Passaggio rapido tra i club gestiti",
                "Supporto prioritario",
              ]}
            />
            <PlanCard
              name="5+ Club"
              tagline="Per chi gestisce più di 5 società"
              price={fmt(179)}
              annual={annual}
              variant="default"
              cta="Inizia la prova gratuita"
              href="https://clubis.it/registrati?piano=elite"
              features={[
                "Tutto Multi-club, più:",
                "Utenti illimitati",
                "Onboarding dedicato 2 sessioni",
                "Supporto prioritario 4h (WhatsApp diretto)",
                "Report mensile esecutivo automatizzato",
                "Early access nuove funzioni",
              ]}
            />
          </div>
        </div>

        {/* ClubIS Scuole Calcio plan */}
        <div className="mt-20">
          <div className="fade-up flex items-center gap-3 mb-5">
            <img src={logoClubis} alt="ClubIS" style={{ height: 36, width: "auto" }} draggable={false} />
            <span className="badge-green">ClubIS per scuole calcio</span>
          </div>
          <h3 className="fade-up font-display font-semibold text-cis-white mb-8 text-2xl md:text-3xl" style={{ letterSpacing: "-0.005em" }}>
            Il piano per chi gestisce una scuola calcio giovanile
          </h3>

          <div className="grid sm:grid-cols-2 gap-5 max-w-3xl">
            <div className="card-cis fade-up p-7 md:p-8 rounded-xl">
              <div className="font-display font-semibold text-cis-white text-2xl" style={{ letterSpacing: "0.01em" }}>
                Mensile
              </div>
              <div className="font-display font-semibold text-cis-muted text-[10px] mt-1.5" style={{ letterSpacing: "0.01em" }}>
                Disattivabile quando vuoi
              </div>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-display font-semibold text-cis-green text-5xl leading-none">€30</span>
                <span className="font-body text-cis-muted text-sm">/ mese</span>
              </div>
              <ul className="mt-6 space-y-2.5">
                {SCUOLA_CALCIO_HIGHLIGHTS.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <Check size={15} className="text-cis-green mt-1 flex-shrink-0" strokeWidth={2.4} />
                    <span className="font-body text-[14px] leading-snug text-cis-white/85">{h}</span>
                  </li>
                ))}
              </ul>
              <a
                href="https://clubis.it/registrati?piano=scuola_calcio&ciclo=mensile"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-7 w-full justify-center rounded-lg"
              >
                Inizia Prova Gratuita <ArrowRight size={15} />
              </a>
              <div className="text-center font-body text-cis-muted text-[12px] mt-3">
                7 giorni gratis · nessuna carta richiesta
              </div>
            </div>
            <div className="card-cis fade-up p-7 md:p-8 rounded-xl relative" data-delay="80" style={{ borderColor: "#c8f000" }}>
              <span
                className="absolute -top-3 left-7 font-display font-semibold text-[10px] px-2.5 py-1 rounded"
                style={{ background: "#c8f000", color: "#0a0a0a", letterSpacing: "0.01em" }}
              >
                -10%
              </span>
              <div className="font-display font-semibold text-cis-white text-2xl" style={{ letterSpacing: "0.01em" }}>
                Stagionale
              </div>
              <div className="font-display font-semibold text-cis-muted text-[10px] mt-1.5" style={{ letterSpacing: "0.01em" }}>
                Agosto → Giugno, 11 mesi
              </div>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-display font-semibold text-cis-green text-5xl leading-none">€300</span>
                <span className="font-body text-cis-muted text-sm">/ stagione</span>
              </div>
              <div className="font-body text-[12px] text-cis-muted mt-1.5">
                invece di €330 pagando mese per mese
              </div>
              <ul className="mt-4 space-y-2.5">
                {SCUOLA_CALCIO_HIGHLIGHTS.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <Check size={15} className="text-cis-green mt-1 flex-shrink-0" strokeWidth={2.4} />
                    <span className="font-body text-[14px] leading-snug text-cis-white/85">{h}</span>
                  </li>
                ))}
              </ul>
              <a
                href="https://clubis.it/registrati?piano=scuola_calcio&ciclo=stagionale"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-7 w-full justify-center rounded-lg"
              >
                Inizia Prova Gratuita <ArrowRight size={15} />
              </a>
              <div className="text-center font-body text-cis-muted text-[12px] mt-3">
                7 giorni gratis · nessuna carta richiesta
              </div>
            </div>
          </div>
          <p className="fade-up font-body text-cis-muted text-xs mt-4">
            <a href="/clubis-scuole-calcio" className="nav-link">Pagina dedicata a ClubIS per Scuole Calcio →</a>
          </p>
        </div>

        {/* DM Scout plan */}
        <div className="mt-20">
          <div className="fade-up flex items-center gap-3 mb-8">
            <img src={logoDmscout} alt="DM Scout" style={{ height: 44, width: "auto" }} draggable={false} />
            <span className="font-display font-semibold text-cis-muted text-xs" style={{ letterSpacing: "0.01em" }}>— Piano per agenzie & scout</span>
          </div>

          <div className="max-w-xl">
            <PlanCard
              name="DM Scout"
              tagline="Tutto incluso, un unico piano."
              price={fmt(49)}
              annual={annual}
              variant="gold"
              ribbon="Tutto incluso"
              cta="Inizia la prova gratuita"
              href="https://dmscout.it"
              features={[
                "Report giocatori illimitati",
                "Caricamento AI da PDF / DOCX / TXT",
                "Generatore report da testo libero",
                "Scheda completa con radar 6 assi e fit tattico",
                "Confronto fino a 6 giocatori simultanei",
                "Mappa geografica Italia e Mondo",
                "Marketplace cross-scout con sistema accessi",
                "Squad Builder e Match Planner",
                "100+ campi statistici (InStat, Wyscout, FBref)",
                "Export PDF, CSV, JSON",
                "Sincronizzazione real-time multi-device",
              ]}
            />
          </div>
        </div>

        <p className="fade-up text-center font-body text-cis-muted text-sm mt-14">
          Tutti i prezzi sono IVA esclusa. Nessun costo di attivazione. 7 giorni di prova gratuita. Cancellazione in qualsiasi momento.
          {annual && <span className="text-cis-green"> · Stai risparmiando il 15% con il pagamento annuale.</span>}
        </p>
      </div>
    </section>
  );
}

/* ───────────── Plan Card ───────────── */
function PlanCard({
  name, tagline, price, annual, features, cta, variant, ribbon, href = "#contatti",
}: {
  name: string;
  tagline: string;
  price: number;
  annual: boolean;
  features: string[];
  cta: string;
  variant: "default" | "featured" | "gold";
  ribbon?: string;
  href?: string;
}) {
  const isFeatured = variant === "featured";
  const isGold = variant === "gold";
  const accent = isGold ? "text-cis-gold" : "text-cis-green";
  const ringStyle: React.CSSProperties = isFeatured
    ? { borderColor: "#c8f000" }
    : isGold
    ? { borderColor: "#FFB300" }
    : {};

  return (
    <div className={`card-cis ${isGold ? "gold" : ""} p-7 md:p-8 fade-up relative rounded-xl`} style={ringStyle}>
      {ribbon && (
        <span
          className="absolute -top-3 left-7 font-display font-semibold text-[10px] px-2.5 py-1 rounded"
          style={{
            background: isGold ? "#FFB300" : "#c8f000",
            color: "#0a0a0a",
            letterSpacing: "0.01em",
          }}
        >
          {ribbon}
        </span>
      )}
      <div className="font-display font-semibold text-cis-white text-2xl" style={{ letterSpacing: "0.01em" }}>
        {name}
      </div>
      <div className="font-display font-semibold text-cis-muted text-[10px] mt-1.5" style={{ letterSpacing: "0.01em" }}>
        {tagline}
      </div>
      <div className="mt-5 flex items-baseline gap-2">
        <span className={`font-display font-semibold ${accent} text-5xl leading-none`}>€{price}</span>
        <span className="font-body text-cis-muted text-sm">/ mese</span>
      </div>
      <div className="font-body text-[12px] text-cis-muted mt-1.5">
        {annual ? "fatturato annualmente — 15% di sconto applicato" : "fatturato mensilmente"}
      </div>

      <ul className="mt-6 space-y-2.5">
        {features.map((f, i) => {
          const isPrefix = i === 0 && f.startsWith("Tutto");
          return (
            <li key={f} className="flex items-start gap-3">
              {isPrefix ? (
                <span className={`${accent} mt-0.5 flex-shrink-0 font-display font-semibold text-sm`}>+</span>
              ) : (
                <Check size={15} className={`${accent} mt-1 flex-shrink-0`} strokeWidth={2.4} />
              )}
              <span className={`font-body text-[14px] leading-snug ${isPrefix ? "text-cis-white font-semibold" : "text-cis-white/85"}`}>
                {f}
              </span>
            </li>
          );
        })}
      </ul>
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={`${isGold ? "btn-gold" : "btn-primary"} mt-7 w-full justify-center rounded-lg`}
      >
        {cta} <ArrowRight size={15} />
      </a>
      <div className="text-center font-body text-cis-muted text-[12px] mt-3">
        7 giorni gratis · nessuna carta richiesta
      </div>
    </div>
  );
}

/* ───────────── Problemi che ClubIS risolve ───────────── */
const PAINS = [
  {
    t: "Lo squalificato finito in distinta",
    p: "Il comunicato esce il giovedì, nessuno lo legge fino in fondo e la domenica in distinta c'è un giocatore che doveva stare fuori. Basta che entri per un minuto e la gara si perde 0-3 a tavolino.",
    fix: "Incolli il C.U. e squalifiche e diffide finiscono sulla rosa. La pagina Disponibilità ti dice chi può giocare.",
  },
  {
    t: "Il certificato scaduto da due settimane",
    p: "Nessuno se n'è accorto e il ragazzo ha giocato. Se succede qualcosa risponde la società, e il presidente rischia l'inibizione.",
    fix: "Avvisi a 30, 7 e 0 giorni dalla scadenza. Chi ha il certificato scaduto compare tra gli indisponibili.",
  },
  {
    t: "Le quote in contanti e il quaderno",
    p: "Chi ha pagato? Chi deve ancora? Il segretario rincorre i genitori su WhatsApp e a fine stagione i conti non tornano.",
    fix: "Lo stato di ogni quota è sempre visibile, con rate, solleciti dall'app e pagamento dal telefono.",
  },
  {
    t: "Le ricevute per il 730 scritte a mano",
    p: "A marzo i genitori chiedono la ricevuta per la detrazione, tutti insieme. Qualcuno passa le serate a compilarle una per una.",
    fix: "Ogni pagamento genera la sua quietanza, già pronta da scaricare.",
  },
  {
    t: "Tutto sparso tra gruppi e fogli Excel",
    p: "Convocazioni su un gruppo, calendario su un altro, la rosa in un file che ha solo il direttore. Quando lui non risponde, si ferma tutto.",
    fix: "Ognuno entra con il suo ruolo e vede la sua dashboard. Le famiglie hanno la loro app.",
  },
];

function PainSection() {
  return (
    <section id="problemi" className="relative py-28 md:py-36 border-t border-cis-line">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionTitle
          tag="Il problema"
          title="Quello che oggi costa punti, multe e serate"
          sub="Nelle società dilettantistiche i guai arrivano quasi sempre dalla carta: un comunicato non letto, una scadenza dimenticata, un pagamento segnato a matita."
        />
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PAINS.map((x, i) => (
            <div key={x.t} className="card-cis fade-up p-6 flex flex-col" data-delay={String((i % 3) * 60)}>
              <div className="font-display font-semibold text-cis-white text-[19px] leading-tight">{x.t}</div>
              <p className="font-body text-[14px] text-cis-muted mt-3 leading-relaxed flex-1">{x.p}</p>
              <div className="mt-5 pt-4 border-t border-cis-line">
                <div className="font-body font-medium text-[12px] text-cis-green">Con ClubIS</div>
                <p className="font-body text-[14px] text-cis-white/85 mt-1.5 leading-snug">{x.fix}</p>
              </div>
            </div>
          ))}
          <div className="fade-up p-6 flex flex-col justify-center rounded-xl border border-cis-green/40" data-delay="120">
            <div className="font-display font-semibold text-cis-white text-[19px] leading-tight">Ti sei riconosciuto in almeno una?</div>
            <p className="font-body text-[14px] text-cis-muted mt-3 leading-relaxed">
              Provalo sulla tua società per 7 giorni, senza carta di credito.
            </p>
            <a href={TRIAL_HREF} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 self-start">
              Prova ClubIS gratis <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Come si parte ───────────── */
const STEPS = [
  { t: "Ti registri su clubis.it", p: "Sette giorni di prova, nessuna carta. Una checklist ti guida nella configurazione della società." },
  { t: "Importi la rosa", p: "Carichi i giocatori da un file CSV, anche esportato dal foglio Excel che usi oggi." },
  { t: "Inviti staff e famiglie", p: "Mandi un link a ciascuno: entra con il suo ruolo e vede solo quello che gli serve." },
];

function StartSteps() {
  return (
    <section id="come-si-parte" className="relative py-24 md:py-28 border-t border-cis-line" style={{ background: "#0c0c0c" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionTitle tag="Come si parte" title="Operativi in un pomeriggio" />
        <ol className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {STEPS.map((x, i) => (
            <li key={x.t} className="card-cis fade-up p-6" data-delay={String(i * 60)}>
              <div className="font-display font-semibold text-cis-green text-[2.4rem] leading-none tabular-nums">{i + 1}</div>
              <div className="font-display font-semibold text-cis-white text-[19px] mt-4">{x.t}</div>
              <p className="font-body text-[14px] text-cis-muted mt-2 leading-relaxed">{x.p}</p>
            </li>
          ))}
        </ol>
        <p className="fade-up font-body text-[14px] text-cis-muted mt-8">
          Se ti blocchi,{" "}
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="text-cis-white underline underline-offset-4 hover:text-cis-green">scrivici su WhatsApp</a>{" "}
          e ti aiutiamo noi.
        </p>
      </div>
    </section>
  );
}

/* ───────────── Domande frequenti ───────────── */
const FAQS = [
  { q: "I miei dirigenti non sono pratici di computer", a: "Ognuno vede solo la sua dashboard, con le funzioni del suo ruolo, e la usa anche dal telefono. L'allenatore segna le presenze, il custode apre un ticket: niente di più." },
  { q: "Abbiamo già tutto su Excel", a: "Non riparti da zero: la rosa si importa da CSV, che qualsiasi foglio Excel sa esportare." },
  { q: "Quanto costa?", a: "ClubIS costa €50 al mese per una società, IVA esclusa, con il 15% di sconto pagando l'anno. Per le scuole calcio €30 al mese o €300 a stagione. Non ci sono costi di attivazione." },
  { q: "Cosa succede finiti i 7 giorni di prova?", a: "Non ti abbiamo chiesto la carta, quindi non parte nessun addebito. Se vuoi continuare scegli un piano, altrimenti non devi fare nulla." },
  { q: "Chi vede i dati dei ragazzi?", a: "Ogni ruolo vede solo la sua parte. Un genitore vede il profilo del proprio figlio e le comunicazioni della sua categoria." },
  { q: "È collegato al portale FIGC?", a: "No, non è un'integrazione ufficiale. ClubIS legge il PDF del calendario e il testo dei comunicati che la società scarica già, e ne ricava partite, squalifiche e diffide." },
];

function Faq() {
  return (
    <section id="faq" className="relative py-28 md:py-36 border-t border-cis-line">
      <div className="max-w-3xl mx-auto px-6 md:px-10">
        <SectionTitle tag="Domande frequenti" title="Prima di provarlo" />
        <div className="mt-12 border-t border-cis-line">
          {FAQS.map((f) => (
            <details key={f.q} className="group border-b border-cis-line py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display font-semibold text-cis-white text-[18px]">
                {f.q}
                <ChevronDown size={18} className="text-cis-muted flex-shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="font-body text-[15px] text-cis-muted mt-3 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Index;
