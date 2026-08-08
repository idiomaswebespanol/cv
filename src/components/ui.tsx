import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { Asterisk } from "lucide-react";

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ——————— Reveal on scroll ——————— */
export function Reveal({
  children,
  delay = 0,
  y = 32,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ——————— Section heading ——————— */
export function SectionHead({
  num,
  title,
  desc,
  dark = false,
}: {
  num: string;
  title: ReactNode;
  desc?: string;
  dark?: boolean;
}) {
  return (
    <Reveal>
      <div
        className={`mb-12 flex flex-wrap items-end justify-between gap-6 border-b pb-6 md:mb-16 ${
          dark ? "border-paper/15" : "border-ink/15"
        }`}
      >
        <div>
          <span
            className={`font-mono text-[11px] uppercase tracking-[0.35em] ${dark ? "text-ambar" : "text-rojo"}`}
          >
            {num}
          </span>
          <h2 className="mt-3 font-display text-4xl leading-[1.04] md:text-6xl">{title}</h2>
        </div>
        {desc ? (
          <p
            className={`max-w-xs font-mono text-[11px] leading-relaxed md:text-right ${
              dark ? "text-paper/50" : "text-ink/50"
            }`}
          >
            {desc}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}

/* ——————— Marquee band ——————— */
export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <div className={`marquee-pause overflow-hidden ${className}`}>
      <div className="animate-marquee flex w-max items-center">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center" aria-hidden={half === 1}>
            {items.map((item, i) => (
              <span key={i} className="flex items-center gap-6 pr-6 md:gap-10 md:pr-10">
                <span className="whitespace-nowrap font-display text-2xl italic md:text-4xl">{item}</span>
                <Asterisk className="h-5 w-5 text-rojo md:h-7 md:w-7" strokeWidth={1.5} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ——————— Rotating circular badge ——————— */
export function RotatingBadge({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 100 100" className="animate-spin-slow h-full w-full">
        <defs>
          <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" fill="none" />
        </defs>
        <text className="fill-current font-mono text-[8px] uppercase" style={{ letterSpacing: "0.16em" }}>
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <Asterisk className="h-6 w-6" strokeWidth={1.5} />
      </div>
    </div>
  );
}

/* ——————— Tag chip ——————— */
export function Chip({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${
        dark ? "border-paper/25 text-paper/70" : "border-ink/25 text-ink/65"
      }`}
    >
      {children}
    </span>
  );
}

/* ——————— Animated counter ——————— */
export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1500;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}
