export interface ProductionProduct {
  id: string;
  number: string;
  name: string;
  category: string;
  headline: string;
  summary: string;
  platforms: ("Web App" | "Mobile App" | "Desktop App")[];
  userHighlights: string[];
  accentColor: "blue" | "teal" | "coral" | "indigo" | "emerald";
  liveUrl?: string;
  images?: string[];
  mockupType: "hospital" | "patient-app" | "restaurant" | "fisheries" | "company-suite";
}

export interface PersonalProject {
  id: string;
  title: string;
  subtitle: string;
  category: "Full Stack" | "Python & CLI" | "Hardware";
  summary: string;
  highlights: string[];
  tech: string[];
  github?: string;
  live?: string;
  extraLinks?: { label: string; url?: string }[];
  images?: string[];
  previewKind: "image" | "cli" | "verilog";
  accentColor: "blue" | "teal" | "coral" | "indigo";
}

export interface SkillGroup {
  id: string;
  title: string;
  tagline: string;
  accent: string;
  items: string[];
}

export interface JourneyPhoto {
  src: string;
  caption: string;
}

export const personalInfo = {
  name: "Tutipati Anand Kumar",
  shortName: "Anand Kumar",
  brandMark: "ANAND.",
  role: "Full Stack Developer",
  tagline: "MERN Stack · Python · Cross-Platform Product Builder",
  heroHeadline: "Building Bright, Human-Centered Software Across Web, Mobile & Desktop.",
  careerObjective:
    "Full Stack Developer with 1 year of experience building web, mobile, and desktop applications for hospitals, restaurants, and retail businesses. Looking to grow in a product-focused team where I can build reliable, user-friendly software and take on larger technical responsibilities.",
  phone: "+91-8328470402",
  phoneHref: "tel:+918328470402",
  email: "anandk85260@gmail.com",
  emailHref: "mailto:anandk85260@gmail.com",
  location: "Andhra Pradesh, India",
  availability: "Open to Full Stack / SDE Opportunities",
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/anand-kumar-tutipati-b16796371/",
    },
    {
      label: "GitHub",
      href: "https://github.com/Tutipati-Anand-Kumar",
    },
    {
      label: "X (Twitter)",
      href: "https://x.com/anandk85260",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/anand.quantum?evlk=MWJvZDhuejF4dW5rNQ==",
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/918328470402",
    },
  ],
  stats: [
    { value: "1 Year", label: "Production Experience at MS Tech Hive" },
    { value: "12+", label: "Shipped Business & Domain Apps" },
    { value: "Web · Mobile · Desktop", label: "Multi-Platform Delivery" },
    { value: "8.0 CGPA", label: "B.Tech ECE Graduate" },
  ],
};

export const experienceSummary = {
  role: "Full Stack Developer",
  company: "MS Tech Hive",
  period: "20 Nov 2025 – 20 Nov 2026",
  duration: "1 Year",
  overview:
    "Designed and delivered everyday digital products for healthcare, hospitality, and retail businesses across web, mobile, and desktop—prioritizing clarity, speed, and reliability for real staff and customers.",
  domainBillingApps: [
    "Retail Store",
    "Electronics",
    "Pharmacy",
    "Supermarket",
    "Mobile Store",
    "Laboratory",
    "Optical Store",
  ],
  photos: [
    {
      src: "/assets/journey/mstechhive_1.png",
      caption: "MS Tech Hive Office — Daytime Exterior",
    },
    {
      src: "/assets/journey/mstechhive_2.png",
      caption: "MS Tech Hive Office — Evening View",
    },
  ] as JourneyPhoto[],
};

/**
 * NDA-SAFE PRODUCTION PRODUCTS:
 * Strictly described in plain, user-friendly terms without proprietary
 * internal engineering details, client counts, or internal metrics.
 */
