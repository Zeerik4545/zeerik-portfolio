import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

/**
 * Experience — a two-column record per role.
 *
 * Replaces the sticky-stacking 3D card deck. That version pinned each card,
 * receded it with scale + tilt + blur + opacity as the next slid over, and cost
 * 50vh of empty scroll per entry to do it. With two roles it was a lot of
 * machinery to say "there are two roles", it fought the flat surface system, and
 * on any narrow viewport it degraded to a plain list anyway.
 *
 * Here the period is the left rail and the work is the right column — the shape
 * of a CV entry, which is what a reader is looking for. Nothing pins, nothing
 * blurs, and the achievements are readable at a glance.
 */

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

interface Experience {
  title: string;
  company: string;
  period: string;
  span: string;
  location: string;
  description: string;
  achievements: string[];
  current?: boolean;
}

const EXPERIENCES: Experience[] = [
  {
    title: "Senior Salesforce Developer",
    company: "Burnt Brains",
    period: "Oct 2022 — Present",
    span: "3 yrs 9 mos",
    location: "Lahore, Pakistan",
    description:
      "Custom Salesforce delivery across Experience Cloud and Sales Cloud — applicant portals, document management, third-party integrations and the automation holding them together.",
    achievements: [
      "Built Experience Cloud applicant portals with upload, review, approval and resubmission flows",
      "Developed LWC, Aura, Visualforce, Apex triggers and Batch Apex for complex business processes",
      "Integrated Formstack, 6sense, Outreach, HubSpot, Jira and Keygen via custom APIs",
      "Automated processes with triggers, batch classes, flows, email templates and workflow rules",
      "Migrated legacy Process Builders to Flows for maintainability",
      "Designed dynamic Visualforce pages and configured layouts for client-facing communication",
    ],
    current: true,
  },
  {
    title: "Salesforce Developer",
    company: "Sintov",
    period: "Sep 2021 — Nov 2022",
    span: "1 yr 3 mos",
    location: "Lahore, Pakistan",
    description:
      "Designed and implemented Experience Cloud and Sales Cloud solutions with a focus on automation, integrations and backend process optimisation.",
    achievements: [
      "Ran both administrative and development workstreams against client requirements",
      "Extended automation with triggers, batch classes, flows, email templates and workflow rules",
      "Improved efficiency by migrating Process Builders to Flows",
      "Integrated HubSpot and Calendly for two-way data flow",
      "Built a Visualforce page with dynamic filters over public account data",
    ],
  },
];

export const ExperienceSection = () => (
  <section id="experience" className="relative border-b border-border scroll-mt-20">
    <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28">
      <SectionHeading
        index="02"
        label="Experience"
        id="experience-heading"
        meta={`${EXPERIENCES.length} roles · 5 yrs`}
        title={
          <>
            Five years, two teams,{" "}
            <span className="text-primary">one platform</span>
          </>
        }
        lead="Both roles were hands-on across admin and development — the kind of scope where you own a feature from the data model through to the integration that feeds it."
        className="mb-14 md:mb-20"
      />

      <div className="border-t border-border">
        {EXPERIENCES.map((exp, index) => (
          <motion.article
            key={exp.company}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 py-10 md:py-14 border-b border-border last:border-0"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: index * 0.06, ease: EXPO_OUT }}
          >
            {/* ── Left rail: when and where ── */}
            <div className="lg:col-span-3">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="eyebrow text-primary tnum">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {exp.current && (
                  <span className="flex items-center gap-2">
                    <span className="pulse-dot" aria-hidden="true" />
                    <span className="eyebrow text-primary">Current</span>
                  </span>
                )}
              </div>
              <p className="font-mono text-xs text-foreground tracking-tight tnum">
                {exp.period}
              </p>
              <p className="font-mono text-[11px] text-muted-foreground mt-1 tnum">
                {exp.span}
              </p>
              <p className="text-sm text-muted-foreground mt-4">{exp.location}</p>
            </div>

            {/* ── Right: the work ── */}
            <div className="lg:col-span-9">
              <h3 className="text-2xl md:text-[2rem] font-bold tracking-[-0.025em] text-foreground leading-tight">
                {exp.title}
              </h3>
              <p className="mt-1.5 text-base text-primary font-medium">{exp.company}</p>

              <p className="mt-5 text-base text-muted-foreground leading-relaxed max-w-2xl">
                {exp.description}
              </p>

              <div className="mt-8">
                <div className="flex items-center gap-4 mb-4">
                  <span className="eyebrow text-muted-foreground shrink-0">Selected work</span>
                  <span className="rule flex-1" aria-hidden="true" />
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-0">
                  {exp.achievements.map((achievement, i) => (
                    <li
                      key={i}
                      className="flex items-baseline gap-3.5 py-2.5 border-b border-border/50 text-sm text-muted-foreground leading-relaxed"
                    >
                      <span className="font-mono text-[10px] text-primary/70 tnum shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);
