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
    "Full-stack developer focused on Laravel and PHP. I build complete web applications—from responsive interfaces and REST APIs to authentication, database-backed workflows, and admin tools.",
    "My projects include a student-governance platform, a service-management system, and an online jewelry storefront. I care about maintainable code, clear user experiences, and turning real requirements into dependable software.",
  ],
  stats: [
    { value: "2", label: "LARAVEL APPLICATIONS" },
    { value: "1", label: "PHP E-COMMERCE SITE" },
    { value: "3", label: "FEATURED PROJECTS" },
  ],
  profile: [
    { key: "ROLE", value: "Full-Stack Developer" },
    { key: "FOCUS", value: "Laravel & PHP Applications" },
    { key: "CORE STACK", value: "Laravel · PHP · JavaScript" },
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
    id: "javascript",
    name: "JavaScript",
    subtitle: "Interactive interfaces",
    percent: 88,
    color: "#F7DF1E",
    icon: "/tools/javascript.svg",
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
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: "frame-1",
    title: "Student Governance",
    subtitle: "Laravel · Budget Transparency",
    image: "/gallery/frame-1.jpg",
  },
  {
    id: "frame-2",
    title: "Service Workflows",
    subtitle: "Appointments · Billing · Admin",
    image: "/gallery/frame-2.jpg",
  },
  {
    id: "frame-3",
    title: "Online Storefront",
    subtitle: "PHP · Products · Checkout",
    image: "/gallery/frame-3.jpg",
  },
  {
    id: "frame-4",
    title: "Backend Systems",
    subtitle: "PHP · APIs · Database Workflows",
    image: "/gallery/frame-4.svg",
  },
  {
    id: "frame-5",
    title: "Responsive Interfaces",
    subtitle: "Blade · JavaScript · CSS",
    image: "/gallery/frame-5.jpg",
  },
  {
    id: "frame-6",
    title: "Full-Stack Delivery",
    subtitle: "From Requirements to Release",
    image: "/gallery/frame-6.jpg",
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
