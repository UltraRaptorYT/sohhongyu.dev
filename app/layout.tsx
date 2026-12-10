import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import "./site.css";
import "./paper-workshop.css";
import { siteContent } from "./lib/site-content";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const brush = localFont({ src: "./fonts/caveat-brush.woff2", variable: "--font-brush", display: "swap" });
const handwriting = localFont({ src: "./fonts/caveat-handwriting.woff2", variable: "--font-chat-handwriting", weight: "400 700", display: "swap" });
const mono = localFont({ src: "./fonts/ibm-plex-mono.woff2", variable: "--font-workshop-mono", display: "swap", preload: false });

export const viewport: Viewport = { themeColor: "#f8eedc" };

export const metadata: Metadata = {
  metadataBase: new URL("https://sohhongyu.dev"),
  title: siteContent.seo.title,
  description: siteContent.seo.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Soh Hong Yu | Software, AI & Play",
    description: "Useful software, playful experiments, and the stories behind them. Come explore the scrapbook.",
    url: "https://sohhongyu.dev",
    siteName: "Soh Hong Yu",
    locale: "en_SG",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Soh Hong Yu | Software, AI & Play", description: "Useful software, playful experiments, and the stories behind them. Come explore the scrapbook." },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      {
        url: "/favicon-32x32.png?v=transparent",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon-16x16.png?v=transparent",
        sizes: "16x16",
        type: "image/png",
      },
    ],
    shortcut: "/favicon.ico?v=transparent",
    apple: {
      url: "/apple-touch-icon.png?v=transparent",
      sizes: "180x180",
      type: "image/png",
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full antialiased", "font-sans", geist.variable, brush.variable, handwriting.variable, mono.variable)}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try { var theme = localStorage.getItem("site-theme"); document.documentElement.dataset.theme = theme === "dark" ? "dark" : "light"; document.documentElement.classList.toggle("dark", document.documentElement.dataset.theme === "dark"); document.documentElement.style.colorScheme = document.documentElement.dataset.theme; var themeMeta = document.querySelector('meta[name="theme-color"]'); if (themeMeta) themeMeta.setAttribute("content", document.documentElement.dataset.theme === "dark" ? "#1c1b19" : "#f8eedc"); } catch (_) { document.documentElement.dataset.theme = "light"; document.documentElement.classList.remove("dark"); }`,
          }}
        />
      </head>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
        {process.env.NEXT_PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN && (
          <Script
            id="cloudflare-web-analytics"
            src="https://static.cloudflareinsights.com/beacon.min.js"
            type="module"
            strategy="afterInteractive"
            data-cf-beacon={JSON.stringify({ token: process.env.NEXT_PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN })}
          />
        )}
      </body>
    </html>
  );
}
