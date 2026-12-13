import { NextResponse } from "next/server";
import {
  ABOUT_CONTENT,
  PROJECTS,
  SITE_CONFIG,
  SKILLS,
} from "../../data/portfolio";

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

interface ChatRequestBody {
  message?: string;
  guestName?: string;
  history?: ChatTurn[];
}

function buildPortfolioContext(): string {
  const skillSummary = SKILLS.map(
    (s) => `${s.name} (${s.subtitle}, ${s.percent}%)`,
  ).join("; ");
  const projectSummary = PROJECTS.map(
    (p) => `${p.title} [${p.tags.join(", ")}]: ${p.description} (${p.href})`,
  ).join("\n");

  return [
    `Name: ${SITE_CONFIG.fullName} (${SITE_CONFIG.roleShort})`,
    `Location: ${SITE_CONFIG.location}`,
    `Availability: ${SITE_CONFIG.availability}`,
    `Response time: ${SITE_CONFIG.responseTime}`,
    `Email: ${SITE_CONFIG.email}`,
    `GitHub: ${SITE_CONFIG.githubUrl}`,
    `LinkedIn: ${SITE_CONFIG.linkedinUrl}`,
    `Kaggle: ${SITE_CONFIG.kaggleUrl}`,
    `CV: ${SITE_CONFIG.cvHref}`,
    `Bio: ${ABOUT_CONTENT.paragraphs.join(" ")}`,
    `Skills: ${skillSummary}`,
    `Projects:\n${projectSummary}`,
  ].join("\n\n");
}

function generateGroundedReply(
  rawMessage: string,
  guestName?: string,
): { reply: string; topic: string } {
  const q = rawMessage.toLowerCase().trim();
  const greetingPrefix = guestName ? `Hi ${guestName}! ` : "Hi there! ";

  // Specific project lookups first
  for (const project of PROJECTS) {
    const titleWords = project.title
      .toLowerCase()
      .split(/[\s-]+/)
      .filter((w) => w.length > 3);
    if (
      q.includes(project.id.replace(/-/g, " ")) ||
      q.includes(project.title.toLowerCase()) ||
      titleWords.some((word) => q.includes(word))
    ) {
      return {
        topic: `project:${project.id}`,
        reply: `${project.title} — ${project.description}\n\nStack: ${project.tags.join(" · ")}\nLink: ${project.href}`,
      };
    }
  }

  // Greeting
  if (
    /^(hi|hello|hey|yo|sup|good\s*(morning|afternoon|evening)|kumusta)\b/.test(
      q,
    ) &&
    q.length < 48
  ) {
    return {
      topic: "greeting",
      reply: `${greetingPrefix}I'm Dave's portfolio messenger. You can ask me about his AI/ML projects, core stack, availability, or leave a note here to send straight to his inbox.`,
    };
  }

  // Projects overview
  if (
    /\b(project|projects|build|builds|portfolio|work|repo|github|rag|agent|llm|fine[- ]?tun)\b/.test(
      q,
    )
  ) {
    const topProjects = PROJECTS.slice(0, 4)
      .map((p) => `• ${p.title} (${p.tags.join(", ")})`)
      .join("\n");
    return {
      topic: "projects",
      reply: `Dave has ${PROJECTS.length} featured builds spanning RAG engines, multi-agent systems, and fine-tuned models:\n\n${topProjects}\n\nAsk about any specific build (like Research Mind, Nexus AI, DocuChat, or LLM Fine-Tuning) or explore them on GitHub: ${SITE_CONFIG.githubUrl}`,
    };
  }

  // Skills & Tech Stack
  if (
    /\b(skill|skills|stack|tool|tools|tech|technology|framework|python|langchain|langgraph|pytorch|huggingface|fastapi|docker)\b/.test(
      q,
    )
  ) {
    const topSkills = SKILLS.map(
      (s) => `• ${s.name} — ${s.subtitle} (${s.percent}%)`,
    ).join("\n");
    return {
      topic: "skills",
      reply: `Here is Dave's core AI/ML engineering stack:\n\n${topSkills}\n\nHe focuses on taking Generative AI and agentic workflows from notebook to containerised production services.`,
    };
  }

  // Availability / Hiring / Collaboration
  if (
    /\b(available|availability|hire|hiring|job|role|open|opportunity|opportunities|freelance|collab|collaborat|remote|location)\b/.test(
      q,
    )
  ) {
    return {
      topic: "availability",
      reply: `Dave is currently ${SITE_CONFIG.availability.toLowerCase()} (${SITE_CONFIG.location}). He is open to AI/ML engineering roles, research collaborations, and production LLM/RAG builds — and typically responds ${SITE_CONFIG.responseTime.toLowerCase()}.`,
    };
  }

  // Contact / CV / Socials
  if (
    /\b(contact|email|reach|message|dm|cv|resume|linkedin|kaggle|social)\b/.test(
      q,
    )
  ) {
    return {
      topic: "contact",
      reply: `You can reach Dave directly via:\n• Email: ${SITE_CONFIG.email}\n• LinkedIn: ${SITE_CONFIG.linkedinUrl}\n• GitHub: ${SITE_CONFIG.githubUrl}\n• CV: ${SITE_CONFIG.cvHref}\n\nYou can also click "Send chat to Dave" above or switch to the Email Form tab to send your full note directly.`,
    };
  }

  // About / Bio
  if (/\b(who|about|dave|background|experience|engineer)\b/.test(q)) {
    return {
      topic: "about",
      reply: `${ABOUT_CONTENT.paragraphs[0]}\n\n${ABOUT_CONTENT.paragraphs[1]}`,
    };
  }

  // Project inquiry / custom build
  if (
    /\b(idea|build|train|model|help|price|cost|quote|timeline|app|system)\b/.test(
      q,
    )
  ) {
    return {
      topic: "inquiry",
      reply: `That sounds like something Dave would love to look into! Share a bit more context here (goal, timeline, or stack), and when you're ready click "Send chat to Dave" or switch to the Email Form tab so your message goes straight to ${SITE_CONFIG.email}.`,
    };
  }

  return {
    topic: "general",
    reply: `Thanks for reaching out${guestName ? `, ${guestName}` : ""}! I've noted your message. You can ask me about Dave's RAG/agentic projects, core stack, or availability — or click "Send chat to Dave" to forward this conversation directly to ${SITE_CONFIG.email} (typical reply: ${SITE_CONFIG.responseTime.toLowerCase()}).`,
  };
}

