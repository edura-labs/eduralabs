import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Familjen_Grotesk, Instrument_Sans, Geist_Mono } from "next/font/google";
import site from "@/content/site";
import { themeScript } from "@/components/theme";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import Motion from "@/components/motion";
import ScrollLine from "@/components/scroll-line";
import ScrollTop from "@/components/scroll-top";
import Cursor from "@/components/cursor";
import "./globals.css";

const display = Familjen_Grotesk({ variable: "--font-familjen", subsets: ["latin"], weight: ["500", "600"] });
const body = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://eduralabs.com"),
  title: { default: site.meta.title, template: "%s · Eduralabs" },
  description: site.meta.description,
  openGraph: { title: site.meta.title, description: site.meta.description, url: "/", siteName: "Eduralabs", type: "website" },
  twitter: { card: "summary_large_image", title: site.meta.title, description: site.meta.description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBFBFD" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0C10" },
  ],
};

// Shared chrome for every page. Nav, Motion and ScrollLine read the path, so each sits in Suspense
// (Next 16 with cacheComponents needs that for routes whose params are not known at build time).
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Suspense><Motion /></Suspense>
        <Suspense><Nav /></Suspense>
        <main id="main" className="relative isolate">
          <Suspense><ScrollLine /></Suspense>
          {children}
        </main>
        <Footer />
        <ScrollTop />
        <Cursor />
      </body>
    </html>
  );
}
