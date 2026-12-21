export interface SkillItem {
  id: string;
  name: string;
  subtitle: string;
  percent: number;
  color: string;
  icon: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  href: string;
  contributed?: boolean;
  liveHref?: string;
}

export interface GalleryFrame {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

export const SITE_CONFIG = {
  fullName: "Dave Alagban",
  firstName: "DAVE",
  monogram: "DA",
  roleShort: "FULL STACK DEVELOPER",
  email: "davealagban9tle@gmail.com",
  location: "Remote · Worldwide",
  availability: "Open to opportunities",
  responseTime: "Within 24–48 hours",
  githubUrl: "https://github.com/Fuzz07/",
  linkedinUrl: "https://linkedin.com/in/davealagban",
  kaggleUrl: "https://kaggle.com/davealagban",
  cvHref: "/dave-alagban-cv.pdf",
  /**
   * Drop your own transparent PNG portrait into public/portrait.png
   * and set portraitImage: "/portrait.png" to replace the studio vector portrait.
   */
  portraitImage: "" as string,
  musicSrc: "/music-playback.mp3",
  year: "2026",
} as const;

export const NAV_ITEMS = [
  { id: "hero", label: "Home", href: "#hero" },
  { id: "about", label: "About", href: "#about" },
  { id: "skill", label: "Skills", href: "#skill" },
  { id: "work", label: "Projects", href: "#work" },
  { id: "gallery", label: "Gallery", href: "#gallery" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const HERO_COPY = {
  strongStart: "Full-stack developer",
  mutedMiddle: "building practical web applications with Laravel, PHP, and modern web technologies",
  strongEnd: "from database to interface.",
  asideLabel: "LARAVEL · PHP DEVELOPER",
} as const;

export const ABOUT_CONTENT = {
  headlineLead: "I'm Dave, building useful web products that are reliable, intuitive, &",
  headlineAccent: "ready for real users.",
  paragraphs: [
    "Full-stack developer focused on Laravel and PHP. I build complete web applications, from responsive interfaces and REST APIs to authentication, database-backed workflows, and admin tools.",
    "My personal projects include a student-governance platform, a service-management system, and an online jewelry storefront. I also contribute to organization projects in student clearance, resident services, retail, and restaurant operations.",
  ],
  stats: [
    { value: "8", label: "LARAVEL PROJECTS" },
    { value: "6", label: "ORG CONTRIBUTIONS" },
    { value: "11", label: "FEATURED PROJECTS" },
  ],
  profile: [
    { key: "ROLE", value: "Full-Stack Developer" },
    { key: "FOCUS", value: "Laravel & PHP Applications" },
    { key: "CORE STACK", value: "Laravel · PHP · Supabase · Firebase" },
    { key: "STATUS", value: "Open to opportunities" },
  ],
} as const;

export const SKILLS: SkillItem[] = [
  {
    id: "laravel",
    name: "Laravel",
    subtitle: "Full-stack framework",
    percent: 95,
    color: "#FF2D20",
    icon: "/tools/laravel.svg",
  },
  {
    id: "php",
    name: "PHP",
    subtitle: "Backend development",
    percent: 95,
    color: "#777BB4",
    icon: "/tools/php.svg",
  },
  {
    id: "supabase",
    name: "Supabase",
    subtitle: "Backend & database services",
    percent: 93,
    color: "#3ECF8E",
    icon: "/tools/supabase.svg",
  },
  {
    id: "firebase",
    name: "Firebase",
    subtitle: "Authentication & cloud services",
    percent: 92,
    color: "#FFCA28",
    icon: "/tools/firebase.svg",
  },
  {
    id: "javascript",
    name: "JavaScript",
    subtitle: "Interactive interfaces",
    percent: 88,
    color: "#F7DF1E",
    icon: "/tools/javascript.svg",
  },
  {
    id: "c-language",
    name: "C",
    subtitle: "Systems programming",
    percent: 82,
    color: "#A8B9CC",
    icon: "/tools/c.svg",
  },
  {
    id: "cpp",
    name: "C++",
    subtitle: "Systems & application programming",
    percent: 82,
    color: "#00599C",
    icon: "/tools/cpp.svg",
  },
  {
    id: "java",
    name: "Java",
    subtitle: "Application development",
    percent: 82,
    color: "#E76F00",
    icon: "/tools/java.svg",
  },
  {
    id: "apache-cordova",
    name: "Apache Cordova",
    subtitle: "Cross-platform mobile apps",
    percent: 84,
    color: "#5A5A9A",
    icon: "/tools/apache-cordova.svg",
  },
  {
    id: "esp32",
    name: "ESP32 & Embedded Hardware",
    subtitle: "Microcontrollers & IoT prototyping",
    percent: 82,
    color: "#E7352C",
    icon: "/tools/esp32.svg",
  },
  {
    id: "mobile-app-development",
    name: "Mobile App Development",
    subtitle: "Android & hybrid apps",
    percent: 86,
    color: "#1687C9",
    icon: "/tools/mobile-development.svg",
  },
  {
    id: "blade",
    name: "Blade",
    subtitle: "Laravel templating",
    percent: 92,
    color: "#F05340",
    icon: "/tools/blade.svg",
  },
  {
    id: "mysql",
    name: "MySQL",
    subtitle: "Relational databases",
    percent: 88,
    color: "#4479A1",
    icon: "/tools/mysql.svg",
  },
  {
    id: "rest-api",
    name: "REST APIs",
    subtitle: "Application integrations",
    percent: 90,
    color: "#0EA5E9",
    icon: "/tools/api.svg",
  },
  {
    id: "html-css",
    name: "HTML & CSS",
    subtitle: "Responsive UI",
    percent: 88,
    color: "#E34F26",
    icon: "/tools/html-css.svg",
  },
  {
    id: "git",
    name: "Git & GitHub",
    subtitle: "Version control",
    percent: 86,
    color: "#F05032",
    icon: "/tools/git.svg",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "system",
    title: "Supreme Student Council System",
    description:
      "A student-governance platform for budget transparency, proposals, elections, enrollment payments, announcements, and student engagement.",
    tags: ["Laravel", "PHP", "Student Governance"],
    image: "/gallery/image.png",
    href: "https://github.com/Fuzz07/System",
  },
  {
    id: "cctn",
    title: "BCTVI Service Management System",
    description:
      "A Laravel application with client and admin workflows for appointments, billing, services, equipment, maintenance, schedules, and notifications.",
    tags: ["Laravel", "PHP", "Appointments & Billing"],
    image: "/projects/bctvi-service.svg",
    href: "https://github.com/Fuzz07/cctn",
  },
  {
    id: "luminous",
    title: "LUMINOUS Jewelry Store",
    description:
      "A PHP storefront for a jewelry business, with product browsing, customer accounts, a shopping cart, checkout, and order processing.",
    tags: ["PHP", "E-commerce", "Shopping Cart"],
    image: "/projects/luminous-store.svg",
    href: "https://github.com/Fuzz07/LUMINOUS",
  },
  {
    id: "capj-pos",
    title: "CAPJ POS & Inventory",
    description:
      "A Laravel point-of-sale application with inventory, order processing, payments, reporting, and staff account workflows.",
    tags: ["Laravel", "PHP", "POS & Inventory"],
    image: "/projects/capj-pos.svg",
    href: "https://github.com/Or-gha-nih-sas-yhun/Capj_pos",
    contributed: true,
  },
  {
    id: "resident-services",
    title: "Resident Services Platform",
    description:
      "A Laravel community services system for resident records, certificate and service requests, bulletins, payments, and request tracking.",
    tags: ["Laravel", "PHP", "Resident Services"],
    image: "/projects/resident-services.svg",
    href: "https://github.com/Or-gha-nih-sas-yhun/capstone_project",
    contributed: true,
  },
  {
    id: "mcc-e-clearance",
    title: "MCC e-Clearance",
    description:
      "A Laravel student-clearance workflow serving student, instructor, office, treasurer, registrar, and administrator portals.",
    tags: ["Laravel", "PHP", "Student Clearance"],
    image: "/projects/mcc-clearance.svg",
    href: "https://github.com/Or-gha-nih-sas-yhun/e-clearance",
    contributed: true,
  },
  {
    id: "meras-general-merchandise",
    title: "Mera's General Merchandise Store",
    description:
      "A Laravel retail application with product management, point of sale, inventory, customer inquiries, and reporting.",
    tags: ["Laravel", "PHP", "Retail & POS"],
    image: "/projects/meras-store.svg",
    href: "https://github.com/Or-gha-nih-sas-yhun/france_capstone",
    contributed: true,
    liveHref: "https://meras-genmerchandise.com",
  },
  {
    id: "micusina",
    title: "MicuSina Restaurant Platform",
    description:
      "A Laravel restaurant system with menu and inventory management, cart and order workflows, reservations, sales reports, and rider support.",
    tags: ["Laravel", "PHP", "Restaurant & Orders"],
    image: "/projects/micusina-restaurant.svg",
    href: "https://github.com/Or-gha-nih-sas-yhun/micusina",
    contributed: true,
  },
  {
    id: "queenscup",
    title: "QueensCup POS & Reservations",
    description:
      "A Laravel operations platform combining point of sale, inventory, customer accounts, reservations, staff workflows, and reporting.",
    tags: ["Laravel", "PHP", "POS & Reservations"],
    image: "/projects/queenscup-ops.svg",
    href: "https://github.com/Or-gha-nih-sas-yhun/queenscup",
    contributed: true,
  },
  {
    id: "floramies-gadgets",
    title: "Floramie's Gadgets",
    description:
      "An online electronics storefront for authentic smartphones, computers, audio gear, and accessories, with local pickup and island delivery.",
    tags: ["E-commerce", "Electronics", "Retail Platform"],
    image: "/projects/floramies-gadgets.svg",
    href: "https://floramiesgadgets.com",
  },
  {
    id: "alumni-tracer",
    title: "AlumniTracer: MCC Alumni Network",
    description:
      "An alumni community portal for reconnecting graduates and finding news, events, jobs, mentorship, and career opportunities.",
    tags: ["Alumni Network", "Events & Careers", "Community Platform"],
    image: "/projects/alumni-tracer.svg",
    href: "https://alumnitracer.com",
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: "frame-1",
    title: "Laravel & PHP Core",
    subtitle: "Laravel · PHP · Blade · MVC",
    image: "/projects/bctvi-service.svg",
  },
  {
    id: "frame-2",
    title: "Student & Community Systems",
    subtitle: "Council · MCC e-Clearance · Resident Services",
    image: "/gallery/image.png",
  },
  {
    id: "frame-3",
    title: "Service & POS Platforms",
    subtitle: "BCTVI · CAPJ POS · QueensCup",
    image: "/projects/capj-pos.svg",
  },
  {
    id: "frame-4",
    title: "Retail & E-Commerce",
    subtitle: "LUMINOUS · Mera's General Merchandise",
    image: "/projects/luminous-store.svg",
  },
  {
    id: "frame-5",
    title: "Restaurant Operations",
    subtitle: "MicuSina · Menu · Orders · Reservations",
    image: "/projects/micusina-restaurant.svg",
  },
  {
    id: "frame-6",
    title: "Full-Stack Toolkit",
    subtitle: "Java · Cordova · Mobile Apps · Supabase · Firebase",
    image: "/projects/queenscup-ops.svg",
  },
];

export const INFERENCE_LOGS = [
  { tag: "INFO", tone: "indigo", text: "starting application services" },
  { tag: "AUTH", tone: "slate", text: "checking user permissions" },
  { tag: "API", tone: "slate", text: "request validated · /api/v1/projects" },
  { tag: "DB", tone: "violet", text: "loading records · query optimized" },
  { tag: "CACHE", tone: "purple", text: "response cache checked" },
  { tag: "QUEUE", tone: "orange", text: "notification job dispatched" },
  { tag: "LOG", tone: "amber", text: "request trace recorded" },
  { tag: "VIEW", tone: "slate", text: "rendering responsive page" },
  { tag: "TEST", tone: "purple", text: "feature checks passed" },
  { tag: "DONE", tone: "orange", text: "response ready · 200 OK" },
] as const;

export const SUBJECT_OPTIONS = [
  "General discussion",
  "Suggestion",
  "Laravel / PHP project",
  "Website development",
  "E-commerce project",
  "Full-stack role",
  "Full-time role",
  "Something else",
] as const;
