import {portfolioText} from "./portfolio-language";
type Lang = "es" | "en";
type Course = {
  name: string;
  provider: string;
  date: string;
  issued: { es: string; en: string };
  expires?: { date: string; es: string; en: string };
};

const groups: { id: string; title: { es: string; en: string }; courses: Course[] }[] = [
  {
    id: "innovation-design",
    title: { es: "Innovación, diseño y transformación", en: "Innovation, design and transformation" },
    courses: [
      { name: "Design Thinking", provider: "EducacionIT", date: "2019-12", issued: { es: "Diciembre de 2019", en: "December 2019" } },
      { name: "Introducción a UX", provider: "EducacionIT", date: "2019-10", issued: { es: "Octubre de 2019", en: "October 2019" } },
      { name: "Introducción a la Transformación Digital", provider: "EducacionIT", date: "2022-04", issued: { es: "Abril de 2022", en: "April 2022" } },
    ],
  },
  {
    id: "data",
    title: { es: "Tecnología y datos", en: "Technology and data" },
    courses: [
      { name: "Introducción a Bases de Datos y SQL", provider: "EducacionIT", date: "2018-09", issued: { es: "Septiembre de 2018", en: "September 2018" } },
    ],
  },
  {
    id: "ai",
    title: { es: "IA aplicada, agentes y flujos de trabajo", en: "Applied AI, agents and workflows" },
    courses: [
      { name: "Scope AI Solutions", provider: "OpenAI Academy · OpenAI", date: "2026-09", issued: { es: "Septiembre de 2026", en: "September 2026" }, expires: { date: "2027-03", es: "Vigencia hasta marzo de 2027", en: "Valid through March 2027" } },
      { name: "Agents and Workflows", provider: "OpenAI Academy · OpenAI", date: "2026-09", issued: { es: "Septiembre de 2026", en: "September 2026" }, expires: { date: "2027-03", es: "Vigencia hasta marzo de 2027", en: "Valid through March 2027" } },
      { name: "Claude 101", provider: "Claude Academy · Anthropic", date: "2026-08", issued: { es: "Agosto de 2026", en: "August 2026" } },
      { name: "Introduction to Claude Cowork", provider: "Claude Academy · Anthropic", date: "2026-09", issued: { es: "Septiembre de 2026", en: "September 2026" } },
      { name: "Claude Code 101", provider: "Claude Academy · Anthropic", date: "2026-09", issued: { es: "Septiembre de 2026", en: "September 2026" } },
      { name: "AI Fluency: Framework & Foundations", provider: "Claude Academy · Anthropic", date: "2026-09", issued: { es: "Septiembre de 2026", en: "September 2026" } },
    ],
  },
];

export default function TrainingCourses({ lang }: { lang: Lang }) {
  return (
    <section className="course-catalog" aria-label={lang === "es" ? "Cursos y formaciones complementarias" : "Courses and additional training"}>
      <h3>{lang === "es" ? "Cursos y formaciones complementarias" : "Courses and additional training"}</h3>
      <p>{lang === "es" ? "Un recorrido que conecta diseño, experiencia de usuario y transformación digital con datos, inteligencia artificial, agentes y flujos de trabajo." : "A learning journey connecting design, user experience and digital transformation with data, artificial intelligence, agents and workflows."}</p>
      <details className="training-photo-evidence"><summary>{lang === "es" ? "Ver registro de formación · Design Thinking, 2019" : "View training record · Design Thinking, 2019"}</summary><figure><img src="/archive/rocio-design-thinking-2019.jpg" alt={lang === "es" ? "Rocío Dopazo con su certificado de Design Thinking de EducacionIT" : "Rocío Dopazo holding her EducacionIT Design Thinking certificate"} width="3000" height="5333" loading="lazy"/><figcaption>Design Thinking · EducacionIT · 18 {lang === "es" ? "horas" : "hours"} · 2019</figcaption></figure></details>
      <div className="credential-groups">
        {groups.map(group => (
          <section className="credential-group" key={group.id}>
            <h4>{group.title[lang]}</h4>
            <ul>
              {group.courses.map(course => (
                <li key={course.name}>
                  <strong>{portfolioText(course.name,lang)}</strong>
                  <span>{course.provider}</span>
                  <time dateTime={course.date}>{course.issued[lang]}</time>
                  {course.expires && <time className="credential-expiry" dateTime={course.expires.date}>{course.expires[lang]}</time>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
