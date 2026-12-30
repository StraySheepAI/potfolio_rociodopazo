"use client";
import { SectionOpening, TrainingPhotosLabel } from "../components/SectionOpening";
import LocalizedContent from "../components/LocalizedContent";
import Link from "next/link";
import ExperiencePath from "../components/ExperiencePath";
import { usePortfolioExperience } from "../components/PortfolioExperience";
import storyStyles from "../comunicacion/stories.module.css";

const teachingAreas = [
  ["01", "IA aplicada al trabajo", "ChatGPT, Claude, Gemini y Copilot para investigar, redactar, analizar y automatizar con criterio.", "Prompt engineering · Uso responsable · Flujos de trabajo"],
  ["02", "Adopción de herramientas", "Acompaño la incorporación de nuevas herramientas conectándolas con procesos reales y decisiones cotidianas.", "Onboarding · Práctica situada · Transferencia"],
  ["03", "Comunicación y facilitación", "Diseño conversaciones y experiencias para que equipos comprendan, practiquen y sostengan el cambio.", "Workshops · Quizzes · Simulaciones"],
];

const experiences = [
  {label:"ICAP · Cámara de Diputados",title:{es:"De asignatura a programa de aprendizaje",en:"From a course to a learning program"},context:{es:"Una asignatura de una diplomatura que requería integrar contenidos, docentes y condiciones de dictado.",en:"A diploma course that required integrating content, teaching staff and delivery conditions."},decision:{es:"Diseñé el programa de Comisiones Legislativas, conformé el equipo docente, administré el presupuesto y coordiné e impartí clases.",en:"I designed the Legislative Committees course, assembled the teaching team, managed the budget, coordinated delivery and taught classes."},evidence:{es:"Dictado y coordinación académica documentados.",en:"Documented teaching and academic coordination."},image:"/portfolio-icap-clase.webp",alt:{es:"ICAP · experiencia de dictado de clases",en:"ICAP · classroom teaching experience"},href:"/recorrido#cases"},
  {label:"GCBA · TAD",title:{es:"De ingreso a práctica en soporte y testing",en:"From onboarding to support and testing practice"},context:{es:"Nuevos integrantes de la mesa de ayuda de nivel 2 necesitaban comprender el flujo de soporte y testing.",en:"New members of the level-two help desk needed to understand support and testing workflows."},decision:{es:"Me hice cargo de acompañar los ingresos y entrenar los perfiles junior de soporte y testing en el contexto del trabajo.",en:"I was responsible for onboarding new hires and training junior support and testing staff in their work context."},evidence:{es:"Capacitación y acompañamiento de nuevos integrantes, con registro de archivo personal.",en:"Training and onboarding new team members, documented in a personal archive photograph."},image:"/portfolio-gcba-tad-nuevos-ingresos.webp",alt:{es:"TAD · capacitación de nuevos integrantes",en:"TAD · training new team members"},href:"/casos#case-public"},
  {label:"RD Consulting · The Knowing Agency",title:{es:"De conocer Attio a aprender en el flujo real",en:"From knowing Attio to learning in the actual workflow"},context:{es:"Un equipo que debía incorporar una nueva arquitectura de CRM y gestión de proyectos.",en:"A team adopting a new CRM and project management architecture."},decision:{es:"Diseñé y entregué documentación, material y capacitación online de Attio y sus funciones de IA, vinculada a sus procesos.",en:"I developed and delivered documentation, learning materials and online training on Attio and its AI features, connected to the team's processes."},evidence:{es:"Capacitación realizada y material entregado, dentro del caso de implementación en Attio.",en:"Training delivered and learning materials provided within the Attio implementation case."},image:"/logos/attio.svg",alt:{es:"Logo de Attio",en:"Attio logo"},href:"/casos#case-knowing"},
] as const;

const proofPoints = [
  ["19+", "años de trayectoria"],
  ["Universidad", "docencia e investigación"],
  ["Cámara", "diseño de programa y equipo docente"],
  ["Top 10", "Prompt Engineering"],
  ["2.º", "premio AI Weekend"],
];

