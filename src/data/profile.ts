// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: "Arry Erpapalemlah",
  initials: "AE",
  role: "Fullstack Developer",
  tagline:
    "Building web platforms, mobile apps and AI pipelines with clean code, solid architecture and user-centric design.",
  email: "aerpapalemlah@gmail.com",
  city: "Palembang",
  country: "Indonesia",
  availability: "Remote / Hybrid Available",
  github: "https://github.com/ArryErpapalemlah",
  linkedin: "https://www.linkedin.com/in/muhammad-arry-erpapalemlah",
  resume: "Arry-Erpapalemlah-CV.pdf",
  careerStart: "2020-12-01",
  background:
    "I build scalable web architectures and intuitive interfaces across Laravel, React, Vue, SolidJS and Node.js — and lately, NLP pipelines with LLMs. With a degree in Informatics Engineering from Universitas Sriwijaya, I bridge complex backend systems and polished frontend experiences, from Android apps to Shopify storefronts.",
  languages: ["English (Native)", "Bahasa Indonesia (Native)"],
};

export const stack = [
  { name: "Laravel", icon: "siLaravel" },
  { name: "React", icon: "siReact" },
  { name: "Vue", icon: "siVuedotjs" },
  { name: "TypeScript", icon: "siTypescript" },
  { name: "Node.js", icon: "siNodedotjs" },
  { name: "Astro", icon: "siAstro" },
  { name: "MySQL", icon: "siMysql" },
  { name: "PostgreSQL", icon: "siPostgresql" },
  { name: "SASS", icon: "siSass" },
  { name: "Python", icon: "siPython" },
];

export const moreTools = [
  { name: "SolidJS", icon: "siSolid" },
  { name: "Kotlin", icon: "siKotlin" },
  { name: "Shopify", icon: "siShopify" },
  { name: "Tailwind CSS", icon: "siTailwindcss" },
  { name: "FastAPI", icon: "siFastapi" },
  { name: "Ollama", icon: "siOllama" },
  { name: "Linux", icon: "siLinux" },
  { name: "GitHub", icon: "siGithub" },
];

export type Visual = "dashboard" | "mobile" | "network" | "store" | "test" | "landing";

