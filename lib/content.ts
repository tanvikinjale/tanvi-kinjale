// Single source of truth for every piece of resume-derived content on the site.
// Update this file when the resume changes; no section component hardcodes copy.

export const profile = {
  first: "Tanvi",
  last: "Kinjale",
  role: "Full Stack Developer & AI Engineer",
  tagline:
    "I build full-stack products and AI systems that turn unstructured documents into structured intelligence.",
  bioLead: "Full stack developer and AI engineer",
  bioRest:
    " building React and Next.js front ends, the APIs behind them, and multi-agent LLM workflows that pull structure out of messy enterprise documents.",
  email: "tanvikinjale28@gmail.com",
  phone: "+91 9137584894",
  location: "Mumbai, India",
  year: "2026",
  resume: "/Tanvi_Kinjale_Resume.pdf",
} as const;

export const socials = [
  { label: "Github", href: "https://github.com/tanvikinjale" },
  { label: "Linkedin", href: "https://www.linkedin.com/in/tanvikinjale/" },
  { label: "Email", href: `mailto:${profile.email}` },
] as const;

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const techStrip = [
  "React",
  "Next.js",
  "Python",
  "FastAPI",
  ".NET / C#",
  "PostgreSQL",
  "MongoDB",
  "Firebase",
  "Redis",
  "Google Cloud",
] as const;

// Stats are drawn strictly from the resume — nothing estimated.
export const stats = [
  {
    value: "03",
    label: "Roles Held",
    note: "Deloitte, Softel Inc. and Modernvate Solution Hub since 2022.",
  },
  {
    value: "8.2",
    label: "Current CGPA",
    note: "BE Computer Engineering at RGIT, Mumbai University.",
  },
  {
    value: "02",
    label: "Hackathon Podiums",
    note: "A first place finish and a national-level finalist spot.",
  },
  {
    value: "02",
    label: "Cloud Certifications",
    note: "Google Cloud Career Launchpad, across two separate tracks.",
  },
] as const;

export const services = [
  {
    no: "001",
    title: "Full-Stack\nDevelopment",
    body: "End-to-end product work, from React and Next.js interfaces through to the databases sitting behind them.",
    tags: [
      "React.js",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Firebase",
      "Redis",
    ],
  },
  {
    no: "002",
    title: "AI & LLM\nSystems",
    body: "Multi-agent workflows, LLM integrations, and OCR pipelines that pull structure out of unstructured documents.",
    tags: [
      "Multi-Agent Workflows",
      "LLM APIs",
      "OCR Extraction",
      "GenAI",
      "Document Intelligence",
    ],
  },
  {
    no: "003",
    title: "APIs &\nServices",
    body: "REST APIs with robust validation, authentication, and database integration, deployed and maintained in production.",
    tags: [
      "FastAPI",
      ".NET / C#",
      "Flask",
      "JWT Auth",
      "REST API Design",
      "IIS",
    ],
  },
] as const;

export const projects = [
  {
    name: "Legaily",
    kind: "AI Platform",
    title: "AI-Powered Legal Assistance Platform",
    body: "A full-stack platform for legal document analysis — summarise and translate documents, ask questions about uploads, search Indian case law, and generate legal drafts through an AI chatbot.",
    stack: ["Next.js", "FastAPI", "Firebase", "LLM"],
    href: "https://github.com/tanvikinjale/legaily",
    live: "https://legaily-seven.vercel.app/",
    image: "/projects/legaily.jpg",
    hue: 18,
  },
  {
    name: "Claim Validation",
    kind: "Document AI",
    title: "AI-Based Healthcare Claim Validation System",
    body: "A medical document intelligence pipeline that uses OCR and generative AI to extract and validate diagnoses, pre-existing conditions, medications, and claim history — then generates insights supporting automated claim decisions.",
    stack: ["Python", "FastAPI", "OCR", "OpenAI", "PostgreSQL"],
    href: "https://github.com/tanvikinjale/Healthcare-Claim-validation-",
    // Not deployed, so this card keeps the generated cover.
    live: null,
    image: null,
    hue: 8,
  },
] as const;

export const experience = [
  {
    company: "Deloitte",
    period: "Jan 2026 - Present",
    role: "Software Engineer Intern",
    points: [
      "Developed AI-powered backend applications using FastAPI and Flask, building scalable REST APIs.",
      "Built multi-agent AI workflows and integrated LLM APIs for document processing and intelligent automation.",
      "Implemented OCR-based extraction pipelines to pull structured data from enterprise documents.",
      "Designed and optimised backend APIs with robust validation, exception handling, and database integration.",
      "Debugged and resolved backend performance issues, improving system reliability.",
    ],
  },
  {
    company: "Softel Inc.",
    period: "Jan 2023 - Dec 2023",
    role: "Backend Developer (Intern + FTE)",
    points: [
      "Built, deployed, and maintained RESTful APIs with JWT-based authentication in C# and .NET on IIS.",
      "Designed and implemented a standalone feature module from scratch, independently owning architecture, backend logic, and integration with existing systems.",
      "Integrated third-party and internal APIs to streamline data exchange and improve interoperability.",
      "Debugged and fixed server-side errors, improving system reliability and reducing downtime.",
    ],
  },
  {
    company: "Modernvate Solution Hub",
    period: "Aug 2022 - Dec 2022",
    role: "Frontend Developer Intern",
    points: [
      "Collaborated with a team of developers to build, test, and ship new features across the product.",
      "Fixed front-end bugs and improved UI design and responsiveness across mobile and desktop.",
      "Used Git for version control and contributed to daily stand-ups and sprint planning.",
    ],
  },
] as const;

export const education = [
  {
    school: "Rajiv Gandhi Institute of Technology",
    place: "Andheri, Mumbai",
    period: "Aug 2023 - May 2026",
    award: "Bachelor of Computer Engineering (BE)",
    score: "8.2 CGPA",
  },
  {
    school: "Government Polytechnic",
    place: "Bandra, Mumbai",
    period: "Jul 2020 - May 2023",
    award: "Diploma in Computer Engineering",
    score: "84.67%",
  },
] as const;

export const achievements = [
  {
    kind: "Achievement",
    title: "First Place Winner",
    detail: "Inter-college CODE 4 AI Hackathon.",
    href: null,
  },
  {
    kind: "Achievement",
    title: "National Finalist",
    detail: "Evolumin National Level Hackathon, ACM Student Chapter, Amritapuri.",
    href: null,
  },
  {
    kind: "Certificate",
    title: "Cloud Engineer Track",
    detail: "Google Cloud Career Launchpad.",
    href: "https://drive.google.com/file/d/1f0YPhZ0GKFzrZcLPfGCGDXcAf-T89luK/view",
  },
  {
    kind: "Certificate",
    title: "Cybersecurity Track",
    detail: "Google Cloud Career Launchpad.",
    href: "https://drive.google.com/file/d/1dPHBLBCSlnsS2sjUFY3I_dzXrLdK3cK1/view",
  },
] as const;

export const skills = {
  Languages: ["JavaScript", "C", "C++", "C#", "Java", "Python"],
  Frameworks: ["React.js", "Node.js", "FastAPI", ".NET", "Flask"],
  Databases: ["MySQL", "MongoDB", "PostgreSQL", "Firebase", "Redis"],
  "Tools & Platforms": ["Git & GitHub", "Figma", "Postman", "Google Cloud", "IIS"],
  Additional: ["JWT", "REST API Design", "GenAI", "Automation"],
} as const;
