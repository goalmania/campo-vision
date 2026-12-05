import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import Logo from "./Logo";

const links = [
  { label: "ClubIS", href: "/clubis" },
  { label: "Scuole calcio", href: "/clubis-scuole-calcio" },
  { label: "DM Scout", href: "/dmscout" },
  { label: "Prezzi", href: "/#prezzi" },
  { label: "Contatti", href: "/#contatti" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav
      className="fixed top-0 inset-x-0 z-[999] h-16"
      style={{ background: "rgba(7,8,7,0.94)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", borderBottom: "2px solid var(--c-chalk)" }}
      aria-label="Principale"
    >
      <div className="h-full flex items-center justify-between" style={{ paddingLeft: "var(--gutter)", paddingRight: "max(20px, var(--touch))" }}>
        <a href="/" aria-label="DM Football Services, home"><Logo /></a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={`nav-link ${pathname === l.href ? "active" : ""}`}>{l.label}</a>
          ))}
          <a href="https://clubis.it/registrati?piano=starter" target="_blank" rel="noopener noreferrer" className="btn-primary !min-h-[40px] !py-2 !px-4 !text-[14px]">
            Prova gratis <ArrowRight size={15} />
          </a>
        </div>
        <button
          aria-label={open ? "Chiudi menu" : "Apri menu"}
          aria-expanded={open}
          className="md:hidden text-cis-white grid place-items-center w-12 h-12 -mr-3"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden absolute top-16 inset-x-0 bg-cis-black border-b-2" style={{ borderColor: "var(--c-chalk)" }}>
          <div className="py-6 flex flex-col gap-1" style={{ paddingLeft: "var(--gutter)", paddingRight: 20 }}>
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-display font-bold text-[28px] py-1.5 text-cis-white">{l.label}</a>
            ))}
            <a href="https://clubis.it/registrati?piano=starter" target="_blank" rel="noopener noreferrer" className="btn-primary self-start mt-4">
              Prova ClubIS gratis <ArrowRight size={15} />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
