
import Image from "next/image";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  BrainCircuit,
  Cloud,
  Code2,
  Container,
  Cpu,
  Download,
  Layers,
  Mail,
  MapPin,
  Network,
  Server,
  ShieldCheck,
  Workflow,
  Terminal,
  GitBranch,
  Database,
  Lock,
} from "lucide-react";

const socialLinks = {
  linkedin: "https://www.linkedin.com/in/pradeep-raj-0a000821a/",
  github: "https://github.com/imcloudengineer",
  email: "imcloudengineer@gmail.com",
};

const skills = [
  { name: "Platform Engineering", detail: "Cloud-native platforms & automation", icon: Layers },
  { name: "AI Infrastructure", detail: "LLM serving & AI platforms", icon: BrainCircuit },
  { name: "Cloud Engineering", detail: "AWS & Microsoft Azure", icon: Cloud },
  { name: "Kubernetes", detail: "EKS & container orchestration", icon: Boxes },
  { name: "Infrastructure as Code", detail: "Terraform & automation", icon: Terminal },
  { name: "SRE & DevSecOps", detail: "Reliability, security & observability", icon: ShieldCheck },
];

const technologies = [
  "AWS", "Microsoft Azure", "Amazon EKS", "EC2", "VPC", "IAM",
  "S3", "Lambda", "Terraform", "Terragrunt", "Docker", "Kubernetes",
  "Helm", "GitLab CI/CD", "Jenkins", "Argo CD", "Azure DevOps",
  "Prometheus", "Grafana", "CloudWatch", "OpenTelemetry",
  "Kong", "Envoy", "Vault", "Python", "Bash", "MLOps",
  "LLMOps", "FastAPI", "vLLM",
];

const architectures = [
  {
    number: "01",
    title: "AWS EKS Cloud Platform",
    category: "CLOUD & PLATFORM ENGINEERING",
    description:
      "A reference architecture for deploying secure, scalable container workloads on AWS using Kubernetes, infrastructure automation and controlled network access.",
    icon: Cloud,
    steps: [
      { label: "Users", detail: "Application traffic", icon: Network },
      { label: "AWS VPC", detail: "Public & private subnets", icon: Cloud },
      { label: "Load Balancer", detail: "Ingress traffic", icon: Server },
      { label: "Amazon EKS", detail: "Kubernetes cluster", icon: Boxes },
      { label: "Workloads", detail: "Containerized apps", icon: Container },
    ],
    foundation: ["Terraform", "IAM & RBAC", "Security Groups", "CloudWatch"],
  },
  {
    number: "02",
    title: "CI/CD & GitOps Delivery",
    category: "DEVOPS AUTOMATION",
    description:
      "A delivery workflow illustrating source control, automated build and image publishing, followed by GitOps-based deployment to Kubernetes.",
    icon: Workflow,
    steps: [
      { label: "Git Repository", detail: "Source code", icon: GitBranch },
      { label: "CI Pipeline", detail: "Build & test", icon: Workflow },
      { label: "Container Registry", detail: "Versioned images", icon: Database },
      { label: "Argo CD", detail: "GitOps sync", icon: GitBranch },
      { label: "Kubernetes", detail: "Application rollout", icon: Boxes },
    ],
    foundation: ["GitLab CI", "Jenkins", "Docker", "Helm"],
  },
  {
    number: "03",
    title: "AI & LLM Infrastructure",
    category: "AI PLATFORM ENGINEERING",
    description:
      "A portfolio reference architecture for serving language models through an API layer and containerized inference workloads on Kubernetes.",
    icon: BrainCircuit,
    steps: [
      { label: "Client", detail: "Inference request", icon: Network },
      { label: "FastAPI", detail: "API layer", icon: Server },
      { label: "vLLM", detail: "Inference engine", icon: Cpu },
      { label: "LLM Model", detail: "Model serving", icon: BrainCircuit },
      { label: "Kubernetes", detail: "Container platform", icon: Boxes },
    ],
    foundation: ["Python", "Docker", "Kubernetes", "Observability"],
  },
];

