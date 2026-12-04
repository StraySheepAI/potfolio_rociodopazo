"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { JourneySoundControl } from "./PortfolioExperience";
import JourneyConstellation from "./JourneyConstellation";
import sourceCases from "./journey-cases.json";
import s from "./journey.module.css";

type Lang = "es" | "en";
type Copy = { es: string; en: string };
type Stop = {
  id: string; org: string; period: string; verb: Copy; title: Copy;
  before: Copy; decision: Copy; legacy: Copy; proof: Copy;
  nodes: { es: string[]; en: string[] };
};
const stops: Stop[] = [
  { id: "licences", org: "Municipalidad de Quilmes", period: "Origen · Gestión pública", verb: { es: "Comprender", en: "Understand" }, title: { es: "La información tenía que servirle a alguien.", en: "Information had to be useful to someone." },
    before: { es: "Había expedientes y fallos judiciales. Faltaba conectar esa información con las personas que necesitaban recuperar su licencia.", en: "Case files and court rulings existed. What was missing was a connection to the people who needed to recover their licences." },
    decision: { es: "Investigué los casos, busqué apoyo especializado y organicé una oficina de seguimiento con una base en Access. Después traduje las condiciones de cada fallo a una conversación comprensible.", en: "I investigated cases, sought specialist support and organized a follow-up office with an Access database. I then translated each ruling's conditions into an understandable conversation." },
    legacy: { es: "Seguimiento de expedientes y comunicación personalizada: información con la que una persona podía entender qué hacer.", en: "Case tracking and personal communication: information people could use to understand what to do." },
    proof: { es: "Oficina de seguimiento + base de casos", en: "Follow-up office + case database" }, nodes: { es: ["Personas", "Fallos", "Expedientes", "Información clara"], en: ["People", "Rulings", "Case files", "Clear information"] } },
  { id: "quilmes", org: "Quilmes Emplea", period: "Diseño institucional", verb: { es: "Reconfigurar", en: "Reconfigure" }, title: { es: "Lo que iba a cerrarse podía tener otro futuro.", en: "What was facing closure could have another future." },
    before: { es: "Un cambio de gestión puso en riesgo una unidad y sus recursos. Al mismo tiempo, la formación en oficios necesitaba conectarse con el empleo local.", en: "A change in administration put a unit and its resources at risk. At the same time, vocational training needed a connection to local employment." },
    decision: { es: "Conecté las dos necesidades. Diseñé y puse en marcha Quilmes Emplea con el personal, el espacio y los recursos existentes; organicé los flujos y capacité al equipo.", en: "I connected the two needs. I designed and launched Quilmes Emplea with existing staff, space and resources, organized workflows and trained the team." },
    legacy: { es: "Una unidad organizacional y un servicio de empleo puestos en funcionamiento sin gasto adicional en su creación.", en: "An organizational unit and employment service launched without additional spending at creation." },
    proof: { es: "Unidad + programa + flujos de trabajo", en: "Unit + program + workflows" }, nodes: { es: ["Formación", "Empresas", "Recursos", "Servicio de empleo"], en: ["Training", "Employers", "Resources", "Employment service"] } },
  { id: "support", org: "GCBA · TAD", period: "2016–2018 · Digitalización", verb: { es: "Articular", en: "Connect" }, title: { es: "Digitalizar también era cambiar cómo se trabajaba.", en: "Digitizing also meant changing how work happened." },
    before: { es: "Las derivaciones saturaban el segundo nivel de soporte. Resolver cada incidencia requería mirar personas, reglas y dependencias más allá del software.", en: "Escalations overloaded second-level support. Resolving incidents required looking at people, rules and dependencies beyond software." },
    decision: { es: "Investigué qué no podía resolver el primer nivel, reorganicé la articulación entre los tres niveles y diseñé herramientas de clasificación. Incorporé prácticas ágiles y entrené a nuevos integrantes.", en: "I investigated what first-level support could not resolve, reorganized coordination across all three levels and designed triage tools. I introduced Agile practices and trained new team members." },
    legacy: { es: "Un flujo de soporte con mejores criterios de derivación y capacidades de análisis, testing y acompañamiento.", en: "A support workflow with better escalation criteria and capabilities in analysis, testing and onboarding." },
    proof: { es: "300+ trámites implementados en la iniciativa", en: "300+ electronic procedures delivered by the initiative" }, nodes: { es: ["Nivel 1", "Nivel 2", "Nivel 3", "Flujo de soporte"], en: ["Level 1", "Level 2", "Level 3", "Support flow"] } },
  { id: "people", org: "Arbusta", period: "2018–2019 · Liderazgo", verb: { es: "Desarrollar", en: "Develop" }, title: { es: "El delivery mejoraba cuando el equipo podía decidir.", en: "Delivery improved when teams could make decisions." },
    before: { es: "Había cuentas en riesgo y conocimiento técnico. Faltaban un sistema de testing compartido y criterios para trabajar con mayor autonomía.", en: "Accounts were at risk and technical knowledge was present. What was missing was a shared testing system and criteria for greater autonomy." },
    decision: { es: "Hice visible el trabajo con tableros, construí checklists por proyecto e integré microcapacitaciones a la práctica. Acompañé a referentes técnicos para que pudieran liderar.", en: "I made work visible through boards, built project-specific checklists and embedded microlearning into practice. I supported technical specialists in becoming leaders." },
    legacy: { es: "Un sistema de testing, líderes desarrollados y equipos con herramientas para ejercer criterio en el trabajo cotidiano.", en: "A testing system, developed leaders and teams equipped to exercise judgment in everyday work." },
    proof: { es: "2 cuentas recuperadas · 5 líderes desarrollados", en: "2 accounts recovered · 5 leaders developed" }, nodes: { es: ["Equipos", "Clientes", "Criterios", "Autonomía"], en: ["Teams", "Clients", "Criteria", "Autonomy"] } },
  { id: "delivery", org: "Grupo OMINT", period: "2019–2026 · IT Delivery", verb: { es: "Escalar", en: "Scale" }, title: { es: "Crecer exigía distribuir la capacidad de coordinar.", en: "Growth required sharing the ability to coordinate." },
    before: { es: "Iniciativas, equipos y proveedores compartían prioridades y dependencias. La información y las decisiones necesitaban circular con menos intervención constante.", en: "Initiatives, teams and vendors shared priorities and dependencies. Information and decisions needed to flow with less constant intervention." },
    decision: { es: "Diseñé e institucionalicé el lifecycle y la gobernanza del delivery en Jira. Definí recorridos, distribuí responsabilidades y capacité a stakeholders para actualizar y usar la información con autonomía.", en: "I designed and institutionalized the delivery lifecycle and governance in Jira. I defined workflows, distributed responsibilities and trained stakeholders to update and use information independently." },
    legacy: { es: "Una operación más madura: prioridades, responsabilidades y flujos visibles para coordinar el delivery a escala.", en: "A more mature operation: visible priorities, responsibilities and workflows for coordinating delivery at scale." },
    proof: { es: "25+ iniciativas · 5 proveedores · 40+ stakeholders", en: "25+ initiatives · 5 vendors · 40+ stakeholders" }, nodes: { es: ["Prioridades", "Equipos", "Proveedores", "Gobernanza"], en: ["Priorities", "Teams", "Vendors", "Governance"] } },
  { id: "architecture", org: "RD Consulting", period: "2026 · Práctica propia", verb: { es: "Integrar", en: "Integrate" }, title: { es: "La estrategia necesita una forma de operar.", en: "Strategy needs a way to operate." },
    before: { es: "Una reorganización de agencia necesitaba convertirse en trabajo cotidiano: etapas, decisiones y seguimiento que los project managers pudieran utilizar.", en: "An agency reorganization needed to become everyday work: stages, decisions and tracking that project managers could use." },
    decision: { es: "Trabajé con la fundadora de The Knowing Agency para comprender la operación y diseñé la arquitectura de decisión y seguimiento en Attio, junto con herramientas digitales para marketing.", en: "I worked with The Knowing Agency's founder to understand operations and designed decision and tracking architecture in Attio, alongside digital tools for marketing." },
    legacy: { es: "Pipelines, etapas y unidades de trabajo visibles: una base operativa para los PM y herramientas para apoyar el posicionamiento de productos.", en: "Visible pipelines, stages and work units: an operational foundation for PMs and tools to support product positioning." },
    proof: { es: "Caso · The Knowing Agency", en: "Case · The Knowing Agency" }, nodes: { es: ["Estrategia", "Personas", "Herramientas", "Operación"], en: ["Strategy", "People", "Tools", "Operations"] } },
];

