import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Cairo } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { CloudBackground } from "@/components/CloudBackground";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { SearchProvider } from "@/components/search/SearchProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cairo = Cairo({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: "IT436 Cloud Master — Interactive Cloud Computing Revision",
  description:
    "Master IT436 Cloud Computing with an interactive revision platform: explanations, diagrams, examples, flashcards, MCQ practice, and exam preparation.",
  keywords: [
    "Cloud Computing",
    "IT436",
    "SAN",
    "Virtualization",
    "FCoE",
    "iSCSI",
    "exam revision",
  ],
};

export const viewport: Viewport = {
  themeColor: "#05070f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="relative min-h-full">
        <CloudBackground />
        <SearchProvider>
          <Navbar />
          <main className="relative z-10">{children}</main>
          <SiteFooter />
        </SearchProvider>
        <Analytics />
      </body>
    </html>
  );
}
