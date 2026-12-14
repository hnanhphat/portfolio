import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import Header from "@/components/Header";
import CursorGlow from "@/components/CursorGlow";
import Preloader from "@/components/Preloader";
import { LangProvider } from "@/components/LangProvider";
import SkipLink from "@/components/SkipLink";

// Site address used to build absolute links for the share image. Set NEXT_PUBLIC_SITE_URL to your real domain
// (for example https://phathoang.dev); on Vercel the production URL is picked up automatically.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Phat Hoang | Frontend Developer",
  description:
    "Frontend Developer in Ho Chi Minh City. React, Next.js and TypeScript for permission systems, data-heavy dashboards and approval workflows.",
  openGraph: {
    title: "Phat Hoang | Frontend Developer",
    description:
      "React, Next.js and TypeScript for permission systems, data-heavy dashboards and approval workflows.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Phat Hoang | Frontend Developer",
    description:
      "React, Next.js and TypeScript for permission systems, data-heavy dashboards and approval workflows.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f7f4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marks the first visit of a session so the opening curtain can run; skipped with reduced motion. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('pre'))document.documentElement.dataset.preload='1'}catch(e){}",
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <LangProvider>
          <SkipLink />
          <Preloader />
          <CursorGlow />
          <Header />
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
