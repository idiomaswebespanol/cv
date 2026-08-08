import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "./ui";

const WORDS = ["Hola", "Bonjour", "Olá", "Hello"];

export default function Preloader() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => Math.min(s + 1, WORDS.length - 1)), 320);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-ink text-paper"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.85, ease: EASE }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 mx-auto hidden max-w-7xl grid-cols-4 px-6 lg:grid">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="border-l border-paper/[0.06]" />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.span
          key={step}
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -30, filter: "blur(8px)" }}
          transition={{ duration: 0.28, ease: EASE }}
          className="font-display text-7xl font-light italic tracking-tight md:text-9xl"
        >
          {WORDS[step]}
        </motion.span>
      </AnimatePresence>

      <div className="absolute bottom-10 flex w-full max-w-7xl items-center justify-between px-6 font-mono text-[10px] uppercase tracking-[0.3em] text-paper/45">
        <span>Jonathan M. Mendoza</span>
        <span className="text-ambar">CV · 2026</span>
      </div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, ease: "linear" }}
        className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-rojo"
      />
    </motion.div>
  );
}
