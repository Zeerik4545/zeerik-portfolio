import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { useState } from "react";
import { SectionHeading } from "./SectionHeading";

/**
 * Skills — a filterable index rather than a card wall.
 *
 * The old version had five category buttons, each with its own two-colour
 * gradient tile (sky, blue, violet, cyan, amber), sitting next to a panel of 25
 * icon chips. Six hues and 30 icons to communicate a list of technology names.
 *
 * Now the categories are a mono filter bar with live counts and the technologies
 * are a bordered index. The only colour is the accent on the active filter, so
 * what the eye lands on is what you can act on.
 */

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

type CategoryKey = "all" | "development" | "ui" | "automation" | "clouds" | "integrations";

const CATEGORIES: { id: CategoryKey; title: string }[] = [
  { id: "all", title: "All" },
  { id: "development", title: "Development" },
  { id: "ui", title: "UI" },
  { id: "automation", title: "Automation" },
  { id: "clouds", title: "Clouds" },
  { id: "integrations", title: "Integrations" },
];

const CATEGORY_LABEL: Record<Exclude<CategoryKey, "all">, string> = {
  development: "Dev",
  ui: "UI",
  automation: "Auto",
  clouds: "Cloud",
  integrations: "Integr",
};

interface Tech {
  name: string;
  category: Exclude<CategoryKey, "all">;
}

const TECHNOLOGIES: Tech[] = [
  { name: "Apex", category: "development" },
  { name: "SOQL / SOSL", category: "development" },
  { name: "Triggers", category: "development" },
  { name: "Batch Apex", category: "development" },
  { name: "LWC", category: "ui" },
  { name: "Aura", category: "ui" },
  { name: "Visualforce", category: "ui" },
  { name: "Flows", category: "automation" },
  { name: "Process Builder", category: "automation" },
  { name: "Workflow Rules", category: "automation" },
  { name: "Email Templates", category: "automation" },
  { name: "Sales Cloud", category: "clouds" },
  { name: "Service Cloud", category: "clouds" },
  { name: "Experience Cloud", category: "clouds" },
  { name: "REST APIs", category: "integrations" },
  { name: "SOAP APIs", category: "integrations" },
  { name: "Platform Events", category: "integrations" },
  { name: "HubSpot", category: "integrations" },
  { name: "Zapier", category: "integrations" },
  { name: "Formstack", category: "integrations" },
  { name: "Outreach", category: "integrations" },
  { name: "Gong", category: "integrations" },
  { name: "Zendesk", category: "integrations" },
  { name: "JIRA", category: "integrations" },
  { name: "Calendly", category: "integrations" },
];

const countFor = (id: CategoryKey) =>
  id === "all" ? TECHNOLOGIES.length : TECHNOLOGIES.filter((t) => t.category === id).length;

export const SkillsSection = () => {
  const [selected, setSelected] = useState<CategoryKey>("all");

  const filtered =
    selected === "all" ? TECHNOLOGIES : TECHNOLOGIES.filter((t) => t.category === selected);

  return (
    <section id="skills" className="relative border-b border-border scroll-mt-20">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28">
        <SectionHeading
          index="03"
          label="Skills"
          id="skills-heading"
          meta={`${TECHNOLOGIES.length} technologies`}
          title={
            <>
              The stack I <span className="text-primary">actually ship</span> in
            </>
          }
          lead="Filter by discipline. Everything listed here has been used in production on a client org — not a course syllabus."
          className="mb-12 md:mb-16"
        />

        {/* ── Filter bar ── */}
        <div className="flex flex-wrap items-stretch border-t border-l border-border mb-10 md:mb-12">
          {CATEGORIES.map((category) => {
            const isActive = selected === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setSelected(category.id)}
                aria-pressed={isActive}
                className={`relative flex items-baseline gap-2 px-4 md:px-5 py-3 border-r border-b border-border font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? "text-primary bg-primary/[0.07]"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                {category.title}
                <span className="text-[10px] opacity-60 tnum">{countFor(category.id)}</span>
                {isActive && (
                  <motion.span
                    layoutId="skillFilter"
                    className="absolute inset-x-0 -bottom-px h-px bg-primary"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* ── Technology index ── */}
        <LayoutGroup>
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 border-t border-l border-border"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    opacity: { duration: 0.18 },
                    scale: { duration: 0.28, ease: EXPO_OUT },
                    layout: { type: "spring", stiffness: 340, damping: 32 },
                  }}
                  className="group flex flex-col justify-between gap-6 p-4 md:p-5 border-r border-b border-border hover:bg-card transition-colors"
                >
                  <span className="font-mono text-[10px] text-muted-foreground/60 tnum group-hover:text-primary transition-colors">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-sm md:text-base font-medium text-foreground leading-tight">
                      {tech.name}
                    </p>
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground/70">
                      {CATEGORY_LABEL[tech.category]}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>
    </section>
  );
};
