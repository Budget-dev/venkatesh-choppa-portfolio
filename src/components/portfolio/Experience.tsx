import { Briefcase, TrendingUp, Calendar } from "lucide-react";

const experiences = [
  {
    period: "Aug 2025 – Present",
    title: "Frontend Developer – Trainee",
    company: "Lonrix Pvt Ltd",
    description: "Promoted based on performance and technical growth. Working on frontend UI development, usability improvements, and modern web practices. Actively building real-world web applications and platforms.",
    highlights: ["React Development", "UI/UX Implementation", "Web Best Practices", "Component Architecture"],
    type: "current",
  },
  {
    period: "May 2024 – Aug 2025",
    title: "Data Analyst",
    company: "Lonrix Pvt Ltd",
    description: "Worked on road asset management and infrastructure data. Ensured data accuracy, reporting, and analytics related to road assets. Collaborated with technical teams to support decision-making.",
    highlights: ["Data Analytics", "Infrastructure Data", "Reporting", "Cross-team Collaboration"],
    type: "past",
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-36 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="container px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-20">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4">Experience</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6">
              Professional
              <br />
              <span className="text-gradient">Journey</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From data analytics to frontend development—every step building towards product excellence.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[23px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-border md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <div
                key={exp.period}
                className={`relative flex flex-col md:flex-row gap-8 mb-16 last:mb-0 group ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot */}
                <div className={`absolute left-0 md:left-1/2 top-0 w-12 h-12 rounded-full flex items-center justify-center md:-translate-x-1/2 z-10 transition-all duration-300 ${
                  exp.type === "current" 
                    ? "bg-primary shadow-glow" 
                    : "bg-secondary border-2 border-primary/30 group-hover:border-primary group-hover:shadow-glow"
                }`}>
                  {exp.type === "current" ? (
                    <TrendingUp className="text-primary-foreground" size={20} />
                  ) : (
                    <Briefcase className="text-primary" size={18} />
                  )}
                </div>

                {/* Content card */}
                <div className={`flex-1 ml-20 md:ml-0 ${index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                  <div className={`p-6 md:p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-card transition-all duration-300 ${
                    exp.type === "current" ? "border-primary/20 shadow-card" : ""
                  }`}>
                    {/* Date badge */}
                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 ${
                      index % 2 === 0 ? "md:ml-auto" : ""
                    }`}>
                      <Calendar size={14} />
                      {exp.period}
                    </div>
                    
                    <h3 className="text-xl md:text-2xl font-display font-bold text-foreground mb-1">
                      {exp.title}
                    </h3>
                    <p className="text-primary font-medium mb-4">
                      {exp.company}
                    </p>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {exp.description}
                    </p>
                    
                    {/* Highlights */}
                    <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                      {exp.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="px-3 py-1.5 text-xs font-medium rounded-full bg-secondary/80 text-foreground border border-border/50 hover:border-primary/30 transition-colors"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
