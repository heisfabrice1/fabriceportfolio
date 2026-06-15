import { Profile, BioTabContent, SkillCategory, Service, Testimonial, Project, RoleModel, Feedback } from './types';

export const profileData: Profile = {
  name: "Ishimwe Fabrice",
  age: 20,
  location: "Kigali, Kicukiro, Gatenga, Rwanda",
  education: "APPEC Rukoma TSS",
  degree: "A1 Diploma (Software Development)",
  availability: "Online 24/24 (Highly Responsive)",
  languages: ["Kinyarwanda (Native)", "English (Fluent)", "French (Professional)"],
  expectedSalary: "$30 - $100 / Hour",
  title: "Full-Stack Software Engineer & Cybersecurity Enthusiast",
  subtitle: "Building resilient enterprise cloud ecosystems, secure network architectures, and low-latency systems.",
  avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400", // High quality modern professional headshot
  phoneNumbers: ["+250794473504", "+250793953947"],
  email: "heisfabrice1@gmail.com",
  instagramUrl: "https://www.instagram.com/dollar.rw/",
  facebookUrl: "https://facebook.com/HeisFabrice",
  linkedinUrl: "https://www.linkedin.com/in/heis-fabrice-634712415/",
  githubUrl: "https://github.com/heisfabrice1",
  twitterUrl: "https://x.com/heisfabrice"
};

export const bioContent: BioTabContent = {
  biography: "I am an aspiring Software Engineer, Forex Trader, and Content Creator driven by a relentless passion for technology and leadership. At just 20 years old, I have already developed a strong foundation in systems programming, web applications, and network security. My mission is to design scalable multi-tenant architectures, optimize secure database pipelines, and implement industry-standard threat modeling rules. I actively trade global financial markets while producing visual and text contents dedicated to empowering local communities with computational intelligence.",
  education: [
    {
      degree: "A1 Diploma in Software Development",
      institution: "APPEC Rukoma TSS",
      period: "2023 - 2026",
      description: "Intensive systems curriculum addressing code modularity, relational database normalization, low-level compilation structures, and software engineering methodologies."
    },
    {
      degree: "Secondary School Certification in Science & Technology",
      institution: "Kigali Tech Prep Node",
      period: "2020 - 2023",
      description: "Acquired critical mathematical competencies, structural logic paradigms, and first-principles algorithm diagnostics."
    }
  ],
  experience: [
    {
      role: "Junior Systems Architect (Freelance)",
      company: "Kigali Software Hub",
      period: "2025 - Present",
      description: [
        "Constructing full-stack web architectures for local businesses utilizing Vite, Tailwind, and Node.js backend pipelines.",
        "Performing security posture audits on small-to-medium web portals to trace vulnerable injection points.",
        "Developing real-time cost-efficient analytics systems mapping user events safely across browser sessions."
      ]
    },
    {
      role: "Forex Market Technician & Content Curator",
      company: "Dollar.rw Academy",
      period: "2024 - Present",
      description: [
        "Analyzing daily candlestick trends, macroeconomic announcements, and risk management parameters for capital reserves.",
        "Video editing and digital asset construction for community educational forums on technical market structures."
      ]
    }
  ],
  goals: [
    "Master low-level kernel compilation mechanics and secure Rust/WebAssembly setups on edge nodes.",
    "Form an elite, tech-powered local initiative teaching modern database strategies and API development to 500+ youth globally.",
    "Build a production-grade decentralized trading framework integrating secure Web3 telemetry logs.",
    "Deliver scalable software systems utilized by over 1 Million daily users in East Africa's rising digital economy."
  ],
  dreamCareer: {
    role: "Principal Systems Engineer & Security Strategist",
    idealCompany: "A tech-forward global enterprise pioneer or local revolutionary SaaS engine specializing in resilient infrastructure.",
    impact: "To revolutionize software practices in developing nations through automated, secure-by-default blueprints and secure decentralized ledgers.",
    stack: [
      "Next.js / TypeScript",
      "Rust (WebAssembly)",
      "MongoDB Atlas & Redis Cache Layers",
      "AWS cloud nodes / Docker Kubernetes"
    ]
  }
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming-languages",
    title: "Programming Languages",
    description: "Multilingual capability to compile fast, typed, and resilient systems across environments.",
    skills: [
      { name: "JavaScript / TypeScript", level: 95, iconName: "Code", description: "Async patterns, Event loop optimization, and React/Next structures on modern runtimes." },
      { name: "Python", level: 90, iconName: "Database", description: "Web servers (FastAPI/Flask), automated auditing, and AI model query scripting." },
      { name: "Go (Golang)", level: 85, iconName: "Cpu", description: "Writing high-concurrency gateways, microservices, and system level networking utilities." },
      { name: "Rust", level: 80, iconName: "Terminal", description: "Memory safety, deterministic memory allocation, and target transpilation. " },
      { name: "Java / C#", level: 82, iconName: "Code", description: "Object-oriented software systems, enterprise MVC frameworks, and desktop GUI clients." },
      { name: "C++", level: 75, iconName: "Cpu", description: "Low level pointers, memory management, and high-performance algorithmic computations." },
      { name: "Kotlin / Swift", level: 78, iconName: "LayoutGrid", description: "Native mobile development targets for Android and Apple systems." },
      { name: "SQL", level: 88, iconName: "Database", description: "Complex table joints, indexing optimization, security injection barriers, and transaction blocks." }
    ]
  },
  {
    id: "other-skills",
    title: "Other Specialized Skills",
    description: "Multi-disciplinary capabilities in web systems, trading analytics, cyber security, and content media.",
    skills: [
      { name: "Cybersecurity & System Hardening", level: 92, iconName: "ShieldCheck", description: "Web Application Firewalls (WAF), credential hashing, and JWT security proxies." },
      { name: "Forex Technical Analysis", level: 86, iconName: "Fingerprint", description: "Market risk calculations, liquidity pool identification, and mathematical charting strategies." },
      { name: "Content Creation & Video Production", level: 90, iconName: "Sparkles", description: "Editing high-fidelity clips and educational media assets utilizing modern visual suites." },
      { name: "Web & API Development", level: 94, iconName: "GitBranch", description: "Designing secure, modular REST endpoints and fluid single page client states." },
      { name: "Database Design (NoSQL / SQL)", level: 88, iconName: "Layers", description: "Designing optimal data schemas using Mongoose ODM, MongoDB Atlas, and relational engines." }
    ]
  }
];

