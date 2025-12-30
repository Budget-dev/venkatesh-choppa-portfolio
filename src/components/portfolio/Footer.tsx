import { Github, Linkedin, Mail, Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 bg-background border-t border-border/50">
      <div className="container px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center gap-8">
            {/* Logo & tagline */}
            <div className="text-center">
              <span className="text-2xl md:text-3xl font-display font-bold text-foreground">
                Venkatesh Choppa
              </span>
              <p className="text-muted-foreground mt-2">
                Frontend Developer · Building delightful experiences
              </p>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/Budget-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-secondary/60 border border-border/50 text-muted-foreground hover:text-foreground hover:bg-secondary hover:border-primary/30 transition-all duration-300"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/venkatesh-choppa-08a632311/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-secondary/60 border border-border/50 text-muted-foreground hover:text-foreground hover:bg-secondary hover:border-primary/30 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:venkateshchop14@gmail.com"
                className="p-3 rounded-xl bg-secondary/60 border border-border/50 text-muted-foreground hover:text-foreground hover:bg-secondary hover:border-primary/30 transition-all duration-300"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>

            {/* Divider */}
            <div className="w-24 h-px bg-border" />

            {/* Copyright */}
            <div className="flex flex-col sm:flex-row items-center gap-2 text-sm text-muted-foreground">
              <p>© {currentYear} Venkatesh Choppa. All rights reserved.</p>
              <span className="hidden sm:inline">·</span>
              <p className="flex items-center gap-1">
                Built with <Heart size={14} className="text-primary" /> using React & Tailwind
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
