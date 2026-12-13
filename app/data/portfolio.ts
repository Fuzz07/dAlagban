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
  roleShort: "AI / ML ENGINEER",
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
  strongStart: "AI/ML engineer",
  mutedMiddle: "building agentic systems, RAG pipelines, and fine-tuned models",
  strongEnd: "that ship to production.",
  asideLabel: "AI / ML ENGINEER",
} as const;

export const ABOUT_CONTENT = {
  headlineLead: "I'm Dave, building AI systems that are intelligent, reliable, &",
  headlineAccent: "production-ready.",
  paragraphs: [
    "AI/ML engineer focused on Generative AI, agentic systems, and LLM orchestration. I build RAG pipelines, multi-agent workflows, and fine-tuned open-source models that solve real problems.",
    "Beyond modelling, I care about containerised deployment, evaluation, and iteration — taking an idea from notebook to a service people can actually use.",
  ],
  stats: [
    { value: "100+", label: "MODELS TRAINED" },
    { value: "20+", label: "TOOLS & FRAMEWORKS" },
    { value: "7", label: "FEATURED BUILDS" },
  ],
  profile: [
    { key: "ROLE", value: "AI / ML Engineer" },
    { key: "FOCUS", value: "Generative & Agentic AI" },
    { key: "CORE STACK", value: "Python · LangChain · PyTorch" },
    { key: "STATUS", value: "Open to opportunities" },
  ],
} as const;