export const servicesData: Service[] = [
  {
    id: "srv-1",
    title: "Software Development",
    description: "Designing premium, responsive full-stack web architectures, secure desktop utilities, and reliable mobile entry-points built for high compliance.",
    iconName: "Globe",
    technologies: ["Next.js", "React", "TypeScript", "Node.js"],
    pricing: "Starting at $30/hr",
    detailedPoints: ["Comprehensive desktop integrations", "Fluid single-screen SPA architecture", "Fast loading times with lazy-loading metrics"]
  },
  {
    id: "srv-2",
    title: "Cybersecurity & System Security",
    description: "Evaluating platform threat surfaces, applying defensive JWT controls, secure password hashing, and protecting client data structures against malicious XSS/SQL injections.",
    iconName: "ShieldAlert",
    technologies: ["Helmet.js", "Rate Limiters", "Bcrypt Hashing", "JWT Codes"],
    pricing: "Starting at $45/hr",
    detailedPoints: ["Static security analysis of codebase", "Encrypted session token structures", "OWASP top 10 vulnerability remediation"]
  },
  {
    id: "srv-3",
    title: "Forex Trading & Market Analysis",
    description: "Deploying professional charting structures, calculating custom risk-reward equations, and coaching on community currency portfolio tactics.",
    iconName: "Bot",
    technologies: ["Candlestick Metrics", "Asset Pools", "Risk Management"],
    pricing: "Custom Session / Variable Retainer",
    detailedPoints: ["Advanced liquidity sweep indicators", "Discipline matrices for risk limits", "Interactive market mapping tutorials"]
  },
  {
    id: "srv-4",
    title: "Content Creation & Production Advisory",
    description: "Compiling educational video guides, rendering polished imagery, and organizing branding plans built to scale reach.",
    iconName: "Sparkles",
    technologies: ["Video Editing", "Image Design", "Branding Roadmap"],
    pricing: "Starting at $35/hr",
    detailedPoints: ["Dynamic vertical video optimization", "Modern grid styles", "Proactive publication calendar management"]
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "test-1",
    author: "gift dany",
    role: "Visitor",
    company: "Client Reviewer",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150",
    text: "very good",
    rating: 5
  },
  {
    id: "test-2",
    author: "mucyo fabrice",
    role: "Visitor",
    company: "Client Reviewer",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
    text: "work hard to achieve more",
    rating: 5
  },
  {
    id: "test-3",
    author: "elie prince",
    role: "Visitor",
    company: "Client Reviewer",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
    text: "nice nice",
    rating: 5
  }
];

