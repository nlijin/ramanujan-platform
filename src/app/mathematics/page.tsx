"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, Suspense } from "react";
import dynamic from "next/dynamic";
import Button from "@/components/Button";
import AnimatedSection from "@/components/animations/AnimatedSection";

const Interactive1729 = dynamic(
  () => import("@/components/3d/Interactive1729"),
  { ssr: false },
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const contributions = [
  {
    id: "partitions",
    title: "Partition Functions",
    description:
      "Revolutionized the study of partition functions and developed asymptotic formulas. His work on the partition function p(n) led to groundbreaking discoveries in combinatorics and number theory.",
    icon: "∑",
  },
  {
    id: "pi-formulas",
    title: "Pi Formulas",
    description:
      "Developed remarkable formulas for computing π with unprecedented accuracy. These formulas, discovered without computers or modern tools, are still used in algorithms today.",
    icon: "π",
  },
  {
    id: "taxicab-numbers",
    title: "Taxicab Numbers",
    description:
      "The famous Hardy-Ramanujan number 1729 is the smallest number expressible as the sum of two cubes in two different ways: 1³ + 12³ = 9³ + 10³.",
    icon: "🔢",
  },
  {
    id: "continued-fractions",
    title: "Continued Fractions",
    description:
      "Made significant contributions to the theory of continued fractions, discovering new infinite continued fraction representations and their convergence properties.",
    icon: "⟨⟩",
  },
  {
    id: "elliptic-integrals",
    title: "Elliptic Integrals",
    description:
      "Developed innovative approaches to elliptic integrals and modular forms. His insights connected different areas of analysis in unexpected ways.",
    icon: "∮",
  },
  {
    id: "mock-theta",
    title: "Mock Theta Functions",
    description:
      "In his final letter to Hardy, described mock theta functions—a concept that remained mysterious until 75 years later when mathematicians finally explained them.",
    icon: "~θ",
  },
];

export default function Mathematics() {
  const [guessNumber, setGuessNumber] = useState("");
  const isCorrect = guessNumber.trim() === "1729";
  const hasGuessed = guessNumber.trim() !== "";

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Page Header */}
        <motion.div variants={cardVariants} className="mb-16 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-4">
            Mathematical
            <span className="block bg-linear-to-r from-indigo-600 via-purple-600 to-amber-500 bg-clip-text text-transparent">
              Contributions
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore the major mathematical discoveries and contributions that
            define Ramanujan&rsquo;s genius
          </p>
        </motion.div>

        {/* Contributions Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {contributions.map((contribution) => (
            <motion.div key={contribution.id} variants={cardVariants}>
              <motion.div
                className="h-full bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 p-8 border border-transparent hover:border-indigo-200 group cursor-pointer"
                whileHover={{
                  scale: 1.05,
                  y: -8,
                }}
                transition={{
                  duration: 0.3,
                }}
              >
                {/* Icon */}
                <div className="text-6xl font-bold text-transparent bg-linear-to-r from-indigo-600 to-amber-500 bg-clip-text mb-4 group-hover:scale-110 transition-transform duration-300">
                  {contribution.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-indigo-700 mb-3 group-hover:text-indigo-600 transition-colors">
                  {contribution.title}
                </h3>

                {/* Divider */}
                <div className="h-1 w-12 bg-linear-to-r from-indigo-500 to-amber-500 rounded-full mb-4"></div>

                {/* Description */}
                <p className="text-gray-700 leading-relaxed mb-6 text-base">
                  {contribution.description}
                </p>

                {/* Learn More Button */}
                <Button
                  variant="primary"
                  size="sm"
                  icon={
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  }
                  iconPosition="right"
                >
                  Learn More
                </Button>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          variants={cardVariants}
          className="mt-20 bg-linear-to-r from-indigo-50 via-purple-50 to-amber-50 rounded-xl p-12 border border-indigo-200"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              The Mystery of Ramanujan&rsquo;s Formulas
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Many of Ramanujan&rsquo;s most remarkable results lacked proofs at
              the time of discovery. He appeared to work from intuition and
              pattern recognition rather than systematic derivation. This unique
              approach meant that mathematicians spent decades&mdash;sometimes
              centuries&mdash;trying to prove results that Ramanujan had
              discovered intuitively. Some of his claimed results remain
              unproven or are only now being fully understood.
            </p>
            <p className="text-amber-700 font-semibold italic">
              &ldquo;Where do these formulas come from?&rdquo; &mdash; G. H.
              Hardy, mesmerized by Ramanujan&rsquo;s work
            </p>
          </div>
        </motion.div>

        {/* Interactive 1729 Section */}
        <AnimatedSection direction="up" delay={0.1}>
          <div className="my-16 bg-linear-to-br from-amber-50 via-orange-50 to-red-50 rounded-xl p-8 sm:p-12 border-2 border-amber-200">
            <div className="max-w-2xl mx-auto">
              {/* 3D Interactive Sphere */}
              <Suspense
                fallback={
                  <div className="w-full h-60 flex items-center justify-center text-amber-400 text-sm">
                    Loading 3D&hellip;
                  </div>
                }
              >
                <Interactive1729 />
              </Suspense>
              <h2 className="text-3xl font-bold text-amber-900 mb-3">
                The Hardy-Ramanujan Number
              </h2>
              <p className="text-amber-800 mb-6 leading-relaxed">
                Legend has it that when Hardy visited Ramanujan in the hospital,
                he mentioned that his taxi number was 1729, which he considered
                quite dull. Ramanujan replied: &ldquo;No, it is a very
                interesting number! It is the smallest number expressible as the
                sum of two cubes in two different ways.&rdquo;
              </p>

              <div className="bg-white rounded-lg p-6 mb-6 border border-amber-200">
                <p className="text-gray-600 mb-4 font-semibold">
                  Can you find that special number?
                </p>
                <div className="flex gap-3">
                  <input
                    type="number"
                    value={guessNumber}
                    onChange={(e) => setGuessNumber(e.target.value)}
                    placeholder="Enter a number..."
                    className="flex-1 px-4 py-3 rounded-lg border-2 border-amber-200 focus:border-amber-500 focus:outline-none text-lg transition-colors"
                    onKeyPress={(e) =>
                      e.key === "Enter" && setGuessNumber(guessNumber)
                    }
                  />
                  <Button
                    onClick={() => setGuessNumber(guessNumber)}
                    variant="primary"
                    size="md"
                    className="bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600"
                  >
                    Check
                  </Button>
                </div>

                {hasGuessed && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-4 p-4 rounded-lg ${
                      isCorrect
                        ? "bg-green-50 border-2 border-green-400"
                        : "bg-red-50 border-2 border-red-400"
                    }`}
                  >
                    {isCorrect ? (
                      <div>
                        <p className="text-green-700 font-bold text-lg mb-2">
                          🎉 You found it! The Hardy-Ramanujan Number!
                        </p>
                        <p className="text-green-600">
                          1729 = 1³ + 12³ = 9³ + 10³
                        </p>
                        <p className="text-green-600 text-sm mt-2">
                          Ramanujan&rsquo;s incredible intuition allowed him to
                          recognize this property instantly!
                        </p>
                      </div>
                    ) : (
                      <p className="text-red-700 font-semibold">
                        Not quite! The number {guessNumber} isn&rsquo;t as
                        special as 1729. Try again! 💭
                      </p>
                    )}
                  </motion.div>
                )}
              </div>

              <div className="bg-amber-100 rounded-lg p-4 text-sm text-amber-900">
                <p className="font-semibold mb-2">Fun Fact:</p>
                <p>
                  This story perfectly captures Ramanujan&rsquo;s unique
                  ability&mdash;to instantly recognize mathematical properties
                  that would take others years to discover!
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Explore More */}
        <motion.div variants={cardVariants} className="mt-12 text-center">
          <p className="text-gray-600 mb-6">
            Want to learn more about Ramanujan&rsquo;s life and impact?
          </p>
          <Link href="/biography">
            <Button variant="primary" size="lg">
              Read His Biography
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
