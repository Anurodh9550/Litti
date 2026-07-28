"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export function TasteOfBihar() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/images/litti-stuffed-2.png" alt="" fill className="object-cover opacity-[0.06]" />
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
            Must Experience
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            <span className="text-cream">The</span>{" "}
            <span className="gradient-text">Taste of Bihar</span>
          </h2>
          <p className="text-cream/50 max-w-3xl mx-auto text-lg leading-relaxed">
            Every tourist, food lover, and cultural explorer who visits Bihar must
            experience Litti Chokha — it is not just a meal, it is an immersion
            into Bihar&apos;s soul.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { image: "/images/litti-dip-ghee.png", title: "Dipped in Ghee", subtitle: "The ritual of breaking litti and dipping in golden ghee" },
            { image: "/images/litti-wood-fire.png", title: "Fire Roasted", subtitle: "Witnessing the ancient art of wood-fire cooking" },
            { image: "/images/litti-leaf-plate.png", title: "Served on Leaves", subtitle: "Traditional leaf plates adding an earthy aroma" },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="relative rounded-2xl overflow-hidden h-[280px] group cursor-pointer"
            >
              <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/90 via-[#0B0B0B]/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-cream font-bold text-lg group-hover:text-golden transition-colors">{item.title}</h3>
                <p className="text-cream/50 text-sm mt-1">{item.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.blockquote
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="glass-card p-10 text-center"
        >
          <p className="font-[family-name:var(--font-playfair)] text-cream/70 text-xl md:text-2xl italic leading-relaxed">
            &ldquo;You haven&apos;t truly experienced Bihar until you&apos;ve
            tasted Litti Chokha by the fire, with ghee dripping down your
            hands and the smoke filling the evening air.&rdquo;
          </p>
          <p className="text-golden/60 text-sm mt-4">— Every Bihari, everywhere</p>
        </motion.blockquote>
      </div>
    </section>
  );
}
