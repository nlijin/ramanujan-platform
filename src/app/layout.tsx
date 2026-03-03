import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingSymbols from "@/components/FloatingSymbols";
import LayoutClient from "@/components/LayoutClient";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ramanujan Platform | A Mathematical Legacy",
  description:
    "Explore the life, works, and brilliant mathematical contributions of Srinivasa Ramanujan, the legendary self-taught mathematician.",
  keywords: [
    "Ramanujan",
    "Mathematics",
    "Number Theory",
    "Indian Mathematician",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-ramanujan-gradient relative`}
      >
        {/* decorative floating math symbols layer */}
        <FloatingSymbols />

        <Navigation />
        <main className="min-h-screen">
          <LayoutClient>{children}</LayoutClient>
        </main>
        <Footer />
      </body>
    </html>
  );
}
