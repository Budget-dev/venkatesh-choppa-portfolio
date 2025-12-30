const experiences = [
  {
    period: "2023 - Present",
    title: "Frontend Developer",
    company: "Building Projects & Learning",
    description: "Focused on deepening React expertise, exploring full-stack development with Next.js, and contributing to open-source projects.",
    highlights: ["Component library development", "Performance optimization", "Testing practices"],
  },
  {
    period: "2022 - 2023",
    title: "Junior Developer",
    company: "Self-directed Learning",
    description: "Intensive learning period focused on JavaScript fundamentals, React ecosystem, and modern frontend tooling.",
    highlights: ["React + TypeScript proficiency", "State management patterns", "Responsive design"],
  },
  {
    period: "2021 - 2022",
    title: "Web Development Foundations",
    company: "Bootcamp & Self-Study",
    description: "Started the journey into web development, learning HTML, CSS, JavaScript, and programming fundamentals.",
    highlights: ["HTML/CSS mastery", "JavaScript fundamentals", "Git workflow"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-32 bg-background">
      <div className="container px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Journey</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-4 mb-6">
              My learning path
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every step has been intentional—building skills that matter for product development.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <div
                key={exp.period}
                className={`relative flex flex-col md:flex-row gap-8 mb-12 last:mb-0 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 rounded-full bg-primary border-4 border-background md:-translate-x-1/2 shadow-glow" />

                {/* Content */}
                <div className={`flex-1 pl-8 md:pl-0 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <span className="inline-block text-sm font-medium text-primary mb-2">
                    {exp.period}
                  </span>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-1">
                    {exp.title}
                  </h3>
                  <p className="text-muted-foreground font-medium mb-3">
                    {exp.company}
                  </p>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {exp.description}
                  </p>
                  <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                    {exp.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                      >
                        {highlight}
                      </span>
                    ))}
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