const teachingMethod = [
  ["01", "Observar", "Parto del contexto, la experiencia previa y la fricción real que necesita resolverse."],
  ["02", "Practicar", "Convierto los conceptos en decisiones, escenarios y conversaciones que se pueden ensayar."],
  ["03", "Transferir", "Dejo materiales, criterios y mediciones para que la capacidad siga funcionando después."],
];

const designedExperiences = [
  ["Aprendizaje gamificado", "ScrumFlix MPA", "Entrenamiento PSM I convertido en experiencia: niveles progresivos, feedback contextual y microplan de refuerzo."],
  ["Diseño instruccional", "PSM I Trainer", "Un recorrido de práctica con dailys vivenciales, retrospectivas y refuerzo por concepto para transformar contenidos en criterio."],
];

const tools = [
  ["Quizzes diagnósticos", "Muestran qué sabe cada persona antes de empezar y qué conviene reforzar."],
  ["Escenarios de decisión", "Situaciones reales del trabajo en las que hay que elegir qué hacer y ver qué pasa después."],
  ["Simulaciones y role play", "Practicar una tarea o una conversación en un entorno seguro, antes de hacerla de verdad."],
  ["Microlearning", "Piezas cortas para repasar un concepto o un paso en pocos minutos, justo cuando se necesita."],
  ["Mapas de progreso", "Un recorrido por niveles que muestra dónde está cada persona y qué le falta."],
  ["Medición de adopción", "Indicadores simples para saber si la herramienta se sigue usando después de la capacitación."],
];

