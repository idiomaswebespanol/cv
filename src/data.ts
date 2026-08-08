import { BookOpen, Clapperboard, MonitorSmartphone, type LucideIcon } from "lucide-react";

export const identity = {
  full: "Jonathan M. Mendoza (Pacheco)",
  name: "Jonathan M.",
  surname: "Mendoza",
  role: "Profesor de Español (ELE) y Francés (FLE)",
  specialty: "Especialista en EdTech & Diseño Instruccional",
  location: "Juiz de Fora, MG · Brasil",
  phone: "+55 (32) 98802-8321",
  whatsapp: "https://wa.me/5532988028321",
  emailWork: "jonathanjm.diseno@gmail.com",
  emailPersonal: "jonathanmartin19@gmail.com",
  portfolio: "@idiomasweb.net",
};

export const marqueeItems = [
  "Español — ELE",
  "Francés — FLE",
  "EdTech",
  "Diseño Instruccional",
  "E-learning",
  "Motion Design",
  "Input Comprensible",
  "MCER",
  "Gamificación",
  "Diseño Audiovisual",
];

export const stats = [
  { value: 10, suffix: "+", label: "Años de trayectoria" },
  { value: 6, suffix: "", label: "Países alcanzados" },
  { value: 4, suffix: "", label: "Idiomas activos" },
  { value: 5, suffix: "", label: "Certificaciones" },
];

export interface Job {
  years: string;
  role: string;
  org: string;
  place: string;
  points: string[];
  tags: string[];
}

export const jobs: Job[] = [
  {
    years: "01/2023 — 08/2026",
    role: "Productor de Contenido Educativo & Diseño Instruccional",
    org: "Faculdade Ensine / IESPE",
    place: "Juiz de Fora, Brasil",
    points: [
      "Concepción, edición y estructuración de contenidos didácticos y audiovisuales para cursos de educación superior e-learning, bajo rigurosos estándares pedagógicos y estéticos.",
      "Desarrollo de material instruccional y recursos interactivos para formación continua y posgrados, optimizando el aprendizaje sincrónico y asincrónico en entornos virtuales.",
      "Creación de piezas audiovisuales y promocionales para la difusión de programas académicos, mejorando la captación y fidelización de alumnos.",
    ],
    tags: ["E-learning", "Posgrados", "Vídeo & Motion", "LMS"],
  },
  {
    years: "2015 — Presente",
    role: "Profesor ELE / FLE · Fundador",
    org: "IdiomasWeb",
    place: "Remoto",
    points: [
      "Diseño e impartición de programas personalizados de español y francés para estudiantes hispanohablantes, lusófonos e internacionales.",
      "Desarrollo integral del proyecto IdiomasWeb: recursos didácticos digitales, guías interactivas, ebooks y contenido educativo para redes sociales e interacción comunitaria.",
      "Aplicación de herramientas EdTech y gestión de aulas virtuales en la nube —Google Workspace, Zoom, Meet— con enfoque en el desarrollo de la fluidez comunicativa.",
    ],
    tags: ["ELE", "FLE", "Fundador", "Contenido digital"],
  },
  {
    years: "2020 — 2022",
    role: "Diseñador & Editor Audiovisual Freelance",
    org: "Sector educativo y corporativo",
    place: "Canadá · EE. UU. · Francia · Paraguay — Remoto",
    points: [
      "Producción y diseño de activos visuales, e-books y paquetes multimedia adaptados a flujos de trabajo multilingües y multiculturales.",
    ],
    tags: ["Diseño editorial", "Multimedia", "Multilingüe"],
  },
  {
    years: "2012 — 2015",
    role: "Profesor de Francés y Español para Extranjeros",
    org: "Instituto Profesional de Lenguas / Instituto Québec",
    place: "Caracas, Venezuela",
    points: [
      "Impartición de clases presenciales de francés y español siguiendo las directrices de la Alianza Francesa y el Instituto Cervantes.",
      "Evaluación diagnóstica y adaptación de manuales oficiales (TV5Monde) para el desarrollo de competencias comunicativas prácticas.",
    ],
    tags: ["Presencial", "Alianza Francesa", "Inst. Cervantes"],
  },
];

export const education = [
  {
    year: "2014",
    title: "Licenciatura en Educación — Mención Francés",
    org: "Universidad Pedagógica Experimental Libertador (UPEL)",
    note: "Formación pedagógica y didáctica del francés como lengua extranjera.",
  },
  {
    year: "2017",
    title: "Especialización en Producción Audiovisual",
    org: "TV Caricuao",
    note: "Guion, realización y edición para medios y contenido educativo.",
  },
];

export const certifications = [
  { t: "Duolingo Certified Educator", d: "Gamificación y tecnología aplicada a idiomas." },
  { t: "Content Marketing Certification", d: "HubSpot Academy." },
  { t: "Especialización Técnica en Posproducción y Motion Design", d: "Crehana INC." },
  { t: "Marketing Digital, Comercio Electrónico y Transformación Digital", d: "Google / EOI España." },
  { t: "Gestión del Tiempo y Coaching", d: "Desarrollo personal y productividad." },
];

export const languages = [
  {
    lang: "Español",
    level: "Nativo",
    note: "Lengua materna",
    pct: 100,
    bar: "bg-gradient-to-r from-rojo to-ambar",
    dots: ["#c60b1e", "#ffc400", "#c60b1e"],
  },
  {
    lang: "Francés",
    level: "Avanzado · Fluido",
    note: "Docencia diaria — FLE",
    pct: 90,
    bar: "bg-gradient-to-r from-azul via-paper to-rojo",
    dots: ["#2b4aa0", "#f3efe6", "#c23327"],
  },
  {
    lang: "Portugués",
    level: "Avanzado · Fluido",
    note: "Vida y trabajo en Brasil",
    pct: 85,
    bar: "bg-gradient-to-r from-verde to-ambar",
    dots: ["#009b3a", "#fedf00", "#002776"],
  },
  {
    lang: "Inglés",
    level: "Intermedio",
    note: "Lectura técnica y documentación",
    pct: 55,
    bar: "bg-gradient-to-r from-azul to-paper/70",
    dots: ["#2b4aa0", "#f3efe6", "#2b4aa0"],
  },
];

export interface SkillGroup {
  icon: LucideIcon;
  title: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    icon: BookOpen,
    title: "Núcleo pedagógico",
    items: ["Diseño Instruccional", "Didáctica Aplicada", "Input Comprensible", "Enfoque por Tareas", "Evaluación Continua"],
  },
  {
    icon: MonitorSmartphone,
    title: "EdTech & Nube",
    items: ["Google Workspace", "Zoom", "Google Meet", "Canvas LMS", "Moodle", "Canva"],
  },
  {
    icon: Clapperboard,
    title: "Producción audiovisual",
    items: ["Adobe Premiere Pro", "After Effects", "Photoshop", "Illustrator", "DaVinci Resolve", "Affinity Suite"],
  },
];
