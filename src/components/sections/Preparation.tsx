"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Preparing Sattu",
    description:
      "Roasted gram (chana) is ground into fine flour called sattu. This protein-rich powder is then mixed with mustard oil, finely chopped onions, green chillies, garlic, ajwain, and salt — creating the flavorful heart of every litti.",
    image: "/images/sattu-flour.png",
  },
  {
    number: "02",
    title: "Making the Dough",
    description:
      "Whole wheat flour is kneaded with water and a pinch of salt into soft, pliable dough. The dough must be just right — elastic enough to stretch around the filling without tearing.",
    image: "/images/litti-hand-stuffing.png",
  },
  {
    number: "03",
    title: "Filling the Litti",
    description:
      "Small balls of dough are flattened, filled generously with the spiced sattu mixture, then carefully sealed and rolled back into round balls. This step requires skill passed down through generations.",
    image: "/images/litti-dough-filling.png",
  },
  {
    number: "04",
    title: "Roasting on Wood Fire",
    description:
      "The filled littis are placed directly on burning wood or coal. They roast slowly, developing a charred crust while the sattu inside cooks in its own steam. This ancient method gives the signature smoky flavor.",
    image: "/images/litti-wood-fire.png",
  },
  {
    number: "05",
    title: "Preparing Chokha",
    description:
      "Simultaneously, vegetables — brinjal, potato, and tomato — are fire-roasted. Once soft, they're peeled and mashed with mustard oil, garlic, onion, green chilli, and fresh coriander.",
    image: "/images/litti-closeup-chokha.png",
  },
  {
    number: "06",
    title: "Serving with Desi Ghee",
    description:
      "The final ritual: hot littis are broken open or cracked with fingers, then dipped into a bowl of melted pure desi ghee. This golden bath is what elevates litti from simple bread to a transcendent experience.",
    image: "/images/litti-dip-ghee.png",
  },
];

export function Preparation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="preparation"
      className="section-padding relative overflow-hidden"
      ref={containerRef}
    >
      <div className="absolute inset-0">
        <Image src="/images/litti-wood-fire.png" alt="" fill className="object-cover opacity-[0.06]" />
        <div className="absolute inset-0 bg-[#0B0B0B]/25" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-golden/60 text-sm tracking-[0.3em] uppercase">
            The Art of Preparation
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            <span className="text-cream">How It&apos;s</span>
            <br />
            <span className="gradient-text">Traditionally Made</span>
          </h2>
          <p className="text-cream/50 max-w-2xl mx-auto text-lg">
            Six steps, centuries of tradition — the ancient art of making authentic Litti Chokha
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Animated progress line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-golden/5 hidden md:block">
            <motion.div
              className="w-full bg-gradient-to-b from-golden via-orange to-golden"
              style={{ height: lineHeight }}
            />
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.12 }}
              className="relative mb-20 last:mb-0"
            >
              {/* Arrow connector */}
              {i < steps.length - 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: i * 0.12 + 0.5 }}
                  className="absolute -bottom-12 left-1/2 -translate-x-1/2 z-10 hidden md:block"
                >
                  <motion.div
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  >
                    <ArrowDown className="text-golden/40 w-5 h-5" />
                  </motion.div>
                </motion.div>
              )}

              {/* Timeline node */}
              <div className="absolute left-1/2 -translate-x-1/2 top-8 z-10 hidden md:flex">
                <motion.div
                  whileInView={{ scale: [0.5, 1.3, 1] }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-golden to-orange flex items-center justify-center shadow-lg shadow-golden/30 border-4 border-dark"
                >
                  <span className="text-dark font-bold text-sm">{step.number}</span>
                </motion.div>
              </div>

              {/* Content */}
              <div
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Image side */}
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className={`w-full md:w-[calc(50%-4rem)] ${
                    i % 2 === 0 ? "md:pr-8" : "md:pl-8"
                  }`}
                >
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden group">
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-1000"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-dark/20" />

                    {/* Step number overlay on mobile */}
                    <div className="md:hidden absolute top-3 left-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-golden to-orange flex items-center justify-center">
                        <span className="text-dark font-bold text-xs">{step.number}</span>
                      </div>
                    </div>

                    {/* Floating smoke effect for fire step */}
                    {(i === 3 || i === 5) && (
                      <motion.div
                        className="absolute inset-0 pointer-events-none"
                        animate={{ opacity: [0.1, 0.3, 0.1] }}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        <div className="absolute top-0 left-1/4 w-1/2 h-full bg-gradient-to-b from-white/5 to-transparent rounded-full blur-xl" />
                      </motion.div>
                    )}
                  </div>
                </motion.div>

                {/* Text side */}
                <div
                  className={`w-full md:w-[calc(50%-4rem)] ${
                    i % 2 === 0 ? "md:pl-8 md:text-left" : "md:pr-8 md:text-right"
                  } text-center`}
                >
                  <motion.div
                    whileHover={{ x: i % 2 === 0 ? 8 : -8 }}
                    transition={{ type: "spring" }}
                  >
                    <span className="text-golden/40 text-xs font-mono uppercase tracking-widest">
                      Step {step.number}
                    </span>
                    <h3 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl font-bold text-cream mt-2 mb-4">
                      {step.title}
                    </h3>
                    <p className="text-cream/50 leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
