import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Smart Tooltip System",
    description: "A highly configurable tooltip library with positioning intelligence, accessibility support, and smooth animations. Built to handle edge cases gracefully.",
    tech: ["React", "TypeScript", "Framer Motion"],
    impact: "Used by 3+ internal products",
    github: "#",
    demo: "#",
    featured: true,
  },
  {
    title: "Dashboard UI Kit",
    description: "Comprehensive component library for data-heavy applications. Features charts, tables, and filters with consistent design language.",
    tech: ["React", "Tailwind CSS", "Recharts"],
    impact: "40% faster development time",
    github: "#",
    demo: "#",
    featured: true,
  },
  {
    title: "Form Builder",
    description: "Drag-and-drop form creation tool with validation, conditional logic, and multi-step support. Focused on developer experience.",
    tech: ["React", "React Hook Form", "Zod"],
    impact: "Reduced form setup by 60%",
    github: "#",
    demo: "#",
    featured: false,
  },
  {
    title: "Code Snippet Manager",
    description: "Personal productivity tool for organizing and sharing code snippets with syntax highlighting and quick search.",
    tech: ["TypeScript", "LocalStorage", "Prism.js"],
    impact: "Daily driver tool",
    github: "#",
    demo: "#",
    featured: false,
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32 bg-secondary/20">
      <div className="container px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Projects</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-4 mb-6">
              Work that I'm proud of
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Selected projects showcasing problem-solving and attention to detail.
            </p>
          </div>

          {/* Projects grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                variant="elevated"
                className="group overflow-hidden"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      {project.featured && (
                        <Badge variant="featured" className="mb-3">Featured</Badge>
                      )}
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">
                        {project.title}
                      </CardTitle>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={project.github}
                        className="p-2 rounded-lg bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
                        aria-label="View source code"
                      >
                        <Github size={18} />
                      </a>
                      <a
                        href={project.demo}
                        className="p-2 rounded-lg bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
                        aria-label="View live demo"
                      >
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                  <CardDescription className="text-base leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-sm text-primary font-medium">
                    ↳ {project.impact}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* View more */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2" size={18} />
                View All on GitHub
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