export const projects: {
  title: string;
  summary: string;
  tags: string[];
  context: string;
  role: string;
  details: string[];
  visual: Visual;
  dark?: boolean;
  images?: { src: string; alt: string; fit?: "contain" }[]; // real screenshots in public/projects/
}[] = [
    {
      title: "Jadibejo 2.0",
      summary:
        "Business ecosystem platform connecting entrepreneurs, investors, academics and practitioners across Indonesia — from idea submission and mentoring to investor pitches and funding, plus a community feed.",
      tags: ["Platform", "Community feed", "ID / EN", "Dark mode"],
      context: "PT Trisan Esa Cipta",
      role: "Fullstack Developer",
      details: [
        "Second generation of the Jadibejo platform, rebuilt with a public landing page, onboarding and a full member dashboard.",
        "Guided idea journey in four stages: submission, mentoring by practitioners or academics, presentation to investors and funding follow-up.",
        "Community features: social feed with @mentions, trending hashtags, people to follow, events, articles, showcase, direct messages and My Ideas.",
        "Google sign-in or email login, profile-completion prompts, and a bilingual (Bahasa Indonesia / English) interface with light and dark themes.",
      ],
      visual: "dashboard",
      images: [
        { src: "projects/jadibejo-2-landing.webp", alt: "Jadibejo 2.0 landing page: connecting entrepreneurs, investors, academics and practitioners" },
        { src: "projects/jadibejo-2-login.webp", alt: "Jadibejo 2.0 login page showing the four-stage idea journey" },
        { src: "projects/jadibejo-2-feed.webp", alt: "Jadibejo 2.0 member feed with trending topics, people to follow and upcoming events" },
      ],
    },
    {
      title: "Motorcycle Storefront",
      summary:
        "Shopify storefront for a motorcycle retailer — custom catalogue, search, filtering and responsive layouts.",
      tags: ["Shopify", "Liquid", "SCSS"],
      context: "Vital Signals Studio",
      role: "Full-Stack AI Engineer",
      details: [
        "Customised product catalogues, search, filtering and responsive layouts for apparel, helmets and accessories.",
        "Built with Shopify Liquid, JavaScript and SCSS.",
        "Integrated REST APIs and webhooks for product, order and inventory synchronisation.",
        "Managed retail and wholesale product imports — pricing, categorisation and inventory updates.",
      ],
      visual: "store",
    },
    {
      title: "SDG News Classifier",
      summary:
        "NLP pipeline classifying Indonesian news into UN SDG categories for Universitas Sriwijaya's WCU dashboard — evolved from zero-shot XLM-RoBERTa to a multi-label LLM architecture.",
      tags: ["Python", "Groq", "Ollama", "MySQL"],
      context: "Universitas Sriwijaya",
      role: "AI/NLP Engineer",
      details: [
        "Started with a zero-shot XLM-RoBERTa classifier for Indonesian news articles.",
        "Redesigned the system into a multi-label LLM architecture (v2.0) using the Groq API and locally hosted Ollama (qwen2.5:7b).",
        "Balanced cost, latency and classification accuracy between cloud and local models.",
        "Designed the MySQL schema tracking evidence, classification logs and evaluation results for the World Class University dashboard.",
      ],
      visual: "network",
      dark: true,
    },
    {
      title: "Face-ID Attendance",
      summary:
        "Mobile attendance system with face-recognition check-in, packaged as an Android APK with CapacitorJS.",
      tags: ["SolidJS", "Express", "FastAPI"],
      context: "PT Trisan Esa Cipta",
      role: "Fullstack Developer",
      details: [
        "Employees check in from their mobile devices.",
        "SolidJS + Vite frontend with an Express.js + TypeORM backend.",
        "Integrated a Python FastAPI face-recognition service for identity verification.",
        "Packaged the web app as an Android APK with CapacitorJS.",
      ],
      visual: "mobile",
    },
    {
      title: "Esmart Predictive Test",
      summary:
        "An English predictive test module on a TypeScript full-stack: Express 5 + TypeORM + PostgreSQL API, React 18 + Zustand frontend, React Hook Form + Zod validation and JWT auth.",
      tags: ["React", "Node.js", "PostgreSQL", "TypeORM"],
      context: "PT Trisan Esa Cipta",
      role: "Fullstack Developer",
      details: [
        "Backend on Node.js with Express 5, TypeORM and PostgreSQL.",
        "Frontend built with React 18, Vite, Tailwind CSS v4 and Zustand for state.",
        "Form handling and validation with React Hook Form + Zod.",
        "JWT-based authentication across the TypeScript stack.",
        "Token-based exam entry with an overview of duration, question count and exam rules before the session starts.",
        "Timed test screen with limited-replay listening audio, a question navigator with answered progress and automatic answer saving.",
        "Admin panel with its own login, a dashboard for participants, active exams and token stock, plus sections for exams, tokens, reports and settings.",
        "Responsive layouts for both the exam app and the admin panel.",
      ],
      visual: "test",
      images: [
        { src: "projects/esmart-token.webp", alt: "Esmart exam token entry screen" },
        { src: "projects/esmart-overview.webp", alt: "Esmart exam overview for a TOEFL simulation with duration, question count and regulations" },
        { src: "projects/esmart-exam.webp", alt: "Esmart test screen with listening audio, answer options, timer and question navigator" },
        { src: "projects/esmart-admin-login.webp", alt: "Esmart admin login screen" },
        { src: "projects/esmart-admin-dashboard.webp", alt: "Esmart admin dashboard with participant, exam, token and score summaries" },
        { src: "projects/esmart-mobile-token.webp", alt: "Esmart on mobile: token entry", fit: "contain" },
        { src: "projects/esmart-mobile-overview.webp", alt: "Esmart on mobile: exam overview", fit: "contain" },
        { src: "projects/esmart-mobile-exam.webp", alt: "Esmart on mobile: listening question and navigator", fit: "contain" },
        { src: "projects/esmart-mobile-admin-login.webp", alt: "Esmart on mobile: admin login", fit: "contain" },
        { src: "projects/esmart-mobile-admin-dashboard.webp", alt: "Esmart on mobile: admin dashboard", fit: "contain" },
        { src: "projects/esmart-mobile-admin-menu.webp", alt: "Esmart on mobile: admin navigation menu", fit: "contain" },
      ],
    },
    {
      title: "Esmart Website & Student Portal",
      summary:
        "Marketing site for Esmart English Education plus its student report portal, where the admin manages classes, students, certificates and cash flow.",
      tags: ["Astro", "Admin dashboard", "Cash management", "Responsive"],
      context: "PT Trisan Esa Cipta",
      role: "Fullstack Developer",
      details: [
        "Static-first landing page built with Astro, presenting the institution, its programs and testimonials, with links to enrollment and the student portal.",
        "Student report system behind a login, with an admin dashboard showing student, teacher and class totals and a daily class schedule.",
        "Cash management for tuition and registration income and operational expenses, with a live summary of balance and net cash flow.",
        "Admin sections for user accounts, classes and students, programs, per-class student reports and certificate issuing.",
        "Responsive layouts for both the website and the portal, on desktop and mobile.",
      ],
      visual: "landing",
      images: [
        { src: "projects/esmart-portal-home.webp", alt: "Esmart English Education landing page hero" },
        { src: "projects/esmart-portal-about.webp", alt: "Landing page About Us section with vision and mission" },
        { src: "projects/esmart-portal-login.webp", alt: "Student report system login screen" },
        { src: "projects/esmart-portal-dashboard.webp", alt: "Student portal admin dashboard with student, teacher and class totals and a cash management summary (names and amounts blurred)" },
        { src: "projects/esmart-portal-mobile-home.webp", alt: "Esmart on mobile: landing page", fit: "contain" },
        { src: "projects/esmart-portal-mobile-menu.webp", alt: "Esmart on mobile: navigation menu", fit: "contain" },
        { src: "projects/esmart-portal-mobile-about.webp", alt: "Esmart on mobile: About Us section", fit: "contain" },
        { src: "projects/esmart-portal-mobile-login.webp", alt: "Student portal on mobile: login", fit: "contain" },
        { src: "projects/esmart-portal-mobile-dashboard.webp", alt: "Student portal on mobile: admin dashboard (amounts blurred)", fit: "contain" },
      ],
    },
    {
      title: "SOD Architect Website",
      summary:
        "Landing page and portfolio site for SOD, the architecture division of PT Trisan Esa Cipta — an Astro frontend with a Laravel + Filament admin for managing portfolio projects and careers.",
      tags: ["Astro", "Laravel", "Filament", "Responsive"],
      context: "PT Trisan Esa Cipta",
      role: "Fullstack Developer",
      details: [
        "Static-first public site built with Astro: a home page with a hero image, a paginated portfolio of latest projects, project detail pages with galleries and a More Projects section, plus About Us, Career and Contact pages.",
        "Laravel + Filament API and admin panel behind a login, where a Super Admin manages portfolio projects and career postings, with totals shown on the dashboard.",
        "Content is managed dynamically, so new projects and job openings go live without touching the frontend code.",
        "Fully responsive layout with a collapsible mobile menu; sister site to the Esmart marketing site, also built with Astro.",
      ],
      visual: "landing",
      dark: true,
      images: [
        { src: "projects/sod-home.webp", alt: "SOD Architect home page with hero image and navigation" },
        { src: "projects/sod-portfolio.webp", alt: "SOD portfolio page: our latest projects grid with pagination" },
        { src: "projects/sod-detail.webp", alt: "SOD project detail page for Cascading Veil Pavilion with gallery and more projects" },
        { src: "projects/sod-login.webp", alt: "SOD admin sign-in screen" },
        { src: "projects/sod-admin.webp", alt: "SOD admin dashboard with total careers and total portfolios" },
        { src: "projects/sod-mobile-home.webp", alt: "SOD on mobile: home page", fit: "contain" },
        { src: "projects/sod-mobile-menu.webp", alt: "SOD on mobile: navigation menu", fit: "contain" },
        { src: "projects/sod-mobile-portfolio.webp", alt: "SOD on mobile: portfolio list", fit: "contain" },
        { src: "projects/sod-mobile-detail.webp", alt: "SOD on mobile: project detail page", fit: "contain" },
        { src: "projects/sod-mobile-login.webp", alt: "SOD admin sign-in on mobile", fit: "contain" },
        { src: "projects/sod-mobile-admin.webp", alt: "SOD admin dashboard on mobile", fit: "contain" },
      ],
    },
    {
      title: "Hunispace",
      summary:
        "Property marketplace for browsing housing units by city, with a unit catalogue, detail pages with booking, and a Super Admin dashboard for managing areas, units and developers.",
      tags: ["Property", "Catalogue", "Admin dashboard", "Responsive"],
      context: "PT Trisan Esa Cipta",
      role: "Fullstack Developer",
      details: [
        "Public site where visitors search homes by location, see how many units each city has, and browse the latest listings with favourite counts and Booked / Most Liked badges.",
        "Unit detail pages with a photo gallery, facilities (bedrooms, bathrooms, living and dining areas, kitchen, carport), price and a booking call-to-action showing the starting booking fee.",
        "Catalogue of residential areas with search, plus a fully responsive mobile layout.",
        "Admin dashboard behind a login, with complaint counters, latest houses and user management, and sections for areas, units, developers and their teams, user activity and user reports.",
      ],
      visual: "landing",
      images: [
        { src: "projects/hunispace-home.webp", alt: "Hunispace home page: search by location and the latest units with prices" },
        { src: "projects/hunispace-detail.webp", alt: "Hunispace unit detail page with photo gallery, facilities and booking price" },
        { src: "projects/hunispace-catalog.webp", alt: "Hunispace catalogue of cities and unit counts" },
        { src: "projects/hunispace-login.webp", alt: "Hunispace admin login screen" },
        { src: "projects/hunispace-admin.webp", alt: "Hunispace admin dashboard with complaint counters, latest houses and user management" },
        { src: "projects/hunispace-mobile-home.webp", alt: "Hunispace on mobile: locations and latest units", fit: "contain" },
        { src: "projects/hunispace-mobile-detail.webp", alt: "Hunispace on mobile: unit gallery and facilities", fit: "contain" },
        { src: "projects/hunispace-mobile-catalog.webp", alt: "Hunispace on mobile: residential area catalogue with search", fit: "contain" },
      ],
    },
    {
      title: "BangunApp Construction Monitoring",
      summary:
        "Internal office web system for monitoring, reporting and managing construction projects within the Construction Division.",
      tags: ["Laravel", "Inertia.js", "Vue.js"],
      context: "PT Trisan Esa Cipta",
      role: "Fullstack Developer",
      details: [
        "Internal system used by the Construction Division to monitor, report on and manage construction projects.",
        "Built with Laravel, Inertia.js and Vue.js.",
        "Fixed bugs and resolved technical issues, working in a team-based GitHub repository.",
      ],
      visual: "dashboard",
      images: [
        { src: "projects/bangunapp-landing.webp", alt: "BangunApp landing page: manage your construction projects easily" },
        { src: "projects/bangunapp-login.webp", alt: "BangunApp sign-in screen" },
        { src: "projects/bangunapp-dashboard.webp", alt: "BangunApp dashboard with personal notes, task list and pending approval, active task and unread notification counters" },
        { src: "projects/bangunapp-mobile-landing.webp", alt: "BangunApp on mobile: landing page", fit: "contain" },
        { src: "projects/bangunapp-mobile-dashboard.webp", alt: "BangunApp on mobile: dashboard", fit: "contain" },
        { src: "projects/bangunapp-mobile-menu.webp", alt: "BangunApp on mobile: side menu with Monitoring Tugas, Permasalahan, Project, Teknik, Jabatan and activity log", fit: "contain" },
      ],
    },
    {
      title: "Jadibejo 1.0",
      summary:
        "Business ecosystem platform connecting entrepreneurs, investors, academics and practitioners across Indonesia — from idea submission and mentoring to investor matching, plus a community feed.",
      tags: ["Laravel 10", "Blade", "SASS"],
      context: "PT Trisan Esa Cipta",
      role: "Fullstack Developer",
      details: [
        "First generation of the Jadibejo platform, with a public landing page, a community feed and a member dashboard.",
        "Idea journey from submission and review through mentoring to investor matching.",
        "Community features: public feed with video posts, likes, comments and sharing, search, popular articles, business-learning articles and ideathons.",
        "Email login with registration and password reset, a responsive mobile layout, and a Super Admin dashboard with user and idea-progress charts.",
        "Built with PHP, Laravel 10, Blade and SASS, with asynchronous features for a smoother UX, in a shared company GitHub repository.",
      ],
      visual: "dashboard",
      dark: true,
      images: [
        { src: "projects/jadibejo-1-landing.webp", alt: "Jadibejo 1.0 landing page: connecting entrepreneurs, investors, academics and practitioners in a growing business ecosystem" },
        { src: "projects/jadibejo-1-feed.webp", alt: "Jadibejo 1.0 public community feed with video posts, search and popular articles" },
        { src: "projects/jadibejo-1-login.webp", alt: "Jadibejo 1.0 login dialog over the public feed" },
        { src: "projects/jadibejo-1-dashboard.webp", alt: "Jadibejo 1.0 super admin dashboard with user and idea progress charts, and the news list" },
        { src: "projects/jadibejo-1-mobile-landing.webp", alt: "Jadibejo 1.0 on mobile: landing page", fit: "contain" },
        { src: "projects/jadibejo-1-mobile-feed.webp", alt: "Jadibejo 1.0 on mobile: community feed with video posts", fit: "contain" },
        { src: "projects/jadibejo-1-mobile-login.webp", alt: "Jadibejo 1.0 on mobile: login screen", fit: "contain" },
        { src: "projects/jadibejo-1-mobile-dashboard.webp", alt: "Jadibejo 1.0 on mobile: admin dashboard with menu shortcuts and a users chart", fit: "contain" },
      ],
    },
    {
      title: "Hardware Diagnosis App",
      summary:
        "Android expert system that diagnoses computer hardware failures, backed by a CodeIgniter 3 REST API.",
      tags: ["Kotlin", "PHP", "MySQL", "CodeIgniter 3"],
      context: "Marco IT Solution · Thesis",
      role: "Android Developer",
      details: [
        "Kotlin Android app that diagnoses computer and laptop hardware failures with an expert system.",
        "CodeIgniter 3 REST API connects the app to the server database, keeping the app size small.",
        "Undergraduate thesis compared Bayes' theorem and Dempster-Shafer methods for the diagnosis.",
      ],
      visual: "mobile",
      images: [
        { src: "projects/hardware-diagnosis-home.webp", alt: "Hardware Diagnosis App splash screen with Start Diagnosa and admin login" },
        { src: "projects/hardware-diagnosis-dashboard.webp", alt: "Hardware Diagnosis App dashboard with consultation, damage information and about menus" },
        { src: "projects/hardware-diagnosis-device.webp", alt: "Choosing between desktop and laptop diagnosis" },
        { src: "projects/hardware-diagnosis-symptoms.webp", alt: "Symptom checklist for a desktop diagnosis, each with a confidence value" },
        { src: "projects/hardware-diagnosis-result.webp", alt: "Laptop diagnosis result using Bayes' theorem, showing the likely fault and its percentage" },
      ],
    },
  ];

