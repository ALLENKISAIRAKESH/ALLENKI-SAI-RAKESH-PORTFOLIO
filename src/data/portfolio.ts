export type ProjectItem = {
  id: string;
  name: string;
  category: string;
  year: string;
  status: "Featured" | "Production" | "Prototype" | "Research";
  tagline: string;
  problem: string;
  architecture: string;
  contribution: string;
  results: string;
  learned: string;
  stack: string[];
  accent: string;
  repo: string;
  demo?: string | null;
};

export type ExpertiseCategory = {
  code: string;
  title: string;
  primary: string[];
  secondary: string[];
  description: string;
  projectIds: string[];
};

export type ExperienceItem = {
  id?: string;
  kind: "Internship" | "Leadership";
  organization: string;
  role: string;
  period: string;
  badge?: string;
  summary: string;
  offerLetterUrl?: string;
  certificateUrl?: string;
  verificationUrl?: string;
};

export type AchievementItem = {
  title: string;
  org: string;
  period: string;
  badge: string;
  detail: string;
};

export const profile = {
  brand: "ALLENKI.SYS",
  subBrand: "ALLENKI.SYS // PORTFOLIO",
  name: "Allenki Sai Rakesh",
  avatar: "/avatar.png",
  handle: "@allenkisairakesh",
  role: "Software Developer · AI/ML Engineer · Full-Stack Developer",
  headline: "Engineering AI. Building Systems. Solving Problems.",
  intro:
    "Computer Science & Engineering undergraduate at MLRITM, building full-stack applications, generative AI developer tools, and computer vision systems to solve real-world problems.",
  about:
    "I architect resilient full-stack systems and applied AI pipelines—bridging React/TypeScript and Node.js engineering with Google Gemini, OpenCV, YOLO, and cloud infrastructure. Through leadership roles with AWS Student Builder Group, Google Gemini Student Ambassador, GeeksforGeeks, and GDG on Campus, I mentor peers and ship practical software.",
  location: "Hyderabad, India",
  university: "MLR Institute of Technology & Management (MLRITM)",
  degree: "B.Tech in Computer Science & Engineering",
  availability: "Open to Work",
};

