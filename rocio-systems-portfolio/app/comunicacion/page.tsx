import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import "./communication.css";

export const metadata: Metadata = {
  title: "Rocío Dopazo · Estrategia, arte y comunicación",
  description: "Voz, escena, escritura y dirección creativa. La mirada y las obras de Rocío Dopazo, y su aplicación a la comunicación estratégica en Flow Potentia.",
  alternates: { canonical: "https://portfolio.rociodopazo.com/comunicacion" },
  openGraph: {
    title: "Rocío Dopazo · Estrategia, arte y comunicación",
    description: "Una visión puede encontrar su forma en la voz, la escena, un libro o una experiencia.",
    images: [{ url: "https://portfolio.rociodopazo.com/rocio-mpa-flow.jpg", alt: "Rocío Dopazo" }],
  },
};

const asset = (name: string) => `/assets/communication/${name}`;
const creativePortfolio = "https://www.rociodopazo.com/portfolio-creativo";
const potentia = "https://mpaflow.com/flow-potentia/";
const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const services = [
  ["01", "Estrategia de comunicación", "Qué decir, a quién y en qué forma, alineado al objetivo del negocio."],
  ["02", "Dirección creativa y de arte", "Defino lo que se ve, cómo se ve y por qué."],
  ["03", "Dirección de contenidos y edición", "Guiones, videos, series y entrevistas."],
  ["04", "Cobertura de eventos", "Entrevistas y contenido en vivo."],
];
const archive = [
  ["comedia-musical-elenco.jpg", "Comedia musical · interpretación en conjunto"],
  ["comedia-musical-coro.jpg", "Comedia musical · escena coral"],
  ["teatro-elenco.jpg", "Teatro · una escena compartida"],
  ["comedia-musical-escena.jpg", "Comedia musical · presencia e interpretación"],
  ["escena-voz.jpg", "Voz y actuación en escena"],
  ["rocio-instrumentos.jpg", "Música e instrumentos"],
];

function Photo({ name, alt, className = "" }: { name: string; alt: string; className?: string }) {
  return <div className={`comm-photo ${className}`}><Image src={asset(name)} alt={alt} fill sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 560px" /></div>;
}

function NavigationLinks() {
  return <><Link href="/">Perfil general</Link><Link href="/cv">Trayectoria</Link><Link href="/capacitacion">Capacitación</Link><a href="#obras">Obras</a><a href={potentia} {...external}>Flow Potentia ↗</a></>;
}

