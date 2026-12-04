"use client";
import { usePortfolioExperience } from "../components/PortfolioExperience";

import { useEffect, useState } from "react";
import EducationOverview from "../components/EducationOverview";
import TrainingCourses from "../components/TrainingCourses";

type Lang = "es" | "en";
type Copy = { es: string; en: string };
const say = (value: Copy, lang: Lang) => value[lang];

const stages = [
  { es:"Fricción", en:"Friction" },
  { es:"Lectura", en:"Reading" },
  { es:"Intervención", en:"Intervention" },
  { es:"Capacidad", en:"Capability" },
];

const cases = [
  {
    "id": "licences",
    "number": "01",
    "organization": "LICENCIAS DE CONDUCIR · MUNICIPALIDAD DE QUILMES",
    "year": "",
    "image": "",
    "imageAlt": {
      "es": "Esquema ilustrativo de seguimiento y comunicación de expedientes",
      "en": "Illustrative case tracking and communication workflow"
    },
    "title": {
      "es": "De expedientes sin seguimiento a un servicio de información comprensible",
      "en": "From untracked case files to an accessible information service"
    },
    "teaser": {
      "es": "Una decisión judicial no es información útil para el ciudadano si no puede comprender qué significa y qué debe hacer.",
      "en": "A judicial decision is not useful information to citizens if they cannot understand what it means or what they need to do."
    },
    "context": {
      "es": "En el área de Licencias de Conducir también existían expedientes de licencias retenidas y fallos judiciales que establecían las condiciones para recuperarlas.",
      "en": "The driving licence office also handled retained licences and judicial rulings specifying the conditions for their recovery."
    },
    "challenge": {
      "es": "Organizar el seguimiento de expedientes y comunicar a cada persona, de manera comprensible, por qué se había retenido su licencia y cuáles eran las condiciones establecidas para recuperarla.",
      "en": "Organize case tracking and communicate to each person, in understandable terms, why their licence had been retained and what conditions had been established for its recovery."
    },
    "stages": [
      {
        "es": "No había una persona encargada específicamente de ese seguimiento. Los expedientes existían, pero muchas personas no comprendían el lenguaje jurídico de las decisiones que las afectaban.",
        "en": "No one was specifically responsible for this follow-up. Case files existed, but many people did not understand the legal language of the decisions affecting them."
      },
      {
        "es": "Identifiqué la necesidad de conectar la información de los expedientes y los fallos con las necesidades de información de cada ciudadano. Investigué los casos y las condiciones establecidas por los jueces para encontrar una manera clara de comunicarlas. Cuando no podía explicar una decisión con claridad, investigaba hasta comprenderla y recurría a quienes tenían conocimiento especializado. Mi aprendizaje respondía a un objetivo concreto.",
        "en": "I identified the need to connect case information and judicial rulings with each citizen's information needs. I investigated the cases and the conditions established by judges to find a clear way to communicate them. When I could not explain a decision clearly, I researched it until I understood it and sought specialist expertise. My learning was driven by a specific objective."
      },
      {
        "es": "Organicé una oficina de seguimiento, registré los casos y expedientes en una base de Microsoft Access y me comuniqué individualmente con las personas para explicarles los fallos y las condiciones de recuperación, sin modificar las decisiones judiciales. Propuse organizar ese seguimiento y acordé recibir apoyo especializado para comprender las cuestiones que me faltaban. Así articulé conocimientos, responsabilidades y tecnología.",
        "en": "I organized a case follow-up office, registered cases and files in a Microsoft Access database, and contacted people individually to explain the rulings and recovery conditions, without changing the judicial decisions. I proposed organizing the follow-up and arranged specialist support to understand the areas I still needed to learn. This brought together knowledge, responsibilities and technology."
      },
      {
        "es": "Un sistema que articulaba tecnología, gestión de expedientes y comunicación personalizada. La información jurídica se convirtió en información comprensible para orientar al ciudadano. No se han cuantificado resultados de recuperación ni tiempos.",
        "en": "A system integrating technology, case management and personalized communication. Legal information became understandable information to guide citizens. Recovery outcomes and processing times have not been quantified."
      }
    ],
    "question": {
      "es": "¿La información de tu organización realmente permite actuar a quien la recibe?",
      "en": "Does your organization's information actually enable the recipient to act?"
    }
  },
  {
    "id": "utn",
    "number": "02",
    "organization": "UTN · ADMISIÓN",
    "year": "",
    "image": "",
    "imageAlt": {
      "es": "Esquema ilustrativo de admisión",
      "en": "Illustrative admissions workflow"
    },
    "title": {
      "es": "Diseñar la admisión desde el análisis institucional",
      "en": "Designing admissions through institutional analysis"
    },
    "teaser": {
      "es": "Comprender el problema de deserción antes de elegir una solución.",
      "en": "Understand student attrition before choosing a solution."
    },
    "context": {
      "es": "Institución universitaria con una problemática de deserción estudiantil y sin un área de admisión estructurada.",
      "en": "A university facing student attrition without a structured admissions unit."
    },
    "challenge": {
      "es": "Comprender por qué las personas no continuaban sus estudios y diseñar una admisión que facilitara decisiones informadas.",
      "en": "Understand why students did not continue their studies and design admissions that supported informed decisions."
    },
    "stages": [
      {
        "es": "La deserción no respondía solamente a factores económicos. En la inscripción faltaba información sobre el perfil, la decisión y el compromiso de cada aspirante; los aspirantes tampoco conocían suficientemente la carrera y las materias.",
        "en": "Attrition was not solely related to financial factors. At enrollment, information about applicants' profiles, commitment and decisions was limited; applicants also lacked sufficient information about the program and subjects."
      },
      {
        "es": "Realizamos un análisis de deserción e institucional y organizacional, utilizando herramientas de la carrera como el árbol de problemas para explorar causas y alternativas.",
        "en": "We conducted attrition and institutional analysis, using academic tools such as a problem tree to explore causes and alternative solutions."
      },
      {
        "es": "Creé un área de admisión y diseñé herramientas para conocer mejor el perfil de los aspirantes y mejorar la comunicación de información sobre la carrera y sus materias.",
        "en": "I created an admissions unit and designed tools to better understand applicants' profiles and improve communication about the program and its subjects."
      },
      {
        "es": "Una nueva capacidad institucional de admisión orientada a conocer mejor a los aspirantes y facilitar una elección informada. No se dispone aún de una medición de reducción de deserción.",
        "en": "A new institutional admissions capability intended to better understand applicants and support informed choices. A measured reduction in attrition has not yet been established."
      }
    ],
    "question": {
      "es": "¿Qué información necesitan ambas partes para tomar mejores decisiones?",
      "en": "What information do both sides need to make better decisions?"
    }
  },
  {
    "id": "quilmes",
    "number": "03",
    "organization": "QUILMES EMPLEA · MUNICIPALIDAD DE QUILMES",
    "year": "",
    "image": "",
    "imageAlt": {
      "es": "Esquema ilustrativo de estructura organizacional",
      "en": "Illustrative organizational structure"
    },
    "title": {
      "es": "Construir una unidad organizacional desde cero",
      "en": "Building an organizational unit from scratch"
    },
    "teaser": {
      "es": "El desafío no era solamente diseñar un programa de empleo, sino construir una unidad que pudiera sostenerlo.",
      "en": "The challenge was not just to design an employment program, but to build an organizational unit that could sustain it."
    },
    "context": {
      "es": "Municipalidad de Quilmes · Desarrollo Económico. Investigué cómo favorecer la inserción laboral local de personas capacitadas en oficios. Durante el desarrollo del proyecto ocurrió una reestructuración por cambio de gestión.",
      "en": "Municipality of Quilmes · Economic Development. I investigated how to improve local employment opportunities for people trained in trades. A change in administration led to restructuring while the project was taking shape."
    },
    "challenge": {
      "es": "Diseñar un servicio de empleo accesible a la comunidad y vincular formación con empresas locales; luego, dar una nueva función a la unidad que iba a cerrarse, sin presupuesto adicional.",
      "en": "Design an employment service accessible to the local community and connect vocational training with local employers; then give the unit facing closure a new purpose, without additional spending."
    },
    "stages": [
      {
        "es": "La bolsa existente estaba restringida a participantes de ciertos programas ministeriales. Faltaba articulación entre capacitación e inserción laboral; muchos vecinos buscaban trabajo en la Ciudad de Buenos Aires. La reestructuración posterior dejó recursos y puestos de trabajo en riesgo.",
        "en": "The existing employment service was restricted to participants in certain ministerial programs. Vocational training lacked a connection to employment opportunities; many residents sought work in Buenos Aires City. Subsequent restructuring put resources and jobs at risk."
      },
      {
        "es": "Apliqué mi formación universitaria en diseño, formulación y evaluación de proyectos: investigué el contexto, inicié contactos con empresas y tomé un curso de inserción laboral. Identifiqué una configuración posible entre ese proyecto, la capacitación en oficios y los recursos humanos, materiales y el espacio de la dirección anterior.",
        "en": "I applied my academic training in project design, formulation and evaluation: I researched the context, initiated relationships with companies and took a course in employment placement. I identified a possible new configuration connecting the project, vocational training and the former department's people, equipment and space."
      },
      {
        "es": "Diseñé y puse en funcionamiento Quilmes Emplea, sus flujos y su unidad organizacional sin gasto adicional, utilizando personal, mobiliario, impresoras y otros recursos existentes. Capacité al equipo administrativo, diseñé los primeros volantes y defendí el nombre Quilmes Emplea por su sentido de acción y posicionamiento.",
        "en": "I designed and launched Quilmes Emplea, its workflows and its organizational unit without additional spending, using existing staff, furniture, printers and other resources. I trained administrative staff, designed the first promotional materials and chose the name Quilmes Emplea to communicate action and purpose."
      },
      {
        "es": "El programa facilitó la inserción laboral de numerosas personas, según mi experiencia. Posteriormente, bajo otra coordinación, obtuvo financiamiento ministerial y se integró a un programa de mayor alcance. La prensa de 2016–2017 documenta su actividad; no acredita por sí sola mi autoría ni la inversión inicial.",
        "en": "The program helped numerous people find employment, according to my experience. Under subsequent leadership, it secured ministerial funding and became part of a larger program. Press coverage from 2016–2017 documents its activity, not my individual authorship or the initial budget."
      }
    ],
    "question": {
      "es": "¿Qué capacidades existentes podrías reconfigurar para crear una nueva unidad?",
      "en": "Which existing capabilities could you reconfigure to build a new organizational unit?"
    },
    "evidence": [
      {
        "title": "El Termómetro · 16/09/2016",
        "url": "https://eltermometroweb.com/2016/09/quilmes-trabaja-la-insercion-laboral/"
      },
      {
        "title": "El Día · 29/05/2017",
        "url": "https://www.eldia.com/nota/2017-5-29-9-40-5-novedades-del-programa-quilmes-emplea--quilmes"
      }
    ]
  },
  {
    "id": "icap",
    "number": "04",
    "organization": "ICAP · CÁMARA DE DIPUTADOS",
    "year": "",
    "image": "",
    "imageAlt": {
      "es": "Coordinación académica de la asignatura Comisiones",
      "en": "Academic coordination of the Commissions course"
    },
    "title": {
      "es": "Del diseño de una asignatura a la coordinación de un sistema de aprendizaje",
      "en": "From course design to coordinating a learning system"
    },
    "teaser": {
      "es": "Diseño académico, producción de clases, conformación de un equipo docente y facilitación.",
      "en": "Academic design, class production, building a teaching team and facilitation."
    },
    "context": {
      "es": "ICAP · Cámara de Diputados. Coordinación de una asignatura en el marco de una diplomatura.",
      "en": "ICAP · Chamber of Deputies. Coordination of a course within a diploma program."
    },
    "challenge": {
      "es": "Diseñar la asignatura, administrar el presupuesto asignado, definir perfiles y recursos docentes y coordinar su dictado.",
      "en": "Design the course, manage its allocated budget, define teaching profiles and resources, and coordinate delivery."
    },
    "stages": [
      {
        "es": "La coordinación requería integrar contenidos, docentes y condiciones para el dictado de clases.",
        "en": "Coordination required connecting course content, teachers and the conditions for class delivery."
      },
      {
        "es": "Definí la cantidad de docentes, sus funciones y perfiles, revisé currículums y organicé la producción académica.",
        "en": "I defined teaching staff requirements, roles and profiles, reviewed CVs and organized academic production."
      },
      {
        "es": "Conformé el equipo docente, administré el presupuesto asignado y los pagos a docentes, coordiné el dictado y también impartí clases.",
        "en": "I assembled the teaching team, managed the allocated budget and teacher payments, coordinated delivery and also taught classes."
      },
      {
        "es": "Una experiencia que integró coordinación académica, comunicación, producción de contenidos y facilitación.",
        "en": "An experience integrating academic coordination, communication, content production and facilitation."
      }
    ],
    "question": {
      "es": "¿Cómo diseñar las condiciones para que el conocimiento se convierta en aprendizaje?",
      "en": "How can we design the conditions for knowledge to become learning?"
    }
  },
  {
    "id": "participation",
    "number": "05",
    "organization": "PARTICIPACIÓN CIUDADANA · MUNICIPALIDAD DE QUILMES",
    "year": "",
    "image": "",
    "imageAlt": {
      "es": "Esquema de formulación de proyectos",
      "en": "Project formulation diagram"
    },
    "title": {
      "es": "De una idea ciudadana a un proyecto estructurado",
      "en": "From a citizen's idea to a structured project"
    },
    "teaser": {
      "es": "Aplicación de herramientas universitarias de diseño y formulación de proyectos al Presupuesto Participativo.",
      "en": "Applying university project design and formulation tools to participatory budgeting."
    },
    "context": {
      "es": "En Participación Ciudadana recibía propuestas expresadas en palabras, conceptos o esquemas informales.",
      "en": "In Citizen Participation, I received proposals expressed as words, concepts or informal sketches."
    },
    "challenge": {
      "es": "Convertir necesidades e ideas ciudadanas en propuestas de intervención estructuradas.",
      "en": "Translate citizens' needs and ideas into structured intervention proposals."
    },
    "stages": [
      {
        "es": "Las ideas todavía no estaban formuladas como proyectos.",
        "en": "Ideas had not yet been formulated as projects."
      },
      {
        "es": "Interpreté las propuestas y las necesidades expresadas por los participantes.",
        "en": "I interpreted the proposals and the needs expressed by participants."
      },
      {
        "es": "Diseñé y formulé los proyectos aplicando la metodología aprendida en la universidad.",
        "en": "I designed and formulated the projects using the methodology learned at university."
      },
      {
        "es": "Propuestas estructuradas para su consideración dentro del Presupuesto Participativo. No se dispone aquí de resultados de implementación cuantificados.",
        "en": "Structured proposals for consideration within participatory budgeting. Quantified implementation outcomes are not available here."
      }
    ],
    "question": {
      "es": "¿Cómo convertir una necesidad expresada en una alternativa de intervención?",
      "en": "How can an expressed need become an actionable intervention?"
    }
  },
  {
    "id": "municipal",
    "number": "06",
    "organization": "GDEQUI · MUNICIPALIDAD DE QUILMES",
    "year": "",
    "image": "",
    "imageAlt": {
      "es": "Esquema ilustrativo de reingeniería y gestión del cambio",
      "en": "Illustration of process reengineering and change management"
    },
    "title": {
      "es": "Del expediente en papel a una transformación digital centrada en las personas",
      "en": "From paper records to people-centered digital transformation"
    },
    "teaser": {
      "es": "Digitalizar expedientes no era simplemente reemplazar papel por tecnología: era transformar una forma de trabajar. Esta experiencia me llevó a formarme como analista funcional.",
      "en": "Digitizing administrative records was not simply about replacing paper with technology. It meant transforming a way of working. This experience led me to train as a functional analyst."
    },
    "context": {
      "es": "En Legal y Técnica integré el equipo que lideró el paso de expedientes en papel a electrónicos en Quilmes. Participé en el relevamiento y la reingeniería de más de 700 trámites administrativos. Era mi primera experiencia dentro de un equipo de Sistemas.",
      "en": "In Legal and Technical Affairs, I joined the team leading Quilmes' transition from paper to electronic records. I contributed to the assessment and reengineering of more than 700 administrative procedures. It was my first experience within a technology systems team."
    },
    "challenge": {
      "es": "Acompañar la adopción tecnológica, reducir el miedo y la incertidumbre, mejorar el relevamiento y negociar con las áreas cuya participación era decisiva.",
      "en": "Support technology adoption, address fear and uncertainty, improve process discovery and negotiate with departments whose participation was critical."
    },
    "stages": [
      {
        "es": "El paso del expediente en papel al digital generaba incertidumbre, temor a perder el trabajo y resistencia a abandonar prácticas conocidas. El relevamiento también necesitaba mejores técnicas para comprender el mundo de las personas y el funcionamiento real de los procesos.",
        "en": "The move from paper to electronic records generated uncertainty, fear of job loss and resistance to leaving familiar practices behind. Process discovery also needed better techniques to understand people's working realities and how processes actually operated."
      },
      {
        "es": "Apliqué mi formación en ciencias sociales y análisis de relaciones de poder para identificar actores clave. Recursos Humanos tenía un papel estratégico: su resistencia no se podía resolver únicamente con instrucciones técnicas. Había que generar rapport y entender qué necesitaba el área para aceptar el cambio.",
        "en": "I applied my social science background and analysis of power relationships to identify key stakeholders. Human Resources played a strategic role: its resistance could not be addressed through technical instructions alone. I needed to build rapport and understand what the department needed to adopt the change."
      },
      {
        "es": "Integré el equipo de reingeniería y reestructuración. Mejoré la técnica de relevamiento, hice observaciones para optimizar la capacitación ya diseñada y dicté clases y capacitaciones. Asumí la negociación del conflicto con Recursos Humanos para identificar condiciones que permitieran implementar el nuevo sistema.",
        "en": "I joined the reengineering and restructuring team. I improved process discovery, proposed improvements to the existing training program, and delivered classes and training sessions. I took on conflict negotiation with Human Resources to identify the conditions needed to implement the new system."
      },
      {
        "es": "Más de 700 trámites relevados como parte de la iniciativa. La intervención integró reingeniería, gestión del cambio, capacitación y negociación con actores estratégicos.",
        "en": "More than 700 procedures assessed as part of the initiative. The intervention combined process reengineering, change management, training and negotiation with strategic stakeholders."
      }
    ],
    "question": {
      "es": "¿Qué condiciones necesitan las personas para participar activamente en una transformación tecnológica?",
      "en": "What conditions do people need to actively participate in technological transformation?"
    }
  },
  {
    "id": "support",
    "number": "07",
    "organization": "GCBA · TRAMITACIÓN A DISTANCIA (TAD)",
    "year": "",
    "image": "/portfolio-gcba-sistemas-procesos.webp",
    "imageAlt": {
      "es": "Archivo personal de Rocío Dopazo en la Subsecretaría de Sistemas y Procesos del GCBA",
      "en": "Rocío Dopazo’s personal archive at the GCBA Systems and Processes Undersecretariat"
    },
    "title": {
      "es": "Digitalizar servicios y asegurar el flujo de soporte",
      "en": "Digitizing public services and improving support flow"
    },
    "teaser": {
      "es": "La transformación digital requiere comprender el sistema en el que ocurre cada proceso, no solamente el proceso aislado.",
      "en": "Digital transformation requires understanding the system in which each process takes place, not just the process in isolation."
    },
    "context": {
      "es": "Implementación de trámites electrónicos en el Gobierno de la Ciudad de Buenos Aires, con tres niveles de soporte. Me incorporé como analista funcional a la Subsecretaría de Sistemas y Procesos.",
      "en": "Implementation of electronic administrative procedures in the Buenos Aires City Government, with three levels of support. I joined the Systems and Processes Undersecretariat as a functional analyst."
    },
    "challenge": {
      "es": "Contribuir a la digitalización, mejorar la reingeniería end-to-end y evitar la sobrecarga del segundo nivel de soporte. Integrar análisis funcional, testing, soporte y reingeniería; organizar el flujo de trabajo con herramientas ágiles.",
      "en": "Contribute to digitization, improve end-to-end process reengineering and address overload at the second support level. Integrate functional analysis, testing, support and reengineering; organize workflow using Agile tools."
    },
    "stages": [
      {
        "es": "El filtrado insuficiente en el nivel 1 generaba un exceso de escalaciones y un cuello de botella en el nivel 2, con derivaciones al nivel 3. En la reingeniería también faltaban técnicas de rapport y una lectura de las relaciones entre cada proceso y el sistema organizacional donde ocurría.",
        "en": "Insufficient triage at level 1 created excessive escalations and a bottleneck at level 2, with issues passed on to level 3. Process reengineering also lacked rapport-building techniques and a view of how each process related to the organizational system in which it operated."
      },
      {
        "es": "Investigué qué casos no podía resolver el nivel 1 y por qué. Analicé las dependencias end-to-end, incluyendo personas, áreas, reglas y condiciones de trabajo que excedían la interacción con el software.",
        "en": "I investigated which issues level 1 could not resolve and why. I examined end-to-end dependencies, including people, departments, rules and working conditions beyond the interaction with software."
      },
      {
        "es": "Contribuí a digitalizar trámites, reorganicé la articulación entre los tres niveles de soporte y diseñé herramientas básicas para mejorar el filtrado y la clasificación de incidencias en la mesa de ayuda. En esta etapa incorporé Kanban para organizar mi trabajo y prácticas de Scrum para la reconfiguración de trámites. Diseñé herramientas propias y estuve a cargo del acompañamiento de nuevos ingresos y del entrenamiento de perfiles junior de soporte y testing en la mesa de ayuda de nivel 2 de TAD.",
        "en": "I contributed to digitizing procedures, reorganized coordination across the three support levels and designed basic tools to improve issue screening and triage at the help desk. During this period I adopted Kanban to organize my work and Scrum practices to redesign procedures. I designed my own tools and was responsible for onboarding new team members and training junior support and testing staff at the TAD level 2 help desk."
      },
      {
        "es": "Más de 300 trámites electrónicos implementados en la iniciativa y un flujo de soporte diseñado para facilitar la resolución en el nivel correspondiente.",
        "en": "More than 300 electronic procedures implemented through the initiative, and a support workflow designed to help resolve issues at the appropriate level."
      }
    ],
    "gallery": [
      { "file": "/portfolio-gcba-tad-nuevos-ingresos.webp", "width": 1298, "height": 901, "title": {"es":"TAD · nuevos ingresos y mesa de ayuda de nivel 2", "en":"TAD · onboarding and the level 2 help desk"}, "description": {"es":"A cargo del acompañamiento de nuevos ingresos y del entrenamiento de perfiles junior de soporte y testing en la mesa de ayuda de nivel 2 de TAD, en el Gobierno de la Ciudad de Buenos Aires.", "en":"Responsible for onboarding new team members and training junior support and testing staff at the TAD level 2 help desk in the Buenos Aires City Government."} }
    ],
    "question": {
      "es": "¿En qué punto del flujo se está generando el cuello de botella?",
      "en": "Where in the workflow is the bottleneck being created?"
    }
  },
  {
    "id": "people",
    "number": "08",
    "organization": "ARBUSTA",
    "year": "2018–2019",
    "image": "/portfolio-arbusta-equipo.webp",
    "imageAlt": {
      "es": "Equipo de uno de los turnos de Arbusta frente a los tableros físicos de trabajo",
      "en": "One of the Arbusta shift teams in front of the physical work boards"
    },
    "title": {
      "es": "Recuperar el delivery transformando el sistema que lo produce",
      "en": "Recovering delivery by transforming the system behind it"
    },
    "teaser": {
      "es": "Los proyectos estaban en riesgo. El objetivo no era optimizar una tarea aislada, sino mejorar el sistema de delivery para clientes y equipos.",
      "en": "Projects were at risk. The goal was not to optimize an isolated task, but to improve the delivery system for clients and teams."
    },
    "context": {
      "es": "Unidad multicliente de más de 30 profesionales, 7 células y más de 10 cuentas, incluyendo Disney y Aerolíneas Argentinas.",
      "en": "A multi-client unit of 30+ professionals, 7 teams and 10+ accounts, including Disney and Aerolíneas Argentinas."
    },
    "challenge": {
      "es": "Recuperar cuentas en riesgo, construir un sistema de testing e introducir prácticas ágiles que la unidad no utilizaba al momento de mi ingreso.",
      "en": "Recover at-risk accounts, build a testing system and introduce Agile practices that the unit was not using when I joined."
    },
    "stages": [
      {
        "es": "Proyectos estratégicos en estado crítico y contratos en riesgo. Los testers sabían testear, pero carecían de un sistema de trabajo estructurado y de una comprensión integral del ciclo de desarrollo de software. Los criterios de revisión variaban por cliente y las decisiones se concentraban en pocas personas.",
        "en": "Strategic projects in critical condition and contracts at risk. Testers knew how to test, but lacked a structured work system and an end-to-end understanding of the software development lifecycle. Review criteria varied by client, and decisions were concentrated among a few people."
      },
      {
        "es": "Observé dónde se concentraban las decisiones, qué impedía la autonomía y cómo se realizaba el testing en cada cuenta. No era lo mismo testear para Disney que para Aerolíneas Argentinas: cada flujo requería sus propios criterios y el equipo necesitaba entender su función dentro del SDLC. Consideré tanto a quienes recibían el servicio como a quienes lo producían: sus condiciones de trabajo, conocimientos y dependencias.",
        "en": "I observed where decisions were concentrated, what limited autonomy and how testing was performed for each account. Testing for Disney was not the same as testing for Aerolíneas Argentinas: each workflow required its own criteria, and teams needed to understand their role within the SDLC. I considered both those receiving the service and those producing it: their working conditions, knowledge and dependencies."
      },
      {
        "es": "Llevé del sector público al privado los conocimientos de metodología ágil, Kanban y tableros de comando que venía aplicando en GCBA. En Arbusta armé tableros físicos para visualizar el trabajo pendiente, en curso y terminado, y planificar por cuenta a corto, medio y largo plazo, antes de pasar a herramientas digitales. Construí el sistema de testing en Excel con checklists por paso y microcapacitaciones contextualizadas por proyecto. Enseñé el ciclo completo de desarrollo mediante la práctica, mejoré los reportes para clientes, reorganicé la gobernanza y acompañé a referentes técnicos en su desarrollo como líderes. Facilité la adopción en una unidad de aproximadamente 30 personas, especialmente en sus líderes. Fue también una etapa temprana de aplicación de mi enfoque MPA.",
        "en": "I brought the Agile, Kanban and management dashboard knowledge I had been applying at GCBA from the public sector into the private sector. At Arbusta, I built physical boards to visualize work to do, in progress and done, and plan by account over short, medium and long horizons before moving to digital tools. I built the testing system in Excel, with step-by-step checklists and project-specific microlearning. I taught the full development lifecycle through practical work, improved client reporting, reorganized governance and supported technical specialists in developing as leaders. I facilitated adoption across a unit of approximately 30 people, particularly its leaders. It was also an early stage in applying my MPA approach."
      },
      {
        "es": "Dos cuentas estratégicas recuperadas y desarrollo de líderes desde roles técnicos. Un sistema de testing que incorporó aprendizaje al trabajo cotidiano, adaptó criterios por proyecto y desarrolló capacidad de criterio en los equipos.",
        "en": "Two strategic accounts recovered and leaders developed from technical roles. A testing system that embedded learning into daily work, adapted criteria to each project and developed teams' capacity to exercise judgment."
      }
    ],
    "gallery": [
      { "file": "/portfolio-arbusta-kanban.webp", "width": 1352, "height": 2400, "title": {"es":"Kanban físico · c. 2019", "en":"Physical Kanban board · c. 2019"}, "description": {"es":"Tablero que armé para visualizar el trabajo: To Do, Doing y Done. Seguimiento de tareas, métricas y reportes antes de pasar a herramientas digitales.", "en":"A board I built to visualize work: To Do, Doing and Done. Task, metric and report tracking before moving to digital tools."} },
      { "file": "/portfolio-arbusta-planificacion.webp", "width": 1352, "height": 2400, "title": {"es":"Planificación por cuenta · c. 2019", "en":"Planning by account · c. 2019"}, "description": {"es":"Tablero que armé para organizar prioridades a corto, medio y largo plazo: integración de equipos, capacitación, autonomía y automatización.", "en":"A board I built to organize short-, medium- and long-term priorities: team integration, training, autonomy and automation."} },
      { "file": "/portfolio-arbusta-trabajo-equipo.webp", "width": 1350, "height": 1800, "title": {"es":"Trabajo con el equipo · Arbusta", "en":"Working with the team · Arbusta"}, "description": {"es":"Registro de la vida cotidiana del equipo durante mi etapa en Arbusta.", "en":"A record of everyday team life during my time at Arbusta."} },
      { "file": "/portfolio-arbusta-otro-equipo.webp", "width": 1800, "height": 1014, "title": {"es":"Otra parte del equipo · Arbusta", "en":"Another part of the team · Arbusta"}, "description": {"es":"Otro grupo del equipo con el que trabajé durante mi etapa en Arbusta.", "en":"Another group from the team I worked with during my time at Arbusta."} },
      { "file": "/portfolio-arbusta-iae.webp", "width": 1600, "height": 1600, "title": {"es":"Convocatoria de expertos · IAE Business School", "en":"Expert commission · IAE Business School"}, "description": {"es":"Durante mi etapa en Arbusta, fui convocada a integrar una comisión de expertos en innovación y tecnología en IAE Business School.", "en":"During my time at Arbusta, I was invited to join a commission of experts in innovation and technology at IAE Business School."} }
    ],
    "question": {
      "es": "¿Tu equipo comprende cómo su trabajo contribuye al sistema, o solamente conoce sus tareas?",
      "en": "Does your team understand how its work contributes to the system, or does it only know its tasks?"
    }
  },
  {
    "id": "delivery",
    "number": "09",
    "organization": "GRUPO OMINT",
    "year": "2019–2026",
    "image": "/dashboard-transformacion-v16.png",
    "imageAlt": {
      "es": "Panel de referencia de seguimiento y gobernanza",
      "en": "Reference governance and tracking dashboard"
    },
    "title": {
      "es": "Hacer visible y gobernable el delivery. Construir para escalar.",
      "en": "Making delivery visible and governable. Building for scale."
    },
    "teaser": {
      "es": "No solo gestioné el crecimiento. Diseñé las estructuras que permitían sostenerlo.",
      "en": "I didn't just manage growth. I designed the structures that could sustain it."
    },
    "context": {
      "es": "Casi siete años de delivery tecnológico en salud, con equipos internos, proveedores, áreas usuarias y un portfolio creciente de iniciativas.",
      "en": "Nearly seven years of technology delivery in healthcare, involving internal teams, vendors, business departments and a growing portfolio of initiatives."
    },
    "challenge": {
      "es": "Hacer posible el delivery en un multiecosistema, liderar y coordinar equipos disímiles, asegurar el flujo end-to-end y escalar la capacidad de gestión.",
      "en": "Enable delivery across multiple interconnected ecosystems, lead and coordinate diverse teams, ensure end-to-end flow and scale management capacity."
    },
    "stages": [
      {
        "es": "A lo largo de varios años surgieron diferentes fricciones: seguimiento manual, dependencias entre equipos y proveedores, prioridades compartidas, concentración de información y decisiones. No era un único problema, sino un sistema que debía evolucionar a medida que crecía el portfolio.",
        "en": "Over several years, different friction points emerged: manual tracking, dependencies between teams and vendors, shared priorities, and concentrated information and decisions. This was not one isolated problem, but a system that had to evolve as the portfolio grew."
      },
      {
        "es": "Leí el flujo end-to-end: demanda, prioridades, ownership, riesgos y puntos de espera. Identifiqué stakeholders y usuarios clave, y evalué los recursos y herramientas que ya teníamos: Teams, Jira y Azure.",
        "en": "I mapped the end-to-end workflow: demand, priorities, ownership, risks and waiting points. I identified stakeholders and key users, and assessed the resources and tools we already had: Teams, Jira and Azure."
      },
      {
        "es": "Diseñé e institucionalicé el lifecycle de delivery y su gobernanza en Jira, con recorridos distintos para iniciativas y soporte. Capacité incrementalmente a stakeholders y usuarios clave para registrar y actualizar información con autonomía. Distribuí responsabilidades sin renunciar a mi responsabilidad final por el delivery.",
        "en": "I designed and institutionalized the delivery lifecycle and its governance in Jira, with distinct workflows for initiatives and support. I trained stakeholders and key users incrementally to enter and update information independently. I delegated responsibilities while retaining accountability for delivery."
      },
      {
        "es": "Una operación capaz de coordinar 25+ iniciativas simultáneas, 5 proveedores, desarrollo interno y 40+ stakeholders. El sistema alcanzó mayor madurez operativa y requirió menos intervención constante de mi parte.",
        "en": "An operation able to coordinate 25+ concurrent initiatives, 5 vendors, in-house development and 40+ stakeholders. The system reached greater operational maturity and required less of my constant intervention."
      }
    ],
    "question": {
      "es": "¿Tu sistema puede sostener el crecimiento sin depender constantemente de quien lo lidera?",
      "en": "Can your system sustain growth without constantly relying on its leader?"
    }
  },
  {
    "id": "change",
    "number": "10",
    "organization": "GRUPO OMINT · DYNAMICS 365",
    "year": "2019–2026",
    "image": "/proceso-operativo-v16.png",
    "imageAlt": {
      "es": "Flujo operativo de referencia",
      "en": "Reference operating workflow"
    },
    "title": {
      "es": "Simplificar sin romper el sistema",
      "en": "Simplifying without breaking the system"
    },
    "teaser": {
      "es": "La tecnología debe acompañar el proceso real de atención, no obligar al operador a adaptar su trabajo a una herramienta.",
      "en": "Technology should support the actual customer service process, not force operators to adapt their work to a tool."
    },
    "context": {
      "es": "Transformación de un flujo crítico de atención en Microsoft Dynamics 365, con migración e integración al core de ventas.",
      "en": "Transformation of a critical customer service workflow in Microsoft Dynamics 365, including migration and integration with the sales core."
    },
    "challenge": {
      "es": "Simplificar la interacción entre operador y tecnología para abordar las demoras de atención y las quejas de clientes.",
      "en": "Simplify the interaction between operators and technology to address long customer service calls and customer complaints."
    },
    "stages": [
      {
        "es": "El flujo de 48 pasos generaba demoras en las llamadas. La secuencia que imponía la tecnología no correspondía al proceso real de atención del operador.",
        "en": "The 48-step workflow caused long calls. The sequence imposed by the technology did not match the operator's actual customer service process."
      },
      {
        "es": "Reconstruí el recorrido con áreas usuarias y equipos técnicos, identificando reglas, dependencias, pasos innecesarios y la distancia entre lo que requería el software y lo que ocurría en la atención.",
        "en": "I reconstructed the workflow with business and technical teams, identifying rules, dependencies, unnecessary steps and the gap between what the software required and what actually happened during service."
      },
      {
        "es": "Lideré una transformación incremental que adaptó la tecnología al proceso real, simplificó pasos y coordinó la validación con las áreas usuarias antes de la adopción.",
        "en": "I led an incremental redesign that adapted the technology to the actual process, simplified steps and coordinated validation with business users before adoption."
      },
      {
        "es": "24 pasos en lugar de 48: una reducción del 50% de los pasos y 100% de aceptación en validación.",
        "en": "24 steps instead of 48: a 50% reduction in steps and 100% acceptance in validation."
      }
    ],
    "question": {
      "es": "¿Tu tecnología acompaña el proceso real o le impone una forma de trabajar?",
      "en": "Does your technology support the actual process, or impose a way of working?"
    }
  },
  {
    "id": "architecture",
    "number": "11",
    "organization": "MPA FLOW · THE KNOWING AGENCY",
    "year": "2026",
    "image": "/system-atlas-v16.png",
    "imageAlt": {
      "es": "Mapa de arquitectura sistémica",
      "en": "Systems architecture map"
    },
    "title": {
      "es": "Convertir una reorganización en un sistema operable",
      "en": "Turning reorganization into an operating system"
    },
    "teaser": {
      "es": "Una estructura solo se vuelve real cuando las personas pueden trabajar dentro de ella.",
      "en": "A structure only becomes real when people can work within it."
    },
    "context": {
      "es": "Agencia internacional de marketing y comunicación en reorganización.",
      "en": "An international marketing and communications agency undergoing reorganization."
    },
    "challenge": {
      "es": "Dar operatividad a los project managers y diseñar herramientas de desarrollo que ampliaran las posibilidades de posicionamiento de productos en marketing.",
      "en": "Enable project managers to operate effectively and design development tools that expanded possibilities for product positioning in marketing."
    },
    "stages": [
      {
        "es": "La reorganización necesitaba traducirse en flujos de trabajo, seguimiento de proyectos, etapas y responsabilidades utilizables por los PM. En marketing había oportunidades para convertir ideas y propuestas de valor en herramientas concretas de posicionamiento.",
        "en": "The reorganization needed to translate into workflows, project tracking, stages and responsibilities that PMs could actually use. Marketing also presented opportunities to turn ideas and value propositions into concrete positioning tools."
      },
      {
        "es": "Trabajé con la fundadora para entender el flujo operativo, las unidades reales de trabajo y las necesidades de seguimiento de los PM. Analicé cómo los productos y experiencias digitales podían apoyar los objetivos de marketing.",
        "en": "I worked with the founder to understand the operating flow, the actual units of work and PMs' tracking needs. I explored how digital products and experiences could support marketing objectives."
      },
      {
        "es": "Diseñé la arquitectura de decisión y el sistema de gestión y seguimiento de proyectos, con Attio como soporte. Diseñé también herramientas de desarrollo digital para apoyar el posicionamiento de productos.",
        "en": "I designed the decision architecture and project management and tracking system, using Attio as its supporting tool. I also designed digital development tools to support product positioning."
      },
      {
        "es": "Pipelines, etapas y unidades de trabajo visibles, una base operativa para los PM y herramientas diseñadas para apoyar las iniciativas de marketing.",
        "en": "Visible pipelines, stages and work units, an operational foundation for PMs, and tools designed to support marketing initiatives."
      }
    ],
    "question": {
      "es": "¿Tu organización tiene una estructura clara, pero todavía cuesta trabajar dentro de ella?",
      "en": "Does your organization have a clear structure, but still struggle to work within it?"
    }
  }
];

