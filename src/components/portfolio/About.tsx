import { Code2, Lightbulb, Users, Rocket } from "lucide-react";

export function About() {
  const highlights = [
    {
      icon: Code2,
      title: "Clean Code Advocate",
      description: "Writing maintainable, readable code that scales with your team.",
    },
    {
      icon: Lightbulb,
      title: "UX Focused",
      description: "Obsessed with micro-interactions, tooltips, and user delight.",
    },
    {
      icon: Users,
      title: "Team Collaborator",
      description: "Clear communication, code reviews, and documentation.",
    },
    {
      icon: Rocket,
      title: "Continuous Learner",
      description: "Always exploring new technologies and best practices.",
    },
  ];

  return (
    <section id="about" className="py-24 md:py-36 bg-secondary/20 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.03),transparent_50%)]" />
      
      <div className="container px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-20">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4">About Me</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6">
              Building products
              <br />
              <span className="text-gradient">users love</span>
            </h2>
          </div>

          {/* Content grid */}
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Text content */}
            <div className="space-y-6">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                I'm a Frontend Developer at <span className="text-foreground font-medium">Lonrix Pvt Ltd</span>, 
                where I focus on building interfaces that are not just functional, but genuinely 
                pleasant to use.
              </p>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                My journey started in data analytics, which gave me a unique perspective on 
                how users interact with information. Now I combine that analytical mindset 
                with modern frontend development to create intuitive experiences.
              </p>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                I believe the best code is invisible to users—they just know the 
                product works beautifully. That's the standard I hold myself to.
              </p>

              {/* Stats row */}
              <div className="flex flex-wrap gap-8 pt-6 border-t border-border/50 mt-8">
                <div>
                  <p className="text-3xl md:text-4xl font-display font-bold text-primary">1+</p>
                  <p className="text-sm text-muted-foreground mt-1">Years Experience</p>
                </div>
                <div>
                  <p className="text-3xl md:text-4xl font-display font-bold text-primary">2+</p>
                  <p className="text-sm text-muted-foreground mt-1">Live Projects</p>
                </div>
                <div>
                  <p className="text-3xl md:text-4xl font-display font-bold text-primary">∞</p>
                  <p className="text-sm text-muted-foreground mt-1">Curiosity</p>
                </div>
              </div>
            </div>

            {/* Highlight cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-card hover:-translate-y-1 transition-all duration-300 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                    <item.icon className="text-primary" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground font-display mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
