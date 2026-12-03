"use client";

import { useEffect, useState } from "react";

type Lang = "es" | "en";
type Copy = { es: string; en: string };
const say = (value: Copy, lang: Lang) => value[lang];

const stages = [
  { es:"Fricción", en:"Friction" },
  { es:"Lectura", en:"Reading" },
  { es:"Intervención", en:"Intervention" },
  { es:"Capacidad", en:"Capability" },
];

const cases = [
  {
    id:"quilmes", number:"00", organization:"QUILMES EMPLEA", year:"",
    image:"", imageAlt:{es:"Esquema ilustrativo de estructura organizacional",en:"Illustrative organizational structure"},
    title:{es:"Construir desde cero",en:"Building from scratch"},
    teaser:{es:"No era solo un programa de empleo. Era diseñar la estructura que pudiera sostenerlo.",en:"It was not just an employment program. It was about designing the structure to support it."},
    stages:[
      {es:"La Dirección de Empleo y Capacitación había sido cerrada.",en:"The Employment and Training Department had been shut down."},
      {es:"Había que organizar la oficina, sus recursos y su funcionamiento.",en:"The office, its resources and its operations needed to be organized."},
      {es:"Diseñé el programa, la oficina y los flujos de trabajo desde cero.",en:"I designed the program, the office and its workflows from scratch."},
      {es:"Una estructura diseñada para sostener la operación.",en:"A structure designed to support operations."}
    ],
    question:{es:"¿Qué estructura necesita tu proyecto para funcionar?",en:"What structure does your project need to operate?"},
  },
  {
    id:"municipal", number:"01", organization:"MUNICIPALIDAD · TRANSFORMACIÓN DIGITAL", year:"",
    image:"", imageAlt:{es:"Esquema de reingeniería de procesos",en:"Process reengineering illustration"},
    title:{es:"Comprender antes de digitalizar",en:"Understanding before digitizing"},
    teaser:{es:"Digitalizar no es trasladar el problema del papel a una pantalla.",en:"Digitizing is not about moving a problem from paper to a screen."},
    stages:[
      {es:"Una iniciativa de transformación digital abarcaba alrededor de 700 trámites.",en:"A digital transformation initiative covered around 700 administrative procedures."},
      {es:"El relevamiento necesitaba una comprensión real del trabajo y rapport con las personas que lo realizaban.",en:"Process discovery required understanding how work actually happened and building rapport with the people doing it."},
      {es:"Participé del equipo que lideró la reingeniería, mejoré el relevamiento y dicté capacitaciones.",en:"I was part of the team leading the reengineering effort. I improved process discovery and delivered training."},
      {es:"Procesos relevados para su transformación digital, con capacitación integrada.",en:"Processes assessed for digital transformation, with training integrated into the work."}
    ],
    question:{es:"¿Qué necesitás comprender antes de digitalizar un proceso?",en:"What do you need to understand before digitizing a process?"}
  },
  {
    id:"support", number:"02", organization:"GCBA · TRAMITACIÓN A DISTANCIA", year:"",
    image:"", imageAlt:{es:"Esquema de niveles de soporte",en:"Support levels illustration"},
    title:{es:"Resolver la fricción en su origen",en:"Resolving friction at its source"},
    teaser:{es:"Resolver una incidencia no es lo mismo que evitar que se repita innecesariamente.",en:"Resolving an issue is not the same as preventing unnecessary recurrence."},
    stages:[
      {es:"Incidencias escaladas entre los niveles de soporte, con filtrado insuficiente en el primer nivel.",en:"Issues escalated across support levels, with insufficient filtering at the first level."},
      {es:"Investigué qué no podía resolver la mesa de ayuda y por qué.",en:"I investigated what the help desk could not resolve and why."},
      {es:"Reorganicé la conexión entre los niveles 1, 2 y 3 y diseñé herramientas básicas de filtrado.",en:"I reorganized the connections between levels 1, 2 and 3 and designed basic triage tools."},
      {es:"Un flujo diseñado para resolver cada incidencia en el nivel correspondiente.",en:"A workflow designed to resolve each issue at the appropriate support level."}
    ],
    question:{es:"¿Qué problemas llegan a tu equipo que podrían resolverse antes?",en:"Which issues reaching your team could be resolved earlier?"}
  },
  {
    id:"delivery", number:"03", organization:"GRUPO OMINT", year:"2019–2026",
    image:"/dashboard-transformacion-v16.png",
    imageAlt:{es:"Panel de seguimiento y gobernanza del delivery",en:"Delivery governance and tracking dashboard"},
    title:{es:"Hacer visible y gobernable el delivery",en:"Making delivery visible and governable"},
    teaser:{es:"Cuando la complejidad crece, el problema no siempre es trabajar más: puede ser que nadie vea el sistema completo.",en:"When complexity grows, working harder is not always the answer: sometimes no one can see the whole system."},
    stages:[
      {es:"Seguimiento manual, múltiples iniciativas y dependencias que cruzaban equipos y proveedores.",en:"Manual tracking, multiple initiatives and dependencies spanning teams and vendors."},
      {es:"Leí el flujo de extremo a extremo: demanda, prioridades, ownership, riesgos y puntos de espera.",en:"I mapped the end-to-end flow: demand, priorities, ownership, risks and waiting points."},
      {es:"Diseñé el lifecycle y su gobernanza en Jira, y capacité a stakeholders para distribuir responsabilidades sin perder la accountability.",en:"I designed the lifecycle and its governance in Jira, and trained stakeholders to distribute responsibilities while retaining accountability."},
      {es:"Una operación capaz de coordinar 25+ iniciativas, 5 proveedores y 40+ stakeholders.",en:"An operation able to coordinate 25+ initiatives, 5 vendors and 40+ stakeholders."},
    ],
    question:{es:"¿Qué parte de tu delivery hoy no se puede ver con claridad?",en:"Which part of your delivery is hard to see clearly today?"},
  },
  {
    id:"change", number:"04", organization:"GRUPO OMINT · DYNAMICS 365", year:"2019–2026",
    image:"/proceso-operativo-v16.png",
    imageAlt:{es:"Flujo operativo rediseñado",en:"Redesigned operating flow"},
    title:{es:"Simplificar sin romper el sistema",en:"Simplifying without breaking the system"},
    teaser:{es:"Un flujo de CRM no cambia de verdad si se rediseña la pantalla pero no sus relaciones con personas, datos y operación.",en:"A CRM flow does not truly change if the screen is redesigned but its relationships with people, data and operations are not."},
    stages:[
      {es:"Un proceso crítico de 48 pasos, con migración e integración al core de ventas.",en:"A critical 48-step process, with migration and integration into the sales core."},
      {es:"Reconstruí el recorrido con las áreas usuarias y los equipos técnicos, incluyendo reglas y dependencias.",en:"I reconstructed the journey with business and technical teams, including rules and dependencies."},
      {es:"Lideré una transformación incremental del flujo y su validación antes de la adopción.",en:"I led an incremental redesign of the flow and its validation before adoption."},
      {es:"24 pasos en lugar de 48: una reducción del 50% y aceptación total en validación.",en:"24 steps instead of 48: a 50% reduction and full acceptance in validation."},
    ],
    question:{es:"¿Qué proceso de tu organización parece simple hasta que mirás sus dependencias?",en:"Which process seems simple until you look at its dependencies?"},
  },
  {
    id:"people", number:"05", organization:"ARBUSTA", year:"2018–2019",
    image:"/portal-experiencias-anonimo-v16.png",
    imageAlt:{es:"Experiencia digital para desarrollar capacidades",en:"Digital experience for capability building"},
    title:{es:"Recuperar flujo desarrollando autonomía",en:"Restoring flow by building autonomy"},
    teaser:{es:"Escalar una unidad no era sumar control. Era redistribuir capacidad para que más personas pudieran decidir y responder.",en:"Scaling a unit was not about adding control. It meant distributing capability so more people could decide and respond."},
    stages:[
      {es:"Una unidad multicliente con cuentas críticas, 7 células y demandas simultáneas.",en:"A multi-client unit with critical accounts, 7 teams and concurrent demands."},
      {es:"Observé dónde se concentraban las decisiones y qué impedía que cada célula actuara.",en:"I observed where decisions concentrated and what prevented each team from acting."},
      {es:"Diseñé flujos de testing en Excel con instrucciones por proyecto; enseñé Agile y el ciclo de desarrollo de software, mejoré los reportes y desarrollé líderes.",en:"I designed testing workflows in Excel with project-specific instructions, taught Agile and the software development lifecycle, improved reporting and developed leaders."},
      {es:"2 cuentas estratégicas recuperadas y 5 líderes desarrollados desde roles técnicos.",en:"2 strategic accounts recovered and 5 leaders developed from technical roles."},
    ],
    question:{es:"¿Dónde se concentra hoy la capacidad de decidir en tu equipo?",en:"Where is the ability to decide concentrated in your team today?"},
  },
  {
    id:"architecture", number:"06", organization:"MPA FLOW · THE KNOWING AGENCY", year:"2026",
    image:"/system-atlas-v16.png",
    imageAlt:{es:"Mapa de arquitectura sistémica",en:"Systems architecture map"},
    title:{es:"Convertir una reorganización en un sistema operable",en:"Turning reorganization into an operating system"},
    teaser:{es:"Una nueva estructura solo se vuelve real cuando las personas pueden trabajar dentro de ella.",en:"A new structure becomes real only when people can work within it."},
    stages:[
      {es:"Una agencia en reorganización necesitaba conectar proyectos, etapas y responsabilidades.",en:"An agency in reorganization needed to connect projects, stages and responsibilities."},
      {es:"Trabajé con el founder para entender el flujo operativo y las unidades reales de trabajo.",en:"I worked with the founder to understand the operating flow and the real units of work."},
      {es:"Diseñé el sistema de seguimiento de proyectos. Attio fue la herramienta para materializar esa arquitectura.",en:"I designed the project tracking system. Attio was the tool used to implement that architecture."},
      {es:"Pipelines, etapas y unidades de trabajo visibles: una base para operar y evolucionar.",en:"Visible pipelines, stages and work units: a foundation for operating and evolving."},
    ],
    question:{es:"¿Tu organización tiene una estructura clara, pero todavía cuesta trabajar dentro de ella?",en:"Does your organization have a clear structure, but still struggle to work within it?"},
  },
];