const projects = [
  {
    number: "01",
    title: "Enterprise Cloud Platform Engineering",
    category: "CLOUD & PLATFORM ENGINEERING",
    description:
      "Enterprise cloud infrastructure and Kubernetes platform engineering involving AWS EKS, Terraform, secure networking, Helm deployments and production operations.",
    stack: ["AWS", "EKS", "Terraform", "Helm"],
    icon: Cloud,
    status: "Enterprise experience",
  },
  {
    number: "02",
    title: "GitOps & CI/CD Automation",
    category: "DEVOPS AUTOMATION",
    description:
      "Software delivery automation, container image pipelines and GitOps-based deployment practices designed to improve release consistency and operational efficiency.",
    stack: ["GitLab CI", "Jenkins", "Argo CD", "Docker"],
    icon: Workflow,
    status: "Enterprise experience",
  },
  {
    number: "03",
    title: "Production Observability & Reliability",
    category: "SRE & OBSERVABILITY",
    description:
      "Monitoring, metrics, dashboards and operational visibility using observability tools to support reliable enterprise workloads and production operations.",
    stack: ["Prometheus", "Grafana", "CloudWatch", "OpenTelemetry"],
    icon: Activity,
    status: "Enterprise experience",
  },
  {
    number: "04",
    title: "AI Infrastructure & LLM Platform",
    category: "AI PLATFORM ENGINEERING",
    description:
      "Hands-on portfolio initiative exploring containerized LLM inference, Python APIs, Kubernetes deployment, infrastructure automation and AI workload observability.",
    stack: ["Python", "FastAPI", "vLLM", "Kubernetes"],
    icon: Cpu,
    status: "Portfolio project · In progress",
  },
];

const experience = [
  {
    period: "JUL 2021 — PRESENT",
    role: "Senior DevOps Engineer / Consultant",
    company: "Capgemini Technology Services India Limited",
    description:
      "Supporting enterprise cloud and platform engineering initiatives. Responsibilities include AWS infrastructure, Kubernetes workloads, CI/CD automation, Terraform-based infrastructure provisioning, monitoring, troubleshooting and production reliability.",
    achievements: [
      "Automated Java application build and deployment workflows.",
      "Implemented Terraform remote state management using AWS S3 and DynamoDB.",
      "Worked with AWS networking, compute, IAM and load-balancing infrastructure.",
      "Supported production incidents and Kubernetes-based application platforms.",
    ],
    tags: ["AWS", "Kubernetes", "Terraform", "CI/CD", "DevSecOps"],
  },
];

function ResumeButton({ secondary = false }: { secondary?: boolean }) {
  return (
    <a
      href="/resume.pdf"
      download="Pradeep_Raj_Senior_Cloud_DevOps_Engineer.pdf"
      className={secondary ? "button button-secondary" : "button button-primary"}
    >
      <Download size={17} />
      Download Resume
    </a>
  );
}

