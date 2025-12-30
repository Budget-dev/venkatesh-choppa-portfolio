import { Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-secondary/20">
      <div className="container px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Contact</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-4 mb-6">
              Let's work together
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              I'm actively looking for frontend/full-stack opportunities at product-focused companies. 
              Let's discuss how I can contribute to your team.
            </p>
          </div>

          {/* Contact card */}
          <Card variant="bordered" className="p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              {/* Info side */}
              <div className="space-y-6">
                <h3 className="text-2xl font-display font-semibold text-foreground">
                  Get in touch
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Whether you have an opportunity, a project idea, or just want to say hi—
                  I'd love to hear from you. I typically respond within 24 hours.
                </p>

                <div className="space-y-4 pt-4">
                  <a
                    href="mailto:venkatesh@example.com"
                    className="flex items-center gap-4 text-foreground hover:text-primary transition-colors group"
                  >
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Mail size={20} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">venkatesh@example.com</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 text-foreground">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <MapPin size={20} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-medium">India · Open to Remote</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA side */}
              <div className="flex flex-col justify-center items-center md:items-start gap-6 p-8 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/50 border border-border/50">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Send size={28} className="text-primary" />
                </div>
                <div className="text-center md:text-left">
                  <h4 className="text-xl font-display font-semibold text-foreground mb-2">
                    Ready to connect?
                  </h4>
                  <p className="text-muted-foreground mb-6">
                    Drop me an email and let's start a conversation.
                  </p>
                  <Button variant="hero" size="lg" asChild>
                    <a href="mailto:venkatesh@example.com">
                      <Mail className="mr-2" size={18} />
                      Send Email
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
