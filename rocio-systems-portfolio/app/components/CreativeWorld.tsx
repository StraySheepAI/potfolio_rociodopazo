"use client";
import LocalizedContent from "./LocalizedContent";
import { CreativeOpening } from "./SectionOpening";
import {usePortfolioExperience} from "./PortfolioExperience";
import {useEffect,useRef,useState,type FormEvent} from "react";
import type {SceneAPI,ScenePhase,DeskTarget} from "./creative-scene";
import {creativeWorldWorks,creativeSymbols,creativeMusic,musicPreview,type CreativeId} from "./creative-world-data";
import s from "./creative-world.module.css";
const catalogBase = "https://www.rociodopazo.com/portfolio-creativo";
const catalogAreas = [
 {id:"mesa-de-diseno",es:"Diseño y comunicación",en:"Design and communication"},
 {id:"libro-y-miniapp",es:"Literatura",en:"Literature"},
 {id:"evigila-tarot",es:"Tarot Evigila",en:"Tarot Evigila"},
 {id:"territorios-digitales",es:"Mundos digitales",en:"Digital worlds"},
 {id:"juegos",es:"Juegos",en:"Games"},
 {id:"voz-y-musica",es:"Voz y música",en:"Voice and music"},
] as const;
const objectNames:Record<DeskTarget,string>={book:"Libro y mundos",experience:"Experiencias",voice:"Voz y expresión",music:"Música y composición",credits:"Créditos",symbols:"Símbolos",arca:"Magia para Atrevidos",lamp:"Lámpara",mug:"Taza",screen:"Computadora"};
export default function CreativeWorld(){
 const {lang}=usePortfolioExperience();const language=useRef(lang);language.current=lang;
 const host=useRef<HTMLDivElement>(null),scene=useRef<SceneAPI|null>(null),dialog=useRef<HTMLDialogElement>(null),musicAudio=useRef<HTMLAudioElement>(null);
 const [phase,setPhase]=useState<ScenePhase>("computer"),[ready,setReady]=useState(false),[error,setError]=useState(false),[motion,setMotion]=useState(true),[hover,setHover]=useState<DeskTarget|null>(null),[selected,setSelected]=useState<CreativeId|null>(null),[imageIndex,setImageIndex]=useState(0),[discovered,setDiscovered]=useState<CreativeId[]>([]);
 const [accessKey,setAccessKey]=useState(""),[accessError,setAccessError]=useState(""),[accessPending,setAccessPending]=useState(false);
 const [lampOn,setLampOn]=useState(true),[program,setProgram]=useState<CreativeId|null>(null),[mugTouched,setMugTouched]=useState(false),[musicPlaying,setMusicPlaying]=useState(false);
 function open(id:CreativeId){setSelected(id);setImageIndex(0);setAccessKey("");setAccessError("");if(id==="book"||id==="experience"||id==="voice"||id==="music")setDiscovered(previous=>previous.includes(id)?previous:[...previous,id]);}
 useEffect(()=>{let cancelled=false;let instance:SceneAPI|null=null;const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;setMotion(!reduced);import("./creative-scene").then(({createCreativeScene})=>{if(cancelled||!host.current)return;try{instance=createCreativeScene(host.current,{language:language.current,onReady:()=>setReady(true),onError:()=>setError(true),onPhase:value=>{setPhase(value);if(value!=="entering")requestAnimationFrame(()=>host.current?.parentElement?.scrollIntoView({block:"start",behavior:reduced?"instant":"smooth"}));},onSelect:open,onHover:setHover,onProgram:setProgram,onLamp:setLampOn,onMug:()=>setMugTouched(true)});scene.current=instance;}catch{setError(true);setReady(true);}}).catch(()=>{setError(true);setReady(true);});return()=>{cancelled=true;instance?.dispose();scene.current=null;};},[]);
 useEffect(()=>{scene.current?.setLanguage(lang);},[lang]);
 useEffect(()=>{scene.current?.setMotion(motion&&!selected);},[motion,selected]);
 useEffect(()=>{if(selected&&!dialog.current?.open)dialog.current?.showModal();if(!selected&&dialog.current?.open)dialog.current.close();},[selected]);
 async function unlockArca(event:FormEvent<HTMLFormElement>){event.preventDefault();if(accessPending)return;setAccessPending(true);setAccessError("");try{const response=await fetch("/api/creative-access",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:accessKey})});const result=await response.json();if(!response.ok){setAccessError(result.error||"No pudimos abrir este acceso.");return;}setAccessKey("");window.location.assign(result.destination);}catch{setAccessError("No pudimos conectar. Volvé a intentar.");}finally{setAccessPending(false);}}
 function musicState(playing:boolean){setMusicPlaying(playing);scene.current?.setMusicPlaying(playing);window.dispatchEvent(new CustomEvent("rd-creative-audio",{detail:{playing}}));}
 useEffect(()=>{if(selected!=="music"){musicAudio.current?.pause();musicState(false);}},[selected]);
 useEffect(()=>()=>{window.dispatchEvent(new CustomEvent("rd-creative-audio",{detail:{playing:false}}));},[]);
 const work=[...creativeWorldWorks,creativeSymbols,creativeMusic].find(item=>item.id===selected);
 const launch=()=>{if(ready&&!error)scene.current?.enter();};
 const catalog = (id: string) => catalogBase + "?vista=" + (id === "mesa-de-diseno" ? "diseno" : "indice") + "&lang=" + lang + "#" + id;
 const catalogWork = work?.id === "book" ? catalog("libro-y-miniapp") : work?.id === "symbols" ? catalog("evigila-tarot") : work?.id === "voice" ? catalog("voz-y-musica") : null;
 return <LocalizedContent><main className={s.world} data-creative-phase={phase} data-desk-light={lampOn?"on":"off"} data-world-light={lampOn?"on":"off"}>
 <section className={`${s.stage} ${phase!=="computer"?s.inWorld:""}`} aria-labelledby="creative-world-title">
  <div className={s.canvas} ref={host}/>
  <div className={s.stageHeading}><p className={s.eyebrow}>ROCÍO DOPAZO · VISION BUILDER</p><h1 id="creative-world-title">{phase==="computer"?<CreativeOpening/>:<>Estás en mi <br/><em>mundo creativo.</em></>}</h1><p>{phase==="computer"?"La pantalla es la puerta. La imaginación hace el resto.":"Tocá un objeto. Abrí una historia. Cambiá el punto de vista."}</p>
  {phase==="computer"?<button className={s.launch} aria-label="Abrir programa Mundo creativo" onClick={launch} disabled={!ready||error}>{!ready?"Preparando el escritorio…":"Abrir programa · Mundo creativo"}<span aria-hidden="true">↗</span></button>:<button className={s.back} onClick={()=>scene.current?.back()} disabled={phase==="entering"}>Volver a la computadora</button>}
  <div style={{display:"flex",flexWrap:"wrap",gap:"4px 16px",marginTop:8}}>
   <a className={s.skip} href={catalog("mesa-de-diseno")}><strong>{lang==="es"?"Mesa de diseño y comunicación":"Design and communication table"}</strong> ↗</a>
   <a className={s.skip} href={catalog("proyectos")}>{lang==="es"?"Ver todas las obras":"See all works"} ↗</a>
  </div></div>
  <div className={s.topControls}><button aria-pressed={motion} onClick={()=>setMotion(value=>!value)}>{motion?"Pausar movimiento":"Activar movimiento"}</button><button onClick={()=>open("credits")}>Créditos</button>{phase==="world"&&<button onClick={()=>scene.current?.toggleLamp()} aria-pressed={lampOn}>{lampOn?"Apagar lámpara":"Encender lámpara"}</button>}</div>
  {phase==="entering"&&<div className={s.transition} role="status"><span>Entrando al mundo creativo</span><i/></div>}
  {error&&<p className={s.fallback}>{lang==="es"?"Podés abrir el índice de obras sin cargar el escritorio.":"You can open the work index without loading the desk."}</p>}
  {phase==="computer"?<>
   <p className={s.computerHint} aria-live="polite">{hover==="lamp"?lampOn?"Apagá la lámpara. Descubrí otra mirada.":"Encendé la lámpara.":hover==="mug"?"El calor de un café puede abrir una idea.":hover==="book"?"Abrí ¡Qué Embole!":hover==="symbols"?"Abrí un universo visual.":!lampOn?"EVIGILA aparece en la oscuridad. Tocá la carta que brilla.":mugTouched?"El calor revela una invitación.":"Tocá la pantalla para entrar o abrí una carpeta."}</p>
   <nav className={`${s.objectDock} ${s.deskDock}`} aria-label="Objetos del escritorio">
    <details className={s.folders}><summary>Carpetas</summary><div>{(["book","experience","voice","music","symbols","credits"] as const).map(id=><button key={id} onClick={event=>{scene.current?.openProgram(id);event.currentTarget.closest("details")?.removeAttribute("open");}}>{objectNames[id]}</button>)}</div></details>
    <button onClick={()=>scene.current?.toggleLamp()} aria-pressed={lampOn}>{lampOn?"Apagar lámpara":"Encender lámpara"}</button>
    <button onClick={()=>scene.current?.touchMug()}>Tocar café</button><button onClick={()=>open("music")}>Escuchar mi disco</button>
   </nav>
   {program&&<div className={s.programControls} role="group" aria-label={`Carpeta ${objectNames[program]}`}><span>{objectNames[program]}</span><button onClick={()=>open(program)}>Abrir selección</button><button aria-label="Cerrar carpeta" onClick={()=>scene.current?.closeProgram()}>×</button></div>}
  </>:<>
   <p className={s.hoverHint} aria-live="polite">{hover?objectNames[hover]:!lampOn?"EVIGILA aparece en la oscuridad. Tocá la carta que brilla.":"Tocá la lámpara, el disco o el café. Arrastrá para mirar alrededor."}</p>
   <nav className={s.objectDock} aria-label="Objetos del mundo creativo">{(["book","experience","voice","music"] as const).map(id=><button key={id} onClick={()=>open(id)}><i aria-hidden="true">{id==="book"?"▤":id==="experience"?"◇":id==="music"?"◉":"♩"}</i>{objectNames[id]}{discovered.includes(id)&&<span aria-label="Explorado">✦</span>}</button>)}<div className={s.cameraControls}><button aria-label="Girar escenario a la izquierda" onClick={()=>scene.current?.rotate(-1)}>←</button><button aria-label="Girar escenario a la derecha" onClick={()=>scene.current?.rotate(1)}>→</button></div></nav>
  </>}
  {!lampOn&&<button className={s.keyboardObject} onClick={()=>open("symbols")} aria-label="Abrir carta EVIGILA iluminada">Abrir carta EVIGILA iluminada</button>}
  {mugTouched&&<aside className={s.coffeeNote} aria-label="La idea que revela el café"><button className={s.noteClose} aria-label="Guardar la invitación del café" onClick={()=>setMugTouched(false)}>×</button><p>EL CALOR REVELA UNA IDEA</p><h2>¿Y si una pausa<br/><em>fuera el comienzo?</em></h2><button onClick={()=>{setMugTouched(false);open("experience");}}>Abrir historias que conectan</button></aside>}
  {phase==="world"&&<button className={s.keyboardObject} onClick={()=>scene.current?.touchMug()} aria-label="Tocar café">Tocar café</button>}
  {phase==="world"&&<button className={s.keyboardObject} onClick={()=>open("arca")} aria-label="Abrir arca Magia para Atrevidos">Abrir arca Magia para Atrevidos</button>}
  <div className={s.sceneCaption}><span>CREATIVE OS · RD</span><span>{phase==="computer"?"Un escritorio. Muchas posibilidades.":`${discovered.length} de 4 miradas exploradas`}</span></div>
 </section>
 <section id="creative-selection" className={s.selection} aria-labelledby="creative-selection-title">
  <div className={s.selectionHeading}><div><p className={s.eyebrow}>{lang==="es"?"PORTFOLIO CREATIVO":"CREATIVE PORTFOLIO"}</p><h2 id="creative-selection-title">{lang==="es"?"Entrá por una obra.":"Start with a work."}</h2></div><p>{lang==="es"?"Podés abrir los objetos del escritorio o ir directo a lo que viniste a ver. Los dos caminos llevan a las mismas obras.":"Open the objects on the desk or go straight to what you came to see. Both paths lead to the same work."}</p></div>
  <nav style={{display:"flex",flexWrap:"wrap",gap:"6px 16px"}} aria-label={lang==="es"?"Áreas del portfolio creativo":"Creative portfolio areas"}>
   {catalogAreas.map(area=><a key={area.id} className={s.consulting} href={catalog(area.id)}>{area[lang]} <span aria-hidden="true">↗</span></a>)}
  </nav>
 </section>
 <footer className={s.footer}><p>¿Hay una experiencia que querés hacer posible?</p><a href="mailto:rc@rociodopazo.com">Conversemos.</a><div><a href="https://www.linkedin.com/in/rociodopazo" target="_blank" rel="noreferrer">LinkedIn</a><span>Rocío Dopazo · Vision Builder</span></div></footer>
 <dialog ref={dialog} className={s.dialog} onCancel={()=>setSelected(null)} onClose={()=>setSelected(null)} onClick={event=>{if(event.target===event.currentTarget)setSelected(null);}} aria-label={selected==="arca"?"Magia para Atrevidos · Acceso reservado":selected==="credits"?"Créditos del mundo creativo":work?.title}>
 <button className={s.close} aria-label="Cerrar experiencia" onClick={()=>setSelected(null)}>×</button>
 {selected==="arca"?<article className={s.arkGate}><figure><img src="/archive/mpa-arca-ornamentada-v2.png" alt="Arca ornamentada de Magia para Atrevidos con su sello MPA"/></figure><div><p className={s.eyebrow}>UNIVERSO MAGIA PARA ATREVIDOS</p><h2>Hay mundos que<br/><em>se abren con una clave.</em></h2><p>Acceso reservado.</p><form onSubmit={unlockArca}><label htmlFor="mpa-access-key">Clave de acceso</label><input id="mpa-access-key" type="password" value={accessKey} onChange={event=>{setAccessKey(event.target.value);setAccessError("");}} maxLength={128} autoComplete="off" required aria-describedby="mpa-access-feedback" disabled={accessPending}/><button type="submit" disabled={accessPending}>{accessPending?"Verificando…":"Abrir el arca"}</button><p id="mpa-access-feedback" role="status" aria-live="polite">{accessError||"Usá tu clave del universo MPA."}</p></form></div></article>:selected==="credits"?<article className={s.credits}><img src="/rd-consulting-symbol.png" alt="Símbolo RD"/><p className={s.eyebrow}>DETRÁS DE ESTE MUNDO</p><h2>Una mirada.<br/><em>Muchas formas.</em></h2><p>Concepto, visión y dirección creativa<br/><strong>Rocío Dopazo</strong></p><p>Escritura, diseño de experiencias, comunicación e interpretación. Una selección de proyectos propios y trabajo con otras personas.</p><p>Fotografías de mi archivo personal. Las piezas de La Madrid se presentan como muestras de la experiencia y su comunicación.</p><a className={s.consulting} href="https://consulting.rociodopazo.com/" target="_blank" rel="noreferrer">Conocer RD Consulting</a></article>:work&&<article className={s.detail}>
  <div className={s.gallery}><figure><img src={work.images[imageIndex]} alt={work.captions[imageIndex]}/><figcaption>{work.captions[imageIndex]}</figcaption></figure>{work.images.length>1&&<><div className={s.galleryControls}><button aria-label="Imagen anterior" onClick={()=>setImageIndex(value=>(value-1+work.images.length)%work.images.length)}>←</button><span>{imageIndex+1} / {work.images.length}</span><button aria-label="Imagen siguiente" onClick={()=>setImageIndex(value=>(value+1)%work.images.length)}>→</button></div><div className={s.thumbnails}>{work.images.map((src,index)=><button key={src} aria-label={`Ver ${work.captions[index]} · ${index+1}`} aria-pressed={imageIndex===index} onClick={()=>setImageIndex(index)}><img src={src} alt="" loading="lazy"/></button>)}</div></>}</div>
  <div className={s.detailCopy}><p className={s.eyebrow}>{work.category}</p><h2>{work.title}</h2><p className={s.subtitle}>{work.subtitle}</p><p>{work.body}</p>{work.id==="music"&&<div className={s.musicPlayer} data-creative-audio><label htmlFor="creative-music-preview">Magia para Atrevidos (EPA) · Escuchar fragmento</label><audio id="creative-music-preview" ref={musicAudio} controls preload="none" src={musicPreview} onPlay={()=>musicState(true)} onPause={()=>musicState(false)} onEnded={()=>musicState(false)}/><p aria-live="polite">{musicPlaying?"Suena tu fragmento. La música de fondo está en pausa.":"Muestra oficial de Apple Music. Escuchá el disco completo en tu plataforma favorita."}</p><a href="https://music.apple.com/ar/album/1843803871" target="_blank" rel="noreferrer">Escuchar en Apple Music</a></div>}{work.id==="experience"&&<p className={s.fragment}>Las piezas del carrusel se muestran como fragmento de una misma secuencia.</p>}<a className={s.consulting} href={work.href} target={work.href.startsWith("https:")?"_blank":undefined} rel={work.href.startsWith("https:")?"noreferrer":undefined}>{work.linkLabel}</a>{catalogWork&&<a className={s.consulting} href={catalogWork}>{lang==="es"?"Ver el caso en el portfolio creativo":"See the case in the creative portfolio"} ↗</a>}{work.id==="music"&&<a className={s.consulting} href={catalog("voz-y-musica")}>{lang==="es"?"Explorar voz y música":"Explore voice and music"} ↗</a>}{work.id==="experience"&&<a className={s.consulting} href={catalog("mesa-de-diseno")}>{lang==="es"?"Ver afiches y carruseles en la Mesa":"See posters and carousels at the design table"} ↗</a>}</div>
 </article>}
 </dialog>
 </main></LocalizedContent>;
}
