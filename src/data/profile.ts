/**
 * ─────────────────────────────────────────────────────────────
 *  ALL WEBSITE CONTENT LIVES HERE.
 *  Edit this file to update your details, add projects,
 *  certifications or skills. No other file needs to change.
 * ─────────────────────────────────────────────────────────────
 */

/**
 * The public address of the site once it is deployed (no trailing slash).
 * Used for SEO: canonical links, sitemap, social previews.
 * Set NEXT_PUBLIC_SITE_URL in .env.local / your host, or edit the fallback.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const profile = {
  fullName: "Malliya Wadu Pamudu Dilmith Siriwardhana",
  name: "Pamudu Siriwardhana",
  firstName: "Pamudu",
  lastName: "Siriwardhana",
  /** Short roles that rotate in the hero. */
  roles: [
    "AI & Data Science Student",
    "Machine Learning Learner",
    "Hackathon Builder",
  ],
  university: "Robert Gordon University · IIT Colombo",
  title: "2nd Year AI & Data Science Undergraduate",
  location: "Ambalangoda, Sri Lanka",
  email: "siriwardanapamudu@gmail.com",
  photo: "/images/profile.jpg",
  tagline:
    "I'm a tech enthusiast learning to turn data into decisions with machine learning.",
  bio: [
    "I'm a second-year BSc (Hons) Artificial Intelligence and Data Science undergraduate at Robert Gordon University, studying through the Informatics Institute of Technology (IIT) in Colombo.",
    "I'm a tech enthusiast with hands-on experience building Java web and desktop applications through a hackathon and university coursework, from Spring Boot platforms with AI features to JavaFX desktop systems with tested business logic.",
  ],
};

/**
 * CV download.
 * To update your CV: replace the file at public/cv/Pamudu-Siriwardhana-CV.pdf
 * with your new PDF (keep the same file name). That's it.
 */
export const cv = {
  path: "/cv/Pamudu-Siriwardhana-CV.pdf",
  downloadName: "Pamudu-Siriwardhana-CV.pdf",
};

export type SocialKey = "github" | "linkedin" | "x" | "instagram" | "email";

export const socials: { key: SocialKey; label: string; href: string; handle: string }[] = [
  {
    key: "github",
    label: "GitHub",
    href: "https://github.com/Pamudu-Siriwardhana",
    handle: "Pamudu-Siriwardhana",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pamudu-siriwardhana-6366052b4/",
    handle: "pamudu-siriwardhana",
  },
  { key: "x", label: "X", href: "https://x.com/p_a_m_u_d_u__", handle: "@p_a_m_u_d_u__" },
  {
    key: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/p_a_m_u_d_u__/",
    handle: "@p_a_m_u_d_u__",
  },
  {
    key: "email",
    label: "Email",
    href: "mailto:siriwardanapamudu@gmail.com",
    handle: "siriwardanapamudu@gmail.com",
  },
];

/**
 * Skills. `icon` must be one of the names in src/components/SkillIcon.tsx.
 */
export type Skill = { name: string; icon: string };

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Languages",
    skills: [
      { name: "Python", icon: "python" },
      { name: "R", icon: "r" },
      { name: "Java", icon: "java" },
      { name: "JavaScript", icon: "javascript" },
      { name: "SQL", icon: "sql" },
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
    ],
  },
  {
    title: "Tools & Frameworks",
    skills: [
      { name: "JavaFX", icon: "javafx" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
    ],
  },
  {
    title: "Soft Skills",
    skills: [
      { name: "Teamwork & Collaboration", icon: "team" },
      { name: "Problem-Solving & Critical Thinking", icon: "idea" },
      { name: "Adaptability", icon: "adapt" },
    ],
  },
  {
    title: "Spoken Languages",
    skills: [
      { name: "English", icon: "language" },
      { name: "Sinhala", icon: "language" },
    ],
  },
];

/**
 * Projects. To add one, copy an object below and change the values.
 * `slug` becomes the page URL: /projects/<slug>
 * `image` is optional: put the file in public/images/projects/
 */
export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  date: string;
  context: string;
  summary: string;
  description: string[];
  highlights: string[];
  stack: string[];
  image?: string;
  github?: string;
  demo?: string;
  /** Link to the live site, if it's online. */
  live?: string;
  /** Link to a download page (e.g. GitHub releases), for apps people can install. */
  download?: string;
  youtubeId?: string;
  team?: string;
  featured?: boolean;
  /** Still being built: shows an "Ongoing" badge. Remove when it's finished. */
  ongoing?: boolean;
  /** Used by the filter chips in the Works section. */
  categories: string[];
};

