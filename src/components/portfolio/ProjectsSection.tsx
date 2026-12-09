import { motion, useTransform, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, ChevronLeft, ChevronRight, HeartPulse, ShieldCheck, Waves, Lightbulb, Cloud, Code, Workflow, Plug, Layers, Database, Zap, FileCode, Users, GitBranch, Boxes, MousePointerClick, ClipboardList, Globe, Rocket } from "lucide-react";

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
  // Pointer-driven rotation is applied through `style`, not an animation, so it
  // has to check the preference itself rather than relying on MotionConfig.
  const shouldReduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], shouldReduce ? [0, 0] : [6, -6]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], shouldReduce ? [0, 0] : [-6, 6]), { stiffness: 300, damping: 30 });
  const handleMouse = (e: React.MouseEvent) => { if (shouldReduce) return; const r = ref.current?.getBoundingClientRect(); if (!r) return; mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); };
  const handleLeave = () => { mx.set(0); my.set(0); };
  return (<motion.div ref={ref} style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} onMouseMove={handleMouse} onMouseLeave={handleLeave} className={className}>{children}</motion.div>);
};

/* ── Tech icon map ── */
const getTechIcon = (tech: string) => {
  const m: Record<string, any> = { "Apex": Code, "SOQL / SOSL": Database, "Triggers": Zap, "Batch Apex": Layers, "LWC": Boxes, "Aura": Boxes, "Visualforce": FileCode, "Flows": Workflow, "Sales Cloud": Cloud, "Experience Cloud": Users, "REST APIs": Plug, "SOAP APIs": Plug, "Platform Events": Zap, "HubSpot": Plug, "Zapier": Plug, "Formstack": Plug, "Shopify": Plug, "Gong": Plug, "Outreach": Plug, "Zendesk": Plug, "JIRA": GitBranch, "Nalpeiron": Plug, "Keygen": Plug, "GitLab CI/CD": GitBranch, "Salesforce CLI": Rocket, "Sandboxes": Layers, "Salesforce Sites": Globe, "LWR Site": Users };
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
    <div className="w-full h-full group" style={{ perspective: 1000 }}>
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
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  // Auto-scroll state lives in refs so the rAF loop never re-renders the section.
  const hoverRef = useRef(false);        // pointer over the track
  const focusRef = useRef(false);        // keyboard focus inside the track
  const holdUntilRef = useRef(0);        // timestamp: paused after touch / arrow click
  const posRef = useRef(0);              // float scroll position (scrollLeft rounds)

  const AUTO_SPEED = 40;                 // px per second
  const GAP = 32;                        // matches gap-8

  /* The list is rendered twice. Once the track has scrolled past the first copy
     it jumps back by exactly one copy's width, which looks identical — so the
     carousel loops forever without a visible reset. */
  useEffect(() => {
    if (reduceMotion) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const track = trackRef.current;
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (track) {
        const half = track.scrollWidth / 2;
        const paused = hoverRef.current || focusRef.current || now < holdUntilRef.current;
        if (paused) {
          posRef.current = track.scrollLeft;           // stay in sync with manual scrolling
        } else {
          if (Math.abs(track.scrollLeft - posRef.current) > 2) posRef.current = track.scrollLeft;
          posRef.current += AUTO_SPEED * dt;
          if (posRef.current >= half) posRef.current -= half;
          track.scrollLeft = posRef.current;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduceMotion]);

  // Arrow buttons: move one card, pausing auto-scroll so it doesn't fight the smooth scroll.
  const scrollByCard = (dir: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const step = card.offsetWidth + GAP;
    const half = track.scrollWidth / 2;
    if (dir === -1 && track.scrollLeft < step) track.scrollLeft += half;   // wrap backwards
    if (dir === 1 && track.scrollLeft + step >= half * 2 - track.clientWidth) track.scrollLeft -= half;
    holdUntilRef.current = performance.now() + 1500;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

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
    {
      title: "Salesforce CI/CD Pipeline",
      description: "Set up GitLab and a multi-stage deployment pipeline for a client's Salesforce org. Work moves from a feature branch to a merge request into dev, then is promoted through Dev, UAT and Staging sandboxes before it reaches Production.",
      tech: ["GitLab CI/CD", "Salesforce CLI", "Sandboxes", "Apex"],
      category: "DevOps / Confidential Client",
      icon: GitBranch,
      color: "text-orange-500",
      features: ["Branching Strategy", "Merge Request Flow", "Dev → UAT → Staging → Prod", "Automated Deploys"],
      highlights: [
        "Set up the client's GitLab repository and branching strategy for Salesforce metadata",
        "Built the CI/CD pipeline: a merge request into the dev branch deploys automatically to the Dev sandbox",
        "Configured promotion through UAT and Staging sandboxes before release to Production",
        "Gave the team a repeatable, version-controlled release process in place of manual change sets",
      ],
      gradient: "bg-gradient-to-br from-orange-500 to-amber-600",
    },
    {
      title: "Email Click Tracking",
      description: "Salesforce email click tracking built on a public Site, a Visualforce page and Apex. It logs every Contact's click by email template and redirects them to the right destination, giving the business a historical record of email engagement.",
      tech: ["Salesforce Sites", "Visualforce", "Apex"],
      category: "Marketing / Confidential Client",
      icon: MousePointerClick,
      color: "text-blue-500",
      features: ["Per-Contact Click Logging", "Template-Level Tracking", "Smart Redirects", "Engagement History"],
      highlights: [
        "Exposed a Visualforce page through a public Salesforce Site to receive tracked links from outgoing emails",
        "Wrote Apex to log each click against the Contact and the email template it came from",
        "Redirected every click to the correct destination with no visible delay for the recipient",
        "Gave the business a historical record of email engagement inside Salesforce",
      ],
      gradient: "bg-gradient-to-br from-blue-500 to-indigo-600",
    },
    {
      title: "Customer Survey Platform",
      description: "Custom customer survey solution built on an Experience Cloud LWR site, Lightning Web Components and Apex. Each Contact gets a secure personal survey link, sent automatically or from a Send Survey button, and their responses are saved back on the Contact record.",
      tech: ["Experience Cloud", "LWR Site", "LWC", "Apex"],
      category: "Experience Cloud / Confidential Client",
      icon: ClipboardList,
      color: "text-teal-500",
      features: ["Secure Personal Links", "Send Survey Button", "Automated Sends", "Responses on Contact"],
      highlights: [
        "Built the survey experience on an Experience Cloud LWR site using Lightning Web Components",
        "Generated a secure, personal survey link for each Contact",
        "Supported both automatic sends and an on-demand Send Survey button",
        "Saved responses back to the Contact record, giving the business full control over survey design and a complete feedback history",
      ],
      gradient: "bg-gradient-to-br from-teal-500 to-emerald-600",
    },
  ];

  return (
    <section id="projects" className="py-16 ai-bg relative overflow-hidden">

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

      {/* ── Project carousel ──
          Auto-scrolls right to left in a seamless loop. Hovering (or focusing) the
          cards pauses it; touching it pauses for a few seconds so a phone user can
          read and swipe. Arrow buttons step one card at a time. Users who ask the
          OS for reduced motion get a plain swipeable row with no auto-scroll. */}
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex justify-end gap-2 mb-4">
          <Button variant="outline" size="icon" aria-label="Previous projects" onClick={() => scrollByCard(-1)}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" aria-label="Next projects" onClick={() => scrollByCard(1)}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
        <div
          ref={trackRef}
          onMouseEnter={() => { hoverRef.current = true; }}
          onMouseLeave={() => { hoverRef.current = false; }}
          onFocus={() => { focusRef.current = true; }}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) focusRef.current = false; }}
          onTouchStart={() => { holdUntilRef.current = Infinity; }}
          onTouchEnd={() => { holdUntilRef.current = performance.now() + 4000; }}
          className="flex gap-8 overflow-x-auto py-4 -mx-4 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {[0, 1].map((copy) =>
            projects.map((project, i) => (
              <motion.div
                key={`${project.title}-${copy}`}
                aria-hidden={copy === 1 || undefined}
                className="flex-shrink-0 w-[85vw] sm:w-[420px]"
                initial={{ opacity: 0, scale: 0.94, y: 24 }}
                animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{
                  duration: 0.45,
                  delay: 0.15 + i * 0.08,
                  ease: [0.34, 1.56, 0.64, 1], // back.out(1.4)
                }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};
