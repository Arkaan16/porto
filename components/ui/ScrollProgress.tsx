"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useReducedMotion } from "./useReducedMotion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-blue-950 via-blue-600 to-blue-200 will-change-transform"
      style={{ scaleX: reduced ? scrollYProgress : smooth }}
    />
  );
}
