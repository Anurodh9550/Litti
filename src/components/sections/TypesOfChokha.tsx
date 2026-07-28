"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const chokhaTypes = [
  {
    name: "Baingan Chokha",
    subtitle: "The Signature",
    description:
      "Whole brinjals roasted directly over flames until the skin chars and the flesh becomes smoky and soft. Peeled, mashed with mustard oil, garlic, green chillies, onion, and fresh coriander. The smokiness is what defines authentic Bihari chokha.",
    taste: "Smoky, earthy, slightly bitter with a garlic punch",
    image: "/images/chokha/eggplant.webp",
  },
  {
    name: "Aloo Chokha",
    subtitle: "The Comforting",
    description:
      "Potatoes boiled until tender, then hand-mashed with raw mustard oil, finely chopped onions, green chillies, salt, and a generous squeeze of lemon. Simple yet profoundly satisfying — the ultimate comfort side.",
    taste: "Creamy, tangy, with raw mustard oil warmth",
    image: "/images/chokha/potato.webp",
  },
  {
    name: "Tomato Chokha",
    subtitle: "The Tangy",
    description:
      "Ripe tomatoes fire-roasted until blistered, then mashed with mustard oil, garlic, onion, and a pinch of salt. The roasting caramelizes the natural sugars, creating a sweet-sour-smoky burst of flavor.",
    taste: "Sweet, tangy, smoky with fresh garlic notes",
    image: "/images/chokha/tomato.webp",
  },
];

export function TypesOfChokha() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/images/litti-dip-ghee.png" alt="" fill className="object-cover opacity-[0.06]" />
        <div className="absolute inset-0 bg-[#0B0B0B]/25" />
      </div>

      <div className="max-w-6xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-golden/60 text-sm tracking-[0.3em] uppercase">
            The Holy Trinity
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            <span className="gradient-text">Types of Chokha</span>
          </h2>
          <p className="text-cream/50 max-w-2xl mx-auto text-lg">
            Three distinct preparations, each with its own character, together forming the perfect accompaniment
          </p>
        </motion.div>

        <div className="space-y-16">
          {chokhaTypes.map((chokha, i) => (
            <motion.div
              key={chokha.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className={`grid md:grid-cols-2 gap-10 items-center ${
                i % 2 !== 0 ? "md:direction-rtl" : ""
              }`}
              style={{ direction: i % 2 !== 0 ? "rtl" : "ltr" }}
            >
              {/* Image */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative aspect-square rounded-3xl overflow-hidden"
                style={{ direction: "ltr" }}
              >
                <Image
                  src={chokha.image}
                  alt={chokha.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/40 to-transparent" />
              </motion.div>

              {/* Content */}
              <div style={{ direction: "ltr" }}>
                <span className="text-orange/60 text-sm uppercase tracking-wider">
                  {chokha.subtitle}
                </span>
                <h3 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl md:text-4xl font-bold text-cream mt-2 mb-4">
                  {chokha.name}
                </h3>
                <p className="text-cream/50 leading-relaxed mb-6">
                  {chokha.description}
                </p>
                <div className="glass-card p-4 inline-block">
                  <span className="text-golden/60 text-xs uppercase tracking-wider">Taste Profile</span>
                  <p className="text-cream/70 text-sm mt-1">{chokha.taste}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
