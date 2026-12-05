import { ArrowRight } from "lucide-react";
import { useFadeUp } from "@/hooks/useFadeUp";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { useJsonLd } from "@/hooks/useJsonLd";
import Nav from "@/components/Nav";
import {
  PitchPage, ProductHero, Heading, FeatureGrid, Gallery, Kickoff, SiteFooter, Board, Ticks, TRIAL_SCOUT,
} from "@/components/pitch/Pitch";
import { DMSHOTS, DM_FEATURES } from "@/data/site";
import logoDmscout from "@/assets/logo-dmscout.webp";
import shotScheda from "@/assets/dmscout-scheda.webp";

const TITLE = "DM Scout — Software di scouting calcistico con AI | DM Football Services";
const DESCRIPTION =
  "DM Scout è la piattaforma di scouting per scout, agenti e direttori sportivi: carichi un report in PDF e ottieni la scheda giocatore completa, con radar a 6 assi, confronto fino a 6 giocatori e fit tattico. €49 al mese, 7 giorni gratis.";
const CANONICAL = "https://dmfootballservices.it/dmscout";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const DmScout = () => {
  useFadeUp();
  useDocumentMeta({ title: TITLE, description: DESCRIPTION, canonical: CANONICAL });
  useJsonLd({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://dmfootballservices.it/" },
      { "@type": "ListItem", position: 2, name: "DM Scout", item: CANONICAL },
    ],
  });

  return (
    <PitchPage>
      <Nav />

      <ProductHero
        logo={logoDmscout} logoAlt="DM Scout" logoH={56}
        title={<>Ogni giocatore visto<span className="block text-cis-gold mt-2">in una scheda sola</span></>}
        sub="DM Scout è per scout, agenti e direttori sportivi. Carichi un report in PDF, DOCX o TXT e l'AI compila la scheda del giocatore in pochi secondi, senza template da seguire. Poi lo confronti, lo metti sulla mappa e gli dai un verdetto."
        shot={shotScheda} shotAlt="Scheda giocatore in DM Scout: anagrafica, posizione e fit tattico per modulo"
      >
        <a href={TRIAL_SCOUT} {...ext} className="btn-gold">Prova DM Scout gratis per 7 giorni <ArrowRight size={16} /></a>
      </ProductHero>

      <section id="funzioni" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading title={<>Dal report <span className="text-cis-gold">al verdetto</span></>} sub="Ogni funzione segue il lavoro vero di chi osserva: guardi, scrivi, confronti, decidi." />
        <FeatureGrid items={DM_FEATURES} gold />
      </section>

      <section id="schermate" className="field py-28 md:py-36 border-t border-cis-line">
        <Heading title={<>Com'è fatto <span className="text-cis-gold">DM Scout</span></>} sub="Schermate prese dal prodotto in uso." />
        <Gallery shots={DMSHOTS} gold />
      </section>

      <section id="prezzi" className="field py-28 md:py-36 border-t border-cis-line">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <Heading title={<>Un piano, <span className="text-cis-gold">tutto incluso</span></>} sub="IVA esclusa, 15% in meno pagando l'anno, 7 giorni gratis." />
            <div className="mt-10 flex items-end gap-3">
              <Board text="€49" gold size="56px" label="€49 al mese" />
              <span className="text-[15px] text-cis-muted pb-1.5">al mese</span>
            </div>
            <a href={TRIAL_SCOUT} {...ext} className="btn-gold mt-10">Inizia la prova gratuita <ArrowRight size={16} /></a>
          </div>
          <div className="border-t-2 pt-8" style={{ borderColor: "var(--c-chalk)" }}>
            <Ticks gold items={[
              "Report giocatori illimitati", "Caricamento AI da PDF, DOCX o TXT", "Generatore di report da testo libero",
              "Scheda completa con radar a 6 assi e fit tattico", "Confronto fino a 6 giocatori", "Mappa Italia e mondo",
              "Marketplace tra scout con sistema di accessi", "Squad Builder e Match Planner",
              "100+ campi statistici (InStat, Wyscout, FBref)", "Export PDF, CSV, JSON", "Sincronizzazione su più dispositivi",
            ]} />
          </div>
        </div>
      </section>

      <Kickoff
        gold source="footer-dmscout" trialHref={TRIAL_SCOUT} cta="Prova DM Scout gratis"
        title={<>Provalo sui tuoi giocatori<span className="block text-cis-gold">per 7 giorni</span></>}
        sub="Nessuna carta di credito. Se vuoi vederlo prima, scrivici su WhatsApp e te lo mostriamo."
      />
      <SiteFooter />
    </PitchPage>
  );
};

export default DmScout;
