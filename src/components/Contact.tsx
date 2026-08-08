import { ArrowUp, ArrowUpRight, FileDown, Globe, Mail, MapPin, MessageCircle } from "lucide-react";
import { identity } from "../data";
import { Reveal } from "./ui";

const cards = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: identity.phone,
    href: identity.whatsapp,
  },
  {
    icon: Mail,
    label: "Email — Diseño & Proyectos",
    value: identity.emailWork,
    href: `mailto:${identity.emailWork}`,
  },
  {
    icon: Mail,
    label: "Email — Personal",
    value: identity.emailPersonal,
    href: `mailto:${identity.emailPersonal}`,
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Juiz de Fora, MG — Brasil",
    href: "https://maps.google.com/?q=Juiz+de+Fora,+MG,+Brasil",
  },
];

export default function Contact() {
  return (
    <footer id="contacto" className="scroll-mt-28 bg-ink text-paper">
      <div className="h-[3px] w-full bg-gradient-to-r from-azul via-paper to-rojo" />

      <div className="mx-auto max-w-7xl px-6 pb-10 pt-24 md:pt-32">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-ambar">06 · Contacto</p>
        </Reveal>

        <Reveal delay={0.08}>
          <a href={identity.whatsapp} target="_blank" rel="noreferrer" className="group mt-6 block w-fit">
            <span className="font-display text-[17vw] font-light italic leading-[0.95] tracking-tight md:text-[8.5vw]">
              ¿Hablamos<span className="text-rojo">?</span>
            </span>
            <span className="mt-4 block h-[3px] w-full origin-left scale-x-0 bg-rojo transition-transform duration-500 ease-out group-hover:scale-x-100" />
          </a>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-paper/65">
            <span className="font-semibold text-paper">Disponibilidad inmediata</span> para trabajo remoto o
            híbrido. Si buscas un docente que también diseña, produce y piensa en digital — conversemos.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2.5 rounded-full border border-paper/30 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.22em] transition-colors hover:border-ambar hover:text-ambar"
            >
              <FileDown className="h-4 w-4" />
              Descargar CV en PDF
            </button>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/40">
              Se abrirá el diálogo de impresión — elige «Guardar como PDF»
            </span>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.label} delay={0.06 * i} className="h-full">
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex h-full flex-col justify-between rounded-2xl border border-paper/15 p-6 transition-colors duration-300 hover:border-paper/40 hover:bg-paper/5"
              >
                <div className="flex items-start justify-between">
                  <c.icon className="h-5 w-5 text-ambar" strokeWidth={1.75} />
                  <ArrowUpRight className="h-4 w-4 text-paper/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper" />
                </div>
                <div className="mt-10">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper/45">{c.label}</p>
                  <p className="mt-1.5 break-all font-semibold leading-snug">{c.value}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-wrap items-center gap-2">
            <Globe className="h-4 w-4 text-ambar" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/55">
              Proyecto educativo & portafolio — <span className="text-paper">{identity.portfolio}</span>
            </span>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-paper/15 pt-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-paper/45">
            © 2026 Jonathan M. Mendoza — CV interactivo
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-paper/45">
            ELE · FLE · EdTech — Juiz de Fora, Brasil
          </p>
          <a
            href="#inicio"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-paper/70 transition-colors hover:text-paper"
          >
            Volver arriba
            <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </footer>
  );
}