export type Role = {
  role: string;
  company: string;
  place?: string;
  period: string;
  points: string[];
  more?: string[]; // revealed by "Show more"
  tags: string[];
  projects?: string[]; // project titles that open their modal
};

export const experience: Role[] = [
  {
    role: "Fullstack Developer",
    company: "PT Trisan Esa Cipta",
    place: "Palembang, Indonesia · On-site · Full-time",
    period: "Sep 2023 — Present",
    points: [
      "Built a platform connecting entrepreneurs with investors using Laravel 10, Blade and SASS, adding asynchronous features to make the experience smoother.",
      "Built a housing sales platform with a React + SASS frontend and an Express.js REST API backend.",
    ],
    more: [
      "Built an attendance system employees use from their phones, with a Python FastAPI face-recognition service for identity checks, packaged as an Android APK with CapacitorJS.",
      "Delivered Esmart features end to end: an English predictive test module (Express 5, TypeORM, PostgreSQL, React 18, Tailwind v4, JWT) plus parent report and financial systems.",
      "Created static-first landing pages with Astro — for SOD Architect (with Laravel + Filament as the CMS) and for Esmart.",
      "Fixed bugs and resolved technical issues in the internal construction-project monitoring system (Laravel, Inertia.js, Vue.js).",
      "Contributed to a semi single-page landing page with React, SASS and Laravel (Inertia.js), improving responsiveness and transitions.",
      "Worked in shared GitHub repositories throughout, using version control and code reviews.",
    ],
    tags: ["Laravel", "Inertia.js", "Vue", "React", "Astro", "Filament", "Express", "TypeORM", "PostgreSQL", "SolidJS", "FastAPI", "CapacitorJS"],
    projects: [
      "Jadibejo 2.0",
      "Jadibejo 1.0",
      "Hunispace",
      "Face-ID Attendance",
      "Esmart Predictive Test",
      "Esmart Website & Student Portal",
      "SOD Architect Website",
      "Construction Monitoring System",
    ],
  },
  {
    role: "Full-Stack AI Engineer",
    company: "Vital Signals Studio",
    place: "Sydney, Australia · Remote · Freelance",
    period: "Feb 2026 — Present",
    points: [
      "Developed responsive Shopify storefronts with Liquid, JavaScript and SCSS, integrating REST APIs and webhooks to sync products, orders and inventory.",
      "Building a storefront for a motorcycle retailer with custom catalogues, search, filtering and responsive layouts for apparel, helmets and accessories.",
    ],
    more: [
      "Supported data migration, SEO and testing.",
      "Managed retail and wholesale product imports and catalogue management — product data, pricing, categorisation and inventory updates.",
    ],
    tags: ["Shopify", "Liquid", "JavaScript", "SCSS", "REST APIs", "Webhooks"],
    projects: ["Motorcycle Storefront"],
  },
  {
    role: "AI/NLP Engineer",
    company: "Universitas Sriwijaya",
    place: "Indralaya, Indonesia · Remote · Contract",
    period: "Jan 2026 — Jul 2026",
    points: [
      "Built an NLP pipeline that automatically classifies Indonesian news articles into UN SDG categories for the university's World Class University dashboard.",
      "Started with a zero-shot XLM-RoBERTa classifier, then redesigned it into a multi-label LLM architecture (v2.0) using the Groq API and locally hosted Ollama (qwen2.5:7b), balancing cost, latency and accuracy.",
    ],
    more: [
      "Designed the MySQL schema that tracks evidence, classification logs and evaluation results.",
    ],
    tags: ["Python", "XLM-RoBERTa", "Groq", "Ollama", "MySQL"],
    projects: ["SDG News Classifier"],
  },
  {
    role: "Linux System Administrator",
    company: "Marco Digital Partner",
    place: "Palembang, Indonesia · Hybrid · Full-time",
    period: "Jul 2022 — Nov 2023",
    points: [
      "Rebuilt, maintained and backed up the company server's web files every day.",
      "Maintained the company database and fixed bugs on WordPress and PHP-based websites.",
    ],
    tags: ["Linux", "MySQL", "PHP", "WordPress"],
  },
  {
    role: "CMS Developer",
    company: "Marco Digital Partner",
    place: "Palembang, Indonesia · Hybrid · Full-time",
    period: "Apr 2022 — Nov 2023",
    points: ["Developed custom WordPress templates matched to each client's site design and branding."],
    tags: ["WordPress", "PHP", "MySQL"],
  },
  {
    role: "Multimedia Intern",
    company: "Universitas Sriwijaya",
    place: "Indralaya, Indonesia · Hybrid · Internship",
    period: "Feb 2022 — Jul 2022",
    points: ["Six months at the Office of Cooperation and International Services, editing and designing posters in Photoshop."],
    tags: ["Photoshop"],
  },
  {
    role: "Android Developer",
    company: "Marco IT Solution",
    place: "Palembang, Indonesia · Hybrid · Contract",
    period: "Sep 2021 — Aug 2022",
    points: [
      "Developed a Kotlin app that diagnoses computer and laptop hardware failures using an expert-system technique.",
      "Built the CodeIgniter 3 REST API that connects the app to the server database, keeping the app small.",
    ],
    tags: ["Kotlin", "Android", "CodeIgniter 3", "MySQL"],
    projects: ["Hardware Diagnosis App"],
  },
  {
    role: "Web Developer",
    company: "Dezainla",
    place: "Palembang, Indonesia · On-site · Contract",
    period: "Dec 2020 — Jun 2021",
    points: ["Designed and built an employee and payroll information system with CodeIgniter 3 and deployed it on a VPS (OpenVZ)."],
    tags: ["CodeIgniter 3", "MySQL", "CSS", "VPS"],
  },
  {
    role: "UI Designer",
    company: "Marco Digital Partner",
    place: "Palembang, Indonesia · Hybrid · Internship",
    period: "Dec 2020 — Jan 2021",
    points: ["Learned to design and develop websites with WordPress."],
    tags: ["WordPress", "UI Design"],
  },
];

export const education = [
  {
    title: "Bachelor of Computer Science",
    school: "Universitas Sriwijaya, Indralaya, Indonesia",
    badge: "2018 — 2022",
    dark: true,
    text: "Informatics Engineering. Thesis: an Android expert system comparing Bayes' theorem and Dempster-Shafer for diagnosing computer hardware failures.",
  },
  {
    title: "High School · NCEA Level 1–3",
    school: "Hillcrest High School, Hamilton, New Zealand",
    badge: "2012 — 2017",
    text: "National Certificate of Educational Achievement Levels 1–3, including literacy and numeracy.",
  },
];

export const certifications = [
  "Basic Programming with Python — Dicoding",
  "Journal publication — Jurnal Obsesi, Vol 7 No 1",
  "ICONISCSE 2021 — 2nd Intl. Conference on Information System, Computer Science and Engineering",
];
