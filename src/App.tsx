const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header / Hero Section */}
      <header className="bg-gradient-to-r from-slate-800 via-slate-700 to-indigo-800 text-white">
        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="flex-1">
              <div className="inline-block bg-indigo-500/20 text-indigo-200 text-sm font-medium px-4 py-1 rounded-full mb-4">
                Disponibilidad Inmediata | Trabajo Remoto / Híbrido
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2 tracking-tight">
                Jonathan M. Mendoza
              </h1>
              <p className="text-xl text-slate-200 mb-1">(Pacheco)</p>
              <p className="text-lg text-indigo-200 font-medium mt-4">
                Profesor de Español (ELE) y Francés (FLE)
              </p>
              <p className="text-base text-slate-300">
                Especialista en EdTech & Diseño Instruccional
              </p>
            </div>
            
            {/* Contact Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 lg:min-w-[320px]">
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-indigo-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-slate-200">Juiz de Fora, MG, Brasil</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-indigo-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-slate-200">+55 (32) 98802-8321</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-indigo-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-slate-200 break-all">Jonathanjm.diseno@gmail.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-indigo-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                  <span className="text-slate-200">@idiomasweb.net</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Profile Section */}
        <section className="mb-12">
          <SectionTitle icon="📋" title="Perfil Profesional" />
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
            <p className="text-slate-700 leading-relaxed text-lg">
              Licenciado en Educación mención Francés con más de <strong className="text-indigo-700">10 años de trayectoria internacional</strong> en la enseñanza de español (ELE) y francés (FLE). Perfil híbrido que combina una sólida base pedagógica en metodologías comunicativas (Input Comprensible, Enfoque por Tareas, Marco Común Europeo) con competencias avanzadas en tecnología educativa (EdTech), diseño instruccional y producción audiovisual para e-learning. Especialista en la creación de recursos didácticos interactivos, contenidos multimedia y ecosistemas digitales de aprendizaje orientados a maximizar el engagement y la retención del estudiante.
            </p>
          </div>
        </section>

        {/* Experience Section */}
        <section className="mb-12">
          <SectionTitle icon="💼" title="Experiencia Profesional" />
          <div className="space-y-6">
            <ExperienceCard
              title="Productor de Contenido Educativo & Diseño Instruccional"
              company="Faculdade Ensine / IESPE"
              location="Juiz de Fora, Brasil"
              period="01/2023 – 08/2026"
              responsibilities={[
                "Lideré la concepción, edición y estructuración de contenidos didácticos y audiovisuales para cursos de educación superior e-learning, garantizando rigurosos estándares pedagógicos y estéticos.",
                "Desarrollé material instruccional y recursos interactivos orientados a la formación continua y posgrados, optimizando el aprendizaje sincrónico y asincrónico en entornos virtuales.",
                "Creé piezas audiovisuales y promocionales para la difusión de programas académicos, mejorando la captación y fidelización de alumnos."
              ]}
            />
            <ExperienceCard
              title="Profesor de Español (ELE) y Francés (FLE) / Fundador"
              company="IdiomasWeb"
              location="Remoto"
              period="2015 – Presente"
              responsibilities={[
                "Diseño e impartición de programas personalizados de español y francés para estudiantes de habla hispana, lusófonos e internacionales.",
                "Desarrollo integral del proyecto IdiomasWeb: creación de recursos didácticos digitales, guías interactivas, ebooks y contenido educativo para redes sociales e interacción comunitaria.",
                "Aplicación de herramientas EdTech y gestión de aulas virtuales en la nube (Google Workspace, Zoom, Meet) con enfoque en el desarrollo de la fluidez comunicativa."
              ]}
            />
            <ExperienceCard
              title="Diseñador y Editor Audiovisual Freelance"
              company="Clientes Internacionales (Canadá, EE. UU., Francia, Paraguay)"
              location="Remoto"
              period="2020 – 2022"
              responsibilities={[
                "Producción y diseño de activos visuales, e-books y paquetes multimedia adaptados a flujos de trabajo multilingües y multiculturales."
              ]}
            />
            <ExperienceCard
              title="Profesor de Francés y Español para Extranjeros"
              company="Instituto Profesional de Lenguas / Instituto Québec"
              location="Caracas, Venezuela"
              period="2012 – 2015"
              responsibilities={[
                "Impartición de clases presenciales de francés y español siguiendo las directrices de la Alianza Francesa y el Instituto Cervantes.",
                "Evaluación diagnóstica y adaptación de manuales oficiales (TV5Monde) para el desarrollo de competencias comunicativas prácticas."
              ]}
            />
          </div>
        </section>

        {/* Education & Certifications Row */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Education */}
          <section>
            <SectionTitle icon="🎓" title="Educación" />
            <div className="space-y-4">
              <EducationCard
                degree="Licenciatura en Educación (Mención Francés)"
                institution="Universidad Pedagógica Experimental Libertador (UPEL)"
                year="2014"
              />
              <EducationCard
                degree="Especialización en Producción Audiovisual"
                institution="TV Caricuao"
                year="2017"
              />
            </div>
          </section>

          {/* Certifications */}
          <section>
            <SectionTitle icon="📜" title="Certificaciones" />
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <ul className="space-y-3">
                <CertificationItem text="Duolingo Certified Educator – Gamificación y tecnología aplicada a idiomas" />
                <CertificationItem text="Content Marketing Certification – HubSpot Academy" />
                <CertificationItem text="Especialización Técnica en Posproducción y Motion Design – Crehana INC" />
                <CertificationItem text="Marketing Digital, Comercio Electrónico y Transformación Digital – Google / EOI España" />
                <CertificationItem text="Gestión del Tiempo y Coaching de Desarrollo Personal" />
              </ul>
            </div>
          </section>
        </div>

        {/* Languages & Skills Row */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Languages */}
          <section>
            <SectionTitle icon="🌍" title="Idiomas" />
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="space-y-4">
                <LanguageBar name="Español" level="Nativo" percentage={100} color="bg-indigo-500" />
                <LanguageBar name="Francés" level="Avanzado / Fluido" percentage={90} color="bg-violet-500" />
                <LanguageBar name="Portugués" level="Avanzado / Fluido" percentage={85} color="bg-blue-500" />
                <LanguageBar name="Inglés" level="Intermedio" percentage={60} color="bg-cyan-500" />
              </div>
            </div>
          </section>

          {/* Skills */}
          <section>
            <SectionTitle icon="🛠️" title="Habilidades & Herramientas" />
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Núcleo Pedagógico</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Diseño Instruccional", "Didáctica Aplicada", "Input Comprensible", "Enfoque por Tareas", "Evaluación Continua"].map((skill) => (
                      <SkillTag key={skill} text={skill} variant="primary" />
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">EdTech & Herramientas en la Nube</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Google Workspace", "Zoom", "Meet", "Canvas", "Moodle", "Canva"].map((tool) => (
                      <SkillTag key={tool} text={tool} variant="secondary" />
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Creación de Material Didáctico</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Premiere Pro", "After Effects", "Photoshop", "Illustrator", "DaVinci Resolve", "Affinity Suite"].map((tool) => (
                      <SkillTag key={tool} text={tool} variant="tertiary" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 text-slate-400 py-8">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-sm">
            © 2024 Jonathan M. Mendoza Pacheco. Todos los derechos reservados.
          </p>
          <p className="text-xs mt-2 text-slate-500">
            Currículo actualizado • Disponible para oportunidades laborales
          </p>
        </div>
      </footer>
    </div>
  );
};

