import { ArrowDown, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/30" />
      
      {/* Animated decorative orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/8 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/40 rounded-full blur-3xl animate-float" style={{ animationDelay: "-3s" }} />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-primary/5 rounded-full blur-2xl animate-glow-pulse" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="container relative z-10 px-6 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary/60 border border-border/50 backdrop-blur-sm mb-10 animate-fade-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
            <span className="text-sm font-medium text-foreground">Open to Frontend Opportunities</span>
          </div>

          {/* Main heading with refined typography */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold text-foreground leading-[1.1] mb-8 animate-fade-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
            Hi, I'm{" "}
            <span className="text-gradient relative">
              Venkatesh
              <Sparkles className="absolute -top-2 -right-6 w-6 h-6 text-primary animate-glow-pulse" />
            </span>
          </h1>

          {/* Role title */}
          <p className="text-xl md:text-2xl lg:text-3xl font-display text-muted-foreground mb-6 animate-fade-up opacity-0" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
            Frontend Developer
          </p>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground/80 font-body max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up opacity-0" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
            Building intuitive interfaces with clean, maintainable code.
            <br className="hidden sm:block" />
            Focused on React, TypeScript, and micro-UX that delights users.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 animate-fade-up opacity-0" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
            <Button variant="hero" size="xl" className="group" asChild>
              <a href="#projects">
                View My Work
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>

          {/* Social links with enhanced styling */}
          <div className="flex items-center justify-center gap-3 animate-fade-up opacity-0" style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}>
            <a
              href="https://github.com/Budget-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-xl bg-secondary/60 border border-border/50 text-muted-foreground hover:text-foreground hover:bg-secondary hover:border-primary/30 hover:shadow-glow transition-all duration-300"
              aria-label="GitHub"
            >
              <Github size={22} />
            </a>
            <a
              href="https://www.linkedin.com/in/venkatesh-choppa-08a632311/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-xl bg-secondary/60 border border-border/50 text-muted-foreground hover:text-foreground hover:bg-secondary hover:border-primary/30 hover:shadow-glow transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin size={22} />
            </a>
            <a
              href="mailto:venkateshchop14@gmail.com"
              className="p-3.5 rounded-xl bg-secondary/60 border border-border/50 text-muted-foreground hover:text-foreground hover:bg-secondary hover:border-primary/30 hover:shadow-glow transition-all duration-300"
              aria-label="Email"
            >
              <Mail size={22} />
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" aria-label="Scroll to about section" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <span className="text-xs font-medium uppercase tracking-widest">Scroll</span>
            <ArrowDown size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
