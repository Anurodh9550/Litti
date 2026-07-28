"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";

const ingredients = [
  {
    name: "Sattu (Roasted Gram Flour)",
    description: "The soul of every litti — protein-rich, earthy, and packed with Bihar's heritage",
    image: "/images/ingredients/sattu.webp",
    tag: "Key Ingredient",
  },
  {
    name: "Organic Wheat Atta",
    description: "Whole wheat flour (atta) forms the outer shell — providing fiber and creating the perfect crispy crust when roasted",
    image: "/images/ingredients/atta.webp",
    tag: "Base",
  },
  {
    name: "Pure Desi Ghee",
    description: "Golden, aromatic clarified butter — traditionally poured over hot litti as the final enriching ritual",
    image: "/images/ingredients/desi-ghee.webp",
    tag: "Signature",
  },
  {
    name: "Mustard Oil",
    description: "Cold-pressed mustard oil — the distinctive Bihar flavor in every bite",
    image: "/images/ingredients/mustard-oil.webp",
    tag: "Essential",
  },
  {
    name: "Green Chilli",
    description: "Fresh green chillies for that authentic Bihari heat and aroma",
    image: "/images/ingredients/green-chilli.webp",
    tag: "Spice",
  },
  {
    name: "Garlic",
    description: "Freshly crushed garlic — the aromatic backbone of every authentic chokha",
    image: "/images/ingredients/garlic.webp",
    tag: "Flavor",
  },
  {
    name: "Ginger",
    description: "Fresh ginger adds warmth and depth to the traditional spice mixture",
    image: "/images/ingredients/ginger.webp",
    tag: "Spice",
  },
  {
    name: "Lemon",
    description: "Fresh lime wedges served alongside for a burst of citrus freshness",
    image: "/images/ingredients/lemon.webp",
    tag: "Fresh",
  },
  {
    name: "Rock Salt",
    description: "Pure rock salt for the authentic Bihar taste — no table salt ever",
    image: "/images/ingredients/salt.webp",
    tag: "Natural",
  },
  {
    name: "Fresh Coriander",
    description: "Garnished with fresh coriander leaves for color and aromatic finish",
    image: "/images/ingredients/coriander.webp",
    tag: "Herb",
  },
  {
    name: "Pickle Masala",
    description: "Traditional pickle spice blend (achaar masala) — aged spices adding extra punch to the sattu filling",
    image: "/images/ingredients/pickle-masala.webp",
    tag: "Secret",
  },
];

const chokhaIngredients = [
  {
    name: "Baigan (Eggplant)",
    description: "Fire-roasted brinjal for smoky baigan chokha",
    image: "/images/chokha/eggplant.webp",
  },
  {
    name: "Potato",
    description: "Boiled & mashed potatoes for creamy aloo chokha",
    image: "/images/chokha/potato.webp",
  },
  {
    name: "Tomato",
    description: "Vine-ripened tomatoes for fresh tomato chokha",
    image: "/images/chokha/tomato.webp",
  },
  {
    name: "Onion",
    description: "Finely chopped onion for crunch and flavor",
    image: "/images/chokha/onion.webp",
  },
];

export function Ingredients() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <section id="ingredients" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/images/litti-ghee-pour.png" alt="" fill className="object-cover opacity-[0.06]" />
        <div className="absolute inset-0 bg-[#0B0B0B]/25" />
      </div>

      <div className="max-w-7xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-golden/60 text-sm tracking-[0.3em] uppercase flex items-center justify-center gap-2">
            <Sparkles size={14} className="text-golden" />
            The Building Blocks
            <Sparkles size={14} className="text-golden" />
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            <span className="text-cream">Traditional</span>
            <br />
            <span className="gradient-text">Ingredients</span>
          </h2>
          <p className="text-cream/50 max-w-2xl mx-auto text-lg">
            Simple, natural, locally available — the beauty of Litti Chokha lies in its humble yet powerful ingredients
          </p>
        </motion.div>

        {/* Scrolling Litti Ingredients Strip */}
        <div className="mb-16">
          <h3 className="text-cream/60 text-sm uppercase tracking-widest mb-6 px-2">
            Litti Ingredients
          </h3>
          <div className="overflow-hidden">
            <motion.div style={{ x }} className="flex gap-5 w-max">
              {ingredients.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  whileHover={{ y: -10, scale: 1.03 }}
                  className="glass-card w-56 shrink-0 overflow-hidden group cursor-pointer"
                >
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/10 to-transparent" />
                    <div className="absolute top-2 left-2">
                      <span className="bg-golden/90 text-dark text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {item.tag}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="text-cream font-medium text-sm mb-1 group-hover:text-golden transition-colors line-clamp-1">
                      {item.name}
                    </h4>
                    <p className="text-cream/35 text-[11px] leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Chokha Ingredients */}
        <div className="mb-16">
          <h3 className="text-cream/60 text-sm uppercase tracking-widest mb-6 px-2">
            Chokha Ingredients
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {chokhaIngredients.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass-card overflow-hidden group cursor-pointer"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <h4 className="text-cream font-semibold text-sm group-hover:text-golden transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-cream/40 text-[10px] mt-0.5">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Premium Quality Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { image: "/images/premium/wood-fire.webp", label: "Wood Fire Roasted" },
            { image: "/images/premium/traditional-bowl.webp", label: "Traditional Serving" },
            { image: "/images/premium/bihar-spices.webp", label: "Bihar Spices" },
            { image: "/images/premium/organic-ingredients.webp", label: "Organic Ingredients" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -4 }}
              className="glass-card overflow-hidden group cursor-pointer"
            >
              <div className="relative h-28 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-70 group-hover:opacity-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-dark/50 group-hover:bg-dark/30 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-golden font-semibold text-sm text-center px-2">
                    {item.label}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
