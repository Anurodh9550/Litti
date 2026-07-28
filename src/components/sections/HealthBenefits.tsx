"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Zap, Shield, Leaf, Dumbbell, Brain } from "lucide-react";

const benefits = [
  {
    icon: Dumbbell,
    title: "Rich in Protein",
    description: "Sattu is one of India's richest plant-based protein sources, providing sustained energy and muscle nourishment.",
    stat: "20g",
    statLabel: "protein per serving",
  },
  {
    icon: Leaf,
    title: "High Fibre Content",
    description: "Whole wheat flour and sattu together deliver excellent dietary fibre, promoting digestive health.",
    stat: "12g",
    statLabel: "fibre per serving",
  },
  {
    icon: Zap,
    title: "Sustained Energy",
    description: "Complex carbohydrates from wheat and sattu release energy slowly, keeping you fueled for hours without crashes.",
    stat: "6hrs",
    statLabel: "sustained energy",
  },
  {
    icon: Heart,
    title: "Heart Healthy",
    description: "Mustard oil is rich in omega-3 fatty acids and has been shown to support cardiovascular health.",
    stat: "Good",
    statLabel: "cholesterol balance",
  },
  {
    icon: Shield,
    title: "Natural Immunity",
    description: "Garlic, ginger, and traditional spices used in preparation have powerful anti-inflammatory and immune-boosting properties.",
    stat: "10+",
    statLabel: "beneficial compounds",
  },
  {
    icon: Brain,
    title: "Traditional Superfood",
    description: "Sattu has been recognized by nutritionists worldwide as an Indian superfood — cooling in summer, warming in winter.",
    stat: "Ancient",
    statLabel: "Ayurvedic wisdom",
  },
];

export function HealthBenefits() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="health" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <img src="/images/litti-sattu-inside-2.png" alt="" className="w-full h-full object-cover opacity-[0.06]" />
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
            Nutrition Science
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            <span className="gradient-text">Health Benefits</span>
          </h2>
          <p className="text-cream/50 max-w-2xl mx-auto text-lg">
            Ancient wisdom meets modern nutrition — why Litti Chokha is India&apos;s original superfood
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-card p-8 group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-golden/15 to-orange/15 flex items-center justify-center group-hover:from-golden/25 group-hover:to-orange/25 transition-all">
                  <benefit.icon className="w-6 h-6 text-golden" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold gradient-text">{benefit.stat}</div>
                  <div className="text-cream/30 text-[10px] uppercase tracking-wider">{benefit.statLabel}</div>
                </div>
              </div>
              <h3 className="text-cream font-semibold text-lg mb-2 group-hover:text-golden transition-colors">
                {benefit.title}
              </h3>
              <p className="text-cream/40 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
