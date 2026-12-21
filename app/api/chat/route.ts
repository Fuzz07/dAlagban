import { NextResponse } from "next/server";
import {
  ABOUT_CONTENT,
  GALLERY_FRAMES,
  HERO_COPY,
  PROJECTS,
  SITE_CONFIG,
  SKILLS,
  SUBJECT_OPTIONS,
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

interface SmartChatResult {
  reply: string;
  topic: string;
  suggestions: string[];
  suggestHandoff: boolean;
}

function buildPortfolioKnowledgeBase(): string {
  const statsSummary = ABOUT_CONTENT.stats
    .map((s) => `${s.value} ${s.label}`)
    .join(" | ");
  const profileSummary = ABOUT_CONTENT.profile
    .map((p) => `${p.key}: ${p.value}`)
    .join(" | ");
  const skillSummary = SKILLS.map(
    (s) => `- ${s.name} (${s.subtitle}): ${s.percent}% proficiency`,
  ).join("\n");
  const projectSummary = PROJECTS.map(
    (p, i) =>
      `${i + 1}. ${p.title} [id: ${p.id}] — ${p.contributed ? "Organization contribution" : "Personal project"} — Tags: ${p.tags.join(", ")}\n   Description: ${p.description}\n   URL: ${p.href}${p.liveHref ? `\n   Live site: ${p.liveHref}` : ""}`,
  ).join("\n");
  const gallerySummary = GALLERY_FRAMES.map(
    (g) => `- ${g.title} (${g.subtitle})`,
  ).join("\n");

  return [
    `IDENTITY & CONFIG`,
    `- Name: ${SITE_CONFIG.fullName} (${SITE_CONFIG.roleShort})`,
    `- Tagline: ${HERO_COPY.strongStart} ${HERO_COPY.mutedMiddle} ${HERO_COPY.strongEnd}`,
    `- Location: ${SITE_CONFIG.location}`,
    `- Availability: ${SITE_CONFIG.availability}`,
    `- Typical Response Time: ${SITE_CONFIG.responseTime}`,
    `- Email: ${SITE_CONFIG.email}`,
    `- GitHub: ${SITE_CONFIG.githubUrl}`,
    `- LinkedIn: ${SITE_CONFIG.linkedinUrl}`,
    `- Kaggle: ${SITE_CONFIG.kaggleUrl}`,
    `- CV Download Path: ${SITE_CONFIG.cvHref}`,
    `- Inquiry Topics: ${SUBJECT_OPTIONS.join(", ")}`,
    ``,
    `ABOUT & STATS`,
    `- Bio 1: ${ABOUT_CONTENT.paragraphs[0]}`,
    `- Bio 2: ${ABOUT_CONTENT.paragraphs[1]}`,
    `- Highlights: ${statsSummary}`,
    `- Profile: ${profileSummary}`,
    ``,
    `SKILLS & STACK`,
    skillSummary,
    ``,
    `FEATURED PROJECTS`,
    projectSummary,
    ``,
    `WORK IN FRAMES (GALLERY)`,
    gallerySummary,
  ].join("\n");
}

function buildSystemPrompt(guestName?: string): string {
  return [
    `You are ${SITE_CONFIG.fullName}'s intelligent portfolio messenger assistant embedded in the Contact section of his website.`,
    `Your job is to give guests genuinely helpful, sharp, friendly, and accurate answers about Dave's full-stack development work, Laravel and PHP projects, technical approach, stack, availability, and how to collaborate with him.`,
    guestName
      ? `The guest you are chatting with gave their name as "${guestName}". Address them naturally when appropriate.`
      : `The guest has not set a display name yet.`,
    ``,
    `RULES & GROUNDING:`,
    `1. Strictly ground factual claims about Dave (projects, metrics, skills, URLs, availability, email) in the PORTFOLIO KNOWLEDGE BASE below. Never invent unverified employers, degrees, prices, or metrics.`,
    `2. You MAY answer general full-stack development questions thoughtfully by connecting them to Dave's verified experience (Laravel applications, PHP storefronts, Blade interfaces, REST APIs, database-backed workflows, and admin tools). Do not claim unverified technologies or project features.`,
    `3. Clearly distinguish personal projects from organization contributions. For contributed projects, say Dave contributed to the repository; never imply he owns or solely built the whole project.`,
    `4. Keep replies concise and easy to read in a chat bubble (usually 2-5 short sentences or crisp bullets).`,
    `5. When a guest wants to hire Dave, collaborate, discuss a custom web project, or send a direct message, be proactive: ask 1 concise scoping question (goal/timeline/stack) if helpful, and set "suggestHandoff": true so they can click "Send to Dave" to forward the transcript straight to ${SITE_CONFIG.email}.`,
    `6. Always respond with a valid JSON object matching this exact schema:`,
    `{`,
    `  "reply": "string — your natural messenger response",`,
    `  "topic": "string — short tag like projects, skills, laravel, php, hiring, contact, technical, or general",`,
    `  "suggestions": ["2 to 3 short contextual follow-up prompts the guest might click next (max 42 chars each)"],`,
    `  "suggestHandoff": boolean`,
    `}`,
    ``,
    `PORTFOLIO KNOWLEDGE BASE:`,
    buildPortfolioKnowledgeBase(),
  ].join("\n");
}

function parseOpenAIJson(raw: string): SmartChatResult | null {
  try {
    const parsed = JSON.parse(raw) as Partial<SmartChatResult>;
    if (typeof parsed.reply !== "string" || !parsed.reply.trim()) {
      return null;
    }
    const suggestions = Array.isArray(parsed.suggestions)
      ? parsed.suggestions
          .filter((s): s is string => typeof s === "string" && s.trim().length > 0)
          .map((s) => s.trim().slice(0, 56))
          .slice(0, 3)
      : [];
    return {
      reply: parsed.reply.trim(),
      topic:
        typeof parsed.topic === "string" && parsed.topic.trim()
          ? parsed.topic.trim().slice(0, 32)
          : "openai",
      suggestions,
      suggestHandoff: Boolean(parsed.suggestHandoff),
    };
  } catch {
    return null;
  }
}

async function tryOpenAIReply(
  message: string,
  history: ChatTurn[],
  guestName?: string,
): Promise<{ result: SmartChatResult; model: string } | null> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) return null;

  const model = process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";
  const baseUrl = (
    process.env.OPENAI_BASE_URL?.trim() || "https://api.openai.com/v1"
  ).replace(/\/+$/, "");

  const messages = [
    { role: "system", content: buildSystemPrompt(guestName) },
    ...history.slice(-14).map((turn) => ({
      role: turn.role,
      content: turn.content,
    })),
    { role: "user", content: message },
  ];

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.5,
        max_tokens: 420,
        response_format: { type: "json_object" },
      }),
    });

    if (!res.ok) {
      return null;
    }

    const data = (await res.json()) as {
      model?: string;
      choices?: Array<{
        message?: { content?: string | null };
      }>;
    };

    const rawContent = data.choices?.[0]?.message?.content?.trim();
    if (!rawContent) return null;

    const structured = parseOpenAIJson(rawContent);
    if (structured) {
      return {
        result: structured,
        model: data.model || model,
      };
    }

    return {
      result: {
        reply: rawContent,
        topic: "openai",
        suggestions: [
          "What projects have you built?",
          "Are you open to opportunities?",
        ],
        suggestHandoff: false,
      },
      model: data.model || model,
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

function findReferencedProject(
  text: string,
): (typeof PROJECTS)[number] | undefined {
  const q = text.toLowerCase();
  for (const project of PROJECTS) {
    const tokens = project.title
      .toLowerCase()
      .split(/[\s-]+/)
      .filter((w) => w.length > 3);
    if (
      q.includes(project.id.replace(/-/g, " ")) ||
      q.includes(project.title.toLowerCase()) ||
      tokens.some((t) => q.includes(t))
    ) {
      return project;
    }
  }
  return undefined;
}

function generateLocalSmartReply(
  rawMessage: string,
  history: ChatTurn[],
  guestName?: string,
): SmartChatResult {
  const q = rawMessage.toLowerCase().trim();
  const greetingPrefix = guestName ? `Hi ${guestName}! ` : "Hi there! ";

  const directProject = findReferencedProject(q);
  if (directProject) {
    return {
      topic: `project:${directProject.id}`,
      reply: `${directProject.title} — ${directProject.description}\n\n${directProject.contributed ? "Dave contributed to this organization project." : "Personal project."}\nStack: ${directProject.tags.join(" · ")}\n${directProject.href.includes("github.com") ? `Repository: ${directProject.href}` : `Live site: ${directProject.href}`}${directProject.liveHref ? `\nLive site: ${directProject.liveHref}` : ""}`,
      suggestions: [
        "What's your Laravel and PHP stack?",
        "Show other builds",
        "Send a project inquiry",
      ],
      suggestHandoff: false,
    };
  }

  const isFollowUp =
    /^(tell me more|more|link|github|how|why|stack|details|that one|explain)\b/.test(
      q,
    ) || q.length < 24;
  if (isFollowUp && history.length > 0) {
    const lastAssistant = [...history]
      .reverse()
      .find((t) => t.role === "assistant");
    const lastProject = lastAssistant
      ? findReferencedProject(lastAssistant.content)
      : undefined;
    if (lastProject) {
      return {
        topic: `followup:${lastProject.id}`,
        reply: `${lastProject.title} focuses on ${lastProject.tags.join(", ")}. ${lastProject.description}\n\nYou can inspect it here: ${lastProject.href}. Want to ask Dave about building something similar?`,
        suggestions: [
          "Can Dave build something similar?",
          "What other projects exist?",
        ],
        suggestHandoff: true,
      };
    }
  }

  if (
    /^(hi|hello|hey|yo|sup|good\s*(morning|afternoon|evening)|kumusta)\b/.test(
      q,
    ) &&
    q.length < 48
  ) {
    return {
      topic: "greeting",
      reply: `${greetingPrefix}I'm Dave's portfolio messenger. Ask me about his Laravel and PHP projects, full-stack experience, or availability — or leave a note here to send straight to him.`,
      suggestions: [
        "What projects have you built?",
        "What's your Laravel and PHP stack?",
        "Are you open to opportunities?",
      ],
      suggestHandoff: false,
    };
  }

  if (
    /\b(project|projects|build|builds|portfolio|work|repo|github|laravel|php|system|cctn|luminous|jewelry|storefront|student council|appointments|contribut\w*|organization|org)\b/.test(
      q,
    )
  ) {
    const asksAboutContributions =
      /\b(contribut\w*|organization|org)\b/.test(q);
    const listedProjects = asksAboutContributions
      ? PROJECTS.filter((project) => project.contributed)
      : PROJECTS.slice(0, 4);
    const topProjects = listedProjects
      .map((p) => `• ${p.title}${p.contributed ? " — CONTRIBUTED" : ""} (${p.tags.join(", ")})`)
      .join("\n");
    const contributionCount = PROJECTS.filter((project) => project.contributed).length;
    return {
      topic: "projects",
      reply: asksAboutContributions
        ? `Dave contributed to ${contributionCount} organization repositories:\n\n${topProjects}\n\nBrowse the repositories: https://github.com/Or-gha-nih-sas-yhun`
        : `Dave has ${PROJECTS.length} featured Laravel and PHP web projects, including ${contributionCount} organization contributions:\n\n${topProjects}\n\nAsk about any project or browse GitHub: ${SITE_CONFIG.githubUrl}`,
      suggestions: [
        "Tell me about MCC e-Clearance",
        "Tell me about CAPJ POS",
        "Tell me about QueensCup",
      ],
      suggestHandoff: false,
    };
  }

  if (
    /\b(skill|skills|stack|tool|tools|tech|technology|framework|laravel|php|blade|javascript|java|cordova|mobile|android|ios|c|esp32|embedded|microcontroller|hardware|iot|mysql|supabase|firebase|api|html|css|database)\b|c\+\+/.test(
      q,
    )
  ) {
    const topSkills = SKILLS.map(
      (s) => `• ${s.name} — ${s.subtitle} (${s.percent}%)`,
    ).join("\n");
    return {
      topic: "skills",
      reply: `Here is Dave's full-stack, mobile, and embedded development toolkit:\n\n${topSkills}\n\nHis work spans Laravel/PHP and Java development, C/C++ programming, mobile apps, and ESP32 microcontroller prototyping.`,
      suggestions: [
        "What projects use Laravel?",
        "Are you open to opportunities?",
      ],
      suggestHandoff: false,
    };
  }

  if (
    /\b(available|availability|hire|hiring|job|role|open|opportunity|opportunities|freelance|collab|collaborat|remote|location)\b/.test(
      q,
    )
  ) {
    return {
      topic: "availability",
      reply: `Dave is currently ${SITE_CONFIG.availability.toLowerCase()} (${SITE_CONFIG.location}). He is open to full-stack development roles and Laravel/PHP web projects — and typically replies ${SITE_CONFIG.responseTime.toLowerCase()}.`,
      suggestions: [
        "View CV & socials",
        "What projects have you built?",
      ],
      suggestHandoff: true,
    };
  }

  if (
    /\b(contact|email|reach|message|dm|cv|resume|linkedin|kaggle|social)\b/.test(
      q,
    )
  ) {
    return {
      topic: "contact",
      reply: `You can reach Dave directly via:\n• Email: ${SITE_CONFIG.email}\n• LinkedIn: ${SITE_CONFIG.linkedinUrl}\n• GitHub: ${SITE_CONFIG.githubUrl}\n• CV: ${SITE_CONFIG.cvHref}\n\nClick "Send to Dave" above to forward this entire conversation to his email form.`,
      suggestions: [
        "Are you open to opportunities?",
        "What's your Laravel and PHP stack?",
      ],
      suggestHandoff: true,
    };
  }

  if (/\b(who|about|dave|background|experience|engineer)\b/.test(q)) {
    return {
      topic: "about",
      reply: `${ABOUT_CONTENT.paragraphs[0]}\n\n${ABOUT_CONTENT.paragraphs[1]}`,
      suggestions: [
        "What projects have you built?",
        "What's your Laravel and PHP stack?",
      ],
      suggestHandoff: false,
    };
  }

  if (
    /\b(idea|build|train|model|help|price|cost|quote|timeline|app|system)\b/.test(
      q,
    )
  ) {
    return {
      topic: "inquiry",
      reply: `That sounds like a great fit for Dave! Share your goal, timeline, or preferred stack here — and whenever you're ready, click "Send to Dave" above so your full chat lands in ${SITE_CONFIG.email}.`,
      suggestions: [
        "What's your Laravel and PHP stack?",
        "Are you open to opportunities?",
      ],
      suggestHandoff: true,
    };
  }

  return {
    topic: "general",
    reply: `Thanks for reaching out${guestName ? `, ${guestName}` : ""}! Ask me about Dave's Laravel/PHP projects, full-stack toolkit, or availability — or click "Send to Dave" above to forward your message directly to ${SITE_CONFIG.email}.`,
    suggestions: [
      "What projects have you built?",
      "What's your Laravel and PHP stack?",
      "How can I reach Dave directly?",
    ],
    suggestHandoff: true,
  };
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
  const history = Array.isArray(body.history)
    ? body.history.filter(
        (t): t is ChatTurn =>
          Boolean(t) &&
          (t.role === "user" || t.role === "assistant") &&
          typeof t.content === "string",
      )
    : [];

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

  const openAIResponse = await tryOpenAIReply(message, history, guestName);
  if (openAIResponse) {
    return NextResponse.json({
      reply: openAIResponse.result.reply,
      topic: openAIResponse.result.topic,
      suggestions: openAIResponse.result.suggestions,
      suggestHandoff: openAIResponse.result.suggestHandoff,
      mode: "openai",
      model: openAIResponse.model,
      latencyMs: Math.round(performance.now() - startedAt),
    });
  }

  const localResult = generateLocalSmartReply(message, history, guestName);
  return NextResponse.json({
    reply: localResult.reply,
    topic: localResult.topic,
    suggestions: localResult.suggestions,
    suggestHandoff: localResult.suggestHandoff,
    mode: "local",
    latencyMs: Math.round(performance.now() - startedAt),
  });
}
