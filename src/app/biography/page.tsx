"use client";

import { motion } from "framer-motion";

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const sections = [
  {
    id: "early-life",
    title: "Early Life",
    content: [
      "Srinivasa Ramanujan was born on December 22, 1887, in Erode, a small town in the Madras Presidency (present-day Tamil Nadu), India. His father, K. Srinivasa Iyengar, was a salary man at a local cloth merchant. His mother, Komalatammal, came from a reasonably wealthy brahmin family.",
      "From childhood, Ramanujan showed exceptional mathematical talent. He learned mathematics on his own, and by age 11, he had mastered the knowledge of local teachers in trigonometry and algebra.",
      'In 1900, at just 15 years old, Ramanujan obtained a copy of George Shoobridge Carr\'s "A Synopsis of Elementary Results in Pure and Applied Mathematics," which became his primary source of self-education. This book would profoundly influence his mathematical thinking and provide him with techniques and problems that captured his imagination.',
    ],
  },
  {
    id: "cambridge-years",
    title: "Cambridge Years",
    content: [
      "In 1913, Ramanujan wrote to G. H. Hardy, the renowned British mathematician, introducing himself and sending Hardy samples of his work. Hardy was astounded by the depth and originality of Ramanujan's mathematical insights, immediately recognizing him as a mathematician of exceptional quality.",
      "Hardy arranged for Ramanujan to come to Cambridge University in 1914. During his five years at Cambridge, Ramanujan worked intensively with Hardy on various areas of mathematics, particularly number theory and analytical functions.",
      "Despite being largely self-taught, Ramanujan made significant contributions to many areas of mathematics including infinite series, continued fractions, and the partition of numbers. He collaborated with Hardy on many papers that would become foundational works in mathematics.",
      "However, his time in Cambridge was marked by struggles with climate, food, and health. Far from his homeland and dealing with the prejudices of the era, Ramanujan worked tirelessly while his health slowly deteriorated.",
    ],
  },
  {
    id: "mathematical-breakthroughs",
    title: "Mathematical Breakthroughs",
    content: [
      "Ramanujan made groundbreaking contributions to numerous areas of mathematics. His work on partition functions was revolutionary, leading to asymptotic formulas that are still used today in analytic number theory.",
      'He developed remarkable formulas for computing π (pi) with unprecedented accuracy, some of which are still used in modern algorithms. These "Ramanujan formulas" demonstrate an intuitive understanding of mathematics that defies explanation.',
      "One of his most famous discoveries involves taxicab numbers. The number 1729 (later called the Hardy-Ramanujan number) demonstrates the sum of two cubes in two different ways: 1³ + 12³ = 9³ + 10³ = 1729.",
      "Despite his lack of formal training and his self-taught methodology, Ramanujan's work was rigorous and profound. His notebooks contained thousands of original results—many of which occupied mathematicians for decades after his death, and some remain unproven to this day.",
    ],
  },
  {
    id: "legacy",
    title: "Legacy",
    content: [
      "Ramanujan returned to India in 1919, his health severely compromised. He died on April 26, 1920, at the age of 32, likely from tuberculosis. His death was a tremendous loss to the mathematical community.",
      "Today, Ramanujan is regarded as one of the greatest mathematicians of all time. His intuitive approach to mathematics—working from patterns and inspirations rather than formal proofs—revolutionized mathematical thinking.",
      'The movie "The Man Who Knew Infinity" brought his story to global audiences, highlighting the importance of mathematical talent transcending social and cultural boundaries. December 22 is celebrated as Ramanujan Day in India and by mathematicians worldwide.',
      "His contributions continue to inspire new generations of mathematicians. The fields he touched—number theory, analysis, and combinatorics—remain active areas of research. Ramanujan's legacy reminds us that genius knows no boundaries, and that perseverance and passion for knowledge can overcome tremendous obstacles.",
    ],
  },
];

export default function Biography() {
  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Page Header */}
        <motion.div variants={sectionVariants} className="mb-16 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-4">
            The Life of
            <span className="block bg-linear-to-r from-indigo-600 via-purple-600 to-amber-500 bg-clip-text text-transparent">
              Srinivasa Ramanujan
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A journey through the life of a mathematical genius who changed
            mathematics forever
          </p>
        </motion.div>

        {/* Sections */}
        {sections.map((section, index) => (
          <motion.div key={section.id} variants={sectionVariants}>
            {/* Section Card */}
            <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-8 sm:p-10 mb-8">
              {/* Section Title */}
              <h2 className="text-3xl sm:text-4xl font-bold text-indigo-600 mb-6">
                {section.title}
              </h2>

              {/* Gradient Divider */}
              <div className="h-0.5 w-20 bg-linear-to-r from-indigo-500 to-amber-500 mb-6 rounded-full"></div>

              {/* Section Content */}
              <div className="space-y-5">
                {section.content.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-lg text-gray-700 leading-relaxed hyphens-auto"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Section Separator */}
            {index < sections.length - 1 && (
              <div className="flex justify-center mb-8">
                <div className="h-1 w-16 bg-linear-to-r from-transparent via-indigo-300 to-transparent rounded-full"></div>
              </div>
            )}
          </motion.div>
        ))}

        {/* Closing Quote */}
        <motion.div
          variants={sectionVariants}
          className="mt-16 bg-gradient-to-r from-indigo-50 to-amber-50 rounded-xl p-8 sm:p-10 border border-indigo-100"
        >
          <p className="text-2xl font-serif text-indigo-900 italic text-center mb-3">
            &quot;An equation means nothing to me unless it expresses a thought
            of God.&quot;
          </p>
          <p className="text-center text-indigo-600 font-semibold">
            — Srinivasa Ramanujan
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
