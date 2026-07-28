"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const facts = [
  { fact: "Litti Chokha is believed to be over 1000 years old, making it one of India's most ancient dishes still eaten in its original form." },
  { fact: "The word 'Litti' comes from the Sanskrit word 'Lipta' meaning 'coated' — referring to the wheat coating around the sattu filling." },
  { fact: "During the 1857 uprising, freedom fighters carried Litti as battle food because it required no utensils and could be eaten cold." },
  { fact: "Sattu, the key ingredient, is called 'the poor man's protein' but is now recognized globally as a superfood with 20g protein per 100g." },
  { fact: "In Bihar's villages, Litti is traditionally roasted on 'Upla' (dried cow dung cakes) which gives it a uniquely earthy, smoky flavor." },
  { fact: "A single serving of Litti Chokha provides a complete meal with carbohydrates, protein, fiber, healthy fats, and essential vitamins." },
  { fact: "Bihar's Chhath Puja celebrations are incomplete without Litti Chokha — it's served to families and guests as prasad." },
  { fact: "There are regional variations across Bihar — Magadhi style uses more garlic, while Mithila style adds ajwain for digestive benefits." },
];

export function FunFacts() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <img src="/images/litti-stuffed-3.png" alt="" className="w-full h-full object-cover opacity-[0.06]" />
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
            Did You Know?
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            <span className="gradient-text">Fascinating Facts</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {facts.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ scale: 1.02 }}
              className="glass-card p-6 group cursor-pointer"
            >
              <div className="flex gap-4">
                <div className="shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-golden/15 to-orange/15 flex items-center justify-center text-golden font-bold text-sm group-hover:from-golden/25 group-hover:to-orange/25 transition-all">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-cream/50 text-sm leading-relaxed group-hover:text-cream/70 transition-colors">
                  {item.fact}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
