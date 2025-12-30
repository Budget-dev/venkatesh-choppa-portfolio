import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "TypeScript", "JavaScript", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    title: "State & Data",
    skills: ["Redux", "React Query", "Context API", "REST APIs", "GraphQL"],
  },
  {
    title: "Tools & Testing",
    skills: ["Git", "Vite", "Webpack", "Jest", "React Testing Library", "Figma"],
  },
  {
    title: "Concepts",
    skills: ["Responsive Design", "Accessibility (a11y)", "Performance Optimization", "Component Design"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32 bg-background">
      <div className="container px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Skills</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-4 mb-6">
              Technologies I work with
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A curated toolkit focused on building exceptional user experiences.
            </p>
          </div>

          {/* Skills grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={category.title}
                className="p-6 rounded-xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-card transition-all duration-300"
              >
                <h3 className="text-lg font-semibold text-foreground font-display mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skill}
                      variant="skill"
                      className="animate-fade-up opacity-0"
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