function ArchitectureCard({
  architecture,
}: {
  architecture: (typeof architectures)[number];
}) {
  const Icon = architecture.icon;

  return (
    <article className="architecture-project-card">
      <div className="architecture-project-top">
        <span>{architecture.number} / 03</span>
        <Icon size={24} />
      </div>

      <p className="project-category">{architecture.category}</p>
      <h3>{architecture.title}</h3>
      <p className="architecture-description">{architecture.description}</p>

      <div className="architecture-flow">
        {architecture.steps.map((step, index) => {
          const StepIcon = step.icon;

          return (
            <div className="architecture-flow-item" key={step.label}>
              <div className="architecture-node">
                <StepIcon size={20} />
                <strong>{step.label}</strong>
                <span>{step.detail}</span>
              </div>

              {index < architecture.steps.length - 1 && (
                <ArrowRight className="architecture-arrow" size={18} />
              )}
            </div>
          );
        })}
      </div>

      <div className="architecture-foundation">
        <div className="architecture-foundation-title">
          <Lock size={14} />
          PLATFORM & ENGINEERING LAYERS
        </div>
        <div className="project-tags">
          {architecture.foundation.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="brand" aria-label="Pradeep Raj home">
          PR<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#expertise">Expertise</a>
          <a href="#architecture">Architecture</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-links">
          <a href="/resume.pdf" className="nav-cta" download="Pradeep_Raj_Resume.pdf">
            Resume <Download size={15} />
          </a>
        </div>
      </nav>

      <section className="hero section-wrap" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot" />
            OPEN TO INTERNATIONAL OPPORTUNITIES
          </div>

          <p className="eyebrow">HELLO, I'M PRADEEP RAJ</p>

          <h1>
            Engineering
            <br />
            <span>Cloud Platforms.</span>
            <br />
            Enabling AI<span className="accent">.</span>
          </h1>

          <p className="hero-description">
            Senior Cloud & DevOps Engineer with 10 years of experience
            in enterprise cloud infrastructure, Kubernetes, automation
            and production operations. Focused on Platform Engineering,
            cloud-native architecture and expanding into AI Infrastructure,
            MLOps and LLMOps.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              Explore my work <ArrowUpRight size={17} />
            </a>
            <ResumeButton secondary />
            <a href="#contact" className="button button-secondary">
              Contact me
            </a>
          </div>

          <div className="hero-location">
            <MapPin size={15} />
            Pune, India <span>•</span> Open to UAE, Middle East and Europe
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
          <span>Container platforms</span>
        </div>
        <div className="stat">
          <strong>AI</strong>
          <span>Infrastructure focus</span>
        </div>
      </section>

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
              I'm a Senior Cloud & DevOps Engineer with 10 years of
              experience in cloud infrastructure, automation,
              Kubernetes and enterprise production operations.
            </p>
            <p>
              My experience includes AWS, Azure cloud support,
              Kubernetes, Terraform, Docker, Helm, GitLab CI/CD,
              Jenkins, Argo CD, monitoring, infrastructure automation
              and DevSecOps.
            </p>
            <p>
              I enjoy designing reliable infrastructure, automating
              complex deployments, improving platform operations and
              solving production engineering challenges.
            </p>
            <p>
              I'm also developing practical skills in AI Infrastructure,
              LLM inference, MLOps and LLMOps through hands-on
              portfolio projects.
            </p>
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">
              Connect on LinkedIn <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="about-note">
            <span className="note-symbol">&ldquo;</span>
            <h3>
              Great platforms simplify complexity and empower
              engineering teams to innovate faster.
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
                  <div className="skill-icon"><Icon size={23} /></div>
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
              {technologies.map((tech) => <span key={tech}>{tech}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* NEW CLOUD ARCHITECTURE SECTION */}
      <section className="content-section architecture-section" id="architecture">
        <div className="section-wrap">
          <div className="section-heading">
            <p className="eyebrow">03 / CLOUD ARCHITECTURE</p>
            <h2>
              How modern platforms
              <br />
              <span>are designed and delivered.</span>
            </h2>
            <p className="section-intro">
              Reference architecture diagrams illustrating cloud platform
              engineering, GitOps delivery and AI inference infrastructure.
            </p>
          </div>

          <div className="architecture-grid">
            {architectures.map((architecture) => (
              <ArchitectureCard
                key={architecture.number}
                architecture={architecture}
              />
            ))}
          </div>

          <p className="architecture-disclaimer">
            These are illustrative reference architectures for portfolio
            demonstration. They are not representations of confidential
            customer environments or claims of completed deployments.
          </p>
        </div>
      </section>

      <section className="content-section section-wrap" id="projects">
        <div className="section-heading">
          <p className="eyebrow">04 / ENGINEERING WORK & PROJECTS</p>
          <h2>
            Engineering solutions
            <br />
            <span>for modern infrastructure.</span>
          </h2>
          <p className="section-intro">
            Selected enterprise engineering experience and hands-on
            portfolio initiatives. Client-specific implementation
            details are generalized to respect confidentiality.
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
                  {project.stack.map((item) => <span key={item}>{item}</span>)}
                </div>
                <p className="project-category project-status">{project.status}</p>
              </article>
            );
          })}
        </div>

        <div className="github-project-link">
          <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-link">
            Explore my GitHub projects <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <section className="content-section experience-section" id="experience">
        <div className="section-wrap">
          <div className="section-heading">
            <p className="eyebrow">05 / PROFESSIONAL EXPERIENCE</p>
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
                <p className="experience-description">{item.description}</p>
                <ul className="achievement-list">
                  {item.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
                <div className="project-tags">
                  {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </div>
              <div className="experience-icon"><Server size={24} /></div>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <p className="eyebrow">06 / LET'S CONNECT</p>
        <h2>
          Let's build
          <br />
          <span>what comes next.</span>
        </h2>
        <p className="contact-description">
          Interested in Cloud Engineering, Platform Engineering,
          AI Infrastructure, MLOps, LLMOps or SRE opportunities?
          I'm open to connecting with recruiters, engineering leaders
          and teams across the UAE, Middle East and Europe.
        </p>

        <div className="contact-actions">
          <a href={`mailto:${socialLinks.email}`} className="button button-primary">
            <Mail size={17} /> Email me
          </a>
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="button button-secondary">
            LinkedIn <ArrowUpRight size={17} />
          </a>
          <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="button button-secondary">
            <Code2 size={17} /> GitHub
          </a>
          <ResumeButton secondary />
        </div>

        <div className="contact-location">
          <MapPin size={15} />
          Based in Pune, India · Open to international relocation
        </div>
        <p className="contact-email">
          <a href={`mailto:${socialLinks.email}`} className="text-link">{socialLinks.email}</a>
        </p>
      </section>

      <footer className="footer section-wrap">
        <a href="#home" className="brand">PR<span>.</span></a>
        <p>Cloud • DevOps • Platform Engineering • AI Infrastructure</p>
        <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="footer-email">
          LinkedIn <ArrowUpRight size={15} />
        </a>
        <span className="copyright">© 2026 Pradeep Raj</span>
      </footer>
    </main>
  );
}
