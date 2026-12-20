
import Image from "next/image";
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  Boxes,
  Cloud,
  Code2,
  Container,
  Cpu,
  Layers,
  Mail,
  MapPin,
  Server,
  ShieldCheck,
  Workflow,
  Terminal,
  BrainCircuit,
} from "lucide-react";

const skills = [
  { name: "Platform Engineering", detail: "Cloud-native platforms", icon: Layers },
  { name: "AI Infrastructure", detail: "LLM serving & AI platforms", icon: BrainCircuit },
  { name: "AWS & Azure", detail: "Multi-cloud infrastructure", icon: Cloud },
  { name: "Kubernetes", detail: "EKS & container orchestration", icon: Boxes },
  { name: "Infrastructure as Code", detail: "Terraform & automation", icon: Terminal },
  { name: "SRE & DevSecOps", detail: "Reliability & security", icon: ShieldCheck },
];

const technologies = [
  "AWS",
  "Microsoft Azure",
  "EKS",
  "EC2",
  "VPC",
  "IAM",
  "S3",
  "Lambda",
  "Terraform",
  "Terragrunt",
  "Docker",
  "Kubernetes",
  "Helm",
  "GitLab CI/CD",
  "Jenkins",
  "Argo CD",
  "Azure DevOps",
  "Prometheus",
  "Grafana",
  "CloudWatch",
  "OpenTelemetry",
  "Kong",
  "Envoy",
  "Vault",
  "Python",
  "Bash",
  "MLOps",
  "LLMOps",
  "FastAPI",
  "vLLM",
];

const projects = [
  {
    number: "01",
    title: "Enterprise Cloud Platform Engineering",
    category: "CLOUD & PLATFORM ENGINEERING",
    description:
      "Enterprise cloud infrastructure and Kubernetes platform engineering, including AWS EKS, Terraform, secure networking, Helm deployments and production operations.",
    stack: ["AWS", "EKS", "Terraform", "Helm"],
    icon: Cloud,
  },
  {
    number: "02",
    title: "GitOps & CI/CD Automation",
    category: "DEVOPS AUTOMATION",
    description:
      "Automated software delivery workflows, container image pipelines and GitOps-based deployment practices to improve release consistency and operational efficiency.",
    stack: ["GitLab CI", "Jenkins", "Argo CD", "Docker"],
    icon: Workflow,
  },
  {
    number: "03",
    title: "Production Observability & Reliability",
    category: "SRE & OBSERVABILITY",
    description:
      "Platform monitoring, metrics, dashboards and operational visibility using monitoring and observability tools to support reliable enterprise workloads.",
    stack: ["Prometheus", "Grafana", "CloudWatch", "OpenTelemetry"],
    icon: Activity,
  },
  {
    number: "04",
    title: "AI Infrastructure & LLM Platform",
    category: "AI PLATFORM ENGINEERING · IN PROGRESS",
    description:
      "Hands-on portfolio project exploring containerized LLM inference, Python APIs, Kubernetes deployment, infrastructure automation and AI workload observability.",
    stack: ["Python", "FastAPI", "vLLM", "Kubernetes"],
    icon: Cpu,
  },
];

const experience = [
  {
    period: "2021 — PRESENT",
    role: "Senior DevOps Engineer / Consultant",
    company: "Capgemini Technology Services India Limited",
    description:
      "Working on enterprise cloud and platform engineering initiatives, supporting AWS infrastructure, Kubernetes workloads, CI/CD automation, Infrastructure as Code, observability and production reliability.",
    tags: ["AWS", "Kubernetes", "Terraform", "CI/CD", "DevSecOps"],
  },
];

const socialLinks = {
  linkedin: "https://www.linkedin.com/in/pradeep-raj-0a000821a/",
  github: "https://github.com/imcloudengineer",
  email: "imcloudengineer@gmail.com",
};

