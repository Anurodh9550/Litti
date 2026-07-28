"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

export function Hero() {
  const spacerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5;
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: spacerRef,
    offset: ["start start", "end start"],
  });

  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const textScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.92]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.35, 0.15]);

  return (
    <>
      {/* Fixed Hero Layer — stays behind while page scrolls over */}
      <section
        id="home"
        className="fixed inset-0 z-0 h-screen w-full overflow-hidden pointer-events-none"
      >
        <div className="absolute inset-0">
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/litti-closeup-chokha.png"
            onLoadedMetadata={(e) => {
              e.currentTarget.playbackRate = 0.5;
            }}
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>

          <Image
            src="/images/litti-closeup-chokha.png"
            alt="Litti Chokha Heritage"
            fill
            className="object-cover -z-10"
            priority
            sizes="100vw"
          />
        </div>

        <motion.div
          className="absolute inset-0 bg-[#0B0B0B] z-[1]"
          style={{ opacity: overlayOpacity }}
        />

        <div
          className="absolute inset-0 z-[2] pointer-events-none"
          style={{ boxShadow: "inset 0 0 180px rgba(0,0,0,0.55)" }}
        />

        <motion.div
          style={{ opacity: textOpacity, y: textY, scale: textScale }}
          className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto"
        >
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
            <span className="inline-block w-4 sm:w-6 md:w-8" />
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
            className="h-[2px] w-[100px] sm:w-[120px] bg-gradient-to-r from-transparent via-golden to-transparent my-4 sm:my-5"
          />

          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 2, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-playfair)] text-lg sm:text-xl md:text-2xl lg:text-3xl gradient-text font-medium"
          >
            The Soul of Bihar
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.4 }}
            className="text-cream/50 text-xs sm:text-sm md:text-base max-w-md mx-auto mt-5 leading-relaxed"
          >
            A timeless culinary heritage nourishing generations
            with tradition and authentic flavors.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          >
            <span className="text-cream/25 text-[9px] tracking-[0.3em] uppercase">
              Scroll
            </span>
            <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
              <ChevronDown className="text-golden/40 w-5 h-5" />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Spacer — creates scroll room while hero stays fixed */}
      <div ref={spacerRef} className="relative h-screen w-full pointer-events-none" aria-hidden />
    </>
  );
}
