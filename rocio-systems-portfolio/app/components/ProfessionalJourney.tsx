"use client";
import Link from "next/link";
import { PortfolioWelcome, TypedText } from "./PortfolioWelcome";
import LocalizedContent from "./LocalizedContent";
import { usePortfolioExperience } from "./PortfolioExperience";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { playConstellation, prefersReducedMotion, QUICK } from "./constellation";
import { preload } from "react-dom";
import EducationOverview from "./EducationOverview";
import MobileNavigation from "./MobileNavigation";
import { groups } from "./portfolio-projects";
import CareerFoundations from "./CareerFoundations";
import HomeOverview from "./HomeOverview";
import PublicCVDownloads from "./PublicCVDownloads";
import HomeSections,{HomeProjects} from "./HomeSections";
import "./home.css";
import integral from "./integral-preview.module.css";

import {ExecutiveFeatured, DigitalEvidenceBanner} from "./ExecutiveEvidence";
import cv from "./executive-cv.json";
type Lang = "es" | "en";
type Copy = { es: string; en: string };
const t = (copy: Copy, lang: Lang) => copy[lang];
const local = (value: string | Copy, lang: Lang) => typeof value === "string" ? value : value[lang];
const projectAnchor = (title: string | Copy) => "project-" + local(title,"es").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");

const systemPaths = [
  { id:"architecture", label:{es:"Arquitectura",en:"Architecture"}, question:{es:"¿Qué configuración está produciendo el problema?",en:"What configuration is producing the problem?"}, case:{es:"RD Consulting · The Knowing Agency",en:"RD Consulting · The Knowing Agency"}, action:{es:"Diseñé con el founder una arquitectura operativa y la llevé a un sistema de proyectos en Attio: pipelines, etapas y unidades de trabajo.",en:"With the founder, I designed an operating architecture and implemented it as a project system in Attio: pipelines, stages and work units."}, outcome:{es:"De una reorganización a una forma de trabajo visible y operable.",en:"From reorganization to a visible, workable operating model."} },
  { id:"change", label:{es:"Cambio",en:"Change"}, question:{es:"¿Qué necesita cambiar para que la solución se adopte?",en:"What must change for the solution to be adopted?"}, case:{es:"Microsoft Dynamics 365 · Grupo OMINT",en:"Microsoft Dynamics 365 · Grupo OMINT"}, action:{es:"Conduje una transformación incremental del flujo de CRM, articulando áreas usuarias, migración e integración con el core de ventas.",en:"I led an incremental transformation of a CRM flow, aligning business teams, migration and integration with the sales core."}, outcome:{es:"De 48 a 24 pasos (−50%) y 100% de aceptación en validación.",en:"From 48 to 24 steps (−50%) and 100% acceptance in validation."} },
  { id:"delivery", label:{es:"Delivery",en:"Delivery"}, question:{es:"¿Cómo hacemos gobernable la complejidad?",en:"How do we make complexity governable?"}, case:{es:"Delivery tecnológico · Grupo OMINT",en:"Technology delivery · Grupo OMINT"}, action:{es:"Institucionalicé un lifecycle end-to-end y su gobernanza en Jira, conectando definición, prioridades, desarrollo, QA y adopción.",en:"I institutionalized an end-to-end lifecycle and its governance in Jira, connecting definition, priorities, development, QA and adoption."}, outcome:{es:"25+ iniciativas simultáneas, 5 proveedores y equipo interno, 40+ stakeholders alineados.",en:"25+ concurrent initiatives, 5 vendors and an in-house team, 40+ stakeholders aligned."} },
  { id:"capability", label:{es:"Capacidades",en:"Capability"}, question:{es:"¿Qué debe poder sostener el equipo después?",en:"What should the team be able to sustain afterward?"}, case:{es:"RD Consulting · The Knowing Agency",en:"RD Consulting · The Knowing Agency"}, action:{es:"Diseñé y di capacitaciones online sobre Attio y sus funciones de IA, conectadas con los procesos reales del equipo.",en:"I designed and delivered online training on Attio and its AI capabilities, connected to the team's real processes."}, outcome:{es:"El equipo pasó de conocer la herramienta a usarla en su trabajo diario.",en:"The team moved from knowing the tool to using it in their daily work."} },
];

const flow = [
  { code:"FRICTION", number:"01", title:{es:"Discernir para decidir",en:"Discern to decide"}, body:{es:"Detectar dónde está la fricción real. Distinguir entre ruido y señal. Identificar qué configuraciones generan resistencia.",en:"Detect where the real friction lives. Distinguish noise from signal. Identify which configurations generate resistance."}},
  { code:"LEAD", number:"02", title:{es:"Observar para orientar",en:"Observe to orient"}, body:{es:"Identificar los patrones invisibles que operan en el sistema. Ver lo que frena antes de proponer lo que mueve.",en:"Identify the invisible patterns operating within the system. See what holds it back before proposing what moves it."}},
  { code:"OWNERSHIP", number:"03", title:{es:"Elegir para construir",en:"Choose to build"}, body:{es:"Recuperar agencia sobre el sistema. Definir sobre qué se puede actuar realmente y desde ahí construir.",en:"Recover agency over the system. Define what can actually be acted upon, and build from there."}},
  { code:"WISDOM", number:"04", title:{es:"Comprender para responder",en:"Understand to respond"}, body:{es:"Integrar la información del sistema. Reconocer qué intervención corresponde. No toda fricción requiere la misma respuesta.",en:"Integrate the system's information. Recognize which intervention fits. Not every friction calls for the same response."}},
];

const profileMetrics = [
  {n:"19+",label:{es:"Años de trayectoria",en:"Years of experience"},title:{es:"Transformación a través de sistemas",en:"Transformation through systems"},detail:{es:"19+ años diseñando y reconfigurando sistemas, procesos y capacidades en organizaciones públicas y privadas, con casi una década principalmente en tecnología y transformación digital.",en:"19+ years designing and reconfiguring systems, processes and capabilities across public and private organizations, with nearly a decade focused primarily on technology and digital transformation."},toolkit:{es:["Systems Architecture","Change Management","Digital Transformation","Process Reengineering"],en:["Systems Architecture","Change Management","Digital Transformation","Process Reengineering"]}},
  {n:"40+",label:{es:"Stakeholders articulados",en:"Stakeholders aligned"},title:{es:"Coordinación en sistemas complejos",en:"Coordination across complex systems"},detail:{es:"Articulación de 40+ stakeholders en un ecosistema de 5 proveedores tecnológicos y un equipo interno, con prioridades y dependencias compartidas.",en:"Alignment of 40+ stakeholders across an ecosystem of 5 technology vendors and an in-house team, with shared priorities and dependencies."},toolkit:{es:["Stakeholder Management","Governance","Vendor Management","Priorización"],en:["Stakeholder Management","Governance","Vendor Management","Prioritization"]}},
  {n:"25+",label:{es:"Iniciativas simultáneas",en:"Concurrent initiatives"},title:{es:"Delivery E2E & Operaciones",en:"E2E Delivery & Operations"},detail:{es:"Escalé de 5 a 25+ iniciativas tecnológicas simultáneas, 5 proveedores y desarrollo interno, articulando a 40+ stakeholders. 50+ iniciativas gestionadas a lo largo de la trayectoria en la unidad (estimación histórica, no simultáneas).",en:"Scaled from 5 to 25+ concurrent technology initiatives, 5 vendors plus in-house development, and alignment with 40+ stakeholders. 50+ initiatives managed across the period in the unit (historical estimate, not concurrent)."},toolkit:{es:["IT Delivery","E2E Delivery","Operations","Vendor Management"],en:["IT Delivery","E2E Delivery","Operations","Vendor Management"]}},
  {n:"30+",label:{es:"Profesionales liderados",en:"Professionals led"},title:{es:"Liderazgo & Capability Building",en:"Leadership & Capability Building"},detail:{es:"Liderazgo de 30+ profesionales QA/testing y desarrollo de líderes desde roles técnicos para operar células con autonomía, dentro de una configuración de 7 células dinámicas.",en:"Leadership of 30+ QA/testing professionals and development of leaders from technical roles to operate autonomous cells, within a configuration of 7 dynamic cells."},toolkit:{es:["Capability Building","Leadership Development","Team Autonomy","Agile"],en:["Capability Building","Leadership Development","Team Autonomy","Agile"]}},
  {n:"3",label:{es:"Soluciones de IA en OMINT",en:"AI solutions at OMINT"},title:{es:"IA aplicada a operaciones",en:"AI applied to operations"},detail:{es:"En OMINT lideré dos soluciones de IA desde su definición y construcción; validé, identifiqué brechas y contribuí a reorientar una tercera hasta producción.",en:"At OMINT I led two AI solutions from definition and development; I validated, identified gaps and contributed to redirecting a third through to production."},toolkit:{es:["IA aplicada","Automatización","Delivery","Adopción"],en:["Applied AI","Automation","Delivery","Adoption"]}},
  {n:"2°",label:{es:"Premio AI Weekend 2026",en:"AI Weekend 2026 award"},title:{es:"SkillPath Flow · Innovación aplicada",en:"SkillPath Flow · Applied innovation"},detail:{es:"Co-creación y liderazgo funcional de SkillPath Flow, MVP de una solución con IA generativa reconocida con el 2° Premio en AI Weekend San Rafael 2026.",en:"Co-creation and functional leadership of SkillPath Flow, a generative AI solution MVP recognized with 2nd Prize at AI Weekend San Rafael 2026."},toolkit:{es:["Product Design","Applied AI","Gamification","Functional Architecture"],en:["Product Design","Applied AI","Gamification","Functional Architecture"]}},
];

