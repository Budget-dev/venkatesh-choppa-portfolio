import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useSpring, useInView, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight, Github, Linkedin, Mail, MapPin, ChevronDown, Download, ExternalLink, Zap, Shield, Globe, Users, Calendar, Briefcase, TrendingUp, Phone } from "lucide-react";
import iShareProImg from "@/assets/isharepro-screenshot.png";
import budgetDevImg from "@/assets/budgetdev-screenshot.png";
import profileImg from "@/assets/venkatesh-profile.png";

// Starfield background
function Starfield() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.5 + 0.2,
          }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}

// Floating Navbar
function FloatingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ["home", "projects", "about", "experience", "contact"];
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home", href: "#" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "about", label: "About", href: "#about" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "contact", label: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <div className="flex items-center gap-4">
        {/* Logo */}
        <a href="#" className="text-xl font-bold text-foreground">
          VC
        </a>

        {/* Nav Links with indicator */}
        <div className={`relative flex items-center gap-0 px-1.5 py-1.5 rounded-full border border-border/50 backdrop-blur-xl transition-all duration-300 ${scrolled ? 'bg-card/95' : 'bg-card/70'}`}>
          {/* Top active indicator bar */}
          <div className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-10 h-[3px] bg-white rounded-full" />
          
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                activeSection === item.id
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              } hidden sm:block`}
            >
              {item.label}
            </a>
          ))}
          {/* Mobile nav items */}
          <a href="#" className="px-4 py-2 text-sm font-medium text-foreground sm:hidden">Home</a>
          <a href="#projects" className="px-4 py-2 text-sm font-medium text-muted-foreground sm:hidden">Projects</a>
          <a href="#contact" className="px-4 py-2 text-sm font-medium text-muted-foreground sm:hidden">Contact</a>
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="px-5 py-2 text-sm font-medium border border-border/50 text-foreground rounded-full hover:bg-secondary/50 transition-colors hidden sm:block"
        >
          Book a Call
        </a>
      </div>
    </motion.nav>
  );
}

// Section component
function Section({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.section
      ref={ref}
      id={id}
      className={className}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.section>
  );
}

// Project Card
function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <motion.div
      className="group relative"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        {/* Image */}
        <div className={`relative overflow-hidden rounded-2xl ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
          <div className={`aspect-video rounded-2xl overflow-hidden ${project.bgColor}`}>
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Content */}
        <div className={`space-y-4 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-primary" />
            <h3 className="text-2xl md:text-3xl font-bold text-foreground">{project.title}</h3>
          </div>
          <p className="text-muted-foreground leading-relaxed">{project.description}</p>
          
          <ul className="space-y-2">
            {project.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-2 text-muted-foreground">
                <span className="text-primary mt-1.5">+</span>
                {feature}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.tech.map((tech) => (
              <span key={tech} className="px-3 py-1 text-xs font-medium bg-secondary/80 text-foreground rounded-full border border-border/50">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex gap-3 pt-4">
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-foreground text-background text-sm font-medium rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-foreground text-sm font-medium rounded-full hover:border-primary hover:text-primary transition-colors"
            >
              <Github size={16} />
              Source
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Data
const projects = [
  {
    title: "iSharePro",
    description: "A high-speed peer-to-peer file sharing platform built for privacy and speed. Transfer files instantly between devices without cloud storage or accounts.",
    features: [
      "Real-time P2P transfer via WebRTC",
      "No login, no cloud, complete privacy",
      "Secure local & global file sharing",
      "Clean Send/Receive user experience",
    ],
    tech: ["JavaScript", "PeerJS", "WebRTC", "Firebase"],
    demo: "https://ishare-pro.web.app/",
    github: "https://github.com/Budget-dev",
    image: iShareProImg,
    bgColor: "bg-emerald-900/20",
  },
];

const experience = [
  {
    period: "AUG 2025 - PRESENT",
    role: "Frontend Developer – Trainee",
    company: "Lonrix Pvt Ltd",
    location: "India • Remote",
    description: "Building modern frontend interfaces with React. Implementing component architectures and developing production web applications.",
    current: true,
  },
  {
    period: "MAY 2024 - AUG 2025",
    role: "Data Analyst",
    company: "Lonrix Pvt Ltd",
    location: "India • Remote",
    description: "Led road asset management data initiatives. Built analytics pipelines and collaborated with cross-functional teams.",
    current: false,
  },
];

const skills = [
  "HTML", "CSS", "JavaScript", "TypeScript", "ReactJS", "Next.js", "Tailwind CSS",
  "Framer Motion", "Shadcn", "NodeJS", "Git", "GitHub", "Vercel", "Figma", "Firebase", "REST API"
];

const services = [
  { title: "Continuous Support & Maintenance", description: "Ongoing support and updates to keep your project running smoothly." },
  { title: "Project Planning & Strategy", description: "I work with you to define goals and develop a strategic roadmap." },
  { title: "Design & User Experience", description: "Creating intuitive and aesthetically pleasing user-centered designs." },
  { title: "Custom Development", description: "Clean, efficient code tailored to your specific project needs." },
  { title: "API Integration", description: "Integrating third-party services to enhance functionality." },
];

// Loading screen
function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 600);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-background flex items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="text-4xl font-bold text-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        VC
      </motion.div>
    </motion.div>
  );
}

export function QuantumPortfolio() {
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <motion.div
        className="relative min-h-screen bg-background"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.4 }}
      >
        {/* Progress bar */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-[2px] bg-primary origin-left z-50"
          style={{ scaleX }}
        />

        <FloatingNavbar />

        {/* Hero Section */}
        <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
          {/* Gradient background - deep purple to black */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a0a2e] via-[#0f0518] to-background" />
          <Starfield />

          {/* Curved bottom ellipse */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200%] aspect-[3/1]">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent rounded-[100%_100%_0_0]" />
          </div>
          
          {/* Purple glow effect */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-purple-600/10 blur-[120px] rounded-full" />

          <div className="relative z-10 container px-6 text-center pt-32 pb-32">
            {/* Status badge */}
            <motion.a
              href="#projects"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-card/80 border border-border/50 backdrop-blur-sm mb-10 hover:border-primary/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <span className="px-2.5 py-0.5 text-xs font-semibold bg-primary text-primary-foreground rounded-full">New</span>
              <span className="text-sm text-primary">Project Launched</span>
              <ChevronDown size={14} className="text-muted-foreground rotate-[-90deg]" />
            </motion.a>

            {/* Main headline */}
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-foreground mb-8 leading-[1.1] tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Turning thoughts into
              <br />
              beautiful <span className="italic font-light text-gradient-muted">web stories</span>
            </motion.h1>

            {/* Intro line with profile */}
            <motion.div
              className="flex flex-wrap items-center justify-center gap-3 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <span className="text-lg md:text-xl text-muted-foreground">Hello, I'm</span>
              <span className="inline-flex items-center gap-2 px-5 py-2 bg-primary text-primary-foreground font-medium rounded-full text-base">
                Venkatesh Choppa
              </span>
              <div className="relative">
                <img
                  src={profileImg}
                  alt="Venkatesh Choppa"
                  className="w-12 h-12 rounded-full border-2 border-muted object-cover"
                />
                <div className="absolute inset-0 rounded-full border-2 border-primary/30" />
              </div>
              <span className="text-lg md:text-xl text-foreground font-medium">A Frontend Developer</span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              className="flex flex-wrap items-center justify-center gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-card/80 border border-border/50 text-foreground font-medium rounded-full hover:bg-card hover:border-border transition-all backdrop-blur-sm"
              >
                Let's Connect
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-foreground text-background">
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </a>
              <a
                href="mailto:venkateshchop14@gmail.com"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail size={18} />
                <span className="text-base">venkateshchop14@gmail.com</span>
              </a>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-24 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <motion.a
              href="#about"
              className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-xs uppercase tracking-widest">Scroll</span>
              <ChevronDown size={20} />
            </motion.a>
          </motion.div>
        </section>

        {/* About / Bento Section */}
        <Section id="about" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              {/* Tech Enthusiast Card */}
              <div className="md:col-span-1 p-6 rounded-2xl bg-card border border-border/50">
                <span className="text-sm text-primary font-medium">Tech Enthusiast</span>
                <h3 className="text-xl font-bold text-foreground mt-2 mb-4">Always excited to build cool stuff with the latest tech.</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.slice(0, 8).map((skill) => (
                    <span key={skill} className="px-3 py-1.5 text-sm bg-secondary/80 text-foreground rounded-full border border-border/50">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Work with me card */}
              <div className="md:col-span-1 p-6 rounded-2xl bg-card border border-border/50 text-center flex flex-col items-center justify-center">
                <span className="text-sm text-muted-foreground mb-4">on your next project</span>
                <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-2xl font-bold text-primary-foreground mb-4">
                  VC
                </div>
                <a
                  href="mailto:venkateshchop14@gmail.com"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/80 rounded-lg text-sm text-foreground hover:bg-secondary transition-colors"
                >
                  <Mail size={14} />
                  venkateshchop14@gmail.com
                </a>
              </div>

              {/* Location card */}
              <div className="md:col-span-1 p-6 rounded-2xl bg-card border border-border/50">
                <h3 className="text-2xl font-bold text-foreground mb-2">India</h3>
                <p className="text-muted-foreground">I'm very flexible with time zone communications</p>
                <div className="mt-6 aspect-video rounded-xl bg-secondary/50 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-radial from-primary/10 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full border border-primary/30 flex items-center justify-center">
                      <MapPin className="text-primary" size={24} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Services row */}
            <div className="mt-8 p-6 rounded-2xl bg-card border border-border/50">
              <span className="text-sm text-muted-foreground">Behind the Scenes</span>
              <h3 className="text-xl font-bold text-foreground mt-2 mb-6">Currently crafting web experiences for clients.</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {services.map((service) => (
                  <div key={service.title} className="p-4 rounded-xl bg-secondary/50 border border-border/50">
                    <h4 className="font-semibold text-foreground text-sm mb-2">{service.title}</h4>
                    <p className="text-xs text-muted-foreground">{service.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Projects Section */}
        <Section id="projects" className="py-24 px-6 bg-background">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-sm text-muted-foreground uppercase tracking-widest">CODE MEETS CREATIVITY</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4">
                Crafted <span className="text-primary">Projects</span>
              </h2>
            </div>

            <div className="space-y-24">
              {projects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} />
              ))}
            </div>

            {/* Budget Dev Agency */}
            <motion.div
              className="mt-24 p-8 md:p-12 rounded-2xl bg-gradient-to-br from-primary/10 via-card to-card border border-border/50"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <span className="text-sm text-primary font-medium">My Web Agency</span>
                  <h3 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
                    Budget<span className="text-gradient-gold">Dev</span>
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    I run a web development agency serving businesses across Andhra Pradesh.
                    We build professional, SEO-optimized websites for restaurants, cafes,
                    and local businesses — <span className="text-foreground font-medium">starting from just ₹500</span>.
                  </p>
                  <div className="flex gap-3">
                    <a
                      href="https://budgetdev-59ebf.web.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-medium rounded-full hover:opacity-90 transition-opacity"
                    >
                      Visit Website
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
                <div className="relative rounded-xl overflow-hidden">
                  <img src={budgetDevImg} alt="Budget Dev" className="w-full h-auto rounded-xl" />
                </div>
              </div>
            </motion.div>
          </div>
        </Section>

        {/* Skills Section */}
        <Section id="skills" className="py-24 px-6 bg-card/50">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-sm text-muted-foreground uppercase tracking-widest">BETTER THAN YESTERDAY.</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4 mb-12">
              My Tech Stack
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-card text-foreground rounded-full border border-border/50 hover:border-primary/50 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </Section>

        {/* Experience Section */}
        <Section id="experience" className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Timeline */}
              <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-border" />

                {experience.map((exp, index) => (
                  <motion.div
                    key={exp.period}
                    className="relative pl-10 pb-12 last:pb-0"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {/* Dot */}
                    <div className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center ${exp.current ? 'bg-primary' : 'bg-secondary border border-primary/50'}`}>
                      {exp.current && <span className="w-2 h-2 bg-primary-foreground rounded-full" />}
                    </div>

                    <span className="text-xs text-primary font-medium uppercase tracking-wider">{exp.period}</span>
                    <h3 className="text-xl font-bold text-foreground mt-1">{exp.role}</h3>
                    <span className="inline-block px-3 py-1 text-xs bg-primary/20 text-primary rounded-full mt-2 mb-2">
                      {exp.company}
                    </span>
                    <p className="text-sm text-muted-foreground">{exp.location}</p>
                  </motion.div>
                ))}
              </div>

              {/* Description */}
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  As a passionate web developer, I specialize in creating responsive, accessible, and performance-optimized web applications with real-world impact.
                </p>
                <ul className="space-y-3">
                  {[
                    "Developed 'iSharePro' – a P2P file sharing platform using WebRTC",
                    "Building modern React applications at Lonrix Pvt Ltd",
                    "Created 'Budget Dev' – a web agency serving local businesses",
                    "Transitioned from Data Analytics to Frontend Development",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <span className="text-primary mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Section>

        {/* Contact Section */}
        <Section id="contact" className="py-24 px-6 bg-card/50">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Left side */}
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gradient-gold mb-6">Let's Connect</h2>
                <p className="text-muted-foreground mb-8">
                  Ready to start your project? Reach out through any of these channels.
                </p>

                <div className="space-y-4">
                  <a
                    href="https://wa.me/919xxxxxxxxx"
                    className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border/50 hover:border-primary/50 transition-colors"
                  >
                    <div className="p-3 rounded-xl bg-green-500/20">
                      <Phone className="text-green-500" size={20} />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">WhatsApp</p>
                      <p className="text-sm text-muted-foreground">Available for quick chats</p>
                    </div>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/venkatesh-choppa-08a632311/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border/50 hover:border-primary/50 transition-colors"
                  >
                    <div className="p-3 rounded-xl bg-blue-500/20">
                      <Linkedin className="text-blue-500" size={20} />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">LinkedIn</p>
                      <p className="text-sm text-muted-foreground">Professional network</p>
                    </div>
                  </a>

                  <a
                    href="https://github.com/Budget-dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border/50 hover:border-primary/50 transition-colors"
                  >
                    <div className="p-3 rounded-xl bg-secondary">
                      <Github className="text-foreground" size={20} />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">GitHub</p>
                      <p className="text-sm text-muted-foreground">Check my code</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Right side - Contact form placeholder */}
              <div className="p-8 rounded-2xl bg-card border border-border/50">
                <h3 className="text-xl font-bold text-foreground mb-6">Send a Message</h3>
                <form className="space-y-4">
                  <div>
                    <label className="text-sm text-muted-foreground block mb-2">Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-secondary/50 border border-border/50 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground block mb-2">Email</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 bg-secondary/50 border border-border/50 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground block mb-2">Message</label>
                    <textarea
                      placeholder="Tell me about your project..."
                      rows={4}
                      className="w-full px-4 py-3 bg-secondary/50 border border-border/50 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                    />
                  </div>
                  <a
                    href="mailto:venkateshchop14@gmail.com"
                    className="block w-full py-3 bg-yellow-500 text-black font-semibold rounded-lg text-center hover:bg-yellow-400 transition-colors"
                  >
                    Send Message
                  </a>
                </form>
              </div>
            </div>
          </div>
        </Section>

        {/* Footer */}
        <footer className="py-8 px-6 border-t border-border">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Venkatesh Choppa
            </p>
            <p className="text-sm text-muted-foreground">
              Built with <span className="text-primary">React</span> & <span className="text-primary">Framer Motion</span>
            </p>
          </div>
        </footer>
      </motion.div>
    </>
  );
}
