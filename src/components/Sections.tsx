import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  Compass,
  Ear,
  GraduationCap,
  ListChecks,
  Mail,
  MapPin,
  Phone,
  Plus,
  Globe,
  Zap,
} from "lucide-react";
import { certifications, education, identity, jobs, languages, skillGroups } from "../data";
import { Chip, EASE, Reveal, RotatingBadge, SectionHead } from "./ui";

/* ============================================================ PERFIL */
const Mark = ({ children }: { children: ReactNode }) => (
  <span className="font-semibold text-rojo">{children}</span>
);

const methods = [
  { icon: Ear, t: "Input Comprensible", d: "Adquisición natural mediante exposición significativa al idioma." },
  { icon: ListChecks, t: "Enfoque por Tareas", d: "Aprender haciendo: proyectos reales con objetivos comunicativos." },
  { icon: Compass, t: "Marco Común Europeo", d: "Progresión medible y certificable alineada al MCER." },
];

const infoRows = [
  { icon: MapPin, label: "Base", value: "Juiz de Fora, MG — Brasil" },
  { icon: Phone, label: "Tel / WhatsApp", value: identity.phone },
  { icon: Mail, label: "Email", value: identity.emailWork },
  { icon: Globe, label: "Proyecto", value: identity.portfolio },
  { icon: Zap, label: "Modalidad", value: "Remoto / Híbrido · inmediato" },
];