const selectedProducts = [
  { name:"Diego Suárez · Sistema comercial", image:"/proceso-operativo-v16.png", text:{es:"Flujo comercial e información centralizada: procesos, consultas, tareas por rol y onboarding para operar con mayor autonomía.",en:"Sales workflow and centralized information: processes, queries, role-based tasks and onboarding for greater operating autonomy."} },
  { name:"Portal de Experiencias", image:"/portal-experiencias-anonimo-v16.png", text:{es:"Un sistema digital para convertir contenidos, sesiones y herramientas en un recorrido de aprendizaje.",en:"A digital system turning content, sessions and tools into a learning journey."} },
  { name:"Atlas Sistémico", image:"/system-atlas-v16.png", text:{es:"Hacer navegables las relaciones entre personas, recursos, preguntas e iniciativas.",en:"Making relationships between people, resources, questions and initiatives navigable."} },
];

export default function PortfolioPage(){
  const {lang,setLang}=usePortfolioExperience();
  useEffect(()=>{const requested=new URLSearchParams(window.location.search).get("lang");const saved=window.localStorage.getItem("mpa-lang");const initial=requested==="en"||requested==="es"?requested:saved;if(initial==="en"||initial==="es"){setLang(initial);document.documentElement.lang=initial;window.localStorage.setItem("mpa-lang",initial)}},[]);
  useEffect(()=>{const hash=window.location.hash;if(hash!=="#origin"&&hash!=="#cases")return;let second=0;const first=requestAnimationFrame(()=>{second=requestAnimationFrame(()=>{document.getElementById(hash.slice(1))?.scrollIntoView({block:"start",behavior:"instant"})})});return()=>{cancelAnimationFrame(first);cancelAnimationFrame(second)}},[]);
  const toggleLanguage=()=>{const next=lang==="es"?"en":"es";setLang(next);window.localStorage.setItem("mpa-lang",next);document.documentElement.lang=next};
  const [activeCase,setActiveCase]=useState(-1);
  const [originStep,setOriginStep]=useState(0);
  const origin=[
  {
    "title": {
      "es": "El problema",
      "en": "The problem"
    },
    "body": {
      "es": "Antes de iniciar mis estudios universitarios, trabajaba en informes de Licencias de Conducir de Quilmes. Los turnos se organizaban con talonarios de rifa.",
      "en": "Before starting university, I worked at the Quilmes driving licence information desk. Queues were organized using raffle ticket booklets."
    }
  },
  {
    "title": {
      "es": "La fricción",
      "en": "The friction"
    },
    "body": {
      "es": "Los talonarios se compraban repetidamente. Un mismo número podía aparecer en distintos colores o en talonarios viejos y nuevos; algunas personas conservaban los números. No había una identificación inequívoca ni un límite claro de admisión. Llegaban personas incluso minutos antes del cierre para trámites de media hora. Yo recibía los reclamos, pero el sistema no me daba una solución. Los equipos trabajaban turnos de seis horas, pero la admisión continuaba hasta cerca del cierre y se extendían las jornadas. Los cruces de turno también dificultaban la coordinación.",
      "en": "Ticket booklets had to be purchased repeatedly. The same number could appear in different colors or in old and new booklets; some people kept their tickets. There was no unambiguous identification or clear admission limit. People arrived even minutes before closing for procedures that took half an hour. I received complaints, but the system gave me no solution. Teams worked six-hour shifts, but admission continued close to closing time and work extended beyond scheduled hours. Overlapping shifts also complicated coordination."
    }
  },
  {
    "title": {
      "es": "Los recursos",
      "en": "The resources"
    },
    "body": {
      "es": "Tenía computadora, papel y sello municipal. Las licencias todavía eran documentos de papel plastificado, emitidos por el municipio. Por eso también había una plastificadora, aunque no pertenecía al sistema de turnos.",
      "en": "I had a computer, paper and a municipal stamp. At the time, driving licences were laminated paper documents issued by the municipality. A laminator was available, although it was not part of the queue system."
    }
  },
  {
    "title": {
      "es": "El análisis",
      "en": "The analysis"
    },
    "body": {
      "es": "Medí la capacidad de atención teniendo en cuenta los turnos de seis horas, la duración de los trámites y el ingreso de personas. ¿Qué pasaría si incorporaba la plastificadora al sistema de turnos? Podía darle una segunda función sin perder la original, crear una identificación inequívoca y establecer un límite de admisión acorde con la capacidad observada. No necesitaba adquirir tecnología: necesitaba establecer nuevas relaciones entre recursos existentes.",
      "en": "I measured service capacity, considering six-hour shifts, the duration of procedures and incoming visitors. What if I brought the laminator into the queue system? It could serve a second function without losing its original one, create unambiguous identification and establish an admission limit based on observed capacity. I did not need new technology: I needed to establish new relationships between existing resources."
    }
  },
  {
    "title": {
      "es": "El sistema",
      "en": "The system"
    },
    "body": {
      "es": "Creé cien tarjetas plastificadas, identificadas con el símbolo de la Municipalidad de Quilmes y un número único del 1 al 100. Cada persona debía permanecer allí y devolver su tarjeta después de ser atendida. Al agotarse las cien tarjetas, no se admitían más personas. El sistema hizo claro el orden de atención, eliminó la ambigüedad de los números de rifa y estableció un límite de admisión, sin depender de compras recurrentes. Una nueva herramienta, una configuración más funcional, eficaz y eficiente.",
      "en": "I created one hundred laminated cards bearing the Municipality of Quilmes emblem and a unique number from 1 to 100. Each person had to remain there and return their card after being served. Once all one hundred cards were issued, no more people were admitted. The system made queue order clear, removed the ambiguity of raffle tickets and established an admission limit without relying on recurring purchases. A new tool and a more functional, effective and efficient configuration."
    }
  }
];
  const [activeStage,setActiveStage]=useState(0);
  const chooseCase=(index:number)=>{setActiveCase(index);setActiveStage(0)};
  return <main className="portfolio-page">
      <nav className="portfolio-nav"><a href="/">← {lang==="es"?"Rocío Dopazo · Inicio":"Rocío Dopazo · Home"}</a><div><a href="/capacitacion">{lang==="es"?"Capacitación":"Training"}</a><a href="/comunicacion">{lang==="es"?"Estrategia y comunicación":"Strategy & communication"}</a><a href="/cv">CV</a><a href="https://mpaflow.com/" target="_blank" rel="noreferrer">RD Consulting ↗</a><button type="button" onClick={toggleLanguage}>{lang==="es"?"EN":"ES"}</button></div></nav>
    <header className="portfolio-intro"><div className="portfolio-intro-copy"><p className="section-kicker">{lang==="es"?"Systems & Change Architect · Portfolio":"Systems & Change Architect · Portfolio"}</p><h1>{lang==="es"?<>Construyo sistemas. <em>No dependencias.</em></>:<>I build systems. <em>Not dependencies.</em></>}</h1><p>{lang==="es"?"Diseño y transformo sistemas organizacionales integrando estrategia, procesos, personas y tecnología para resolver problemas complejos y desarrollar capacidades sostenibles.":"I design and transform organizational systems, integrating strategy, processes, people and technology to solve complex problems and build sustainable capabilities."}</p></div><a href="#origin" className="portfolio-scroll">{lang==="es"?"Descubrir mi historia":"Discover my story"} <span>↓</span></a></header>
    <section id="origin" className="portfolio-explorer" style={{scrollMarginTop:88}}>
      <div className="portfolio-explorer-head"><p className="section-kicker">{lang==="es"?"00 · El caso de los cien números":"00 · The story of a hundred tickets"}</p><h2>{lang==="es"?"Del caos y el gasto innecesario a un sistema funcional, eficiente y reutilizable.":"From chaos and unnecessary spending to a functional, efficient and reusable system."}</h2><p>{lang==="es"?"Cómo reconfiguré los recursos existentes para mejorar la atención al público, antes de comenzar mi formación universitaria.":"How I reconfigured existing resources to improve public service, before I began university."}</p></div>
      <div className="portfolio-case-story" style={{marginBottom:24}}><div className="portfolio-case-main"><div className="portfolio-case-context"><span>QUILMES · BUENOS AIRES · ARGENTINA</span><h3>{lang==="es"?"El lugar donde empezó esta historia":"Where this story began"}</h3><p>{lang==="es"?"Trabajaba en Informes de Licencias de Conducir. Antes de iniciar la universidad, ya me preguntaba cómo mejorar la forma en que funcionaba el servicio. En este edificio surgieron dos intervenciones: el sistema de turnos y el seguimiento de licencias retenidas.":"I worked at the driving licence information desk. Before university, I was already asking how the service could work better. Two interventions emerged here: the queue system and the follow-up of retained licences."}</p></div><figure className="portfolio-case-visual"><img width={1662} height={928} src="/portfolio-licencias-quilmes.webp" alt={lang==="es"?"Fachada del edificio de Licencias de Conducir de Quilmes":"Facade of the Quilmes driving licence office"} loading="eager" style={{width:"100%",height:"auto",aspectRatio:"1662 / 928",minHeight:0,objectFit:"contain"}} onError={(e)=>{if(!e.currentTarget.dataset.fallback){e.currentTarget.dataset.fallback="true";e.currentTarget.src="https://www.elclubdelmanejo.com.ar/wp-content/uploads/2018/09/Sin-t%C3%ADtulo-1-copia-1-770x430.jpg"}else{e.currentTarget.style.display="none"}}}/><figcaption>{lang==="es"?"Referencia visual del lugar (no registra la intervención). Fuente original: ":"Location reference (not a record of the intervention). Original source: "}<a href="https://www.elclubdelmanejo.com.ar/noticias/como-tramitar-la-licencia-para-conducir-en-quilmes/" target="_blank" rel="noreferrer">El Club del Manejo ↗</a></figcaption></figure></div></div><div className="portfolio-case-story"><div className="portfolio-case-tabs" role="group" aria-label={lang==="es"?"Etapas de la historia":"Story stages"}>{origin.map((step,i)=><button key={i} type="button" className={originStep===i?"active":""} aria-pressed={originStep===i} onClick={()=>setOriginStep(i)}><span>0{i+1}</span><strong>{say(step.title,lang)}</strong></button>)}</div><div className="portfolio-case-main"><div className="portfolio-case-context" aria-live="polite"><span>0{originStep+1} / 0{origin.length}</span><h3>{say(origin[originStep].title,lang)}</h3><p>{say(origin[originStep].body,lang)}</p></div>
        <figure className={originStep<=1?"portfolio-case-visual archive-case-visual":"portfolio-case-visual"}>{originStep<=1?<img src="/portfolio-talonarios-rifa-referencia.webp" width={1024} height={1024} alt={lang==="es"?"Talonarios de rifa de distintos colores, numerados del 1 al 100":"Raffle ticket booklets in different colors, numbered from 1 to 100"}/>:<svg viewBox="0 0 420 260" role="img" aria-label={lang==="es"?"Reconstrucción de los números":"Illustrative reconstruction of tickets"} style={{width:"100%",height:"auto",display:"block",background:"#1c0e29"}}>
        {originStep<=3?<g><rect x="50" y="38" width="155" height="90" rx="8" fill="#37254b" stroke="#c9a36e"/><path d="M80 145 H175 M127 128 V145" stroke="#c9a36e" strokeWidth="4"/><rect x="230" y="99" width="140" height="53" rx="8" fill="#c3a879"/><path d="M244 121 H356" stroke="#30203a" strokeWidth="5"/><rect x="260" y="48" width="80" height="73" fill="#eee0cd" stroke="#bca58a"/><text x="300" y="91" textAnchor="middle" fill="#39273d" fontSize="24">001</text><text x="210" y="205" textAnchor="middle" fill="#e9d6c5" fontSize="13">{lang==="es"?"Recursos disponibles":"Available resources"}</text></g>:Array.from({length:8},(_,i)=><g key={i} transform={"translate("+(30+(i%4)*93)+","+(28+Math.floor(i/4)*108)+")"}><rect width="74" height="88" rx="8" fill="#e8d7b5" stroke="#c9a36e"/><rect x="5" y="5" width="64" height="78" rx="5" fill="none" stroke="#b89c79"/><path d="M37 10 L46 14 V22 Q46 28 37 32 Q28 28 28 22 V14 Z" fill="none" stroke="#59445f" strokeWidth="1.2"/><text x="37" y="40" textAnchor="middle" fontSize="7" fill="#59445f">QUILMES</text><text x="37" y="68" textAnchor="middle" fontSize="26" fontWeight="bold" fill="#30203a">{i===7?"100":String(i+1).padStart(3,"0")}</text></g>)}</svg>}<figcaption>{originStep<=1?(lang==="es"?"Imagen de referencia · no es material original del caso":"Reference image · not original material from the case"):(lang==="es"?"Reconstrucción ilustrativa · símbolo municipal esquemático, no original":"Illustrative reconstruction · schematic municipal emblem, not the original")}</figcaption></figure></div>

      <div className="portfolio-case-next"><p>{lang==="es"?"Mi criterio permaneció: analizar el problema, reconocer los recursos y diseñar una nueva configuración. El sistema es el resultado de ese trabajo.":"My approach remained consistent: analyze the problem, recognize available resources and design a new configuration. The system is the result of that work."}</p><a href="#cases" onClick={()=>chooseCase(0)}>{lang==="es"?"Otra historia en el mismo lugar: licencias retenidas":"Another story in the same place: retained licences"} ↓</a></div></div>
    </section>
    <section id="formation" className="portfolio-explorer" style={{scrollMarginTop:88}}><div className="portfolio-explorer-head"><p className="section-kicker">{lang==="es"?"01 · Formación y criterio":"01 · Education and judgment"}</p><h2>{lang==="es"?"Los problemas son transversales. Las disciplinas suelen ser verticales.":"Problems cross boundaries. Disciplines tend to be vertical."}</h2><p>{lang==="es"?"Mi trayectoria es una respuesta a esa tensión. Mientras estudiaba e investigaba, aplicaba lo aprendido en organizaciones públicas de alta complejidad institucional: presupuestos restringidos, múltiples actores, estructuras de poder y responsabilidad por los resultados. La tecnología siempre fue un medio para construir sistemas; GDEQui fue el punto de inflexión hacia mi especialización informática.":"My career is a response to that tension. While studying and researching, I applied what I learned in institutionally complex public organizations: constrained budgets, multiple stakeholders, power structures and accountability for results. Technology was always a means to build systems; GDEQui was the turning point toward my specialization in software systems."}</p></div><div className="portfolio-case-story"><EducationOverview lang={lang}/><TrainingCourses lang={lang}/><details style={{marginTop:24,borderTop:"1px solid rgba(201,163,110,.3)",paddingTop:20}}><summary style={{cursor:"pointer",color:"#e7d9e8",fontSize:"1.25rem"}}>{lang==="es"?"Explorar mi formación y herramientas":"Explore my education and tools"}</summary><p>{lang==="es"?"Licenciatura en Humanidades y Ciencias Sociales con orientación en Políticas Públicas (UNQ). Más de seis años de experiencia en investigación aplicada a instrumentos de financiamiento alternativo para gobiernos locales, con foco en bonos y fideicomisos municipales y apoyo de becas y subsidios. Estudios de posgrado: Especialización en Gestión de la Tecnología y la Innovación (UNSAM) y Maestría en Gobierno Local (UVQ). Formación en innovación y cursos de simplificación y estandarización de trámites, Agile, programación y Python. Formación completada en análisis funcional; profundización en testing.":"Degree in Humanities and Social Sciences with a concentration in Public Policy (UNQ). More than six years of applied research experience in alternative financing instruments for local governments, focused on municipal bonds and trusts, supported by scholarships and grants. Postgraduate studies: specialization in Technology and Innovation Management (UNSAM) and master’s studies in Local Government (UVQ). Innovation studies and courses in administrative simplification and standardization, Agile, programming and Python. Completed functional analysis training; further training in testing."}</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:12}}>{[{es:"Planeamiento estratégico · análisis institucional y socioorganizacional",en:"Strategic planning · institutional and organizational analysis"},{es:"Diseño de información · diseño, formulación, monitoreo y evaluación de proyectos",en:"Information design · project design, formulation, monitoring and evaluation"},{es:"Comunicación estratégica · negociación · conflicto · cambio organizacional",en:"Strategic communication · negotiation · conflict · organizational change"},{es:"Reingeniería · análisis funcional · testing · soporte · Agile",en:"Reengineering · functional analysis · testing · support · Agile"}].map(t=><div key={t.en} style={{padding:12,border:"1px solid rgba(196,90,211,.25)",borderRadius:10}}>{say(t,lang)}</div>)}</div><p>{lang==="es"?"Elegí mi formación estratégicamente: buscaba herramientas para ampliar el campo de soluciones y evaluar su viabilidad.":"I chose my education strategically, seeking tools to expand the range of possible solutions and assess their viability."}</p><a href="/cv" style={{color:"#cba873"}}>{lang==="es"?"Ver CV":"View CV"} ↗</a></details></div></section>
    <section id="cases" className="portfolio-explorer" style={{scrollMarginTop:88}}><div className="portfolio-explorer-head"><p className="section-kicker">{lang==="es"?"02 · Hitos y decisiones":"02 · Milestones and decisions"}</p><h2>{lang==="es"?"Seis hitos. Una capacidad en evolución.":"Six milestones. One evolving capability."}</h2><p>{lang==="es"?"Diferentes desafíos. Un mismo criterio. Abrí cada caso para descubrir cómo se produjo la transformación.":"Different challenges. One consistent approach. Open each case to discover how the transformation took shape."}</p></div>
      <div style={{display:"grid",gap:24,marginBottom:24}}>{[{"es":"01 · Descubrir mi capacidad de transformar sistemas","en":"01 · Discovering my ability to transform systems","desc":{"es":"El origen: intervenir antes de contar con un cargo formal o una formación especializada.","en":"The origin: intervening before holding a formal role or specialized qualifications."},"ids":["licences"]},{"es":"02 · Convertir la intuición en conocimiento aplicado","en":"02 · Turning intuition into applied knowledge","desc":{"es":"Investigación, formación y ejercicio profesional en paralelo. Planeamiento estratégico, diseño de proyectos y cambio institucional.","en":"Research, education and professional practice in parallel. Strategic planning, project design and institutional change."},"ids":["utn","quilmes","icap","participation"]},{"es":"03 · Integrar sistemas organizacionales y tecnológicos","en":"03 · Integrating organizational and technology systems","desc":{"es":"De la transformación digital a la especialización funcional y la primera aplicación de Agile.","en":"From digital transformation to functional analysis and first applying Agile."},"ids":["municipal","support"]},{"es":"04 · Transformar sistemas de delivery","en":"04 · Transforming delivery systems","desc":{"es":"Transferir conocimientos entre sectores, recuperar cuentas y desarrollar capacidades en equipos de software.","en":"Transferring knowledge across sectors, recovering accounts and building software team capabilities."},"ids":["people"]},{"es":"05 · Gestionar ecosistemas tecnológicos complejos","en":"05 · Managing complex technology ecosystems","desc":{"es":"Gobernanza, integración, coordinación de equipos y proveedores, escalabilidad en salud.","en":"Governance, integration, team and vendor coordination, and scaling in healthcare."},"ids":["delivery","change"]},{"es":"06 · Construir mi propia consultora","en":"06 · Building my own consultancy","desc":{"es":"Continuidad del delivery tecnológico desde RD Consulting: arquitectura de sistemas, consultoría e inteligencia artificial aplicada.","en":"Continuing technology delivery through RD Consulting: systems architecture, consulting and applied AI."},"ids":["architecture"]}].map(group=><section key={group.en} aria-label={say(group,lang)}><h3 style={{fontSize:"clamp(1.6rem,3vw,2.35rem)",color:"#e7d9e8",margin:"0 0 8px"}}>{say(group,lang)}</h3><p style={{margin:"0 0 16px",maxWidth:780,lineHeight:1.5}}>{say(group.desc,lang)}</p><div style={{display:"grid",gap:10}}>{cases.map((current,index)=>{if(!group.ids.includes(current.id))return null;const expanded=activeCase===index;return <article key={current.id} style={{border:expanded?"1px solid #d060d9":"1px solid rgba(196,90,211,.27)",borderRadius:22,background:expanded?"linear-gradient(140deg,rgba(89,27,111,.9),rgba(36,12,50,.88))":"rgba(35,11,47,.56)",boxShadow:expanded?"0 0 28px rgba(149,58,166,.25)":"none",transition:"background .2s,border-color .2s,box-shadow .2s"}}><h3 style={{margin:0}}><button id={"case-heading-"+current.id} type="button" aria-expanded={expanded} aria-controls={"case-panel-"+current.id} onClick={()=>{if(expanded){setActiveCase(-1);return}chooseCase(index);requestAnimationFrame(()=>document.getElementById("case-heading-"+current.id)?.scrollIntoView({block:"nearest",behavior:"instant"}))}} style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:18,width:"100%",border:0,borderRadius:20,padding:"18px 22px",textAlign:"left",color:"#f0def0",background:"transparent",cursor:"pointer",scrollMarginTop:90,font:"inherit"}}><span style={{display:"grid",gap:7,minWidth:0}}><span style={{fontSize:".68rem",letterSpacing:".1em",color:"#cba873",lineHeight:1.4}}>{current.number} · {current.organization}{current.year?" · "+current.year:""}</span><strong style={{fontSize:"clamp(1.16rem,2vw,1.55rem)",fontWeight:600,lineHeight:1.25}}>{say(current.title,lang)}</strong></span><span aria-hidden="true" style={{display:"grid",placeItems:"center",border:"1px solid rgba(208,96,217,.5)",borderRadius:"50%",width:32,height:32,flexShrink:0,color:expanded?"#f0def0":"#cba873",fontSize:18}}>{expanded?"−":"+"}</span></button></h3><div id={"case-panel-"+current.id} aria-labelledby={"case-heading-"+current.id} role="region" hidden={!expanded}>{expanded&&(<div className="portfolio-case-story" style={{margin:0,border:0,borderRadius:"0 0 20px 20px",boxShadow:"none"}}>
        <div className="portfolio-case-main">
          {current.id === "delivery" && <figure className="omint-team-evidence"><img src="/archive/equipo-omint-2021.jpg" alt={lang === "es" ? "Rocío Dopazo con su equipo en Grupo OMINT" : "Rocío Dopazo with her team at Grupo OMINT"} loading="lazy"/><figcaption>Grupo OMINT · {lang === "es" ? "Trabajo en equipo · Archivo personal" : "Teamwork · Personal archive"}</figcaption></figure>}
          <div className="portfolio-case-context"><span>{current.organization}{current.year?" · "+current.year:""}</span><h3>{say(current.title,lang)}</h3><p>{say(current.teaser,lang)}</p><div style={{display:"grid",gap:12,marginTop:20}}><div><small style={{display:"block",color:"#c9a36e",letterSpacing:".1em",fontSize:11}}>{lang==="es"?"CONTEXTO":"CONTEXT"}</small><p style={{margin:"4px 0 0"}}>{say(current.context,lang)}</p></div><div><small style={{display:"block",color:"#c9a36e",letterSpacing:".1em",fontSize:11}}>{lang==="es"?"DESAFÍO":"CHALLENGE"}</small><p style={{margin:"4px 0 0"}}>{say(current.challenge,lang)}</p></div></div></div>
          {["quilmes","municipal","icap"].includes(current.id)&&<div style={{display:"grid",gap:12,alignContent:"start"}}>{(current.id==="quilmes"?[{file:"portfolio-quilmes-centro.webp",es:"Centro Municipal de Formación Técnica",en:"Municipal Technical Training Center"},{file:"portfolio-quilmes-taller.webp",es:"Formación en oficios · taller de mecánica",en:"Vocational training · mechanics workshop"}]:current.id==="municipal"?[{file:"portfolio-gdequi-capacitacion.webp",es:"GDEQui · capacitación y adopción tecnológica",en:"GDEQui · training and technology adoption"}]:[{file:"portfolio-icap-coordinacion.webp",es:"ICAP · coordinación académica",en:"ICAP · academic coordination"},{file:"portfolio-icap-clase.webp",es:"ICAP · dictado de clases",en:"ICAP · classroom session"},{file:"portfolio-icap-equipo.webp",es:"ICAP · equipo docente",en:"ICAP · teaching team"}]).map(photo=><figure key={photo.file} style={{margin:0,borderRadius:16,overflow:"hidden",border:"1px solid rgba(201,163,110,.35)",background:"#100619"}}><img src={"/"+photo.file} loading="lazy" alt={say(photo,lang)} style={{display:"block",width:"100%",maxHeight:460,objectFit:"contain"}}/><figcaption style={{padding:"10px 14px",fontSize:".85rem",color:"#d1c2d1"}}>{say(photo,lang)} · {lang==="es"?"Archivo personal":"Personal archive"}</figcaption></figure>)}</div>}<figure className={["people","support"].includes(current.id)?"portfolio-case-visual archive-case-visual":"portfolio-case-visual"}>{current.image?<img src={current.image} alt={say(current.imageAlt,lang)} />:<svg viewBox="0 0 400 240" style={{width:"100%",height:"auto",display:"block",background:"#190c25"}} role="img" aria-label={say(current.imageAlt,lang)}><path d="M200 70 V118 M80 118 H320 M80 118 V158 M200 118 V158 M320 118 V158" fill="none" stroke="#c9a36e" strokeWidth="2"/><rect x="125" y="25" width="150" height="45" rx="8" fill="#412653" stroke="#c9a36e"/><text x="200" y="53" fontSize="14" textAnchor="middle" fill="#f0dfed">{current.id==="participation"?(lang==="es"?"Presupuesto participativo":"Participatory budgeting"):current.id==="icap"?"ICAP":current.id==="licences"?"Microsoft Access":current.id==="utn"?(lang==="es"?"Admisión":"Admissions"):current.id==="support"?"TAD · Support":current.id==="municipal"?(lang==="es"?"Reingeniería":"Reengineering"):"Quilmes Emplea"}</text>{(current.id==="participation"?(lang==="es"?["Necesidad","Diseño","Proyecto"]:["Need","Design","Project"]):current.id==="icap"?(lang==="es"?["Diseño","Docentes","Clases"]:["Design","Teachers","Classes"]):current.id==="licences"?(lang==="es"?["Expedientes","Fallos","Ciudadanos"]:["Case files","Rulings","Citizens"]):current.id==="utn"?(lang==="es"?["Perfil","Información","Admisión"]:["Profile","Information","Admissions"]):current.id==="support"?["Level 1","Level 2","Level 3"]:current.id==="municipal"?(lang==="es"?["Relevar","Diseñar","Capacitar"]:["Discover","Design","Train"]):(lang==="es"?["Oficina","Programa","Flujos"]:["Office","Program","Workflows"])).map((label,i)=><g key={label}><rect x={27+i*120} y="158" width="106" height="45" rx="8" fill="#412653" stroke="#c9a36e"/><text x={80+i*120} y="185" fontSize="13" fill="#f0dfed" textAnchor="middle">{label}</text></g>)}</svg>}<figcaption>{current.id==="people"?(lang==="es"?"Arbusta · equipo de uno de los turnos · archivo personal":"Arbusta · one of the shift teams · personal archive"):current.id==="support"?(lang==="es"?"GCBA · Subsecretaría de Sistemas y Procesos · archivo personal":"GCBA · Systems and Processes Undersecretariat · personal archive"):(lang==="es"?"Visual de referencia · no documentación original del caso":"Reference visual · not original case documentation")}</figcaption></figure>
        </div>
        <div className="portfolio-system" aria-label={lang==="es"?"Mapa interactivo de la transformación":"Interactive transformation map"}><div className="portfolio-system-axis" aria-hidden="true"/><div className="portfolio-system-nodes">{stages.map((stage,index)=><button key={stage.en} type="button" aria-pressed={activeStage===index} className={activeStage===index?"active":""} onClick={()=>setActiveStage(index)}><i>0{index+1}</i><span>{say(stage,lang)}</span></button>)}</div><div className="portfolio-system-detail" aria-live="polite"><span>{say(stages[activeStage],lang)}</span><p>{say(current.stages[activeStage],lang)}</p></div></div>
        {"gallery" in current && current.gallery && <section className="portfolio-archive" aria-label={current.id==="people"?(lang==="es"?"Archivo personal de Arbusta":"Arbusta personal archive"):(lang==="es"?"Archivo personal de GCBA · TAD":"GCBA · TAD personal archive")}>
          <h4>{current.id==="people"?(lang==="es"?"De lo público a lo privado: las herramientas en la práctica":"From public to private: putting the tools into practice"):(lang==="es"?"Acompañar nuevos ingresos y desarrollar capacidades":"Onboarding new team members and building capabilities")}</h4>
          <p>{current.id==="people"?(lang==="es"?"Tableros que armé en Arbusta, alrededor de 2019, y registros de mi trabajo con el equipo. Kanban, tableros de comando y planificación para hacer visible el trabajo y acompañar la adopción de prácticas ágiles.":"Boards I built at Arbusta around 2019, alongside records of my work with the team. Kanban, management dashboards and planning to make work visible and support the adoption of Agile practices."):(lang==="es"?"En TAD, acompañé la incorporación de nuevos integrantes y entrené a perfiles junior de soporte y testing de la mesa de ayuda de nivel 2.":"At TAD, I supported new team members and trained junior support and testing staff at the level 2 help desk.")}</p>
          <div className="portfolio-archive-grid">{current.gallery.map(photo=><figure key={photo.file}>
            <a href={photo.file} target="_blank" rel="noreferrer" aria-label={(lang==="es"?"Ampliar foto: ":"Enlarge photo: ")+say(photo.title,lang)}><img src={photo.file} width={photo.width} height={photo.height} alt={say(photo.title,lang)} loading="lazy"/></a>
            <figcaption><strong>{say(photo.title,lang)}</strong><p>{say(photo.description,lang)}</p><small>{lang==="es"?"Archivo personal · Abrir foto para ampliar":"Personal archive · Open photo to enlarge"}</small></figcaption>
          </figure>)}</div>
        </section>}
        {"evidence" in current && current.evidence && <div className="portfolio-system-detail"><span>{lang==="es"?"EVIDENCIA Y DOCUMENTACIÓN":"EVIDENCE & DOCUMENTATION"}</span>{current.evidence.map(item=><p key={item.url}><a href={item.url} target="_blank" rel="noreferrer">{item.title} ↗</a></p>)}</div>}<div className="portfolio-case-next"><p>{say(current.question,lang)}</p><a href="mailto:rociocelestedopazo@gmail.com?subject=Conversemos%20sobre%20mi%20sistema">{lang==="es"?"Me gustaría contártelo":"I'd like to tell you"} ↗</a></div>
      </div>)}</div></article>})}</div></section>)}</div>
    </section>
    <section className="portfolio-explorer" style={{paddingTop:35,paddingBottom:35}}><div className="portfolio-case-story"><div className="portfolio-case-main"><div className="portfolio-case-context"><span>2014 · SAN JUAN</span><h3>{lang==="es"?"Aprender también fuera del trabajo":"Learning beyond the workplace"}</h3><p>{lang==="es"?"Participación en espacios de intercambio y formación profesional. Mi archivo personal conserva también estas experiencias.":"Participation in professional learning and exchange. My personal archive also preserves these experiences."}</p></div><figure style={{margin:0}}><img src="/portfolio-congreso-2014.webp" alt={lang==="es"?"Participación como congresista en San Juan, 2014":"Congress attendee in San Juan, 2014"} loading="lazy" style={{display:"block",width:"100%",maxHeight:420,objectFit:"contain",borderRadius:16}}/><figcaption style={{padding:"10px 0",fontSize:".85rem"}}>{lang==="es"?"Congreso · San Juan, 2014 · archivo personal":"Congress · San Juan, 2014 · personal archive"}</figcaption></figure></div></div></section>
    <section className="portfolio-explorer"><div className="portfolio-explorer-head"><p className="section-kicker">{lang==="es"?"03 · Mi enfoque":"03 · My approach"}</p><h2>{lang==="es"?"De la experiencia a la arquitectura.":"From experience to architecture."}</h2><p>{lang==="es"?"MPA es el sistema. FLOW es el método: Friction, Leadership, Ownership, Wisdom. La tecnología permite materializarlo. Aprendo lo que necesito para resolver un desafío; diseño soluciones, facilito su adopción y transfiero capacidades para que puedan sostenerse.":"MPA is the system. FLOW is the method: Friction, Leadership, Ownership, Wisdom. Technology helps bring it to life. I learn what I need to address a challenge; I design solutions, facilitate their adoption and transfer the capabilities needed to sustain them."}</p></div><div className="portfolio-case-story" style={{marginBottom:24}}><p className="section-kicker">MPA FLOW</p><h3 style={{fontSize:"clamp(2rem,4vw,3.5rem)",color:"#e7d9e8",margin:"12px 0"}}>Minimum Viable Architecture.<br/><em style={{color:"#cba873"}}>Maximum Functional Value.</em></h3><p style={{fontSize:"1.15rem",maxWidth:850,lineHeight:1.6}}>{lang==="es"?"No pienso en islas. Pienso en sistemas. Diseño la configuración mínima viable para responder a lo urgente, contemplando las relaciones, los actores y las capacidades que permiten sostener y evolucionar la solución.":"I don't think in silos. I think in systems. I design the minimum viable configuration to address urgent needs, considering the relationships, stakeholders and capabilities that enable a solution to be sustained and evolved."}</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12,marginTop:24}}>{[{a:"MVA",b:"Minimum Viable Architecture",es:"Diseñar las relaciones y condiciones necesarias.",en:"Design the necessary relationships and conditions."},{a:"MVS",b:"Minimum Viable System",es:"Configurar lo mínimo necesario para operar y aprender.",en:"Configure what is needed to operate and learn."},{a:"MVP",b:"Minimum Viable Product",es:"Materializar y validar una hipótesis de valor, cuando corresponda.",en:"Build and validate a value hypothesis where applicable."}].map(x=><div key={x.a} style={{border:"1px solid rgba(201,163,110,.4)",borderRadius:15,padding:18}}><strong style={{color:"#cba873",fontSize:"1.6rem"}}>{x.a}</strong><p style={{margin:"8px 0",color:"#e7d9e8"}}>{x.b}</p><p style={{margin:0}}>{say(x,lang)}</p></div>)}</div><p style={{marginTop:18}}>{lang==="es"?"La arquitectura y el sistema habilitan el producto y evolucionan con el aprendizaje. MPA conserva su identidad original, Magia para Atrevidos. Minimum Viable Architecture es el principio de diseño de MPA Flow.":"Architecture and the system enable the product and evolve through learning. MPA retains its original identity, Magia para Atrevidos. Minimum Viable Architecture is the design principle behind MPA Flow."}</p></div><div className="portfolio-case-story"><div className="portfolio-case-main"><div className="portfolio-case-context"><span>AI · {lang==="es"?"EL PRESENTE":"THE PRESENT"}</span><h3>{lang==="es"?"La IA no creó mi talento. Amplió mi capacidad de materializarlo.":"AI didn't create my talent. It expanded my ability to build."}</h3><p>{lang==="es"?"Construyo sistemas que permiten a las personas ejercer criterio, sin depender de mi intervención constante.":"I build systems that help people exercise judgment without relying on my constant intervention."}</p></div><figure className="portfolio-case-visual"><img src="/rocio-portrait-final-v7.jpeg" alt="Rocío Dopazo" loading="lazy"/><figcaption>Rocío Dopazo · Systems &amp; Change Architect</figcaption></figure></div></div></section>
    <section className="portfolio-products"><div className="portfolio-products-head"><p className="section-kicker">{lang==="es"?"04 · Lo que construyo":"04 · What I build"}</p><h2>{lang==="es"?"De la arquitectura a la experiencia.":"From architecture to experience."}</h2><p>{lang==="es"?"Algunas soluciones materializan esa forma de pensar. Son una muestra, no un inventario completo.":"Some solutions make that way of thinking tangible. A selection, not a complete inventory."}</p></div><div className="portfolio-product-grid">{selectedProducts.map(product=><article key={product.name}><img src={product.image} alt={product.name}/><div><h3>{product.name}</h3><p>{say(product.text,lang)}</p></div></article>)}</div><a className="portfolio-more" href="https://mpaflow.com/" target="_blank" rel="noreferrer">{lang==="es"?"Conocer RD Consulting · MPA Flow":"Explore RD Consulting · MPA Flow"} ↗</a></section>
    <section className="portfolio-invitation"><p className="section-kicker">{lang==="es"?"05 · Abrir conversación":"05 · Start a conversation"}</p><h2>{lang==="es"?"Tu sistema también tiene una historia que todavía no se ve completa.":"Your system has a story that is not fully visible yet."}</h2><p>{lang==="es"?"Si algo de estos casos te hizo pensar en un desafío propio, contame qué está pasando. Podemos empezar por una buena pregunta.":"If one of these cases made you think of your own challenge, tell me what's happening. We can start with a good question."}</p><div><a className="button primary" href="mailto:rociocelestedopazo@gmail.com?subject=Conversemos%20sobre%20mi%20sistema">{lang==="es"?"Conversemos":"Let's talk"}</a><a className="button secondary" href="/cv">{lang==="es"?"Ver mi trayectoria":"View my career"}</a></div></section>
  </main>;
}