function FlowField(){
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current;if(!canvas)return;
    const ctx=canvas.getContext("2d");if(!ctx)return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particles=Array.from({length:72},()=>({p:Math.random(),speed:.0007+Math.random()*.0015,segment:Math.floor(Math.random()*4),size:.7+Math.random()*1.8,gold:Math.random()<.18}));
    let frame=0,raf=0,w=0,h=0;
    const resize=()=>{const box=canvas.getBoundingClientRect();const dpr=Math.min(window.devicePixelRatio||1,2);w=box.width;h=box.height;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)};
    const point=(a:{x:number;y:number},b:{x:number;y:number},p:number,cx:number,cy:number)=>{const c1={x:cx+(a.x-cx)*.2,y:cy+(a.y-cy)*.2};const c2={x:cx+(b.x-cx)*.2,y:cy+(b.y-cy)*.2};const q0={x:a.x+(c1.x-a.x)*p,y:a.y+(c1.y-a.y)*p};const q1={x:c1.x+(cx-c1.x)*p,y:c1.y+(cy-c1.y)*p};const q2={x:cx+(c2.x-cx)*p,y:cy+(c2.y-cy)*p};const r0={x:q0.x+(q1.x-q0.x)*p,y:q0.y+(q1.y-q0.y)*p};const r1={x:q1.x+(q2.x-q1.x)*p,y:q1.y+(q2.y-q1.y)*p};return{x:r0.x+(r1.x-r0.x)*p,y:r0.y+(r1.y-r0.y)*p}};
    const draw=()=>{ctx.clearRect(0,0,w,h);const cx=w/2,cy=h/2,rx=Math.min(w*.42,520),ry=Math.min(h*.42,360);const nodes=[{x:cx,y:cy-ry},{x:cx+rx,y:cy},{x:cx,y:cy+ry},{x:cx-rx,y:cy}];
      for(let i=0;i<4;i++){const a=nodes[i],b=nodes[(i+1)%4];const c1x=cx+(a.x-cx)*.2,c1y=cy+(a.y-cy)*.2,c2x=cx+(b.x-cx)*.2,c2y=cy+(b.y-cy)*.2;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.bezierCurveTo(c1x,c1y,c2x,c2y,b.x,b.y);ctx.strokeStyle="rgba(196,90,211,.18)";ctx.lineWidth=12;ctx.stroke();ctx.strokeStyle="rgba(208,96,217,.42)";ctx.lineWidth=2;ctx.stroke()}
      particles.forEach(p=>{if(!reduced){p.p+=p.speed;if(p.p>1){p.p=0;p.segment=(p.segment+1)%4}}const pos=point(nodes[p.segment],nodes[(p.segment+1)%4],p.p,cx,cy);ctx.beginPath();ctx.arc(pos.x,pos.y,p.size,0,Math.PI*2);ctx.fillStyle=p.gold?"rgba(150,123,69,.8)":"rgba(234,164,240,.72)";ctx.fill()});
      const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,Math.min(w,h)*.25);glow.addColorStop(0,"rgba(208,96,217,.24)");glow.addColorStop(1,"rgba(156,77,255,0)");ctx.fillStyle=glow;ctx.beginPath();ctx.arc(cx,cy,Math.min(w,h)*.25,0,Math.PI*2);ctx.fill();ctx.save();ctx.translate(cx,cy);ctx.rotate(frame*.002);ctx.setLineDash([18,12]);ctx.strokeStyle="rgba(150,123,69,.28)";ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,Math.min(w,h)*.12,0,Math.PI*2);ctx.stroke();ctx.restore();frame++;if(!reduced)raf=requestAnimationFrame(draw)};
    resize();draw();window.addEventListener("resize",resize);return()=>{window.removeEventListener("resize",resize);cancelAnimationFrame(raf)};
  },[]);
  return <canvas ref={ref} className="flow-field" aria-hidden="true"/>;
}

const heroPhrases:Copy[]=[
  {es:"Si no ves el sistema, automatizás el caos.",en:"If you don’t see the system, you automate the chaos."},
  {es:"La tecnología es un medio, no un fin en sí mismo.",en:"Technology is a means, not an end in itself."},
  {es:"Construyo sistemas reutilizables y equipos autónomos.",en:"I build reusable systems and autonomous teams."},
];
function HeroPhraseCarousel({lang}:{lang:Lang}){
  const [current,setCurrent]=useState(0);
  const [paused,setPaused]=useState(false);
  const [reduced,setReduced]=useState(false);
  const [hovered,setHovered]=useState(false);
  const [focused,setFocused]=useState(false);
  useEffect(()=>{const m=window.matchMedia("(prefers-reduced-motion: reduce)");const sync=()=>setReduced(m.matches);sync();m.addEventListener("change",sync);return()=>m.removeEventListener("change",sync)},[]);
  useEffect(()=>{if(paused||reduced||hovered||focused)return;const id=window.setInterval(()=>{if(!document.hidden)setCurrent(i=>(i+1)%heroPhrases.length)},6500);return()=>window.clearInterval(id)},[paused,reduced,hovered,focused]);
  // Frase que se arma: al cargar y cada vez que cambia la frase, la frase se forma con puntos (los puntos toman el color de la letra).
  // Solo para comparar en la vista previa: ?globo=marfil muestra el globito marfil; sin eso, transparente.
  const [globo,setGlobo]=useState<string|undefined>(undefined);
  useEffect(()=>{if(new URLSearchParams(window.location.search).get("globo")==="marfil")setGlobo("marfil")},[]);
  const stackRef=useRef<HTMLDivElement>(null);const canvasRef=useRef<HTMLCanvasElement>(null);const shownRef=useRef<number|null>(null);
  useLayoutEffect(()=>{const stack=stackRef.current,canvas=canvasRef.current,prev=shownRef.current;shownRef.current=current;
    if(!stack||!canvas)return;if(prev===current||prefersReducedMotion()){delete stack.dataset.assembling;return}
    const item=stack.querySelectorAll<HTMLElement>(".rd-hero-phrase-item")[current];if(!item)return;
    stack.dataset.constellation="on";stack.dataset.assembling="1";
    return playConstellation({target:item,host:stack,canvas,timing:QUICK,color:"#4d2a70",onReveal:()=>{delete stack.dataset.assembling}});
  },[current]);
  return <div className="home-hero-phrase rd-hero-phrase-carousel" data-globo={globo} role="group" aria-label={lang==="es"?"Frases de posicionamiento":"Positioning statements"} onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}>
    <div ref={stackRef} className="rd-hero-phrase-stack" data-constellation="on" data-assembling="1">
      <canvas ref={canvasRef} className="rd-phrase-constellation" aria-hidden="true"/>
      {heroPhrases.map((phrase,i)=><p key={i} className="rd-hero-phrase-item" data-active={i===current} aria-hidden={i!==current}>{phrase[lang]}</p>)}
    </div>
    <div className="rd-hero-phrase-controls" role="group" aria-label={lang==="es"?"Elegir frase o pausar la rotación":"Choose a statement or pause rotation"}>
      <button type="button" className="rd-phrase-pause" aria-label={lang==="es"?"Frase anterior":"Previous statement"} onClick={()=>{setCurrent(i=>(i+heroPhrases.length-1)%heroPhrases.length);setPaused(true)}}>‹</button>
      {heroPhrases.map((_,i)=><button key={i} type="button" className="rd-phrase-dot" aria-label={lang==="es"?"Frase "+(i+1)+" de 3":"Statement "+(i+1)+" of 3"} aria-pressed={i===current} onClick={()=>{setCurrent(i);setPaused(true)}}><span aria-hidden="true"/></button>)}
      <button type="button" className="rd-phrase-pause" aria-label={lang==="es"?"Frase siguiente":"Next statement"} onClick={()=>{setCurrent(i=>(i+1)%heroPhrases.length);setPaused(true)}}>›</button>
      <span aria-live="polite" style={{fontSize:10,margin:"0 4px",color:"var(--rd-champagne)"}}>{current+1}/{heroPhrases.length}</span>
      {!reduced&&<button type="button" className="rd-phrase-pause" aria-label={lang==="es"?(paused?"Reanudar rotación":"Pausar rotación"):(paused?"Resume rotation":"Pause rotation")} aria-pressed={paused} onClick={()=>setPaused(p=>!p)}><span aria-hidden="true">{paused?"▶":"Ⅱ"}</span></button>}
      {reduced&&<span className="rd-phrase-reduced" aria-label={lang==="es"?"Rotación automática desactivada":"Automatic rotation off"}>Ⅱ</span>}
    </div>
  </div>
}

