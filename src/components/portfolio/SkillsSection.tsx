import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { Code, Layers, Workflow, Cloud, Plug, Database, Zap, FileCode, Users, GitBranch, Boxes, Headset } from 'lucide-react';

type CategoryKey = 'all' | 'development' | 'ui' | 'automation' | 'clouds' | 'integrations';

export const SkillsSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('all');

  const categories = [
    {
      id: 'development' as CategoryKey,
      title: 'Development',
      icon: Code,
      gradient: 'from-sky-500 to-cyan-600',
    },
    {
      id: 'ui' as CategoryKey,
      title: 'UI & Components',
      icon: Layers,
      gradient: 'from-blue-500 to-indigo-600',
    },
    {
      id: 'automation' as CategoryKey,
      title: 'Automation',
      icon: Workflow,
      gradient: 'from-violet-500 to-purple-600',
    },
    {
      id: 'clouds' as CategoryKey,
      title: 'Salesforce Clouds',
      icon: Cloud,
      gradient: 'from-cyan-500 to-teal-600',
    },
    {
      id: 'integrations' as CategoryKey,
      title: 'Integrations',
      icon: Plug,
      gradient: 'from-amber-500 to-orange-600',
    },
  ];

  const technologies = [
    { name: 'Apex', icon: Code, categories: ['development'] },
    { name: 'SOQL / SOSL', icon: Database, categories: ['development'] },
    { name: 'Triggers', icon: Zap, categories: ['development'] },
    { name: 'Batch Apex', icon: Layers, categories: ['development'] },
    { name: 'LWC', icon: Boxes, categories: ['ui'] },
    { name: 'Aura', icon: Boxes, categories: ['ui'] },
    { name: 'Visualforce', icon: FileCode, categories: ['ui'] },
    { name: 'Flows', icon: Workflow, categories: ['automation'] },
    { name: 'Process Builder', icon: Workflow, categories: ['automation'] },
    { name: 'Workflow Rules', icon: Workflow, categories: ['automation'] },
    { name: 'Email Templates', icon: FileCode, categories: ['automation'] },
    { name: 'Sales Cloud', icon: Cloud, categories: ['clouds'] },
    { name: 'Service Cloud', icon: Headset, categories: ['clouds'] },
    { name: 'Experience Cloud', icon: Users, categories: ['clouds'] },
    { name: 'REST APIs', icon: Plug, categories: ['integrations'] },
    { name: 'SOAP APIs', icon: Plug, categories: ['integrations'] },
    { name: 'Platform Events', icon: Zap, categories: ['integrations'] },
    { name: 'HubSpot', icon: Plug, categories: ['integrations'] },
    { name: 'Zapier', icon: Plug, categories: ['integrations'] },
    { name: 'Formstack', icon: Plug, categories: ['integrations'] },
    { name: 'Outreach', icon: Plug, categories: ['integrations'] },
    { name: 'Gong', icon: Plug, categories: ['integrations'] },
    { name: 'Zendesk', icon: Plug, categories: ['integrations'] },
    { name: 'JIRA', icon: GitBranch, categories: ['integrations'] },
    { name: 'Calendly', icon: Plug, categories: ['integrations'] },
  ];

  const filteredTechnologies = selectedCategory === 'all'
    ? technologies
    : technologies.filter(tech => tech.categories.includes(selectedCategory));

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <section id="skills" className="py-20 relative ai-bg overflow-hidden">

      <div className="container mx-auto px-4 md:px-6 relative z-10" ref={ref}>
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-block px-4 py-2 border-2 border-primary rounded-lg mb-6">
              <span className="text-primary font-semibold">Skills & Expertise</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Technical <span className="text-primary">Skills</span>
            </h2>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hover or click on a category to explore related tools
            </p>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left: Category Cards */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-4"
            >
              {categories.map((category, index) => {
                const IconComponent = category.icon;
                const isSelected = selectedCategory === category.id;

                return (
                  <motion.button
                    key={category.id}
                    variants={cardVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`group relative p-6 rounded-xl border-2 transition-all duration-300 ${
                      isSelected
                        ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                        : 'border-border bg-card hover:border-primary/50 hover:bg-primary/5'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="flex flex-col items-center text-center space-y-3">
                      <div
                        className={`p-3 rounded-lg bg-gradient-to-br ${category.gradient} transition-transform duration-300 group-hover:scale-110`}
                      >
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-sm font-semibold text-foreground">
                        {category.title}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Right: Technical Proficiency Panel */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="border-2 border-border rounded-xl p-6 md:p-8 bg-card"
            >
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Technical Proficiency
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                Core Salesforce skills across development, automation, and enterprise integrations. Click a category to filter.
              </p>

              {/* Technology Grid — layout animation for smooth filter reflow */}
              <LayoutGroup>
                <div className="grid grid-cols-2 gap-3">
                  <AnimatePresence mode="popLayout">
                    {filteredTechnologies.map((tech, index) => {
                      const TechIcon = tech.icon;

                      return (
                        <motion.div
                          key={tech.name}
                          layout
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{
                            opacity: { duration: 0.2 },
                            scale: { duration: 0.3, type: "spring", stiffness: 300, damping: 25 },
                            layout: { type: "spring", stiffness: 300, damping: 30 },
                          }}
                          className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-colors duration-300 group"
                        >
                          <TechIcon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                          <span className="text-sm font-medium text-foreground">
                            {tech.name}
                          </span>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </LayoutGroup>

              {/* Show all button */}
              {selectedCategory !== 'all' && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={() => setSelectedCategory('all')}
                  className="mt-6 w-full py-2 px-4 rounded-lg border-2 border-primary text-primary font-medium hover:bg-primary/10 transition-all duration-300"
                >
                  Show All Technologies
                </motion.button>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
