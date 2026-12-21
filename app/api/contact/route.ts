import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { SITE_CONFIG } from "../../data/portfolio";

export const runtime = "nodejs";

interface ContactRequestBody {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildEmailHtml(params: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): string {
  const safeName = escapeHtml(params.name);
  const safeEmail = escapeHtml(params.email);
  const safeSubject = escapeHtml(params.subject);
  const safeMessage = escapeHtml(params.message).replaceAll("\n", "<br />");

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #0b0b10; color: #f4f4f5; border: 1px solid #27272a; border-radius: 16px; overflow: hidden;">
      <div style="padding: 20px 24px; background: linear-gradient(135deg, #c75c10, #7041b5); color: #ffffff;">
        <p style="margin: 0; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.85;">Portfolio Direct Contact</p>
        <h2 style="margin: 6px 0 0; font-size: 20px;">${safeSubject}</h2>
      </div>
      <div style="padding: 24px;">
        <p style="margin: 0 0 8px; font-size: 14px; color: #a1a1aa;"><strong style="color: #ffffff;">From:</strong> ${safeName} (${safeEmail})</p>
        <hr style="border: 0; border-top: 1px solid #27272a; margin: 16px 0;" />
        <div style="font-size: 15px; line-height: 1.65; color: #e4e4e7;">${safeMessage}</div>
      </div>
    </div>
  `.trim();
}

async function sendViaSmtp(params: {
  to: string;
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ ok: true; messageId?: string } | { ok: false; error: string }> {
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  const smtpUser =
    process.env.SMTP_USER?.trim() ||
    process.env.GMAIL_USER?.trim() ||
    (gmailPass ? params.to : "");
  const smtpPass = process.env.SMTP_PASS?.trim() || gmailPass || "";
  const smtpHost =
    process.env.SMTP_HOST?.trim() || (smtpUser ? "smtp.gmail.com" : "");
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : smtpPort === 465;

  if (!smtpHost || !smtpUser || !smtpPass) {
    return { ok: false, error: "SMTP not configured" };
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const info = await transporter.sendMail({
    from: `"${params.name} (Portfolio)" <${smtpUser}>`,
    to: params.to,
    replyTo: `"${params.name}" <${params.email}>`,
    subject: `[Portfolio] ${params.subject} — ${params.name}`,
    text: `From: ${params.name} <${params.email}>\nSubject: ${params.subject}\n\n${params.message}`,
    html: buildEmailHtml(params),
  });

  return { ok: true, messageId: info.messageId };
}

async function sendViaResend(params: {
  to: string;
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ ok: true; messageId?: string } | { ok: false; error: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { ok: false, error: "Resend not configured" };
  }

  const fromAddress =
    process.env.RESEND_FROM?.trim() || "Portfolio Contact <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [params.to],
      reply_to: params.email,
      subject: `[Portfolio] ${params.subject} — ${params.name}`,
      text: `From: ${params.name} <${params.email}>\nSubject: ${params.subject}\n\n${params.message}`,
      html: buildEmailHtml(params),
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    return { ok: false, error: `Resend failed (${res.status}): ${errText}` };
  }

  const data = (await res.json()) as { id?: string };
  return { ok: true, messageId: data.id };
}

export async function POST(request: Request) {
  let body: ContactRequestBody;
  try {
    body = (await request.json()) as ContactRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  const name = String(body.name || "").trim().slice(0, 120);
  const email = String(body.email || "").trim().slice(0, 180);
  const subject = String(body.subject || "Portfolio Inquiry")
    .trim()
    .slice(0, 160);
  const message = String(body.message || "").trim().slice(0, 5000);

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Please fill in your name, email address, and message." },
      { status: 400 },
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const recipient = process.env.CONTACT_TO_EMAIL?.trim() || SITE_CONFIG.email;
  const payload = { to: recipient, name, email, subject, message };

  const hasSmtp = Boolean(
    process.env.GMAIL_APP_PASSWORD?.trim() ||
      (process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim()),
  );
  const hasResend = Boolean(process.env.RESEND_API_KEY?.trim());

  if (!hasSmtp && !hasResend) {
    return NextResponse.json(
      {
        configured: false,
        error:
          "Direct email delivery requires GMAIL_APP_PASSWORD (or SMTP_USER + SMTP_PASS / RESEND_API_KEY) in .env.local.",
      },
      { status: 503 },
    );
  }

  try {
    if (hasSmtp) {
      const smtpRes = await sendViaSmtp(payload);
      if (smtpRes.ok) {
        return NextResponse.json({
          ok: true,
          provider: "smtp",
          recipient,
          messageId: smtpRes.messageId,
        });
      }
      if (!hasResend) {
        return NextResponse.json(
          { error: "Failed to deliver email via SMTP." },
          { status: 502 },
        );
      }
    }

    if (hasResend) {
      const resendRes = await sendViaResend(payload);
      if (resendRes.ok) {
        return NextResponse.json({
          ok: true,
          provider: "resend",
          recipient,
          messageId: resendRes.messageId,
        });
      }
      return NextResponse.json(
        { error: "Failed to deliver email via Resend." },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { error: "No email provider succeeded." },
      { status: 502 },
    );
  } catch (err: unknown) {
    const detail = err instanceof Error ? err.message : "Unknown mail error";
    console.error("Direct email delivery failed:", detail);
    return NextResponse.json(
      { error: "Unable to send email right now. Please try again or use Mail app." },
      { status: 502 },
    );
  }
}