export const productionProducts: ProductionProduct[] = [
  {
    id: "mscurechain",
    number: "01",
    name: "MSCureChain",
    category: "Healthcare Operations",
    headline: "Hospital Management Platform",
    summary:
      "Built an all-in-one hospital platform used across web, mobile, and desktop to streamline patient registration, doctor appointments, prescriptions, lab tests, pharmacy, and billing—making daily hospital workflows much faster and easier for staff and doctors.",
    platforms: ["Web App", "Mobile App", "Desktop App"],
    userHighlights: [
      "Seamless front-desk patient check-in and appointment scheduling",
      "Connected digital workflows for doctors, labs, pharmacy, and billing",
      "Clean, consistent experience across hospital desks, tablets, and phones",
    ],
    accentColor: "blue",
    liveUrl: "https://www.mscurechain.com",
    images: [
      "/assets/mscurechain_1.png",
      "/assets/mscurechain_2.png",
      "/assets/mscurechain_3.png",
    ],
    mockupType: "hospital",
  },
  {
    id: "mscurechain-patient",
    number: "02",
    name: "MSCureChain Patient App",
    category: "Patient Care",
    headline: "Patient Mobile Companion",
    summary:
      "Created a patient-friendly mobile app for booking appointments (including QR scan booking), checking live waiting queue status, viewing prescriptions, lab reports, and bills, switching between family profiles on one phone number, setting medicine reminders, and accessing emergency assistance.",
    platforms: ["Mobile App"],
    userHighlights: [
      "Instant QR scan booking and live token waiting-queue tracking",
      "One shared family account for prescriptions, lab reports, and bills",
      "Smart medicine reminders and quick emergency assistance access",
    ],
    accentColor: "teal",
    images: [
      "/assets/mscurechain_patient1.png",
      "/assets/mscurechain_patient2.png",
      "/assets/mscurechain_patient3.png",
      "/assets/mscurechain_patient4.png",
    ],
    mockupType: "patient-app",
  },
  {
    id: "ms-billings",
    number: "03",
    name: "MS Billings",
    category: "Hospitality & Food Service",
    headline: "Restaurant Billing & Ordering Solution",
    summary:
      "Built a complete restaurant management and billing solution across web, mobile, and desktop supporting counter billing, table service, kitchen order coordination, QR menu ordering, inventory tracking, and sales reports.",
    platforms: ["Web App", "Mobile App", "Desktop App"],
    userHighlights: [
      "Fast counter checkout, table-side service, and QR menu ordering",
      "Smooth coordination between dining tables and kitchen preparation",
      "Clear daily sales summaries and inventory tracking for owners",
    ],
    accentColor: "coral",
    liveUrl: "https://msbillings.org",
    images: ["/assets/msbillings_home.png", "/assets/msbillings_login.png"],
    mockupType: "restaurant",
  },
  {
    id: "ynr-fishes",
    number: "04",
    name: "YNR Fishes",
    category: "Commerce & Supply",
    headline: "Business & Billing Operations App",
    summary:
      "Developed an end-to-end retail and wholesale billing platform covering live order tracking, stock management, customer accounts, daily expenses, and transport/delivery tracking on web, mobile, and desktop.",
    platforms: ["Web App", "Mobile App", "Desktop App"],
    userHighlights: [
      "Unified retail and wholesale billing with live order progress",
      "Easy stock monitoring, customer accounts, and daily expense logs",
      "Integrated transport and delivery tracking for daily dispatches",
    ],
    accentColor: "indigo",
    liveUrl: "https://ynr-fishes.pages.dev",
    images: ["/assets/ynr.png", "/assets/ynr_login.png"],
    mockupType: "fisheries",
  },
  {
    id: "ms-tech-hive",
    number: "05",
    name: "MS Tech Hive",
    category: "Company Portal & Industry Apps",
    headline: "Company Website & Business Solutions",
    summary:
      "Built the company website and an internal management portal for careers, product showcases, customer inquiries, invoicing, and team attendance/payroll—alongside tailored billing and inventory apps for retail, pharmacy, supermarket, electronics, mobile, laboratory, and optical businesses.",
    platforms: ["Web App", "Desktop App"],
    userHighlights: [
      "Public company showcase with interactive product and career pages",
      "Internal team workspace for inquiries, invoicing, attendance, and payroll",
      "7 tailored billing & inventory apps built for everyday local businesses",
    ],
    accentColor: "emerald",
    liveUrl: "https://mstechhive.org",
    images: ["/assets/mstechhive.png", "/assets/mstechhive_login.png"],
    mockupType: "company-suite",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    tagline: "Core programming languages for web, automation, and logic",
    accent: "from-blue-600 to-indigo-600",
    items: ["JavaScript (ES6+)", "TypeScript", "Python"],
  },
  {
    id: "frontend",
    title: "Frontend & Mobile",
    tagline: "Interactive interfaces, state management, and cross-platform apps",
    accent: "from-teal-500 to-cyan-600",
    items: [
      "React.js",
      "Next.js",
      "React Native",
      "Expo",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Zustand",
      "Redux",
    ],
  },
  {
    id: "backend",
    title: "Backend & Architecture",
    tagline: "Scalable APIs, secure auth flows, and multi-tenant systems",
    accent: "from-indigo-600 to-violet-600",
    items: [
      "Node.js",
      "Express.js",
      "Django",
      "RESTful API Design",
      "JWT Authentication",
      "RBAC",
      "Multi-Tenant Architecture",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    tagline: "Relational & document storage modeled for reliability",
    accent: "from-emerald-500 to-teal-600",
    items: ["MongoDB", "MySQL", "SQLite", "PostgreSQL", "Oracle SQL"],
  },
  {
    id: "tools",
    title: "Tools, Platforms & AI",
    tagline: "Modern delivery workflows and AI-assisted engineering tools",
    accent: "from-orange-500 to-amber-500",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "CI/CD Pipelines",
      "Agile / Scrum",
      "Antigravity",
      "Cursor",
      "Claude Code",
    ],
  },
  {
    id: "fundamentals",
    title: "CS Fundamentals",
    tagline: "Engineering principles behind clean, maintainable software",
    accent: "from-slate-700 to-slate-900",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "System Design",
      "SDLC",
    ],
  },
];

