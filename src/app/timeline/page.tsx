"use client";

import { motion } from "framer-motion";

const timelineVariants = {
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
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const events = [
  {
    year: "1887",
    title: "Birth",
    description:
      "Srinivasa Ramanujan born on December 22 in Erode, Tamil Nadu, India.",
  },
  {
    year: "1900",
    title: "Mathematical Awakening",
    description:
      'At age 15, obtains a copy of Carr\'s "Synopsis of Elementary Results" which becomes his primary source of mathematical education.',
  },
  {
    year: "1903-1904",
    title: "Early Calculations",
    description:
      "Drops out of college to pursue mathematics independently. Focuses on developing his own mathematical techniques and discoveries.",
  },
  {
    year: "1912-1913",
    title: "First Publication",
    description:
      "Publishes first paper in the Journal of the Indian Mathematical Society. Begins correspondence with renowned mathematicians.",
  },
  {
    year: "1913",
    title: "Letter to Hardy",
    description:
      "Writes to G. H. Hardy, sending samples of his mathematical work. Hardy immediately recognizes his genius.",
  },
  {
    year: "1914",
    title: "Cambridge",
    description:
      "Arrives at Trinity College, Cambridge University. Begins intense collaboration with G. H. Hardy.",
  },
  {
    year: "1916-1918",
    title: "Golden Years",
    description:
      "Publishes groundbreaking papers on partition functions, continued fractions, and elliptic integrals. Fellowship at Trinity College awarded.",
  },
  {
    year: "1919",
    title: "Return Home",
    description:
      "Returns to India due to declining health. Appointed to a position at the University of Madras.",
  },
  {
    year: "1920",
    title: "Legacy Begins",
    description:
      "Passes away on April 26 at age 32. Leaves behind thousands of original mathematical results.",
  },
];

export default function Timeline() {
  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-indigo-50 to-white">
      <motion.div
        className="max-w-4xl mx-auto"
        variants={timelineVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Page Header */}
        <motion.div className="mb-16 text-center" variants={itemVariants}>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-4">
            Timeline of
            <span className="block bg-linear-to-r from-indigo-600 via-purple-600 to-amber-500 bg-clip-text text-transparent">
              Ramanujan&apos;s Life
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Key moments that shaped a mathematical legend
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical Glowing Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-indigo-400 via-purple-500 to-amber-400 rounded-full shadow-lg shadow-indigo-500/50"></div>

          {/* Timeline Items */}
          <motion.div className="space-y-12" variants={timelineVariants}>
            {events.map((event, index) => (
              <motion.div
                key={event.year}
                variants={itemVariants}
                className={`flex ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
              >
                {/* Content Side */}
                <div className="w-1/2 px-6">
                  <motion.div
                    className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 p-6 border border-indigo-100 hover:border-indigo-300 group"
                    whileHover={{ y: -5 }}
                  >
                    {/* Year Badge */}
                    <div className="inline-block mb-3">
                      <span className="inline-block px-4 py-1 bg-linear-to-r from-indigo-500 to-purple-500 text-white text-sm font-bold rounded-full">
                        {event.year}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-indigo-700 mb-2 group-hover:text-indigo-600 transition-colors">
                      {event.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-700 leading-relaxed text-base">
                      {event.description}
                    </p>
                  </motion.div>
                </div>

                {/* Center Dot */}
                <div className="w-0 flex justify-center">
                  <motion.div
                    className="relative z-10"
                    whileHover={{ scale: 1.5 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Outer glow */}
                    <div className="w-5 h-5 bg-indigo-400 rounded-full shadow-lg shadow-indigo-500/60 absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>

                    {/* Inner dot */}
                    <div className="w-4 h-4 bg-indigo-600 rounded-full shadow-md absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 border-2 border-white"></div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* End marker */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center mt-12"
          >
            <div className="text-center">
              <div className="inline-block p-4 bg-gradient-to-r from-indigo-600 to-amber-500 rounded-full mb-3">
                <svg
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                </svg>
              </div>
              <p className="text-gray-600 font-semibold">
                A Mathematical Legacy
              </p>
            </div>
          </motion.div>
        </div>

        {/* Footer Note */}
        <motion.div
          variants={itemVariants}
          className="mt-16 bg-indigo-50 rounded-lg p-8 border border-indigo-200 text-center"
        >
          <p className="text-gray-700 leading-relaxed max-w-2xl mx-auto">
            Though Ramanujan&apos;s life was brief, his mathematical
            contributions continue to inspire and challenge mathematicians more
            than a century after his death. His work remains as relevant today
            as it was in his lifetime.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
