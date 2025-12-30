import { ExternalLink, Github, Zap, Shield, Globe, Users, BookOpen, Briefcase, GraduationCap, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import iShareProImg from "@/assets/isharepro-screenshot.png";
import ibommaEduImg from "@/assets/ibommaedu-screenshot.png";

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
    github: "https://github.com/Budget-dev",
    image: iShareProImg,
    featured: true,
    theme: "light",
    accentColor: "from-blue-500 to-cyan-400",
  },
  {
    title: "ibommaedu.online",
    subtitle: "Ethical Hacking & Learning Platform",
    description: "Educational platform focused on ethical hacking and cybersecurity. Provides curated learning resources, job postings, and structured classes for aspiring security professionals with emphasis on 100% legal practices.",
    features: [
      { icon: BookOpen, text: "Ethical hacking learning library" },
      { icon: Shield, text: "Cybersecurity resources & docs" },
      { icon: Briefcase, text: "Security-focused job postings" },
      { icon: GraduationCap, text: "Structured learning paths" },
    ],
    tech: ["JavaScript", "HTML/CSS", "Web Hosting", "Content Architecture"],
    demo: "https://ibommaedu.online",
    github: "https://github.com/Budget-dev",
    image: ibommaEduImg,
    featured: true,
    theme: "dark",
    accentColor: "from-yellow-400 to-amber-500",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-36 bg-secondary/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="container px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-20">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4">Projects</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6">
              Featured
              <br />
              <span className="text-gradient">Work</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Production applications showcasing full-stack development, modern architecture, and user-centric design.
            </p>
          </div>

          {/* Projects - Full width cards */}
          <div className="space-y-12">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                variant="elevated"
                className="group overflow-hidden relative hover:shadow-card transition-all duration-500"
              >
                <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? "lg:grid-flow-dense" : ""}`}>
                  {/* Image section */}
                  <div className={`relative overflow-hidden bg-secondary/30 ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                    <div className="aspect-video lg:aspect-auto lg:h-full">
                      <img 
                        src={project.image} 
                        alt={`${project.title} screenshot`}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    {/* Overlay gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-t ${project.theme === 'dark' ? 'from-background/80' : 'from-background/40'} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                    
                    {/* Featured badge */}
                    {project.featured && (
                      <div className="absolute top-4 left-4">
                        <Badge variant="featured" className="backdrop-blur-sm">Featured Project</Badge>
                      </div>
                    )}
                  </div>

                  {/* Content section */}
                  <div className="p-8 lg:p-10 flex flex-col justify-center">
                    <div className="mb-4">
                      <CardTitle className="text-2xl md:text-3xl mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </CardTitle>
                      <p className={`text-sm font-medium bg-gradient-to-r ${project.accentColor} bg-clip-text text-transparent`}>
                        {project.subtitle}
                      </p>
                    </div>
                    
                    <CardDescription className="text-base leading-relaxed mb-6">
                      {project.description}
                    </CardDescription>

                    {/* Features list */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                      {project.features.map((feature, idx) => (
                        <div 
                          key={idx}
                          className="flex items-center gap-3 p-3 rounded-xl bg-secondary/40 hover:bg-secondary/60 transition-colors group/feature"
                        >
                          <div className={`p-2 rounded-lg bg-gradient-to-br ${project.accentColor} bg-opacity-20`}>
                            <feature.icon size={16} className="text-foreground" />
                          </div>
                          <span className="text-sm text-muted-foreground group-hover/feature:text-foreground transition-colors">{feature.text}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs font-medium">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap gap-3">
                      <Button variant="hero" size="lg" className="group/btn" asChild>
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2" size={18} />
                          View Live Demo
                          <ArrowUpRight className="ml-1 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" size={16} />
                        </a>
                      </Button>
                      <Button variant="heroOutline" size="lg" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2" size={18} />
                          Source Code
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* View more */}
          <div className="text-center mt-16">
            <Button variant="outline" size="lg" className="group" asChild>
              <a href="https://github.com/Budget-dev" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2" size={18} />
                View All on GitHub
                <ArrowUpRight className="ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" size={16} />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