export default function ComunicacionPage() {
  return <main className="communication-page">
    <a className="comm-skip" href="#contenido">Ir al contenido</a>
    <header className="comm-nav comm-shell">
      <Link className="comm-brand" href="/" aria-label="Rocío Dopazo · Perfil general">
        <span className="comm-brand-mark" aria-hidden="true"><Image src={asset("RD_Brillante_Web.webp")} alt="" width={1600} height={1293} priority /></span>
        <span>Rocío Dopazo<small>Estrategia · Comunicación</small></span>
      </Link>
      <nav className="comm-desktop-nav" aria-label="Navegación principal"><NavigationLinks /></nav>
      <div className="comm-nav-actions"><details className="comm-mobile-nav"><summary>Recorrer <span aria-hidden="true">+</span></summary><nav aria-label="Navegación móvil"><NavigationLinks /><a href="#contacto">Conversar</a></nav></details><a className="comm-contact-link" href="#contacto">Conversar</a></div>
    </header>

    <section id="contenido" className="comm-hero comm-shell" aria-labelledby="presentacion">
      <div className="comm-hero-copy"><p className="comm-kicker">Estrategia y comunicación · Dirección creativa</p><h1 id="presentacion">Siempre pensé en <em>cómo llegar.</em></h1><p className="comm-lead">En una conversación, en un informe para la dirección, en un escenario o detrás de una cámara. Hoy pongo esa pregunta en el centro de mi trabajo: diseñar cómo llega un mensaje a quien tiene que recibirlo.</p><div className="comm-actions"><a className="comm-button comm-primary" href="#recorrido">Explorar mi recorrido ↓</a><a className="comm-text-link" href="#obras">Ver las obras ↗</a></div></div>
      <figure className="comm-portrait"><Image src="/rocio-mpa-flow.jpg" alt="Rocío Dopazo trabajando con su laptop" fill priority sizes="(max-width: 700px) 45vw, 42vw" /><figcaption>Estrategia · Arte · Tecnología</figcaption></figure>
    </section>

    <section className="comm-band" id="recorrido" aria-labelledby="recorrido-title"><div className="comm-shell">
      <div className="comm-section-head"><div><p className="comm-kicker">De dónde viene mi mirada</p><h2 id="recorrido-title">Una intención.<br /><em>Muchas formas de expresión.</em></h2></div><p>La voz, el cuerpo, la escritura y las imágenes me dieron formas distintas de leer, escuchar y hacer visible. Elijo y combino cada lenguaje según la audiencia, el contexto y lo que necesita suceder.</p></div>
      <div className="comm-scene-grid">
        <figure className="comm-scene comm-scene-main"><Photo name="comedia-musical-interpretacion.jpg" alt="Interpretación de comedia musical en escena, con gesto y brazos abiertos" /><figcaption><span className="comm-kicker">01 · Voz e interpretación</span><h3>La intención también se escucha.</h3><p>Cantante, intérprete de comedia musical, actriz, artista de doblaje y coach vocal. La voz, el gesto y el silencio son parte de cómo un mensaje llega.</p></figcaption></figure>
        <figure className="comm-scene"><Photo name="teatro-movimiento.jpg" alt="Escena de teatro y movimiento con vestuario rojo" /><figcaption><span className="comm-kicker">02 · Cuerpo y escena</span><h3>Una idea toma presencia.</h3><p>La escena reúne interpretación, movimiento y escucha. Cada gesto cobra sentido en relación con lo que sucede alrededor.</p></figcaption></figure>
        <figure className="comm-scene"><Photo name="rocio-microfono-editorial.png" alt="Rocío Dopazo frente al micrófono en un estudio de grabación" /><figcaption><span className="comm-kicker">03 · Voz y comunicación</span><h3>Encontrar el tono de cada historia.</h3><p>Del escenario al micrófono, trabajo con la expresión y con las decisiones que le dan intención a una palabra.</p></figcaption></figure>
      </div>
      <details className="comm-disclosure"><summary>Más imágenes de mi recorrido <span aria-hidden="true">+</span></summary><div className="comm-archive">{archive.map(([name, label]) => <figure key={name}><Photo name={name} alt={label} className={name === "rocio-instrumentos.jpg" ? "comm-contain" : ""} /><figcaption>{label}</figcaption></figure>)}</div></details>
      <div className="comm-foundation"><span className="comm-kicker">Una práctica que integra</span><p>Mi formación en Ciencias Sociales y Humanidades, Coaching Ontológico, PNL y marketing se encuentra con mi trayectoria artística y mi experiencia estratégica y tecnológica. Todo eso me dio herramientas para convertir ideas complejas en experiencias claras, creativas y posibles.</p><Link className="comm-text-link" href="/cv">Ver mi trayectoria completa ↗</Link></div>
    </div></section>

    <section className="comm-band" id="obras" aria-labelledby="obras-title"><div className="comm-shell">
      <div className="comm-section-head"><div><p className="comm-kicker">Escritura · Ilustración · Experiencias</p><h2 id="obras-title">Una visión encuentra<br /><em>su propia forma.</em></h2></div><p>Observo el propósito, el público y la experiencia que una idea quiere producir. Desde ahí construyo un lenguaje visual, narrativo o lúdico que la vuelve reconocible.</p></div>
      <article className="comm-book" aria-labelledby="libro-title">
        <a className="comm-book-cover" href="https://queembolebook.magiaparaatrevidos.com/" aria-label="Conocer el libro ¡Qué embole!" {...external}><Image src={asset("que-embole-portada.jpg")} alt="Portada de ¡Qué embole! · El arte de reconocer la bola antes del colapso · R.C. Dopazo" width={700} height={1073} sizes="(max-width: 700px) 75vw, 360px" /></a>
        <div className="comm-book-copy"><p className="comm-kicker">01 · Universo editorial · Libro y experiencia</p><h3 id="libro-title">¡Qué embole!</h3><p className="comm-project-lead">Una historia que se puede leer, mirar y jugar.</p><p>Una obra que se expande desde la escritura hacia la ilustración, los personajes, las escenas y las experiencias interactivas. La identidad visual también cuenta el relato.</p><dl className="comm-role"><dt>Mi trabajo</dt><dd>Escritura · Ilustración · Personajes · Diseño de experiencia</dd></dl><a className="comm-button comm-primary" href="https://queembolebook.magiaparaatrevidos.com/" {...external}>Conocer el libro ↗</a></div>
        <details className="comm-disclosure comm-book-more"><summary>Del libro a la experiencia interactiva <span aria-hidden="true">+</span></summary><div className="comm-book-samples"><figure><Photo name="embole-book-bolas.png" alt="Interior físico de ¡Qué embole! con ilustraciones y personajes Bolas" className="comm-contain" /><figcaption>Escritura, escenas y personajes en las páginas del libro.</figcaption></figure><figure><Photo name="embole-app-recorrido.png" alt="Recorrido de capítulos y portales en la miniapp de ¡Qué embole!" className="comm-contain" /><figcaption>La miniapp continúa la lectura con capítulos, preguntas y dispositivos de juego.</figcaption></figure></div></details>
      </article>
      <div className="comm-project-grid">
        <article className="comm-project"><Photo name="tarot-product-deck.png" alt="Selección ilustrada de cartas del Tarot de los Essentors" className="comm-contain" /><div className="comm-project-copy"><p className="comm-kicker">02 · Ilustración y lenguaje simbólico</p><h3>EVIGILA Tarot</h3><p>El Tarot de los Essentors reúne personajes, escenas y dispositivos de observación en un universo visual y pedagógico. La imagen organiza pistas y preguntas para invitar a participar de la lectura.</p><dl className="comm-role"><dt>Mi trabajo</dt><dd>Universo narrativo · Ilustración · Composición editorial</dd></dl><details className="comm-disclosure"><summary>Ver el códex <span aria-hidden="true">+</span></summary><Photo name="codex-open-cutout.png" alt="Códex EVIGILA abierto, con composición editorial e ilustraciones" className="comm-contain" /></details><a className="comm-text-link" href={`${creativePortfolio}#evigila-tarot`} {...external}>Explorar el proyecto ↗</a></div></article>
        <article className="comm-project"><Photo name="embole-digital-universo.png" alt="Arquitectura visual del Universo Magia para Atrevidos" className="comm-contain" /><div className="comm-project-copy"><p className="comm-kicker">03 · Narrativa e interacción</p><h3>Universo MPA</h3><p>Un territorio digital donde la navegación también cuenta una historia. Umbrales, portales, personajes y desafíos construyen una experiencia inmersiva.</p><dl className="comm-role"><dt>Mi trabajo</dt><dd>Arquitectura de experiencia · Interfaz · Progresión · Mundo narrativo</dd></dl><details className="comm-disclosure"><summary>Ver el sistema de portales <span aria-hidden="true">+</span></summary><Photo name="embole-digital-portales.png" alt="Portales y dispositivos narrativos del Universo MPA" className="comm-contain" /><p>Estas imágenes muestran su arquitectura. Al Universo MPA se llega jugando.</p></details><a className="comm-text-link" href={creativePortfolio} {...external}>Explorar el recorrido creativo ↗</a></div></article>
      </div>
      <div className="comm-portfolio-link"><p>Libros, personajes, objetos y mundos que continúan más allá de una pieza.</p><a className="comm-text-link" href={creativePortfolio} {...external}>Ver el portfolio creativo completo ↗</a></div>
    </div></section>

    <section className="comm-band" aria-labelledby="practica-title"><div className="comm-shell">
      <div className="comm-section-head"><div><p className="comm-kicker">De mi recorrido a la práctica actual</p><h2 id="practica-title">Una estrategia clara<br /><em>encuentra su forma.</em></h2></div><p>Trabajo en la intersección entre pensamiento estratégico, sensibilidad creativa y lectura de audiencias. Cada pieza tiene un propósito: orientar, explicar, convocar o hacer que algo se mueva.</p></div>
      <div className="comm-services">{services.map(([number, title, text]) => <article key={number}><span className="comm-kicker">{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      <div className="comm-flow"><p className="comm-kicker">FLOW · El método aplicado a la comunicación</p><h3>La misma estructura, otra forma para cada público.</h3><div className="comm-flow-grid">
        <article><span>F</span><h4>Friction</h4><p>Hacer visible dónde se traba la comunicación: qué se quiere decir y qué está llegando.</p></article>
        <article><span>L</span><h4>Leadership</h4><p>Leer el contexto y la audiencia para orientar el mensaje y encontrar su forma.</p></article>
        <article><span>O</span><h4>Ownership</h4><p>Acordar qué queremos lograr, quién lo sostiene y qué necesita para hacerlo posible.</p></article>
        <article><span>W</span><h4>Wisdom</h4><p>Elegir el canal y el formato, probar y ajustar con lo que aprendemos.</p></article>
      </div><details className="comm-disclosure"><summary>Más sobre mi forma de trabajar <span aria-hidden="true">+</span></summary><div className="comm-work-notes"><article><h4>Traducir</h4><p>Ordeno la idea central, el contexto y la acción que el mensaje necesita habilitar.</p></article><article><h4>Probar, medir y ajustar</h4><p>Trabajo de forma incremental. Pruebo una variable por vez —formato, duración, gancho o colaboración—, miro los resultados y ajusto.</p></article><article><h4>Hacer llegar</h4><p>Diseño una experiencia coherente entre estrategia, contenido, canal y momento.</p></article></div></details></div>
      <aside className="comm-potentia"><div><p className="comm-kicker">Comunicación estratégica · Flow Potentia</p><h3>Esta mirada, en acción.</h3><p>En Flow Potentia integro estrategia, arte, personas y tecnología para trabajar la comunicación de las organizaciones.</p></div><div className="comm-actions"><a className="comm-button comm-primary" href={potentia} {...external}>Conocer Flow Potentia ↗</a><a className="comm-text-link" href={`${potentia}#caso`} {...external}>Ver el caso La Madrid ↗</a></div></aside>
      <details className="comm-disclosure"><summary>Comunicación en contextos reales <span aria-hidden="true">+</span></summary><div className="comm-work-notes"><article><h4>Organizaciones</h4><p>Mensajes, documentos y conversaciones para acompañar transformaciones y decisiones.</p></article><article><h4>Escena y voz</h4><p>Interpretación, locución, doblaje y presencia para construir una experiencia que llegue.</p></article><article><h4>Contenidos</h4><p>Guiones, entrevistas, piezas audiovisuales y formatos pensados para cada audiencia.</p></article></div></details>
    </div></section>

    <section className="comm-band comm-contact" id="contacto" aria-labelledby="contacto-title"><div className="comm-shell"><p className="comm-kicker">Conversemos</p><h2 id="contacto-title">Si hay algo que necesitás<br /><em>hacer llegar.</em></h2><p>Podemos conversar sobre la audiencia, el objetivo y la experiencia que querés construir.</p><div className="comm-actions"><a className="comm-button comm-primary" href="mailto:rociocelestedopazo@gmail.com">Escribime ↗</a><a className="comm-text-link" href="https://www.linkedin.com/in/rociodopazo" {...external}>LinkedIn ↗</a><a className="comm-text-link" href="https://mpaflow.com/" {...external}>Consultoría · MPA Flow ↗</a></div><a className="comm-email" href="mailto:rociocelestedopazo@gmail.com">rociocelestedopazo@gmail.com</a></div></section>
    <footer className="comm-footer comm-shell"><p>Rocío Dopazo · Comunicación, transformación y experiencias</p><Link href="/">Perfil general ↗</Link></footer>
  </main>;
}
