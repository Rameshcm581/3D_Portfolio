// Public portfolio content. Keep confidential drafts outside this repository.

export type SkillGroup = {
  id: string;
  title: string;
  skills: string[];
};

export type PortfolioProject = {
  shortTitle: string;
  specialty: string;
  id: string;
  title: string;
  category: "personal" | "professional";
  summary: string;
  problem?: string;
  solution?: string;
  highlights: string[];
  technologies: string[];
  featured: boolean;
  /** Keep false until you have confirmed this employer-related work can be shown publicly. */
  showOnPortfolio: boolean;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  image: string | null;
};

export const portfolio = {
  person: {
    name: "Ramesh C",
    shortName: "Ramesh",
    role: "Software Engineer",
    headline:
      "I build backend systems, automate workflows, and connect products through reliable APIs.",
    location: "Erode, Tamil Nadu, India",
    email: "rameshc182003@gmail.com",
    socialLinks: [
      {
        label: "GitHub",
        url: "https://github.com/Rameshcm581",
      },
      {
        label: "LinkedIn",
        url: "https://linkedin.com/in/rameshc581mc",
      },
    ],
    /** Add the exported PDF to public assets and update the href before showing a download button. */
    resume: {
      label: "Download Resume",
      href: null as string | null,
      variants: [
        { label: "Software Engineer Resume", href: null as string | null },
        { label: "Python Automation Engineer Resume", href: null as string | null },
      ],
    },
  },

  site: {
    title: "Ramesh C | Python & FastAPI Software Engineer",
    description:
      "Portfolio of Ramesh C, a software engineer focused on Python, FastAPI, backend systems, workflow automation, and applied AI.",
    /** Set this when your final domain is known. */
    canonicalUrl: null as string | null,
    socialPreviewImage: "/social-preview.png",
  },

  hero: {
    eyebrow: "BACKEND ENGINEERING · AUTOMATION · APPLIED AI",
    techPills: ["Python", "FastAPI", "Microservices", "REST APIs", "PostgreSQL", "MySQL", "Docker", "Playwright", "Applied AI"],
    title: "Building systems that make complex work simpler.",
    description:
      "I build Python and FastAPI services, automate laboratory workflows, and integrate AI into products.",
    primaryCta: { label: "View Projects", href: "#projects" },
    secondaryCta: { label: "Get In Touch", href: "#contact" },
    availabilityText: null as string | null,
  },

  about: {
    heading: "Engineering reliable systems, from APIs to workflows.",
    paragraphs: [
      "I’m a software engineer with 1.5+ years of experience building Python and FastAPI services, integrating REST APIs, and automating workflows for healthcare, mobility, and hospitality products.",
      "My work has included microservice-based platforms, authentication and role-based access control, database-backed business workflows, scheduled monitoring and alerts, payment and notification integrations, and applications that use AI and computer vision.",
      "I enjoy solving practical engineering problems: making systems easier to operate, keeping workflows dependable, and turning complex requirements into maintainable software.",
    ],
    focusAreas: [
      "Backend engineering and API design",
      "Workflow and browser automation",
      "Database-backed applications",
      "Applied AI and computer vision",
    ],
  },

  highlights: [
    {
      value: "100+",
      label: "REST APIs delivered",
      note: "Reported in professional experience",
    },
    {
      value: "11+",
      label: "Independently deployable backend services",
      note: "Backend development",
    },
    {
      value: "5",
      label: "Independent microservices",
      note: "Product engineering",
    },
    {
      value: "40+",
      label: "Database models",
      note: "Product engineering",
    },
  ],

  skills: [
    {
      id: "languages",
      title: "Languages",
      skills: ["Python", "Java", "C", "JavaScript"],
    },
    {
      id: "backend",
      title: "Backend & APIs",
      skills: [
        "FastAPI",
        "REST API Integration",
        "Microservices",
        "SQLAlchemy",
        "JWT Authentication",
        "Role-Based Access Control (RBAC)",
        "Workflow Automation",
      ],
    },
    {
      id: "databases",
      title: "Databases",
      skills: ["MySQL", "PostgreSQL"],
    },
    {
      id: "automation",
      title: "Automation & Testing",
      skills: ["Playwright", "pytest", "Browser Automation", "Scheduled Monitoring"],
    },
    {
      id: "ai",
      title: "AI & Computer Vision",
      skills: ["YOLO", "YOLOv8", "OpenCV", "Rasa", "Ollama", "Retrieval-Augmented Generation (RAG)"],
    },
    {
      id: "devops",
      title: "DevOps & Observability",
      skills: ["Linux", "Bash", "Docker", "Git", "GitHub Actions", "Grafana"],
    },
    {
      id: "frontend",
      title: "Frontend & Mobile",
      skills: ["React", "TypeScript", "Flutter", "HTML", "CSS", "Bootstrap", "Tailwind CSS"],
    },
    {
      id: "integrations",
      title: "Integrations & Platforms",
      skills: ["Firebase", "Razorpay", "Paytm", "SendGrid", "mTalkz", "Google Maps", "Zoom", "Power BI"],
    },
  ] satisfies SkillGroup[],

  experience: [
    {
      id: "younder-bots",
      role: "Software Developer",
      organization: "Younder Bots (OPC) Private Limited",
      location: null as string | null,
      startDate: "2025-03",
      endDate: null as string | null,
      dateLabel: "Mar 2025 – Present",
      summary:
        "Developing backend services and product workflows across healthcare, AI customer support, hospitality, mobility, and entrepreneurship platforms.",
      highlights: [
        "Developed a Python/FastAPI microservices platform with 11+ independently deployable backend services behind a centralized API Gateway, containerized with Docker.",
        "Automated laboratory workflows through analyzer integration, including specimen tracking, quality control, delta checks, critical-value alerts, result verification, and automated reporting.",
        "Implemented healthcare workflows spanning patient registration, appointments, clinical documentation, pharmacy, inventory, billing, and insurance/NHIS claims.",
        "Implemented RBAC, JWT authentication, audit trails, API rate limiting, and correlation-ID request tracing across services.",
        "Built an AI-powered customer-support platform using Rasa, a knowledge base, and local LLMs through Ollama, with human-agent fallback and tenant-level isolation.",
        "Contributed to hospitality and mobility services covering reservations, front-office operations, rides, pricing, payments, billing, and notifications.",
      ],
    },
  ],

  projects: [
    {
      id: "sitewatch",
      shortTitle: "SiteWatch Monitoring",
      specialty: "Microservices & Scheduled Automation",
      title: "SiteWatch: Website, TLS & Domain Monitoring",
      category: "personal",
      summary:
        "A monitoring platform that checks website availability and tracks TLS certificate and domain expiry, with automated alerts.",
      problem:
        "Website downtime and certificate or domain expiry can go unnoticed without recurring checks and timely notifications.",
      solution:
        "Built an API Gateway and six FastAPI microservices for scheduled monitoring, alert delivery, billing, and automated testing.",
      highlights: [
        "Checks website uptime every five minutes and TLS/domain expiry daily.",
        "Sends automated email alerts for downtime and approaching expiry.",
        "Includes Stripe billing and GitHub Actions CI with Playwright tests.",
      ],
      technologies: ["Python", "FastAPI", "APScheduler", "PostgreSQL", "Docker", "SendGrid", "Stripe", "React", "GitHub Actions", "Playwright"],
      featured: true,
      showOnPortfolio: true,
      githubUrl: null,
      liveDemoUrl: null,
      image: null,
    },
    {
      id: "retail-management",
      shortTitle: "Retail Operations & POS",
      specialty: "Enterprise Multi-Tenancy & Billing",
      title: "Multi-Tenant Retail Management & Billing Platform",
      category: "personal",
      summary:
        "A retail operations platform covering product catalogues, inventory, point-of-sale billing, customers, employees, and access control.",
      problem:
        "Retail operations need a connected workflow for inventory, checkout, pricing, payments, and role-based access.",
      solution:
        "Developed a multi-tenant platform with configurable billing workflows and subscription-based feature access.",
      highlights: [
        "Supports barcode-based billing and wholesale/retail pricing.",
        "Supports multiple tax types and payment methods.",
        "Includes subscription-based feature access, multi-language support, and granular RBAC.",
      ],
      technologies: ["React", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL"],
      featured: true,
      showOnPortfolio: true,
      githubUrl: null,
      liveDemoUrl: null,
      image: null,
    },
    {
      id: "thirukural-rag",
      shortTitle: "Thirukural RAG Search",
      specialty: "Applied AI & Vector Embeddings",
      title: "Thirukural RAG: Scenario-Based Semantic Search",
      category: "personal",
      summary:
        "A retrieval-augmented search application that connects real-life situations with relevant Thirukural couplets.",
      problem:
        "Finding a relevant couplet for a specific life situation requires more than searching for exact keywords.",
      solution:
        "Built a RAG workflow using LLM-generated scenario tags and Qdrant embeddings to retrieve semantically related couplets.",
      highlights: [
        "Uses Qdrant embeddings for semantic retrieval.",
        "Combines scenario tags with an LLM-assisted retrieval workflow.",
        "Evaluates retrieval quality using recall@K against a hand-verified gold set.",
      ],
      technologies: ["Python", "FastAPI", "Qdrant", "sentence-transformers", "Gemini", "React"],
      featured: true,
      showOnPortfolio: true,
      githubUrl: null,
      liveDemoUrl: null,
      image: null,
    },
    {
      id: "brain-tumor-detection",
      shortTitle: "YOLOv8 Computer Vision",
      specialty: "Deep Learning & Image Processing",
      title: "Brain Tumor Detection & Localization using YOLOv8",
      category: "personal",
      summary:
        "A computer-vision project that detects and localizes suspected tumor regions in MRI scan images.",
      problem:
        "Model output needs a clear visual representation so detected regions can be reviewed more easily.",
      solution:
        "Preprocessed and augmented MRI images, trained and fine-tuned a YOLOv8 object-detection model, and visualized predicted bounding boxes.",
      highlights: [
        "Preprocessed and augmented MRI scan images.",
        "Trained and fine-tuned a YOLOv8 object-detection model.",
        "Visualized detected regions using bounding boxes for interpretability.",
      ],
      technologies: ["Python", "YOLOv8", "OpenCV", "Deep Learning"],
      featured: true,
      showOnPortfolio: true,
      githubUrl: null,
      liveDemoUrl: null,
      image: null,
    },
  ] satisfies PortfolioProject[],

  education: [
    {
      qualification: "Bachelor of Engineering",
      field: "Computer Science and Engineering",
      institution: "Velalar College of Engineering and Technology",
      location: "Erode",
      dateLabel: "2021–2025",
      result: "CGPA: 7.92",
    },
    {
      qualification: "Higher Secondary Education",
      field: null as string | null,
      institution: "Sri Venkateshwara Vidhyalayaa Higher Secondary School",
      location: null as string | null,
      dateLabel: "2020–2021",
      result: "93.1%",
    },
    {
      qualification: "Secondary Education",
      field: null as string | null,
      institution: "Sri Venkateshwara Vidhyalayaa Matriculation School",
      location: null as string | null,
      dateLabel: "2018–2019",
      result: "89.6%",
    },
  ],

  certifications: [
    { name: "Data Analytics with Python", issuer: "NPTEL (IIT Madras & Roorkee)", dateLabel: "Jan–Apr 2023" },
    { name: "Artificial Intelligence Foundation Certificate", issuer: "Infosys Springboard", dateLabel: null as string | null },
    { name: "Full Stack Development", issuer: "Infomin Solutions", dateLabel: null as string | null },
    { name: "Introduction to IoT", issuer: "NPTEL", dateLabel: "Jan–Apr 2023" },
    { name: "RDBMS PostgreSQL Training", issuer: "Spoken Tutorial, IIT Bombay", dateLabel: null as string | null },
    { name: "Introduction to MongoDB", issuer: "MongoDB Student Academy", dateLabel: null as string | null },
    { name: "UX Design by Example", issuer: "Infosys Springboard", dateLabel: null as string | null },
  ],

  leadership: [
    {
      title: "Tech Lead & Core Member",
      organization: "Data Pirates Club",
      dateLabel: "2023–2024",
      description: "Served as Treasurer in 2024; managed club records and led project execution.",
    },
    {
      title: "Executive Member",
      organization: "Computer Society of India (CSI)",
      dateLabel: "2023–2024",
      description: null as string | null,
    },
    {
      title: "Class Representative",
      organization: null as string | null,
      dateLabel: "2021–2022",
      description: null as string | null,
    },
    {
      title: "3rd Prize — Paper Presentation",
      organization: "Velalar College of Engineering and Technology",
      dateLabel: null as string | null,
      description: "Paper presentation on Machine Learning Concepts and Its Application.",
    },
  ],

} as const;

export default portfolio;