export default function Home({integratedHome=false}:{integratedHome?:boolean}){
  if(integratedHome){
    preload("/puerto-madero-noche-rd-web-v1.webp",{as:"image",type:"image/webp",fetchPriority:"high"});
    preload("/rocio-portrait-rd-consulting-v2.jpeg",{as:"image",fetchPriority:"high"});
    preload("/rd-portfolio-mobile-alpha.png",{as:"image",crossOrigin:"anonymous",fetchPriority:"high"});
  }
  const {lang,setLang}=usePortfolioExperience();
  const [executivePrimary,...executiveOther]=cv.headline[lang].split(" | ");
  const [aboutExpanded,setAboutExpanded]=useState(false);
  const [openAboutSection,setOpenAboutSection]=useState<string | null>(null);
  const [activeMetric,setActiveMetric]=useState<number | null>(null);
  const [activePath,setActivePath]=useState(0);
  const [storyStep,setStoryStep]=useState(0);
  const chapters=[
  {
    "label": {
      "es": "01 · El origen",
      "en": "01 · The origin"
    },
    "title": {
      "es": "Descubrir mi capacidad de transformar sistemas.",
      "en": "Discovering my ability to transform systems."
    },
    "body": {
      "es": "Antes de la universidad, en Licencias de Conducir de Quilmes, reconfiguré recursos existentes para crear un sistema de turnos reutilizable. La tecnología ya era un medio para resolver problemas.",
      "en": "Before university, at the Quilmes driving licence office, I reconfigured existing resources to create a reusable ticket system. Technology was already a means of solving problems."
    },
    "image": "/portfolio-licencias-quilmes.webp",
    "caption": {
      "es": "Referencia del lugar · fuente original: El Club del Manejo",
      "en": "Location reference · original source: El Club del Manejo"
    },
    "href": "/recorrido#origin"
  },
  {
    "label": {
      "es": "02 · Formación aplicada",
      "en": "02 · Applied knowledge"
    },
    "title": {
      "es": "Los problemas son transversales. Las disciplinas suelen ser verticales.",
      "en": "Problems cross boundaries. Disciplines tend to be vertical."
    },
    "body": {
      "es": "Licenciada en Humanidades y Ciencias Sociales con orientación en Políticas Públicas (UNQ), promedio 8,75. Más de seis años de experiencia en investigación aplicada a instrumentos de financiamiento alternativo para gobiernos locales, con foco en bonos y fideicomisos municipales y apoyo de becas y subsidios. Mientras estudiaba, aplicaba el conocimiento en organizaciones públicas: planeamiento estratégico, proyectos, análisis institucional, negociación y cambio.",
      "en": "Degree in Humanities and Social Sciences with a concentration in Public Policy (UNQ), academic average 8.75/10. More than six years of applied research experience in alternative financing instruments for local governments, focused on municipal bonds and trusts, supported by scholarships and grants. While studying, I applied knowledge in public organizations: strategic planning, projects, institutional analysis, negotiation and change."
    },
    "image": "/portfolio-congreso-2014.webp",
    "caption": {
      "es": "Congreso · San Juan, 2014 · archivo personal",
      "en": "Congress · San Juan, 2014 · personal archive"
    },
    "href": "/recorrido#formation"
  },
  {
    "label": {
      "es": "03 · Sistemas y tecnología",
      "en": "03 · Systems and technology"
    },
    "title": {
      "es": "De la transformación organizacional a los sistemas informáticos.",
      "en": "From organizational transformation to software systems."
    },
    "body": {
      "es": "Integré el equipo que lideró GDEQui. Esa experiencia me llevó a formarme como analista funcional y trabajar en GCBA, integrando reingeniería, testing, soporte y mis primeras prácticas Kanban y Scrum.",
      "en": "I joined the team leading GDEQui. This experience led me to train as a functional analyst and work in the Buenos Aires City Government, integrating reengineering, testing, support and my first Kanban and Scrum practices."
    },
    "image": "/portfolio-gdequi-capacitacion.webp",
    "caption": {
      "es": "GDEQui · capacitación · archivo personal",
      "en": "GDEQui · training · personal archive"
    },
    "href": "/portfolio#case-heading-municipal"
  },
  {
    "label": {
      "es": "04 · Transformar el delivery",
      "en": "04 · Transforming delivery"
    },
    "title": {
      "es": "Recuperar el delivery transformando el sistema que lo produce.",
      "en": "Recovering delivery by transforming the system behind it."
    },
    "body": {
      "es": "En Arbusta, como PM de una unidad de testing, trasladé prácticas ágiles desde GCBA, diseñé herramientas, facilité a más de 30 profesionales y recuperé dos cuentas estratégicas.",
      "en": "At Arbusta, as PM of a testing unit, I transferred Agile practices from GCBA, designed tools, facilitated learning for 30+ professionals and recovered two strategic accounts."
    },
    "image": "/portfolio-arbusta-equipo.webp",
    "caption": {
      "es": "Arbusta · equipo de uno de los turnos · archivo personal",
      "en": "Arbusta · one of the shift teams · personal archive"
    },
    "href": "/portfolio#case-heading-people"
  },
  {
    "label": {
      "es": "05 · Complejidad y escala",
      "en": "05 · Complexity and scale"
    },
    "title": {
      "es": "Hacer gobernable la complejidad tecnológica.",
      "en": "Making technology complexity governable."
    },
    "body": {
      "es": "En Grupo OMINT articulé equipos, proveedores y áreas de negocio para escalar el delivery tecnológico, con 25+ iniciativas simultáneas, gobernanza end-to-end y transformación de procesos críticos.",
      "en": "At Grupo OMINT, I aligned teams, vendors and business areas to scale technology delivery, with 25+ concurrent initiatives, end-to-end governance and transformation of critical processes."
    },
    "image": "/dashboard-transformacion-v16.png",
    "caption": {
      "es": "Visual de referencia · desarrollo actual",
      "en": "Reference visual · current project"
    },
    "href": "/portfolio#case-heading-delivery"
  },
  {
    "label": {
      "es": "06 · Consultoría propia",
      "en": "06 · Independent consulting"
    },
    "title": {
      "es": "De la experiencia al desarrollo de mi propia consultora.",
      "en": "From experience to building my own consultancy."
    },
    "body": {
      "es": "Hoy continúo diseñando sistemas y liderando el delivery tecnológico desde mi propia consultora, RD Consulting. Allí integro estrategia, procesos, tecnología e IA aplicada para materializar soluciones sostenibles.",
      "en": "Today I continue designing systems and leading technology delivery through my own consultancy, RD Consulting. There I integrate strategy, processes, technology and applied AI to build sustainable solutions."
    },
    "image": "/skillpath-flow-journey-v11.png",
    "caption": {
      "es": "SkillPath Flow · MVP premiado",
      "en": "SkillPath Flow · award-winning MVP"
    },
    "href": "#flow"
  }
];
  const chapter=chapters[storyStep];
  useEffect(()=>{if(!integratedHome||typeof IntersectionObserver==="undefined")return;const els=Array.from(document.querySelectorAll<HTMLElement>(".integrated-home > section > *, .integrated-home > .home-journey > *, .integrated-home > section .container > *, .integrated-home > section [class*=\"card\"]"));els.forEach(el=>{el.classList.add("rv");const sib=el.parentElement?Array.from(el.parentElement.children).indexOf(el):0;el.style.transitionDelay=`${Math.min(sib,5)*90}ms`});const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("rv-in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -40px 0px"});els.forEach(el=>io.observe(el));return()=>io.disconnect()},[integratedHome]);
  useEffect(()=>{const requested=new URLSearchParams(window.location.search).get("lang");const saved=window.localStorage.getItem("mpa-lang");const initial=requested==="en"||requested==="es"?requested:saved;if(initial==="en"||initial==="es"){setLang(initial);document.documentElement.lang=initial;window.localStorage.setItem("mpa-lang",initial)}},[]);
  useEffect(()=>{
    if(!window.location.hash.startsWith("#project-"))return;
    let active=true;
    void document.fonts.ready.then(()=>{if(active){const target=document.getElementById(window.location.hash.slice(1));let ancestor=target?.parentElement;while(ancestor){if(ancestor instanceof HTMLDetailsElement)ancestor.open=true;ancestor=ancestor.parentElement;}target?.scrollIntoView({behavior:"instant",block:"start"});}});
    return()=>{active=false;};
  },[]);
  const changeLanguage=(next:Lang)=>{setLang(next);window.localStorage.setItem("mpa-lang",next);document.documentElement.lang=next};
  return <LocalizedContent><main className={integratedHome?"integrated-home":undefined}>
    <div className="cosmos" aria-hidden="true"><span className="nebula n1"/><span className="nebula n2"/><span className="stars"/></div>
    <nav className="nav-shell" aria-label={lang==="es"?"Navegación principal":"Main navigation"}><div className="nav-inner">
      <a className="brand" href="/"><img src="/rd-consulting-symbol.png" alt="RD — Rocío Dopazo"/><span style={{display:"flex",flexDirection:"column",gap:2}}>Rocío Dopazo<small style={{fontSize:".65em",letterSpacing:".16em",color:"#967b45"}}>PORTFOLIO</small></span></a>
      {integratedHome?<div className="nav-links"><a href="/recorrido#journey">{lang==="es"?"Mi recorrido":"My journey"}</a><a href="/#proyectos">{lang==="es"?"Proyectos":"Projects"}</a><a href="/creativo">{lang==="es"?"Espacio creativo":"Creative space"}</a><a href="/#profile">{lang==="es"?"Mi enfoque":"My approach"}</a><a href="/#contact">{lang==="es"?"Contacto":"Contact"}</a></div>:<div className="nav-links"><a href="/proyectos">Portfolio</a><a href="/recorrido#origin">{lang==="es"?"Mi recorrido":"My journey"}</a><a href="/recorrido#journey">{lang==="es"?"Mapa interactivo":"Interactive map"}</a><a href="/creativo">{lang==="es"?"Espacio creativo":"Creative space"}</a><a href="/capacitacion">{lang==="es"?"Capacitación":"Training"}</a><a href="/comunicacion">{lang==="es"?"Estrategia y comunicación":"Strategy & communication"}</a><a href="/cv">CV</a><a href="https://consulting.rociodopazo.com/" target="_blank" rel="noreferrer">RD Consulting ↗</a><a href="#profile">{lang==="es"?"Sobre mí":"About"}</a><a href="#contact">{lang==="es"?"Contacto":"Contact"}</a></div>}
      <MobileNavigation lang={lang}/>
      {integratedHome&&<a className="home-nav-cv" href="/cv">CV</a>}
      <div className="language"><a className={lang==="es"?"active":""} href="/?lang=es" onClick={()=>changeLanguage("es")} aria-current={lang==="es"?"true":undefined}>ES</a><a className={lang==="en"?"active":""} href="/?lang=en" onClick={()=>changeLanguage("en")} aria-current={lang==="en"?"true":undefined}>EN</a></div>
    </div></nav>
    <header id="top" className="hero"><picture aria-hidden="true"><source type="image/webp" srcSet="/puerto-madero-noche-rd-web-v1.webp"/><img className="hero-city" src="/puerto-madero-noche-rd-original.png" alt="" aria-hidden="true" fetchPriority="high"/></picture><div className="container hero-layout">
      {integratedHome&&<>
        <div className="home-hero-identity">
          <h1>Rocío Dopazo</h1>
          <p className="rd-executive-title"><span className="rd-executive-title-discipline">{executivePrimary}</span> | {executiveOther.join(" | ")}</p>
        </div>
        <figure className="hero-portrait"><img src="/rocio-portrait-rd-consulting-v2.jpeg" fetchPriority="high" alt={lang==="es"?"Retrato profesional de Rocío Dopazo":"Professional portrait of Rocío Dopazo"}/><figcaption>Systems &amp; Change Architect</figcaption></figure>
      </>}
      <div className="hero-content">
        {!integratedHome&&<><p className="eyebrow">Systems &amp; Change Architect · {lang==="es"?"Automatización con IA":"AI Automation"}</p><h1>Rocío Dopazo</h1><p className="hero-role" style={{marginTop:8}}>{cv.headline[lang]}</p></>}
        {integratedHome?<>
          <HeroPhraseCarousel lang={lang}/>
          <p className="rd-executive-value"><span className="rd-value-lead">{lang==="es"?"19 años de trayectoria. Diseño y conduzco sistemas de trabajo más eficaces, eficientes y autónomos. Integro comunicación, procesos, personas y tecnología para transformar organizaciones":"19 years of professional experience. I design and lead work systems to make them more effective, efficient and autonomous. I integrate communication, processes, people and technology to transform organizations"}</span><span className="rd-value-desktop">{lang==="es"?", con más de 10 años en implementación y adopción tecnológica y más de 3 en automatización e IA generativa.":", with 10+ years in technology implementation and adoption and 3+ in automation and generative AI."}</span><span className="rd-value-mobile" aria-hidden="true">.</span></p><p className="rd-executive-experience rd-value-mobile">{lang==="es"?"Más de 10 años en implementación y adopción tecnológica y más de 3 en automatización e IA generativa.":"10+ years in technology implementation and adoption and 3+ in automation and generative AI."}</p>
          <div className="rd-hero-metrics" aria-label={lang==="es"?"Resultados ejecutivos":"Executive outcomes"}>
            <div><b className={integral.heroRange}>5→25+</b><span>{lang==="es"?"iniciativas simultáneas":"concurrent initiatives"}</span></div>
            <div><b>20+</b><span>{lang==="es"?"iniciativas de IA aplicada, automatización y desarrollo digital":"applied AI, automation and digital development initiatives"}</span></div>
            <div><b>−50%</b><span>{lang==="es"?"pasos en un flujo crítico de CRM":"steps in a critical CRM workflow"}</span></div>
            <div><b>30+</b><span>{lang==="es"?"profesionales en una unidad de delivery · 7 células":"professionals in one delivery unit · 7 teams"}</span></div>
          </div>
        </>:<><p className="hero-tagline">{lang==="es"?"La tecnología siempre es un medio, nunca un fin en sí mismo.":"Technology is always a means, never an end in itself."}</p><p className="hero-promise">{lang==="es"?"Diseño y transformo sistemas organizacionales integrando estrategia, procesos, personas y tecnología para resolver problemas complejos y desarrollar capacidades sostenibles.":"I design and transform organizational systems, integrating strategy, processes, people and technology to solve complex problems and build sustainable capabilities."}</p></>}
        <details className="hero-profile-details"><summary>{lang==="es"?"Mi actividad actual y perfil profesional":"Current work and professional profile"}</summary><p className="hero-role">{integratedHome?(lang==="es"?"Gestión del cambio":"Change Management"):<>Systems &amp; Change Architect <span>·</span> IT Delivery <span>·</span> Change Management</>}</p><p className="hero-location">Buenos Aires, Argentina</p>
        <p className="availability">{lang==="es"?"Actualmente lidero RD Consulting y desarrollo proyectos de sistemas y transformación tecnológica.":"Open to remote roles and hybrid opportunities. I currently lead my own consultancy, RD Consulting, developing systems and technology transformation projects."}</p></details>
        {!integratedHome&&<div className="hero-actions" style={{marginBottom:14}}><Link className="button secondary" href="/cambio">{lang==="es"?"Cambio organizacional":"Organizational change"}</Link><Link className="button secondary" href="/tecnologia">{lang==="es"?"Tecnología e IA":"Technology & AI"}</Link><Link className="button secondary" href="/comunicacion-capacitacion">{lang==="es"?"Comunicación y capacitación":"Communication & training"}</Link></div>}<div className="hero-actions"><Link className="button primary" href={"/casos?lang="+lang}>{lang==="es"?"Ver casos y resultados":"See cases and outcomes"}</Link><PublicCVDownloads lang={lang}/>{integratedHome&&<Link className="button secondary" href="/#contact">{lang==="es"?"Contacto":"Contact"}</Link>}<a className="hero-consulting-link" href="https://consulting.rociodopazo.com/" target="_blank" rel="noreferrer">{lang==="es"?"Si querés saber más, conocé RD Consulting":"To learn more, explore RD Consulting"}<b aria-hidden="true">↗</b></a></div>
      </div>
      {!integratedHome&&<figure className="hero-portrait"><img src="/rocio-portrait-final-v7.jpeg" alt="Retrato profesional de Rocío Dopazo"/><figcaption>Systems &amp; Change Architect</figcaption></figure>}
    </div></header>
    {integratedHome?<><ExecutiveFeatured lang={lang}/><DigitalEvidenceBanner lang={lang}/><HomeOverview lang={lang}/><HomeSections lang={lang}/></>:<>
    <section className="entry-portals" aria-label={lang==="es"?"Explorá las páginas del portfolio":"Explore the portfolio pages"}>
      <a href="/proyectos"><span>{lang==="es"?"PROYECTOS E IMÁGENES":"PROJECTS & IMAGES"}</span><strong>{lang==="es"?"Portfolio con fotos":"Photo portfolio"}</strong><p>{lang==="es"?"La galería completa de productos, sistemas y experiencias.":"The full gallery of products, systems and experiences."}</p></a>
      <a href="/recorrido#journey"><span>{lang==="es"?"EXPLORACIÓN INTERACTIVA":"INTERACTIVE EXPLORATION"}</span><strong>{lang==="es"?"El mapa de mi trayectoria":"My career map"}</strong><p>{lang==="es"?"Mové el mapa y conectá las capacidades que fui construyendo.":"Move the map and connect the capabilities I built."}</p></a>
      <a href="/creativo"><span>{lang==="es"?"ARTE, VOZ Y NARRATIVA":"ART, VOICE & NARRATIVE"}</span><strong>{lang==="es"?"Espacio creativo":"Creative space"}</strong><p>{lang==="es"?"Obras y proyectos en una galería visual en movimiento.":"Works and projects in a moving visual gallery."}</p></a>
    </section>
    <aside className="metrics-ticker" aria-label={lang==="es"?"Experiencia profesional":"Professional experience"}><div className="ticker-track">{[0,1,2,3].map(copy=><div className="ticker-set" aria-hidden={copy!==0} key={copy}>{[
      {n:"19+",es:"Trayectoria",en:"Track record"},{n:"25+",es:"Iniciativas tech",en:"Tech initiatives"},{n:"30+",es:"Profesionales liderados",en:"Professionals led"},{n:"3",es:"Soluciones AI en producción",en:"AI solutions in production"},{n:"2°",es:"Premio AI Weekend 2026",en:"AI Weekend 2026 award"},{n:"",es:"Universidad · Cámara de Diputados — docencia y capacitación",en:"University · Chamber of Deputies — teaching and training"}
    ].map(item=><span className="ticker-item" key={`${copy}-${item.es}`}><b>{item.n}</b> {lang==="es"?item.es:item.en}<i>·</i></span>)}</div>)}</div></aside>
    <section id="story" className="section system-map-section narrative-home"><div className="container">
      <p className="section-kicker">{lang==="es"?"Una historia profesional":"A professional journey"}</p>
      <div className="system-map-heading"><div><h2>{lang==="es"?"Seis hitos. Una capacidad en evolución.":"Six milestones. One evolving capability."}</h2><p>{lang==="es"?"De la intervención organizacional a la arquitectura de sistemas y el delivery tecnológico.":"From organizational intervention to systems architecture and technology delivery."}</p></div><a href="/recorrido#origin">{lang==="es"?"Explorar los casos":"Explore the cases"} ↗</a></div>
      <div className="system-map-layout"><div className="system-map-choices" role="group" aria-label={lang==="es"?"Capítulos":"Chapters"}>{chapters.map((item,index)=><button key={index} type="button" className={storyStep===index?"active":""} aria-pressed={storyStep===index} onClick={()=>setStoryStep(index)}><span>0{index+1}</span>{t(item.label,lang).slice(5)}<b aria-hidden="true">↗</b></button>)}</div>
      <article className="system-map-case" aria-live="polite" key={storyStep}><small>0{storyStep+1} / 0{chapters.length} · {t(chapter.label,lang).slice(5)}</small><h3>{t(chapter.title,lang)}</h3>
      <figure style={{margin:"16px 0",overflow:"hidden",borderRadius:14,border:"1px solid rgba(150,123,69,.32)",background:"#170c24"}}>
      {chapter.image?<img src={chapter.image} alt={t(chapter.caption,lang)} style={{width:"100%",height:"auto",maxHeight:300,objectFit:"contain",display:"block"}} loading="lazy"/>:storyStep===0?<svg viewBox="0 0 480 200" role="img" aria-label={lang==="es"?"Ilustración de talonarios y números reutilizables":"Illustration of raffle tickets and reusable numbers"} style={{width:"100%",display:"block"}}>{["#a6c4ab","#d49ab2","#86b3b8"].map((color,i)=><g key={color} transform={"translate("+(35+i*8)+","+(35+i*29)+") rotate(-6 85 20)"}><rect width="175" height="48" rx="2" fill={color}/><path d="M40 0 V48" stroke="#31302f" strokeDasharray="3 3"/><text x="104" y="31" fill="#29312e" textAnchor="middle" fontSize="22" fontWeight="bold">1 – 100</text></g>)}<path d="M225 100 H265 M252 90 L265 100 L252 110" stroke="#967b45" strokeWidth="2" fill="none"/>{[1,2,3,4].map((n,i)=><g key={n} transform={"translate("+(286+(i%2)*78)+","+(22+Math.floor(i/2)*80)+")"}><rect width="67" height="67" rx="6" fill="#eee0cb" stroke="#967b45"/><rect x="4" y="4" width="59" height="59" rx="4" fill="none" stroke="#967b45"/><text x="33.5" y="42" textAnchor="middle" fill="#382541" fontSize="22" fontWeight="bold">{String(n).padStart(3,"0")}</text></g>)}</svg>:<svg viewBox="0 0 480 200" role="img" aria-label={lang==="es"?"Ilustración de relaciones sistémicas":"Illustration of systemic relationships"} style={{width:"100%",display:"block"}}><path d="M240 35 L115 155 L365 155 Z M240 35 L240 113 M115 155 L240 113 L365 155" stroke="#967b45" strokeWidth="2" fill="none"/>{[[240,35],[115,155],[365,155],[240,113]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i===3?16:10} fill={i===3?"#967b45":"#b374cc"}/>)}</svg>}
      <figcaption style={{padding:"6px 12px",fontSize:12,opacity:.8}}>{t(chapter.caption,lang)}</figcaption></figure>
      <p>{t(chapter.body,lang)}</p><a href={chapter.href}>{lang==="es"?"Profundizar":"Explore further"} →</a><div style={{marginTop:14}}><button type="button" className="button secondary" onClick={()=>setStoryStep((storyStep+1)%chapters.length)}>{storyStep===chapters.length-1?(lang==="es"?"Volver al origen":"Back to the origin"):(lang==="es"?"Siguiente capítulo":"Next chapter")} →</button></div></article></div>
    </div></section>
    <section id="work" className="section portfolio-preview-section"><div className="container">
      <div className="portfolio-preview-heading"><div><p className="section-kicker">{lang==="es"?"Portfolio seleccionado":"Selected portfolio"}</p><h2>{lang==="es"?"Explorá lo que mi forma de pensar hace posible.":"Explore what my way of thinking makes possible."}</h2></div><a href="/portfolio">{lang==="es"?"Explorar el portfolio completo":"Explore the full portfolio"} <span aria-hidden="true">↗</span></a></div>
      <div className="portfolio-preview-grid">
        <a href="/portfolio" className="portfolio-preview-card"><span>01 · {lang==="es"?"ORGANIZACIONES":"ORGANIZATIONS"}</span><h3>{lang==="es"?"Transformaciones organizacionales":"Organizational transformations"}</h3><p>{lang==="es"?"Arquitectura operativa, delivery tecnológico, procesos críticos y desarrollo de capacidades en contextos reales.":"Operating architecture, technology delivery, critical processes and capability development in real contexts."}</p><b>{lang==="es"?"Ver casos de trayectoria":"View career cases"} →</b></a>
        <a href="/portfolio" className="portfolio-preview-card"><span>02 · {lang==="es"?"PRODUCTOS":"PRODUCTS"}</span><h3>{lang==="es"?"Productos y sistemas digitales":"Digital products and systems"}</h3><p>{lang==="es"?"Plataformas, experiencias y herramientas que convierten información y métodos en sistemas utilizables.":"Platforms, experiences and tools that turn information and methods into usable systems."}</p><b>{lang==="es"?"Explorar desarrollos":"Explore products"} →</b></a>
        <a href="https://consulting.rociodopazo.com/" target="_blank" rel="noreferrer" className="portfolio-preview-card portfolio-preview-mpa"><span>03 · RD CONSULTING</span><h3>{lang==="es"?"Práctica de consultoría":"Consulting practice"}</h3><p>{lang==="es"?"Arquitectura de sistemas, soluciones tecnológicas y transformación organizacional para desafíos que requieren una nueva configuración.":"Systems architecture, technology solutions and organizational transformation for challenges that require a new configuration."}</p><b>{lang==="es"?"Conocer RD Consulting":"Explore RD Consulting"} ↗</b></a>
        <a href="/capacitacion" className="portfolio-preview-card"><span>04 · {lang==="es"?"CAPACITACIÓN":"TRAINING"}</span><h3>{lang==="es"?"Capacitación y aprendizaje":"Training and learning"}</h3><p>{lang==="es"?"Diseño y facilito experiencias para que las personas comprendan, practiquen y sostengan el cambio.":"I design and facilitate experiences so people can understand, practice and sustain change."}</p><b>{lang==="es"?"Ver capacitación":"View training"} →</b></a>
        <a href="/comunicacion" className="portfolio-preview-card"><span>05 · {lang==="es"?"ESTRATEGIA Y COMUNICACIÓN":"STRATEGY &amp; COMMUNICATION"}</span><h3>{lang==="es"?"Estrategia y comunicación":"Strategy &amp; communication"}</h3><p>{lang==="es"?"Estrategia, dirección creativa y contenidos para que cada mensaje llegue a quien tiene que llegar.":"Strategy, creative direction and content so each message reaches the people it needs to reach."}</p><b>{lang==="es"?"Ver estrategia y comunicación":"View strategy and communication"} →</b></a>
      </div>
    </div></section>
    <section id="system-map" className="section system-map-section"><div className="container">
      <p className="section-kicker">{lang==="es"?"Un vistazo a mi portfolio":"A preview of my portfolio"}</p>
      <div className="system-map-heading"><div><h2>{lang==="es"?"Lo que construyo empieza por una forma de mirar.":"What I build starts with a way of seeing."}</h2><p>{lang==="es"?"Elegí una dimensión. Cada caso muestra una parte de la transformación; la conversación revela el sistema completo.":"Choose a dimension. Each case reveals part of the transformation; a conversation reveals the whole system."}</p></div><a href="/portfolio">{lang==="es"?"Entrar a mi portfolio":"Enter my portfolio"} <span aria-hidden="true">↗</span></a></div>
      <div className="system-map-layout"><div className="system-map-choices" role="group" aria-label={lang==="es"?"Explorar capacidades":"Explore capabilities"}>{systemPaths.map((path,index)=><button key={path.id} type="button" className={activePath===index?"active":""} aria-pressed={activePath===index} onClick={()=>setActivePath(index)}><span>0{index+1}</span>{t(path.label,lang)}<b aria-hidden="true">↗</b></button>)}</div><article className="system-map-case" aria-live="polite" key={systemPaths[activePath].id}><small>{t(systemPaths[activePath].label,lang)} · {t(systemPaths[activePath].case,lang)}</small><h3>{t(systemPaths[activePath].question,lang)}</h3><div className="system-map-sequence"><div><span>01 / {lang==="es"?"LA DECISIÓN":"THE DECISION"}</span><p>{t(systemPaths[activePath].action,lang)}</p></div><div><span>02 / {lang==="es"?"UNA SEÑAL DEL CAMBIO":"A SIGNAL OF CHANGE"}</span><p>{t(systemPaths[activePath].outcome,lang)}</p></div></div><a href="#contact">{lang==="es"?"¿Te resuena? Conversemos sobre tu sistema":"Does this resonate? Let's talk about your system"} →</a></article></div>
    </div></section>
    <section id="profile" className="section profile-section" data-content-version="about-v20"><div className="container narrow">
      <p className="section-kicker">{lang==="es"?"Sobre mí":"About"}</p>
      <h2>{lang==="es"
        ? "Mi trabajo es diseñar formas de trabajar que puedan evolucionar."
        : "My work is to design ways of working that can evolve."}
      </h2>
      <div className="gradient-rule"/>
      <p className="lead-copy">{lang==="es"?"Los problemas son transversales. Las disciplinas suelen ser verticales. Mi formación y mi trayectoria integran distintas disciplinas para responder a esa tensión.":"Problems cross boundaries. Disciplines tend to be vertical. My education and career integrate disciplines to address that tension."}</p><EducationOverview lang={lang}/><p className="education-continuing-note">{lang==="es"?"Formación complementaria en Design Thinking, UX, transformación digital, bases de datos y SQL, e IA aplicada con OpenAI Academy y Claude Academy (Anthropic).":"Additional training in Design Thinking, UX, digital transformation, databases and SQL, and applied AI through OpenAI Academy and Claude Academy (Anthropic)."}</p><p><a href="/recorrido#formation" style={{color:"#967b45"}}>{lang==="es"?"Explorar formación y metodología":"Explore education and methodology"} ↗</a></p><p className="lead-copy profile-thesis">{lang==="es"?"Arquitectura para diseñar. Delivery para materializar.":"Architecture to design. Delivery to make it real."}</p>
      <p className="lead-copy">{lang==="es"?"No me limito a resolver un problema recurrente. Investigo qué lo produce y diseño una solución que pueda sostenerse en el sistema.":"I don't just solve recurring problems. I investigate what causes them and design solutions the system can sustain."}</p>
      <p>{lang==="es"?"Integro arquitectura organizacional, delivery tecnológico y desarrollo de capacidades. Mi objetivo es que las personas puedan ejercer criterio y que la mejora no dependa de mi intervención constante.":"I bring together organizational architecture, technology delivery and capability building. My goal is for people to exercise judgment and for improvements to last without my constant intervention."}</p>
      <details className="concept-disclosure"><summary>{lang==="es"?"Conocer mi enfoque en profundidad":"Explore my approach in depth"}<span aria-hidden="true">+</span></summary>      <p className="lead-copy">{lang==="es"?<>Las organizaciones funcionan a través de relaciones entre <strong>procesos, personas, capacidades, información, decisiones, recursos y tecnología</strong>. Esas relaciones configuran cómo fluye —o deja de fluir— el valor a través del sistema.</>:<>Organizations operate through relationships between <strong>processes, people, capabilities, information, decisions, resources and technology</strong>. Those relationships shape how value flows—or stops flowing—through the system.</>}</p>
      <p>{lang==="es"?<>Mi trabajo está en <strong>hacer visible esa configuración</strong>, entender qué está condicionando el resultado y diseñar cómo reconfigurarla.</>:<>My work is to <strong>make that configuration visible</strong>, understand what is conditioning the outcome, and design how to reconfigure it.</>}</p>
      <p>{lang==="es"?<>A veces eso implica transformar un proceso. Otras, reorganizar capacidades y responsabilidades, desarrollar autonomía en los equipos, rediseñar información y governance, implementar una solución tecnológica o incorporar automatización e IA. Y muchas veces implica varias de esas cosas al mismo tiempo.</>:<>Sometimes that means transforming a process. Other times, reorganizing capabilities and responsibilities, developing team autonomy, redesigning information and governance, implementing a technology solution, or incorporating automation and AI. Often it means several of those things at once.</>}</p>
      <p>{lang==="es"?<>Mi perfil combina <strong>Systems &amp; Change Architecture</strong> con <strong>IT Delivery &amp; Operations Management</strong>.</>:<>My profile combines <strong>Systems &amp; Change Architecture</strong> with <strong>IT Delivery &amp; Operations Management</strong>.</>}</p>
      <p>{lang==="es"?"La comunicación atravesó todo mi recorrido. Coordiné y dicté clases en ICAP, Cámara de Diputados, facilité el aprendizaje de equipos y nuevos ingresos y siempre pensé en cómo llega lo que se diseña a quien lo tiene que usar.":"Communication has run through my entire career. I coordinated and taught classes at ICAP, Chamber of Deputies, and facilitated learning for teams and new hires, and always thought about how what is designed reaches the people who have to use it."}</p>
      <p>{lang==="es"?<>La arquitectura me permite observar el sistema de manera integral, identificar relaciones, fricciones, dependencias y capacidades, y diseñar una configuración capaz de producir un resultado diferente.</>:<>Architecture lets me observe the system as a whole, identify relationships, friction, dependencies and capabilities, and design a configuration capable of producing a different outcome.</>}</p>
      <p>{lang==="es"?<>El delivery lleva ese diseño a operación: priorizar, coordinar, implementar, validar, adoptar, observar e iterar hasta que la solución forme parte del funcionamiento real de la organización.</>:<>Delivery takes that design into operation: prioritizing, coordinating, implementing, validating, driving adoption, observing and iterating until the solution becomes part of how the organization actually runs.</>}</p>
      <p>{lang==="es"?<>Por eso no entiendo arquitectura y ejecución como dos momentos desconectados. Diseño sistemas que puedan operar y lidero transformaciones para que efectivamente operen.</>:<>That is why I don't treat architecture and execution as two disconnected moments. I design systems that can operate, and I lead transformations so that they actually do.</>}</p>
</details>
      <button className="about-toggle" type="button" aria-expanded={aboutExpanded} aria-controls="about-more" onClick={()=>setAboutExpanded(value=>!value)}>{aboutExpanded?(lang==="es"?"Leer menos":"Read less"):(lang==="es"?"Leer más sobre mi recorrido":"Read more about my journey")}<span aria-hidden="true">{aboutExpanded?"−":"+"}</span></button>
      {aboutExpanded&&<div id="about-more" className="about-more">
        {[
          {id:"formation",title:{es:"Una formación para leer e intervenir sistemas",en:"Training to read and intervene in systems"},body:<>
            <p>{lang==="es"?<>Mi formación como <strong>Licenciada en Humanidades y Ciencias Sociales con orientación en Políticas Públicas (UNQ)</strong> no se limita a una disciplina particular. Me formó para observar sistemas sociales, institucionales y organizacionales; comprender las relaciones entre actores, estructuras, normas, recursos, intereses y prácticas; analizar instrumentos de gestión y evaluar cómo esas configuraciones condicionan lo que una organización puede hacer.</>:<>My education as a <strong>Degree in Humanities and Social Sciences with a concentration in Public Policy (UNQ)</strong>, is not limited to a single discipline. It trained me to observe social, institutional and organizational systems; understand relationships between actors, structures, rules, resources, interests and practices; analyze management instruments; and assess how those configurations shape what an organization can do.</>}</p>
            <p>{lang==="es"?<>También estudié <strong>teoría de sistemas</strong> antes de trabajar con sistemas tecnológicos: entradas, procesos, salidas, retroalimentaciones y relaciones. Esa base me enseñó a leer primero los <strong>sistemas organizacionales</strong> —empresas, instituciones y organismos públicos o privados— y a entender que dentro de ellos las personas son partes del sistema que, a su vez, forman otros sistemas y conjuntos de relaciones. La tecnología es un medio para hacer visible esa configuración, transformar su funcionamiento y ampliar sus capacidades; sirve a ese sistema mayor, no es un fin en sí mismo.</>:<>I also studied <strong>systems theory</strong> before working with technological systems: inputs, processes, outputs, feedback loops and relationships. That foundation taught me to read <strong>organizational systems</strong> first—companies, institutions and public or private organizations—and to understand that people within them are parts of the system that, in turn, form other systems and relational configurations. Technology is a means to make that configuration visible, transform how it operates and expand its capabilities; it serves that larger system rather than being an end in itself.</>}</p>
            <p>{lang==="es"?<>Por eso puedo trabajar con una plataforma, una hoja de papel o una conversación. Mi principio es diseñar crecimiento <strong>con o sin dinero</strong> y escalar <strong>con o sin tecnología</strong>: la arquitectura viene antes que la herramienta.</>:<>That is why I can work with a platform, a sheet of paper or a conversation. My principle is to design growth <strong>with or without money</strong> and scale <strong>with or without technology</strong>: architecture comes before the tool.</>}</p>
            {lang==="es"?<p>No existe un momento cero: toda organización ya está en movimiento, con decisiones, recursos, procesos y tecnologías heredadas. Por eso una intervención sistémica y generativa construye un sistema de observación, define grados de cambio y combina tecnología, procesos, organización y talentos según lo que el sistema puede sostener. <strong>Todo cambio necesita un punto de apoyo que no cambie.</strong></p>:<p>There is no zero moment: every organization is already in motion, with inherited decisions, resources, processes and technologies. That is why a systemic and generative intervention builds a system of observation, defines degrees of change, and combines technology, processes, organization and talent according to what the system can sustain. <strong>Every change needs an anchor that does not change.</strong></p>}
            <p>{lang==="es"?<>Esa perspectiva atraviesa hoy mi práctica profesional. Me permite leer más allá del problema visible, identificar patrones, dependencias y tensiones, y diseñar intervenciones que articulen procesos, tecnología, capacidades y cambio organizacional.</>:<>That perspective runs through my professional practice today. It allows me to read beyond the visible problem, identify patterns, dependencies and tensions, and design interventions that connect processes, technology, capabilities and organizational change.</>}</p>
            <p>{lang==="es"?<>A esa base sumé <strong>más de seis años de experiencia en investigación aplicada</strong> a instrumentos de financiamiento alternativo para gobiernos locales, con foco en bonos y fideicomisos municipales, junto con estudios de posgrado en Gestión de la Tecnología y la Innovación (UNSAM) y Gobierno Local (UVQ). Esa formación se articula con planeamiento estratégico, diseño de información, diseño, formulación y evaluación de proyectos, análisis de viabilidad, análisis funcional, procesos y sistemas, coaching ontológico y PNL. Por eso mi trabajo integra lectura sistémica, arquitectura, delivery y acompañamiento del cambio.</>:<>I built on that foundation with <strong>more than six years of applied research experience</strong> in alternative financing instruments for local governments, focused on municipal bonds and trusts, alongside postgraduate studies in Technology and Innovation Management (UNSAM) and Local Government (UVQ). That education connects with strategic planning, information design, project design, formulation and evaluation, feasibility analysis, functional analysis, processes and systems, ontological coaching and NLP. That is why my work integrates systemic reading, architecture, delivery and change enablement.</>}</p>
            <p className="evidence-line">{lang==="es"?<><strong>Antes de diseñar soluciones tecnológicas, aprendí a comprender los sistemas humanos en los que esas soluciones tienen que funcionar.</strong></>:<><strong>Before designing technology solutions, I learned to understand the human systems in which those solutions must work.</strong></>}</p>
          </>},
          {id:"capacity",title:{es:"Transformar también es desarrollar capacidad",en:"Transforming also means building capability"},body:<>
            <p>{lang==="es"?<>Una de las variables que más me interesa diseñar es <strong>cómo se distribuye la capacidad dentro del sistema</strong>.</>:<>One of the variables I most care about designing is <strong>how capability is distributed within the system</strong>.</>}</p>
            <p className="evidence-line">{lang==="es"?<>He liderado equipos de <strong>30+ profesionales</strong>, desarrollado <strong>5 líderes</strong> desde roles técnicos para que sus células pudieran operar con autonomía y diseñado una estructura de <strong>7 células dinámicas</strong>, adaptando capacidades a las necesidades del delivery.</>:<>I have led teams of <strong>30+ professionals</strong>, developed <strong>5 leaders</strong> from technical roles so their cells could operate autonomously, and designed a structure of <strong>7 dynamic cells</strong>, adapting capabilities to delivery needs.</>}</p>
            <p>{lang==="es"?<>El objetivo no es generar dependencia de quien lidera la transformación, sino dejar criterio, conocimiento, autonomía y mecanismos de coordinación que permitan sostenerla y evolucionarla.</>:<>The goal is not to create dependency on whoever leads the transformation, but to leave behind judgment, knowledge, autonomy and coordination mechanisms that let it be sustained and evolved.</>}</p>
          </>},
          {id:"tech",title:{es:"Tecnología e IA como capacidades del sistema",en:"Technology and AI as capabilities of the system"},body:<>
            <p>{lang==="es"?<>No parto de una tecnología predeterminada. Primero necesito entender qué resultado buscamos, cómo funciona hoy el sistema y qué necesita cambiar.</>:<>I don't start from a predetermined technology. First I need to understand what outcome we're after, how the system works today, and what needs to change.</>}</p>
            <p>{lang==="es"?<>Desde ahí puedo diseñar procesos y soluciones digitales, coordinar desarrollo interno y proveedores, automatizar operaciones o incorporar IA tanto en productos y soluciones como en delivery, seguimiento y operación.</>:<>From there I can design processes and digital solutions, coordinate in-house development and vendors, automate operations, or incorporate AI both in products and solutions and in delivery, tracking and operations.</>}</p>
            <p>{lang==="es"?<>Hoy cuento con <strong>3 soluciones de IA/automatización en producción</strong> y continúo explorando cómo agentes y nuevas capacidades tecnológicas pueden integrarse a sistemas reales de trabajo.</>:<>Today I have <strong>3 AI/automation solutions in production</strong> and keep exploring how agents and new technology capabilities can integrate into real working systems.</>}</p>
            <p>{lang==="es"?<>Esta mirada también dio lugar a <strong>SkillPath Flow</strong>, MVP de una solución con IA generativa que co-creé y lideré funcionalmente, reconocida con el <strong>2° Premio en AI Weekend San Rafael 2026</strong>.</>:<>This perspective also gave rise to <strong>SkillPath Flow</strong>, an MVP of a generative AI solution I co-created and led functionally, recognized with <strong>2nd Prize at AI Weekend San Rafael 2026</strong>.</>}</p>
          </>},
          {id:"trajectory",title:{es:"Una trayectoria atravesada por transformación",en:"A career shaped by transformation"},body:<>
            <p>{lang==="es"?<>En <strong className="number-emphasis">19+ años</strong> de trayectoria profesional, casi una década principalmente en tecnología y transformación digital, trabajé en organizaciones públicas y privadas de gobierno, salud, servicios financieros, asistencia al viajero y servicios tecnológicos.</>:<>Across <strong className="number-emphasis">19+ years</strong> of professional experience, nearly a decade of it focused primarily on technology and digital transformation, I have worked in public and private organizations in government, healthcare, financial services, travel assistance and technology services.</>}</p>
            <p className="evidence-line">{lang==="es"?<>Participé en el relevamiento de <strong>700+ procedimientos</strong> para una iniciativa de digitalización y contribuí a implementar <strong>300+ trámites electrónicos</strong> en otro contexto. Lideré <strong>25+ iniciativas tecnológicas</strong>, portfolios de <strong>10+ proyectos/clientes simultáneos</strong>, ecosistemas de <strong>5 proveedores tecnológicos</strong> + desarrollo interno y articulación con <strong>40+ stakeholders</strong>.</>:<>I helped assess <strong>700+ procedures</strong> for a digitization initiative and contributed to implementing <strong>300+ electronic procedures</strong> in another setting. I led <strong>25+ technology initiatives</strong>, portfolios of <strong>10+ simultaneous projects/clients</strong>, ecosystems of <strong>5 technology vendors</strong> plus in-house development, and alignment with <strong>40+ stakeholders</strong>.</>}</p>
            <p>{lang==="es"?<>También trabajé sobre sistemas que necesitaban recuperar flujo: <strong>2 cuentas críticas recuperadas</strong>, un área en riesgo reconfigurada y mejoras de <strong>hasta 50%</strong> en procesos.</>:<>I also worked on systems that needed to recover flow: <strong>2 critical accounts recovered</strong>, an at-risk area reconfigured, and improvements of <strong>up to 50%</strong> in processes.</>}</p>
          </>},
          {id:"mpaflow",title:{es:"MPA Flow",en:"MPA Flow"},body:<>
            <p>{lang==="es"?<>De esta manera de observar, diseñar e intervenir sistemas nace <strong>MPA Flow</strong>: el sistema que integra MPA (Arquitectura mínima posible) y FLOW, el método con el que la instalo en empresas y organizaciones. La arquitectura se apoya en la Arquitectura de Triangulación Sistémica (ATS): cada solución se diseña en relación con lo que ya existe, y así se maximiza la funcionalidad de cualquier decisión tecnológica, operativa o de proceso. Con FLOW hago visible la fricción (dónde se pierde energía, información y capacidad), desarrollo el liderazgo, aseguro el ownership y dejo la capacidad instalada como sabiduría. Lo desarrollo desde RD Consulting.</>:<>From this way of observing, designing and intervening in systems comes <strong>MPA Flow</strong>: the system that integrates MPA (Minimum Possible Architecture) and FLOW, the method I use to implement it in companies and organizations. The architecture is built on Systemic Triangulation Architecture (ATS): each solution is designed in relation to what already exists, which maximizes the functionality of any technology, operational or process decision. With FLOW I make friction visible (where energy, information and capability get lost), develop leadership, secure ownership and leave built capability behind as wisdom. I develop it through RD Consulting.</>}</p>
            <p>{lang==="es"?<>Es también la formalización de una idea que atraviesa mi trabajo: <strong>una transformación no se sostiene solamente por implementar una solución</strong>. Se sostiene cuando el sistema puede observarla, gobernarla y seguir evolucionándola.</>:<>It is also the formalization of an idea that runs through my work: <strong>a transformation is not sustained simply by implementing a solution</strong>. It is sustained when the system can observe it, govern it and keep evolving it.</>}</p>
          </>},
        ].map(section=><div className="about-subsection" key={section.id}>
          <button className="about-subtoggle" type="button" aria-expanded={openAboutSection===section.id} aria-controls={`about-${section.id}`} onClick={()=>setOpenAboutSection(openAboutSection===section.id?null:section.id)}>
            {t(section.title,lang)}<span aria-hidden="true">{openAboutSection===section.id?"−":"+"}</span>
          </button>
          {openAboutSection===section.id&&<div id={`about-${section.id}`} className="about-subbody">{section.body}</div>}
        </div>)}
      </div>}
      <div className="stats" aria-label={lang==="es"?"Evidencia profesional interactiva":"Interactive professional evidence"}>{profileMetrics.map((item,index)=><button className={`stat${activeMetric===index?" active":""}`} type="button" key={item.label.es} aria-expanded={activeMetric===index} onClick={()=>setActiveMetric(activeMetric===index?null:index)}><strong>{item.n}</strong><span>{t(item.label,lang)}</span><small>{lang==="es"?"Explorar":"Explore"} <b aria-hidden="true">{activeMetric===index?"−":"+"}</b></small></button>)}</div>
      {activeMetric!==null&&<article className="metric-detail" aria-live="polite">
        <div><p className="section-kicker">{lang==="es"?"Evidencia + toolkit":"Evidence + toolkit"}</p><h3>{t(profileMetrics[activeMetric].title,lang)}</h3><p>{t(profileMetrics[activeMetric].detail,lang)}</p></div>
        <ul>{profileMetrics[activeMetric].toolkit[lang].map(tool=><li key={tool}>{tool}</li>)}</ul>
      </article>}
    </div></section>
    <section className="city-banner" aria-label="Rocío Dopazo — Systems & Change Architect · IT Project & Delivery Manager"><img src="/systems-delivery-banner-v3.png" alt="Arquitectura y ejecución de transformaciones: Systems & Change Architect e IT Project & Delivery Manager"/></section>
    <section id="flow" className="section flow-section"><div className="container"><div className="flow-heading"><div><p className="section-kicker">{"RD Consulting"}</p><h2 className="flow-title">FLOW</h2><p style={{color:"#967b45",fontSize:"clamp(1.15rem,2vw,1.65rem)",lineHeight:1.3,margin:"12px 0"}}>{lang==="es"?"Arquitectura mínima posible.":"Minimum Possible Architecture."}<br/>{lang==="es"?"Máximo valor funcional.":"Maximum Functional Value."}</p><p>{lang==="es"?"No pienso en islas. Pienso en sistemas. Diseño las condiciones mínimas para responder a lo urgente y sostener la solución.":"I don’t think in silos. I think in systems. I design the minimum conditions to address urgent needs and sustain the solution."}</p><a href="/recorrido#formation" style={{color:"#967b45"}}>{lang==="es"?"Conocer los fundamentos de mi enfoque":"Explore the foundations of my approach"} ↗</a><p className="flow-intro">{lang==="es"?"MPA es la arquitectura. FLOW es el método: Friction, Leadership, Ownership, Wisdom. MPA Flow es el sistema que integra ambos. Una forma de intervenir para que la organización desarrolle capacidades propias.":"MPA is the architecture. FLOW is the method: Friction, Leadership, Ownership, Wisdom. MPA Flow is the system that integrates them. An approach to building the organization’s own capabilities."}</p></div><a className="flow-brand" href="https://consulting.rociodopazo.com/" target="_blank" rel="noreferrer" aria-label={lang==="es"?"Visitar RD Consulting":"Visit RD Consulting"}><span className="orbit orbit-one"/><span className="orbit orbit-two"/><img src="/rd-consulting-symbol.png" alt="RD Consulting"/><small>{lang==="es"?"Visitar RD Consulting":"Visit RD Consulting"} <b aria-hidden="true">↗</b></small></a></div><div className="flow-stage"><FlowField/><div className="flow-grid">{flow.map(node=><article className="flow-card" key={node.code}><div className="card-top"><span>{node.code}</span><b>{node.number}</b></div><h3>{t(node.title,lang)}</h3><p>{t(node.body,lang)}</p></article>)}</div></div></div></section>
    <section id="portfolio-archive" className="section work-section home-full-work"><div className="container"><p className="section-kicker">{lang==="es"?"Trabajo":"Work"}</p><h2>{lang==="es"?"Archivo de proyectos":"Project archive"}</h2><div className="gradient-rule"/><p>{lang==="es"?"Para quienes quieran profundizar: productos, casos y desarrollos.":"For those who want to explore further: products, cases and projects."}</p><details className="projects-disclosure" open><summary>{lang==="es"?"Explorar el archivo completo":"Explore the full archive"}<span aria-hidden="true">+</span></summary>
      <div className="project-group career-evidence"><div className="group-heading"><h3>{lang==="es"?"Transformación en organizaciones":"Transformation in organizations"}</h3><span>{lang==="es"?"Casos de trayectoria":"Career evidence"}</span></div>
        <p className="career-intro">{lang==="es"?"Arquitectura y delivery en contextos reales: procesos, equipos y soluciones que pasaron del diseño a la operación.":"Architecture and delivery in real organizations: processes, teams and solutions taken from design into operation."}</p>
        <div className="projects-grid">
          <article className="project-card career-card"><small>GRUPO OMINT · 2019–2026</small><h4>{lang==="es"?"Escalar el delivery tecnológico":"Scaling technology delivery"}</h4><p>{lang==="es"?"Diseñé e institucionalicé un modelo de entrega end-to-end y su gobernanza en Jira para coordinar 25+ iniciativas simultáneas, 5 proveedores más el equipo interno y 40+ stakeholders.":"I designed and institutionalized an end-to-end delivery model and its governance in Jira to coordinate 25+ concurrent initiatives, 5 vendors plus the in-house team, and 40+ stakeholders."}</p><p className="career-result">{lang==="es"?"Resultado: un lifecycle visible desde la definición funcional hasta QA, implementación y adopción.":"Outcome: a visible lifecycle from functional definition through QA, implementation and adoption."}</p></article>
          <article className="project-card career-card"><small>GRUPO OMINT · MICROSOFT DYNAMICS 365</small><h4>{lang==="es"?"Reconfigurar un proceso crítico":"Reconfiguring a critical process"}</h4><p>{lang==="es"?"Lideré la transformación incremental de un flujo de CRM, su migración e integración con el core de ventas, articulando áreas usuarias y equipos técnicos.":"I led the incremental transformation of a CRM flow, its migration and integration with the sales core, bringing business and technical teams together."}</p><p className="career-result">{lang==="es"?"Resultado: de 48 a 24 pasos (−50%) y 100% de aceptación en validación.":"Outcome: from 48 to 24 steps (−50%) and 100% acceptance in validation."}</p></article>
          <article className="project-card career-card"><small>ARBUSTA · 2018–2019</small><h4>{lang==="es"?"Recuperar capacidad y autonomía":"Restoring capability and autonomy"}</h4><p>{lang==="es"?"Conduje una unidad multicliente de 30+ profesionales, líderes y 7 células sobre 10+ cuentas enterprise, con responsabilidad sobre delivery, capacidad, presupuesto y relación con clientes.":"I led a multi-client unit of 30+ professionals, team leaders and 7 teams across 10+ enterprise accounts, responsible for delivery, capacity, budget and client relationships."}</p><p className="career-result">{lang==="es"?"Resultado: 2 cuentas estratégicas recuperadas y desarrollo de líderes desde roles técnicos.":"Outcome: 2 strategic accounts recovered and leaders developed from technical roles."}</p></article>
        </div>
      </div>
      {groups.map((group:any)=>{const isMpa=group.title==="RD Consulting";const featured=isMpa?group.projects.filter((project:any)=>project.featured):group.projects;const additional=isMpa?group.projects.filter((project:any)=>!project.featured):[];const cards=(projects:any[])=><div className="projects-grid">{projects.map((project:any)=><article id={projectAnchor(project.title)} className={`project-card${project.spotlight?" project-card-featured":""}${project.wide?" project-card-wide":""}${(project.image||project.images||project.mockup)?" project-card-visual":""}`} key={local(project.title,lang)}>{project.mockup==="narrative-portal"&&<NarrativePortalVisual lang={lang}/>} {project.image&&<figure className="project-visual"><img src={project.image} alt={`${local(project.title,lang)} — ${lang==="es"?"captura del proyecto":"project screenshot"}`}/></figure>}{project.images&&<figure className="project-gallery">{project.images.map((image:string,index:number)=><img src={image} key={image} alt={`${local(project.title,lang)} — ${lang==="es"?"captura":"screenshot"} ${index+1}`}/>)}</figure>}<h4>{local(project.title,lang)}</h4>{project.tagline&&<p className="project-tagline">{t(project.tagline,lang)}</p>}<p>{t(project.body,lang)}</p>{project.concept&&<details className="concept-disclosure"><summary>{lang==="es"?"Ver la arquitectura conceptual":"View the conceptual architecture"}<span aria-hidden="true">+</span></summary><p>{t(project.concept,lang)}</p></details>}{project.badge&&<span className="project-badge">{t(project.badge,lang)}</span>}{project.url?<a href={project.url} target="_blank" rel="noreferrer">{lang==="es"?"Visitar":"Visit"} <span>→</span></a>:<span className="no-link">{project.status?t(project.status,lang):(lang==="es"?"Prototipo privado":"Private prototype")}</span>}</article>)}</div>;return <div className="project-group" id={isMpa?"project-gallery":undefined} key={local(group.title,lang)}><div className="group-heading"><h3>{local(group.title,lang)}</h3><span>{local(group.label,lang)}</span>{isMpa&&<a className="group-external" href="https://consulting.rociodopazo.com/" target="_blank" rel="noreferrer">{lang==="es"?"Explorar la práctica completa":"Explore the full practice"} ↗</a>}</div>{cards(featured)}{isMpa&&additional.length>0&&<details className="projects-disclosure"><summary>{lang==="es"?`Ver ${additional.length} desarrollos más`:`View ${additional.length} more developments`}<span aria-hidden="true">+</span></summary>{cards(additional)}</details>}</div>})}
    </details></div></section>
    </>}
    <section id="contact" className="section contact-section"><div className="container narrow"><p className="section-kicker">{lang==="es"?"Contacto":"Contact"}</p><h2>{lang==="es"?"¿Conversamos sobre una oportunidad o desafío de transformación?":"Shall we discuss an opportunity or transformation challenge?"}</h2><p className="contact-intro">{lang==="es"?"Escribime si querés revisar la fricción de tus procesos, sistemas o equipos.":"Write to me if you want to look at the friction in your processes, systems or teams."}</p><div className="contact-cards"><a href="mailto:rc@rociodopazo.com" className="contact-card"><span>Email</span><strong>rc@rociodopazo.com</strong></a><a href="https://www.linkedin.com/in/rociodopazo" target="_blank" rel="noreferrer" className="contact-card"><span>LinkedIn</span><strong>linkedin.com/in/rociodopazo</strong></a><a href="https://consulting.rociodopazo.com/" target="_blank" rel="noreferrer" className="contact-card brand-card"><img src="/rd-consulting-symbol.png" alt="RD Consulting"/><span><small>{lang==="es"?"Práctica profesional":"Professional practice"}</small><strong>RD Consulting</strong></span></a></div></div></section>
    <footer>© 2026 Rocío Dopazo · RD Consulting</footer>
  </main></LocalizedContent>
}