export const SKILLS: SkillItem[] = [
  {
    id: "python",
    name: "Python",
    subtitle: "Core language",
    percent: 95,
    color: "#3776AB",
    icon: "/tools/python.svg",
  },
  {
    id: "langchain",
    name: "LangChain",
    subtitle: "LLM orchestration",
    percent: 92,
    color: "#38BDF8",
    icon: "/tools/langchain.svg",
  },
  {
    id: "langgraph",
    name: "LangGraph",
    subtitle: "Agentic workflows",
    percent: 88,
    color: "#60A5FA",
    icon: "/tools/langgraph.svg",
  },
  {
    id: "huggingface",
    name: "Hugging Face",
    subtitle: "Models & transformers",
    percent: 85,
    color: "#FF5A50",
    icon: "/tools/huggingface.svg",
  },
  {
    id: "rag",
    name: "RAG",
    subtitle: "Retrieval-augmented gen",
    percent: 90,
    color: "#8B5CF6",
    icon: "/tools/rag.svg",
  },
  {
    id: "pytorch",
    name: "PyTorch",
    subtitle: "Deep learning",
    percent: 88,
    color: "#EE4C2C",
    icon: "/tools/pytorch.svg",
  },
  {
    id: "fastapi",
    name: "FastAPI",
    subtitle: "Model deployment",
    percent: 87,
    color: "#049688",
    icon: "/tools/fastapi.svg",
  },
  {
    id: "docker",
    name: "Docker",
    subtitle: "Containerisation",
    percent: 84,
    color: "#2496ED",
    icon: "/tools/docker.svg",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "supreme-student-council",
    title: "Supreme Student Council Transparency System",
    description:
      "Official MCC platform for transparent budget allocation, project proposals, secure elections, and student engagement.",
    tags: ["Student Governance", "Transparency", "Full-Stack System"],
    image: "https://mccsupremestudentcouncil.com/assets/images/baner_landingpage.jpg",
    href: "https://mccsupremestudentcouncil.com",
  },
  {
    id: "llm-finetuning",
    title: "LLM Fine-Tuning",
    description:
      "Fine-tuned Qwen2.5-0.5B-Instruct for Python code generation with LoRA (PEFT) on CPU — adapter published to the Hugging Face Hub.",
    tags: ["LLM", "LoRA / PEFT", "Hugging Face"],
    image: "/projects/llm-finetuning.svg",
    href: "https://github.com/Fuzz07",
  },
  {
    id: "research-mind",
    title: "Research Mind",
    description:
      "Multi-agent research system using LangChain, live web scraping, and writer-critic feedback loops for source-grounded reports.",
    tags: ["LangChain", "Multi-Agent", "RAG"],
    image: "/projects/research-mind.svg",
    href: "https://github.com/Fuzz07",
  },
  {
    id: "nexus-ai",
    title: "Nexus AI",
    description:
      "Conversational meeting intelligence with Whisper transcription, RAG retrieval, and Mistral map-reduce summarisation for multi-format insight.",
    tags: ["Whisper", "RAG", "Mistral"],
    image: "/projects/nexus-ai.svg",
    href: "https://github.com/Fuzz07",
  },
  {
    id: "docuchat",
    title: "DocuChat AI Engine",
    description:
      "Conversational PDF assistant powered by RAG, ChromaDB, and Mistral models for grounded document question answering.",
    tags: ["RAG", "ChromaDB", "Mistral"],
    image: "/projects/docuchat.svg",
    href: "https://github.com/Fuzz07",
  },
  {
    id: "inferno-engine",
    title: "INFERNO-ENGINE",
    description:
      "Sequence modeling and intent classification engine blending bidirectional LSTM memory with Transformer attention layers.",
    tags: ["NLP", "LSTM", "Transformers"],
    image: "/projects/inferno-engine.svg",
    href: "https://github.com/Fuzz07",
  },
  {
    id: "brain-tumor",
    title: "Brain Tumor Detection",
    description:
      "Medical imaging classifier built with PyTorch convolutional neural networks for multi-class MRI scan triage and heatmap attribution.",
    tags: ["CNN", "Computer Vision", "PyTorch"],
    image: "/projects/brain-tumor.svg",
    href: "https://github.com/Fuzz07",
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: "frame-1",
    title: "Agentic Orchestration",
    subtitle: "Artificial Intelligence / Machine Learning",
    image: "/gallery/frame-1.jpg",
  },
  {
    id: "frame-2",
    title: "Deep Workspace",
    subtitle: "Model Evaluation & Tooling",
    image: "/gallery/frame-2.jpg",
  },
  {
    id: "frame-3",
    title: "Vector Retrieval",
    subtitle: "RAG Pipelines & Embeddings",
    image: "/gallery/frame-3.jpg",
  },
  {
    id: "frame-4",
    title: "Connected Data",
    subtitle: "Cloud & Infrastructure",
    image: "/gallery/frame-4.svg",
  },
  {
    id: "frame-5",
    title: "Embodied Intelligence",
    subtitle: "Multimodal Interfaces",
    image: "/gallery/frame-5.jpg",
  },
  {
    id: "frame-6",
    title: "Neural Diagnostics",
    subtitle: "Neural Networks / Deep Learning",
    image: "/gallery/frame-6.jpg",
  },
];

export const INFERENCE_LOGS = [
  { tag: "INFO", tone: "indigo", text: "initializing inference service" },
  { tag: "LOAD", tone: "slate", text: "tokenizer · Qwen2.5-0.5B-Instruct" },
  { tag: "LOAD", tone: "slate", text: "adapter · LoRA r=16 · alpha=32" },
  { tag: "INDEX", tone: "violet", text: "embedding 18,204 document chunks" },
  { tag: "RAG", tone: "purple", text: "retrieved 6 passages · cosine 0.91" },
  { tag: "AGENT", tone: "orange", text: "planner -> researcher -> writer" },
  { tag: "WARN", tone: "amber", text: "grounding check failed · retry 1" },
  { tag: "INFER", tone: "slate", text: "decoding 128 tokens · temp 0.2" },
  { tag: "EVAL", tone: "purple", text: "groundedness 0.94 · latency 412ms" },
  { tag: "DONE", tone: "orange", text: "response ready · shipping" },
] as const;

export const SUBJECT_OPTIONS = [
  "General discussion",
  "Suggestion",
  "AI/ML project",
  "Agentic AI / RAG",
  "Model fine-tuning",
  "Research collaboration",
  "Full-time role",
  "Something else",
] as const;
