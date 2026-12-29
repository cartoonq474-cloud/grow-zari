import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { buildGlobalGraph } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const bricolageGrotesque = localFont({
  src: "./fonts/bricolage-grotesque-latin.woff2",
  variable: "--font-bricolage",
  weight: "400 800",
  style: "normal",
  display: "swap",
});

const inter = localFont({
  src: [
    {
      path: "./fonts/inter-latin.woff2",
      weight: "400 800",
      style: "normal",
    },
    {
      path: "./fonts/inter-latin-italic.woff2",
      weight: "400 800",
      style: "italic",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#021639",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Grow Zari — IT Engineering & Search-Led Growth Stack",
    template: "%s",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.founder.name, url: siteConfig.founder.consultancyUrl }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: {
    telephone: true,
    email: true,
    address: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#475569]">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <JsonLd data={buildGlobalGraph()} />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
