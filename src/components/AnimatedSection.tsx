"use client";

import { ReactNode } from "react";
import { motion, MotionProps } from "framer-motion";
import { easeOut } from "framer-motion";

interface AnimatedSectionProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

const AnimatedSection = ({
  children,
  delay = 0,
  duration = 0.6,
  className = "",
}: AnimatedSectionProps) => {
  const variants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        delay,
        ease: easeOut,
      },
    },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;
