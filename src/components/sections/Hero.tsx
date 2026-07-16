"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

const heroSlides = [
  "/images/litti-closeup-chokha.png",
  "/images/litti-wood-fire.png",
  "/images/litti-village-cooking.png",
  "/images/litti-ghee-pour.png",
  "/images/litti-brass-plate.png",
  "/images/litti-steaming.png",
  "/images/litti-dip-ghee.png",
  "/images/litti-hero-plate.png",
];

const slideAnimations = [
  { initial: { rotateY: 90, scale: 0.6, opacity: 0 }, exit: { rotateY: -90, scale: 0.6, opacity: 0 } },
  { initial: { x: "100%", rotateZ: 5, opacity: 0 }, exit: { x: "-100%", rotateZ: -5, opacity: 0 } },
  { initial: { scale: 2.5, opacity: 0, rotateZ: 10 }, exit: { scale: 0, opacity: 0, rotateZ: -10 } },
  { initial: { y: "-100%", rotateX: 45, opacity: 0 }, exit: { y: "100%", rotateX: -45, opacity: 0 } },
  { initial: { rotateY: -90, x: "-50%", opacity: 0 }, exit: { rotateY: 90, x: "50%", opacity: 0 } },
  { initial: { scale: 0, rotateZ: -180, opacity: 0 }, exit: { scale: 3, rotateZ: 180, opacity: 0 } },
  { initial: { x: "-100%", y: "50%", rotateZ: -15, opacity: 0 }, exit: { x: "100%", y: "-50%", rotateZ: 15, opacity: 0 } },
  { initial: { rotateX: -90, scale: 1.5, opacity: 0 }, exit: { rotateX: 90, scale: 0.5, opacity: 0 } },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const anim = slideAnimations[currentSlide];

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      {/* 3D Sliding Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={anim.initial}
          animate={{ x: 0, y: 0, scale: 1, rotateX: 0, rotateY: 0, rotateZ: 0, opacity: 1 }}
          exit={anim.exit}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 origin-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          <Image
            src={heroSlides[currentSlide]}
            alt="Litti Chokha Heritage"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          {/* Slow zoom on active slide */}
          <motion.div
            className="absolute inset-0"
            animate={{ scale: [1, 1.08] }}
            transition={{ duration: 4.5, ease: "linear" }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Cinematic dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/50 via-[#0B0B0B]/20 to-[#0B0B0B]/75 z-[2]" />

      {/* Vignette effect */}
      <div className="absolute inset-0 z-[2] pointer-events-none" style={{ boxShadow: "inset 0 0 200px rgba(0,0,0,0.7)" }} />

      {/* Golden light sweep */}
      <motion.div
        className="absolute inset-0 z-[3] pointer-events-none"
        animate={{
          background: [
            "linear-gradient(135deg, rgba(255,215,0,0.05) 0%, transparent 40%, transparent 100%)",
            "linear-gradient(135deg, transparent 0%, transparent 40%, rgba(255,215,0,0.05) 100%)",
            "linear-gradient(135deg, rgba(255,215,0,0.05) 0%, transparent 40%, transparent 100%)",
          ],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content */}
      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        {/* Letter-by-letter animated title */}
        <h1 className="font-[family-name:var(--font-playfair)] text-[2.8rem] sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-[0.9] tracking-tight flex flex-wrap justify-center">
          {"Litti".split("").map((letter, i) => (
            <motion.span
              key={`l1-${i}`}
              initial={{ opacity: 0, y: 80, rotateX: -90, scale: 0.5 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.3 + i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-cream drop-shadow-2xl inline-block"
            >
              {letter}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="inline-block w-4 sm:w-6 md:w-8"
          />
          {"Chokha".split("").map((letter, i) => (
            <motion.span
              key={`l2-${i}`}
              initial={{ opacity: 0, y: 80, rotateX: -90, scale: 0.5 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.8 + i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-cream drop-shadow-2xl inline-block"
            >
              {letter}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="h-[2px] w-[100px] sm:w-[120px] bg-gradient-to-r from-transparent via-golden to-transparent mx-auto my-4 sm:my-5"
        />

        <div className="overflow-hidden">
          <motion.p
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 2, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-playfair)] text-lg sm:text-xl md:text-2xl lg:text-3xl gradient-text font-medium"
          >
            The Soul of Bihar
          </motion.p>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.4 }}
          className="text-cream/50 text-xs sm:text-sm md:text-base max-w-md mx-auto mt-5 leading-relaxed"
        >
          A timeless culinary heritage nourishing generations
          with tradition and authentic flavors.
        </motion.p>
      </motion.div>

      {/* 3D Slide indicators */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`rounded-full transition-all duration-500 ${
              i === currentSlide
                ? "w-8 h-2 bg-golden shadow-lg shadow-golden/40"
                : "w-2 h-2 bg-cream/20 hover:bg-cream/40"
            }`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
      >
        <span className="text-cream/20 text-[9px] tracking-[0.3em] uppercase">Discover</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown className="text-golden/40 w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