export const projects: ProjectItem[] = [
  {
    id: "safewatch",
    name: "SafeWatch",
    category: "Computer Vision · Safety Monitoring",
    year: "2025",
    status: "Featured",
    tagline: "AI-powered safety monitoring, YOLO detection, privacy-first identification and notification workflows.",
    problem:
      "Dense public gatherings carry safety risks when crowd congestion or hazards spike faster than human operators can monitor.",
    architecture:
      "Python + OpenCV + YOLO detection pipeline feeding a high-throughput Flask service with privacy-first identification and alert dispatch.",
    contribution:
      "Built the computer vision detection loop, YOLO/OpenCV frame analysis, and real-time notification workflow.",
    results:
      "Delivers automated hazard monitoring and privacy-first safety alerts in real-time test pipelines.",
    learned:
      "Frame-sampling cadence and lightweight ROI filtering keep inference responsive under load.",
    stack: ["Python", "YOLO", "OpenCV", "Flask", "Tailwind CSS"],
    accent: "from-[#c6ff4d]/25 via-[#22d3ee]/10 to-transparent",
    repo: "https://github.com/ALLENKISAIRAKESH/HackITxMRDU",
    demo: null,
  },
  {
    id: "strataforge",
    name: "StrataForge",
    category: "Engineering Governance · Autonomous Systems",
    year: "2026",
    status: "Production",
    tagline: "Autonomous pre-flight engineering and governance platform.",
    problem:
      "Engineering teams often discover configuration drift, missing checks, and deployment risks too late in the release cycle.",
    architecture:
      "Automated pre-flight validation and governance engine built with structured checks, policy rules, and developer-friendly reporting.",
    contribution:
      "Architected the pre-flight verification workflow, rule evaluation engine, and governance dashboard.",
    results:
      "Standardizes pre-flight engineering checks and surfaces actionable governance diagnostics before release.",
    learned:
      "Clear, deterministic pre-flight gates catch integration issues far earlier than post-deploy alerts.",
    stack: ["TypeScript", "React", "Node.js", "Python"],
    accent: "from-[#8b5cf6]/25 via-[#22d3ee]/10 to-transparent",
    repo: "https://github.com/ALLENKISAIRAKESH",
    demo: null,
  },
  {
    id: "medadapt",
    name: "MEDADAPT",
    category: "Medical AI · Adaptive Diagnostics",
    year: "2026",
    status: "Research",
    tagline: "Adaptive AI medical scan analysis. TECHgium shortlisted and Vishwakarma Awards Stage 3.",
    problem:
      "Medical scan interpretation requires consistent, adaptive decision support to assist clinicians across varied imaging conditions.",
    architecture:
      "Python machine learning and computer vision pipeline for adaptive medical scan preprocessing and classification.",
    contribution:
      "Developed the scan analysis pipeline, model experimentation workflow, and project presentation.",
    results:
      "Shortlisted in TECHgium 10th Edition (Set 1) and advanced to Stage 3 of the Vishwakarma Awards.",
    learned:
      "Domain-specific preprocessing and explainable outputs are essential for healthcare AI prototypes.",
    stack: ["Python", "PyTorch", "OpenCV", "Scikit-learn"],
    accent: "from-[#22d3ee]/25 via-[#c6ff4d]/10 to-transparent",
    repo: "https://github.com/ALLENKISAIRAKESH",
    demo: null,
  },
  {
    id: "codepilot",
    name: "CodePilot",
    category: "Developer Tooling · Generative AI",
    year: "2026",
    status: "Production",
    tagline: "AI-powered developer assistant using Gemini API and GitHub integration.",
    problem:
      "Navigating unfamiliar GitHub repositories slows down developer onboarding and obscures cross-module architecture.",
    architecture:
      "React + TypeScript client paired with a Node.js service that integrates GitHub repositories and streams explanations via the Google Gemini API.",
    contribution:
      "Designed the GitHub repository ingestion flow, interactive UI, and Gemini prompt-orchestration layer.",
    results:
      "Generates structured codebase walkthroughs and architecture insights directly from repository context.",
    learned:
      "Clean context chunking for LLM prompts matters more than raw prompt length.",
    stack: ["React", "TypeScript", "Node.js", "Gemini API", "GitHub"],
    accent: "from-[#c6ff4d]/25 via-[#8b5cf6]/10 to-transparent",
    repo: "https://github.com/ALLENKISAIRAKESH/CodePilot",
    demo: null,
  },
  {
    id: "akshara-ai",
    name: "AksharaAI",
    category: "EdTech AI · Regional Language",
    year: "2026",
    status: "Prototype",
    tagline: "Telugu AI reading assessment for Grade 3 teachers.",
    problem:
      "Assessing early-grade Telugu reading fluency manually across large classrooms takes significant teacher time.",
    architecture:
      "AI-assisted reading evaluation workflow tailored for Grade 3 Telugu literacy assessment and teacher feedback.",
    contribution:
      "Built the assessment workflow, educator-facing interface, and structured evaluation output.",
    results:
      "Streamlines foundational literacy assessment for Grade 3 Telugu teachers with structured student feedback.",
    learned:
      "Designing for classroom teachers requires low-friction workflows and clear, actionable summaries.",
    stack: ["Python", "Gemini API", "React", "TypeScript"],
    accent: "from-emerald-400/25 via-[#c6ff4d]/10 to-transparent",
    repo: "https://github.com/ALLENKISAIRAKESH",
    demo: null,
  },
  {
    id: "raksha-edge",
    name: "RAKSHA-Edge",
    category: "Edge AI · Robotics",
    year: "2025",
    status: "Prototype",
    tagline: "Search-and-rescue robot with thermal sensing and location tracking.",
    problem:
      "Locating survivors in low-visibility or hazardous disaster environments is dangerous for first responders.",
    architecture:
      "Embedded edge robotics prototype combining thermal sensing, location tracking, and real-time operator telemetry.",
    contribution:
      "Integrated the sensor-to-telemetry pipeline and edge detection prototype logic.",
    results:
      "Demonstrates thermal target detection paired with live location tracking on constrained edge hardware.",
    learned:
      "Hardware-software co-design requires careful power, sensor calibration, and latency budgeting.",
    stack: ["Python", "OpenCV", "Edge AI", "Linux"],
    accent: "from-amber-400/25 via-[#8b5cf6]/10 to-transparent",
    repo: "https://github.com/ALLENKISAIRAKESH",
    demo: null,
  },
];

