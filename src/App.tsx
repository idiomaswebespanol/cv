import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { FileDown } from "lucide-react";
import Preloader from "./components/Preloader";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Contact from "./components/Contact";
import PrintCV from "./components/PrintCV";
import { About, Education, Experience, Languages, Skills } from "./components/Sections";
import { Marquee } from "./components/ui";
import { marqueeItems } from "./data";

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1700);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <>
      {/* ——————— Versión interactiva (oculta al imprimir) ——————— */}
      <div className="min-h-screen overflow-x-clip bg-paper font-sans text-ink antialiased print:hidden">
        <AnimatePresence>{loading && <Preloader key="preloader" />}</AnimatePresence>

        <Nav />

        <main>
          <Hero />
          <Marquee
            items={marqueeItems}
            className="border-y border-ink/10 bg-cream py-6 text-ink/80"
          />
          <About />
          <Experience />
          <Education />
          <Languages />
          <Skills />
        </main>

        <Contact />

        {/* Botón flotante: descargar PDF */}
        <button
          onClick={() => window.print()}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-rojo px-5 py-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-paper shadow-[0_18px_40px_-14px_rgba(194,51,39,0.7)] transition-all duration-300 hover:-translate-y-1 hover:bg-ink"
          title="Abrir diálogo de impresión — guardar como PDF"
        >
          <FileDown className="h-4 w-4" />
          CV · PDF
        </button>

        {/* paper grain overlay */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[70] opacity-[0.05] mix-blend-multiply"
          style={{ backgroundImage: GRAIN }}
        />
      </div>

      {/* ——————— Versión documental A4 (solo visible al imprimir / guardar como PDF) ——————— */}
      <PrintCV />
    </>
  );
}