function MetodoVivoVisual({lang}:{lang:Lang}){
  return <figure className="project-visual metodo-vivo-visual" aria-label={lang==="es"?"Prototipo de Portal de Experiencias":"Experience Portal prototype"}>
    <div className="mv-sidebar">
      <div className="mv-brand"><span>PE</span><strong>{lang==="es"?<>Portal de<br/>Experiencias</>:<>Experience<br/>Portal</>}</strong></div>
      <nav aria-label={lang==="es"?"Módulos del prototipo":"Prototype modules"}>
        {[lang==="es"?"Inicio":"Home",lang==="es"?"Recorrido":"Journey",lang==="es"?"Sesiones":"Sessions",lang==="es"?"Progreso":"Progress",lang==="es"?"Reflexiones":"Reflections",lang==="es"?"Comunidad":"Community"].map((item,index)=><span className={index===0?"active":""} key={item}><i/>{item}</span>)}
      </nav>
      <small>{lang==="es"?"Tu método. Su proceso.":"Your method. Their journey."}</small>
    </div>
    <div className="mv-dashboard">
      <div className="mv-top"><span>{lang==="es"?"Espacio de acompañamiento":"Mentoring space"}</span><b>{lang==="es"?"Progreso 68%":"Progress 68%"}</b></div>
      <div className="mv-hero">
        <img src="/metodo-vivo-mentoring-v12.png" alt="" aria-hidden="true"/>
        <div className="mv-hero-copy"><small>{lang==="es"?"RECORRIDO ACTIVO":"ACTIVE JOURNEY"}</small><strong>{lang==="es"?"Convertí intención en transformación.":"Turn intention into transformation."}</strong><p>{lang==="es"?"Herramientas, sesiones y evidencia de progreso en una experiencia con tu identidad.":"Tools, sessions and visible progress in an experience built around your identity."}</p><span>{lang==="es"?"Continuar recorrido →":"Continue journey →"}</span></div>
      </div>
      <div className="mv-cards"><div><small>{lang==="es"?"PRÓXIMA SESIÓN":"NEXT SESSION"}</small><strong>{lang==="es"?"Claridad para decidir":"Clarity to decide"}</strong><span>{lang==="es"?"Preparar encuentro":"Prepare session"}</span></div><div><small>{lang==="es"?"REFLEXIÓN":"REFLECTION"}</small><strong>{lang==="es"?"¿Qué cambió desde la última conversación?":"What changed since the last conversation?"}</strong><span>{lang==="es"?"Registrar avance":"Capture progress"}</span></div><div><small>{lang==="es"?"HERRAMIENTA":"TOOL"}</small><strong>{lang==="es"?"Mapa de decisiones":"Decision map"}</strong><span>{lang==="es"?"Abrir herramienta":"Open tool"}</span></div></div>
    </div>
  </figure>
}