export const roleModelsData: RoleModel[] = [
  {
    id: "rm-1",
    name: "Linus Torvalds",
    tagline: "Creator of Linux & Git Source Systems",
    description: "The ultimate inspiration for transparent software engineering, low-overhead systems optimization, and empowering distributed developer collaborations worldwide.",
    imageUrl: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: "rm-2",
    name: "Paul Kagame",
    tagline: "President of Rwanda",
    description: "The supreme inspiration for decisive execution, dynamic national transformation, smart technology adoption, and building institutional resilience from first principles.",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200"
  }
];

export const recommendationAlerts = [
  "Fabrice is a passionate young software developer with strong ambition and excellent learning ability.",
  "Keep learning, building projects and improving your software engineering skills."
];

export const initialProjects: Project[] = [
  {
    id: "proj-1",
    title: "ApexSecure Cryptic Gateway",
    description: "A secure systems reverse-proxy with built-in rate-limit protocols and JWT token auditing.",
    longDescription: "A specialized middleware gateway validating access credentials in sub-milliseconds. It maps client parameters safely, rejects malformed payloads, and acts as the perfect perimeter barrier against distributed security attacks.",
    status: "Completed",
    completionDate: "May 2026",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600&h=400",
    tags: ["TypeScript", "Node.js", "Express", "Sec-Headers"],
    githubUrl: "https://github.com/heisfabrice/apexsecure-gateway",
    demoUrl: "https://apexsecure-preview.io",
    features: [
      "Rigid cryptographic token inspections",
      "Dynamic IP tracking to prevent DDoS bursts",
      "Secure custom logging to prevent secret leaks"
    ]
  },
  {
    id: "proj-2",
    title: "Dollar.rw Candlestick Parser",
    description: "An automated charting visualizer parsing active market liquidity pools in real-time.",
    longDescription: "Designed for modern Forex traders, this utility aggregates price feeds, exposes significant candlestick imbalances, and supports secure local session configurations with optimized browser loading speeds.",
    status: "Completed",
    completionDate: "April 2026",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600&h=400",
    tags: ["React 19", "Tailwind CSS", "Recharts", "Interactive Canvas"],
    githubUrl: "https://github.com/heisfabrice/candle-parser",
    features: [
      "Real-time visual chart drawing engine",
      "Calculated risk allocation guides based on custom balance inputs",
      "Interactive multi-factor timeline comparisons"
    ]
  },
  {
    id: "proj-3",
    title: "APPEC Student Administration Engine",
    description: "An administrative relational dashboard platform mapped to automate grade submissions and attendance.",
    longDescription: "A fully functional SaaS database hub created to streamline academic metrics. It supports role-based permissions, automated transcript builds, and secure local credential checks using custom bcrypt structures.",
    status: "Pending",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600&h=400",
    tags: ["Mongoose Nodes", "Express backend", "TypeScript", "Tailwind UI"],
    githubUrl: "https://github.com/heisfabrice/appec-hub",
    features: [
      "Multi-tenant teacher and student dashboard layouts",
      "Optimized query states returning indices under 45ms",
      "Automated CSV grade imports"
    ]
  }
];
