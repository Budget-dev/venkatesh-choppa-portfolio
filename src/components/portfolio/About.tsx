import { Code2, Lightbulb, Users } from "lucide-react";

export function About() {
  const highlights = [
    {
      icon: Code2,
      title: "Clean Code Advocate",
      description: "Writing maintainable, readable code that teams love to work with.",
    },
    {
      icon: Lightbulb,
      title: "UX Focused",
      description: "Obsessed with tooltip systems, micro-interactions, and user delight.",
    },
    {
      icon: Users,
      title: "Team Player",
      description: "Collaborative approach with clear communication and documentation.",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-secondary/20">
      <div className="container px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">About Me</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-4 mb-6">
              Building products that users love
            </h2>
          </div>

          {/* Content grid */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text content */}
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a Frontend Developer with a strong foundation in JavaScript and React. 
                I focus on building interfaces that are not just functional, but genuinely 
                pleasant to use.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My approach combines technical excellence with a deep understanding of user 
                needs. I believe the best code is invisible to users—they just know the 
                product works beautifully.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Currently exploring full-stack development and always looking for 
                opportunities to work on products that make a real difference.
              </p>
            </div>

            {/* Highlight cards */}
            <div className="space-y-4">
              {highlights.map((item, index) => (
                <div
                  key={item.title}
                  className="flex gap-4 p-5 rounded-xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-card transition-all duration-300 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <item.icon className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground font-display mb-1">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
