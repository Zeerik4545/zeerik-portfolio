import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  MapPin,
  Cloud,
  Workflow,
  Code,
  Target,
  Users,
  LucideIcon,
} from "lucide-react";

interface Experience {
  title: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  icon: LucideIcon;
  color: string;
  bgGradient: string;
  logo?: string;          // company logo shown in place of the icon
  logoBg?: string;        // tile colour behind the logo (default white)
  category: string;
}

/**
 * Premium sticky-stacking card with 3D recession.
 * Each card pins in place, then recedes (scale + dim + tilt + blur)
 * as the next card slides up to cover it.
 */
const StackingExperienceCard = ({
  experience,
  index,
  total,
}: {
  experience: Experience;
  index: number;
  total: number;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isLastCard = index === total - 1;

  // Sticky-stacking only makes sense on larger screens where cards fit in the
  // scroll window; on mobile, cards are taller than 50vh and would overlap.
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.matchMedia("(min-width: 768px)").matches : true
  );
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // --- Stacking transforms (applied when next card covers this one) ---
  // Deeper scale recession for dramatic depth
  const scale = useTransform(
    scrollYProgress,
    [0, 0.35, 1],
    isLastCard ? [1, 1, 1] : [1, 1, 0.88]
  );
  // Fade to near-invisible when fully behind
  const cardOpacity = useTransform(
    scrollYProgress,
    [0, 0.4, 1],
    isLastCard ? [1, 1, 1] : [1, 1, 0.25]
  );
  // Subtle 3D tilt — card tilts away as it recedes
  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    isLastCard ? [0, 0, 0] : [0, 0, -3]
  );
  // Slight Y push — covered cards shift up a touch
  const translateY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    isLastCard ? [0, 0, 0] : [0, 0, -8]
  );
  // Shadow deepens on active card, flattens on covered cards
  const shadowOpacity = useTransform(
    scrollYProgress,
    [0, 0.4, 1],
    isLastCard ? [1, 1, 1] : [1, 1, 0]
  );

  const IconComponent = experience.icon;

  // Sticky offset — each card pins slightly lower, revealing a sliver of the card behind
  const stickyTop = 88 + index * 32;

  return (
    <div
      ref={containerRef}
      style={{ height: isDesktop && !isLastCard ? "50vh" : "auto" }}
      className={isDesktop ? "relative" : "relative mb-8"}
    >
      <motion.div
        style={
          isDesktop
            ? {
                position: "sticky",
                top: `${stickyTop}px`,
                scale,
                opacity: cardOpacity,
                rotateX,
                y: translateY,
                transformOrigin: "top center",
                zIndex: index + 1,
                perspective: 1200,
              }
            : { position: "relative" }
        }
        className="will-change-transform"
      >
        {/* ── Step indicator row ── */}
        <div className="flex items-center gap-3 mb-3 px-1">
          {/* Numbered pill */}
          <div
            className="relative w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-white shadow-lg"
            style={{
              background: `linear-gradient(135deg, ${experience.bgGradient})`,
              boxShadow: `0 4px 14px ${experience.bgGradient.split(",")[0].replace("linear-gradient(135deg, ", "")}40`,
            }}
          >
            <span className="relative z-10">0{index + 1}</span>
          </div>
          {/* Period + category */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-muted-foreground tracking-widest uppercase">
              {experience.period}
            </span>
            <Badge
              variant="outline"
              className="bg-primary/5 border-primary/20 text-primary text-[10px] font-semibold px-2 py-0"
            >
              {experience.category}
            </Badge>
          </div>
        </div>

        {/* ── Glass Card ── */}
        <motion.div
          style={{
            // Dynamic shadow — fades as card gets covered
            boxShadow: useTransform(
              shadowOpacity,
              (v) =>
                `0 20px 50px -12px rgba(14, 165, 233, ${0.12 * v}), 0 8px 20px -8px rgba(0, 0, 0, ${0.08 * v}), 0 0 0 1px rgba(14, 165, 233, ${0.08 * v})`
            ),
          }}
          whileHover={{
            y: -4,
            transition: { type: "spring", stiffness: 400, damping: 25 },
          }}
          className="group relative rounded-2xl overflow-hidden cursor-default"
        >
          {/* Glass background */}
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: "hsl(var(--card) / 0.85)",
              backdropFilter: "blur(20px) saturate(180%)",
              WebkitBackdropFilter: "blur(20px) saturate(180%)",
            }}
          />

          {/* Subtle top-edge gradient accent */}
          <div
            className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
            style={{
              background: `linear-gradient(90deg, transparent, ${experience.bgGradient.split(",")[0].replace("linear-gradient(135deg, ", "")}, transparent)`,
              opacity: 0.6,
            }}
          />

          {/* Left accent bar */}
          <div
            className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
            style={{
              background: `linear-gradient(180deg, ${experience.bgGradient})`,
            }}
          />

          {/* Card content */}
          <div className="relative z-10 p-6 md:p-8">
            {/* Header row */}
            <div className="flex flex-col md:flex-row md:items-start gap-4 mb-5">
              {/* Company logo (white tile, like LinkedIn), falling back to the icon */}
              {experience.logo ? (
                <div
                  className="w-12 h-12 rounded-xl border border-border/50 shrink-0 p-1.5 flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: experience.logoBg ?? "#ffffff" }}
                >
                  <img src={experience.logo} alt={`${experience.company} logo`} className="w-full h-full object-contain" />
                </div>
              ) : (
                <div
                  className={`p-2.5 rounded-xl border ${experience.color} shrink-0 transition-transform duration-300 group-hover:scale-110`}
                  style={{
                    background: `linear-gradient(135deg, ${experience.bgGradient.split(",")[0].replace("linear-gradient(135deg, ", "")}08, ${experience.bgGradient.split(",")[0].replace("linear-gradient(135deg, ", "")}15)`,
                    borderColor: `${experience.bgGradient.split(",")[0].replace("linear-gradient(135deg, ", "")}25`,
                  }}
                >
                  <IconComponent className="w-5 h-5" />
                </div>
              )}
              {/* Title block */}
              <div className="flex-1 min-w-0">
                <h3 className="text-lg md:text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 mb-1 tracking-tight">
                  {experience.title}
                </h3>
                <p className="text-sm text-muted-foreground font-medium">
                  {experience.company}
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-muted-foreground/70">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{experience.period}</span>
                  </div>
                  <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{experience.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed text-sm mb-5">
              {experience.description}
            </p>

            {/* Achievements */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-foreground/80 flex items-center gap-2 uppercase tracking-wider">
                <Target className="w-3 h-3 text-primary" />
                Key Achievements
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5">
                {experience.achievements.map((achievement, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed"
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${experience.bgGradient})`,
                      }}
                    />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const experiences: Experience[] = [
    {
      title: "Team Lead - Salesforce",
      company: "Burnt Brains",
      logo: "/experience/burnt-brains.webp",
      logoBg: "#000000",
      period: "Jul 2026 - Present",
      location: "Lahore, Pakistan",
      description:
        "Leading the architecture, design and delivery of enterprise-scale Salesforce solutions, and mentoring the development team that builds them.",
      achievements: [
        "Directed end-to-end architecture using Platform Events, Flow Orchestration and Business Rules Engine (BRE)",
        "Led and mentored developers, setting code review standards and best practices for Apex, LWC and system architecture",
        "Drove complex third-party integrations, including data synchronization pipelines with Snowflake",
        "Built email click tracking on a public Site with Visualforce and Apex, logging every Contact's click by email template",
        "Built a customer survey solution on an Experience Cloud LWR site with LWC and Apex, saving responses to the Contact",
        "Partnered with stakeholders to turn complex requirements into scalable technical blueprints delivered on time",
        "Reduced technical debt and improved platform performance, security and user adoption",
      ],
      icon: Users,
      color: "text-orange-500",
      bgGradient: "#f59e0b, #ea580c",
      category: "Technical Leadership",
    },
    {
      title: "Senior Salesforce Developer",
      company: "Burnt Brains",
      logo: "/experience/burnt-brains.webp",
      logoBg: "#000000",
      period: "Oct 2022 - Jun 2026",
      location: "Lahore, Pakistan",
      description:
        "Delivering custom Salesforce solutions across Experience Cloud and Sales Cloud — from applicant portals and document management to complex third-party integrations and automation.",
      achievements: [
        "Built custom Experience Cloud applicant portals with upload, review, approval and resubmission flows",
        "Developed LWC, Aura, Visualforce, Apex triggers and Batch Apex for complex business processes",
        "Integrated Salesforce with Formstack, 6sense, Outreach, HubSpot, Jira and Keygen via custom APIs",
        "Automated processes with triggers, batch classes, flows, email templates and workflow rules",
        "Migrated legacy Process Builders to Flows for improved efficiency and maintainability",
        "Designed dynamic Visualforce pages and configured layouts for effective client communication",
      ],
      icon: Cloud,
      color: "text-cyan-600",
      bgGradient: "#0ea5e9, #06b6d4",
      category: "Salesforce Development",
    },
    {
      title: "Salesforce Developer",
      company: "Sintov",
      logo: "/experience/sintov.svg",
      period: "Sep 2021 - Sep 2022",
      location: "Lahore, Pakistan",
      description:
        "Designed and implemented custom Experience Cloud and Sales Cloud solutions, focusing on user experience, automation, integrations and backend process optimization.",
      achievements: [
        "Managed both administrative and development tasks, addressing daily client requirements",
        "Developed and optimized triggers, batch classes, flows, email templates and workflow rules",
        "Migrated Process Builders to Flows, improving efficiency and scalability",
        "Integrated Salesforce with HubSpot, Propensity, Calendly and Bombora",
        "Built a Visualforce page with dynamic filters and search to display account data on a public website",
        "Configured page layouts and client communication through email alerts and automated workflows",
      ],
      icon: Code,
      color: "text-violet-600",
      bgGradient: "#8b5cf6, #7c3aed",
      category: "Salesforce Development",
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 ai-bg relative">

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            className="flex items-center justify-center gap-3 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Cloud className="w-8 h-8 text-primary" />
            <Code className="w-8 h-8 text-accent" />
            <Workflow className="w-8 h-8 text-primary" />
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Professional <span className="text-primary">journey</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Building scalable Salesforce solutions through clean code and thoughtful integrations
          </p>
        </motion.div>

        {/* Stacking Cards */}
        <div className="max-w-4xl mx-auto">
          {experiences.map((experience, index) => (
            <StackingExperienceCard
              key={experience.title + experience.company}
              experience={experience}
              index={index}
              total={experiences.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
