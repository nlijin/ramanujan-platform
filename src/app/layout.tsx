import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import "./globals.css";
import { motion } from "framer-motion";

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
        <motion.div
          className="absolute inset-0 pointer-events-none z-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {[
            { char: "π", pos: "top-10 left-16" },
            { char: "∞", pos: "top-1/3 right-20" },
            { char: "Σ", pos: "bottom-32 left-24" },
            { char: "√", pos: "bottom-20 right-16" },
          ].map((item, idx) => (
            <motion.span
              key={idx}
              className={`absolute ${item.pos} text-6xl text-white/10`}
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            >
              {item.char}
            </motion.span>
          ))}
        </motion.div>

        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
