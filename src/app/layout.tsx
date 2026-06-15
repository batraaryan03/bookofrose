import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { LeftSidebar } from "@/components/LeftSidebar";
import { RightSidebar } from "@/components/RightSidebar";
import { PageTransition } from "@/components/PageTransition";
import { MainContent } from "@/components/MainContent";
import ClarityAnalytics from "@/components/ClarityAnalytics";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bookofrose.100xsystems.dev'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Book of Rose — Whispers of Pure Heart",
    template: "%s — The Book of Rose",
  },
  description:
    "A digital sanctuary. A philosophical journey through silence, love, dreams, and the heart. Enter the world of The Book of Rose by Aryan Batra.",
  keywords: [
    "book of rose",
    "whispers of pure heart",
    "aryan batra",
    "philosophy",
    "poetry",
    "spirituality",
    "love",
    "silence",
    "dreams",
    "poem",
    "heart",
  ],
  authors: [{ name: "Aryan Batra" }],
  creator: "Aryan Batra",
  publisher: "Aryan Batra",
  openGraph: {
    title: "The Book of Rose",
    description: "Whispers of Pure Heart — A digital sanctuary by Aryan Batra",
    siteName: "The Book of Rose",
    type: "website",
    locale: "en_US",
    url: "/",
    images: [
      {
        url: "/cover.jpg",
        width: 404,
        height: 522,
        alt: "The Book of Rose — Book Cover",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Book of Rose — Whispers of Pure Heart",
    description:
      "A digital sanctuary. A philosophical journey through silence, love, dreams, and the heart.",
    images: ["/cover.jpg"],
    creator: "@aryanbatra",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#050505] text-[#F5F5F5] min-h-screen font-[300] antialiased">
          <ClarityAnalytics />
          <SmoothScroll>
            <LeftSidebar />
            <RightSidebar />
            <MainContent>
              <PageTransition>{children}</PageTransition>
            </MainContent>
          </SmoothScroll>
      </body>
    </html>
  );
}
