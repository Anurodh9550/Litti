"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const culturalFacts = [
  {
    title: "Festival Essential",
    description: "No Chhath Puja, wedding, or family gathering in Bihar is complete without Litti Chokha. It's the centerpiece of celebration.",
    image: "/images/litti-village-cooking.png",
  },
  {
    title: "Bihar's Identity",
    description: "Ask anyone what represents Bihar's food culture, and the answer is unanimous — Litti Chokha. It's more than food, it's identity.",
    image: "/images/litti-leaf-plate.png",
  },
  {
    title: "Community Bonding",
    description: "Making Litti is a community act. Families gather around the fire, shaping each one by hand, sharing stories and laughter.",
    image: "/images/litti-hand-stuffing.png",
  },
  {
    title: "Culinary Democracy",
    description: "From village homes to state banquets, Litti Chokha belongs to everyone. It breaks barriers of class and brings people together.",
    image: "/images/litti-brass-plate.png",
  },
];

export function CulturalImportance() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="culture" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/images/litti-steaming.png" alt="" fill className="object-cover opacity-[0.06]" />
        <div className="absolute inset-0 bg-[#0B0B0B]/25" />
      </div>

      <div className="max-w-7xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-golden/60 text-sm tracking-[0.3em] uppercase">
            Beyond Food
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            <span className="text-cream">Cultural</span>{" "}
            <span className="gradient-text">Significance</span>
          </h2>
          <p className="text-cream/50 max-w-2xl mx-auto text-lg">
            Litti Chokha is woven into the very fabric of Bihar&apos;s cultural identity
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {culturalFacts.map((fact, i) => (
            <motion.div
              key={fact.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="relative rounded-3xl overflow-hidden group cursor-pointer h-[300px]"
            >
              <Image
                src={fact.image}
                alt={fact.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/50 to-transparent group-hover:via-[#0B0B0B]/40 transition-all duration-700" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="font-[family-name:var(--font-playfair)] text-cream text-2xl font-bold mb-2 group-hover:text-golden transition-colors">
                  {fact.title}
                </h3>
                <p className="text-cream/50 text-sm leading-relaxed">
                  {fact.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
