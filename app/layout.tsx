import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Inter } from "next/font/google";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import {
  contactEmail,
  siteDescription,
  siteName,
  siteTitle,
  siteUrl,
  socialLinks,
} from "../config/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Codreal",
  },
  description: siteDescription,
  applicationName: siteName,
  category: "technology",
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  keywords: [
    "Codreal",
    "Codreal Studio",
    "digital product studio",
    "software development studio",
    "product design",
    "software engineering",
    "AI development",
    "AI automation",
    "web development",
    "Next.js development",
    "mobile app development",
    "SaaS development",
    "UI/UX design",
    "MVP development",
    "startup engineering",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName,
    title: siteTitle,
    description:
      "We bring design, engineering and AI together to help ambitious startups turn complex challenges into working products.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@thecodreal",
    creator: "@thecodreal",
    title: siteTitle,
    description:
      "Design, engineering, and AI for ambitious startups building useful digital products.",
    images: [`${siteUrl}/opengraph-image`],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      alternateName: ["Codreal Studio", "codReal"],
      url: siteUrl,
      logo: `${siteUrl}/icon.svg`,
      image: `${siteUrl}/opengraph-image`,
      description: siteDescription,
      email: contactEmail,
      address: {
        "@type": "PostalAddress",
        addressCountry: "PK",
      },
      sameAs: [...socialLinks],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: contactEmail,
        availableLanguage: "English",
      },
      knowsAbout: [
        "Product Design",
        "Software Engineering",
        "AI Development",
        "Web Development",
        "Mobile App Development",
        "SaaS Development",
        "UI/UX Design",
        "Workflow Automation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      description: siteDescription,
      inLanguage: "en-US",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <Navbar />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
