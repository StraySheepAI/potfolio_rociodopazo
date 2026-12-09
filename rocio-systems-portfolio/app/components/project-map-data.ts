// Proyectos del portfolio: mapa por vértices (Personas, Comunicación, Tecnología).
export const MAP_DATA = {
 "T": {
  "es": {
   "kick": "Proyectos",
   "h1": "Proyectos.<br><em>Una misma forma de mirar.</em>",
   "lead": "Cada proyecto se ubica según lo que combina: personas, comunicación y tecnología. En el centro, el que los integra a los tres.",
   "hint": "Tocá un proyecto",
   "vC": "Comunicación",
   "vP": "Personas",
   "vT": "Tecnología",
   "more": "Ver más proyectos →",
   "ctx": "El contexto",
   "dec": "Lo que hice",
   "res": "Lo que quedó"
  },
  "en": {
   "kick": "Projects",
   "h1": "Projects.<br><em>One way of seeing.</em>",
   "lead": "Each project sits where it belongs: people, communication and technology. At the center, the one that brings all three together.",
   "hint": "Tap a project",
   "vC": "Communication",
   "vP": "People",
   "vT": "Technology",
   "more": "See more projects →",
   "ctx": "The context",
   "dec": "What I did",
   "res": "What remained"
  }
 },
 "V": {
  "c": [
   "#c9ae78",
   "Comunicación",
   "Communication"
  ],
  "p": [
   "#E3A7BC",
   "Personas",
   "People"
  ],
  "t": [
   "#B98AE0",
   "Tecnología",
   "Technology"
  ]
 },
 "ICON": {
  "skill": "<path d=\"M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z\"/><path d=\"M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4\"/>",
  "knowing": "<path d=\"M4 6h16M4 12h16M4 18h10\"/>",
  "omint": "<circle cx=\"6\" cy=\"12\" r=\"2\"/><circle cx=\"18\" cy=\"6\" r=\"2\"/><circle cx=\"18\" cy=\"18\" r=\"2\"/><path d=\"M8 11l8-4M8 13l8 4\"/>",
  "ff": "<path d=\"M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z\"/><path d=\"M5 17a3 3 0 0 1 3-3h10\"/>",
  "taller": "<rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M6 11a6 6 0 0 0 12 0M12 17v4\"/>",
  "onb": "<circle cx=\"9\" cy=\"8\" r=\"3\"/><path d=\"M3 20a6 6 0 0 1 12 0\"/><path d=\"M16 11l2 2 4-4\"/>",
  "wa": "<rect x=\"5\" y=\"8\" width=\"14\" height=\"11\" rx=\"3\"/><path d=\"M12 4v4M9 13h.01M15 13h.01M9.5 16h5M3 12v3M21 12v3\"/><circle cx=\"12\" cy=\"3.5\" r=\"1\"/>",
  "atlas": "<path d=\"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z\"/><path d=\"M9 4v14M15 6v14\"/>",
  "dash": "<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>",
  "juegos": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"11\" rx=\"4\"/><path d=\"M8 11v3M6.5 12.5h3\"/><circle cx=\"16\" cy=\"11.5\" r=\".8\"/><circle cx=\"17.5\" cy=\"14\" r=\".8\"/>",
  "leo": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2\"/>"
 },
 "P": [
  {
   "id": "skill",
   "noMap": true,
   "x": 0,
   "y": 0,
   "v": ["t", "p"],
   "title": {"es": "SkillPath Flow", "en": "SkillPath Flow"},
   "org": {"es": "Producto propio · plataforma gamificada con IA", "en": "Own product · AI-powered gamified platform"},
   "label": {"es": "SkillPath Flow", "en": "SkillPath Flow"},
   "ctx": {"es": "Las habilidades blandas se declaran en un CV, pero casi nunca se pueden observar ni validar.", "en": "Soft skills are claimed on a CV, but they can rarely be observed or validated."},
   "dec": {"es": "Co-creé y lideré el diseño conceptual y funcional de una plataforma gamificada con IA que entrena, observa y valida habilidades blandas en escenarios simulados, con un consejero de IA integrado vía la API de Claude.", "en": "I co-created and led the conceptual and functional design of an AI-powered gamified platform that trains, observes and validates soft skills in simulated scenarios, with an AI advisor integrated through the Claude API."},
   "res": {"es": "2.º puesto en AI Weekend San Rafael 2026. El prototipo sigue en desarrollo.", "en": "2nd place at AI Weekend San Rafael 2026. The prototype is still in development."},
   "status": {"es": "🏆 2.º puesto · AI Weekend San Rafael 2026", "en": "🏆 2nd place · AI Weekend San Rafael 2026"},
   "link": "https://skillpathflow.com",
   "media": ["/proyectos/skillpath.webp", "/skillpath-flow-journey-v11.png"],
   "tabs": {"es": ["Prototipo", "Premio"], "en": ["Prototype", "Award"]}
  },
  {
   "id": "knowing",
   "x": 45,
   "y": 51,
   "center": 1,
   "v": [
    "p",
    "c",
    "t"
   ],
   "title": {
    "es": "Un sistema operable para una agencia",
    "en": "An operating system for an agency"
   },
   "org": {
    "es": "Agencia de marketing y comunicación · arquitectura operativa en Attio",
    "en": "Marketing and communication agency · operating architecture in Attio"
   },
   "label": {
    "es": "Sistema de una agencia",
    "en": "An agency's system"
   },
   "ctx": {
    "es": "Una reorganización tenía que convertirse en trabajo de todos los días: etapas, decisiones y seguimiento que los project managers pudieran usar.",
    "en": "A reorganization needed to become everyday work: stages, decisions and tracking that project managers could use."
   },
   "dec": {
    "es": "Hice el discovery de punta a punta, diseñé el sistema operativo de la agencia en Attio, capacité al equipo en la herramienta y entregué cuatro herramientas digitales, con toda la documentación ordenada.",
    "en": "I ran discovery end to end, designed the agency's operating system in Attio, trained the team on the tool and delivered four digital tools, with all documentation in order."
   },
   "res": {
    "es": "Pipelines, etapas y unidades de trabajo visibles: una base operativa para los PM.",
    "en": "Visible pipelines, stages and work units: an operating foundation for PMs."
   },
   "media": [
    "/proyectos/discovery.webp",
    "/proyectos/attio.webp"
   ],
   "tabs": {
    "es": [
     "Discovery",
     "Sistema en Attio"
    ],
    "en": [
     "Discovery",
     "Attio system"
    ]
   },
   "fit": 1
  },
  {
   "id": "onb",
   "x": 17,
   "y": 75,
   "v": [
    "p",
    "t"
   ],
   "title": {
    "es": "Que cada productor sepa cómo operar",
    "en": "Every agent knows how to operate"
   },
   "org": {
    "es": "Inmobiliaria · sistema de onboarding operativo",
    "en": "Real estate agency · operational onboarding system"
   },
   "label": {
    "es": "Onboarding",
    "en": "Onboarding"
   },
   "ctx": {
    "es": "El flujo de captación, precomercialización y venta dependía del dueño para casi cualquier consulta.",
    "en": "The acquisition, pre-market and sales flow depended on the owner for almost every question."
   },
   "dec": {
    "es": "Centralicé el flujo completo con procesos documentados, preguntas frecuentes y tareas por rol.",
    "en": "I centralized the whole flow with documented processes, FAQs and role-based tasks."
   },
   "res": {
    "es": "Cada productor entiende cómo operar y avanza con autonomía.",
    "en": "Each agent understands how to operate and moves forward autonomously."
   },
   "media": [
    "/proyectos/onboarding.webp"
   ]
  },
  {
   "id": "taller",
   "x": 29,
   "y": 52,
   "v": [
    "c",
    "p"
   ],
   "title": {
    "es": "Comunicación, expresión y presencia",
    "en": "Communication, expression and presence"
   },
   "org": {
    "es": "Rocío Dopazo Consulting · taller de comunicación",
    "en": "Rocío Dopazo Consulting · communication workshop"
   },
   "label": {
    "es": "Taller",
    "en": "Workshop"
   },
   "ctx": {
    "es": "Equipos que necesitan comunicar con propósito en su trabajo cotidiano.",
    "en": "Teams that need to communicate with purpose in their everyday work."
   },
   "dec": {
    "es": "Estoy articulando mi experiencia en comunicación y facilitación para diseñar un taller con práctica y transferencia al trabajo.",
    "en": "I'm bringing together my experience in communication and facilitation to design a workshop built on practice and transfer to work."
   },
   "res": {
    "es": "En diseño: contenidos y dinámica en desarrollo, sin fechas anunciadas.",
    "en": "In design: content and format in development, no dates announced."
   },
   "status": {
    "es": "En diseño",
    "en": "In design"
   },
   "media": null
  },
  {
   "id": "wa",
   "x": 72,
   "y": 70,
   "v": [
    "t",
    "p"
   ],
   "title": {
    "es": "Una oficina que se automatiza por módulos",
    "en": "An office automated module by module"
   },
   "org": {
    "es": "OFFICINA Lab · automatización de oficina con n8n · módulo 1: WhatsApp",
    "en": "OFFICINA Lab · office automation with n8n · module 1: WhatsApp"
   },
   "label": {
    "es": "OFFICINA Lab",
    "en": "OFFICINA Lab"
   },
   "ctx": {
    "es": "Una oficina tiene tareas que se repiten todos los días. La primera puerta es WhatsApp: casi todas las consultas piden lo mismo, cómo funciona, precios, horarios, cómo inscribirse.",
    "en": "An office has tasks that repeat every day. The first door is WhatsApp: most inquiries ask the same things, how it works, prices, schedules, how to sign up."
   },
   "dec": {
    "es": "Diseño la oficina como un sistema de módulos. En el primero conecté la API oficial de WhatsApp Business con n8n y una asistente con IA que detecta qué busca cada persona. Lo construyo nodo por nodo.",
    "en": "I design the office as a system of modules. In the first one I connected the official WhatsApp Business API with n8n and an AI assistant that detects what each person is looking for. I build it node by node."
   },
   "res": {
    "es": "El primer nodo del módulo de WhatsApp ya funciona; ahora estoy probando alternativas para los siguientes.",
    "en": "The first node of the WhatsApp module already works; I'm now testing alternatives for the next ones."
   },
   "status": {
    "es": "En construcción · módulo 1 de la oficina",
    "en": "In progress · office module 1"
   },
   "media": [
    "/proyectos/flujo.webp"
   ],
   "fit": 1
  },
  {
   "id": "ff",
   "x": 51,
   "y": 25,
   "v": [
    "c",
    "t"
   ],
   "title": {
    "es": "Un lanzamiento que deja un sistema",
    "en": "A launch that leaves a system behind"
   },
   "org": {
    "es": "Estrategia de lanzamiento de un libro · prueba de ingreso a una agencia",
    "en": "Book launch strategy · entry trial for an agency"
   },
   "label": {
    "es": "Lanzamiento",
    "en": "Book launch"
   },
   "ctx": {
    "es": "El desafío para entrar a la agencia: lanzar un libro para emprendedores de oficios y empresas familiares hasta Best Seller en Amazon.",
    "en": "The challenge to join the agency: launch a book for trades and family businesses to Amazon Best Seller."
   },
   "dec": {
    "es": "Investigué el mercado y el público real, diseñé la estrategia en cinco fases y desarrollé la presentación. Propuse además un sistema: una experiencia de claridad para los lectores y un sistema operativo para el lanzamiento.",
    "en": "I researched the market and the real audience, designed a five-phase strategy and developed the presentation. I also proposed a system: a clarity experience for readers and an operating system for the launch."
   },
   "res": {
    "es": "Una estrategia que crea valor más allá de la semana de lanzamiento, y el prototipo de la experiencia para lectores.",
    "en": "A strategy that creates value beyond launch week, and the reader experience prototype."
   },
   "media": [
    "/proyectos/lanzamiento.webp",
    "/proyectos/growth.webp"
   ],
   "tabs": {
    "es": [
     "Estrategia",
     "Experiencia para lectores"
    ],
    "en": [
     "Strategy",
     "Reader experience"
    ]
   },
   "fit": 1
  },
  {
   "id": "omint",
   "x": 65,
   "y": 42,
   "v": [
    "t",
    "p"
   ],
   "title": {
    "es": "Un sistema que gobierna el delivery de punta a punta",
    "en": "A system that governs delivery end to end"
   },
   "org": {
    "es": "Grupo OMINT · sistema de gobierno del delivery",
    "en": "Grupo OMINT · delivery governance system"
   },
   "label": {
    "es": "Delivery · OMINT",
    "en": "Delivery · OMINT"
   },
   "ctx": {
    "es": "No había un sistema armado para seguir proyectos: la demanda, las iniciativas y los proveedores crecían, y el trabajo se mezclaba sin una forma común de verlo.",
    "en": "There was no system in place to track projects: demand, initiatives and vendors kept growing, and work got mixed up with no shared way of seeing it."
   },
   "dec": {
    "es": "Diseñé el sistema de gobierno del delivery de punta a punta: el ciclo de vida completo, circuitos distintos para iniciativas y soporte, radares y portfolio para decidir, y roles rediseñados por proveedor para poder escalar.",
    "en": "I designed the delivery governance system end to end: the full lifecycle, separate tracks for initiatives and support, radars and portfolio for decisions, and roles redesigned per vendor so it could scale."
   },
   "res": {
    "es": "Más de 25 iniciativas simultáneas, 5 proveedores y más de 40 personas coordinadas. Dentro de ese sistema salieron a producción tres soluciones de IA.",
    "en": "25+ simultaneous initiatives, 5 vendors and 40+ people coordinated. Within that system, three AI solutions went into production."
   },
   "media": [
    "/proyectos/omint.webp"
   ],
   "fit": 1
  },
  {
   "id": "atlas",
   "x": 60,
   "y": 81,
   "v": [
    "t",
    "p"
   ],
   "title": {
    "es": "Hacer visible lo que sostiene el sistema",
    "en": "Making visible what holds the system up"
   },
   "org": {
    "es": "Atlas Sistémico Organizacional · producto digital",
    "en": "Organizational System Atlas · digital product"
   },
   "label": {
    "es": "Atlas",
    "en": "Atlas"
   },
   "ctx": {
    "es": "La información de la organización estaba dispersa: personas, reuniones, iniciativas y dependencias en lugares distintos.",
    "en": "The organization's information was scattered: people, meetings, initiatives and dependencies in different places."
   },
   "dec": {
    "es": "Diseñé un producto para mapear personas, recursos, reuniones, preguntas, iniciativas y dependencias.",
    "en": "I designed a product to map people, resources, meetings, questions, initiatives and dependencies."
   },
   "res": {
    "es": "Una arquitectura operativa navegable y exportable.",
    "en": "A navigable, exportable operating architecture."
   },
   "status": {
    "es": "Caso anonimizado",
    "en": "Anonymized case"
   },
   "media": [
    "/proyectos/atlas.webp"
   ]
  },
  {
   "id": "dash",
   "x": 31,
   "y": 79,
   "v": [
    "t",
    "p"
   ],
   "title": {
    "es": "Del diagnóstico a una transformación trazable",
    "en": "From diagnosis to traceable transformation"
   },
   "org": {
    "es": "Inmobiliaria · transformación operativa",
    "en": "Real estate agency · operational transformation"
   },
   "label": {
    "es": "Dashboard",
    "en": "Dashboard"
   },
   "ctx": {
    "es": "Un diagnóstico operativo necesitaba convertirse en algo que se pudiera seguir en el tiempo.",
    "en": "An operational diagnosis needed to become something that could be followed over time."
   },
   "dec": {
    "es": "Armé un tablero con estado del proyecto, tres horizontes de evolución, brechas críticas, proceso de venta, indicadores y cronograma.",
    "en": "I built a dashboard with project status, three evolution horizons, critical gaps, sales process, indicators and roadmap."
   },
   "res": {
    "es": "Estrategia, brechas, métricas y evolución en una sola arquitectura.",
    "en": "Strategy, gaps, metrics and evolution in one architecture."
   },
   "status": {
    "es": "Caso anonimizado",
    "en": "Anonymized case"
   },
   "media": [
    "/proyectos/dashboard.webp"
   ]
  },
  {
   "id": "juegos",
   "x": 44,
   "y": 68,
   "v": [
    "p",
    "t"
   ],
   "title": {
    "es": "Juegos para capacitar",
    "en": "Games for training"
   },
   "org": {
    "es": "Tecnología para aprender · plataformas de entrenamiento",
    "en": "Technology for learning · training platforms"
   },
   "label": {
    "es": "Aprender jugando",
    "en": "Learning by playing"
   },
   "ctx": {
    "es": "Aprender un marco, una certificación o una capacidad nueva suele quedarse en la teoría.",
    "en": "Learning a framework, a certification or a new capability often stays theoretical."
   },
   "dec": {
    "es": "Diseño juegos de entrenamiento con IA: niveles progresivos, situaciones reales, feedback en contexto, retrospectivas y refuerzo adaptado a lo que cada persona necesita.",
    "en": "I design AI-powered training games: progressive levels, real situations, contextual feedback, retrospectives and reinforcement adapted to what each person needs."
   },
   "res": {
    "es": "ScrumFlix y PSM I Trainer para la certificación Scrum, y SkillPath Flow, el prototipo que ganó el 2.º puesto en AI Weekend San Rafael 2026.",
    "en": "ScrumFlix and PSM I Trainer for Scrum certification, and SkillPath Flow, the prototype that won 2nd place at AI Weekend San Rafael 2026."
   },
   "media": [
    "/proyectos/scrumflix.webp",
    "/proyectos/psm.webp",
    "/proyectos/skillpath.webp"
   ],
   "tabs": {
    "es": [
     "ScrumFlix",
     "PSM I Trainer",
     "SkillPath Flow"
    ],
    "en": [
     "ScrumFlix",
     "PSM I Trainer",
     "SkillPath Flow"
    ]
   }
  },
  {
   "id": "leo",
   "x": 36,
   "y": 31,
   "v": [
    "c",
    "t"
   ],
   "title": {
    "es": "Descubrir qué necesita una marca",
    "en": "Discovering what a brand needs"
   },
   "org": {
    "es": "Código Leo · recorrido de diagnóstico",
    "en": "Código Leo · diagnostic journey"
   },
   "label": {
    "es": "Código Leo",
    "en": "Código Leo"
   },
   "ctx": {
    "es": "Muchas marcas emprendedoras no saben qué las distingue ni qué decisión tomar primero.",
    "en": "Many entrepreneurial brands don't know what sets them apart or which decision to make first."
   },
   "dec": {
    "es": "Diseñé un recorrido guiado con una lógica propia de triangulación, indagación y reconfiguración, que detecta el rasgo distintivo de la marca.",
    "en": "I designed a guided journey with its own logic of triangulation, inquiry and reconfiguration that detects the brand's distinctive trait."
   },
   "res": {
    "es": "Ese rasgo se traduce en decisiones de identidad, posicionamiento y narrativa.",
    "en": "That trait becomes decisions on identity, positioning and narrative."
   },
   "status": {
    "es": "Desarrollo propio",
    "en": "Original development"
   },
   "media": [
    "/proyectos/leo1.webp",
    "/proyectos/leo2.webp"
   ],
   "tabs": {
    "es": [
     "Entrada",
     "Recorrido"
    ],
    "en": [
     "Entry",
     "Journey"
    ]
   }
  }
 ]
} as const;
