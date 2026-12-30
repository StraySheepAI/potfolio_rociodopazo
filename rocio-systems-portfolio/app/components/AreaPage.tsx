"use client";
import Link from "next/link";
import { useState } from "react";
import { usePortfolioExperience } from "./PortfolioExperience";
import { ChapterHeading } from "./PortfolioWelcome";
import s from "./project-map.module.css";
import a from "./area-evidence.module.css";

type Lang = "es" | "en";
type Copy = { es: string; en: string };
type EvidenceLink = { href: string; label: Copy };
type Capacity = {
  id: string;
  title: Copy;
  subtitle: Copy;
  example: Copy;
  evidence: Copy;
  tone: string;
  links: EvidenceLink[];
  media?: {src:string;caption:Copy};
};
type Area = { kick: Copy; h1: Copy; lead: Copy; capacities: Capacity[] };
const tr = (es: string, en: string): Copy => ({ es, en });
const link = (href: string, es: string, en: string): EvidenceLink => ({ href, label: tr(es, en) });
const areas: Record<"cambio" | "tecnologia" | "comcap", Area> = {
  cambio: {
    kick: tr("Cambio organizacional", "Organizational change"),
    h1: tr("De la forma de trabajar al cambio que se sostiene", "From how work happens to change that lasts"),
    lead: tr("Primero miro cómo se trabaja hoy. Después diseño la transformación con los recursos, las herramientas y las capacidades de cada organización.", "I look at how work happens today, then design transformation around each organization's resources, tools and capabilities."),
    capacities: [
      {
        id: "architecture", title: tr("Arquitectura y gobernanza", "Architecture and governance"),
        subtitle: tr("Hacer visible el trabajo para poder decidir.", "Make work visible so decisions can be made."),
        example: tr("Grupo OMINT", "Grupo OMINT"),
        evidence: tr("Reconfiguré el gobierno del delivery con herramientas existentes, diferenciando evolución y soporte. El sistema permitió escalar de 5 a 25+ iniciativas simultáneas con un incremento mínimo de recursos. Redistribuí capacidad sin ampliar la dotación interna y sumamos algunas horas de análisis funcional en proveedores.", "I reconfigured delivery governance using existing tools, distinguishing product evolution from support. The system enabled scaling from 5 to 25+ concurrent initiatives with minimal additional resources. I redistributed capacity without increasing internal headcount; we added some functional analysis hours with vendors."),
        tone: "#B98AE0", links: [link("/casos#case-governance", "Ver caso de gobernanza →", "See governance case →")],
      },
      {
        id: "process", title: tr("Reingeniería de procesos", "Process reengineering"),
        subtitle: tr("Rediseñar el sistema antes de automatizar.", "Redesign the system before automating."),
        example: tr("Grupo OMINT · CRM", "Grupo OMINT · CRM"),
        evidence: tr("Conduje el rediseño incremental de un flujo crítico de CRM e integración con el core: pasó de 48 a 24 pasos, con validación de usuarios.", "I led incremental redesign of a critical CRM workflow and integration with the core system: it went from 48 to 24 steps, with user validation."),
        tone: "#c9ae78", links: [link("/casos#case-crm", "Ver caso de reingeniería →", "See reengineering case →"), link("/proyectos?case=dash", "Ver transformación operativa (caso anonimizado) →", "See operational transformation (anonymized case) →")],
      },
      {
        id: "adoption", title: tr("Liderazgo, cambio y adopción", "Leadership, change and adoption"),
        subtitle: tr("Dejar capacidad para que el cambio continúe.", "Build capability so change can continue."),
        example: tr("Arbusta · RD Consulting / The Knowing Agency", "Arbusta · RD Consulting / The Knowing Agency"),
        evidence: tr("En Arbusta, desarrollé cinco líderes desde roles técnicos. Para The Knowing Agency diseñé e implementé el sistema operativo en Attio y capacité al equipo para usarlo.", "At Arbusta I developed five leaders from technical roles. For The Knowing Agency I designed and implemented the operating system in Attio and trained the team to use it."),
        tone: "#E3A7BC", links: [link("/casos#case-arbusta", "Ver caso de liderazgo →", "See leadership case →"), link("/casos#case-knowing", "Ver caso de adopción →", "See adoption case →")],
      },
    ],
  },
  tecnologia: {
    kick: tr("Tecnología e IA", "Technology & AI"),
    h1: tr("De trabajo repetitivo a sistemas operables", "From repetitive work to operational systems"),
    lead: tr("La tecnología es un medio, nunca un fin. Distingo qué ya funciona, qué estoy probando y qué corresponde a una arquitectura en desarrollo.", "Technology is a means, never an end. I distinguish what already works, what I am testing and what is part of an architecture in development."),
    capacities: [
      {
        id: "working", title: tr("En uso", "In use"),
        subtitle: tr("Automatizaciones que ya cumplen una función.", "Automations that already serve a purpose."),
        example: tr("3 despliegues corporativos · Ignis", "3 corporate deployments · Ignis"),
        evidence: tr("En OMINT lideré tres despliegues corporativos: asistente de emergencias y Benchmark 360 desde definición, y automatización documental de Finanzas retomada en testing. En Ignis diseñé flujos híbridos con n8n, Zernio, Groq y Notion: atención, clasificación, validación y devolución de reportes personalizados por WhatsApp, con supervisión humana.", "At OMINT I led three corporate deployments: the emergency assistant and Benchmark 360 from definition, and Finance document automation taken over in testing. In Ignis I designed hybrid workflows using n8n, Zernio, Groq and Notion: support, classification, validation and personalized report delivery via WhatsApp, with human oversight."),
        tone: "#c9ae78", media:{src:"/proyectos/ignis/arquitectura-es.png",caption:tr("Ignis · arquitectura funcional verificada","Ignis · verified functional architecture")}, links: [link("/casos#soluciones-digitales", "Ver los despliegues corporativos →", "See corporate deployments →"), link("/casos#case-ignis", "Ver caso Ignis y evidencia →", "See Ignis case and evidence →")],
      },
      {
        id: "prototype", title: tr("Prototipos y validación", "Prototypes and validation"),
        subtitle: tr("Explorar, probar y validar antes de consolidar.", "Explore, test and validate before consolidating."),
        example: tr("SkillPath Flow", "SkillPath Flow"),
        evidence: tr("Co-creé y lideré el diseño funcional de un prototipo gamificado con IA para observar habilidades blandas. Obtuvo el segundo puesto en AI Weekend San Rafael 2026; continúa en desarrollo.", "I co-created and led functional design of a gamified AI prototype for observing soft skills. It placed second at AI Weekend San Rafael 2026 and remains in development."),
        tone: "#E3A7BC", media:{src:"/proyectos/skillpath.webp",caption:tr("SkillPath Flow · material del prototipo","SkillPath Flow · prototype material")}, links: [link("/proyectos?case=skill", "Ver prototipo y premio →", "See prototype and award →")],
      },
      {
        id: "design", title: tr("Arquitectura en desarrollo", "Architecture in development"),
        subtitle: tr("Orquestar herramientas, decisiones y tareas.", "Orchestrate tools, decisions and tasks."),
        example: tr("MPA Flow · Visión System", "MPA Flow · Vision System"),
        evidence: tr("Primeras automatizaciones en uso y tablero de coordinación en vista previa validada. La integración de datos vivos y la arquitectura completa siguen en desarrollo.", "Initial automations in use and a validated coordination dashboard preview. Live data integration and the complete architecture remain in development."),
        tone: "#B98AE0", links: [link("/casos#case-system", "Ver arquitectura y etapa real →", "See architecture and current stage →")],
      },
    ],
  },
  comcap: {
    kick: tr("Comunicación y capacitación", "Communication & training"),
    h1: tr("Hacer comprensible. Hacer participar.", "Make it understandable. Make people take part."),
    lead: tr("Estrategia, comunicación y capacitación atraviesan todo lo que hago: para que un cambio se entienda, se adopte y deje capacidad instalada.", "Strategy, communication and training run through everything I do: so change is understood, adopted and leaves lasting capability."),
    capacities: [
      {
        id: "communication", title: tr("Estrategia y comunicación", "Strategy and communication"),
        subtitle: tr("Traducir ideas en experiencias claras.", "Translate ideas into clear experiences."),
        example: tr("Comunicación aplicada y Flow Potentia", "Applied communication and Flow Potentia"),
        evidence: tr("Diseño estrategias, contenidos y formas de expresión según la audiencia, el contexto y lo que necesita suceder.", "I design strategies, content and forms of expression around the audience, context and intended outcome."),
        tone: "#c9ae78", links: [link("/comunicacion", "Ver comunicación y experiencias →", "See communication and experiences →")],
      },
      {
        id: "training", title: tr("Capacitación y adopción", "Training and adoption"),
        subtitle: tr("Convertir aprendizaje en capacidad de actuar.", "Turn learning into the ability to act."),
        example: tr("Formación institucional y empresarial", "Institutional and corporate learning"),
        evidence: tr("Diseñé programas de capacitación, materiales y experiencias de aprendizaje. En organizaciones facilité la adopción de Attio, Scrum y Jira con práctica situada.", "I designed training programs, materials and learning experiences. In organizations I facilitated adoption of Attio, Scrum and Jira through situated practice."),
        tone: "#E3A7BC", links: [link("/capacitacion", "Ver capacitación y evidencia →", "See training and evidence →")],
      },
    ],
  },
};