export const marqueeSkills = [
  "Next.js",
  "React.js",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Python",
  "Django",
  "React Native",
  "Tailwind CSS",
  "PostgreSQL",
  "Zustand",
  "Redux",
  "REST APIs",
  "Three.js",
  "System Design",
];

export const personalProjects: PersonalProject[] = [
  {
    id: "tripzo",
    title: "Tripzo",
    subtitle: "Travel Planning Platform",
    category: "Full Stack",
    summary:
      "Developed a full-stack travel planning app with user authentication, trip management, and booking flows powered by Gemini AI, OpenWeatherMap, and MapQuest APIs for intelligent destination recommendations.",
    highlights: [
      "Personalized travel recommendations using Gemini AI",
      "Live destination weather insights via OpenWeatherMap API",
      "Interactive routing & maps with MapQuest API and MongoDB persistence",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB", "Gemini AI"],
    github: "https://github.com/Tutipati-Anand-Kumar/Tripzo-Fullstack-Project.git",
    live: "https://tripzo-fullstack-project.vercel.app/",
    images: ["/assets/tripzo_1.png", "/assets/tripzo_2.png", "/assets/tripzo_3.png"],
    previewKind: "image",
    accentColor: "blue",
  },
  {
    id: "familykart",
    title: "FamilyKart",
    subtitle: "Full-Stack E-Commerce Platform",
    category: "Full Stack",
    summary:
      "Full-stack e-commerce platform with product browsing, cart management, JWT authentication, role-based access control, an admin dashboard, and light/dark theme support.",
    highlights: [
      "Complete product catalog, filtering, and persistent shopping cart",
      "JWT auth with role-based admin controls for inventory and orders",
      "Responsive interface supporting both light and dark themes",
    ],
    tech: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT", "RBAC"],
    github: "https://github.com/Tutipati-Anand-Kumar/ecommerce-frontend.git",
    live: "https://ecommerce-frontend-ipd6w99py-anand-kumars-projects-7801c0b4.vercel.app/",
    images: ["/assets/ecommerce_1.png", "/assets/ecommerce_2.png", "/assets/ecommerce_3.png"],
    previewKind: "image",
    accentColor: "coral",
  },
  {
    id: "recipeapp",
    title: "RecipeApp",
    subtitle: "Recipe & Meal Planning Platform",
    category: "Full Stack",
    summary:
      "Responsive full-stack recipe browsing and meal planning application with real-time backend API integration and seamless layout across desktop and mobile screen sizes.",
    highlights: [
      "Ingredient-based recipe search and curated meal planning workflows",
      "Real-time full-stack API integration with persistent saved recipes",
      "Kitchen-friendly responsive UI optimized for phones and tablets",
    ],
    tech: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/Tutipati-Anand-Kumar/recipe-frontend.git",
    live: "https://recipe-frontend-ebon-phi.vercel.app/",
    images: ["/assets/recipe_1.png", "/assets/recipe_2.png", "/assets/recipe_3.png"],
    previewKind: "image",
    accentColor: "teal",
  },
  {
    id: "todo-mern",
    title: "Todo List App (MERN)",
    subtitle: "Authenticated Task Workspace",
    category: "Full Stack",
    summary:
      "Constructed a full-stack MERN task manager featuring secure user registration and login, complete CRUD task workflows, and a responsive Tailwind CSS interface.",
    highlights: [
      "Protected user routes with persistent per-user task storage",
      "Fast task creation, status filtering, editing, and priority controls",
      "Clean, distraction-free Tailwind CSS productivity layout",
    ],
    tech: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/Tutipati-Anand-Kumar/todo-list-frontend.git",
    live: "https://todo-list-frontend-rose.vercel.app/",
    images: ["/assets/todo_list_1.png", "/assets/todo_list_2.png", "/assets/todo_list_3.png"],
    previewKind: "image",
    accentColor: "indigo",
  },
  {
    id: "cli-booking-apps",
    title: "CLI Booking Apps",
    subtitle: "Food, Movie & Event Terminal Suite",
    category: "Python & CLI",
    summary:
      "Three standalone Python CLI applications (Food Ordering, Movie Booking, and Event Booking) built with admin/user login flows, CRUD operations, seat availability management, and SQLite persistence.",
    highlights: [
      "Three complete CLI systems: Food Ordering, Movie Booking & Event Booking",
      "Separate admin management and customer booking flows with validation",
      "Persistent seat inventory and order history backed by SQLite",
    ],
    tech: ["Python", "SQLite", "CLI", "OOP"],
    extraLinks: [
      { label: "Food Ordering" },
      { label: "Movie Booking" },
      { label: "Event Booking" },
    ],
    previewKind: "cli",
    accentColor: "teal",
  },
  {
    id: "parallel-prefix-adders",
    title: "Parallel Prefix Adders Analysis",
    subtitle: "Verilog HDL Hardware Benchmarking",
    category: "Hardware",
    summary:
      "Developed and benchmarked Kogge-Stone vs Brent-Kung parallel prefix adders in Verilog HDL using Xilinx Vivado, analyzing delay, silicon area, and power consumption for high-speed data paths.",
    highlights: [
      "RTL design and synthesis of Kogge-Stone and Brent-Kung architectures",
      "Comparative timing delay, area utilization, and power profiling",
      "Evaluated speed-vs-area trade-offs for high-performance arithmetic units",
    ],
    tech: ["Verilog HDL", "Xilinx Vivado", "Digital VLSI", "RTL Simulation"],
    previewKind: "verilog",
    accentColor: "indigo",
  },
  {
    id: "currency-converter",
    title: "Currency Converter",
    subtitle: "Real-Time Exchange Rate Utility",
    category: "Full Stack",
    summary:
      "Clean, responsive real-time currency conversion web app integrating external exchange-rate APIs with quick pair swapping and live updates.",
    highlights: [
      "Instant multi-currency conversion powered by live exchange APIs",
      "Lightweight responsive interface with fast currency pair swapping",
      "Deployed and verified on Vercel for instant global access",
    ],
    tech: ["React", "JavaScript", "Tailwind CSS", "REST API"],
    github: "https://github.com/Tutipati-Anand-Kumar/currency-converter.git",
    live: "https://currency-converter-one-khaki.vercel.app/",
    images: ["/assets/currency.png"],
    previewKind: "image",
    accentColor: "blue",
  },
];

export const internships = [
  {
    title: "Python Full Stack Development Training",
    organization: "QSpiders",
    period: "Feb 2025 – Nov 2025",
    stack: [
      "Python",
      "Django",
      "Flask",
      "SQL",
      "React.js",
      "Next.js",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    description:
      "Completed a 9-month intensive program covering Python full-stack development, backend integration, database connectivity, and software testing via hands-on projects.",
    photos: [
      {
        src: "/assets/journey/Q Spiders 1.png",
        caption: "QSpiders Training Institute — Kothapet",
      },
      {
        src: "/assets/journey/Q Spiders 2.png",
        caption: "Full-Stack Development Classroom Session",
      },
    ] as JourneyPhoto[],
  },
  {
    title: "Web Development Intern",
    organization: "VXL IT Solutions",
    period: "Jan 2023 – Mar 2023",
    stack: ["Java", "HTML", "CSS"],
    description:
      "Gained practical experience in front-end development, project structuring, and basic deployment practices.",
    photos: [] as JourneyPhoto[],
  },
];

export const educationList = [
  {
    institution:
      "RK College of Engineering, Gurukul School Road, Zami Machavaram, Andhra Pradesh 521456",
    degree: "B.Tech – Electronics & Communication Engineering",
    period: "2021 – 2025",
    score: "CGPA: 8.0",
    highlight: "Graduated with strong engineering foundations alongside software & web projects.",
    photos: [
      {
        src: "/assets/journey/RK College 1.png",
        caption: "RK College of Engineering — Aerial Campus View",
      },
      {
        src: "/assets/journey/RK College 2.png",
        caption: "Campus Transport & Student Commute",
      },
      {
        src: "/assets/journey/RK College 3.png",
        caption: "Computer Laboratory Session",
      },
    ] as JourneyPhoto[],
  },
  {
    institution: "Government Junior College, Samalkot",
    degree: "Intermediate (MPC)",
    period: "2019 – 2021",
    score: "88%",
    highlight: "Mathematics, Physics, and Chemistry focus.",
    photos: [] as JourneyPhoto[],
  },
];

export const achievements = [
  {
    title: "2nd Prize — Project Expo, Azura 2K24 Fest",
    detail: "RK College of Engineering",
    badge: "Engineering Award",
  },
  {
    title: "1st Prize — Treasure Hunt, Azura 2K24 Fest",
    detail: "RK College of Engineering",
    badge: "Problem Solving",
  },
  {
    title: "10.0 GPA — Pratibha Award Recipient",
    detail: "Perfect academic score in 10th Class",
    badge: "Academic Excellence",
  },
  {
    title: "NMMS Scholarship Recipient",
    detail: "National Means-cum-Merit Scholarship (8th Class)",
    badge: "National Merit",
  },
];

export const hobbies = [
  { title: "Chess", note: "Strategic Thinking", emoji: "♟️" },
  { title: "Music", note: "Focus & Rhythm", emoji: "🎵" },
  { title: "Building", note: "Side Experiments", emoji: "🛠️" },
  { title: "Kabaddi", note: "Team Agility", emoji: "🏃" },
];
