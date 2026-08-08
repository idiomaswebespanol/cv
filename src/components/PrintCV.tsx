import type { ReactNode } from "react";
import { certifications, education, identity, jobs, languages, skillGroups } from "../data";

const SectionTitle = ({ children }: { children: ReactNode }) => (
  <h2 className="break-after-avoid border-b-2 border-ink pb-1 font-mono text-[9px] font-bold uppercase tracking-[0.28em]">
    {children}
  </h2>
);

export default function PrintCV() {
  return (
    <div className="hidden bg-white text-ink print:block" style={{ fontFamily: "Inter, sans-serif" }}>
      {/* ——— Header ——— */}
      <header>
        <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.3em] text-ink/55">
          <span>Currículum Vitae — 2026</span>
          <span>ES · FR · PT · EN</span>
        </div>
        <h1 className="mt-2 font-display text-[34px] font-semibold leading-none tracking-tight">
          Jonathan M. <em className="font-light italic text-rojo">Mendoza</em>{" "}
          <span className="font-mono text-[9px] font-normal uppercase not-italic tracking-[0.2em] text-ink/50">
            (Pacheco)
          </span>
        </h1>
        <p className="mt-2 text-[10.5px] font-semibold">
          {identity.role} <span className="text-rojo">·</span> {identity.specialty}
        </p>
        <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t-2 border-ink pt-2 font-mono text-[8px] uppercase tracking-wide text-ink/70">
          <span>{identity.location}</span>
          <span className="text-rojo">·</span>
          <span>Tel / WhatsApp {identity.phone}</span>
          <span className="text-rojo">·</span>
          <span>{identity.portfolio}</span>
          <span className="text-rojo">·</span>
          <span className="text-rojo">Disponibilidad inmediata · Remoto / Híbrido</span>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-2.5 font-mono text-[8px] uppercase tracking-wide text-ink/70">
          <span>{identity.emailWork}</span>
          <span className="text-rojo">·</span>
          <span>{identity.emailPersonal}</span>
        </div>
      </header>

      {/* ——— Perfil ——— */}
      <section className="mt-4">
        <SectionTitle>Perfil profesional</SectionTitle>
        <p className="mt-2 text-[9.5px] leading-[1.6] text-ink/85">
          Licenciado en Educación mención Francés con más de 10 años de trayectoria internacional en la
          enseñanza de español (ELE) y francés (FLE). Perfil híbrido que combina una sólida base pedagógica en
          metodologías comunicativas (Input Comprensible, Enfoque por Tareas, Marco Común Europeo) con
          competencias avanzadas en tecnología educativa (EdTech), diseño instruccional y producción
          audiovisual para e-learning. Especialista en la creación de recursos didácticos interactivos,
          contenidos multimedia y ecosistemas digitales de aprendizaje orientados a maximizar el engagement y
          la retención del estudiante.
        </p>
      </section>

      {/* ——— Experiencia ——— */}
      <section className="mt-4">
        <SectionTitle>Experiencia profesional</SectionTitle>
        {jobs.map((job) => (
          <div key={job.role} className="mt-2.5 grid grid-cols-[92px_1fr] gap-3 break-inside-avoid">
            <p className="pt-px font-mono text-[8px] font-bold uppercase leading-snug tracking-wide text-rojo">
              {job.years}
            </p>
            <div>
              <p className="text-[10.5px] font-bold leading-tight">{job.role}</p>
              <p className="mt-0.5 text-[9px] italic text-ink/70">
                {job.org} — {job.place}
              </p>
              <ul className="mt-1 list-disc pl-3.5">
                {job.points.map((p, j) => (
                  <li key={j} className="mb-0.5 text-[8.5px] leading-[1.5] text-ink/80">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      {/* ——— Grid inferior: formación / idiomas / certificaciones / habilidades ——— */}
      <div className="mt-5 grid grid-cols-2 gap-x-7">
        <div>
          <section>
            <SectionTitle>Educación y formación académica</SectionTitle>
            {education.map((ed) => (
              <div key={ed.title} className="mt-2 break-inside-avoid">
                <p className="text-[9.5px] font-bold leading-snug">{ed.title}</p>
                <p className="text-[8.5px] italic text-ink/70">
                  {ed.org} · {ed.year}
                </p>
              </div>
            ))}
          </section>

          <section className="mt-4">
            <SectionTitle>Idiomas</SectionTitle>
            {languages.map((l) => (
              <div key={l.lang} className="mt-1.5 flex items-center gap-2 break-inside-avoid">
                <span className="w-16 text-[9px] font-bold">{l.lang}</span>
                <span className="flex gap-1">
                  {[0, 1, 2, 3, 4].map((d) => (
                    <span
                      key={d}
                      className={`h-1.5 w-1.5 rounded-full ${d < Math.round(l.pct / 20) ? "bg-rojo" : "bg-ink/15"}`}
                    />
                  ))}
                </span>
                <span className="font-mono text-[7.5px] uppercase tracking-wider text-ink/60">{l.level}</span>
              </div>
            ))}
          </section>
        </div>

        <div>
          <section>
            <SectionTitle>Desarrollo profesional y certificaciones</SectionTitle>
            {certifications.map((c) => (
              <p key={c.t} className="mt-1.5 text-[8.5px] leading-snug text-ink/85">
                <span className="font-bold">{c.t}</span> — {c.d}
              </p>
            ))}
          </section>

          <section className="mt-4">
            <SectionTitle>Habilidades y herramientas docentes</SectionTitle>
            {skillGroups.map((g) => (
              <p key={g.title} className="mt-1.5 text-[8.5px] leading-snug text-ink/85">
                <span className="font-bold">{g.title}:</span> {g.items.join(" · ")}
              </p>
            ))}
          </section>
        </div>
      </div>

      {/* ——— Footer ——— */}
      <footer className="mt-5 flex items-center justify-between break-inside-avoid border-t border-ink/40 pt-1.5 font-mono text-[7.5px] uppercase tracking-[0.22em] text-ink/50">
        <span>Jonathan M. Mendoza — CV</span>
        <span>
          {identity.phone} · {identity.emailWork}
        </span>
      </footer>
    </div>
  );
}
