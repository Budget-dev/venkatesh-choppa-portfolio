import { Badge } from "@/components/ui/badge";
import { Code, Database, Wrench, Brain } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code,
    skills: ["React", "TypeScript", "JavaScript", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    title: "State & Data",
    icon: Database,
    skills: ["Redux", "React Query", "Context API", "REST APIs", "GraphQL"],
  },
  {
    title: "Tools & Testing",
    icon: Wrench,
    skills: ["Git", "Vite", "Webpack", "Jest", "React Testing Library", "Figma"],
  },
  {
    title: "Concepts",
    icon: Brain,
    skills: ["Responsive Design", "Accessibility (a11y)", "Performance Optimization", "Component Design"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-36 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/3 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      
      <div className="container px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-20">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4">Skills</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6">
              Technologies
              <br />
              <span className="text-gradient">I work with</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A curated toolkit focused on building exceptional user experiences.
            </p>
          </div>

          {/* Skills grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={category.title}
                className="p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-card hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                    <category.icon className="text-primary" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground font-display">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skill}
                      variant="skill"
                      className="animate-fade-up opacity-0 hover:scale-105 hover:shadow-md transition-all duration-200"
                      style={{
                        animationDelay: `${categoryIndex * 0.1 + skillIndex * 0.05}s`,
                        animationFillMode: "forwards",
                      }}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
