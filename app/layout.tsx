import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./Providers";
import { JsonLd } from "./JsonLd";
import { defaultBaseUrl, siteName, siteDescription } from "./seo-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ogDescription =
  "Free Google Ads audit. Lead generation, campaign optimization, and management for businesses.";

export const metadata: Metadata = {
  metadataBase: new URL(defaultBaseUrl),
  title: {
    default: "Ali Hamza – Google Ads Specialist | Free Audit & Campaign Management",
    template: "%s | Ali Hamza Google Ads",
  },
  description: siteDescription,
  keywords: [
    "Google Ads specialist",
    "Google Ads audit",
    "Google Ads management",
    "PPC consultant",
    "lead generation",
    "campaign setup",
    "Google Ads optimization",
  ],
  authors: [{ name: "Ali Hamza", url: defaultBaseUrl }],
  creator: "Ali Hamza",
  publisher: "ZeeShad",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName,
    title: siteName,
    description: ogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: ogDescription,
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <JsonLd />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
