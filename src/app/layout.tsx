import type { Metadata, Viewport } from "next";
import { EMAIL, LINKEDIN_URL } from './lib/contact';
import "./globals.css";
import "./styles/music-player.css";
import "./styles/case-study.css";
import "./styles/case-study-v4.css";
import "./styles/home-v4.css";
import "./styles/more-v4.css";
import "./styles/about-v4.css";
import "./styles/password-gate.css";
import "./styles/hover-buddy.css";
import { CustomCursor } from "./components/CustomCursor";
import { HoverBuddy } from "./components/HoverBuddy";
import { SITE_LINES } from "./lib/buddyLines";
import { PageTransition } from "./components/PageTransition";
import { Header } from "./components/Header";
import { SmoothScroll } from "./components/SmoothScroll";
import { CaseStudyMotion } from "./components/CaseStudyMotion";
import { ScrollEnhancements } from "./components/ScrollEnhancements";
import { GoogleAnalytics } from "./components/GoogleAnalytics";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export const metadata: Metadata = {
  title: "Arpit Ahluwalia | Product Designer",
  description: "Product designer in New York City. 5 years designing and shipping products, now turning complex enterprise workflows into AI products people can trust.",
  keywords: ["Product Designer", "Product Design", "Product Management", "AI Products", "UX Design", "New York City", "Portfolio", "Arpit Ahluwalia"],
  authors: [{ name: "Arpit Ahluwalia" }],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/images/profilepic.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.svg",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Arpit Ahluwalia",
  },
  openGraph: {
    type: "website",
    title: "Arpit Ahluwalia | Product Designer",
    description: "Product designer in New York City. 5 years designing and shipping products, now turning complex enterprise workflows into AI products people can trust.",
    url: "https://www.arpitahluwalia.com/",
    siteName: "Arpit Ahluwalia",
    images: [
      {
        url: "https://www.arpitahluwalia.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Arpit Ahluwalia, product designer in New York City",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arpit Ahluwalia | Product Designer",
    description: "Product designer in New York City. 5 years designing and shipping products, now turning complex enterprise workflows into AI products people can trust.",
    images: ["https://www.arpitahluwalia.com/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SmoothScroll>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <GoogleAnalytics />
        <Analytics />
        <SpeedInsights />
        <CustomCursor />
        <HoverBuddy />
        <Header />
        <PageTransition>
          {children}
        </PageTransition>
        <CaseStudyMotion />
        <ScrollEnhancements />
        <footer className="site-footer">
          <div className="site-footer__mono site-footer__credit" data-buddy={SITE_LINES.footer}>
            Thanks for stopping by!
          </div>
          <div className="site-footer__mono site-footer__links">
            <a className="site-footer__link" href={`mailto:${EMAIL}`} aria-label="Email Arpit Ahluwalia">Email</a>
            <a className="site-footer__link" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">LinkedIn</a>
            <a className="site-footer__link" href="https://github.com/Spartacau5" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">GitHub</a>
          </div>
        </footer>
        </SmoothScroll>
      </body>
    </html>
  );
}

