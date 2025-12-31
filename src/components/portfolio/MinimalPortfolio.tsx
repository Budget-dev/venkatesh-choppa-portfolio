import iShareProImg from "@/assets/isharepro-screenshot.png";
import ibommaEduImg from "@/assets/ibommaedu-screenshot.png";

const projects = [
  {
    title: "iSharePro",
    description: "A peer-to-peer file sharing platform built with PeerJS and WebRTC. Transfer files instantly between devices—no cloud storage, no accounts, complete privacy.",
    url: "https://ishare-pro.web.app/",
    image: iShareProImg,
  },
  {
    title: "ibommaedu.online",
    description: "An educational platform focused on ethical hacking and cybersecurity, offering curated learning resources, job postings, and structured courses.",
    url: "https://ibommaedu.online",
    image: ibommaEduImg,
  },
];

const experience = [
  {
    period: "Aug 2025 — Present",
    role: "Frontend Developer – Trainee",
    company: "Lonrix Pvt Ltd",
    description: "Promoted based on performance and technical growth. Building frontend interfaces, implementing modern web practices, and developing real-world applications.",
  },
  {
    period: "May 2024 — Aug 2025",
    role: "Data Analyst",
    company: "Lonrix Pvt Ltd",
    description: "Worked on road asset management and infrastructure data. Ensured data accuracy, reporting, and analytics to support decision-making.",
  },
];

const essays = [
  { title: "Frontend Development", href: "#projects" },
  { title: "React & TypeScript", href: "#projects" },
  { title: "Data Analytics", href: "#experience" },
  { title: "Web Performance", href: "#projects" },
];

export function MinimalPortfolio() {
  return (
    <main className="min-h-screen bg-background py-16 md:py-24">
      <div className="container">
        {/* Header */}
        <header className="mb-12">
          <h1 className="text-3xl md:text-4xl font-display text-foreground mb-4">
            Venkatesh Choppa
          </h1>
          <p className="prose-minimal text-foreground/90">
            I'm a{" "}
            <a href="https://github.com/Budget-dev" target="_blank" rel="noopener noreferrer">
              developer
            </a>{" "}
            based in India. I work at{" "}
            <a href="#experience">Lonrix Pvt Ltd</a>{" "}
            as a Frontend Developer. Previously, I worked as a Data Analyst at the same company.
          </p>
        </header>

        {/* About */}
        <section className="mb-12 prose-minimal">
          <p>
            My focus is on building intuitive, accessible interfaces with clean code. 
            I believe the best software is invisible to users—they just know it works beautifully. 
            I'm passionate about{" "}
            <a href="#projects">React</a>,{" "}
            <a href="#projects">TypeScript</a>, and crafting micro-interactions that delight.
          </p>
          <p>
            Currently open to frontend opportunities at product-focused companies. 
            You can{" "}
            <a href="mailto:venkateshchop14@gmail.com">reach out</a>{" "}
            or{" "}
            <a href="https://www.linkedin.com/in/venkatesh-choppa-08a632311/" target="_blank" rel="noopener noreferrer">
              follow me online
            </a>.
          </p>
        </section>

        {/* Featured Areas */}
        <section className="mb-12">
          <p className="prose-minimal mb-3">Some of my areas of interest:</p>
          <ul className="prose-minimal">
            {essays.map((essay) => (
              <li key={essay.title}>
                <a href={essay.href}>{essay.title}</a>
              </li>
            ))}
          </ul>
        </section>

        {/* Experience */}
        <section id="experience" className="mb-16">
          <h2 className="text-2xl font-display text-foreground mb-6">Experience</h2>
          <div className="space-y-8">
            {experience.map((exp) => (
              <div key={exp.period} className="group">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 mb-1">
                  <span className="text-sm text-muted-foreground font-body shrink-0">
                    {exp.period}
                  </span>
                  <h3 className="font-display text-lg text-foreground">
                    {exp.role} · <span className="text-muted-foreground">{exp.company}</span>
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed pl-0 sm:pl-[140px]">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mb-16">
          <h2 className="text-2xl font-display text-foreground mb-6">Projects</h2>
          <div className="space-y-10">
            {projects.map((project) => (
              <article key={project.title} className="group">
                <a 
                  href={project.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block no-underline hover:no-underline"
                >
                  <div className="mb-3 overflow-hidden rounded border border-border">
                    <img 
                      src={project.image} 
                      alt={`${project.title} screenshot`}
                      className="w-full h-auto transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <h3 className="font-display text-xl text-foreground mb-1 underline decoration-foreground/30 underline-offset-2 group-hover:decoration-foreground transition-colors">
                    {project.title}
                  </h3>
                </a>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mb-16 prose-minimal">
          <h2 className="text-2xl font-display text-foreground mb-4">Get in touch</h2>
          <p>
            I'm currently open to frontend opportunities and interesting projects. 
            You can{" "}
            <a href="mailto:venkateshchop14@gmail.com">email me</a>,{" "}
            check out my{" "}
            <a href="https://github.com/Budget-dev" target="_blank" rel="noopener noreferrer">
              code
            </a>, or{" "}
            <a href="https://www.linkedin.com/in/venkatesh-choppa-08a632311/" target="_blank" rel="noopener noreferrer">
              connect on LinkedIn
            </a>.
          </p>
        </section>

        {/* Footer */}
        <footer className="pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Venkatesh Choppa. Built with React.
          </p>
        </footer>
      </div>
    </main>
  );
}
