import { Navbar } from "@/components/portfolio/Navbar";
import { HeroSectionNew } from "@/components/portfolio/HeroSectionNew";
import { ImpactSection } from "@/components/portfolio/ImpactSection";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { SkillsSection } from "@/components/portfolio/SkillsSection";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { IntegrationFlowSection } from "@/components/portfolio/IntegrationFlowSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { CertificatesSection } from "@/components/portfolio/CertificatesSection";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { Footer } from "@/components/portfolio/Footer";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";

/**
 * Section order is an argument, not a list of chapters:
 *
 *   hero      — who, in one look
 *   impact    — the numbers, immediately, before any prose earns the right to ask
 *   about     — how the work is done
 *   experience/skills — the credentials behind it
 *   projects  — named clients
 *   systems   — the integration topology, once those client names are familiar
 *   credentials/contact — the close
 *
 * Every band owns its own top hairline and vertical rhythm, so there are no
 * separator components between them. The previous build put an animated
 * three-dot divider between each pair of sections, which added 24rem of nothing
 * to the page and read as filler.
 */
const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <Navbar />

      <main>
        <HeroSectionNew />
        <ImpactSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <IntegrationFlowSection />
        <CertificatesSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
