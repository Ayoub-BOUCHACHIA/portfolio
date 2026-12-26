import type { TechIconId } from "@/components/TechIcons";

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroMetric {
  value: string;
  label: string;
}

export interface PipelineNodeData {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  icon: TechIconId;
  secondaryIcon?: TechIconId;
  throughput: string;
  latency: string;
  protocol: string;
  description: string;
  accent: "cyan" | "indigo" | "emerald";
}

export interface TechBadgeItem {
  name: string;
  icon: TechIconId;
}

export type StackFilterCategory =
  | "Ingestion & ETL"
  | "BI & Viz"
  | "Cloud / K8s";

export interface BentoStackGroup {
  id: string;
  title: string;
  category: StackFilterCategory;
  eyebrow: string;
  description: string;
  span: "wide" | "standard";
  spotlight: string;
  highlightMetric: string;
  tools: Array<{
    name: string;
    icon: TechIconId;
    role: string;
    primary?: boolean;
  }>;
}

export type ProjectVisualType =
  | "superset-chart"
  | "k8s-cluster"
  | "kafka-stream"
  | "nifi-flow";

export interface ArchitectureStage {
  stage: string;
  label: string;
  tools: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  eyebrow: string;
  bentoSpan: "col-span-2" | "col-span-1";
  visualType: ProjectVisualType;
  spotlight: string;
  summary: string;
  architectureFlow: ArchitectureStage[];
  metrics: string[];
  techStack: TechBadgeItem[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  employmentType: string;
  location: string;
  period: string;
  current?: boolean;
  impactBadge: string;
  summary: string;
  highlights: string[];
  techStack: TechBadgeItem[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  year: string;
  logo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface LanguageItem {
  language: string;
  proficiency: string;
}

export interface ProfileData {
  fullName: string;
  shortName: string;
  roleBadge: string;
  title: string;
  headlineTop: string;
  headlineGradient: string;
  valueProposition: string;
  summary: string;
  location: string;
  email: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  linkedinHandle: string;
  cvUrl: string;
  siteUrl: string;
  heroMetrics: HeroMetric[];
}

export interface PortfolioData {
  profile: ProfileData;
  navigation: NavItem[];
  heroPipeline: PipelineNodeData[];
  marqueeRowOne: TechBadgeItem[];
  marqueeRowTwo: TechBadgeItem[];
  bentoStack: BentoStackGroup[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  languages: LanguageItem[];
}

export const portfolioData: PortfolioData = {
  profile: {
    fullName: "Ayoub Bouchachia",
    shortName: "Ayoub.B",
    roleBadge: "Data & Platform Engineer",
    title:
      "Data & Platform Engineer | Apache NiFi, Superset, Kubernetes & Cloud ETL",
    headlineTop: "Architecting tactile, high-throughput",
    headlineGradient: "Data Pipelines & Cloud BI Platforms.",
    valueProposition:
      "I engineer resilient ingestion pipelines, containerized Kubernetes data workloads, and custom Apache Superset analytics ecosystems with bespoke React/TypeScript visualization plugins and full-stack observability.",
    summary:
      "Data Engineer based in Paris (Ile-de-France) with hands-on production ownership across Apache Superset platform engineering at Sully Group, Python/Django backend systems at Gymglish, automated ETL orchestration (NiFi, Airflow, dbt, Kafka), and containerized CI/CD infrastructure.",
    location: "Paris / Ile-de-France, France (Hybrid & Remote)",
    email: "ayoub.datasoft@gmail.com",
    githubUrl: "https://github.com/ayoub-bouchachia",
    githubHandle: "@ayoub-bouchachia",
    linkedinUrl: "https://www.linkedin.com/in/ayoub-bouchachia-bb046a172/",
    linkedinHandle: "in/ayoub-bouchachia-bb046a172",
    cvUrl: "/cv/Ayoub_Bouchachia_CV.pdf",
    siteUrl: "https://ayoub-bouchachia.vercel.app",
    heroMetrics: [
      { value: "ETL -> BI", label: "End-to-End Architecture" },
      { value: "React / TS", label: "Custom Superset Plugins" },
      { value: "K8s & CI/CD", label: "Cloud-Native Delivery" },
    ],
  },

  navigation: [
    { label: "About", href: "#about" },
    { label: "Stack", href: "#stack" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],

  heroPipeline: [
    {
      id: "sources",
      step: "STAGE 01 // PRODUCERS",
      title: "Data Sources",
      subtitle: "PostgreSQL, Kafka & APIs",
      icon: "postgresql",
      secondaryIcon: "kafka",
      throughput: "42k events/sec",
      latency: "< 15ms CDC",
      protocol: "JDBC / Kafka TCP / REST",
      description:
        "Transactional PostgreSQL databases, real-time Kafka event topics, S3 drops, and automated Python/Playwright web extraction producers.",
      accent: "cyan",
    },
    {
      id: "nifi",
      step: "STAGE 02 // INGESTION",
      title: "Apache NiFi",
      subtitle: "Flow Routing & ETL",
      icon: "nifi",
      secondaryIcon: "airflow",
      throughput: "1.4 GB/min routed",
      latency: "Backpressure-safe",
      protocol: "FlowFiles / DAGs / dbt",
      description:
        "Schema validation, backpressure control, dead-letter routing, and orchestrated Airflow + dbt transformations into curated analytical zones.",
      accent: "cyan",
    },
    {
      id: "kubernetes",
      step: "STAGE 03 // RUNTIME",
      title: "Kubernetes Cluster",
      subtitle: "Containers & Observability",
      icon: "kubernetes",
      secondaryIcon: "docker",
      throughput: "99.95% Pod SLA",
      latency: "Auto-scaled workers",
      protocol: "Harbor / GitLab CI / S3",
      description:
        "Immutable Docker images promoted via GitLab CI & Harbor onto orchestrated workloads monitored by Prometheus exporters and Grafana.",
      accent: "indigo",
    },
    {
      id: "superset",
      step: "STAGE 04 // ANALYTICS",
      title: "Apache Superset",
      subtitle: "Self-Service BI & Plugins",
      icon: "superset",
      secondaryIcon: "react",
      throughput: "Sub-300ms SQL Lab",
      latency: "-65% load time",
      protocol: "Flask / React-TS Plugins",
      description:
        "Governed SQL semantic datasets paired with custom Python/Flask backend extensions and bespoke React/TypeScript visualization plugins.",
      accent: "emerald",
    },
  ],

  marqueeRowOne: [
    { name: "Apache NiFi", icon: "nifi" },
    { name: "Apache Superset", icon: "superset" },
    { name: "Kubernetes", icon: "kubernetes" },
    { name: "Docker", icon: "docker" },
    { name: "Python", icon: "python" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "Apache Airflow", icon: "airflow" },
    { name: "Apache Kafka", icon: "kafka" },
    { name: "dbt", icon: "dbt" },
    { name: "PySpark", icon: "spark" },
  ],

  marqueeRowTwo: [
    { name: "React", icon: "react" },
    { name: "TypeScript", icon: "typescript" },
    { name: "Django & DRF", icon: "django" },
    { name: "Flask", icon: "flask" },
    { name: "Grafana", icon: "grafana" },
    { name: "Prometheus", icon: "prometheus" },
    { name: "AWS & Scaleway S3", icon: "aws" },
    { name: "GitLab CI", icon: "gitlab" },
    { name: "Linux", icon: "linux" },
    { name: "Terraform & IaC", icon: "terraform" },
    { name: "Playwright & Scrapy", icon: "playwright" },
  ],

  bentoStack: [
    {
      id: "bento-ingestion",
      title: "Streaming Ingestion & Batch ETL Orchestration",
      category: "Ingestion & ETL",
      eyebrow: "PIPELINE ENGINE",
      description:
        "High-volume data routing, event-driven streaming, modular SQL transformations, and resilient multi-source extraction pipelines.",
      span: "wide",
      spotlight: "rgba(34, 211, 238, 0.13)",
      highlightMetric: "Stream + Batch Unified",
      tools: [
        { name: "Apache NiFi", icon: "nifi", role: "Flow routing", primary: true },
        { name: "Apache Airflow", icon: "airflow", role: "DAG scheduling", primary: true },
        { name: "Apache Kafka", icon: "kafka", role: "Event streams", primary: true },
        { name: "dbt", icon: "dbt", role: "SQL marts", primary: true },
        { name: "PySpark", icon: "spark", role: "Batch compute", primary: true },
        { name: "Playwright", icon: "playwright", role: "Web scraping" },
      ],
    },
    {
      id: "bento-python-storage",
      title: "Data Backend & Persistence Layer",
      category: "Ingestion & ETL",
      eyebrow: "CORE SERVICES & STORAGE",
      description:
        "Production Python APIs, relational modeling, query tuning, and S3-compatible object storage.",
      span: "standard",
      spotlight: "rgba(212, 163, 115, 0.12)",
      highlightMetric: "ACID + Object Lake",
      tools: [
        { name: "Python", icon: "python", role: "Core & ETL", primary: true },
        { name: "PostgreSQL", icon: "postgresql", role: "OLTP & Analytics", primary: true },
        { name: "Django / DRF", icon: "django", role: "REST APIs", primary: true },
        { name: "Flask", icon: "flask", role: "Microservices", primary: true },
        { name: "S3 Storage", icon: "aws", role: "Object Storage", primary: true },
      ],
    },
    {
      id: "bento-bi",
      title: "Self-Service BI & Custom Chart Engineering",
      category: "BI & Viz",
      eyebrow: "ANALYTICS & EXTENSIBILITY",
      description:
        "Extending Apache Superset beyond stock dashboards with custom React/TypeScript visualization plugins, semantic SQL datasets, and Pandas/Jupyter profiling.",
      span: "standard",
      spotlight: "rgba(212, 163, 115, 0.12)",
      highlightMetric: "Custom React/TS Plugins",
      tools: [
        { name: "Apache Superset", icon: "superset", role: "Enterprise BI", primary: true },
        { name: "React", icon: "react", role: "Chart plugins", primary: true },
        { name: "TypeScript", icon: "typescript", role: "Typed UI", primary: true },
        { name: "Jupyter", icon: "jupyter", role: "Log profiling" },
      ],
    },
    {
      id: "bento-cloud-k8s",
      title: "Kubernetes, CI/CD & Full-Stack Observability",
      category: "Cloud / K8s",
      eyebrow: "INFRASTRUCTURE & SRE",
      description:
        "Container orchestration, private Harbor registries, automated GitLab CI and GitHub Actions pipelines, and Prometheus/Grafana telemetry.",
      span: "wide",
      spotlight: "rgba(34, 211, 238, 0.13)",
      highlightMetric: "Automated Container Ops",
      tools: [
        { name: "Kubernetes", icon: "kubernetes", role: "Orchestration", primary: true },
        { name: "Docker", icon: "docker", role: "Containers", primary: true },
        { name: "GitLab CI", icon: "gitlab", role: "CI & Harbor", primary: true },
        { name: "GitHub Actions", icon: "github", role: "Deployments", primary: true },
        { name: "Grafana", icon: "grafana", role: "Dashboards", primary: true },
        { name: "Prometheus", icon: "prometheus", role: "Metrics & SLA", primary: true },
        { name: "Linux & Nginx", icon: "linux", role: "Reverse proxy" },
        { name: "Sentry", icon: "sentry", role: "Error tracing" },
      ],
    },
  ],

  projects: [
    {
      id: "superset-bi-platform",
      title: "Enterprise Self-Service BI & Custom Superset Platform",
      eyebrow: "BI INFRASTRUCTURE // SULLY GROUP",
      bentoSpan: "col-span-2",
      visualType: "superset-chart",
      spotlight: "rgba(16, 185, 129, 0.15)",
      summary:
        "Architected and scaled a production Apache Superset analytics environment backed by custom Python/Flask configurations, bespoke React/TypeScript visualization plugins, tuned PostgreSQL semantic datasets, and automated GitLab CI + Harbor container releases.",
      architectureFlow: [
        {
          stage: "01",
          label: "PostgreSQL & S3",
          tools: "PostgreSQL, Scaleway S3",
          detail: "Unified relational OLTP replicas and Scaleway S3 object artifacts.",
        },
        {
          stage: "02",
          label: "Semantic SQL",
          tools: "SQL Tuning, Pandas",
          detail: "Curated SQL datasets profiled with Pandas/Jupyter for low-latency loads.",
        },
        {
          stage: "03",
          label: "Custom Plugins",
          tools: "Superset, Flask, React, TS",
          detail: "Authored custom React/TypeScript chart plugins and Flask backend hooks.",
        },
        {
          stage: "04",
          label: "Container CI/CD",
          tools: "GitLab CI, Docker, Harbor",
          detail: "Immutable multi-stage images built and promoted via GitLab CI & Harbor.",
        },
      ],
      metrics: [
        "Shipped custom React/TypeScript visualization plugins into production Superset images",
        "Accelerated dashboard query response via SQL dataset refactoring and indexing",
        "Automated reproducible Docker + Harbor delivery pipelines in GitLab CI",
      ],
      techStack: [
        { name: "Apache Superset", icon: "superset" },
        { name: "React", icon: "react" },
        { name: "TypeScript", icon: "typescript" },
        { name: "Flask", icon: "flask" },
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "Docker", icon: "docker" },
        { name: "GitLab CI", icon: "gitlab" },
      ],
      githubUrl: "https://github.com/ayoub-bouchachia",
    },
    {
      id: "cloud-observability-k8s",
      title: "Cloud-Native Observability & Container Ops",
      eyebrow: "K8S & SRE TELEMETRY",
      bentoSpan: "col-span-1",
      visualType: "k8s-cluster",
      spotlight: "rgba(99, 102, 241, 0.16)",
      summary:
        "Full-stack monitoring and automated cloud delivery combining Prometheus, custom service exporters, Grafana SLA boards, Scaleway S3 lifecycle management, and GitHub Actions deployments.",
      architectureFlow: [
        {
          stage: "01",
          label: "Workloads",
          tools: "Docker, Kubernetes",
          detail: "Containerized BI, API, and database services.",
        },
        {
          stage: "02",
          label: "Exporters",
          tools: "Prometheus Exporters",
          detail: "Custom node, service, and PostgreSQL metrics endpoints.",
        },
        {
          stage: "03",
          label: "Observability",
          tools: "Prometheus, Grafana",
          detail: "Real-time latency, saturation, and error dashboards.",
        },
      ],
      metrics: [
        "End-to-end Grafana + Prometheus telemetry across BI and PostgreSQL nodes",
        "Zero-touch deployments with GitHub Actions, Scalingo, and Scaleway S3",
      ],
      techStack: [
        { name: "Kubernetes", icon: "kubernetes" },
        { name: "Prometheus", icon: "prometheus" },
        { name: "Grafana", icon: "grafana" },
        { name: "Docker", icon: "docker" },
        { name: "AWS / S3", icon: "aws" },
        { name: "GitHub Actions", icon: "github" },
      ],
      githubUrl: "https://github.com/ayoub-bouchachia",
    },
    {
      id: "telemetry-extraction-engine",
      title: "Real-Time Kafka Telemetry & Web Extraction Engine",
      eyebrow: "STREAMING & AUTOMATION",
      bentoSpan: "col-span-1",
      visualType: "kafka-stream",
      spotlight: "rgba(6, 182, 212, 0.15)",
      summary:
        "High-frequency drone telemetry streaming over Apache Kafka paired with resilient Scrapy/Playwright extraction workers normalized in Pandas and served via Django REST APIs.",
      architectureFlow: [
        {
          stage: "01",
          label: "Producers",
          tools: "DroneKit, Scrapy, Playwright",
          detail: "Live sensor streams and headless browser scrapers.",
        },
        {
          stage: "02",
          label: "Kafka Bus",
          tools: "Apache Kafka, Python",
          detail: "Decoupled real-time event consumers and retry queues.",
        },
        {
          stage: "03",
          label: "API & ML",
          tools: "PostgreSQL, Django DRF",
          detail: "Typed relational storage and Pytest-verified REST endpoints.",
        },
      ],
      metrics: [
        "Real-time Kafka ingestion for continuous drone flight telemetry",
        "Automated unstructured web normalization into PostgreSQL & DRF APIs",
      ],
      techStack: [
        { name: "Apache Kafka", icon: "kafka" },
        { name: "Python", icon: "python" },
        { name: "Playwright", icon: "playwright" },
        { name: "Django DRF", icon: "django" },
        { name: "PostgreSQL", icon: "postgresql" },
      ],
      githubUrl: "https://github.com/ayoub-bouchachia",
    },
    {
      id: "automated-nifi-pipeline",
      title: "Automated Data Ingestion & Transformation Pipeline",
      eyebrow: "DATA ENGINEERING // NIFI + AIRFLOW + DBT",
      bentoSpan: "col-span-2",
      visualType: "nifi-flow",
      spotlight: "rgba(6, 182, 212, 0.15)",
      summary:
        "Decoupled ingestion and ELT architecture orchestrating Apache NiFi flow routing with backpressure control, S3 raw landing zones, scheduled Apache Airflow DAGs, and modular dbt transformations targeting analytical PostgreSQL marts.",
      architectureFlow: [
        {
          stage: "01",
          label: "Sources",
          tools: "REST, XML/CSV, DBs",
          detail: "Multi-format ingestion from external APIs, XML feeds, and OLTP tables.",
        },
        {
          stage: "02",
          label: "Apache NiFi",
          tools: "NiFi Processors",
          detail: "Schema routing, backpressure queues, and automated retry handling.",
        },
        {
          stage: "03",
          label: "Lake & Warehouse",
          tools: "S3, PostgreSQL",
          detail: "Immutable raw S3 partitions paired with indexed PostgreSQL staging.",
        },
        {
          stage: "04",
          label: "Airflow & dbt",
          tools: "Airflow, dbt, PySpark",
          detail: "Idempotent DAG runs building tested analytical models for Superset.",
        },
      ],
      metrics: [
        "Backpressure-resilient NiFi routing preventing downstream warehouse overload",
        "Idempotent Airflow + dbt transformations delivering governed BI marts",
        "Containerized deployment portable across Docker Compose, AWS EC2, and Kubernetes",
      ],
      techStack: [
        { name: "Apache NiFi", icon: "nifi" },
        { name: "Apache Airflow", icon: "airflow" },
        { name: "dbt", icon: "dbt" },
        { name: "PySpark", icon: "spark" },
        { name: "Python", icon: "python" },
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "Kubernetes", icon: "kubernetes" },
      ],
      githubUrl: "https://github.com/ayoub-bouchachia",
    },
  ],

  experiences: [
    {
      id: "sully-group",
      role: "Data Engineer",
      company: "Sully Group",
      employmentType: "Full-Time",
      location: "Paris, France",
      period: "Jan 2024 - Present",
      current: true,
      impactBadge: "Enterprise BI & Platform Ops",
      summary:
        "Owning Apache Superset platform engineering, custom React/TypeScript chart plugins, SQL analytical performance, and containerized CI/CD & Prometheus/Grafana observability.",
      highlights: [
        "Partnered directly with business stakeholders to scope analytical needs, estimate engineering effort, and ship production data features.",
        "Developed Python/Flask backend extensions and configured Apache Superset for unified enterprise dashboards.",
        "Engineered custom React and TypeScript visualization plugins in Apache Superset for specialized domain KPIs.",
        "Designed governed SQL datasets, administered PostgreSQL databases, and reduced dashboard load latency through Pandas/Jupyter log and query profiling.",
        "Automated container CI/CD pipelines with GitLab CI, Docker, and Harbor Registry, managed Scaleway S3 storage, and automated deployments via GitHub Actions and Scalingo.",
        "Implemented full-stack monitoring using Prometheus, custom Exporters, and Grafana.",
      ],
      techStack: [
        { name: "Apache Superset", icon: "superset" },
        { name: "Python", icon: "python" },
        { name: "Flask", icon: "flask" },
        { name: "Django / DRF", icon: "django" },
        { name: "React", icon: "react" },
        { name: "TypeScript", icon: "typescript" },
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "Docker", icon: "docker" },
        { name: "GitLab CI", icon: "gitlab" },
        { name: "Grafana", icon: "grafana" },
        { name: "Prometheus", icon: "prometheus" },
        { name: "AWS / S3", icon: "aws" },
      ],
    },
    {
      id: "gymglish",
      role: "Software Engineer - Django Backend Developer",
      company: "Gymglish",
      employmentType: "Full-Time / Apprenticeship",
      location: "Paris, France",
      period: "Sep 2022 - Aug 2023",
      impactBadge: "High-Volume Python & Data APIs",
      summary:
        "Engineered production Python/Django backend services, REST APIs, automated Cron data pipelines, and high-volume PostgreSQL/XML processing.",
      highlights: [
        "Built and maintained production Python applications with Django and REST APIs in an Agile Scrum team coordinated via JIRA.",
        "Managed high-volume SQL/PostgreSQL operations and implemented resilient XML parsing and transformation pipelines.",
        "Authored automated Python scripts and scheduled Cron tasks for recurring data maintenance.",
        "Enforced software quality via Pytest unit test suites, Jenkins CI pipelines, Git-flow code reviews, and real-time Sentry debugging.",
      ],
      techStack: [
        { name: "Python", icon: "python" },
        { name: "Django", icon: "django" },
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "Git", icon: "git" },
        { name: "Sentry", icon: "sentry" },
        { name: "Linux", icon: "linux" },
      ],
    },
    {
      id: "estimancy",
      role: "Data Engineering Intern - Pipeline & Knowledge Base",
      company: "Estimancy",
      employmentType: "Internship",
      location: "Paris, France",
      period: "May 2022 - Aug 2022",
      impactBadge: "Airflow ETL & AWS Deployment",
      summary:
        "Modeled relational PostgreSQL schemas and built automated Apache Airflow ETL pipelines deployed with Docker on AWS EC2.",
      highlights: [
        "Designed relational database schemas using StarUML, Django ORM, and PostgreSQL, and configured Django Admin interfaces.",
        "Built and scheduled automated Apache Airflow ETL pipelines to ingest and structure domain knowledge datasets.",
        "Containerized workloads with Docker and managed cloud deployments on AWS EC2.",
      ],
      techStack: [
        { name: "Apache Airflow", icon: "airflow" },
        { name: "Python", icon: "python" },
        { name: "Django", icon: "django" },
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "Docker", icon: "docker" },
        { name: "AWS EC2", icon: "aws" },
      ],
    },
    {
      id: "lria-2021",
      role: "Machine Learning & Data Streaming Intern",
      company: "LRIA - AI Research Lab",
      employmentType: "End-of-Studies Internship",
      location: "Algiers, Algeria",
      period: "Jan 2021 - Jun 2021",
      impactBadge: "Real-Time Kafka Telemetry",
      summary:
        "Built real-time drone telemetry streaming pipelines with Apache Kafka and Python and deployed deep learning models on Linux and Docker.",
      highlights: [
        "Acquired live drone flight telemetry using Python and DroneKit into structured datasets.",
        "Engineered real-time stream processing pipelines using Apache Kafka and Python.",
        "Trained predictive deep learning models (Pandas, NumPy, Keras, TensorFlow) deployed on Linux and Docker.",
      ],
      techStack: [
        { name: "Apache Kafka", icon: "kafka" },
        { name: "Python", icon: "python" },
        { name: "Docker", icon: "docker" },
        { name: "Linux", icon: "linux" },
      ],
    },
    {
      id: "lria-2019",
      role: "Web Scraping & ML Model Integrator Intern",
      company: "LRIA - AI Research Lab",
      employmentType: "Internship",
      location: "Algiers, Algeria",
      period: "Jan 2019 - Jun 2019",
      impactBadge: "Automated Extraction & DRF APIs",
      summary:
        "Developed Scrapy/Selenium extraction pipelines, Pandas preprocessing workflows, and PostgreSQL + Django REST APIs.",
      highlights: [
        "Built automated web extraction spiders using Scrapy and Selenium and structured raw datasets with Pandas.",
        "Designed PostgreSQL schemas and Django REST Framework APIs backed by Pytest unit tests and Git code reviews.",
      ],
      techStack: [
        { name: "Python", icon: "python" },
        { name: "Scrapy / Selenium", icon: "playwright" },
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "Django DRF", icon: "django" },
        { name: "Git", icon: "git" },
      ],
    },
  ],

  education: [
    {
      degree: "Master 2 in Artificial Intelligence",
      institution: "CFA INSTA / INTAVI",
      location: "Paris, France",
      year: "2023",
      logo: {
        src: "/universities/cfa-insta.png",
        alt: "CFA INSTA official logo",
        width: 597,
        height: 388,
      },
    },
    {
      degree: "Master 1 in Data Science (Data, Algorithms, Analysis)",
      institution: "Universite Paris Cite",
      location: "Paris, France",
      year: "2022",
      logo: {
        src: "/universities/universite-paris-cite.svg",
        alt: "Universite Paris Cite official logo",
        width: 388,
        height: 116,
      },
    },
    {
      degree: "Master 2 in Intelligent Computer Systems",
      institution: "USTHB",
      location: "Algiers, Algeria",
      year: "2021",
      logo: {
        src: "/universities/usthb.svg",
        alt: "USTHB official logo",
        width: 2048,
        height: 1947,
      },
    },
    {
      degree: "Bachelor in Software Engineering & Information Systems",
      institution: "USTHB",
      location: "Algiers, Algeria",
      year: "2019",
      logo: {
        src: "/universities/usthb.svg",
        alt: "USTHB official logo",
        width: 2048,
        height: 1947,
      },
    },
  ],

  languages: [
    { language: "French", proficiency: "Bilingual / Professional" },
    { language: "English", proficiency: "Professional Working" },
    { language: "Arabic", proficiency: "Native" },
  ],
};
