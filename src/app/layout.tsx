import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navigation } from "@/components/Navigation";

export const metadata: Metadata = {
  title: "The Book of Rose — Whispers of Pure Heart",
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
  ],
  openGraph: {
    title: "The Book of Rose",
    description: "Whispers of Pure Heart — A digital sanctuary by Aryan Batra",
    siteName: "The Book of Rose",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#050505] text-[#F5F5F5] min-h-screen">
        <SmoothScroll>
          <Navigation />
          <main className="relative z-10">{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}
