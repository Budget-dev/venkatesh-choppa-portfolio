import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, ChevronDown } from "lucide-react";
import iShareProImg from "@/assets/isharepro-screenshot.png";
import ibommaEduImg from "@/assets/ibommaedu-screenshot.png";
import budgetDevImg from "@/assets/budgetdev-screenshot.png";

// Mouse follower component
function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    document.body.addEventListener("mouseleave", handleMouseLeave);
    document.body.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
      document.body.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  return (
    <motion.div
      className="cursor-glow hidden lg:block"
      animate={{
        x: position.x,
        y: position.y,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ type: "spring", damping: 30, stiffness: 200 }}
    />
  );
}

// Animated text reveal
function RevealText({ children, className = "", delay = 0 }: { children: string; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <span ref={ref} className={`inline-block overflow-hidden ${className}`}>
      <motion.span
        className="inline-block"
        initial={{ y: "100%" }}
        animate={isInView ? { y: 0 } : { y: "100%" }}
        transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

// Section component with scroll animation
function Section({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.section
      ref={ref}
      id={id}
      className={className}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.section>
  );
}

// Project Card
function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.a
      ref={ref}
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
      transition={{ duration: 0.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative overflow-hidden rounded-lg bg-card border border-border/50 transition-all duration-500 group-hover:border-primary/50 group-hover:glow-soft">
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60" />
          
          {/* Hover overlay */}
          <motion.div
            className="absolute inset-0 bg-primary/10 flex items-center justify-center"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <span className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-full">
              View Project <ArrowUpRight size={18} />
            </span>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <h3 className="text-2xl md:text-3xl font-display text-foreground group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <ArrowUpRight className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" size={24} />
          </div>
          <p className="text-muted-foreground leading-relaxed mb-6">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-xs font-mono text-muted-foreground bg-secondary/50 rounded-full border border-border/50"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.a>
  );
}

// Experience item
function ExperienceItem({ exp, index }: { exp: typeof experience[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className="group relative pl-8 pb-12 last:pb-0"
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Timeline line */}
      <div className="absolute left-0 top-2 bottom-0 w-px bg-gradient-to-b from-primary via-border to-transparent" />
      
      {/* Timeline dot */}
      <motion.div
        className={`absolute left-0 top-2 w-2 h-2 rounded-full -translate-x-[3px] ${
          exp.current ? "bg-primary glow-primary" : "bg-muted-foreground"
        }`}
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 0.4, delay: index * 0.15 + 0.2 }}
      />

      <div className="space-y-2">
        <span className="text-sm font-mono text-muted-foreground">{exp.period}</span>
        <h3 className="text-xl md:text-2xl font-display text-foreground">
          {exp.role}
          {exp.current && (
            <span className="ml-3 inline-flex items-center px-2 py-0.5 text-xs font-mono bg-primary/20 text-primary rounded-full">
              Current
            </span>
          )}
        </h3>
        <p className="text-primary font-medium">{exp.company}</p>
        <p className="text-muted-foreground leading-relaxed pt-2">{exp.description}</p>
      </div>
    </motion.div>
  );
}

// Data
const projects = [
  {
    title: "iSharePro",
    description: "High-speed peer-to-peer file sharing platform using WebRTC. Transfer files instantly between devices—no cloud storage, no accounts, complete privacy and security.",
    tech: ["JavaScript", "PeerJS", "WebRTC", "Firebase"],
    url: "https://ishare-pro.web.app/",
    image: iShareProImg,
  },
  {
    title: "ibommaedu.online",
    description: "Educational platform for ethical hacking and cybersecurity. Curated learning resources, security-focused job postings, and structured courses for aspiring professionals.",
    tech: ["JavaScript", "HTML/CSS", "Content Architecture"],
    url: "https://ibommaedu.online",
    image: ibommaEduImg,
  },
];

const experience = [
  {
    period: "Aug 2025 — Present",
    role: "Frontend Developer – Trainee",
    company: "Lonrix Pvt Ltd",
    description: "Promoted based on performance. Building modern frontend interfaces, implementing component architectures, and developing production web applications.",
    current: true,
  },
  {
    period: "May 2024 — Aug 2025",
    role: "Data Analyst",
    company: "Lonrix Pvt Ltd",
    description: "Led road asset management data initiatives. Ensured data accuracy, built analytics pipelines, and collaborated with cross-functional teams.",
    current: false,
  },
];

