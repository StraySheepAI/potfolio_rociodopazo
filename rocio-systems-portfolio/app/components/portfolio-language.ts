import english from "./portfolio-english.json";
export type PortfolioLanguage = "es" | "en";
const entries: Record<string,string> = english;
const upperEntries=Object.fromEntries(Object.entries(entries).map(([source,target])=>[source.toLocaleUpperCase("es"),target.toUpperCase()]));
/** Translate authored copy only; project names, URLs and original artwork stay intact. */
export function portfolioText(value:string,lang:PortfolioLanguage):string {
 if(lang==="es"||!value.trim())return value;
 const key=value.trim().replace(/\s+/g," ");
 let translated=entries[key];
 if(!translated&&key===key.toUpperCase()){
  translated=upperEntries[key];
 }
 if(!translated){
  const count=key.match(/^(\d+) de 4 miradas exploradas$/);
  if(count)translated=`${count[1]} of 4 perspectives explored`;
  else if(key.startsWith("Carpeta "))translated=`Folder ${portfolioText(key.slice(8),lang)}`;
  else if(key.startsWith("Explorar "))translated=`Explore ${portfolioText(key.slice(9),lang)}`;
  else if(key.startsWith("Ver ")&&key.includes(" · "))translated=`View ${portfolioText(key.slice(4).replace(/ · \d+$/,""),lang)}${key.match(/ · \d+$/)?.[0]||""}`;
 }
 if(!translated)return value;
 return `${value.match(/^\s*/)?.[0]||""}${translated}${value.match(/\s*$/)?.[0]||""}`;
}
