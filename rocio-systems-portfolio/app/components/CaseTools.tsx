import styles from "./case-tools.module.css";

type Lang = "es" | "en";
type Copy = { es: string; en: string };
type Tool = { name: string; logo?: string; role: Copy };
type Group = { tools: readonly Tool[]; note?: Copy };
const t = (name: string, logo: string | undefined, es: string, en: string): Tool => ({
  name, logo: logo ? "/logos/" + logo : undefined, role: { es, en },
});

/* Logos reused from the original CV (38660df) or downloaded from public official brand sites.
   The labels distinguish the tools' role; evaluated tools are not counted as implemented.
   APIs have no vendor mark by design. */
const catalog: Record<string, Group> = {
  governance: {
    tools: [
      t("Jira", "jira.svg", "Gobernanza de delivery", "Delivery governance"),
      t("Microsoft Loop", "loop-mark.svg", "Colaboración y seguimiento", "Collaboration and tracking"),
      t("Microsoft Teams", "teams.svg", "Coordinación de equipos", "Team coordination"),
    ],
  },
  crm: {
    tools: [
      t("Dynamics 365", "dynamics365.svg", "Evolución del CRM", "CRM evolution"),
      t("APIs", undefined, "Integración con sistemas", "Systems integration"),
    ],
  },
  arbusta: {
    tools: [
      t("Microsoft Excel", "excel-mark.svg", "Capacidad y seguimiento", "Capacity and tracking"),
      t("Confluence", "confluence.svg", "Documentación y conocimiento", "Documentation and knowledge"),
      t("Trello", "trello-mark.png", "Seguimiento y tareas internas", "Internal tracking and tasks"),
      t("Slack", "slack.svg", "Comunicación del equipo", "Team communication"),
    ],
  },
  knowing: {
    tools: [
      t("Attio", "attio.svg", "CRM y portfolio implementados", "Implemented CRM and portfolio"),
      t("NotebookLM", "notebooklm-mark.svg", "Material de capacitación", "Training materials"),
    ],
    note: {
      es: "Ecosistema existente y evaluado: GoHighLevel, Podium, JobNimbus y CallTrackingMetrics (CTM). No equivale a implementación.",
      en: "Existing and assessed ecosystem: GoHighLevel, Podium, JobNimbus and CallTrackingMetrics (CTM). This does not imply implementation.",
    },
  },
  ignis: {
    tools: [
      t("n8n", "n8n.svg", "Orquestación de flujos", "Workflow orchestration"),
      t("Groq", "groq-mark.png", "IA conversacional", "Conversational AI"),
      t("WhatsApp Business", "whatsapp.svg", "Canal de atención", "Support channel"),
      t("Zernio", undefined, "Recepción y devolución de mensajes y medios", "Message and media intake and delivery"),
      t("Notion", "notion.svg", "Validación de partida y documentación", "Session validation and documentation"),
    ],
  },
  public: {
    tools: [
      t("Bizagi", "bizagi.svg", "Modelado de procesos", "Process modelling"),
      t("Visio", "visio.svg", "Representación de procesos", "Process visualization"),
      t("Jira", "jira.svg", "Seguimiento en GCBA", "Tracking at GCBA"),
    ],
  },
  system: {
    tools: [
      t("Notion", "notion.svg", "Organización de información", "Information organization"),
      t("GitHub", "github-mark.png", "Versionado y repositorios", "Version control and repositories"),
      t("Vercel", "vercel-mark.png", "Ecosistema de despliegue", "Deployment ecosystem"),
      t("Claude Code", "claude.svg", "Asistencia al desarrollo", "Development assistance"),
    ],
    note: {
      es: "Codex también forma parte del trabajo de desarrollo asistido. El tablero está en vista previa; no se afirma que esté desplegado en Vercel.",
      en: "Codex is also used for assisted development. The dashboard is in preview; deployment to Vercel is not claimed.",
    },
  },
};

export function CaseTools({ id, lang, staticRead = false }: { id: string; lang: Lang; staticRead?: boolean }) {
  const group = catalog[id];
  if (!group) return null;
  return (
    <section className={styles.tools} aria-label={lang === "es" ? "Herramientas y función" : "Tools and roles"} data-case-tools={id} data-static={staticRead}>
      <h4 className={styles.title}>{lang === "es" ? "Herramientas en contexto" : "Tools in context"}</h4>
      <ul className={styles.list}>
        {group.tools.map(tool => (
          <li key={tool.name} className={styles.item}>
            {tool.logo && (
              <span className={styles.logo} aria-hidden="true">
                <img src={tool.logo} alt="" loading="lazy" width={26} height={26} />
              </span>
            )}
            <span className={styles.label}>
              <strong>{tool.name}</strong>
              <span>{tool.role[lang]}</span>
            </span>
          </li>
        ))}
      </ul>
      {group.note && <p className={styles.note}>{group.note[lang]}</p>}
    </section>
  );
}

export default CaseTools;
