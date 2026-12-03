type Lang = "es" | "en";

const education = [
  {
    id: "degree",
    title: { es: "Políticas públicas y organizaciones", en: "Public policy and organizations" },
    body: {
      es: "Licenciatura en Humanidades y Ciencias Sociales con orientación en Políticas Públicas · UNQ.",
      en: "Degree in Humanities and Social Sciences with a concentration in Public Policy · UNQ.",
    },
    detail: { es: "Promedio académico: 8,75/10.", en: "Academic average: 8.75/10." },
  },
  {
    id: "innovation",
    title: { es: "Tecnología e innovación", en: "Technology and innovation" },
    body: {
      es: "Especialización en Gestión de la Tecnología y la Innovación · UNSAM.",
      en: "Specialization studies in Technology and Innovation Management · UNSAM.",
    },
    detail: { es: "Cursada · no finalizada.", en: "Coursework undertaken · not completed." },
  },
  {
    id: "government",
    title: { es: "Gobierno y gestión", en: "Government and management" },
    body: {
      es: "Maestría en Gobierno Local · UVQ. Beca para cursar la formación.",
      en: "Master’s studies in Local Government · UVQ. Scholarship to undertake the program.",
    },
    detail: { es: "Cursada · no finalizada.", en: "Coursework undertaken · not completed." },
  },
  {
    id: "research",
    title: { es: "Investigación aplicada", en: "Applied research" },
    body: {
      es: "Más de seis años de experiencia en investigación aplicada a instrumentos de financiamiento alternativo para gobiernos locales.",
      en: "More than six years of applied research experience in alternative financing instruments for local governments.",
    },
    detail: { es: "Línea de trabajo: bonos y fideicomisos municipales. Con becas y subsidios de investigación.", en: "Focus: municipal bonds and trusts. Supported by research scholarships and grants." },
  },
  {
    id: "systems",
    title: { es: "Análisis funcional, procesos y sistemas", en: "Functional analysis, processes and systems" },
    body: {
      es: "Formación en análisis funcional, procesos y sistemas, con profundización en testing.",
      en: "Training in functional analysis, processes and systems, with further study in testing.",
    },
    detail: { es: "Programación 1, Programación 2 y Python.", en: "Programming 1, Programming 2 and Python." },
  },
  {
    id: "planning",
    title: { es: "Planeamiento y diseño", en: "Planning and design" },
    body: {
      es: "Planeamiento estratégico, diseño de información y análisis institucional y socioorganizacional.",
      en: "Strategic planning, information design, and institutional and organizational analysis.",
    },
    detail: {
      es: "Diseño, formulación, monitoreo y evaluación de proyectos.",
      en: "Project design, formulation, monitoring and evaluation.",
    },
  },
];

export default function EducationOverview({ lang }: { lang: Lang }) {
  return (
    <div className="education-overview">
      {education.map(item => (
        <article className="education-card" key={item.id}>
          <h3>{item.title[lang]}</h3>
          <p>{item.body[lang]}</p>
          <p className="education-card-detail">{item.detail[lang]}</p>
        </article>
      ))}
    </div>
  );
}
