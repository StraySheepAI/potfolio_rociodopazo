import {createHash,timingSafeEqual} from "node:crypto";
import {NextResponse} from "next/server";

export const runtime="nodejs";
const attempts=new Map<string,{count:number;until:number}>();
const headers={"Cache-Control":"no-store"};
export async function POST(request:Request){
 const origin=request.headers.get("origin");
 const url=new URL(request.url),host=request.headers.get("host")||url.host;
 let sameOrigin=false;
 try{const source=new URL(origin||"");sameOrigin=source.host===host&&source.protocol===(request.headers.get("x-forwarded-proto")||url.protocol.replace(":",""))+":";}catch{}
 if(!sameOrigin)return NextResponse.json({error:"Acceso no reconocido."},{status:403,headers});
 const expected=process.env.MPA_ACCESS_KEY_SHA256;
 if(!expected||!/^[a-f0-9]{64}$/.test(expected))return NextResponse.json({error:"El acceso reservado todavía no está disponible."},{status:503,headers});
 const now=Date.now(),address=request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()||"local";
 const prior=attempts.get(address);
 if(prior&&prior.until>now&&prior.count>=6)return NextResponse.json({error:"Esperá unos minutos antes de volver a intentar."},{status:429,headers:{...headers,"Retry-After":"300"}});
 let body:unknown;
 try{const raw=await request.text();if(raw.length>512)throw new Error("too long");body=JSON.parse(raw);}catch{return NextResponse.json({error:"Ingresá tu clave de acceso."},{status:400,headers});}
 const key=typeof body==="object"&&body!==null&&"key" in body&&(typeof body.key==="string")?body.key.trim().toLowerCase().replace(/\s+/g," "):"";
 if(!key||key.length>128)return NextResponse.json({error:"Ingresá tu clave de acceso."},{status:400,headers});
 const digest=createHash("sha256").update(key).digest();
 if(!timingSafeEqual(digest,Buffer.from(expected,"hex"))){
  if(attempts.size>1000){for(const [id,record] of attempts)if(record.until<=now)attempts.delete(id);if(attempts.size>1000)attempts.clear();}
  attempts.set(address,{count:prior&&prior.until>now?prior.count+1:1,until:prior&&prior.until>now?prior.until:now+300000});
  return NextResponse.json({error:"Esa clave no abre este acceso."},{status:401,headers});
 }
 attempts.delete(address);
 return NextResponse.json({destination:"https://www.rociodopazo.com/reto"},{headers});
}
