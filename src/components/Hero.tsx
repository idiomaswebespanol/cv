import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Globe, MapPin } from "lucide-react";
import { identity, stats } from "../data";
import { Counter, EASE, RotatingBadge } from "./ui";

const GREETINGS = ["Hola", "Bonjour", "Olá", "Hello"];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE, delay },
});

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yPortrait = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const yName = useTransform(scrollYProgress, [0, 1], [0, 70]);

  const [g, setG] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setG((v) => (v + 1) % GREETINGS.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="inicio" ref={ref} className="relative overflow-hidden pt-32 md:pt-40">
      {/* vertical reference lines */}
      <div aria-hidden className="pointer-events-none absolute inset-0 mx-auto hidden max-w-7xl grid-cols-4 px-6 lg:grid">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="border-l border-ink/[0.06]" />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* mono top line + rotating greeting */}
        <motion.div
          {...rise(1.55)}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.3em] text-ink/60"
        >
          <span>CV — 2026</span>
          <span className="h-1 w-1 rounded-full bg-rojo" />
          <span>{identity.full}</span>
          <span className="hidden h-1 w-1 rounded-full bg-rojo md:block" />
          <span className="hidden items-center gap-2 md:flex">
            <AnimatePresence mode="wait">
              <motion.span
                key={g}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="inline-block text-rojo"
              >
                {GREETINGS[g]}
              </motion.span>
            </AnimatePresence>
            <span className="text-ink/40">— encantado de conocerte</span>
          </span>
        </motion.div>

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Name block */}
          <motion.div style={{ y: yName }} className="lg:col-span-7">
            <motion.h1 {...rise(1.68)} className="font-display leading-[0.92] tracking-tight">
              <span className="block text-[16vw] font-semibold md:text-[11vw] lg:text-[7.6vw]">Jonathan M.</span>
              <span className="block text-[16vw] font-light italic text-rojo md:text-[11vw] lg:text-[7.6vw]">
                Mendoza
              </span>
            </motion.h1>

            <motion.p {...rise(1.82)} className="mt-7 max-w-xl text-lg leading-relaxed text-ink/75 md:text-xl">
              <span className="font-semibold text-ink">{identity.role}</span> ·{" "}
              Especialista en <em className="font-display italic text-azul">EdTech</em> &{" "}
              <em className="font-display italic text-azul">Diseño Instruccional</em>. Más de 10 años enseñando
              idiomas y construyendo ecosistemas digitales de aprendizaje.
            </motion.p>

            <motion.div {...rise(1.95)} className="mt-9 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-sm font-medium">
                <MapPin className="h-4 w-4 text-rojo" />
                {identity.location}
              </span>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-ink/20 px-4 py-2 text-sm font-medium">
                <span className="animate-pulse-dot h-2 w-2 rounded-full bg-green-500" />
                Disponibilidad inmediata · Remoto / Híbrido
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper">
                <Globe className="h-4 w-4 text-ambar" />
                {identity.portfolio}
              </span>
            </motion.div>
          </motion.div>

          {/* Portrait */}
          <div className="lg:col-span-5">
            <motion.div {...rise(1.78)} style={{ y: yPortrait }} className="relative mx-auto max-w-sm">
              <div aria-hidden className="absolute -right-5 -top-5 h-full w-full rounded-b-3xl rounded-t-[999px] bg-azul md:-right-7 md:-top-7" />
              <div className="relative overflow-hidden rounded-b-3xl rounded-t-[999px] border-2 border-ink/80 bg-cream">
                <img
                  src="images/portrait.jpg"
                  alt={`Retrato de ${identity.full}`}
                  className="h-[420px] w-full object-cover md:h-[500px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
              </div>
              <RotatingBadge
                text="DISPONIBILIDAD INMEDIATA · REMOTO · HÍBRIDO ·"
                className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-paper p-2.5 text-ink shadow-[0_16px_40px_-16px_rgba(23,19,16,0.45)] md:-left-12 md:h-32 md:w-32"
              />
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <motion.dl {...rise(2.05)} className="mt-20 grid grid-cols-2 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`border-t border-ink/15 py-8 ${i % 2 === 1 ? "border-l border-ink/15 pl-6" : ""} ${
                i > 0 ? "md:border-l md:border-ink/15 md:pl-8" : ""
              }`}
            >
              <dd className="font-display text-5xl font-medium md:text-6xl">
                <Counter to={s.value} suffix={s.suffix} />
              </dd>
              <dt className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink/55">{s.label}</dt>
            </div>
          ))}
        </motion.dl>

        <motion.div {...rise(2.2)} className="flex items-center justify-between border-t border-ink/15 py-7">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45">
            Input · Tareas · MCER
          </span>
          <motion.span
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55"
          >
            Desliza
            <ArrowDown className="h-4 w-4" />
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
