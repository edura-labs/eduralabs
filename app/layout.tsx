import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Instrument_Sans, Geist_Mono } from "next/font/google";
import site from "@/content/site";
import { themeScript } from "@/components/theme";
import "./globals.css";

const display = Familjen_Grotesk({ variable: "--font-familjen", subsets: ["latin"], weight: ["500", "600"] });
const body = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://eduralabs.com"),
  title: site.meta.title,
  description: site.meta.description,
  openGraph: { title: site.meta.title, description: site.meta.description, url: "/", siteName: "Eduralabs", type: "website" },
  twitter: { card: "summary_large_image", title: site.meta.title, description: site.meta.description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E8EBF1" },
    { media: "(prefers-color-scheme: dark)", color: "#1A1D28" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
