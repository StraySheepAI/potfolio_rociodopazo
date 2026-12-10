"use client";

export default function MobileNavigation({ lang = "es" }: { lang?: "es" | "en" }) {
  const links = [
    { href: "/", es: "Inicio", en: "Home" },
    { href: "/#journey", es: "Mi recorrido", en: "My journey" },
    { href: "/#proyectos", es: "Proyectos", en: "Projects" },
    { href: "/creativo", es: "Espacio creativo", en: "Creative space" },
    { href: "/capacitacion", es: "Capacitación", en: "Training" },
    { href: "/comunicacion", es: "Estrategia y comunicación", en: "Strategy & communication" },
    { href: "/cv", es: "CV", en: "CV" },
    { href: "/#profile", es: "Sobre mí", en: "About" },
    { href: "/#contact", es: "Contacto", en: "Contact" },
    { href: "https://consulting.rociodopazo.com/", es: "RD Consulting", en: "RD Consulting" },
  ];

  return <details className="mobile-navigation">
    <summary>{lang === "es" ? "Menú" : "Menu"}</summary>
    <nav aria-label={lang === "es" ? "Navegación del portfolio" : "Portfolio navigation"}>
      {links.map(link => <a key={link.href} href={link.href}
        target={link.href.startsWith("https:") ? "_blank" : undefined}
        rel={link.href.startsWith("https:") ? "noreferrer" : undefined}
        onClick={event => event.currentTarget.closest("details")?.removeAttribute("open")}>
        {link[lang]}
      </a>)}
    </nav>
  </details>;
}
