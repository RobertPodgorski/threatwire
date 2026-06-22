import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://threatwire.app"),
  title: {
    default: "ThreatWire | Cybersecurity News Aggregator",
    template: "%s | ThreatWire",
  },
  description:
    "Curated, high-signal cybersecurity intelligence. Real-time dispatches from trusted sources — The Hacker News, Krebs on Security, Dark Reading, BleepingComputer, SANS ISC, Securelist, Sophos — plus CISA Known Exploited Vulnerabilities (KEV). No noise. Just what matters.",
  icons: {
    icon: "/icon.svg",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "ThreatWire",
  },
  openGraph: {
    title: "ThreatWire | Cybersecurity News Aggregator",
    description:
      "Curated, high-signal cybersecurity intelligence. Real-time dispatches from trusted sources plus live CISA KEV. No noise. Just what matters.",
    url: "https://threatwire.app",
    siteName: "ThreatWire",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ThreatWire | Cybersecurity News Aggregator",
    description:
      "Curated, high-signal cybersecurity intelligence. Real-time dispatches from trusted sources plus live CISA KEV.",
  },
  alternates: {
    canonical: "https://threatwire.app",
    types: {
      "application/rss+xml": "https://threatwire.app/feed.xml",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0e",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-[#f5f5f5]">
        {children}
      </body>
    </html>
  );
}
