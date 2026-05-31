import type { Metadata, Viewport } from "next";
import "./globals.css";

const APP_NAME = "My Story Teller Toon";
const ONE_LINER =
  "Turn an idea, a deck, or a script into a cinematic narrated story — for pitches, demos, and explainers.";

export const metadata: Metadata = {
  title: {
    default: `${APP_NAME} — The Storytelling Studio for Presenters`,
    template: `%s · ${APP_NAME}`,
  },
  description: ONE_LINER,
  applicationName: APP_NAME,
  keywords: [
    "AI pitch video",
    "deck to video",
    "solution explainer",
    "narrated story video",
    "presenter avatar",
    "storyboard generator",
  ],
  openGraph: {
    title: APP_NAME,
    description: ONE_LINER,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: APP_NAME, description: ONE_LINER },
  metadataBase: new URL("https://my-story-teller-toon.netlify.app"),
};

export const viewport: Viewport = {
  themeColor: "#0B0B0F",
  width: "device-width",
  initialScale: 1,
};

// Set theme before paint to avoid a flash of the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem('mst-theme');var d=t?t==='light':false;document.documentElement.classList.toggle('light',d);}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=Hanken+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="grain antialiased">{children}</body>
    </html>
  );
}