export default function CapacitacionPage() {
  const {lang}=usePortfolioExperience(); const en=lang==="en";
  return <LocalizedContent><main className="training-page">

    <header className="training-hero"><div className="training-hero-copy"><p className="section-kicker">Capacitación · IA aplicada · Facilitación</p><SectionOpening section="training"/><div className="training-actions"><Link className="button primary" href="#contacto">Conversemos sobre tu capacitación</Link><Link className="button secondary" href="#fotos-capacitacion"><TrainingPhotosLabel/></Link><Link className="button secondary" href="/">Volver al inicio</Link></div></div><figure className="training-portrait"><img src="/assets/training/facilitacion-pizarron.jpg" alt="Rocío Dopazo facilitando una capacitación frente a un pizarrón"/><figcaption>Facilitación · Aprendizaje aplicado</figcaption></figure></header>
    <section className="training-stats" aria-label="Trayectoria y credenciales">{proofPoints.map(([value,label])=><div key={value}><strong>{value}</strong><span>{label}</span></div>)}</section>
    <ExperiencePath kind="learning"/>
    <section className="training-intro"><p className="section-kicker">Qué puedo enseñar</p><h2>La formación es parte de la transformación, no una actividad separada.</h2><p>Antes de enseñar, observo qué necesita entender cada persona, dónde aparece la fricción y qué decisiones tiene que poder tomar después. Cada experiencia combina marco conceptual, práctica situada, feedback y una forma concreta de medir el avance.</p><p className="training-credentials">Formación y credenciales: certificaciones en IA aplicada · Claude 101 · Top 10 en Prompt Engineering.</p></section>
    <section className="training-method"><div className="training-section-heading"><div><p className="section-kicker">Cómo enseño</p><h2>Diseñar sistemas de trabajo. Construir capacidades.</h2></div><p>Diseño programas, currículas y talleres; preparo guías, documentos y procesos para que el equipo construya criterio y autonomía en su trabajo.</p></div><div id="fotos-capacitacion" style={{scrollMarginTop:150}} className="training-photo-strip" aria-label="Registro de experiencias de capacitación"><figure><img src="/assets/training/aula-computacion.jpg" alt="Participantes durante una capacitación con computadoras"/><figcaption>Aprendizaje en contexto digital</figcaption></figure><figure><img src="/assets/training/grupo-capacitacion.jpg" alt="Grupo al cierre de una capacitación"/><figcaption>Trabajo con equipos</figcaption></figure></div><div className="training-method-grid">{teachingMethod.map(([code,title,text])=><article key={code}><span>{code}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="training-pillars">{teachingAreas.map(([code,title,text,tags])=><article className="training-pillar" key={code}><span className="training-number">{code}</span><h3>{title}</h3><p>{text}</p><p className="training-tags">{tags}</p></article>)}</section>
    <section className="training-experiences"><div className="training-section-heading"><div><p className="section-kicker">{en?"Learning delivered":"Capacitación realizada"}</p><h2>{en?"Learning you can connect to real work.":"Aprendizaje conectado con trabajo real."}</h2></div><p>{en?"Three documented contexts: academic coordination, onboarding and technology adoption.":"Tres contextos documentados: coordinación académica, incorporación de personas y adopción tecnológica."}</p></div><div className={`training-experience-grid ${storyStyles.trainingStories}`}>{experiences.map(story=><article className="training-experience" key={story.label}><span>{story.label}</span><h3>{story.title[lang]}</h3><p><strong>{en?"Context":"Contexto"}: </strong>{story.context[lang]}</p><p><strong>{en?"Decision":"Decisión"}: </strong>{story.decision[lang]}</p><p><strong>{en?"Evidence":"Evidencia"}: </strong>{story.evidence[lang]}</p><div className={`training-photo-strip ${storyStyles.storyImages}`}><figure><img src={story.image} loading="lazy" alt={story.alt[lang]} style={story.image.endsWith(".svg")?{objectFit:"contain",height:84,width:"100%"}:undefined}/><figcaption>{story.alt[lang]}</figcaption></figure></div><Link href={story.href}>{en?"Explore case →":"Explorar caso →"}</Link></article>)}</div><p>{en?"My experience also includes academic teaching and research at UNQ, institutional training design, and group training in agility, Scrum and Jira at Grupo OMINT and Arbusta.":"Mi trayectoria también incluye docencia e investigación en la UNQ, diseño de capacitación institucional y formaciones grupales en agilidad, Scrum y Jira en Grupo OMINT y Arbusta."} <Link href="/recorrido">{en?"Explore my career →":"Explorar mi recorrido →"}</Link></p></section>
    <section className="training-designed"><div className="training-section-heading"><div><p className="section-kicker">{en?"Learning products designed":"Productos de aprendizaje diseñados"}</p><h2>{en?"Learning by doing.":"Aprender haciendo."}</h2></div><p>{en?"Designed digital learning experiences; separate from the training I delivered above.":"Experiencias digitales de aprendizaje diseñadas, distintas de las capacitaciones realizadas que se muestran arriba."}</p></div><div className="training-experience-grid">{designedExperiences.map(([label,title,text])=><article className="training-experience" key={title}><span>{label}</span><h3>{title}</h3><p>{text}</p></article>)}</div><Link href="/proyectos">{en?"Explore learning projects →":"Explorar proyectos de aprendizaje →"}</Link></section>
    <section className="training-tools"><p className="section-kicker">Herramientas de aprendizaje</p><h2>La capacitación también puede ser una experiencia.</h2><p className="training-tools-lead">Elijo el formato según el objetivo: comprender, practicar, transferir o medir.</p><div className="training-tools-grid">{tools.map(([tool,text],index)=><article className="training-tool" key={tool}><span>0{index+1}</span><h3>{tool}</h3><p>{text}</p></article>)}</div></section>
    <section className="training-proof rd-reading-light rd-proof-reading"><div><p className="section-kicker">Lo que queda después</p><h2>Una experiencia útil se nota cuando la organización puede continuar sin vos.</h2></div><ul><li><strong>Claridad</strong><span>Las personas pueden explicar qué están haciendo y para qué.</span></li><li><strong>Práctica</strong><span>El conocimiento se convierte en decisiones y comportamientos observables.</span></li><li><strong>Capacidad</strong><span>Quedan materiales, criterios y rituales para sostener y replicar lo aprendido.</span></li></ul></section>
    <section id="contacto" className="training-contact"><div><p className="section-kicker">Hablemos</p><h2>¿Buscás una facilitadora para una capacitación o un proceso de adopción?</h2></div><div><p>Podemos conversar sobre el contexto, las personas y el resultado que necesitás construir.</p><a href="mailto:rc@rociodopazo.com">rc@rociodopazo.com</a><Link className="button primary" href="#contacto">Conversemos sobre tu capacitación</Link></div></section>
    <footer className="training-footer"><p>Rocío Dopazo · Transformación, aprendizaje y sistemas</p><Link href="#contacto">Conversemos sobre tu capacitación ↗</Link></footer>
  </main></LocalizedContent>;
}