// Sub-components
const SectionTitle = ({ icon, title }: { icon: string; title: string }) => (
  <div className="flex items-center gap-3 mb-6">
    <span className="text-2xl">{icon}</span>
    <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
    <div className="flex-1 h-px bg-gradient-to-r from-indigo-200 to-transparent ml-2"></div>
  </div>
);

interface ExperienceProps {
  title: string;
  company: string;
  location: string;
  period: string;
  responsibilities: string[];
}

const ExperienceCard = ({ title, company, location, period, responsibilities }: ExperienceProps) => (
  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
      <div>
        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
        <p className="text-indigo-600 font-medium">{company}</p>
      </div>
      <div className="flex flex-col md:items-end text-sm">
        <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-medium">{period}</span>
        <span className="text-slate-500 mt-1">{location}</span>
      </div>
    </div>
    <ul className="space-y-2">
      {responsibilities.map((resp, idx) => (
        <li key={idx} className="flex items-start gap-3 text-slate-600">
          <span className="text-indigo-400 mt-1.5 flex-shrink-0">•</span>
          <span className="leading-relaxed">{resp}</span>
        </li>
      ))}
    </ul>
  </div>
);

const EducationCard = ({ degree, institution, year }: { degree: string; institution: string; year: string }) => (
  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
    <div className="flex items-start justify-between gap-4">
      <div>
        <h3 className="font-bold text-slate-800">{degree}</h3>
        <p className="text-slate-600 mt-1">{institution}</p>
      </div>
      <span className="text-sm bg-slate-100 text-slate-600 px-3 py-1 rounded-full flex-shrink-0">{year}</span>
    </div>
  </div>
);

const CertificationItem = ({ text }: { text: string }) => (
  <li className="flex items-start gap-3 text-slate-600">
    <span className="text-emerald-500 mt-0.5">
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
    </span>
    <span className="leading-relaxed">{text}</span>
  </li>
);

const LanguageBar = ({ name, level, percentage, color }: { name: string; level: string; percentage: number; color: string }) => (
  <div>
    <div className="flex justify-between items-center mb-2">
      <span className="font-medium text-slate-700">{name}</span>
      <span className="text-sm text-slate-500">{level}</span>
    </div>
    <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
      <div 
        className={`h-full ${color} rounded-full transition-all duration-1000 ease-out`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  </div>
);

const SkillTag = ({ text, variant }: { text: string; variant: 'primary' | 'secondary' | 'tertiary' }) => {
  const styles = {
    primary: "bg-indigo-100 text-indigo-700 hover:bg-indigo-200",
    secondary: "bg-violet-100 text-violet-700 hover:bg-violet-200",
    tertiary: "bg-cyan-100 text-cyan-700 hover:bg-cyan-200"
  };
  
  return (
    <span className={`${styles[variant]} text-sm font-medium px-3 py-1.5 rounded-lg transition-colors cursor-default`}>
      {text}
    </span>
  );
};

export default App;
