import type { Metadata } from "next";
import type { Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Inter } from "next/font/google";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { siteUrl } from "../config/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Codreal | Design, Engineering & AI Studio",
    template: "%s | Codreal",
  },
  description:
    "Codreal brings design, engineering, and AI together to help ambitious startups turn complex challenges into working digital products.",
  applicationName: "Codreal",
  authors: [{ name: "Codreal", url: siteUrl }],
  creator: "Codreal",
  publisher: "Codreal",
  keywords: [
    "Codreal",
    "digital product studio",
    "product design",
    "software development",
    "AI development",
    "web development",
    "mobile app development",
    "startup engineering",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Codreal",
    title: "Codreal | Design, Engineering & AI Studio",
    description:
      "We bring design, engineering and AI together to help ambitious startups turn complex challenges into working products.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@thecodreal",
    creator: "@thecodreal",
    title: "Codreal | Design, Engineering & AI Studio",
    description:
      "Design, engineering, and AI for ambitious startups building useful digital products.",
    images: [`${siteUrl}/opengraph-image`],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <Navbar />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
