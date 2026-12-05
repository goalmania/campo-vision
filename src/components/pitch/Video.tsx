import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";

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