export const projects: Project[] = [
  {
    slug: "disk-cleaner",
    name: "Disk Cleaner for Windows",
    subtitle: "Safe disk cleanup and drive health for Windows 10 and 11",
    date: "Dec 2026",
    context: "Personal project",
    summary:
      "A Windows desktop app that shows how full, how hot and how healthy each drive is, finds files that are safe to delete, and only deletes after you confirm.",
    description: [
      "One self-contained DiskCleaner.exe: nothing to install and no Python needed. It runs as a normal user, without administrator rights.",
      "Safety comes first. Every delete shows what will be removed and how much before it runs, large files go to the Recycle Bin so they can be restored, and the delete code refuses drive roots, Windows, Program Files and your user folders.",
    ],
    highlights: [
      "Storage gauge for every drive, with used and free space",
      "Live drive temperature with the drive's own warning limits and a 2-minute history chart",
      "Health score from the drive's SMART data: life remaining, spare blocks, power-on time and media errors",
      "Finds temp files, caches, crash dumps, Windows Update leftovers and your largest files, each labelled Safe to delete, Review first or Your files",
      "Nothing is deleted without confirmation; large files go to the Recycle Bin and files in use are skipped",
      "Read-only Windows API calls: disks are opened in query-only mode, and scans never follow links or download cloud files",
    ],
    stack: ["Python", "PySide6 (Qt)", "Windows API", "SMART", "PyInstaller", "PowerShell"],
    image: "/images/projects/disk-cleaner.jpg",
    github: "https://github.com/Pamudu-Siriwardhana/Disk-Cleaner-for-Windows",
    download: "https://github.com/Pamudu-Siriwardhana/Disk-Cleaner-for-Windows/releases/latest",
    categories: ["Desktop App", "Personal"],
  },
  {
    slug: "nutrition-analysis",
    name: "Nutrition Analysis System",
    subtitle: "Data-driven, personalised analysis of packaged food",
    date: "2026",
    context: "Group project",
    ongoing: true,
    summary:
      "An ML and RAG-based web app that classifies packaged food nutrition, predicts health risk and purchase preference for each user, and recommends healthier alternatives.",
    description: [
      "Full title: Data Driven Personalised Packaged Food Nutrition Analysis System. This is a group project from 2026 and we are still building it.",
    ],
    highlights: [
      "Classify the nutrition of packaged food",
      "Predict health risk for each user",
      "Predict each user's purchase preference",
      "Recommend healthier alternatives",
    ],
    stack: ["Python", "XGBoost", "Flask", "React/Next.js", "MySQL"],
    categories: ["Web App", "AI", "Machine Learning"],
  },
  {
    slug: "fixit",
    name: "FixIT",
    subtitle: "Marketplace and business toolkit for independent technicians",
    date: "Oct 2026",
    context: "Hack For Humanity, UCSC · 6-hour hackathon",
    team: "Team of 4 · with Dilith Malinga, Supul and 1 other",
    summary:
      "Trusted technicians, on demand. Connects customers with admin-verified local technicians and gives independent technicians the tools to run their work.",
    description: [
      "Built in 6 hours at Hack For Humanity (UCSC) by a team of 4.",
      "FixIT connects customers with admin-verified local technicians (electricians, plumbers, carpenters and more) and gives independent technicians the tools to run their work.",
    ],
    highlights: [
      "Find technicians nearby on a map, filtered by profession, language, gender, budget, rating and distance",
      "Describe a problem in English, Sinhala or Tamil and an AI model (Groq) suggests the right profession",
      "Fair bidding: customer and technician negotiate inside admin-set price ranges per profession",
      "Job status tracking, routes to the job, payment and payout records, a flat 10% service charge, ratings and public technician profiles",
      "Role-based access for customers, technicians and admins, with document-based verification and BCrypt security",
      "JUnit / MockMvc tests for the core flows",
    ],
    stack: [
      "Java 17",
      "Spring Boot 3",
      "Spring Security",
      "JPA",
      "H2",
      "Thymeleaf",
      "JavaScript",
      "Leaflet / OpenStreetMap",
      "Groq API",
      "Geoapify API",
    ],
    image: "/images/projects/fixit.jpg",
    github: "https://github.com/Pamudu-Siriwardhana/FixIT",
    demo: "https://youtu.be/4KDmBtv1X-o",
    youtubeId: "4KDmBtv1X-o",
    featured: true,
    categories: ["Web App", "AI", "Hackathon"],
  },
  {
    slug: "malabe-spares-depot",
    name: "Malabe Spares Depot",
    subtitle: "Inventory & POS desktop system",
    date: "Jul 2026",
    context: "University coursework",
    summary:
      "A JavaFX desktop application for inventory, dealer lookup and point-of-sale for a tuk-tuk and three-wheeler spare parts depot.",
    description: [
      "A standalone JavaFX desktop application that manages inventory, dealer networks and point-of-sale transactions for a spare parts depot.",
    ],
    highlights: [
      "Inventory management, dealer lookup and point of sale with discount rules",
      "Audit logging of business actions",
      "Layered Model / DAO / Service / Controller architecture",
      "Parser for legacy text data with mixed delimiters and date formats",
      "JUnit 5 tests across 6 classes",
    ],
    stack: ["Java", "JavaFX", "Maven", "JUnit 5", "Git"],
    github: "https://github.com/Pamudu-Siriwardhana/Java-CW",
    categories: ["Desktop App", "Coursework"],
  },
  {
    slug: "portfolio",
    name: "Portfolio Website",
    subtitle: "The site you're looking at",
    date: "Dec 2026",
    context: "Personal project",
    summary:
      "My personal portfolio: a one-page, monochrome site with an illustrated avatar, scroll animations, a page for each project and an in-page CV preview.",
    description: [
      "Built with Next.js, React, TypeScript and Tailwind CSS. Every page is pre-rendered as static HTML and hosted on Vercel at pamudusiriwardhana.dev, and each push to the main branch on GitHub goes live automatically.",
    ],
    highlights: [
      "Illustrated avatar whose eyes follow your cursor, over a falling-star background",
      "Three ways to browse projects: showcase, grid and a swipeable card deck",
      "Light and dark themes, scroll animations and button micro-interactions",
      "CV preview inside the page, with open and download buttons",
      "SEO built in: sitemap, robots.txt, structured data (JSON-LD) and a generated social share image",
      "Spotlight cursor that switches off on touch screens and for visitors who prefer reduced motion",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    image: "/images/projects/portfolio.jpg",
    github: "https://github.com/Pamudu-Siriwardhana/My-Portfolio",
    live: "https://pamudusiriwardhana.dev",
    categories: ["Web App", "Personal"],
  },
];

export type Education = {
  institution: string;
  degree: string;
  period: string;
  details: string[];
  current?: boolean;
};

export const education: Education[] = [
  {
    institution: "Robert Gordon University, UK · via Informatics Institute of Technology (IIT)",
    degree: "BSc (Hons) Artificial Intelligence & Data Science",
    period: "Jan 2026 – Present",
    details: ["Currently in 2nd year", "Skills: Python, SQL, R, Java and more"],
    current: true,
  },
  {
    institution: "Dharmasoka College, Ambalangoda",
    degree: "G.C.E. Advanced Level & Ordinary Level · Physical Sciences",
    period: "Feb 2012 – Nov 2025",
    details: [
      "A/L subjects: Combined Mathematics, Physics, ICT",
      "Activities: Table Tennis, Badminton",
    ],
  },
];

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  /** Paste the "Show credential" link from LinkedIn here to make the card clickable. */
  url?: string;
  skills: string[];
};

