// Single source of truth for every piece of resume-derived content on the site.
// Update this file when the resume changes; no section component hardcodes copy.

export const profile = {
  first: "Tanvi",
  last: "Kinjale",
  role: "Software & AI Engineer",
  tagline:
    "I build full-stack products and AI agents — tested, evaluated, and designed so a person makes the final call.",
  bioLead: "Software and AI engineer",
  bioRest:
    " building React and Next.js front ends, the Python and .NET APIs behind them, and LangGraph agents that keep people in control.",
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
  "LangGraph",
  "Gemini",
  "MCP",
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
    label: "BE CGPA",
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
    body: "LangGraph agents with human approval steps, structured LLM outputs, evaluation suites, and OCR pipelines for unstructured documents.",
    tags: [
      "LangGraph",
      "Multi-Agent Workflows",
      "Human-in-the-Loop",
      "LLM Evaluation",
      "RAG",
      "MCP Servers",
      "OCR Extraction",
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

// `points` are always visible on the card; `body` appears on hover.
// Every figure here comes from the project's own README, eval results or tests.
export const projects = [
  {
    name: "Beyond Hire",
    kind: "AI Agents",
    title: "Hiring Platform With Human-Approved AI Agents",
    body: "An internal hiring system for HR and interviewers. It ranks resumes against a job description, writes interview kits, suggests interview times and drafts emails — and every email or booking waits in an inbox until HR approves it.",
    points: [
      "LangGraph ranking pipeline that saves progress in Postgres and resumes after a server restart.",
      "Evaluation suite on 36 synthetic resumes: 99.8% of pairs ranked in the right order.",
      "The evaluation exposed a prompt injection that raised a score from 5 to 100, now fixed.",
      "Blind scoring, role-based access, and a read-only MCP server for AI assistants.",
    ],
    stack: ["FastAPI", "LangGraph", "React", "PostgreSQL", "Gemini", "MCP"],
    href: "https://github.com/tanvikinjale/-beyond-hire",
    live: null,
    image: "/projects/beyond-hire.jpg",
    hue: 18,
  },
  {
    name: "Job Hunt Agent",
    kind: "AI Agents",
    title: "Daily Job Search Agent With A Review Desk",
    body: "Finds fresh openings through official job-board APIs, scores them against a master resume, tailors an ATS-friendly resume for each match and drafts outreach. Then it pauses: nothing is ever sent automatically.",
    points: [
      "LangGraph workflow with parallel branches per job and a self-correcting tailoring loop.",
      "Code-level guard rejects skills and numbers the model adds that aren't in the resume.",
      "Checkpointed human review, an AI call budget, response caching and model fallback.",
    ],
    stack: ["Python", "LangGraph", "FastAPI", "React", "SQLite", "Gemini"],
    href: "https://github.com/tanvikinjale/job-hunt-agent",
    live: null,
    image: "/projects/job-hunt-agent.jpg",
    hue: 8,
  },
  {
    name: "Legaily",
    kind: "AI Platform",
    title: "AI-Powered Legal Assistance Platform",
    body: "A legal-aid platform for India. Summarise, simplify and question legal documents, search real court judgments, and draft notices and applications from ready templates.",
    points: [
      "Summarises, simplifies and translates legal PDFs into 13 Indian languages.",
      "Live case-law search with rate limits, a daily spend cap and an offline fallback.",
      "150+ automated backend tests, with every external service mocked.",
    ],
    stack: ["React", "FastAPI", "Firebase", "Gemini", "Tailwind CSS"],
    href: "https://github.com/tanvikinjale/legaily",
    live: "https://legaily-seven.vercel.app/",
    image: "/projects/legaily.jpg",
    hue: 18,
  },
  {
    name: "YASH Electricals",
    kind: "Business Website",
    title: "Marketing Website For A Mumbai Contractor",
    body: "A multi-page site for an electrical and spa-systems contractor, with service pages, a filterable project gallery, and call or WhatsApp contact in place of a form.",
    points: [
      "Data-driven service pages: one new entry creates the card, route and footer link.",
      "WebP images with gallery thumbnails, and motion that respects reduced-motion settings.",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "React Router", "Motion"],
    href: "https://github.com/tanvikinjale/yash-electricals-and-spa-systems",
    live: "https://yash-electricals-and-spa-systems.vercel.app",
    image: "/projects/yash-electricals.jpg",
    hue: 8,
  },
] as const;

export const experience = [
  {
    company: "Deloitte",
    period: "Jan 2026 - Oct 2026",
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
  Frameworks: ["React.js", "Next.js", "Node.js", "FastAPI", ".NET", "Flask"],
  AI: [
    "LangGraph",
    "LangChain",
    "LangSmith",
    "RAG",
    "AI Agents",
    "MCP",
    "Prompt Engineering",
  ],
  Databases: ["MySQL", "MongoDB", "PostgreSQL", "Firebase", "Redis"],
  "Tools & Platforms": ["Git & GitHub", "Figma", "Postman", "Google Cloud", "IIS"],
  Additional: ["JWT", "REST API Design", "Automation"],
} as const;
