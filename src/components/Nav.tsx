import { useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ArrowUpRight, FileDown, Menu, X } from "lucide-react";
import { EASE } from "./ui";
import { identity } from "../data";

const LINKS = [
  { label: "Perfil", href: "#perfil" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Formación", href: "#formacion" },
  { label: "Idiomas", href: "#idiomas" },
  { label: "Habilidades", href: "#habilidades" },
];

export default function Nav() {
  const { scrollYProgress } = useScroll();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="h-[3px] bg-gradient-to-r from-azul via-paper to-rojo" />
        <div className="border-b border-ink/10 bg-paper/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <a href="#inicio" className="font-display text-2xl font-semibold italic tracking-tight">
              J<span className="text-rojo">M</span>.
            </a>

            <nav className="hidden items-center gap-7 lg:flex">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="group relative font-mono text-[11px] uppercase tracking-[0.2em] text-ink/65 transition-colors hover:text-ink"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-rojo transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <span className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/60 sm:flex">
                <span className="animate-pulse-dot h-2 w-2 rounded-full bg-green-500" />
                Disponible
              </span>
              <button
                onClick={() => window.print()}
                className="hidden items-center gap-1.5 rounded-full border border-ink/25 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors hover:border-rojo hover:text-rojo md:inline-flex"
                title="Abrir diálogo de impresión — guardar como PDF"
              >
                <FileDown className="h-3.5 w-3.5" />
                PDF
              </button>
              <a
                href="#contacto"
                className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-paper transition-colors hover:bg-rojo sm:inline-flex"
              >
                Contacto
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button onClick={() => setOpen(true)} className="lg:hidden" aria-label="Abrir menú">
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
        <motion.div style={{ scaleX: scrollYProgress }} className="h-[2px] origin-left bg-rojo" />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-ink text-paper"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="flex items-center justify-between px-6 py-6">
              <span className="font-display text-2xl font-semibold italic">
                J<span className="text-rojo">M</span>.
              </span>
              <button onClick={() => setOpen(false)} aria-label="Cerrar menú">
                <X className="h-7 w-7" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center px-8">
              {[...LINKS, { label: "Contacto", href: "#contacto" }].map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: EASE }}
                  className="group flex items-center justify-between border-b border-paper/10 py-4"
                >
                  <span className="font-display text-4xl italic">{l.label}</span>
                  <ArrowUpRight className="h-6 w-6 text-rojo transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </motion.a>
              ))}
            </nav>
            <div className="px-8 pb-10 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/50">
              {identity.phone} · {identity.location}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
