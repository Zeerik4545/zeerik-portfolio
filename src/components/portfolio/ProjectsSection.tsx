import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useCallback, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, ChevronLeft, ChevronRight, HeartPulse, ShieldCheck, Waves, Lightbulb, Cloud, Code, Workflow, Plug, Layers, Database, Zap, FileCode, Users, GitBranch, Boxes } from "lucide-react";

/* ── Image Gallery (for projects with screenshots) ── */
const ImageGallery = ({ images, title }: { images: string[]; title: string }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const next = (e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); setCurrentIndex((i) => (i + 1) % images.length); };
  const prev = (e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); setCurrentIndex((i) => (i - 1 + images.length) % images.length); };
  const go = (idx: number, e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); setCurrentIndex(idx); };

  return (
    <div className="relative w-full h-52 overflow-hidden group/gallery">
      <img src={images[currentIndex]} alt={`${title} - ${currentIndex + 1}`} className="w-full h-full object-cover object-top transition-transform duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />
      {images.length > 1 && (
        <>
          <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/50 text-white opacity-0 group-hover/gallery:opacity-100 transition-opacity hover:bg-black/70"><ChevronLeft className="w-4 h-4" /></button>
          <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/50 text-white opacity-0 group-hover/gallery:opacity-100 transition-opacity hover:bg-black/70"><ChevronRight className="w-4 h-4" /></button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, i) => (<button key={i} onClick={(e) => go(i, e)} className={`w-2 h-2 rounded-full transition-all ${i === currentIndex ? "bg-white w-4" : "bg-white/50 hover:bg-white/75"}`} />))}
          </div>
        </>
      )}
    </div>
  );
};

/* ── 3D tilt card wrapper ── */
const TiltCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 300, damping: 30 });
  const handleMouse = (e: React.MouseEvent) => { const r = ref.current?.getBoundingClientRect(); if (!r) return; mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); };
  const handleLeave = () => { mx.set(0); my.set(0); };
  return (<motion.div ref={ref} style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} onMouseMove={handleMouse} onMouseLeave={handleLeave} className={className}>{children}</motion.div>);
};

/* ── Tech icon map ── */
const getTechIcon = (tech: string) => {
  const m: Record<string, any> = { "Apex": Code, "SOQL / SOSL": Database, "Triggers": Zap, "Batch Apex": Layers, "LWC": Boxes, "Aura": Boxes, "Visualforce": FileCode, "Flows": Workflow, "Sales Cloud": Cloud, "Experience Cloud": Users, "REST APIs": Plug, "SOAP APIs": Plug, "Platform Events": Zap, "HubSpot": Plug, "Zapier": Plug, "Formstack": Plug, "Shopify": Plug, "Gong": Plug, "Outreach": Plug, "Zendesk": Plug, "JIRA": GitBranch, "Nalpeiron": Plug, "Keygen": Plug };
  return m[tech] || Code;
};

/* ── Project type ── */
interface Project {
  title: string;
  description: string;
  tech: string[];
  category: string;
  icon: any;
  color: string;
  features: string[];
  highlights?: string[];  // "What I did" — detailed contributions, shown when expanded
  images?: string[];
  logo?: string;         // brand logo used as the card header
  logoBg?: string;       // header background matched to the logo's own color
  link?: string;
  gradient: string;      // fallback header gradient for cards without images/logo
}

