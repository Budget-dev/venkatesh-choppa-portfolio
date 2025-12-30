import { Mail, MapPin, Send, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-36 bg-secondary/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="container px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-20">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4">Contact</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6">
              Let's work
              <br />
              <span className="text-gradient">together</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              I'm actively looking for frontend opportunities at product-focused companies. 
              Let's discuss how I can contribute to your team.
            </p>
          </div>

          {/* Contact card */}
          <Card variant="bordered" className="p-8 md:p-12 hover:shadow-card transition-all duration-300">
            <div className="grid md:grid-cols-2 gap-10 md:gap-14">
              {/* Info side */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
                    Get in touch
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Whether you have an opportunity, a project idea, or just want to say hi—
                    I'd love to hear from you. I typically respond within 24 hours.
                  </p>
                </div>

                <div className="space-y-5">
                  <a
                    href="mailto:venkateshchop14@gmail.com"
                    className="flex items-center gap-4 text-foreground hover:text-primary transition-colors group"
                  >
                    <div className="p-3.5 rounded-xl bg-primary/10 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                      <Mail size={22} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">venkateshchop14@gmail.com</p>
                    </div>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/venkatesh-choppa-08a632311/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 text-foreground hover:text-primary transition-colors group"
                  >
                    <div className="p-3.5 rounded-xl bg-primary/10 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                      <Linkedin size={22} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">LinkedIn</p>
                      <p className="font-medium">venkatesh-choppa</p>
                    </div>
                  </a>

                  <a
                    href="https://github.com/Budget-dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 text-foreground hover:text-primary transition-colors group"
                  >
                    <div className="p-3.5 rounded-xl bg-primary/10 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                      <Github size={22} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">GitHub</p>
                      <p className="font-medium">Budget-dev</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 text-foreground">
                    <div className="p-3.5 rounded-xl bg-primary/10">
                      <MapPin size={22} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-medium">India · Open to Remote</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA side */}
              <div className="flex flex-col justify-center items-center p-8 md:p-10 rounded-2xl bg-gradient-to-br from-primary/5 via-secondary/50 to-secondary/30 border border-border/50">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 shadow-glow">
                  <Send size={32} className="text-primary" />
                </div>
                <div className="text-center">
                  <h4 className="text-xl md:text-2xl font-display font-bold text-foreground mb-3">
                    Ready to connect?
                  </h4>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    Drop me an email and let's start a conversation about your next project.
                  </p>
                  <Button variant="hero" size="xl" className="group" asChild>
                    <a href="mailto:venkateshchop14@gmail.com">
                      <Mail className="mr-2" size={20} />
                      Send Email
                      <ArrowUpRight className="ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" size={16} />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
