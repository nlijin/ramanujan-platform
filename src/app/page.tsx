"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import Button from "@/components/Button";

const HeroScene = dynamic(() => import("@/components/3d/HeroScene"), {
  ssr: false,
});

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
};

export default function Home() {
  const imageVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: 0.3,
      },
    },
  };

  const floatVariants = {
    initial: { y: 0 },
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 6,
        repeat: Infinity,
      },
    },
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center pt-20 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* 3D Background Scene */}
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>
      {/* Hero Content - sits above 3D layer */}
      <motion.div
        className="relative z-10 w-full max-w-6xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Hero Section - Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            {/* Main Heading */}
            <motion.div className="space-y-4" variants={itemVariants}>
              <h1 className="text-5xl sm:text-6xl lg:text-6xl font-bold tracking-tight">
                <span className="block text-gray-900 mb-2">Srinivasa</span>
                <span className="block bg-linear-to-r from-indigo-600 via-purple-600 to-amber-500 bg-clip-text text-transparent">
                  Ramanujan
                </span>
              </h1>

              {/* Decorative Element */}
              <motion.div
                className="flex justify-start mt-6"
                variants={itemVariants}
              >
                <div className="h-1 w-20 bg-linear-to-r from-indigo-500 to-amber-500 rounded-full opacity-60"></div>
              </motion.div>
            </motion.div>

            {/* Subheading */}
            <motion.div variants={itemVariants}>
              <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
                The mathematician who heard the voice of mathematics in his
                dreams. Discover the extraordinary life and genius of Ramanujan,
                whose self-taught brilliance revolutionized number theory and
                continues to inspire mathematicians worldwide.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-8"
              variants={itemVariants}
            >
              <Link href="/biography">
                <Button
                  variant="primary"
                  size="lg"
                  icon={
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 5l7 7-7 7M5 5l7 7-7 7"
                      />
                    </svg>
                  }
                  iconPosition="right"
                >
                  Explore Life
                </Button>
              </Link>

              <Link href="/mathematics">
                <Button
                  variant="primary"
                  size="lg"
                  icon={
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5h.01"
                      />
                    </svg>
                  }
                  iconPosition="right"
                >
                  Discover Mathematics
                </Button>
              </Link>
            </motion.div>

            {/* Decorative Info */}
            <motion.div
              className="pt-8 grid grid-cols-3 gap-6 text-left"
              variants={itemVariants}
            >
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-bold text-indigo-600">
                  1887
                </div>
                <p className="text-sm text-gray-600">Birth Year</p>
              </div>
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-bold text-purple-600">
                  3900+
                </div>
                <p className="text-sm text-gray-600">Theorems</p>
              </div>
              <div className="space-y-1">
                <div className="text-2xl sm:text-3xl font-bold text-amber-600">
                  Legacy
                </div>
                <p className="text-sm text-gray-600">Immortal</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Portrait Image */}
          <motion.div
            className="relative h-96 lg:h-full lg:min-h-96"
            variants={imageVariants}
          >
            {/* Glowing backdrop */}
            <motion.div
              className="absolute inset-0 bg-linear-to-br from-amber-200 via-indigo-200 to-purple-200 rounded-3xl blur-3xl opacity-40"
              animate={{
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Animated floating image container */}
            <motion.div
              className="relative h-full"
              variants={floatVariants}
              initial="initial"
              animate="animate"
            >
              <Image
                src="/images/ramanujan.png"
                alt="Srinivasa Ramanujan portrait"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
