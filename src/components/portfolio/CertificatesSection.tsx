import { motion } from "framer-motion";
import { Award, GraduationCap, type LucideIcon } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

/**
 * Credentials — two records, flat.
 *
 * Dropped the pointer-tracked 3D tilt (±10° on a card containing body copy, which
 * is a lot of motion to apply to text someone is reading) and the per-card icon
 * hue. The verification line is the useful part of a certification, so the
 * credential ID and issuer get mono treatment and sit at the top of each record.
 */

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

interface Credential {
  kind: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  skills: string[];
  icon: LucideIcon;
}

const CREDENTIALS: Credential[] = [
  {
    kind: "Certification",
    title: "Salesforce Platform Developer I",
    issuer: "Salesforce",
    date: "2025",
    description:
      "Salesforce's foundational developer certification — validating the skills to build custom applications on the Lightning Platform with Apex, Lightning Web Components and the platform's declarative capabilities.",
    skills: ["Apex", "LWC", "Data Model", "Security & Access"],
    icon: Award,
  },
  {
    kind: "Education",
    title: "BSc Computer Science",
    issuer: "National University of Computer & Emerging Sciences (FAST)",
    date: "2017 — 2021",
    description:
      "Four years of fundamentals — data structures, algorithms, databases and software engineering practice — which is why the Apex I write treats governor limits as an algorithms problem rather than a surprise.",
    skills: ["Data Structures", "Algorithms", "Databases", "Software Engineering"],
    icon: GraduationCap,
  },
];

export const CertificatesSection = () => (
  <section id="certificates" className="relative border-b border-border scroll-mt-20">
    <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-20 md:py-28">
      <SectionHeading
        index="06"
        label="Credentials"
        id="certificates-heading"
        meta="PD1 · BSc CS"
        title={
          <>
            Certified, and <span className="text-primary">schooled</span>
          </>
        }
        lead="The paper behind five years of hands-on work — one Salesforce certification and a computer science degree."
        className="mb-14 md:mb-20"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 max-w-5xl">
        {CREDENTIALS.map((credential, index) => {
          const Icon = credential.icon;
          return (
            <motion.article
              key={credential.title}
              className="panel-interactive group flex flex-col p-6 md:p-7"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: EXPO_OUT }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="eyebrow text-primary shrink-0">{credential.kind}</span>
                <span className="rule flex-1" aria-hidden="true" />
                <span className="eyebrow text-muted-foreground tnum shrink-0">
                  {credential.date}
                </span>
              </div>

              <Icon
                className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors mb-5"
                aria-hidden="true"
              />

              <h3 className="text-xl md:text-2xl font-bold tracking-[-0.02em] text-foreground leading-tight">
                {credential.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{credential.issuer}</p>

              <p className="mt-5 text-sm text-muted-foreground leading-relaxed">
                {credential.description}
              </p>

              <div className="mt-auto pt-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="eyebrow text-muted-foreground shrink-0">Covers</span>
                  <span className="rule flex-1" aria-hidden="true" />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {credential.skills.map((skill) => (
                    <span key={skill} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  </section>
);