export const expertiseCategories: ExpertiseCategory[] = [
  {
    code: "01",
    title: "Programming & Backend",
    primary: ["Python", "SQL", "Node.js"],
    secondary: ["Express.js", "Flask", "REST APIs"],
    description:
      "Application logic, backend development, API integration, data processing and structured service development.",
    projectIds: ["safewatch", "strataforge", "medadapt", "codepilot", "akshara-ai", "raksha-edge"],
  },
  {
    code: "02",
    title: "Frontend Engineering",
    primary: ["React", "TypeScript", "JavaScript"],
    secondary: ["Vite", "Tailwind CSS", "HTML", "CSS"],
    description:
      "Component-based architecture, responsive interfaces, API integration and interactive web experiences.",
    projectIds: ["codepilot", "strataforge", "akshara-ai", "safewatch"],
  },
  {
    code: "03",
    title: "Databases & Data Engineering",
    primary: ["SQL", "Supabase"],
    secondary: ["Pandas", "NumPy", "Data Processing"],
    description:
      "Database integration, structured data management, data cleaning, transformation and analytical workflows.",
    projectIds: ["strataforge", "medadapt", "akshara-ai"],
  },
  {
    code: "04",
    title: "AI & Machine Learning",
    primary: ["Gemini API", "Scikit-learn"],
    secondary: ["PyTorch", "NumPy", "Pandas"],
    description:
      "Generative AI integration, machine learning workflows, model experimentation and intelligent application development.",
    projectIds: ["codepilot", "medadapt", "akshara-ai"],
  },
  {
    code: "05",
    title: "Computer Vision",
    primary: ["OpenCV", "YOLO"],
    secondary: ["Image Processing", "Object Detection"],
    description:
      "Visual data processing, object detection, image analysis and computer vision applications.",
    projectIds: ["safewatch", "medadapt", "raksha-edge"],
  },
  {
    code: "06",
    title: "Cloud & Development Tools",
    primary: ["Google Cloud", "Git", "GitHub"],
    secondary: ["Linux", "AWS"],
    description:
      "Cloud-based application development, version control, repository management and deployment workflows.",
    projectIds: ["codepilot", "strataforge", "safewatch", "raksha-edge"],
  },
];

export const experiences: ExperienceItem[] = [
  {
    kind: "Internship",
    organization: "EduSkills",
    role: "AI in Cyber Security Virtual Internship",
    period: "Nov 2026 – Jan 2027",
    badge: "Grade 'O' · 100%",
    summary:
      "8-week virtual internship covering AI-assisted security concepts, structured assessments, practical exercises, and capstone documentation.",
  },
  {
    kind: "Internship",
    organization: "EduSkills",
    role: "AI Deployment & Automation Virtual Internship",
    period: "Oct 2026 – Dec 2026",
    badge: "Grade 'O' · 93%",
    summary:
      "8-week virtual internship focused on AI deployment workflows, automation modules, and capstone implementation.",
  },
  {
    kind: "Internship",
    organization: "AICTE · EduSkills Academy",
    role: "MERN Full Stack Development With Project",
    period: "Aug 2026 – Oct 2026",
    badge: "8-Week Virtual",
    summary:
      "Built full-stack web applications using MongoDB, Express.js, React, and Node.js with project evaluation.",
  },
  {
    kind: "Internship",
    organization: "AICTE · EduSkills Academy",
    role: "Python Full Stack Development With Project",
    period: "Jun 2026 – Aug 2026",
    badge: "Grade 'O' · 8-Week",
    summary:
      "Developed end-to-end Python full-stack applications, backend APIs, and capstone project deliverables.",
  },
  {
    kind: "Internship",
    organization: "AICTE · EduSkills · Fortinet",
    role: "Network Security Associate Virtual Internship",
    period: "Apr 2026 – Jun 2026",
    badge: "Grade 'E' · 8-Week",
    summary:
      "Completed Fortinet-supported network security fundamentals, firewall concepts, and technical assessments.",
  },
  {
    kind: "Internship",
    organization: "AICTE · EduSkills · Zscaler",
    role: "Networking Virtual Internship",
    period: "Jan 2026 – Mar 2026",
    badge: "Grade 'O' · 10-Week",
    summary:
      "10-week Zscaler-supported networking internship covering zero-trust architecture and cloud networking.",
  },
  {
    kind: "Internship",
    organization: "AICTE · EduSkills · Google for Developers",
    role: "AI-ML Virtual Internship",
    period: "Oct 2025 – Dec 2025",
    badge: "Grade 'E' · 10-Week",
    summary:
      "10-week India Edu Program internship supported by Google for Developers, covering core AI & ML pipelines.",
  },
  {
    kind: "Leadership",
    organization: "Amazon Web Services",
    role: "AWS Student Builder Group Leader",
    period: "2025 – 2026",
    badge: "Spark Badge",
    summary:
      "Leading student cloud builder initiatives, hands-on AWS sessions, and reaching the Spark Badge milestone.",
  },
  {
    kind: "Leadership",
    organization: "Google",
    role: "Gemini Student Ambassador",
    period: "2025 – 2026",
    badge: "Bronze Badge · ID 8459",
    summary:
      "Official Ambassador spearheading 6+ workshops and training 400+ students on Google Gemini APIs.",
  },
  {
    kind: "Leadership",
    organization: "GeeksforGeeks",
    role: "Campus Mantri & Former VP",
    period: "2024 – 2026",
    badge: "MLRITM Chapter",
    summary:
      "Organized campus-wide hackathons, coding bootcamps, and peer technical enablement sessions.",
  },
  {
    kind: "Leadership",
    organization: "GDG on Campus · MLRITM",
    role: "Associate Lead & IIC Coordinator",
    period: "2024 – 2026",
    badge: "Community",
    summary:
      "Coordinating developer community workshops, IIC innovation events, and student technical showcases.",
  },
];