export default function Home() {
  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="brand" aria-label="Pradeep Raj home">
          PR<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#expertise">Expertise</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-cta"
        >
          Let&apos;s connect <ArrowUpRight size={15} />
        </a>
      </nav>

      {/* HERO */}
      <section className="hero section-wrap" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot" />
            PLATFORM ENGINEERING • CLOUD • AI INFRASTRUCTURE
          </div>

          <p className="eyebrow">HELLO, I&apos;M PRADEEP RAJ</p>

          <h1>
            Engineering
            <br />
            <span>Cloud Platforms.</span>
            <br />
            Enabling AI<span className="accent">.</span>
          </h1>

          <p className="hero-description">
            Senior Cloud & DevOps Engineer with 10 years of experience
            in cloud infrastructure, Kubernetes, automation and
            enterprise production operations. Focused on Platform
            Engineering and expanding into AI Infrastructure, MLOps
            and LLMOps.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              Explore my work <ArrowUpRight size={17} />
            </a>

            <a href="#contact" className="button button-secondary">
              Contact me
            </a>
          </div>

          <div className="hero-location">
            <MapPin size={15} />
            Pune, India <span>•</span> Open to international relocation
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-glow" />

          <div className="profile-image-wrapper">
            <Image
              src="/images/pradeep.jpg"
              alt="Pradeep Raj - Senior Cloud and DevOps Engineer"
              width={420}
              height={420}
              priority
              className="profile-image"
            />
          </div>

          <div className="floating-chip chip-top">
            <Cloud size={17} /> AWS & Azure
          </div>

          <div className="floating-chip chip-bottom">
            <Container size={17} /> Kubernetes
          </div>

          <div className="visual-caption">
            CLOUD • PLATFORM • AI INFRASTRUCTURE
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          <ArrowDown size={16} /> SCROLL TO EXPLORE
        </a>
      </section>

      {/* STATS */}
      <section className="stats-strip">
        <div className="stat">
          <strong>10+</strong>
          <span>Years of experience</span>
        </div>

        <div className="stat">
          <strong>AWS</strong>
          <span>Cloud infrastructure</span>
        </div>

        <div className="stat">
          <strong>K8s</strong>
          <span>Platform engineering</span>
        </div>

        <div className="stat">
          <strong>AI</strong>
          <span>Infrastructure focus</span>
        </div>
      </section>

      {/* ABOUT */}
      <section className="content-section section-wrap" id="about">
        <div className="section-heading">
          <p className="eyebrow">01 / ABOUT ME</p>

          <h2>
            Building reliable platforms.
            <br />
            <span>Preparing infrastructure for AI.</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p>
              I&apos;m a Senior Cloud & DevOps Engineer with 10 years of
              experience in cloud infrastructure, automation,
              Kubernetes and enterprise production operations.
            </p>

            <p>
              My technical experience includes AWS, Azure cloud
              support, Kubernetes, Terraform, Docker, Helm,
              CI/CD, GitOps, monitoring and DevSecOps.
            </p>

            <p>
              I&apos;m focused on evolving towards Platform Engineering
              and AI Infrastructure, exploring scalable AI platforms,
              LLM inference, MLOps and LLMOps through hands-on projects.
            </p>

            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Connect on LinkedIn <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="about-note">
            <span className="note-symbol">&ldquo;</span>

            <h3>
              Great platforms simplify complexity and empower
              engineering teams to innovate faster.
            </h3>

            <span className="note-footer">
              MY ENGINEERING PHILOSOPHY
            </span>
          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="content-section expertise-section" id="expertise">
        <div className="section-wrap">
          <div className="section-heading">
            <p className="eyebrow">02 / CORE EXPERTISE</p>

            <h2>
              Cloud, platform
              <br />
              <span>and AI infrastructure.</span>
            </h2>

            <p className="section-intro">
              Enterprise cloud engineering experience combined with
              a growing focus on modern AI infrastructure.
            </p>
          </div>

          <div className="skill-grid">
            {skills.map((skill) => {
              const Icon = skill.icon;

              return (
                <div className="skill-card" key={skill.name}>
                  <div className="skill-icon">
                    <Icon size={23} />
                  </div>

                  <h3>{skill.name}</h3>
                  <p>{skill.detail}</p>

                  <ArrowUpRight className="skill-arrow" size={17} />
                </div>
              );
            })}
          </div>

          <div className="technology-list">
            <p className="eyebrow">TECHNOLOGY TOOLKIT</p>

            <div className="tech-tags">
              {technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="content-section section-wrap" id="projects">
        <div className="section-heading">
          <p className="eyebrow">03 / SELECTED WORK & PROJECTS</p>

          <h2>
            Engineering solutions
            <br />
            <span>for modern infrastructure.</span>
          </h2>

          <p className="section-intro">
            Selected engineering areas and hands-on initiatives.
            Enterprise work is generalized to respect client
            confidentiality. AI infrastructure work is identified
            separately as a portfolio project.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span>{project.number} / 04</span>
                  <Icon size={25} />
                </div>

                <p className="project-category">{project.category}</p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tags">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="content-section experience-section" id="experience">
        <div className="section-wrap">
          <div className="section-heading">
            <p className="eyebrow">04 / PROFESSIONAL EXPERIENCE</p>

            <h2>
              Experience built on
              <br />
              <span>real-world engineering.</span>
            </h2>
          </div>

          {experience.map((item) => (
            <div className="experience-card" key={item.company}>
              <div className="experience-period">{item.period}</div>

              <div className="experience-details">
                <h3>{item.role}</h3>

                <p className="experience-company">{item.company}</p>

                <p className="experience-description">
                  {item.description}
                </p>

                <div className="project-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className="experience-icon">
                <Server size={24} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section section-wrap" id="contact">
        <p className="eyebrow">05 / LET&apos;S CONNECT</p>

        <h2>
          Let&apos;s build
          <br />
          <span>what comes next.</span>
        </h2>

        <p className="contact-description">
          Interested in Cloud Engineering, Platform Engineering,
          AI Infrastructure, MLOps or SRE opportunities?
          I&apos;m open to connecting with teams across the UAE,
          Middle East and Europe.
        </p>

        <div className="contact-actions">
          <a
            href={`mailto:${socialLinks.email}`}
            className="button button-primary"
          >
            <Mail size={17} /> Email me
          </a>

          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-secondary"
          >
            LinkedIn <ArrowUpRight size={17} />
          </a>

          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-secondary"
          >
            <Code2 size={17} /> GitHub
          </a>
        </div>

        <div className="contact-location">
          <MapPin size={15} /> Based in Pune, India · Open to relocation
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer section-wrap">
        <a href="#home" className="brand">
          PR<span>.</span>
        </a>

        <p>Designed & built by Pradeep Raj</p>

        <a
          href={`mailto:${socialLinks.email}`}
          className="footer-email"
        >
          <Mail size={15} /> Contact me
        </a>

        <span className="copyright">© 2026 Pradeep Raj</span>
      </footer>
    </main>
  );
}
