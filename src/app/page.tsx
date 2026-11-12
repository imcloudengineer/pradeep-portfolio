import Image from "next/image";
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  Boxes,
  Cloud,
  Code2,
  Container,
  Layers,
  Mail,
  MapPin,
  Server,
  ShieldCheck,
  Workflow,
  Terminal,
} from "lucide-react";

const skills = [
  { name: "AWS", detail: "Cloud infrastructure", icon: Cloud },
  { name: "Kubernetes", detail: "Container orchestration", icon: Boxes },
  { name: "Terraform", detail: "Infrastructure as Code", icon: Layers },
  { name: "CI/CD", detail: "Delivery automation", icon: Workflow },
  { name: "Observability", detail: "Monitoring & reliability", icon: Activity },
  { name: "DevSecOps", detail: "Security & governance", icon: ShieldCheck },
];

const technologies = [
  "AWS", "EKS", "EC2", "VPC", "IAM", "S3", "Lambda",
  "Terraform", "Terragrunt", "Docker", "Kubernetes", "Helm",
  "GitLab CI", "Jenkins", "Argo CD", "Prometheus", "Grafana",
  "CloudWatch", "OpenTelemetry", "Kong", "Envoy", "Vault",
  "Python", "Bash", "LLMOps",
];

const projects = [
  {
    number: "01",
    title: "Cloud-native platform engineering",
    category: "CLOUD INFRASTRUCTURE",
    description:
      "Designing and operating scalable cloud environments with Kubernetes, AWS, Infrastructure as Code and secure networking.",
    stack: ["AWS", "EKS", "Terraform", "Helm"],
    icon: Cloud,
  },
  {
    number: "02",
    title: "CI/CD & GitOps automation",
    category: "DEVOPS AUTOMATION",
    description:
      "Building automated delivery workflows, container image pipelines and GitOps-based deployment practices for reliable releases.",
    stack: ["GitLab CI", "Jenkins", "Argo CD", "Docker"],
    icon: Workflow,
  },
  {
    number: "03",
    title: "Observability & reliability",
    category: "SRE / MONITORING",
    description:
      "Improving platform visibility through metrics, centralized monitoring, distributed tracing and actionable operational insights.",
    stack: ["Prometheus", "Grafana", "CloudWatch", "OpenTelemetry"],
    icon: Activity,
  },
  {
    number: "04",
    title: "API gateway & platform security",
    category: "PLATFORM ENGINEERING",
    description:
      "Implementing API gateway capabilities, traffic controls, authentication integrations and secure service communication.",
    stack: ["Kong", "Envoy", "TLS", "IAM"],
    icon: ShieldCheck,
  },
];

