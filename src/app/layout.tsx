import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import { MotionRoot } from "@/components/MotionRoot";
import { SiteChrome } from "@/components/SiteChrome";
import { site } from "@/lib/site";
import "./globals.css";

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Paimon Finance Tech — Protocol engineering for on-chain private markets",
    template: "%s · Paimon Finance Tech",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Paimon Finance Tech",
    "Paimon Labs",
    "smart contracts",
    "DeFi",
    "RWA tokenization",
    "BNB Chain",
    "blockchain infrastructure",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    title: "Paimon Finance Tech",
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paimon Finance Tech",
    description: site.description,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plexMono.variable}>
      <body>
        <MotionRoot />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
