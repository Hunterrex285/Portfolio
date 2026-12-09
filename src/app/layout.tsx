import type { Metadata } from "next";
import { Geist_Pixel, IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const geistPixel = Geist_Pixel({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-pixel",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  title: "Saumyal Baranwal",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`motion-safe:scroll-smooth ${geistPixel.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        <div id="top" tabIndex={-1}>{children}</div>
        <Footer />
      </body>
    </html>
  );
}