const experience = [
  {
    period: "2021 — PRESENT",
    role: "Senior DevOps Engineer",
    company: "Capgemini",
    description:
      "Working on enterprise cloud and platform engineering initiatives, supporting AWS infrastructure, Kubernetes workloads, CI/CD automation, observability and production reliability.",
    tags: ["AWS", "Kubernetes", "Terraform", "DevOps", "SRE"],
  },
];

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="brand">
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
          href="https://www.linkedin.com/in/pradeep-raj-0a000821a/"
          target="_blank"
          rel="noreferrer"
          className="nav-cta"
        >
          Let's connect <ArrowUpRight size={15} />
        </a>
      </nav>

      <section className="hero section-wrap" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot" />
            CLOUD • DEVOPS • PLATFORM ENGINEERING
          </div>

          <p className="eyebrow">HELLO, I'M PRADEEP RAJ</p>

          <h1>
            Building the
            <br />
            <span>cloud.</span> Automating
            <br />
            the future<span className="accent">.</span>
          </h1>

          <p className="hero-description">
            Senior DevOps Engineer with 10 years of experience building
            reliable cloud infrastructure, automating delivery pipelines
            and engineering scalable platforms.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              Explore my work <ArrowUpRight size={17} />
            </a>
            <a href="#contact" className="button button-secondary">
              Get in touch
            </a>
          </div>

          <div className="hero-location">
            <MapPin size={15} />
            Pune, India <span>•</span> Open to global opportunities
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-glow" />

          <div className="profile-image-wrapper">
            <Image
              src="/images/pradeep.jpg"
              alt="Pradeep Raj - Senior DevOps Engineer"
              width={420}
              height={420}
              priority
              className="profile-image"
            />
          </div>

          <div className="floating-chip chip-top">
            <Cloud size={17} /> AWS Cloud
          </div>

          <div className="floating-chip chip-bottom">
            <Container size={17} /> Kubernetes
          </div>

          <div className="visual-caption">
            ENGINEERING FOR SCALE & RELIABILITY
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          <ArrowDown size={16} /> SCROLL TO EXPLORE
        </a>
      </section>

      <section className="stats-strip">
        <div className="stat">
          <strong>10</strong>
          <span>Years of experience</span>
        </div>
        <div className="stat">
          <strong>AWS</strong>
          <span>Cloud ecosystem</span>
        </div>
        <div className="stat">
          <strong>Cloud</strong>
          <span>Native engineering</span>
        </div>
        <div className="stat">
          <strong>DevOps</strong>
          <span>Automation mindset</span>
        </div>
      </section>

      <section className="content-section section-wrap" id="about">
        <div className="section-heading">
          <p className="eyebrow">01 / ABOUT ME</p>
          <h2>
            Engineering reliable systems.
            <br />
            <span>Enabling better ideas.</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p>
              I’m a Senior DevOps Engineer passionate about cloud
              infrastructure, automation and building resilient platforms.
            </p>
            <p>
              My work focuses on simplifying complex infrastructure,
              improving deployment reliability and helping engineering
              teams deliver software with confidence.
            </p>
            <p>
              I enjoy solving production challenges, learning emerging
              technologies and exploring how AI can improve cloud and
              platform operations.
            </p>
            <a
              href="https://www.linkedin.com/in/pradeep-raj-0a000821a/"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              More about my journey <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="about-note">
            <span className="note-symbol">“</span>
            <h3>
              Good infrastructure should make engineering teams faster,
              safer and more confident.
            </h3>
            <span className="note-footer">MY ENGINEERING PHILOSOPHY</span>
          </div>
        </div>
      </section>

      <section className="content-section expertise-section" id="expertise">
        <div className="section-wrap">
          <div className="section-heading">
            <p className="eyebrow">02 / CORE EXPERTISE</p>
            <h2>
              Technology meets
              <br />
              <span>engineering excellence.</span>
            </h2>
            <p className="section-intro">
              The tools and technologies I use to build, automate and
              operate modern cloud platforms.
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

      <section className="content-section section-wrap" id="projects">
        <div className="section-heading">
          <p className="eyebrow">03 / SELECTED WORK</p>
          <h2>
            Building things that
            <br />
            <span>work at scale.</span>
          </h2>
          <p className="section-intro">
            A selection of engineering areas and platform initiatives
            I have worked on. Details are generalized to respect
            client and employer confidentiality.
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
                <p className="project-description">{project.description}</p>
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

      <section className="content-section experience-section" id="experience">
        <div className="section-wrap">
          <div className="section-heading">
            <p className="eyebrow">04 / EXPERIENCE</p>
            <h2>
              The journey so far<span>.</span>
            </h2>
          </div>

          {experience.map((item) => (
            <div className="experience-card" key={item.company}>
              <div className="experience-period">{item.period}</div>
              <div className="experience-details">
                <h3>{item.role}</h3>
                <p className="experience-company">{item.company}</p>
                <p className="experience-description">{item.description}</p>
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

      <section className="contact-section section-wrap" id="contact">
        <p className="eyebrow">05 / LET'S CONNECT</p>
        <h2>
          Have a challenge?
          <br />
          <span>Let's engineer a solution.</span>
        </h2>
        <p className="contact-description">
          Interested in cloud engineering, DevOps, SRE or platform
          engineering opportunities? Let's connect and exchange ideas.
        </p>

        <div className="contact-actions">
          <a
            href="https://www.linkedin.com/in/pradeep-raj-0a000821a/"
            target="_blank"
            rel="noreferrer"
            className="button button-primary"
          >
            Connect on LinkedIn <ArrowUpRight size={17} />
          </a>
          <a
            href="https://github.com/imcloudengineer"
            target="_blank"
            rel="noreferrer"
            className="button button-secondary"
          >
            <Code2 size={17} /> Explore GitHub
          </a>
        </div>

        <div className="contact-location">
          <MapPin size={15} /> Based in Pune, India
        </div>
      </section>

      <footer className="footer section-wrap">
        <a href="#home" className="brand">
          PR<span>.</span>
        </a>
        <p>Designed & built by Pradeep Raj</p>
        <a href="mailto:YOUR_EMAIL@example.com" className="footer-email">
          <Mail size={15} /> Add your email
        </a>
        <span className="copyright">
          © 2026 Pradeep Raj
        </span>
      </footer>
    </main>
  );
}