const selectedProducts = [
  { name:"SkillPath Flow", image:"/skillpath-flow-journey-v11.png", text:{es:"Entrenar capacidades a través de decisiones y escenarios simulados. 2.º puesto en AI Weekend San Rafael 2026.",en:"Training capabilities through decisions and simulated scenarios. 2nd place at AI Weekend San Rafael 2026."} },
  { name:"Portal de Experiencias", image:"/portal-experiencias-anonimo-v16.png", text:{es:"Un sistema digital para convertir contenidos, sesiones y herramientas en un recorrido de aprendizaje.",en:"A digital system turning content, sessions and tools into a learning journey."} },
  { name:"Atlas Sistémico", image:"/system-atlas-v16.png", text:{es:"Hacer navegables las relaciones entre personas, recursos, preguntas e iniciativas.",en:"Making relationships between people, resources, questions and initiatives navigable."} },
];

export default function PortfolioPage(){
  const [lang,setLang]=useState<Lang>("es");
  useEffect(()=>{const saved=window.localStorage.getItem("mpa-lang");if(saved==="en"||saved==="es"){setLang(saved);document.documentElement.lang=saved}},[]);
  const toggleLanguage=()=>{const next=lang==="es"?"en":"es";setLang(next);window.localStorage.setItem("mpa-lang",next);document.documentElement.lang=next};
  const [activeCase,setActiveCase]=useState(0);
  const [originStep,setOriginStep]=useState(0);
  const origin=[
    {title:{es:"La fricción",en:"The friction"},body:{es:"En Licencias de Conducir, usábamos talonarios de rifa para organizar la atención.",en:"At the municipal driving licence office, we used raffle tickets to organize the queues."}},
    {title:{es:"Los recursos",en:"The resources"},body:{es:"Tenía una computadora, papel, una plastificadora y un sello municipal. Empecé con lo que había.",en:"I had a computer, paper, a laminator and a municipal stamp. I started with what was available."}},
    {title:{es:"El sistema",en:"The system"},body:{es:"Creé cien números plastificados reutilizables. Cada persona devolvía su número después de ser atendida.",en:"I created one hundred laminated, reusable tickets. Each person returned their number after being served."}}
  ];
  const [activeStage,setActiveStage]=useState(0);
  const current=cases[activeCase];
  const chooseCase=(index:number)=>{setActiveCase(index);setActiveStage(0)};
  return <main className="portfolio-page">
      <nav className="portfolio-nav"><a href="/">← {lang==="es"?"Rocío Dopazo · Inicio":"Rocío Dopazo · Home"}</a><div><a href="/capacitacion">{lang==="es"?"Capacitación":"Training"}</a><a href="/comunicacion">{lang==="es"?"Estrategia y comunicación":"Strategy & communication"}</a><a href="/cv">CV</a><a href="https://mpaflow.com/" target="_blank" rel="noreferrer">MPA Flow ↗</a><button type="button" onClick={toggleLanguage}>{lang==="es"?"EN":"ES"}</button></div></nav>
    <header className="portfolio-intro"><div className="portfolio-intro-copy"><p className="section-kicker">{lang==="es"?"Portfolio · Sistemas en acción":"Portfolio · Systems in action"}</p><h1>{lang==="es"?<>Construyo sistemas. <em>No dependencias.</em></>:<>I build systems. <em>Not dependencies.</em></>}</h1><p>{lang==="es"?"Diseño formas de trabajo que permiten observar mejor, tomar decisiones y convertirlas en acción. Esta es la historia de cómo desarrollé ese criterio.":"I design ways of working that help organizations observe more effectively, make informed decisions and turn them into action. This is the story of how I developed that approach."}</p></div><a href="#origin" className="portfolio-scroll">{lang==="es"?"Descubrir mi historia":"Discover my story"} <span>↓</span></a></header>
    <section id="origin" className="portfolio-explorer">
      <div className="portfolio-explorer-head"><p className="section-kicker">{lang==="es"?"00 · El origen":"00 · The origin"}</p><h2>{lang==="es"?"Antes de tener la teoría, tenía la práctica.":"Before I had the theory, I had the practice."}</h2><p>{lang==="es"?"Todo empezó con cien números.":"It all started with a hundred numbers."}</p></div>
      <div className="portfolio-case-story"><div className="portfolio-case-main"><div className="portfolio-case-context" aria-live="polite"><span>0{originStep+1} / 03</span><h3>{say(origin[originStep].title,lang)}</h3><p>{say(origin[originStep].body,lang)}</p></div>
        <figure className="portfolio-case-visual"><svg viewBox="0 0 420 260" role="img" aria-label={lang==="es"?"Reconstrucción de los números":"Illustrative reconstruction of tickets"} style={{width:"100%",height:"auto",display:"block",background:"#1c0e29"}}>
        {originStep===0?<g transform="translate(80 26) rotate(-5 130 100)">{Array.from({length:5},(_,i)=><g key={i} transform={"translate(0 "+(i*40)+")"}><rect width="260" height="40" fill="#e9d6c5" stroke="#997c6b"/><path d="M68 0 V40" stroke="#77616d" strokeDasharray="3 3"/><text x="34" y="25" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#39273d">{String(i+1).padStart(3,"0")}</text><text x="164" y="25" textAnchor="middle" fontSize="18" fill="#39273d">{String(i+1).padStart(3,"0")}</text></g>)}</g>:originStep===1?<g><rect x="50" y="38" width="155" height="90" rx="8" fill="#37254b" stroke="#c9a36e"/><path d="M80 145 H175 M127 128 V145" stroke="#c9a36e" strokeWidth="4"/><rect x="230" y="99" width="140" height="53" rx="8" fill="#c3a879"/><path d="M244 121 H356" stroke="#30203a" strokeWidth="5"/><rect x="260" y="48" width="80" height="73" fill="#eee0cd" stroke="#bca58a"/><text x="300" y="91" textAnchor="middle" fill="#39273d" fontSize="24">001</text><text x="210" y="205" textAnchor="middle" fill="#e9d6c5" fontSize="13">{lang==="es"?"Recursos disponibles":"Available resources"}</text></g>:Array.from({length:8},(_,i)=><g key={i} transform={"translate("+(30+(i%4)*93)+","+(28+Math.floor(i/4)*108)+")"}><rect width="74" height="88" rx="8" fill="#e8d7b5" stroke="#c9a36e"/><rect x="5" y="5" width="64" height="78" rx="5" fill="none" stroke="#b89c79"/><text x="37" y="23" textAnchor="middle" fontSize="10" fill="#59445f">{lang==="es"?"TURNO":"TICKET"}</text><text x="37" y="59" textAnchor="middle" fontSize="27" fontWeight="bold" fill="#30203a">{String(i+1).padStart(3,"0")}</text></g>)}</svg><figcaption>{lang==="es"?"Reconstrucción ilustrativa · no es una fotografía de época":"Illustrative reconstruction · not an archival photograph"}</figcaption></figure></div>
      <div className="portfolio-case-tabs" role="group" aria-label={lang==="es"?"Etapas de la historia":"Story stages"}>{origin.map((step,i)=><button key={i} type="button" className={originStep===i?"active":""} aria-pressed={originStep===i} onClick={()=>setOriginStep(i)}><span>0{i+1}</span><strong>{say(step.title,lang)}</strong></button>)}</div>
      <div className="portfolio-case-next"><p>{lang==="es"?"Las herramientas cambiaron. Mi pensamiento evolucionó, pero el criterio permaneció.":"The tools changed. My thinking evolved, but the underlying approach remained."}</p><a href="#cases">{lang==="es"?"Seguir la historia":"Follow the story"} ↓</a></div></div>
    </section>
    <section id="cases" className="portfolio-explorer"><div className="portfolio-explorer-head"><p className="section-kicker">{lang==="es"?"01 · Explorar decisiones":"01 · Explore decisions"}</p><h2>{lang==="es"?"Elegí un sistema. Seguí el cambio.":"Choose a system. Follow the change."}</h2><p>{lang==="es"?"Diferentes desafíos. Un mismo criterio: observar, diseñar y desarrollar capacidades que permanezcan.":"Different challenges. One consistent approach: observe, design and build lasting capabilities."}</p></div>
      <div className="portfolio-case-tabs" role="group" aria-label={lang==="es"?"Seleccionar caso":"Select case"}>{cases.map((item,index)=><button key={item.id} type="button" aria-pressed={activeCase===index} className={activeCase===index?"active":""} onClick={()=>chooseCase(index)}><span>{item.number} / {item.organization}</span><strong>{say(item.title,lang)}</strong></button>)}</div>
      <div className="portfolio-case-story" key={current.id}>
        <div className="portfolio-case-main">
          <div className="portfolio-case-context"><span>{current.organization}{current.year?" · "+current.year:""}</span><h3>{say(current.title,lang)}</h3><p>{say(current.teaser,lang)}</p></div>
          <figure className="portfolio-case-visual">{current.image?<img src={current.image} alt={say(current.imageAlt,lang)} />:<svg viewBox="0 0 400 240" style={{width:"100%",height:"auto",display:"block",background:"#190c25"}} role="img" aria-label={say(current.imageAlt,lang)}><path d="M200 70 V118 M80 118 H320 M80 118 V158 M200 118 V158 M320 118 V158" fill="none" stroke="#c9a36e" strokeWidth="2"/><rect x="125" y="25" width="150" height="45" rx="8" fill="#412653" stroke="#c9a36e"/><text x="200" y="53" fontSize="14" textAnchor="middle" fill="#f0dfed">{current.id==="support"?"TAD · Support":current.id==="municipal"?(lang==="es"?"Reingeniería":"Reengineering"):"Quilmes Emplea"}</text>{(current.id==="support"?["Level 1","Level 2","Level 3"]:current.id==="municipal"?(lang==="es"?["Relevar","Diseñar","Capacitar"]:["Discover","Design","Train"]):(lang==="es"?["Oficina","Programa","Flujos"]:["Office","Program","Workflows"])).map((label,i)=><g key={label}><rect x={27+i*120} y="158" width="106" height="45" rx="8" fill="#412653" stroke="#c9a36e"/><text x={80+i*120} y="185" fontSize="13" fill="#f0dfed" textAnchor="middle">{label}</text></g>)}</svg>}<figcaption>{lang==="es"?"Visual de referencia · no documentación original del caso":"Reference visual · not original case documentation"}</figcaption></figure>
        </div>
        <div className="portfolio-system" aria-label={lang==="es"?"Mapa interactivo de la transformación":"Interactive transformation map"}><div className="portfolio-system-axis" aria-hidden="true"/><div className="portfolio-system-nodes">{stages.map((stage,index)=><button key={stage.en} type="button" aria-pressed={activeStage===index} className={activeStage===index?"active":""} onClick={()=>setActiveStage(index)}><i>0{index+1}</i><span>{say(stage,lang)}</span></button>)}</div><div className="portfolio-system-detail" aria-live="polite"><span>{lang==="es"?"LO QUE HIZO VISIBLE ESTA ETAPA":"WHAT THIS STAGE REVEALED"}</span><p>{say(current.stages[activeStage],lang)}</p></div></div>
        <div className="portfolio-case-next"><p>{say(current.question,lang)}</p><a href="mailto:rociocelestedopazo@gmail.com?subject=Conversemos%20sobre%20mi%20sistema">{lang==="es"?"Me gustaría contártelo":"I'd like to tell you"} ↗</a></div>
      </div>
    </section>
    <section className="portfolio-explorer"><div className="portfolio-explorer-head"><p className="section-kicker">{lang==="es"?"02 · Mi enfoque":"02 · My approach"}</p><h2>{lang==="es"?"De la experiencia a la arquitectura.":"From experience to architecture."}</h2><p>{lang==="es"?"MPA es el sistema. FLOW es el método: Friction, Leadership, Ownership, Wisdom. La tecnología permite materializarlo.":"MPA is the system. FLOW is the method: Friction, Leadership, Ownership, Wisdom. Technology helps bring it to life."}</p></div><div className="portfolio-case-story"><div className="portfolio-case-main"><div className="portfolio-case-context"><span>AI · {lang==="es"?"EL PRESENTE":"THE PRESENT"}</span><h3>{lang==="es"?"La IA no creó mi talento. Amplió mi capacidad de materializarlo.":"AI didn't create my talent. It expanded my ability to build."}</h3><p>{lang==="es"?"Construyo sistemas que permiten a las personas ejercer criterio, sin depender de mi intervención constante.":"I build systems that help people exercise judgment without relying on my constant intervention."}</p></div><figure className="portfolio-case-visual"><img src="/rocio-portrait-final-v7.jpeg" alt="Rocío Dopazo" loading="lazy"/><figcaption>Rocío Dopazo · Systems &amp; Change Architect</figcaption></figure></div></div></section>
    <section className="portfolio-products"><div className="portfolio-products-head"><p className="section-kicker">{lang==="es"?"03 · Lo que construyo":"03 · What I build"}</p><h2>{lang==="es"?"De la arquitectura a la experiencia.":"From architecture to experience."}</h2><p>{lang==="es"?"Algunas soluciones materializan esa forma de pensar. Son una muestra, no un inventario completo.":"Some solutions make that way of thinking tangible. A selection, not a complete inventory."}</p></div><div className="portfolio-product-grid">{selectedProducts.map(product=><article key={product.name}><img src={product.image} alt={product.name}/><div><h3>{product.name}</h3><p>{say(product.text,lang)}</p></div></article>)}</div><a className="portfolio-more" href="https://mpaflow.com/" target="_blank" rel="noreferrer">{lang==="es"?"Conocer la práctica MPA Flow":"Explore the MPA Flow practice"} ↗</a></section>
    <section className="portfolio-invitation"><p className="section-kicker">{lang==="es"?"04 · Abrir conversación":"04 · Start a conversation"}</p><h2>{lang==="es"?"Tu sistema también tiene una historia que todavía no se ve completa.":"Your system has a story that is not fully visible yet."}</h2><p>{lang==="es"?"Si algo de estos casos te hizo pensar en un desafío propio, contame qué está pasando. Podemos empezar por una buena pregunta.":"If one of these cases made you think of your own challenge, tell me what's happening. We can start with a good question."}</p><div><a className="button primary" href="mailto:rociocelestedopazo@gmail.com?subject=Conversemos%20sobre%20mi%20sistema">{lang==="es"?"Conversemos":"Let's talk"}</a><a className="button secondary" href="/cv">{lang==="es"?"Ver mi trayectoria":"View my career"}</a></div></section>
  </main>;
}
