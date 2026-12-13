import type { Metadata, Viewport } from "next";
import { SITE_CONFIG } from "./data/portfolio";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#fafaf8",
};

export const metadata: Metadata = {
  title: `${SITE_CONFIG.fullName} — AI/ML Engineer`,
  description: `${SITE_CONFIG.fullName} — AI/ML Engineer building generative AI, agentic systems, RAG pipelines, and fine-tuned language models. Explore projects, stack, and toolkit.`,
  openGraph: {
    title: `${SITE_CONFIG.fullName} | AI/ML Engineer`,
    description:
      "AI/ML Engineer building generative AI, agentic systems, RAG pipelines, and fine-tuned language models.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html data-theme="system" lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try {
  var theme = localStorage.getItem("portfolio-theme");
  if (theme === "light" || theme === "dark" || theme === "system") {
    document.documentElement.dataset.theme = theme;
  }
} catch {
  document.documentElement.dataset.theme = "system";
}`,
          }}
        />
        <link href="https://fonts.googleapis.com" rel="preconnect" />
        <link crossOrigin="anonymous" href="https://fonts.gstatic.com" rel="preconnect" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Manrope:wght@600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