/* ── Single project card ── */
const ProjectCard = ({ project }: { project: Project }) => {
  const IconComponent = project.icon;
  const hasLink = !!project.link;
  const hasImages = project.images && project.images.length > 0;
  const hasLogo = !!project.logo;
  const [expanded, setExpanded] = useState(false);
  const visibleTech = expanded ? project.tech : project.tech.slice(0, 5);

  return (
    <div className="w-[300px] sm:w-[400px] flex-shrink-0 group" style={{ perspective: 1000 }}>
      <TiltCard className="h-full">
        <Card className="project-card h-full group-hover:shadow-2xl group-hover:shadow-primary/10 flex flex-col hover-glow overflow-hidden transition-shadow duration-300">
          {/* Header — image gallery, brand logo, or gradient fallback */}
          {hasImages ? (
            <ImageGallery images={project.images!} title={project.title} />
          ) : hasLogo ? (
            <div
              className="relative w-full h-44 overflow-hidden flex items-center justify-center"
              style={{ backgroundColor: project.logoBg }}
            >
              <img
                src={project.logo}
                alt={`${project.title} logo`}
                className="max-w-[70%] max-h-[65%] object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ) : (
            <div className={`relative w-full h-52 overflow-hidden flex items-center justify-center ${project.gradient}`}>
              <IconComponent className="w-16 h-16 text-white/30" />
              <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />
            </div>
          )}

          <CardHeader className="pb-3 flex-shrink-0">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-card border border-border/50 ${project.color}`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                <Badge variant="outline" className="bg-primary/10 border-primary/30 text-primary text-xs">
                  {project.category}
                </Badge>
              </div>
              {hasLink && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg hover:bg-primary/10 transition-colors">
                  <ExternalLink className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                </a>
              )}
            </div>
            <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
              {project.title}
            </CardTitle>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col space-y-4">
            <div>
              <CardDescription className={`text-muted-foreground leading-relaxed text-sm ${expanded ? "" : "line-clamp-3"}`}>
                {project.description}
              </CardDescription>
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); setExpanded((v) => !v); }}
                className="mt-1 text-xs font-semibold text-primary hover:underline"
              >
                {expanded ? "View less" : "View more"}
              </button>
            </div>

            {expanded && project.highlights && project.highlights.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-foreground">What I did:</h4>
                <ul className="space-y-1.5">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-foreground">Key Features:</h4>
              <div className="flex flex-wrap gap-1.5">
                {project.features.map((f) => (
                  <Badge key={f} variant="secondary" className="text-xs bg-secondary/50 text-secondary-foreground border-border/50 px-2 py-0.5">{f}</Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2 mt-auto">
              <h4 className="text-xs font-semibold text-foreground">Tech Stack:</h4>
              <div className="flex flex-wrap gap-1.5">
                {visibleTech.map((t) => {
                  const TI = getTechIcon(t);
                  return (<div key={t} className="flex items-center gap-1 px-2 py-1 rounded-md bg-card/50 border border-border/30 hover:border-primary/50 transition-colors"><TI className="w-3 h-3" /><span className="text-xs text-muted-foreground">{t}</span></div>);
                })}
                {!expanded && project.tech.length > 5 && (
                  <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); setExpanded(true); }} className="flex items-center px-2 py-1 rounded-md bg-card/50 border border-border/30 hover:border-primary/50 transition-colors"><span className="text-xs text-muted-foreground">+{project.tech.length - 5}</span></button>
                )}
              </div>
            </div>

            {hasLink && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-4">
                <Button className="w-full" variant="outline">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Project
                </Button>
              </a>
            )}
          </CardContent>
        </Card>
      </TiltCard>
    </div>
  );
};

/* ════════════════════════════════════════════════════════════
   PROJECTS SECTION — infinite horizontal marquee
   ════════════════════════════════════════════════════════════ */

export const ProjectsSection = () => {
  const ref = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  // Parallax background
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const orbY1 = useTransform(scrollYProgress, [0, 1], [120, -100]);
  const orbY2 = useTransform(scrollYProgress, [0, 1], [80, -140]);
  const orbY3 = useTransform(scrollYProgress, [0, 1], [150, -70]);
  const floatX = useTransform(scrollYProgress, [0, 1], [-25, 25]);

  // ── All projects (unified, no categories) ──
  const projects: Project[] = [
    {
      title: "Avetta",
      description: "Global supply chain risk & compliance platform helping enterprises manage contractor and supplier compliance, qualifications, and workplace safety across multiple industries.",
      tech: ["Apex", "LWC", "Flows", "REST APIs", "Experience Cloud"],
      category: "Compliance / Enterprise",
      icon: ShieldCheck,
      color: "text-sky-600",
      features: ["Compliance Automation", "LWC Development", "REST Integrations", "Agile Delivery"],
      highlights: [
        "Developed Apex classes, Lightning Web Components (LWC), and Flows to deliver new product features and enhancements",
        "Built and maintained compliance-related functionality to help contractors and suppliers meet business and regulatory requirements",
        "Developed and enhanced Experience Cloud components to improve the experience for external users",
        "Integrated external systems using REST APIs and implemented custom business logic for enterprise-scale processes",
        "Collaborated with cross-functional teams in an Agile environment — design discussions, code reviews, and production deployments",
      ],
      logo: "/projects/avetta.jpeg",
      logoBg: "#10231f",
      gradient: "bg-gradient-to-br from-sky-500 to-cyan-600",
    },
    {
      title: "LUKE",
      description: "U.S.-based healthcare staffing company providing medical professionals to government agencies like the DoD and VA, specializing in large-scale defense and public health contracts.",
      tech: ["Experience Cloud", "Apex", "LWC", "Formstack", "Flows"],
      category: "Healthcare / Experience Cloud",
      icon: HeartPulse,
      color: "text-rose-500",
      features: ["Applicant Onboarding", "Document Management", "Formstack Integration", "40% Faster Intake"],
      highlights: [
        "Worked extensively on Experience Cloud, building both backend and frontend logic to streamline applicant onboarding",
        "Designed a custom applicant interface, reducing document collection time by 40%",
        "Integrated Formstack for automated submission and tracking, improving processing efficiency by 35%",
        "Developed a centralized document management area, increasing recruitment team productivity by 30%",
      ],
      logo: "/projects/luke-white.png",
      logoBg: "#16233d",
      gradient: "bg-gradient-to-br from-rose-500 to-pink-600",
    },
    {
      title: "ITpipes",
      description: "U.S. software company focused on pipeline inspection management for water and wastewater systems, helping municipalities with proactive infrastructure maintenance.",
      tech: ["Sales Cloud", "Apex", "Flows", "REST APIs", "Gong", "Outreach", "Zendesk", "JIRA", "Nalpeiron", "Keygen"],
      category: "Sales Cloud / Utilities",
      icon: Waves,
      color: "text-emerald-500",
      features: ["Sales Cloud Build", "Gong & Outreach APIs", "Zendesk & Jira", "Custom Automation"],
      highlights: [
        "Built a new Sales Cloud environment from the ground up, integrating APIs with Gong, Outreach, Zendesk, Jira, and Nalpeiron",
        "Managed both admin and dev duties, delivering tailored features to meet business needs",
        "Created custom automation using Flows and Apex to streamline sales processes",
        "Collaborated with cross-functional teams to gather requirements and ensure a smooth rollout",
      ],
      logo: "/projects/itpipes.png",
      logoBg: "#ffffff",
      gradient: "bg-gradient-to-br from-emerald-500 to-teal-600",
    },
    {
      title: "NEONMONKI",
      description: "Personalized LED neon sign brand for weddings, events, and business branding. Led the end-to-end Salesforce org implementation covering admin, custom development, and e-commerce sync.",
      tech: ["Apex", "Aura", "Flows", "Visualforce", "Shopify", "Zapier"],
      category: "Retail / Full Org",
      icon: Lightbulb,
      color: "text-violet-500",
      features: ["End-to-End Org Setup", "Shopify + Zapier Sync", "Reports & Dashboards", "Multilingual Templates"],
      highlights: [
        "Led the end-to-end Salesforce org implementation, handling both administration and custom development",
        "Designed the Salesforce data model, security model, automation, and user access",
        "Integrated Shopify with Salesforce using Zapier to automate order synchronization and business workflows",
        "Developed custom solutions using Apex, Aura Components, Flows, Visualforce PDFs, and multilingual email templates",
        "Built reports and dashboards to provide business insights and improve operational visibility",
        "Managed user onboarding, permissions, deployments, and ongoing production support",
        "Collaborated directly with stakeholders to gather requirements and deliver tailored solutions",
      ],
      logo: "/projects/neonmonki.png",
      logoBg: "#dcff26",
      gradient: "bg-gradient-to-br from-violet-500 to-fuchsia-600",
    },
  ];

  // ── Scroll-based marquee (no CSS animation — full JS control) ──
  const CARD_WIDTH = 432; // 400px card + 32px gap
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const autoScrollSpeed = 0.8; // px per frame (~48px/s at 60fps)

  // Auto-scroll loop
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let raf: number;

    const tick = () => {
      if (!isPaused) {
        el.scrollLeft += autoScrollSpeed;
        // Seamless wrap: jump back when past the first copy
        const half = el.scrollWidth / 2;
        if (el.scrollLeft >= half) el.scrollLeft -= half;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPaused]);

  // Arrow click — smooth native scroll by one card
  const scrollByCard = useCallback((direction: 1 | -1) => {
    const el = containerRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;

    // If going left near the start, jump to the duplicate half first
    if (direction === -1 && el.scrollLeft < CARD_WIDTH) {
      el.scrollLeft += half;
    }

    el.scrollBy({ left: direction * CARD_WIDTH, behavior: "smooth" });
  }, []);

  return (
    <section id="projects" className="py-16 ai-bg relative overflow-hidden" ref={sectionRef}>
      {/* Parallax background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div className="absolute -top-10 right-[10%] w-80 h-80 bg-primary/4 rounded-full blur-3xl will-change-transform" style={{ y: orbY1, x: floatX }} />
        <motion.div className="absolute bottom-10 -left-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl will-change-transform" style={{ y: orbY2 }} />
        <motion.div className="absolute top-1/3 left-[60%] w-48 h-48 bg-primary/3 rounded-full blur-2xl will-change-transform" style={{ y: orbY3 }} />
        <motion.div className="absolute top-[12%] left-[8%] w-2 h-2 rounded-full bg-accent/20 will-change-transform" style={{ y: orbY2 }} />
        <motion.div className="absolute bottom-[15%] right-[6%] w-1.5 h-1.5 rounded-full bg-primary/25 will-change-transform" style={{ y: orbY1 }} />
      </div>

      {/* Section header */}
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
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
            A selection of<span className="text-shimmer"> Client Projects</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Enterprise Salesforce solutions spanning Sales Cloud, Experience Cloud, and complex integrations
          </p>
        </motion.div>
      </div>

      {/* ── Infinite scroll carousel with arrow controls ── */}
      <div
        className="relative w-full group/carousel"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Left arrow */}
        <button
          onClick={() => scrollByCard(-1)}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-card/90 backdrop-blur-sm border border-border/50 shadow-lg shadow-black/10 flex items-center justify-center text-foreground hover:bg-primary hover:text-white hover:border-primary hover:shadow-primary/25 transition-all duration-300 opacity-0 group-hover/carousel:opacity-100"
          aria-label="Previous project"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Right arrow */}
        <button
          onClick={() => scrollByCard(1)}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-card/90 backdrop-blur-sm border border-border/50 shadow-lg shadow-black/10 flex items-center justify-center text-foreground hover:bg-primary hover:text-white hover:border-primary hover:shadow-primary/25 transition-all duration-300 opacity-0 group-hover/carousel:opacity-100"
          aria-label="Next project"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Edge fade masks */}
        <div
          className="relative w-full"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 4%, black 96%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 4%, black 96%, transparent)",
          }}
        >
          <div
            ref={containerRef}
            className="flex gap-8 overflow-x-auto marquee-scroll-container"
          >
            {/* Render cards twice for seamless loop */}
            {[...projects, ...projects].map((project, i) => (
              <ProjectCard key={`${project.title}-${i}`} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
