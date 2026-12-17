import type { Metadata } from "next";
import { Caveat, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Smoothscroll from "@/shared/smoothscroll";
import ScrapbookNav from "@/shared/ScrapbookNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const display = Instrument_Serif({
  variable: "--font-display",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const hand = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Scroll Animation Scrapbook",
  description:
    "A scrapbook of GSAP, ScrollTrigger and Lenis experiments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${display.variable} ${hand.variable} antialiased font-sans`}
      >
        <Smoothscroll />
        <ScrapbookNav />
        {children}
      </body>
    </html>
  );
}
