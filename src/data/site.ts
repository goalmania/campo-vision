import {
  Crown, ClipboardList, Target, FolderOpen, Search, Trophy,
  ClipboardCheck, Users, Stethoscope, Newspaper, Wrench,
  Database, Radar, GitCompare, FileText, MapPin, Brain, Filter, Download, Tag as TagIcon,
  Euro, CalendarDays, Smartphone, HeartHandshake, Wallet,
} from "lucide-react";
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

