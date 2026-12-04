import {portfolioText,type PortfolioLanguage} from "./portfolio-language";
import * as THREE from "three";
import {RoundedBoxGeometry} from "three/addons/geometries/RoundedBoxGeometry.js";
import {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";
import type {CreativeId} from "./creative-world-data";
export type ScenePhase="computer"|"entering"|"world";
export type DeskTarget=CreativeId|"screen"|"lamp"|"mug";
export type SceneAPI={setLanguage:(lang:PortfolioLanguage)=>void;openProgram:(id:CreativeId)=>void;closeProgram:()=>void;toggleLamp:()=>void;touchMug:()=>void;enter:()=>void;back:()=>void;setMusicPlaying:(value:boolean)=>void;setMotion:(value:boolean)=>void;rotate:(direction:number)=>void;dispose:()=>void};
type Options={language:PortfolioLanguage;onPhase:(phase:ScenePhase)=>void;onSelect:(id:CreativeId)=>void;onHover:(id:DeskTarget|null)=>void;onProgram:(id:CreativeId|null)=>void;onLamp:(on:boolean)=>void;onMug:()=>void;onReady:()=>void;onError:()=>void};
export function createCreativeScene(host:HTMLElement,options:Options):SceneAPI{
 let language=options.language;const t=(value:string)=>portfolioText(value,language);
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const scene=new THREE.Scene();scene.background=new THREE.Color("#eee4ed");scene.fog=new THREE.Fog("#eee4ed",17,34);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:"high-performance"});
 renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.5:1.8));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;renderer.outputColorSpace=THREE.SRGBColorSpace;
 host.appendChild(renderer.domElement);renderer.domElement.setAttribute("aria-hidden","true");
 const camera=new THREE.PerspectiveCamera(36,1,.1,80);
 const pmrem=new THREE.PMREMGenerator(renderer);const environment=new RoomEnvironment();const env=pmrem.fromScene(environment,.04);scene.environment=env.texture;environment.dispose();pmrem.dispose();
 const ambient=new THREE.HemisphereLight(0xffedf9,0x5a325c,2.1);scene.add(ambient);
 const key=new THREE.DirectionalLight(0xffefd5,5);key.position.set(-4,9,7);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.camera.left=-8;key.shadow.camera.right=8;key.shadow.camera.top=8;key.shadow.camera.bottom=-8;key.shadow.normalBias=.035;key.shadow.bias=-.00015;key.shadow.radius=4;scene.add(key);
 const fill=new THREE.DirectionalLight(0xddb4ff,2.4);fill.position.set(6,4,-5);scene.add(fill);
 const pink=new THREE.PointLight(0xd65a9f,15,12,2);pink.position.set(-3,3,2);scene.add(pink);
 const mat=(color:string,metalness=0,roughness=.45)=>new THREE.MeshStandardMaterial({color,metalness,roughness});
 const plum=mat("#291232",.42,.27),dark=mat("#160c20",.35,.35),gold=mat("#967b45",.8,.25),pinkMat=mat("#d65a9f",.4,.3),lavender=mat("#bd9bc9",.35,.34),paper=mat("#f3e9d9",.05,.7),glass=new THREE.MeshPhysicalMaterial({color:"#dfbfe6",metalness:.2,roughness:.16,transparent:true,opacity:.32,side:THREE.DoubleSide});
 function mesh(g:THREE.BufferGeometry,m:THREE.Material,parent:THREE.Object3D,pos=[0,0,0]){const o=new THREE.Mesh(g,m);o.position.set(pos[0],pos[1],pos[2]);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 function box(w:number,h:number,d:number,m:THREE.Material,parent:THREE.Object3D,pos=[0,0,0],radius=.04){return mesh(new RoundedBoxGeometry(w,h,d,3,radius),m,parent,pos);}
 function cyl(r:number,h:number,m:THREE.Material,parent:THREE.Object3D,pos=[0,0,0]){return mesh(new THREE.CylinderGeometry(r,r,h,64),m,parent,pos);}
 function sphere(r:number,m:THREE.Material,parent:THREE.Object3D,pos=[0,0,0]){return mesh(new THREE.SphereGeometry(r,24,16),m,parent,pos);}
 const floorMaterial=mat("#e4d8e6",.08,.8);
 const floor=mesh(new THREE.PlaneGeometry(200,200),floorMaterial,scene,[0,-.67,0]);floor.rotation.x=-Math.PI/2;floor.castShadow=false;
 const textures:THREE.Texture[]=[];let disposed=false;const manager=new THREE.LoadingManager(()=>{if(!disposed)options.onReady();});const loader=new THREE.TextureLoader(manager);
 function texture(url:string){const t=loader.load(url,()=>{if(disposed)t.dispose();},undefined,()=>{});t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());textures.push(t);return t;}
 function photo(url:string,w:number,h:number,parent:THREE.Object3D,pos:number[],border=gold){box(w+.09,h+.09,.065,border,parent,pos);const p=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:texture(url),toneMapped:false}),parent,[pos[0],pos[1],pos[2]+.039]);p.castShadow=false;return p;}
 function textTexture(title:string,subtitle:string,bg="#291232",fg="#eddded") {const c=document.createElement("canvas");c.width=1024;c.height=512;const x=c.getContext("2d")!;x.fillStyle=bg;x.fillRect(0,0,1024,512);x.strokeStyle="#967b45";x.lineWidth=2;x.strokeRect(24,24,976,464);x.fillStyle="#c6aa73";x.font="20px Arial";x.textAlign="center";x.fillText(t(subtitle).toUpperCase(),512,132);x.fillStyle=fg;x.font="64px Georgia";x.fillText(t(title),512,280);x.font="18px Arial";x.fillText("ROCÍO DOPAZO · VISION BUILDER",512,412);const labelTexture=new THREE.CanvasTexture(c);labelTexture.colorSpace=THREE.SRGBColorSpace;textures.push(labelTexture);return labelTexture;}
 const intro=new THREE.Group();scene.add(intro);
 const table=box(7.1,.18,4.2,plum,intro,[0,-.09,0],.09);
 for(const x of [-2.7,2.7])for(const z of [-1.4,1.4])box(.12,.65,.12,gold,intro,[x,-.47,z]);
 const laptop=new THREE.Group();laptop.position.set(.1,.12,.1);laptop.rotation.y=-.13;intro.add(laptop);
 box(3.65,.12,2.4,gold,laptop,[0,.06,0],.06);box(3.59,.11,2.34,plum,laptop,[0,.12,0],.055);
 box(3.08,.027,1.15,dark,laptop,[0,.19,-.35],.025);
 const keyMat=mat("#463348",.2,.5);
 for(let row=0;row<5;row++)for(let col=0;col<13;col++){box(.182,.035,.145,col===12?gold:keyMat,laptop,[-1.39+col*.232,.22,-.8+row*.205],.012);}
 box(1.3,.018,.18,dark,laptop,[0,.23,.28],.02);const trackpad=box(1.14,.012,.52,lavender,laptop,[0,.183,.79],.045);box(1.2,.008,.58,gold,laptop,[0,.176,.79],.045);
 const hinge=cyl(.075,3.3,dark,laptop,[0,.2,-1.08]);hinge.rotation.z=Math.PI/2;
 const lid=new THREE.Group();lid.position.set(0,.2,-1.08);lid.rotation.x=-.13;laptop.add(lid);
 box(3.66,2.28,.12,gold,lid,[0,1.14,0],.07);box(3.60,2.22,.135,plum,lid,[0,1.14,.012],.065);box(3.34,1.93,.025,dark,lid,[0,1.19,.09],.035);
 const screenCanvas=document.createElement("canvas");screenCanvas.width=1600;screenCanvas.height=920;const ctx=screenCanvas.getContext("2d")!;
 const screenTexture=new THREE.CanvasTexture(screenCanvas);screenTexture.colorSpace=THREE.SRGBColorSpace;textures.push(screenTexture);
 const screen=mesh(new THREE.PlaneGeometry(3.28,1.86),new THREE.MeshBasicMaterial({map:screenTexture,toneMapped:false}),lid,[0,1.19,.108]);screen.castShadow=false;
 let program:CreativeId|null=null,lampOn=true,musicPlaying=false,mugStart=-10000;
 const deskObjects:THREE.Object3D[]=[];
 function deskInteractive(id:DeskTarget,group:THREE.Object3D){group.traverse(o=>{if(o instanceof THREE.Mesh){o.userData.id=id;deskObjects.push(o);}});}
 deskInteractive("screen",trackpad);
 const icons=[
  {name:"Mundo creativo",sub:"ABRIR EXPERIENCIA",x:90,y:145,color:"#967b45",id:"screen"},
  {name:"Libro y mundos",sub:"NARRATIVA",x:345,y:145,color:"#ad70c7",id:"book"},
  {name:"Experiencias",sub:"DISEÑO + COMUNICACIÓN",x:600,y:145,color:"#d65a9f",id:"experience"},
  {name:"Música",sub:"COMPOSICIÓN · MPA",x:90,y:435,color:"#d65a9f",id:"music"},
  {name:"Símbolos",sub:"UNIVERSOS VISUALES",x:345,y:435,color:"#9162aa",id:"symbols"},
  {name:"Voz y expresión",sub:"INTERPRETACIÓN",x:600,y:435,color:"#967b45",id:"voice"}
 ] as const;
 const previewImages:Partial<Record<CreativeId,HTMLImageElement>>={};
 for(const [id,src] of Object.entries({book:"/studio/que-embole-book-cover-v14.webp",experience:"/archive/lamadrid-german-pradas-2026.png",voice:"/archive/rocio-voz-interpretacion.jpg",symbols:"/archive/evigila-card-original.png",music:"/archive/magia-para-atrevidos-evigela-epa.jpg"})){const img=new Image();img.onload=()=>{if(program===id)drawDesktop();};img.src=src;previewImages[id as CreativeId]=img;}
 const logo=new Image();logo.onload=()=>drawDesktop();logo.src="/rd-consulting-symbol.png";
 function drawDesktop(){const grad=ctx.createLinearGradient(0,0,1600,920);grad.addColorStop(0,"#190b2b");grad.addColorStop(.6,"#492255");grad.addColorStop(1,"#8b447f");ctx.fillStyle=grad;ctx.fillRect(0,0,1600,920);ctx.strokeStyle="#d89dcc33";ctx.lineWidth=2;for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(1100,460,430+i*100,260+i*60,-.5,0,Math.PI*2);ctx.stroke();}ctx.fillStyle="#10091dcc";ctx.fillRect(0,0,1600,55);ctx.fillStyle="#cfbdcf";ctx.font="20px Arial";ctx.fillText(t("RD  /  Creative OS"),30,36);ctx.textAlign="right";ctx.fillText(t("VISIÓN · EXPERIENCIA · EXPRESIÓN"),1570,36);ctx.textAlign="left";
 if(logo.complete&&logo.naturalWidth)ctx.drawImage(logo,1005,160,320,212);ctx.fillStyle="#f4dff0";ctx.font="72px Georgia";ctx.fillText(t("Un mundo"),870,485);ctx.fillText(t("por abrir."),870,570);ctx.font="24px Arial";ctx.fillStyle="#d9b8d8";ctx.fillText(t("Rocío Dopazo · Vision Builder"),875,630);
 for(const item of icons){const {name,sub,x,y,color,id}=item;ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,135,110,16);ctx.fill();ctx.fillStyle="#f2ddec";ctx.lineWidth=4;ctx.strokeStyle="#f2ddec";if(id==="screen"){ctx.strokeRect(x+32,y+22,70,47);ctx.beginPath();ctx.moveTo(x+67,y+69);ctx.lineTo(x+67,y+88);ctx.moveTo(x+44,y+88);ctx.lineTo(x+90,y+88);ctx.stroke();}else{ctx.beginPath();ctx.roundRect(x+24,y+29,87,57,7);ctx.fill();ctx.fillRect(x+24,y+20,38,18);ctx.fillStyle=color;ctx.font="27px Georgia";ctx.fillText(id==="book"?"▤":(id==="voice"||id==="music")?"♪":id==="symbols"?"✦":"◇",x+57,y+70);}ctx.fillStyle="#f1deef";ctx.font="24px Arial";ctx.fillText(t(name),x-3,y+150);ctx.font="12px Arial";ctx.fillStyle="#c5a6c7";ctx.fillText(t(sub),x-3,y+176);}
 ctx.fillStyle="#967b45";ctx.beginPath();ctx.roundRect(870,735,550,90,20);ctx.fill();ctx.fillStyle="#fff2e2";ctx.font="27px Arial";ctx.fillText(t("Entrar al mundo creativo"),990,791);ctx.fillStyle="#ccb1d0";ctx.font="19px Arial";ctx.fillText(t("Las carpetas abren otras historias."),100,828);
 if(program){
  const item=icons.find(i=>i.id===program)||{name:"Créditos"};ctx.fillStyle="#170b24f5";ctx.beginPath();ctx.roundRect(110,90,1380,725,24);ctx.fill();ctx.strokeStyle="#bd9bc9";ctx.lineWidth=2;ctx.stroke();ctx.fillStyle="#49304e";ctx.fillRect(112,112,1376,60);ctx.fillStyle="#ecddeb";ctx.font="26px Arial";ctx.fillText(t(item.name),150,151);ctx.fillStyle="#d65a9f";ctx.beginPath();ctx.arc(1440,140,20,0,Math.PI*2);ctx.fill();ctx.fillStyle="#fff";ctx.font="29px Arial";ctx.fillText(t("×"),1431,150);
  const image=previewImages[program];if(image?.complete&&image.naturalWidth){const ratio=Math.min(490/image.naturalWidth,440/image.naturalHeight);const w=image.naturalWidth*ratio,h=image.naturalHeight*ratio;ctx.drawImage(image,420-w/2,440-h/2,w,h);}else{if(logo.complete&&logo.naturalWidth)ctx.drawImage(logo,250,300,320,212);}
  const description=program==="book"?["¡Qué Embole!","Libro, juego y narrativa."]:program==="experience"?["Historias que conectan","Diseño de experiencias."]:program==="voice"?["Voz y expresión","Canto, escena y doblaje."]:program==="symbols"?["EVIGILA Tarot","Diseño de un sistema visual."]:program==="music"?["Magia para Atrevidos","Composición y música · R.C. Dopazo"]:["Detrás de la idea","Rocío Dopazo · Vision Builder"];
  ctx.fillStyle="#f3e4ef";ctx.font="46px Georgia";ctx.fillText(t(description[0]),760,350);ctx.fillStyle="#d5b7d6";ctx.font="25px Arial";ctx.fillText(t(description[1]),760,410);ctx.font="21px Arial";ctx.fillText(t("Una puerta a mi proceso creativo."),760,465);ctx.fillStyle="#967b45";ctx.beginPath();ctx.roundRect(760,535,520,85,16);ctx.fill();ctx.fillStyle="#fff5ea";ctx.font="28px Arial";ctx.fillText(t("Abrir la selección"),900,588);ctx.strokeStyle="#967b45";ctx.beginPath();ctx.roundRect(760,670,520,65,12);ctx.stroke();ctx.fillStyle="#d5bb85";ctx.font="25px Arial";ctx.fillText(t("Entrar al mundo creativo"),875,713);
 }
 screenTexture.needsUpdate=true;}
 drawDesktop();sphere(.018,dark,lid,[0,2.18,.087]);
 // A tactile studio surrounding the entrance.
 const deskBook=new THREE.Group();intro.add(deskBook);deskBook.position.set(-2.55,.09,.15);deskBook.scale.setScalar(1.5);deskBook.rotation.set(-Math.PI/2,0,-.2);box(.78,1.08,.10,paper,deskBook);photo("/studio/que-embole-book-cover-v14.webp",.76,1.06,deskBook,[0,0,.065]);
 deskInteractive("book",deskBook);
 const deskCard=new THREE.Group();intro.add(deskCard);deskCard.position.set(-2.5,1.23,-.55);deskCard.rotation.set(-.03,.16,-.13);photo("/archive/evigila-card-original.png",.62,.91,deskCard,[0,0,0],gold);deskInteractive("symbols",deskCard);deskCard.visible=false;
 // A recognizable articulated studio lamp; the world uses this exact same model.
 const lamp=new THREE.Group();lamp.position.set(2.62,0,-.52);intro.add(lamp);
 cyl(.43,.10,plum,lamp,[0,.06,0]);cyl(.44,.025,gold,lamp,[0,.12,0]);
 function lampArm(from:THREE.Vector3,to:THREE.Vector3){const arm=mesh(new THREE.CylinderGeometry(.048,.048,from.distanceTo(to),16),gold,lamp);arm.position.copy(from).add(to).multiplyScalar(.5);arm.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),to.clone().sub(from).normalize());}
 const elbow=new THREE.Vector3(.26,1.04,0),head=new THREE.Vector3(-.27,1.98,0);
 lampArm(new THREE.Vector3(0,.14,0),elbow);lampArm(elbow,head);sphere(.115,plum,lamp,elbow.toArray());sphere(.09,gold,lamp,head.toArray());
 const lampHead=new THREE.Group();lampHead.position.copy(head);lampHead.rotation.z=-.24;lamp.add(lampHead);
 const shade=mesh(new THREE.CylinderGeometry(.19,.49,.43,48,1,true),plum,lampHead,[0,-.19,0]);shade.material.side=THREE.DoubleSide;
 const shadeRim=mesh(new THREE.TorusGeometry(.49,.025,12,48),gold,lampHead,[0,-.405,0]);shadeRim.rotation.x=Math.PI/2;
 const lampBulb=new THREE.MeshStandardMaterial({color:0xffe9ca,emissive:0xffd7b3,emissiveIntensity:2});sphere(.145,lampBulb,lampHead,[0,-.36,0]);
 const lampLight=new THREE.PointLight(0xffd4a4,7,6,2);lampLight.position.set(-.27,1.5,0);lamp.add(lampLight);deskInteractive("lamp",lamp);
 const mug=new THREE.Group();mug.position.set(2.55,.26,.75);intro.add(mug);cyl(.21,.35,lavender,mug);cyl(.215,.025,gold,mug,[0,.18,0]);cyl(.18,.018,mat("#392032",.1,.25),mug,[0,.2,0]);const handle=mesh(new THREE.TorusGeometry(.13,.035,12,32),gold,mug,[.23,.02,0]);handle.rotation.y=Math.PI/2;deskInteractive("mug",mug);
 const steam=new THREE.Group();mug.add(steam);for(let i=0;i<3;i++){const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(-.08+i*.08,.24,0),new THREE.Vector3(-.13+i*.09,.42,.02),new THREE.Vector3(.03+i*.07,.63,0),new THREE.Vector3(-.05+i*.08,.85,.03)]);mesh(new THREE.TubeGeometry(curve,24,.009,5,false),new THREE.MeshBasicMaterial({color:"#edd7f6",transparent:true,opacity:0}),steam);}
 function createRecord(parent:THREE.Group,pos:number[],flat=false){const group=new THREE.Group();parent.add(group);group.position.set(pos[0],pos[1],pos[2]);
 if(flat){const sleeve=new THREE.Group();sleeve.rotation.set(-Math.PI/2,0,-.08);group.add(sleeve);box(.92,.92,.05,plum,sleeve,[0,0,0],.025);photo("/archive/magia-para-atrevidos-evigela-epa.jpg",.86,.86,sleeve,[0,0,.035]);return{group,disc:sleeve};}
 box(.93,.12,.86,plum,group,[0,0,0],.06);box(.88,.025,.81,gold,group,[0,.07,0],.02);
 const disc=new THREE.Group();disc.position.y=.105;disc.rotation.x=-Math.PI/2;group.add(disc);
 const silver=new THREE.MeshStandardMaterial({color:"#ccbad9",metalness:.9,roughness:.19,side:THREE.DoubleSide});mesh(new THREE.RingGeometry(.055,.35,64),silver,disc);
 mesh(new THREE.RingGeometry(.058,.245,64),new THREE.MeshBasicMaterial({map:texture("/archive/magia-para-atrevidos-evigela-epa.jpg"),side:THREE.DoubleSide,toneMapped:false}),disc,[0,0,.004]);
 box(.035,.035,.57,gold,group,[.37,.16,.05],.008);sphere(.035,pinkMat,group,[.36,.16,.33]);
 const cover=new THREE.Group();cover.position.set(-.18,.53,-.35);cover.rotation.set(-.10,.10,-.06);group.add(cover);photo("/archive/magia-para-atrevidos-evigela-epa.jpg",.72,.72,cover,[0,0,0]);return{group,disc};}
 const deskRecord=createRecord(intro,[2.48,.03,1.53],true);deskInteractive("music",deskRecord.group);
 const world=new THREE.Group();world.visible=false;scene.add(world);
 const island=cyl(4.25,.45,plum,world,[0,-.34,0]);island.scale.z=.72;cyl(4.29,.05,gold,world,[0,-.13,0]).scale.z=.72;
 const stage=cyl(4.18,.08,mat("#49304e",.25,.53),world,[0,-.06,0]);stage.scale.z=.72;
 const selects:THREE.Object3D[]=[];const animated:{group:THREE.Group;base:THREE.Vector3;offset:number}[]=[];
 function interactive(id:CreativeId,g:THREE.Group,floating=true){g.userData.id=id;g.traverse(o=>{if(o instanceof THREE.Mesh){o.userData.id=id;selects.push(o);}});if(floating)animated.push({group:g,base:g.position.clone(),offset:animated.length*1.8});}
 const worldRecord=createRecord(world,[-1.05,.28,2.0]);worldRecord.group.rotation.y=.12;interactive("music",worldRecord.group,false);
 cyl(.57,.15,lavender,world,[-1.05,.10,2.0]);
 const worldCard=deskCard.clone(true);worldCard.position.set(-1.35,1.95,-.05);worldCard.rotation.set(-.05,.32,-.13);worldCard.scale.setScalar(1.2);world.add(worldCard);interactive("symbols",worldCard,false);
 const cardGlow=new THREE.PointLight(0xd6a2ff,0,2,2);cardGlow.position.set(-1.35,1.95,.1);world.add(cardGlow);
 const worldMug=mug.clone(true);worldMug.position.set(1.8,.30,2.05);worldMug.scale.setScalar(1.35);world.add(worldMug);worldMug.traverse(o=>{if(o instanceof THREE.Mesh){o.userData.id="mug";selects.push(o);}});
 const worldSteam=worldMug.children.find(o=>o instanceof THREE.Group)!;
 // Central studio / threshold: a small architectural landscape, not a carousel.
 const pavilion=new THREE.Group();world.add(pavilion);pavilion.position.set(0,0,-1.55);box(2.4,.18,1.5,gold,pavilion,[0,.06,0]);box(2.25,.18,1.38,pinkMat,pavilion,[0,.17,0]);
 for(const x of [-1,1])box(.075,2.45,.075,gold,pavilion,[x,1.4,-.4]);
 box(2.7,.16,1.8,plum,pavilion,[0,2.62,0],.06);box(2.76,.035,1.86,gold,pavilion,[0,2.72,0]);
 const roof=new THREE.Group();pavilion.add(roof);for(let i=0;i<8;i++){const r=cyl(.07,2.8,i%2?plum:pinkMat,roof,[0,2.84,-.75+i*.21]);r.rotation.z=Math.PI/2;}
 const sign=mesh(new THREE.PlaneGeometry(2.05,.66),new THREE.MeshBasicMaterial({map:textTexture("VISION BUILDER","R.C. DOPAZO")}),pavilion,[0,2.1,.76]);
 box(2.1,1.4,.03,glass,pavilion,[0,1.26,-.48]);
 for(let i=0;i<7;i++)box(.065,.035,.8,gold,pavilion,[-.9+i*.3,.29,.1]);
 // A book that can be opened: page block, cover, spine and original cover art.
 const book=new THREE.Group();world.add(book);book.position.set(-2.5,1.05,.65);book.rotation.y=.28;book.rotation.z=-.10;box(1.02,1.48,.20,paper,book);box(1.09,1.55,.045,plum,book,[0,0,-.125]);const bookCover=new THREE.Group();bookCover.position.x=-.54;book.add(bookCover);box(1.09,1.55,.045,gold,bookCover,[.54,0,.125]);photo("/studio/que-embole-book-cover-v14.webp",1.02,1.49,bookCover,[.54,0,.16]);box(.07,1.55,.28,plum,book,[-.54,0,0]);
 for(let i=0;i<6;i++)box(.98,.006,.19,mat("#d9c6ad"),book,[0,-.6+i*.20,0],.001);
 cyl(.86,.10,gold,world,[-2.5,.02,.65]);interactive("book",book);
 const page=new THREE.Group();world.add(page);page.position.set(-3,1.85,-.7);page.rotation.set(0,.2,.16);photo("/studio/que-embole-miniapp.webp",.9,.59,page,[0,0,0],lavender);interactive("book",page);
 // Experience studio: real work, suspended above a display plinth.
 const experience=new THREE.Group();world.add(experience);experience.position.set(2.4,1.17,.2);experience.rotation.y=-.26;photo("/archive/lamadrid-german-pradas-2026.png",.97,1.36,experience,[0,0,0]);
 cyl(.75,.22,pinkMat,world,[2.4,.04,.2]);interactive("experience",experience);
 const comic=new THREE.Group();world.add(comic);comic.position.set(2.1,2.25,-.8);comic.rotation.y=-.2;comic.rotation.z=.12;photo("/archive/lamadrid-historias-experiencia.png",1.4,.94,comic,[0,0,0],gold);interactive("experience",comic);
 // Voice studio: sculptural microphone, with performance and sound rings.
 const voice=new THREE.Group();world.add(voice);voice.position.set(.2,.4,1.55);cyl(.44,.06,gold,voice);cyl(.028,.7,gold,voice,[0,.38,0]);box(.49,.83,.40,plum,voice,[0,1.12,0],.19);box(.43,.73,.03,gold,voice,[0,1.12,.21],.16);
 for(let i=0;i<12;i++)box(.36,.016,.03,dark,voice,[0,.83+i*.052,.236],.002);
 const micArc=mesh(new THREE.TorusGeometry(.37,.025,12,64,Math.PI),gold,voice,[0,.94,0]);micArc.rotation.z=Math.PI;
 interactive("voice",voice);
 const voicePhoto=new THREE.Group();world.add(voicePhoto);voicePhoto.position.set(.3,2.10,1.15);voicePhoto.rotation.y=-.2;voicePhoto.rotation.z=-.13;photo("/archive/rocio-voz-interpretacion.jpg",.96,.51,voicePhoto,[0,0,0],paper);interactive("voice",voicePhoto);
 // Credits are an object in the scene.
 const credits=new THREE.Group();world.add(credits);credits.position.set(1.1,.52,2.15);credits.rotation.set(-.2,-.2,.13);box(.7,.46,.07,gold,credits);const creditsLabel=mesh(new THREE.PlaneGeometry(.66,.42),new THREE.MeshBasicMaterial({map:textTexture("Créditos","DETRÁS DE LA IDEA")}),credits,[0,0,.05]);interactive("credits",credits);
 // Small world details: light posts, crystalline trees, a trail, drifting sparks.
 const bulbMat=new THREE.MeshStandardMaterial({color:"#ffe7cc",emissive:"#ffc2ba",emissiveIntensity:2});
 for(const p of [[-3.4,0,-1.6],[3.4,0,-1.5]]){cyl(.1,.12,gold,world,p);cyl(.025,1.75,gold,world,[p[0],.85,p[2]]);sphere(.14,bulbMat,world,[p[0],1.8,p[2]]);}
 for(const [x,z] of [[-1.8,-2.2],[2.7,-1.9]]){cyl(.055,1.6,gold,world,[x,.73,z]);const crown=mesh(new THREE.IcosahedronGeometry(.55,1),x<0?pinkMat:lavender,world,[x,1.65,z]);crown.scale.set(.65,1.3,.65);}
 for(let i=0;i<10;i++){const t=i/9;const p=box(.2,.015,.12,i%3?paper:gold,world,[-1.8+t*3.2,.005,1.6+Math.sin(t*3.14)*.3],.01);p.rotation.y=-.2+t*.6;}
 const sparks:THREE.Mesh[]=[];for(let i=0;i<24;i++){const a=i*2.3999,r=1.5+(i%6)*.55;const spark=sphere(.018+i%3*.006,i%2?gold:pinkMat,world,[Math.cos(a)*r,.7+(i%7)*.37,Math.sin(a)*r*.65]);spark.userData.y=spark.position.y;sparks.push(spark);}
 const star=mesh(new THREE.OctahedronGeometry(.24),gold,world,[-1.1,2.9,-1.4]);
 const sealDormant=new THREE.Color("#f0e8d7"),sealAwake=new THREE.Color("#938293");
 const dayBackground=new THREE.Color("#eee4ed"),nightBackground=new THREE.Color("#1b102c"),dayFloor=new THREE.Color("#e4d8e6"),nightFloor=new THREE.Color("#281733");
 // A visible lamp beside the chest uses the same model and state as the desktop lamp.
 const worldLamp=lamp.clone(true);worldLamp.position.set(3.65,.02,.65);worldLamp.scale.setScalar(1.12);world.add(worldLamp);
 const worldLampLights:THREE.PointLight[]=[];worldLamp.traverse(o=>{if(o instanceof THREE.Mesh){o.userData.id="lamp";selects.push(o);}if(o instanceof THREE.PointLight)worldLampLights.push(o);});
 // The user's ornate faceted reference is reconstructed as the hero surface of the relic.
 // The supplied MPA seal is already integrated once into the edited artwork.
 const arca=new THREE.Group();world.add(arca);arca.position.set(.10,.96,-.72);arca.rotation.y=.32;
 const bronze=mat("#665034",.8,.36),relicMap=texture("/archive/mpa-arca-ornamentada-v2.png");
 const reliefBody=mesh(new THREE.IcosahedronGeometry(.62,0),new THREE.MeshStandardMaterial({map:relicMap,color:"#5e5146",metalness:.55,roughness:.58}),arca,[0,0,-.17]);reliefBody.scale.set(1,1.07,.52);
 const sealLight={value:0};
 const sealMaterial=new THREE.MeshBasicMaterial({map:relicMap,color:"#f0e8d7",transparent:true,alphaTest:.045,toneMapped:false,side:THREE.DoubleSide});
 // Brighten only the existing inlaid emblem; never layer a second logo over the relic.
 sealMaterial.onBeforeCompile=shader=>{shader.uniforms.sealLight=sealLight;shader.fragmentShader="uniform float sealLight;\n"+shader.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  float sealRadius=length(vMapUv-vec2(0.5,0.5));
  float sealRegion=1.0-smoothstep(0.13,0.185,sealRadius);
  vec3 reliefPigment=texture2D(map,vMapUv).rgb;
  float goldenRelief=smoothstep(0.02,0.11,reliefPigment.r-reliefPigment.b);
  diffuseColor.rgb+=vec3(0.82,0.48,0.14)*sealRegion*goldenRelief*sealLight;
 `);};
 const relief=mesh(new THREE.PlaneGeometry(1.49,1.49),sealMaterial,arca,[0,0,.19]);relief.castShadow=true;
 const sealGlow=new THREE.PointLight(0xdcb979,0,1.5,2);sealGlow.position.set(0,0,.62);arca.add(sealGlow);interactive("arca",arca,false);
 cyl(.60,.09,plum,world,[.10,.20,-.72]);cyl(.62,.025,bronze,world,[.10,.26,-.72]);
 const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();let phase:ScenePhase="computer",motion=!reduced,hover:DeskTarget|null=null,progress=0,start=0,azimuth=0,targetAzimuth=0,last=0,raf=0,dragging=false,dragStart={x:0,y:0},moved=false,visible=true;
 function hit(event:PointerEvent){const r=renderer.domElement.getBoundingClientRect();pointer.set((event.clientX-r.left)/r.width*2-1,-(event.clientY-r.top)/r.height*2+1);raycaster.setFromCamera(pointer,camera);const list=phase==="computer"?[screen,...deskObjects]:selects;return raycaster.intersectObjects(list,false).find(({object})=>{for(let parent:THREE.Object3D|null=object;parent;parent=parent.parent)if(!parent.visible)return false;return true;});}
 function hoverChange(id:DeskTarget|null){if(id!==hover){hover=id;options.onHover(id);renderer.domElement.style.cursor=id?"pointer":phase==="world"?"grab":"default";}}
 function down(e:PointerEvent){dragging=true;moved=false;dragStart={x:e.clientX,y:e.clientY};}
 function move(e:PointerEvent){if(dragging&&phase==="world"){const d=e.clientX-dragStart.x;if(Math.abs(d)>5){moved=true;targetAzimuth+=d*.003;targetAzimuth=Math.max(-1.2,Math.min(1.2,targetAzimuth));dragStart.x=e.clientX;}}if(!dragging){const intersection=hit(e);hoverChange(intersection?(intersection.object===screen?"screen":intersection.object.userData.id):null);}}
 function up(e:PointerEvent){if(!dragging)return;dragging=false;if(moved||phase==="entering")return;const intersection=hit(e);if(!intersection)return;if(phase==="computer"){
  if(intersection.object===screen){const uv=intersection.uv!;const x=uv.x*1600,y=(1-uv.y)*920;
   if(program){if(x>1395&&x<1480&&y>90&&y<180)closeProgram();else if(x>760&&x<1280&&y>535&&y<620)options.onSelect(program);else if(x>760&&x<1280&&y>670&&y<735)enter();else if(x<110||x>1490||y<90||y>815)closeProgram();}
   else{const icon=icons.find(i=>x>i.x-20&&x<i.x+205&&y>i.y-15&&y<i.y+200);if(icon?.id==="screen")enter();else if(icon)openProgram(icon.id);else enter();}
  }else{const id=intersection.object.userData.id as DeskTarget;if(id==="lamp")toggleLamp();else if(id==="mug")touchMug();else if(id==="screen")enter();else options.onSelect(id);}
 }else{const id=intersection.object.userData.id as DeskTarget;if(id==="lamp")toggleLamp();else if(id==="mug")touchMug();else options.onSelect(id as CreativeId);}}
 function openProgram(id:CreativeId){program=id;drawDesktop();options.onProgram(id);}
 function closeProgram(){program=null;drawDesktop();options.onProgram(null);}
 function toggleLamp(){lampOn=!lampOn;options.onLamp(lampOn);}
 function touchMug(){mugStart=performance.now();options.onMug();}
 function enter(){if(phase!=="computer")return;phase="entering";start=performance.now();closeProgram();options.onPhase(phase);hoverChange(null);}
 function back(){phase="computer";progress=0;intro.visible=true;world.visible=false;targetAzimuth=0;options.onPhase(phase);}
 function leave(){dragging=false;hoverChange(null);}
 renderer.domElement.addEventListener("pointerdown",down);renderer.domElement.addEventListener("pointermove",move);renderer.domElement.addEventListener("pointerup",up);renderer.domElement.addEventListener("pointercancel",leave);renderer.domElement.addEventListener("pointerleave",leave);
 const observer=new ResizeObserver(()=>resize());observer.observe(host);
 function resize(){const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();}
 const visibility=()=>{visible=!document.hidden;};document.addEventListener("visibilitychange",visibility);
 function frame(now:number){if(disposed)return;raf=requestAnimationFrame(frame);if(!visible||now-last<1000/45)return;last=now;const time=now/1000;const mobile=host.clientWidth<700;azimuth+=(targetAzimuth-azimuth)*.055;
  if(phase==="entering"){progress=Math.min(1,(now-start)/(reduced?200:1700));if(progress>.48){intro.visible=false;world.visible=true;}if(progress===1){phase="world";options.onPhase(phase);}}
  if(phase==="computer"||phase==="entering"&&progress<.48){const p=phase==="entering"?progress/.48:0;const ease=p*p*(3-2*p);const from=new THREE.Vector3(mobile?6:6.1,mobile?4.5:4.3,mobile?11:8.7),to=new THREE.Vector3(.25,1.5,-.15);camera.position.lerpVectors(from,to,ease);camera.lookAt(new THREE.Vector3(mobile?0:-.75,1,0).lerp(new THREE.Vector3(.25,1.45,-.95),ease));laptop.rotation.y=-.13+(motion?Math.sin(time*.3)*.035:0);}
  else{let distance=mobile?15.8:11.2;if(phase==="entering"){const p=(progress-.48)/.52;distance*=.55+.45*(1-Math.pow(1-p,3));world.scale.setScalar(.65+.35*(1-Math.pow(1-p,3)));}else world.scale.setScalar(1);const a=.47+azimuth;arca.rotation.y=.32+azimuth*.55;camera.position.set(Math.sin(a)*distance, distance*.52,Math.cos(a)*distance);camera.lookAt(0,.8,0);}
  const night=!lampOn;
  const blend=.06;scene.background=(scene.background as THREE.Color).lerp(night?nightBackground:dayBackground,blend);(scene.fog as THREE.Fog).color.copy(scene.background as THREE.Color);floorMaterial.color.lerp(night?nightFloor:dayFloor,blend);
  ambient.intensity+=((night?.48:2.1)-ambient.intensity)*blend;key.intensity+=((night?.8:5)-key.intensity)*blend;fill.intensity+=((night?1.4:2.4)-fill.intensity)*blend;lampLight.intensity+=((lampOn?7:0)-lampLight.intensity)*.15;lampBulb.emissiveIntensity=lampOn?2:0;lampBulb.color.set(lampOn?"#ffe9ca":"#56425a");worldLampLights.forEach(light=>{light.intensity=lampLight.intensity*.4;});sealLight.value+=((lampOn?0:1.25)-sealLight.value)*.07;sealMaterial.color.lerp(lampOn?sealDormant:sealAwake,.07);sealGlow.intensity+=((lampOn?0:.65)-sealGlow.intensity)*.08;
  deskCard.visible=night;worldCard.visible=night;cardGlow.intensity+=((night?1.1:0)-cardGlow.intensity)*.08;worldCard.position.y=1.95+(motion?Math.sin(time*.8)*.07:0);worldCard.rotation.z=-.13+(motion?Math.sin(time*.45)*.025:0);
  if(musicPlaying){deskRecord.disc.rotation.z-=.025;worldRecord.disc.rotation.z-=.025;}
  const mugAge=(now-mugStart)/1000,mugWave=mugAge<1.6?Math.sin(Math.min(1,mugAge/1.6)*Math.PI):0;mug.position.y=.26+mugWave*.32;mug.rotation.z=-mugWave*.17;mug.rotation.y=mugWave*.6;
  worldMug.position.y=.30+mugWave*.32;worldMug.rotation.z=mug.rotation.z;
  [...steam.children,...worldSteam.children].forEach((o,i)=>{const material=(o as THREE.Mesh).material as THREE.MeshBasicMaterial;material.opacity=Math.max(0,1-mugAge/5)*.55;o.position.y=motion?(time*.12+i*.1)% .25:0;});
  deskCard.position.y=1.23+(motion?Math.sin(time*.8)*.07:0);deskCard.rotation.z=-.13+(motion?Math.sin(time*.45)*.025:0);
  bookCover.rotation.y+=((hover==="book"?-.30:0)-bookCover.rotation.y)*.08;
  animated.forEach(({group,base,offset})=>{const over=group.userData.id===hover;const scale=over?1.055:1;group.scale.lerp(new THREE.Vector3(scale,scale,scale),.1);group.position.y=base.y+(motion?Math.sin(time*.9+offset)*.055:0)+(over?.045:0);});sparks.forEach((spark,i)=>{spark.position.y=spark.userData.y+(motion?Math.sin(time*.5+i)*.12:0);});if(motion)star.rotation.y=time*.3;renderer.render(scene,camera);
 }
 resize();raf=requestAnimationFrame(frame);
 return{setLanguage:value=>{language=value;drawDesktop();const material=creditsLabel.material as THREE.MeshBasicMaterial;material.map?.dispose();material.map=textTexture("Créditos","DETRÁS DE LA IDEA");material.needsUpdate=true;},enter,back,openProgram,closeProgram,toggleLamp,touchMug,setMusicPlaying:v=>{musicPlaying=v;},setMotion:v=>{motion=v;},rotate:d=>{targetAzimuth=Math.max(-1.2,Math.min(1.2,targetAzimuth+d*.3));},dispose(){disposed=true;logo.onload=null;Object.values(previewImages).forEach(img=>{if(img)img.onload=null;});cancelAnimationFrame(raf);observer.disconnect();document.removeEventListener("visibilitychange",visibility);renderer.domElement.removeEventListener("pointerdown",down);renderer.domElement.removeEventListener("pointermove",move);renderer.domElement.removeEventListener("pointerup",up);renderer.domElement.removeEventListener("pointercancel",leave);renderer.domElement.removeEventListener("pointerleave",leave);scene.traverse(o=>{if(o instanceof THREE.Mesh||o instanceof THREE.LineSegments){o.geometry.dispose();const materials=Array.isArray(o.material)?o.material:[o.material];materials.forEach(m=>m.dispose());}});textures.forEach(t=>t.dispose());env.dispose();renderer.dispose();renderer.domElement.remove();}};
}
