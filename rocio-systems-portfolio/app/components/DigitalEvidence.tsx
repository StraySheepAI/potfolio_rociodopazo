"use client";
import Link from "next/link";
import {useState} from "react";
import {PortfolioWelcome} from "./PortfolioWelcome";
type Lang="es"|"en";
type Copy={es:string;en:string};
const tr=(es:string,en:string):Copy=>({es,en});
const groups=[
 {key:"architecture",title:tr("Arquitectura y gobernanza","Architecture & governance"),desc:tr("Modelos operativos, conocimiento y diseño de sistemas.","Operating models, knowledge and systems design.")},
 {key:"automation",title:tr("Automatización","Automation"),desc:tr("Procesos repetitivos, flujos e intervención humana.","Repeatable processes, workflows and human oversight.")},
 {key:"ai",title:tr("Inteligencia artificial","Artificial intelligence"),desc:tr("Soluciones de IA, validación y prototipos.","AI solutions, validation and prototypes.")},
 {key:"products",title:tr("Productos e integraciones","Products & integrations"),desc:tr("Experiencias digitales, productos e integración operativa.","Digital experiences, products and operational integration.")},
] as const;
type Group=typeof groups[number]["key"];
type RecordData={org:string;title:Copy;stage:Copy;role:Copy;group:Group;href?:string};
const entries:RecordData[]=[
 {org:"Knowing LLC",group:"architecture",title:tr("Arquitectura operativa · Attio","Operating architecture · Attio"),stage:tr("Configuración real · automatización parcial","Live configuration · partial automation"),role:tr("Rediseño de CRM y gestión de proyectos, trazabilidad y adopción.","CRM and project management redesign, traceability and adoption."),href:"#case-knowing"},
 {org:"Knowing LLC",group:"architecture",title:tr("Knowing Atlas","Knowing Atlas"),stage:tr("Prototipo interactivo","Interactive prototype"),role:tr("Diseño de arquitectura y visualización de información organizacional.","Architecture design and organizational information visualization."),href:"#case-knowing"},
 {org:"RD / MPA",group:"architecture",title:tr("DIMA · dispositivo y corpus","DIMA · device and corpus"),stage:tr("Diseño documentado · IA en ejecución no verificada","Documented design · AI runtime unverified"),role:tr("Diseño del dispositivo y de la estructura del corpus.","Design of the device and corpus structure.")},
 {org:"Grupo OMINT",group:"automation",title:tr("Automatización documental de Finanzas","Finance document automation"),stage:tr("Producción · liderazgo","Production · led"),role:tr("Lideré la definición y construcción de la solución de IA documental.","I led the definition and development of the document AI solution.")},
 {org:"RD / MPA",group:"automation",title:tr("Ignis · Atención automatizada","Ignis · Automated support"),stage:tr("Producción funcional · control humano","Working production · human oversight"),role:tr("Diseñé y construí flujos híbridos: reglas, IA, APIs y supervisión comercial humana.","Designed and built hybrid workflows: rules, AI, APIs and human commercial oversight.")},
 {org:"RD / MPA",group:"automation",title:tr("Visión Editorial","Editorial Vision"),stage:tr("Portal en producción · automatización parcial","Portal in production · partial automation"),role:tr("Centralización de estrategia, producción, aprobación y calendario; acceso por roles.","Centralized strategy, production, approvals and scheduling; role-based access.")},
 {org:"Grupo OMINT",group:"ai",title:tr("Asistente de emergencias","Emergency assistant"),stage:tr("Producción · liderazgo","Production · led"),role:tr("Lideré la definición y construcción de la asistencia conversacional.","I led the definition and development of conversational assistance.")},
 {org:"Grupo OMINT",group:"ai",title:tr("Benchmark 360","Benchmark 360"),stage:tr("Producción · validación y reorientación","Production · validation and redirection"),role:tr("Validé, identifiqué brechas y contribuí a reorientar la solución de inteligencia competitiva.","Validated, identified gaps and helped redirect the competitive intelligence solution.")},
 {org:"Knowing LLC",group:"ai",title:tr("Guided Intake","Guided Intake"),stage:tr("Prototipo · evaluación de agencia","Prototype · agency evaluation"),role:tr("Diseño y evaluación del prototipo de intake guiado.","Design and evaluation of a guided intake prototype."),href:"#case-knowing"},
 {org:"Knowing LLC",group:"ai",title:tr("Growth Clarity Finder / Foundation First","Growth Clarity Finder / Foundation First"),stage:tr("Prototipo","Prototype"),role:tr("Diseño del prototipo para clarificar decisiones de crecimiento.","Design of a prototype for clarifying growth decisions."),href:"#case-knowing"},
 {org:"RD / MPA",group:"ai",title:tr("SkillPath Flow","SkillPath Flow"),stage:tr("Prototipo premiado · IA/persistencia no verificadas","Award-winning prototype · AI persistence unverified"),role:tr("Co-creación y liderazgo funcional del producto; diseñé y presenté el pitch con el equipo.","Co-created and functionally led the product; designed and presented the pitch with the team."),href:"/proyectos?case=skill"},
 {org:"Grupo OMINT",group:"products",title:tr("CRM · Dynamics 365 e integración core","CRM · Dynamics 365 and core integration"),stage:tr("Producción · resultado medido","Production · measured outcome"),role:tr("Conduje evolución e integración; un flujo crítico pasó de 48 a 24 pasos.","Led system evolution and integration; reduced a critical workflow from 48 to 24 steps."),href:"#case-crm"},
 {org:"Grupo OMINT",group:"products",title:tr("Triaje médico digital y webapp","Digital triage and web app"),stage:tr("Delivery y validación · salida no afirmada","Delivery and validation · release not asserted"),role:tr("Liderazgo del diseño funcional, delivery, demos y validación con áreas usuarias.","Led functional design, delivery, demos and validation with business users.")},
 {org:"Grupo OMINT",group:"products",title:tr("B2B / marca blanca · Alianza","B2B / white-label · Alianza"),stage:tr("Diseño y coordinación · go-live sin confirmar","Design and coordination · go-live unconfirmed"),role:tr("Oferta reutilizable, preventa funcional e integraciones con reglas, vouchers y APIs.","Reusable offering, functional pre-sales and integrations involving rules, vouchers and APIs.")},
 {org:"RD / MPA",group:"products",title:tr("Radar de Agencia / Presencia","Agency Radar / Presence"),stage:tr("Experiencia publicada · V4.1 en QA","Published experience · V4.1 in QA"),role:tr("Diseño de experiencia lúdica digital; nueva versión en validación, sin atribuir IA.","Digital gamified experience design; new version under validation, no AI claim.")},
];
export function DigitalEvidenceBanner({lang}:{lang:Lang}){
 const [welcome,setWelcome]=useState(false);
 const narrative=lang==="es"?[
 "Qué bueno que estés acá. Diseño y transformo sistemas organizacionales. Mi trabajo empieza por mirar cómo se conectan la estrategia, los procesos, las personas y la tecnología.",
 "Para mí, la tecnología es un medio, no un fin en sí mismo. Por eso, antes de automatizar, miro cómo funciona el sistema."
 ]:[
 "I’m glad you’re here. I design and transform organizational systems. My work starts by looking at how strategy, processes, people and technology connect.",
 "For me, technology is a means, not an end in itself. Before automating, I look at how the system actually works."
 ];
 return <section className="digital-evidence-intro" aria-labelledby="digital-evidence-intro-title">
   <Link className="digital-evidence-banner" href={"/casos?lang="+lang+"#soluciones-digitales"}><div className="digital-evidence-count"><strong>15</strong><span>{tr("casos documentados","documented cases")[lang]}</span></div><div><p className="rd-executive-label">{tr("EVIDENCIA DE SOLUCIONES DIGITALES","DIGITAL SOLUTION EVIDENCE")[lang]}</p><h2 id="digital-evidence-intro-title">{tr("Arquitectura, automatización, IA y productos.","Architecture, automation, AI and products.")[lang]}</h2><p>{tr("Diseños, implementaciones y prototipos, con el rol y la etapa de cada caso.","Designs, implementations and prototypes, with the role and stage of each case.")[lang]}</p></div><span className="digital-evidence-arrow" aria-hidden="true">→</span></Link>
   <details className="digital-welcome" onToggle={e=>setWelcome(e.currentTarget.open)}><summary>{tr("Mi mirada sobre la transformación","My approach to transformation")[lang]}</summary>{welcome&&<><PortfolioWelcome className="digital-welcome-story" start={160} step={27} hold={2550} lines={narrative}/><details className="digital-welcome-transcript"><summary>{tr("Leer bienvenida completa","Read the full welcome")[lang]}</summary>{narrative.map(p=><p key={p}>{p}</p>)}</details></>}</details>
 </section>
}
export default function DigitalEvidence({lang}:{lang:Lang}){
 const [focus,setFocus]=useState<Group|"all">("all");
 const groupLabel=(group:Group)=>groups.find(g=>g.key===group)!.title[lang];
 return <section id="soluciones-digitales" className="digital-evidence-library" aria-labelledby="digital-evidence-title">
 <header><p className="section-kicker">{tr("SOLUCIONES DIGITALES DOCUMENTADAS","DOCUMENTED DIGITAL SOLUTIONS")[lang]}</p><h2 id="digital-evidence-title">{tr("15 casos. Una trayectoria de transformación.","15 cases. A career in transformation.")[lang]}</h2><p>{tr("Selección de casos documentados de OMINT (6), Knowing LLC (4) y RD / MPA (5). No es un total histórico de proyectos ni implica que todos sean IA o estén en producción. Cada caso se presenta una vez por su dimensión principal.","A curated set of documented cases from OMINT (6), Knowing LLC (4) and RD / MPA (5). This is not an all-time project total or a claim that every case uses AI or is in production. Each case appears once under its primary dimension.")[lang]}</p></header>
 <nav aria-label={tr("Filtrar casos","Filter cases")[lang]} className="digital-evidence-filters"><button type="button" aria-pressed={focus==="all"} onClick={()=>setFocus("all")}>{tr("Todos","All")[lang]} · 15</button>{groups.map(g=><button key={g.key} type="button" aria-pressed={focus===g.key} onClick={()=>setFocus(g.key)}>{g.title[lang]} · {entries.filter(e=>e.group===g.key).length}</button>)}</nav>
 <div aria-live="polite" className="digital-evidence-groups">{groups.filter(g=>focus==="all"||g.key===focus).map(g=><section key={g.key} className="digital-evidence-group"><h3>{g.title[lang]} <span>{entries.filter(e=>e.group===g.key).length}</span></h3><p>{g.desc[lang]}</p><div className="digital-evidence-grid">{entries.filter(e=>e.group===g.key).map(e=><article data-case={e.title.en} key={e.title.en} className="digital-evidence-card"><small>{e.org} · {groupLabel(e.group)}</small><h4>{e.title[lang]}</h4><p>{e.role[lang]}</p><div className="digital-evidence-stage">{e.stage[lang]}</div>{e.href&&<Link href={e.href.startsWith("#")?e.href:e.href+"&lang="+lang}>{tr("Ver contexto →","View context →")[lang]}</Link>}</article>)}</div></section>)}</div>
 </section>
}
