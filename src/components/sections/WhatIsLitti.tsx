"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export function WhatIsLitti() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/images/litti-closeup-chokha.png" alt="" fill className="object-cover opacity-[0.06]" />
        <div className="absolute inset-0 bg-[#0B0B0B]/25" />
      </div>

      <div className="max-w-6xl mx-auto relative" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <Image
                src="/images/litti-sattu-inside.png"
                alt="Litti Chokha - Traditional Bihar Food"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/40 to-transparent" />
            </div>
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -right-6 glass-card p-4 rounded-2xl"
            >
              <p className="text-golden font-bold text-2xl">500+</p>
              <p className="text-cream/50 text-xs">Years of Heritage</p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-golden/60 text-sm tracking-[0.3em] uppercase">
              Discover
            </span>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6 sm:mb-8">
              <span className="text-cream">What is</span>
              <br />
              <span className="gradient-text">Litti Chokha?</span>
            </h2>

            <div className="space-y-6 text-cream/60 text-lg leading-relaxed">
              <p>
                Litti Chokha is Bihar&apos;s most iconic traditional dish — a
                round ball of wheat flour stuffed with roasted gram flour (sattu)
                mixed with spices, roasted over an open fire until golden brown,
                and served with mashed vegetable preparations called chokha.
              </p>
              <p>
                What makes it unique is its simplicity and depth of flavor. The
                wood-fire roasting gives each litti a distinctive smoky aroma
                that no oven can replicate. Dipped in pure desi ghee, it becomes
                an experience that connects you to centuries of Bihar&apos;s
                culinary wisdom.
              </p>
              <p>
                More than just food, Litti Chokha represents the resilience,
                warmth, and community spirit of Bihar. It is the dish of
                farmers, scholars, warriors, and kings alike — a great equalizer
                that brings people together.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-10">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">38</div>
                <div className="text-cream/40 text-xs mt-1">Districts Love It</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">100M+</div>
                <div className="text-cream/40 text-xs mt-1">People Enjoy Daily</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">∞</div>
                <div className="text-cream/40 text-xs mt-1">Memories Created</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