export const certifications: Certification[] = [
  {
    name: "AI for Research and Insights",
    issuer: "Google",
    date: "Nov 2026",
    credentialId: "8JT9PCXWV5H3",
    skills: ["NotebookLM", "Google Gemini"],
  },
  {
    name: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI",
    date: "Oct 2026",
    credentialId: "DWMYYETODO4Z",
    skills: ["Linear Regression", "Logistic Regression"],
  },
  {
    name: "AI for Brainstorming and Planning",
    issuer: "Google",
    date: "Oct 2026",
    credentialId: "KVVLBV0E0E2Q",
    skills: ["NotebookLM"],
  },
  {
    name: "AI Fundamentals",
    issuer: "Google",
    date: "Oct 2026",
    credentialId: "UJZT0V1J4V79",
    skills: ["Google Gemini"],
  },
  {
    name: "Statistics Foundations 1: The Basics",
    issuer: "LinkedIn",
    date: "May 2026",
    skills: ["Statistics"],
  },
  {
    name: "Learning R (2019)",
    issuer: "LinkedIn",
    date: "May 2026",
    skills: ["R (Programming Language)"],
  },
  {
    name: "Computer Hardware Basics",
    issuer: "Cisco",
    date: "Jul 2025",
    skills: ["Computer Hardware"],
  },
];

export const activities: { role: string; detail: string }[] = [
  {
    role: "Participant, Hack For Humanity Hackathon (UCSC)",
    detail: "Delivered a working prototype with a team of 4 in 6 hours",
  },
  { role: "Member, IEEE", detail: "Student member" },
  { role: "School sports", detail: "Badminton and table tennis" },
];