function NarrativePortalVisual({lang}:{lang:Lang}){
  const steps=lang==="es"?["LIBRO FÍSICO","ACCESO PROTEGIDO","EXPERIENCIA DIGITAL"]:["PHYSICAL BOOK","PROTECTED ACCESS","DIGITAL EXPERIENCE"];
  return <figure className="project-visual narrative-portal-visual" aria-label={lang==="es"?"Del libro físico al portal narrativo interactivo":"From the physical book to the interactive narrative portal"}>
    <div className="np-panel np-book"><img src="/que-embole-book-cover-v14.jpeg" alt={lang==="es"?"Ejemplar físico del libro ¡Qué Embole!":"Physical copy of the book ¡Qué Embole!"}/><span><b>01</b>{steps[0]}</span></div>
    <i className="np-arrow" aria-hidden="true">→</i>
    <div className="np-panel np-access"><img src="/que-embole-portal-access-v14.jpeg" alt={lang==="es"?"Página del libro con acceso al portal de integración":"Book page containing access to an integration portal"}/><div className="qr-protection" aria-label={lang==="es"?"Código protegido":"Protected code"}><strong>MPA</strong><small>{lang==="es"?"ACCESO PROTEGIDO":"PROTECTED ACCESS"}</small></div><span><b>02</b>{steps[1]}</span></div>
    <i className="np-arrow" aria-hidden="true">→</i>
    <div className="np-panel np-portal"><img src="/que-embole-portals-v14.png" alt={lang==="es"?"Portal digital del universo ¡Qué Embole!":"Digital portal for the ¡Qué Embole! universe"}/><span><b>03</b>{steps[2]}</span></div>
  </figure>
}
