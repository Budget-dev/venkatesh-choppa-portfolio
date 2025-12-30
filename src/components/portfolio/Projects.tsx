import { ExternalLink, Github, Zap, Shield, Globe, Users, BookOpen, Briefcase, GraduationCap, Lock, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "iSharePro",
    subtitle: "Peer-to-Peer File Sharing Platform",
    description: "High-speed peer-to-peer file sharing web app using WebRTC. Transfer files instantly between devices without cloud storage, accounts, or uploads. Direct peer transfers ensure privacy, speed, and simplicity.",
    features: [
      { icon: Zap, text: "Real-time P2P transfer via WebRTC" },
      { icon: Shield, text: "No login, no cloud, no data retention" },
      { icon: Globe, text: "Secure local & global sharing" },
      { icon: Users, text: "Clean Send/Receive user flow" },
    ],
    tech: ["JavaScript", "PeerJS", "WebRTC", "Firebase Hosting", "HTML/CSS"],
    demo: "https://ishare-pro.web.app/",
    github: "#",
    featured: true,
    gradient: "from-blue-500/20 to-cyan-500/20",
    accentColor: "text-blue-400",
  },
  {
    title: "ibommaedu.online",
    subtitle: "Cybersecurity & Job Learning Platform",
    description: "Educational platform focused on ethical hacking and cybersecurity. Provides curated learning resources, job postings, and structured classes for aspiring security professionals with emphasis on legal practices.",
    features: [
      { icon: BookOpen, text: "Ethical hacking learning library" },
      { icon: Shield, text: "Cybersecurity resources & docs" },
      { icon: Briefcase, text: "Security-focused job postings" },
      { icon: GraduationCap, text: "Structured learning paths" },
    ],
    tech: ["JavaScript", "HTML/CSS", "Web Hosting", "Content Architecture"],
    demo: "https://ibommaedu.online",
    github: "#",
    featured: true,
    gradient: "from-emerald-500/20 to-green-500/20",
    accentColor: "text-emerald-400",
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
              Real-World Projects
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Production applications showcasing full-stack development, modern architecture, and user-centric design.
            </p>
          </div>

          {/* Projects grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project) => (
              <Card
                key={project.title}
                variant="elevated"
                className="group overflow-hidden relative"
              >
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <CardHeader className="pb-4 relative z-10">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      {project.featured && (
                        <Badge variant="featured" className="mb-3">Featured Project</Badge>
                      )}
                      <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                        {project.title}
                      </CardTitle>
                      <p className={`text-sm font-medium ${project.accentColor} mt-1`}>
                        {project.subtitle}
                      </p>
                    </div>
                    <a
                      href={project.github}
                      className="p-2 rounded-lg bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
                      aria-label="View source code"
                    >
                      <Github size={18} />
                    </a>
                  </div>
                  <CardDescription className="text-base leading-relaxed mt-3">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="relative z-10 space-y-6">
                  {/* Features list */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.features.map((feature, index) => (
                      <div 
                        key={index}
                        className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                      >
                        <div className={`p-1.5 rounded-md bg-primary/10 ${project.accentColor}`}>
                          <feature.icon size={16} />
                        </div>
                        <span className="text-sm text-muted-foreground">{feature.text}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button variant="default" size="lg" className="w-full group/btn" asChild>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2" size={18} />
                      View Live Demo
                      <ArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={16} />
                    </a>
                  </Button>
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