function localizedHref(href: string, lang: Lang) {
  const [path, fragment] = href.split("#");
  return path + (path.includes("?") ? "&" : "?") + "lang=" + lang + (fragment ? "#" + fragment : "");
}

export default function AreaPage({ area }: { area: "cambio" | "tecnologia" | "comcap" }) {
  const { lang: l } = usePortfolioExperience();
  const lang: Lang = l === "en" ? "en" : "es";
  const A = areas[area];
  const [current, setCurrent] = useState(A.capacities[0].id);
  const p = A.capacities.find(x => x.id === current) || A.capacities[0];
  return (
    <main className={s.wrap}>
      <header>
        <ChapterHeading lang={lang}>
          <p className={s.kick}>{A.kick[lang]}</p>
          <h1 className={s.h1}>{A.h1[lang]}</h1>
          <p className={s.lead}>{A.lead[lang]}</p>
        </ChapterHeading>
      </header>
      <section className={`${a.area} rd-reading-light rd-area-reading`} aria-labelledby="area-capacity-title">
        <h2 id="area-capacity-title" className={a.sectionTitle}>{area === "tecnologia" ? tr("Soluciones por etapa", "Solutions by stage")[lang] : tr("Capacidades en acción", "Capabilities in action")[lang]}</h2>
        <div className={`${s.stage} ${a.stage}`}>
          {area === "comcap" ? A.capacities.map(x => (
            <article key={x.id} className={`${s.panel} ${a.panel}`} style={{ ["--bar" as any]: x.tone }}>
              <div className={s.tags}><span className={s.tag} style={{ color: x.tone }}>{x.title[lang]}</span></div>
              <h3 className={a.example}>{x.example[lang]}</h3>
              <div className={s.steps}><p>{x.evidence[lang]}</p></div>
              <div className={a.evidenceLinks}>
                {x.links.map(k => <Link key={k.href} href={localizedHref(k.href, lang)}>{k.label[lang]}</Link>)}
              </div>
            </article>
          )) : <>
          <div className={s.cards}>
            {A.capacities.map((x, i) => (
              <button key={x.id} type="button" className={s.card} aria-pressed={current === x.id} onClick={() => setCurrent(x.id)}>
                <i aria-hidden="true" style={{ background: x.tone }}>{String(i+1).padStart(2,"0")}</i>
                <span><b>{x.title[lang]}</b><small>{x.subtitle[lang]}</small></span>
              </button>
            ))}
          </div>
          <article className={`${s.panel} ${a.panel}`} style={{ ["--bar" as any]: p.tone }} aria-live="polite">
            <div key={p.id} className={s.fade}>
              <div className={s.tags}><span className={s.tag} style={{ color: p.tone }}>{p.title[lang]}</span></div>
              <h3 className={a.example}>{p.example[lang]}</h3>
              <div className={s.steps}><p>{p.evidence[lang]}</p></div>{p.media&&<figure className={a.demo}><img src={p.id==="working"?`/proyectos/ignis/arquitectura-${lang}.png`:p.media.src} alt={p.media.caption[lang]} loading="lazy"/><figcaption>{p.media.caption[lang]}</figcaption></figure>}
              <div className={a.evidenceLinks}>
                {p.links.map(x => <Link key={x.href} href={localizedHref(x.href, lang)}>{x.label[lang]}</Link>)}
              </div>
            </div>
          </article>
          </>}
        </div>
        <nav className={a.more} aria-label={tr("Otras vías de exploración", "Other ways to explore")[lang]}>
          <Link className={s.maplink} href={localizedHref("/casos",lang)}>{tr("Casos y evidencias →", "Cases and evidence →")[lang]}</Link>
          {area === "tecnologia" && <Link className={s.maplink} href={localizedHref("/casos#soluciones-digitales",lang)}>{tr("Catálogo de soluciones digitales →", "Digital solutions catalogue →")[lang]}</Link>}
          <Link className={s.maplink} href={localizedHref("/proyectos",lang)}>{tr("Explorar el mapa de proyectos →", "Explore the project map →")[lang]}</Link>
        </nav>
      </section>
    </main>
  );
}
