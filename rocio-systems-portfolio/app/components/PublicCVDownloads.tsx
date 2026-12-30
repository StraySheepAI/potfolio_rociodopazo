type Lang="es"|"en";
export default function PublicCVDownloads({lang,primary=false}:{lang:Lang;primary?:boolean}){
 const cls="button "+(primary?"primary":"secondary");
 return <div className="rd-cv-download-options" aria-label={lang==="es"?"Descargar CV en español o inglés":"Download CV in Spanish or English"}>
  <a className={cls} href="/cv/CV-Rocio-Dopazo-Publico-ES.pdf" download="CV_Rocio_Dopazo.pdf">{lang==="es"?"CV Español ↓":"CV Spanish ↓"}</a>
  <a className={cls} href="/cv/CV-Rocio-Dopazo-Public-EN.pdf" download="CV_Rocio_Dopazo.pdf">{lang==="es"?"CV Inglés ↓":"CV English ↓"}</a>
 </div>
}
