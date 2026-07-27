import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { SectionHeading } from "./SectionHeading";

/**
 * About — prose beside a capability index.
 *
 * The old version paired three bio paragraphs with a card of ten icon rows and
 * four animated counters. The counters duplicated the hero and the Impact strip
 * (three separate places claiming "5+ years"), and ten coloured icons in a
 * column is a list pretending to be a graphic. Here the capabilities are a
 * numbered index — the thing they actually are — and the space the counters took
 * goes to three working principles, which say something the numbers can't.
 */

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

const CAPABILITIES = [
  "Apex — triggers, batch, queueable",
  "Lightning Web Components",
  "Flows & declarative automation",
  "Sales Cloud",
  "Service Cloud",
  "Experience Cloud",
  "REST & SOAP integrations",
  "Platform Events",
  "Data modelling & sharing",
  "Visualforce & Aura",
];

const PRINCIPLES: [string, string][] = [
  [
    "Declarative first",
    "Flow until it stops being the right tool. Apex is a decision, not a default — the next admin has to maintain what I leave behind.",
  ],
  [
    "Bulkified by default",
    "Every trigger and batch class is written for 200 records because production will eventually send 200 records.",
  ],
  [
    "Integrations are contracts",
    "Named credentials, retry paths, and error surfacing built in from the start, not bolted on after the first silent failure.",
  ],
];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section id="about" className="relative border-b border-border scroll-mt-20">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28" ref={ref}>
        <SectionHeading
          index="01"
          label="About"
          id="about-heading"
          meta="Senior Salesforce Developer"
          title={
            <>
              Enterprise Salesforce, <span className="text-primary">end to end</span>
            </>
          }
          lead="Five years building and maintaining orgs where the interesting problems are never in a single object — they're in how six systems agree on the same record."
          className="mb-14 md:mb-20"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* ── Prose ── */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: EXPO_OUT }}
          >
            <p className="text-lg md:text-xl text-foreground leading-relaxed">
              I work across the full Salesforce development stack — Apex, LWC,
              Aura, Visualforce, Flows, Batch Apex and triggers — with the weight
              of my time going to{" "}
              <span className="text-primary font-medium">integrations</span>.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              That means inbound and outbound both: REST and SOAP services,
              Platform Events, third-party connectors, and exposing Salesforce as
              an API provider so external systems can reach platform data and
              business logic through endpoints I control rather than through a
              spreadsheet someone emails weekly.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              On the delivery side I've been the only developer on an org and one
              of many on an enterprise product team — building Experience Cloud
              portals for external users, migrating legacy Process Builders to
              Flows, and standing up a Sales Cloud environment from an empty org
              through to six live integrations.
            </p>

            {/* Principles */}
            <div className="pt-6 space-y-0 border-t border-border">
              {PRINCIPLES.map(([title, body], i) => (
                <motion.div
                  key={title}
                  className="flex gap-4 md:gap-6 py-5 border-b border-border last:border-0"
                  initial={{ opacity: 0, y: 12 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.25 + i * 0.08, ease: EXPO_OUT }}
                >
                  <span className="eyebrow text-primary pt-1 shrink-0 tnum">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-foreground mb-1.5">{title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-prose">
                      {body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── Capability index ── */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.18, ease: EXPO_OUT }}
          >
            <div className="panel lg:sticky lg:top-24">
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
                <span className="eyebrow text-foreground">Core expertise</span>
                <span className="eyebrow text-muted-foreground tnum">
                  {CAPABILITIES.length}
                </span>
              </div>
              <ul>
                {CAPABILITIES.map((item, i) => (
                  <motion.li
                    key={item}
                    className="group flex items-baseline gap-4 px-5 py-3 border-b border-border/60 last:border-0 hover:bg-secondary/40 transition-colors"
                    initial={{ opacity: 0, x: 12 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.35, delay: 0.25 + i * 0.035 }}
                  >
                    <span className="font-mono text-[10px] text-muted-foreground/70 tnum shrink-0 group-hover:text-primary transition-colors">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm text-foreground">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
