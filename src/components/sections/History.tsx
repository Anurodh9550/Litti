"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const timeline = [
  {
    era: "Ancient Era",
    year: "~1000 BCE",
    title: "Origins in the Magadh Kingdom",
    description:
      "Historians believe Litti Chokha originated in the ancient Magadh kingdom of Bihar, where warriors and travellers needed portable, high-energy food that could be prepared without utensils over open fire.",
  },
  {
    era: "Medieval Period",
    year: "~1200 CE",
    title: "Food of Soldiers & Travellers",
    description:
      "During medieval times, Litti became the staple of armies and long-distance travellers. Its long shelf life and ease of preparation made it the perfect sustenance for journeys across the subcontinent.",
  },
  {
    era: "Mughal Era",
    year: "~1600 CE",
    title: "Refined with Spices",
    description:
      "The Mughal influence introduced new spices and the tradition of serving Litti with rich ghee. The dish evolved while maintaining its rustic, fire-roasted character.",
  },
  {
    era: "British Period",
    year: "~1800 CE",
    title: "Symbol of Resistance",
    description:
      "During the freedom struggle, Litti Chokha became a symbol of self-reliance and indigenous culture. It required no imported ingredients — purely local, purely Bihari.",
  },
  {
    era: "Modern Day",
    year: "Present",
    title: "Bihar's Cultural Ambassador",
    description:
      "Today, Litti Chokha has transcended borders. From Delhi's food streets to international food festivals, it represents Bihar's rich heritage and is recognized as one of India's greatest culinary treasures.",
  },
];

export function History() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="history" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/images/litti-brass-plate.png" alt="" fill className="object-cover opacity-[0.06]" />
        <div className="absolute inset-0 bg-[#0B0B0B]/25" />
      </div>

      <div className="max-w-5xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-golden/60 text-sm tracking-[0.3em] uppercase">
            Through the Ages
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            <span className="gradient-text">A Timeless Legacy</span>
          </h2>
          <p className="text-cream/50 max-w-2xl mx-auto text-lg">
            The story of Litti Chokha spans millennia — from ancient kingdoms to modern tables
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-golden/10">
            <motion.div
              className="w-full bg-gradient-to-b from-golden to-orange"
              style={{ height: lineHeight }}
            />
          </div>

          {timeline.map((item, i) => (
            <motion.div
              key={item.era}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className={`relative flex mb-20 last:mb-0 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Node */}
              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                <motion.div
                  whileInView={{ scale: [0, 1.3, 1] }}
                  transition={{ duration: 0.5 }}
                  className="w-4 h-4 rounded-full bg-gradient-to-r from-golden to-orange shadow-lg shadow-golden/30"
                />
              </div>

              {/* Content */}
              <div className={`ml-20 md:ml-0 md:w-[calc(50%-3rem)] ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                <div className="glass-card p-8 group hover:border-golden/30 transition-all duration-500">
                  <div className="text-golden/50 text-xs font-mono tracking-wider mb-2">
                    {item.year}
                  </div>
                  <div className="text-orange/70 text-sm uppercase tracking-wider mb-1">
                    {item.era}
                  </div>
                  <h3 className="font-[family-name:var(--font-playfair)] text-cream text-xl font-bold mb-3 group-hover:text-golden transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-cream/40 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