const skills = ["React", "TypeScript", "JavaScript", "Next.js", "Tailwind CSS", "Node.js", "Git", "REST APIs", "Figma"];

export function QuantumPortfolio() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <div className="relative min-h-screen bg-background noise-overlay">
      <CursorGlow />
      
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-primary origin-left z-50"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-40 py-6 px-6 md:px-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="text-xl font-display text-foreground hover:text-primary transition-colors">
            V<span className="text-primary">.</span>
          </a>
          <div className="flex items-center gap-6">
            <a href="#agency" className="text-sm font-body text-muted-foreground hover:text-foreground link-premium transition-colors hidden sm:block">
              Agency
            </a>
            <a href="#work" className="text-sm font-body text-muted-foreground hover:text-foreground link-premium transition-colors">
              Work
            </a>
            <a href="#experience" className="text-sm font-body text-muted-foreground hover:text-foreground link-premium transition-colors hidden sm:block">
              Experience
            </a>
            <a
              href="mailto:venkateshchop14@gmail.com"
              className="px-4 py-2 text-sm font-medium bg-foreground text-background rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 md:px-12">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]"
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[100px]"
            animate={{ scale: [1.2, 1, 1.2], rotate: [90, 0, 90] }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Profile Photo */}
            <motion.div
              className="relative flex-shrink-0"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative w-48 h-48 md:w-64 md:h-64 lg:w-72 lg:h-72">
                {/* Glow effect behind image */}
                <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl" />
                {/* Border ring */}
                <div className="absolute inset-0 rounded-full border-2 border-primary/30" />
                {/* Image */}
                <img
                  src="/assets/venkatesh-profile.png"
                  alt="Venkatesh Choppa"
                  className="relative w-full h-full object-cover rounded-full border-4 border-background shadow-2xl"
                />
                {/* Decorative ring */}
                <motion.div
                  className="absolute -inset-3 rounded-full border border-primary/20"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
              </div>
            </motion.div>

            {/* Text Content */}
            <div className="text-center lg:text-left">
              {/* Status */}
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-border bg-secondary/30 backdrop-blur-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                <span className="text-sm text-muted-foreground">Available for opportunities</span>
              </motion.div>

              {/* Main heading */}
              <h1 className="text-display-lg md:text-display-xl font-display text-foreground mb-4">
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    Hi, I'm Venkatesh
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block text-gradient-gold"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    Frontend Developer
                  </motion.span>
                </span>
              </h1>

              {/* Subtitle */}
              <motion.p
                className="text-lg md:text-xl text-muted-foreground max-w-xl mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                Crafting intuitive interfaces with{" "}
                <span className="text-foreground">clean code</span> and{" "}
                <span className="text-foreground">pixel-perfect</span> attention to detail.
              </motion.p>

              {/* CTA */}
              <motion.div
                className="flex flex-col sm:flex-row items-center lg:justify-start justify-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <a
                  href="#work"
                  className="group flex items-center gap-2 px-8 py-4 bg-foreground text-background font-medium rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  View My Work
                  <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
                </a>
                <a
                  href="mailto:venkateshchop14@gmail.com"
                  className="flex items-center gap-2 px-8 py-4 border border-border text-foreground font-medium rounded-full hover:border-primary hover:text-primary transition-colors"
                >
                  <Mail size={18} />
                  Get in Touch
                </a>
              </motion.div>

              {/* Social links */}
              <motion.div
                className="flex items-center lg:justify-start justify-center gap-4 mt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
              >
                {[
                  { icon: Github, href: "https://github.com/Budget-dev", label: "GitHub" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/venkatesh-choppa-08a632311/", label: "LinkedIn" },
                  { icon: Mail, href: "mailto:venkateshchop14@gmail.com", label: "Email" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="p-3 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full transition-all"
                    aria-label={social.label}
                  >
                    <social.icon size={22} />
                  </a>
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <motion.a
            href="#work"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
            <ChevronDown size={20} />
          </motion.a>
        </motion.div>
      </section>

      {/* Marquee */}
      <div className="py-8 border-y border-border overflow-hidden">
        <div className="flex animate-marquee">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex shrink-0">
              {skills.map((skill, idx) => (
                <span
                  key={`${i}-${idx}`}
                  className="px-8 text-2xl md:text-3xl font-display text-muted-foreground/30"
                >
                  {skill} <span className="text-primary">•</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Web Agency Section */}
      <Section id="agency" className="py-24 md:py-32 px-6 md:px-12 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="order-2 lg:order-1">
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-primary/30 bg-primary/10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                <span className="text-sm font-mono text-primary">My Web Agency</span>
              </motion.div>
              
              <h2 className="text-display-md font-display text-foreground mb-6">
                Budget<span className="text-gradient-gold">Dev</span>
              </h2>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                I run a web development agency serving businesses across Andhra Pradesh. 
                We build professional, SEO-optimized websites for restaurants, cafes, 
                and local businesses — <span className="text-foreground font-medium">starting from just ₹500</span>.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { label: "Fast Delivery", icon: "⚡" },
                  { label: "100% Responsive", icon: "📱" },
                  { label: "SEO Optimized", icon: "🔍" },
                  { label: "Free Support", icon: "💬" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border/50">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-sm font-medium text-foreground">{item.label}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.a
                  href="https://budgetdev-59ebf.web.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full hover:glow-primary transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Visit Budget Dev
                  <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
                </motion.a>
                <a
                  href="https://budgetdev-59ebf.web.app/#contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border text-foreground font-medium rounded-full hover:border-primary hover:text-primary transition-colors"
                >
                  Get Free Quote
                </a>
              </div>
            </div>

            {/* Image */}
            <motion.div 
              className="order-1 lg:order-2 relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative rounded-2xl overflow-hidden border border-border/50 glow-soft">
                <img
                  src={budgetDevImg}
                  alt="Budget Dev - Web Agency"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>
              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-4 -left-4 px-6 py-3 bg-card border border-primary/30 rounded-xl shadow-xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <p className="text-sm text-muted-foreground">Starting from</p>
                <p className="text-2xl font-display text-gradient-gold">₹500</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Projects Section */}
      <Section id="work" className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 md:mb-24">
            <span className="text-sm font-mono text-primary uppercase tracking-widest">Selected Work</span>
            <h2 className="text-display-md font-display text-foreground mt-4">
              Projects that <span className="text-gradient-gold italic">define</span> my craft
            </h2>
          </div>

          <div className="grid gap-8 md:gap-12">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>

          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <a
              href="https://github.com/Budget-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors link-premium"
            >
              <Github size={18} />
              View all projects on GitHub
            </a>
          </motion.div>
        </div>
      </Section>

      {/* Experience Section */}
      <Section id="experience" className="py-24 md:py-32 px-6 md:px-12 bg-card/50">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16 md:mb-24">
            <span className="text-sm font-mono text-primary uppercase tracking-widest">Career</span>
            <h2 className="text-display-md font-display text-foreground mt-4">
              Professional <span className="text-gradient-gold italic">journey</span>
            </h2>
          </div>

          <div className="space-y-0">
            {experience.map((exp, index) => (
              <ExperienceItem key={exp.period} exp={exp} index={index} />
            ))}
          </div>
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact" className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-sm font-mono text-primary uppercase tracking-widest">Get in Touch</span>
          <h2 className="text-display-md font-display text-foreground mt-4 mb-8">
            Let's build something <span className="text-gradient-gold italic">amazing</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            I'm actively seeking frontend opportunities at product-focused companies. 
            Let's discuss how I can contribute to your team.
          </p>

          <motion.a
            href="mailto:venkateshchop14@gmail.com"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-primary text-primary-foreground text-lg font-medium rounded-full hover:glow-primary transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Mail size={22} />
            venkateshchop14@gmail.com
            <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={20} />
          </motion.a>

          <div className="flex items-center justify-center gap-6 mt-12">
            <a
              href="https://github.com/Budget-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors link-premium"
            >
              GitHub
            </a>
            <span className="text-border">•</span>
            <a
              href="https://www.linkedin.com/in/venkatesh-choppa-08a632311/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors link-premium"
            >
              LinkedIn
            </a>
            <span className="text-border">•</span>
            <span className="text-muted-foreground flex items-center gap-1">
              <MapPin size={14} /> India
            </span>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-8 px-6 md:px-12 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Venkatesh Choppa
          </p>
          <p className="text-sm text-muted-foreground">
            Built with <span className="text-primary">React</span> & <span className="text-primary">Framer Motion</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
