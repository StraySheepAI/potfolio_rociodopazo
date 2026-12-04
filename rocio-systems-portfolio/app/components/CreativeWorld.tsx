"use client";
import {useEffect,useRef,useState} from "react";
import type {SceneAPI,ScenePhase,DeskTarget} from "./creative-scene";
import {creativeWorldWorks,creativeSymbols,type CreativeId} from "./creative-world-data";
import s from "./creative-world.module.css";
const objectNames:Record<CreativeId,string>={book:"Libro y mundos",experience:"Experiencias",voice:"Voz y expresión",credits:"Créditos",symbols:"Símbolos"};
export default function CreativeWorld(){
 const host=useRef<HTMLDivElement>(null),scene=useRef<SceneAPI|null>(null),dialog=useRef<HTMLDialogElement>(null);
 const [phase,setPhase]=useState<ScenePhase>("computer"),[ready,setReady]=useState(false),[error,setError]=useState(false),[motion,setMotion]=useState(true),[hover,setHover]=useState<DeskTarget|null>(null),[selected,setSelected]=useState<CreativeId|null>(null),[imageIndex,setImageIndex]=useState(0),[discovered,setDiscovered]=useState<CreativeId[]>([]);
 const [lampOn,setLampOn]=useState(true),[program,setProgram]=useState<CreativeId|null>(null),[mugTouched,setMugTouched]=useState(false);
 function open(id:CreativeId){setSelected(id);setImageIndex(0);if(id!=="credits"&&id!=="symbols")setDiscovered(previous=>previous.includes(id)?previous:[...previous,id]);}
 useEffect(()=>{let cancelled=false;let instance:SceneAPI|null=null;const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;setMotion(!reduced);import("./creative-scene").then(({createCreativeScene})=>{if(cancelled||!host.current)return;try{instance=createCreativeScene(host.current,{onReady:()=>setReady(true),onError:()=>setError(true),onPhase:value=>{setPhase(value);if(value!=="entering")requestAnimationFrame(()=>host.current?.parentElement?.scrollIntoView({block:"start",behavior:reduced?"instant":"smooth"}));},onSelect:open,onHover:setHover,onProgram:setProgram,onLamp:setLampOn,onMug:()=>setMugTouched(true)});scene.current=instance;}catch{setError(true);setReady(true);}}).catch(()=>{setError(true);setReady(true);});return()=>{cancelled=true;instance?.dispose();scene.current=null;};},[]);
 useEffect(()=>{scene.current?.setMotion(motion&&!selected);},[motion,selected]);
 useEffect(()=>{if(selected&&!dialog.current?.open)dialog.current?.showModal();if(!selected&&dialog.current?.open)dialog.current.close();},[selected]);
 const work=[...creativeWorldWorks,creativeSymbols].find(item=>item.id===selected);
 const launch=()=>{if(ready&&!error)scene.current?.enter();};
 return <main className={s.world} data-creative-phase={phase} data-desk-light={lampOn?"on":"off"}>
 <section className={`${s.stage} ${phase!=="computer"?s.inWorld:""}`} aria-labelledby="creative-world-title">
  <div className={s.canvas} ref={host}/>
  <div className={s.stageHeading}><p className={s.eyebrow}>ROCÍO DOPAZO · VISION BUILDER</p><h1 id="creative-world-title">{phase==="computer"?<>Un mundo <br/>dentro de <em>una idea.</em></>:<>Estás en mi <br/><em>mundo creativo.</em></>}</h1><p>{phase==="computer"?"La pantalla es la puerta. La imaginación hace el resto.":"Tocá un objeto. Abrí una historia. Cambiá el punto de vista."}</p>
  {phase==="computer"?<button className={s.launch} aria-label="Abrir programa Mundo creativo" onClick={launch} disabled={!ready||error}>{!ready?"Preparando el escritorio…":"Abrir programa · Mundo creativo"}<span aria-hidden="true">↗</span></button>:<button className={s.back} onClick={()=>scene.current?.back()} disabled={phase==="entering"}>Volver a la computadora</button>}
  <a className={s.skip} href="#creative-selection">Ver selección directamente</a></div>
  <div className={s.topControls}><button aria-pressed={motion} onClick={()=>setMotion(value=>!value)}>{motion?"Pausar movimiento":"Activar movimiento"}</button><button onClick={()=>open("credits")}>Créditos</button></div>
  {phase==="entering"&&<div className={s.transition} role="status"><span>Entrando al mundo creativo</span><i/></div>}
  {error&&<p className={s.fallback}>Podés explorar las obras en la selección de abajo.</p>}
  {phase==="computer"?<>
   <p className={s.computerHint} aria-live="polite">{hover==="lamp"?lampOn?"Apagá la lámpara. Descubrí otra mirada.":"Encendé la lámpara.":hover==="mug"?"Una pausa entre ideas.":hover==="book"?"Abrí ¡Qué Embole!":hover==="symbols"?"Descubriste una idea en la oscuridad.":!lampOn?"En la oscuridad aparece otra forma de mirar.":mugTouched?"La taza también tiene su movimiento.":"Las carpetas se abren. Los objetos también responden."}</p>
   <nav className={`${s.objectDock} ${s.deskDock}`} aria-label="Objetos del escritorio">
    <details className={s.folders}><summary>Carpetas</summary><div>{(["book","experience","voice","symbols","credits"] as const).map(id=><button key={id} onClick={event=>{scene.current?.openProgram(id);event.currentTarget.closest("details")?.removeAttribute("open");}}>{objectNames[id]}</button>)}</div></details>
    <button onClick={()=>scene.current?.toggleLamp()} aria-pressed={lampOn}>{lampOn?"Apagar lámpara":"Encender lámpara"}</button>
    <button onClick={()=>scene.current?.touchMug()}>Tocar taza</button>
   </nav>
   {program&&<div className={s.programControls} role="group" aria-label={`Carpeta ${objectNames[program]}`}><span>{objectNames[program]}</span><button onClick={()=>open(program)}>Abrir selección</button><button aria-label="Cerrar carpeta" onClick={()=>scene.current?.closeProgram()}>×</button></div>}
  </>:<>
   <p className={s.hoverHint} aria-live="polite">{hover?objectNames[hover as CreativeId]:"Arrastrá el escenario para mirar alrededor"}</p>
   <nav className={s.objectDock} aria-label="Objetos del mundo creativo">{(["book","experience","voice"] as const).map(id=><button key={id} onClick={()=>open(id)}><i aria-hidden="true">{id==="book"?"▤":id==="experience"?"◇":"♩"}</i>{objectNames[id]}{discovered.includes(id)&&<span aria-label="Explorado">✦</span>}</button>)}<div className={s.cameraControls}><button aria-label="Girar escenario a la izquierda" onClick={()=>scene.current?.rotate(-1)}>←</button><button aria-label="Girar escenario a la derecha" onClick={()=>scene.current?.rotate(1)}>→</button></div></nav>
  </>}
  <div className={s.sceneCaption}><span>CREATIVE OS · RD</span><span>{phase==="computer"?"Un escritorio. Muchas posibilidades.":`${discovered.length} de 3 miradas exploradas`}</span></div>
 </section>
 <section id="creative-selection" className={s.selection} aria-labelledby="creative-selection-title"><div className={s.selectionHeading}><div><p className={s.eyebrow}>UNA SELECCIÓN DE MI TRABAJO</p><h2 id="creative-selection-title">Imaginar. Articular. <br/><em>Dar forma.</em></h2></div><p>Diseño experiencias que conectan propósito, narrativa y expresión. Estas son algunas puertas de entrada.</p></div>
 <div className={s.workGrid}>{creativeWorldWorks.map(item=><button key={item.id} onClick={()=>open(item.id)} aria-label={`Explorar ${item.title}`}><figure><img src={item.id==="experience"?"/archive/lamadrid-german-pradas-2026.png":item.images[0]} alt={item.title} loading="lazy"/><span aria-hidden="true">+</span></figure><div><small>{item.category}</small><h3>{item.title}</h3><p>{item.subtitle}</p></div></button>)}</div>
 <a className={s.consulting} href="https://mpaflow.com/" target="_blank" rel="noreferrer">Ver más en RD Consulting <span aria-hidden="true">↗</span></a>
 </section>
 <footer className={s.footer}><p>¿Hay una experiencia que querés hacer posible?</p><a href="mailto:rd@rociodopazo.com">Conversemos.</a><div><a href="https://www.linkedin.com/in/rociodopazo" target="_blank" rel="noreferrer">LinkedIn</a><span>Rocío Dopazo · Vision Builder</span></div></footer>
 <dialog ref={dialog} className={s.dialog} onCancel={()=>setSelected(null)} onClose={()=>setSelected(null)} onClick={event=>{if(event.target===event.currentTarget)setSelected(null);}} aria-label={selected==="credits"?"Créditos del mundo creativo":work?.title}>
 <button className={s.close} aria-label="Cerrar experiencia" onClick={()=>setSelected(null)}>×</button>
 {selected==="credits"?<article className={s.credits}><img src="/rd-consulting-symbol.png" alt="Símbolo RD"/><p className={s.eyebrow}>DETRÁS DE ESTE MUNDO</p><h2>Una mirada.<br/><em>Muchas formas.</em></h2><p>Concepto, visión y dirección creativa<br/><strong>Rocío Dopazo</strong></p><p>Escritura, diseño de experiencias, comunicación e interpretación. Una selección de proyectos propios y trabajo con otras personas.</p><p>Fotografías de mi archivo personal. Las piezas de La Madrid se presentan como muestras de la experiencia y su comunicación.</p><a className={s.consulting} href="https://mpaflow.com/" target="_blank" rel="noreferrer">Conocer RD Consulting</a></article>:work&&<article className={s.detail}>
  <div className={s.gallery}><figure><img src={work.images[imageIndex]} alt={work.captions[imageIndex]}/><figcaption>{work.captions[imageIndex]}</figcaption></figure><div className={s.galleryControls}><button aria-label="Imagen anterior" onClick={()=>setImageIndex(value=>(value-1+work.images.length)%work.images.length)}>←</button><span>{imageIndex+1} / {work.images.length}</span><button aria-label="Imagen siguiente" onClick={()=>setImageIndex(value=>(value+1)%work.images.length)}>→</button></div><div className={s.thumbnails}>{work.images.map((src,index)=><button key={src} aria-label={`Ver ${work.captions[index]} · ${index+1}`} aria-pressed={imageIndex===index} onClick={()=>setImageIndex(index)}><img src={src} alt="" loading="lazy"/></button>)}</div></div>
  <div className={s.detailCopy}><p className={s.eyebrow}>{work.category}</p><h2>{work.title}</h2><p className={s.subtitle}>{work.subtitle}</p><p>{work.body}</p>{work.id==="experience"&&<p className={s.fragment}>Las piezas del carrusel se muestran como fragmento de una misma secuencia.</p>}<a className={s.consulting} href={work.href} target={work.href.startsWith("https:")?"_blank":undefined} rel={work.href.startsWith("https:")?"noreferrer":undefined}>{work.linkLabel}</a></div>
 </article>}
 </dialog>
 </main>;
}