export default function SystemsJourney({ lang, mode, onModeChange, onSound, deferCaseDetails = false }: { deferCaseDetails?: boolean; lang: Lang; mode: "read" | "explore"; onModeChange: (mode: "read" | "explore") => void; onSound: (index: number) => void }) {
  const [active, setActive] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(!deferCaseDetails);
  const [phase, setPhase] = useState(0);
  const [linked, setLinked] = useState<number[]>([]);
  const [nodeDrag, setNodeDrag] = useState<{index:number;x:number;y:number}|null>(null);
  const nodeStart = useRef<{x:number;y:number;moved:boolean}|null>(null);
  const [traced, setTraced] = useState<string[]>([]);
  const current = stops[active];
  const detail = sourceCases.find(c => c.id === current.id)!;
  const t = (copy: Copy) => copy[lang];
  const labels = lang === "es" ? ["El contexto", "Mi decisión", "Lo que quedó"] : ["The context", "My decision", "What remained"];
  function scrollToChapter() { window.requestAnimationFrame(() => document.getElementById("chapter-title")?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })); }
  function select(index: number, scroll = false) { setDetailsOpen(true); setActive(index); setPhase(0); setLinked([]); setNodeDrag(null); onSound(index); if (scroll) scrollToChapter(); }
  function reveal(next: number) { setPhase(next); setLinked(next > 0 ? [0,1,2,3] : []); if (next === 2) setTraced(previous => previous.includes(current.id) ? previous : [...previous, current.id]); onSound(next + active); }
  function connectNode(index: number) {
    const next = linked.includes(index) ? linked : [...linked, index];
    setLinked(next); setPhase(next.length === 4 ? 2 : 1); onSound(index);
    if (next.length === 4) setTraced(previous => previous.includes(current.id) ? previous : [...previous, current.id]);
  }
  function dragNode(event: PointerEvent<HTMLButtonElement>, index: number) {
    if (!nodeStart.current) return;
    const x = event.clientX - nodeStart.current.x, y = event.clientY - nodeStart.current.y;
    if (Math.hypot(x,y) > 5) { nodeStart.current.moved = true; setNodeDrag({index,x,y}); }
  }
  function dropNode(event: PointerEvent<HTMLButtonElement>, index: number) {
    const moved = nodeStart.current?.moved;
    if (moved) {
      const diagram = event.currentTarget.parentElement!.getBoundingClientRect();
      const centerX = diagram.left + diagram.width * .5, centerY = diagram.top + diagram.height * .4722;
      if (Math.hypot(event.clientX-centerX,event.clientY-centerY) < diagram.width*.22) connectNode(index);
    }
    setNodeDrag(null); nodeStart.current = moved ? {x:0,y:0,moved:true} : null;
  }
  return <section id="journey" className={s.journey} aria-labelledby="journey-title">
    <div className={s.heading}>
      <div><p className={s.kicker}>{lang === "es" ? "EL HILO DE MI TRAYECTORIA" : "THE THREAD THROUGH MY CAREER"}</p><h2 id="journey-title">{lang === "es" ? <>Conectar. Transformar.<br/><em>Dejar capacidad.</em></> : <>Connect. Transform.<br/><em>Build capability.</em></>}</h2></div>
      <div className={s.entry}><p>{lang === "es" ? "Distintos contextos. Una capacidad que crece: articular personas, conocimiento y tecnología para que algo nuevo pueda funcionar." : "Different contexts. One growing capability: connecting people, knowledge and technology so something new can work."}</p><div className={s.modes} aria-label={lang === "es" ? "Elegí cómo conocer mi trayectoria" : "Choose how to explore my career"}><button aria-pressed={mode === "read"} onClick={() => onModeChange("read")}>{lang === "es" ? "Leer lo esencial" : "Read the essentials"}</button><button aria-pressed={mode === "explore"} onClick={() => onModeChange("explore")}>{lang === "es" ? "Explorar el mapa" : "Explore the map"}</button></div></div>
    </div>
    {mode === "read" ? <div className={s.essential}>
      <p className={s.lead}>{lang === "es" ? "Empecé conectando información con personas. Aprendí a convertir necesidades en servicios, a desarrollar equipos y a coordinar operaciones tecnológicas. Hoy diseño los sistemas que permiten sostener ese cambio." : "I started by connecting information with people. I learned to turn needs into services, develop teams and coordinate technology operations. Today I design the systems that sustain that change."}</p>
      <div className={s.summaryGrid}>{[
        { title: { es: "Hacer posible", en: "Make it possible" }, text: { es: "En la gestión pública, convertí necesidades en proyectos, servicios y formas de organizar el trabajo.", en: "In public organizations, I turned needs into projects, services and ways of organizing work." }, evidence: { es: "Quilmes Emplea · Reingeniería · TAD", en: "Quilmes Emplea · Process redesign · TAD" }, index: 1 },
        { title: { es: "Hacer crecer", en: "Help it grow" }, text: { es: "En Arbusta, integré aprendizaje, criterios de testing y liderazgo para recuperar el delivery y desarrollar autonomía.", en: "At Arbusta, I brought together learning, testing criteria and leadership to recover delivery and develop autonomy." }, evidence: { es: "2 cuentas recuperadas · 5 líderes", en: "2 accounts recovered · 5 leaders" }, index: 3 },
        { title: { es: "Hacer sostenible", en: "Make it sustainable" }, text: { es: "En OMINT, institucionalicé la gobernanza del delivery. Desde RD Consulting, diseño arquitecturas operativas y soluciones digitales.", en: "At OMINT, I institutionalized delivery governance. Through RD Consulting, I design operating architectures and digital solutions." }, evidence: { es: "25+ iniciativas simultáneas en OMINT", en: "25+ concurrent initiatives at OMINT" }, index: 4 },
      ].map(item => <article key={item.index}><h3>{t(item.title)}</h3><p>{t(item.text)}</p><strong>{t(item.evidence)}</strong><button onClick={() => { select(item.index); onModeChange("explore"); }}>{lang === "es" ? "Investigar este tramo" : "Explore this stage"}</button></article>)}</div>
      <div className={s.quickLinks}><Link href="/cv">{lang === "es" ? "Ver CV y experiencia completa" : "View CV and full experience"}</Link><Link href="/portfolio#cases">{lang === "es" ? "Ir a los casos documentados" : "Go to documented cases"}</Link><JourneySoundControl/></div>
    </div> : <div className={s.explorer}>
      <div className={s.mapTop}><p>{lang === "es" ? "Elegí cualquier estación. Mirá el contexto, descubrí mi decisión y observá qué cambió." : "Choose any station. See the context, discover my decision and observe what changed."}</p><Link href="/cv">{lang === "es" ? "Ir directo al CV" : "Go straight to CV"}</Link><JourneySoundControl/></div>
      <JourneyConstellation stations={stops} active={active} traced={traced} lang={lang} onSelect={index => select(index,true)}/>
      <nav className={s.stationIndex} aria-label={lang === "es" ? "Acceso directo a cada historia" : "Go directly to a story"}>{stops.map((stop,index)=><button key={stop.id} aria-pressed={active===index} onClick={()=>select(index,true)}>{stop.org}{traced.includes(stop.id) && " ✦"}</button>)}</nav>
      {detailsOpen&&<article className={s.chapter} aria-labelledby="chapter-title">
        <div className={s.chapterHead}><p>{current.org} <span>· {lang === "es" ? current.period : ["Origins · Public sector", "Institutional design", "2016–2018 · Digitization", "2018–2019 · Leadership", "2019–2026 · IT Delivery", "2026 · Independent practice"][active]}</span></p><h3 id="chapter-title">{t(current.title)}</h3></div>
        <div className={s.chapterBody}>
          <figure className={`${s.system} ${phase > 0 ? s.connected : ""} ${phase === 2 ? s.installed : ""}`} aria-label={lang === "es" ? `Representación conceptual: ${labels[phase]}` : `Conceptual representation: ${labels[phase]}`}>
            <div className={s.diagram}>
              <svg viewBox="0 0 500 360" aria-hidden="true"><defs><linearGradient id="journey-gold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#80501f"/><stop offset=".4" stopColor="#ffdc73"/><stop offset=".55" stopColor="#fff2b2"/><stop offset="1" stopColor="#a46d25"/></linearGradient></defs><path className={s.topology} d="M90 75 Q250 5 410 75 M90 75 Q20 240 150 280 M410 75 Q480 240 350 280 M150 280 Q250 345 350 280"/>{["M90 75 L250 170","M410 75 L250 170","M150 280 L250 170","M350 280 L250 170"].map((path,index)=><path key={path} className={`${s.connection} ${linked.includes(index)?s.liveConnection:""}`} d={path}/>)}{phase === 2 && <g className={s.pulses}><circle r="4"><animateMotion dur="3s" repeatCount="indefinite" path="M90 75 L250 170 L350 280"/></circle><circle r="4"><animateMotion dur="4s" repeatCount="indefinite" path="M410 75 L250 170 L150 280"/></circle></g>}</svg>
              {current.nodes[lang].map((node, index) => <button key={node} className={`${s.node} ${s[`node${index}`]} ${linked.includes(index)?s.linkedNode:""}`} aria-pressed={linked.includes(index)} aria-label={`${lang==="es"?"Conectar":"Connect"} ${node}`} style={nodeDrag?.index===index?{"--drag-x":`${nodeDrag.x}px`,"--drag-y":`${nodeDrag.y}px`} as CSSProperties:undefined} onPointerDown={event=>{event.currentTarget.setPointerCapture(event.pointerId);nodeStart.current={x:event.clientX,y:event.clientY,moved:false};}} onPointerMove={event=>dragNode(event,index)} onPointerUp={event=>dropNode(event,index)} onPointerCancel={()=>{setNodeDrag(null);nodeStart.current=null;}} onClick={()=>{if(nodeStart.current?.moved){nodeStart.current=null;return;}connectNode(index);}}><i aria-hidden="true"/><span>{node}</span></button>)}
              <button className={s.core} onClick={()=>reveal(phase===2?0:phase+1)} aria-label={lang==="es"?"Transformar el sistema":"Transform the system"}><span aria-hidden="true"><img src="/rd-consulting-symbol.png" alt="" width="896" height="592"/></span><b>{phase === 0 ? (lang === "es" ? "¿Qué falta conectar?" : "What needs connecting?") : phase === 1 ? (lang === "es" ? "Articulando el sistema" : "Connecting the system") : (lang === "es" ? "Capacidad instalada" : "Capability built")}</b></button>
            </div><figcaption>{lang === "es" ? "Tocá o arrastrá cada elemento hacia RD para articular el sistema." : "Tap or drag each element toward RD to connect the system."}</figcaption>
          </figure>
          <div className={s.story}>
            <div className={s.phases} aria-label={lang === "es" ? "Momentos del caso" : "Case stages"}>{labels.map((label, index) => <button key={label} aria-pressed={phase === index} onClick={() => reveal(index)}>{label}</button>)}</div>
            <div className={s.storyText} aria-live="polite"><p className={s.kicker}>{labels[phase]}</p><p>{t([current.before, current.decision, current.legacy][phase])}</p>{phase === 2 && <strong className={s.proof}>{t(current.proof)}</strong>}</div>
            {phase < 2 ? <button className={s.action} onClick={() => reveal(phase + 1)}>{phase === 0 ? (lang === "es" ? "Ver cómo lo articulé" : "See how I connected it") : (lang === "es" ? "Ver qué quedó funcionando" : "See the capability built")}</button> : active < stops.length - 1 ? <button className={s.action} onClick={() => select(active + 1, true)}>{lang === "es" ? "Continuar al siguiente contexto" : "Continue to the next context"}</button> : <Link className={s.action} href="/portfolio#cases">{lang === "es" ? "Profundizar en los casos" : "Explore the cases in depth"}</Link>}
          </div>
        </div>
        <details key={current.id} className={s.research}><summary>{lang === "es" ? "Investigar el caso: lectura, intervención y alcance" : "Investigate the case: analysis, intervention and scope"}</summary><div>{detail.stages.map((stage, index) => <div key={index}><h4>{(lang === "es" ? ["El punto de partida", "Lo que observé", "Lo que hice", "Alcance y resultados"] : ["Starting point", "What I observed", "What I did", "Scope and outcomes"])[index]}</h4><p>{t(stage)}</p></div>)}<Link href="/portfolio#cases">{lang === "es" ? "Consultar todos los casos y sus fuentes" : "See all cases and sources"}</Link></div></details>
      </article>}
      {detailsOpen&&<div className={s.legacyShelf} aria-live="polite"><p className={s.kicker}>{lang === "es" ? "LA HUELLA DEL RECORRIDO" : "THE TRAIL THROUGH THE JOURNEY"}</p>{traced.length ? <div>{stops.filter(stop => traced.includes(stop.id)).map(stop => <button key={stop.id} onClick={() => { setActive(stops.indexOf(stop)); setPhase(2); setLinked([0,1,2,3]); scrollToChapter(); }}><span aria-hidden="true">✦</span>{stop.nodes[lang][3]}<small>{stop.org}</small></button>)}</div> : <p>{lang === "es" ? "Cada capacidad que explores quedará visible acá mientras avanzás. Podés recorrer los casos en cualquier orden." : "Each capability you explore will remain visible here as you move forward. Visit cases in any order."}</p>}</div>}
      <button className={s.backRead} onClick={() => onModeChange("read")}>{lang === "es" ? "Volver a la lectura breve" : "Return to the brief overview"}</button>
    </div>}
  </section>;
}
