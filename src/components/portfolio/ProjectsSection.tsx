import { motion } from "framer-motion";
import { useState } from "react";
import { ExternalLink, Minus, Plus } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

/**
 * Client work — four flat records, no tilt.
 *
 * Gone: the 3D pointer-tracked tilt wrapper, the sweeping highlight overlay, the
 * per-project icon hue (sky / rose / emerald / violet), the coloured fallback
 * gradients, and the unused image-gallery carousel — no project in the data set
 * ever had an `images` array, so that component and its dot navigation were
 * dead weight.
 *
 * What's left is the client's own logo on the client's own brand colour, then the
 * work. The brand blocks are the only saturated colour in this section, which is
 * the point: the logos read as a client roster.
 */

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

interface Project {
  title: string;
  blurb: string;
  description: string;
  tech: string[];
  category: string;
  /** Always-visible outcome tags. */
  features: string[];
  /** Detail, revealed on expand. */
  highlights: string[];
  logo: string;
  /** The client's own brand colour, used as the logo plate. */
  logoBg: string;
  link?: string;
}

const PROJECTS: Project[] = [
  {
    title: "Avetta",
    blurb: "Supply chain risk & compliance",
    description:
      "Global supply chain risk and compliance platform helping enterprises manage contractor and supplier compliance, qualifications, and workplace safety across multiple industries.",
    tech: ["Apex", "LWC", "Flows", "REST APIs", "Experience Cloud"],
    category: "Compliance / Enterprise",
    features: ["Compliance automation", "LWC development", "REST integrations", "Agile delivery"],
    highlights: [
      "Developed Apex classes, Lightning Web Components and Flows to deliver new product features and enhancements",
      "Built and maintained compliance functionality so contractors and suppliers could meet business and regulatory requirements",
      "Developed and enhanced Experience Cloud components for external users",
      "Integrated external systems over REST and implemented custom business logic for enterprise-scale processes",
      "Worked in an Agile team through design discussions, code reviews and production deployments",
    ],
    logo: "/projects/avetta.jpeg",
    logoBg: "#10231f",
  },
  {
    title: "LUKE",
    blurb: "Healthcare staffing for DoD & VA",
    description:
      "U.S. healthcare staffing company providing medical professionals to government agencies including the DoD and VA, specialising in large-scale defence and public health contracts.",
    tech: ["Experience Cloud", "Apex", "LWC", "Formstack", "Flows"],
    category: "Healthcare / Experience Cloud",
    features: ["Applicant onboarding", "Document management", "Formstack sync", "40% faster intake"],
    highlights: [
      "Built backend and frontend logic on Experience Cloud to streamline applicant onboarding",
      "Designed a custom applicant interface, cutting document collection time by 40%",
      "Integrated Formstack for automated submission and tracking, improving processing efficiency by 35%",
      "Developed a centralised document management area, increasing recruitment team productivity by 30%",
    ],
    logo: "/projects/luke-white.png",
    logoBg: "#16233d",
  },
  {
    title: "ITpipes",
    blurb: "Pipeline inspection management",
    description:
      "U.S. software company focused on pipeline inspection management for water and wastewater systems, helping municipalities run proactive infrastructure maintenance.",
    tech: [
      "Sales Cloud",
      "Apex",
      "Flows",
      "REST APIs",
      "Gong",
      "Outreach",
      "Zendesk",
      "JIRA",
      "Nalpeiron",
      "Keygen",
    ],
    category: "Sales Cloud / Utilities",
    features: ["Org built from zero", "Six live integrations", "Admin + dev ownership", "Custom automation"],
    highlights: [
      "Built a new Sales Cloud environment from the ground up, integrating Gong, Outreach, Zendesk, Jira, Nalpeiron and Keygen",
      "Held both admin and developer duties, delivering tailored features against business need",
      "Created custom automation with Flows and Apex to streamline sales processes",
      "Worked with cross-functional teams to gather requirements and ensure a clean rollout",
    ],
    logo: "/projects/itpipes.png",
    logoBg: "#ffffff",
  },
  {
    title: "NEONMONKI",
    blurb: "Custom LED neon retail",
    description:
      "Personalised LED neon sign brand for weddings, events and business branding. Led the end-to-end Salesforce org implementation covering admin, custom development and e-commerce sync.",
    tech: ["Apex", "Aura", "Flows", "Visualforce", "Shopify", "Zapier"],
    category: "Retail / Full Org",
    features: ["End-to-end org setup", "Shopify + Zapier sync", "Reports & dashboards", "Multilingual templates"],
    highlights: [
      "Led the end-to-end Salesforce org implementation across administration and custom development",
      "Designed the data model, security model, automation and user access",
      "Integrated Shopify with Salesforce through Zapier to automate order synchronisation",
      "Built custom solutions with Apex, Aura, Flows, Visualforce PDFs and multilingual email templates",
      "Built reports and dashboards for operational visibility",
      "Managed user onboarding, permissions, deployments and ongoing production support",
      "Worked directly with stakeholders to gather requirements and deliver tailored solutions",
    ],
    logo: "/projects/neonmonki.png",
    logoBg: "#dcff26",
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      className="panel-interactive group flex flex-col overflow-hidden"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: (index % 2) * 0.08, ease: EXPO_OUT }}
    >
      {/* Logo plate on the client's brand colour */}
      <div
        className="relative h-36 md:h-40 flex items-center justify-center overflow-hidden border-b border-border"
        style={{ backgroundColor: project.logoBg }}
      >
        <img
          src={project.logo}
          alt={`${project.title} logo`}
          className="max-w-[62%] max-h-[54%] object-contain transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex-1 flex flex-col p-5 md:p-6">
        {/* Meta row */}
        <div className="flex items-center gap-3 mb-4">
          <span className="eyebrow text-primary tnum shrink-0">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="eyebrow text-muted-foreground">{project.category}</span>
          <span className="rule flex-1" aria-hidden="true" />
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title}`}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>

        <h3 className="text-2xl font-bold tracking-[-0.02em] text-foreground group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{project.blurb}</p>

        <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
          {project.description}
        </p>

        {/* Outcomes — always visible, one per line so they scan */}
        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-5">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex items-baseline gap-2.5 py-1.5 text-[13px] text-foreground"
            >
              <span className="w-1 h-1 rounded-full bg-primary shrink-0 translate-y-[-2px]" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>

        {/* Detail */}
        <button
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-primary hover:opacity-70 transition-opacity self-start"
        >
          {expanded ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          {expanded ? "Less detail" : "What I did"}
        </button>

        {expanded && (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-4 border-t border-border pt-2"
          >
            {project.highlights.map((highlight, i) => (
              <li
                key={i}
                className="flex items-baseline gap-3.5 py-2 border-b border-border/50 last:border-0 text-[13px] text-muted-foreground leading-relaxed"
              >
                <span className="font-mono text-[10px] text-primary/70 tnum shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {highlight}
              </li>
            ))}
          </motion.ul>
        )}

        {/* Stack */}
        <div className="mt-auto pt-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="eyebrow text-muted-foreground shrink-0">Stack</span>
            <span className="rule flex-1" aria-hidden="true" />
            <span className="eyebrow text-muted-foreground tnum">{project.tech.length}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export const ProjectsSection = () => (
  <section id="projects" className="relative border-b border-border scroll-mt-20">
    <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28">
      <SectionHeading
        index="04"
        label="Work"
        id="projects-heading"
        meta={`${PROJECTS.length} client orgs`}
        title={
          <>
            Client orgs I've <span className="text-primary">built and kept running</span>
          </>
        }
        lead="Four production Salesforce implementations across compliance, healthcare staffing, utilities software and retail. Expand any card for the detail."
        className="mb-14 md:mb-20"
      />

      {/* max-w-5xl on a 1320 container: at two columns this lands each card near
          520px, which is the measure the body copy inside was written for. Full
          width would stretch the paragraphs past a comfortable line length. */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </div>
  </section>
);