export function About() {
  return (
    <section id="perfil" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead
          num="01 · Perfil"
          title={
            <>
              Pedagogía <em className="font-light italic text-rojo">×</em> tecnología
            </>
          }
          desc="Perfil híbrido: metodologías comunicativas + producción digital para e-learning."
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-display text-2xl leading-[1.45] text-ink/90 md:text-[1.9rem]">
                Licenciado en Educación mención Francés con más de <Mark>10 años de trayectoria
                internacional</Mark> en la enseñanza de español y francés. Combino una sólida base pedagógica
                en metodologías comunicativas con competencias avanzadas en <Mark>tecnología
                educativa</Mark>, diseño instruccional y <Mark>producción audiovisual</Mark> para e-learning.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-2xl leading-relaxed text-ink/70">
                Me especializo en la creación de recursos didácticos interactivos, contenidos multimedia y
                ecosistemas digitales de aprendizaje orientados a maximizar el engagement y la retención del
                estudiante.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {methods.map((m, i) => (
                <Reveal key={m.t} delay={0.08 * i} className="h-full">
                  <div className="h-full rounded-2xl border border-ink/15 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-rojo/60 hover:shadow-[0_18px_40px_-24px_rgba(23,19,16,0.4)]">
                    <m.icon className="h-5 w-5 text-rojo" strokeWidth={1.75} />
                    <h3 className="mt-4 font-display text-lg leading-tight">{m.t}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-ink/60">{m.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.15} className="h-full">
              <div className="relative flex h-full flex-col rounded-3xl bg-ink p-8 text-paper md:p-10">
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ambar">Ficha rápida</span>
                <div className="mt-6">
                  {infoRows.map((r) => (
                    <div
                      key={r.label}
                      className="flex items-center justify-between gap-4 border-b border-paper/10 py-3.5 last:border-0"
                    >
                      <span className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/50">
                        <r.icon className="h-4 w-4 shrink-0 text-paper/70" strokeWidth={1.75} />
                        {r.label}
                      </span>
                      <span className="text-right text-sm font-medium">{r.value}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex items-end justify-between gap-6 border-t border-paper/10 pt-8">
                  <p className="max-w-[16rem] font-display text-lg italic leading-snug text-paper/85">
                    “La mejor lección es la que también se puede ver, tocar y repetir.”
                  </p>
                  <RotatingBadge text="ENSEÑAR · CREAR · INSPIRAR · IDIOMAS · " className="h-20 w-20 shrink-0 text-ambar" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ EXPERIENCIA */
export function Experience() {
  return (
    <section id="experiencia" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead
          num="02 · Experiencia"
          title={
            <>
              Trayectoria <em className="font-light italic text-rojo">profesional</em>
            </>
          }
          desc="De las aulas presenciales de Caracas al e-learning internacional."
        />

        <div>
          {jobs.map((job, i) => (
            <Reveal key={job.role} delay={0.04 * i}>
              <article className="group grid gap-7 border-t border-ink/15 px-2 py-10 transition-colors duration-300 last:border-b hover:bg-cream/70 md:grid-cols-12 md:px-5 md:py-12">
                <div className="md:col-span-3">
                  <p className="font-mono text-sm tracking-wide">{job.years}</p>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-ink/45">
                    Rol 0{i + 1} / 04
                  </p>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-2xl leading-tight transition-colors duration-300 group-hover:text-rojo md:text-[1.7rem]">
                    {job.role}
                  </h3>
                  <p className="mt-2.5 font-semibold">{job.org}</p>
                  <p className="mt-1.5 flex items-center gap-1.5 font-mono text-xs text-ink/55">
                    <MapPin className="h-3 w-3 shrink-0" />
                    {job.place}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {job.tags.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                </div>
                <ul className="space-y-3.5 md:col-span-5">
                  {job.points.map((p, j) => (
                    <li key={j} className="flex gap-3 text-[15px] leading-relaxed text-ink/75">
                      <Plus className="mt-1 h-4 w-4 shrink-0 text-rojo" strokeWidth={2} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================ FORMACIÓN */
export function Education() {
  return (
    <section id="formacion" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead
          num="03 · Formación"
          title={
            <>
              Estudios <em className="font-light italic text-rojo">&</em> certificaciones
            </>
          }
          desc="Base pedagógica, especialización audiovisual y desarrollo profesional continuo."
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50">— Educación formal</h3>
            </Reveal>
            <div className="mt-6 space-y-6">
              {education.map((ed, i) => (
                <Reveal key={ed.title} delay={0.06 * i}>
                  <div className="group relative overflow-hidden rounded-3xl border border-ink/15 p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(23,19,16,0.35)]">
                    <span className="pointer-events-none absolute -right-3 -top-8 font-display text-8xl italic text-ink/[0.07] transition-colors duration-300 group-hover:text-rojo/15">
                      {ed.year}
                    </span>
                    <GraduationCap className="h-6 w-6 text-rojo" strokeWidth={1.5} />
                    <h4 className="relative mt-5 max-w-sm font-display text-2xl leading-tight">{ed.title}</h4>
                    <p className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/55">{ed.org}</p>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/65">{ed.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50">
                — Desarrollo profesional
              </h3>
            </Reveal>
            <div className="mt-6">
              {certifications.map((c, i) => (
                <Reveal key={c.t} delay={0.05 * i}>
                  <div className="group flex items-start gap-4 border-t border-ink/15 py-5 last:border-b">
                    <BadgeCheck className="mt-1 h-5 w-5 shrink-0 text-azul" strokeWidth={1.75} />
                    <div>
                      <h4 className="font-semibold leading-snug transition-colors group-hover:text-rojo">{c.t}</h4>
                      <p className="mt-1 font-mono text-xs text-ink/55">{c.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ IDIOMAS */
export function Languages() {
  return (
    <section id="idiomas" className="scroll-mt-24 px-3 py-6 md:px-6">
      <div className="rounded-[2rem] bg-ink py-20 text-paper md:rounded-[3rem] md:py-28">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <SectionHead
            dark
            num="04 · Idiomas"
            title={
              <>
                Cuatro lenguas, <em className="font-light italic text-ambar">un puente</em>
              </>
            }
            desc="Enseño en español, francés y portugués. Documentación técnica en inglés."
          />

          <div>
            {languages.map((l, i) => (
              <Reveal key={l.lang} delay={0.05 * i}>
                <div className="grid items-center gap-x-6 gap-y-3 border-t border-paper/10 py-7 last:border-b md:grid-cols-12">
                  <div className="flex items-center gap-4 md:col-span-4">
                    <span className="font-mono text-xs text-paper/35">0{i + 1}</span>
                    <span className="font-display text-3xl italic md:text-4xl">{l.lang}</span>
                    <span className="flex gap-1">
                      {l.dots.map((d, j) => (
                        <span key={j} className="h-2 w-2 rounded-full" style={{ backgroundColor: d }} />
                      ))}
                    </span>
                  </div>
                  <div className="md:col-span-5">
                    <div className="h-[6px] overflow-hidden rounded-full bg-paper/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${l.pct}%` }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 1.2, ease: EASE, delay: 0.15 + i * 0.08 }}
                        className={`h-full rounded-full ${l.bar}`}
                      />
                    </div>
                  </div>
                  <div className="md:col-span-3 md:text-right">
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper/80">{l.level}</p>
                    <p className="mt-1 font-mono text-[10px] text-paper/40">{l.note}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ HABILIDADES */
export function Skills() {
  return (
    <section id="habilidades" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead
          num="05 · Habilidades"
          title={
            <>
              Caja de <em className="font-light italic text-rojo">herramientas</em>
            </>
          }
          desc="Del aula al estudio de producción: pedagogía, nube y audiovisual."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={0.08 * i} className="h-full">
              <div className="group flex h-full flex-col rounded-3xl border border-ink/15 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-transparent hover:bg-ink hover:text-paper hover:shadow-[0_30px_70px_-30px_rgba(23,19,16,0.5)]">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-rojo/10 text-rojo transition-colors duration-300 group-hover:bg-rojo group-hover:text-paper">
                  <g.icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <span className="mt-7 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 transition-colors group-hover:text-paper/50">
                  Grupo 0{i + 1}
                </span>
                <h3 className="mt-1.5 font-display text-2xl md:text-[1.65rem]">{g.title}</h3>
                <div className="mt-6 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-ink/20 px-3 py-1.5 text-[12.5px] transition-colors duration-300 group-hover:border-paper/25 group-hover:text-paper/85"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mx-auto mt-14 max-w-3xl text-center font-mono text-[11px] uppercase leading-loose tracking-[0.18em] text-ink/50">
            Google Workspace · Zoom · Meet · Canvas · Moodle · Canva · Premiere Pro · After Effects · Photoshop ·
            Illustrator · DaVinci Resolve · Affinity Suite
          </p>
        </Reveal>
      </div>
    </section>
  );
}