async function tryGeminiReply(
  message: string,
  history: ChatTurn[],
  guestName?: string,
): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const systemPrompt = [
    `You are the portfolio direct messenger assistant for ${SITE_CONFIG.fullName} (${SITE_CONFIG.roleShort}).`,
    `Answer concisely, warmly, and accurately using ONLY the portfolio facts below. Do not invent projects, metrics, or credentials.`,
    guestName ? `The guest's name is ${guestName}.` : "",
    `If the guest wants to send a direct inquiry to Dave, remind them they can click "Send chat to Dave" or use the Email Form tab (${SITE_CONFIG.email}).`,
    `\nPORTFOLIO FACTS:\n${buildPortfolioContext()}`,
  ]
    .filter(Boolean)
    .join("\n");

  const contents = [
    ...history.slice(-8).map((turn) => ({
      role: turn.role === "assistant" ? "model" : "user",
      parts: [{ text: turn.content }],
    })),
    { role: "user", parts: [{ text: message }] },
  ];

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 320,
          },
        }),
      },
    );

    if (!res.ok) return null;
    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    return text || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function POST(request: Request) {
  const startedAt = performance.now();

  let body: ChatRequestBody;
  try {
    body = (await request.json()) as ChatRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  const message = String(body.message || "").trim();
  const guestName = String(body.guestName || "").trim().slice(0, 60);
  const history = Array.isArray(body.history) ? body.history : [];

  if (!message) {
    return NextResponse.json(
      { error: "Message cannot be empty." },
      { status: 400 },
    );
  }

  if (message.length > 1500) {
    return NextResponse.json(
      { error: "Message is too long (max 1500 characters)." },
      { status: 400 },
    );
  }

  const llmReply = await tryGeminiReply(message, history, guestName);
  if (llmReply) {
    return NextResponse.json({
      reply: llmReply,
      topic: "llm",
      mode: "gemini",
      latencyMs: Math.round(performance.now() - startedAt),
    });
  }

  const { reply, topic } = generateGroundedReply(message, guestName);
  return NextResponse.json({
    reply,
    topic,
    mode: "grounded",
    latencyMs: Math.round(performance.now() - startedAt),
  });
}