export const achievements: AchievementItem[] = [
  {
    title: "TECHgium 10th Edition — Set 1 Shortlisted",
    org: "MEDADAPT",
    period: "2026",
    badge: "National Shortlist",
    detail: "Shortlisted in Set 1 of TECHgium 10th Edition for adaptive AI medical scan analysis (MEDADAPT).",
  },
  {
    title: "Vishwakarma Awards — Stage 3",
    org: "MEDADAPT",
    period: "2026",
    badge: "Stage 3 Finalist",
    detail: "Advanced to Stage 3 of the Vishwakarma Awards with the MEDADAPT medical AI solution.",
  },
  {
    title: "Google Gemini Student Ambassador — Bronze Badge",
    org: "Google · Ambassador ID: 8459",
    period: "2025 – 2026",
    badge: "Ambassador",
    detail: "Recognized with the Bronze Badge milestone while leading 6+ Gemini workshops for 400+ students.",
  },
  {
    title: "AWS Student Builder Group — Spark Badge",
    org: "Amazon Web Services",
    period: "2025 – 2026",
    badge: "Cloud Leadership",
    detail: "Achieved the Spark Badge milestone as AWS Student Builder Group Leader.",
  },
  {
    title: "Youth4Impact — Team 47 Certificate 1",
    org: "Youth4Impact",
    period: "2025",
    badge: "Impact",
    detail: "Recognized for collaborative social-impact innovation under Team 47.",
  },
];

export const certifications = [
  { name: "Google AI-ML", issuer: "Google" },
  { name: "Zscaler Networking", issuer: "Zscaler" },
  { name: "Fortinet Network Security Associate", issuer: "Fortinet" },
  { name: "EduSkills Python Full Stack", issuer: "EduSkills" },
  { name: "EduSkills MERN Full Stack", issuer: "EduSkills" },
  { name: "Internshala Python", issuer: "Internshala" },
];

export const contactInfo = {
  email: "allenkisairakesh@gmail.com",
  links: [
    { label: "GitHub", handle: "ALLENKISAIRAKESH", url: "https://github.com/ALLENKISAIRAKESH" },
    { label: "LinkedIn", handle: "allenki-sai-rakesh", url: "https://linkedin.com/in/allenki-sai-rakesh-55a422315/" },
    { label: "Credly", handle: "allenki-sairakesh", url: "https://www.credly.com/users/allenki-sairakesh" },
    { label: "LeetCode", handle: "ALLENKISAIRAKESH", url: "https://leetcode.com/u/ALLENKISAIRAKESH/" },
    { label: "GeeksforGeeks", handle: "allenkisa85tk", url: "https://www.geeksforgeeks.org/profile/allenkisa85tk" },
    { label: "AWS Builder", handle: "@allenkisairakesh", url: "https://builder.aws.com/community/@allenkisairakesh" },
  ],
};
