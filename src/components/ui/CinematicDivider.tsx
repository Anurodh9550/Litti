"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function CinematicDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scaleX = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0.5]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0.3]);

  return (
    <div ref={ref} className="relative h-24 flex items-center justify-center overflow-hidden">
      <motion.div
        style={{ scaleX, opacity }}
        className="w-full max-w-md h-[1px] bg-gradient-to-r from-transparent via-golden/40 to-transparent origin-center"
      />
      <motion.div
        style={{ opacity }}
        className="absolute w-2 h-2 rounded-full bg-golden/60"
        animate={{ scale: [1, 1.5, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </div>
  );
}
