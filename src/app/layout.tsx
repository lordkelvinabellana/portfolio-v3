import type { Metadata } from "next";
import { Barlow_Condensed, Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ChatBot } from "@/components/chat/ChatBot";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  // Only the 600 headings use it.
  weight: ["600"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  // Rarely on screen: load it when used instead of on every first paint.
  preload: false,
});

const SITE_URL = "https://kelvinabellana.vercel.app";
const SITE_DESCRIPTION =
  "Operations systems, automation and AI video editing for agencies and growing brands: client portals, scorecards, onboarding automation and animated YouTube Shorts.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Lord Kelvin Abellana",
    title: "Portfolio: operations systems, automation and AI video editing",
    description:
      "Case studies with real numbers, live n8n workflows, and animated shorts from my own YouTube channel.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Lord Kelvin Abellana: systems that run your business, videos that sell it" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.jpg"],
  },
  title: {
    default: "Lord Kelvin Abellana - Portfolio",
    template: "%s - Lord Kelvin Abellana",
  },
  description: SITE_DESCRIPTION,
};

const CHAT_ENABLED = Boolean(process.env.N8N_CHAT_URL);

/* Runs before first paint: theme, motion, and whether the chat bot opens the
   show (first page view of the session, motion allowed). */
const HEAD_SCRIPT = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('theme')||'time';var r;if(t==='light')r='light';else if(t==='dark')r='dark';else if(t==='time'){var h=new Date().getHours();r=(h>=6&&h<18)?'light':'dark';}else r=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';d.classList.add(r);d.style.colorScheme=r;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion');${
  CHAT_ENABLED ? "if(!sessionStorage.getItem('kelvin-bot-flown'))d.classList.add('bot-intro');" : ""
}}}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${barlowCondensed.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
      </head>
      <body className="bg-background text-foreground antialiased">
        <ThemeProvider>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          {/* The bot only appears once the n8n backend is configured. */}
          {CHAT_ENABLED ? <ChatBot /> : null}
        </ThemeProvider>
      </body>
    </html>
  );
}
