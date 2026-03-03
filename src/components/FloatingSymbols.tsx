"use client";

import { motion } from "framer-motion";

const symbols = [
  { char: "π", pos: "top-10 left-16" },
  { char: "∞", pos: "top-1/3 right-20" },
  { char: "Σ", pos: "bottom-32 left-24" },
  { char: "√", pos: "bottom-20 right-16" },
];

export default function FloatingSymbols() {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none z-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {symbols.map((item, idx) => (
        <motion.span
          key={idx}
          className={`absolute ${item.pos} text-6xl text-white/10 select-none`}
          initial={{ y: 0 }}
          animate={{ y: [0, 24, 0] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        >
          {item.char}
        </motion.span>
      ))}
    </motion.div>
  );
}
