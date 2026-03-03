"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface FloatingElementProps {
  children: ReactNode;
  amplitude?: number; // px of vertical travel
  duration?: number; // seconds per full cycle
  className?: string;
}

export default function FloatingElement({
  children,
  amplitude = 12,
  duration = 6,
  className = "",
}: FloatingElementProps) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -amplitude, 0] }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}
