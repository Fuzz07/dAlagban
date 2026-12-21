import type { Metadata, Viewport } from "next";
import { SITE_CONFIG } from "./data/portfolio";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#fafaf8",
};

export const metadata: Metadata = {
  title: `${SITE_CONFIG.fullName} | Laravel & PHP Full-Stack Developer`,
  description: `${SITE_CONFIG.fullName} | Full-stack developer focused on Laravel, PHP, and practical web applications. Explore Laravel and PHP projects, skills, and toolkit.`,
  openGraph: {
    title: `${SITE_CONFIG.fullName} | Laravel & PHP Developer`,
    description:
      "Full-stack developer building practical web applications with Laravel, PHP, and modern web technologies.",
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
