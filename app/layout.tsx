import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./project-art.css";
import "./workshop-motion.css";
import "./archive.css";
import { siteContent } from "./lib/site-content";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = { themeColor: "#f3f0e6" };

export const metadata: Metadata = {
  metadataBase: new URL("https://sohhongyu.dev"),
  title: siteContent.seo.title,
  description: siteContent.seo.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    url: "https://sohhongyu.dev",
    siteName: "Hong Yu Makes",
    locale: "en_SG",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
