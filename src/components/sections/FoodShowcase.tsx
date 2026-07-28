"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const showcasePhotos = [
  {
    src: "/images/litti-classic.png",
    title: "Classic Litti Chokha",
    fromLeft: true,
    rotate: -8,
  },
  {
    src: "/images/litti-ghee-pour.png",
    title: "Golden Ghee Pour",
    fromLeft: false,
    rotate: 6,
  },
  {
    src: "/images/litti-wood-fire.png",
    title: "Wood Fire Roasting",
    fromLeft: true,
    rotate: 5,
  },
  {
    src: "/images/litti-sattu-inside.png",
    title: "Sattu Stuffing Revealed",
    fromLeft: false,
    rotate: -7,
  },
  {
    src: "/images/litti-village-cooking.png",
    title: "Village Cooking Tradition",
    fromLeft: true,
    rotate: 4,
  },
  {
    src: "/images/litti-brass-plate.png",
    title: "Traditional Brass Plate",
    fromLeft: false,
    rotate: -5,
  },
  {
    src: "/images/litti-closeup-chokha.png",
    title: "Smoky Chokha Close-up",
    fromLeft: true,
    rotate: -6,
  },
  {
    src: "/images/litti-dip-ghee.png",
    title: "Ghee Dip Ritual",
    fromLeft: false,
    rotate: 8,
  },
  {
    src: "/images/litti-leaf-plate.png",
    title: "Leaf Plate Heritage",
    fromLeft: true,
    rotate: 3,
  },
  {
    src: "/images/litti-steaming.png",
    title: "Fresh from the Fire",
    fromLeft: false,
    rotate: -4,
  },
  {
    src: "/images/litti-hand-stuffing.png",
    title: "Handmade with Love",
    fromLeft: true,
    rotate: 7,
  },
  {
    src: "/images/litti-ghee-spoon.png",
    title: "Ghee Spoon Drizzle",
    fromLeft: false,
    rotate: -3,
  },
];

function PhotoCard({ photo, index }: { photo: typeof showcasePhotos[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        x: photo.fromLeft ? -100 : 100,
        rotate: photo.rotate * 2,
        scale: 0.7,
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              x: 0,
              rotate: photo.rotate,
              scale: 1,
            }
          : {}
      }
      transition={{
        duration: 1,
        delay: index * 0.05,
        type: "spring",
        stiffness: 60,
        damping: 15,
      }}
      whileHover={{
        scale: 1.08,
        rotate: 0,
        zIndex: 50,
        transition: { duration: 0.4, type: "spring", stiffness: 200 },
      }}
      className="relative group cursor-pointer"
    >
      <div className="relative h-[280px] sm:h-[320px] md:h-[380px] rounded-3xl overflow-hidden shadow-2xl shadow-black/60">
        <Image
          src={photo.src}
          alt={photo.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-1000"
          loading="lazy"
          sizes="(max-width:640px) 90vw, (max-width:1024px) 45vw, 30vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/90 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
        
        {/* Golden border on hover */}
        <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-golden/40 transition-all duration-500" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <h3 className="font-[family-name:var(--font-playfair)] text-cream text-xl md:text-2xl font-bold group-hover:text-golden transition-colors duration-300">
            {photo.title}
          </h3>
        </div>

        {/* Corner decorations */}
        <div className="absolute top-4 left-4 w-10 h-10 border-t-2 border-l-2 border-golden/0 group-hover:border-golden/60 rounded-tl-xl transition-all duration-700" />
        <div className="absolute bottom-4 right-4 w-10 h-10 border-b-2 border-r-2 border-golden/0 group-hover:border-golden/60 rounded-br-xl transition-all duration-700" />
      </div>
    </motion.div>
  );
}

export function FoodShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <img src="/images/litti-bowl-classic-2.png" alt="" className="w-full h-full object-cover opacity-[0.06]" />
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
            Visual Heritage
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            <span className="gradient-text">3D Photo Showcase</span>
          </h2>
          <p className="text-cream/50 max-w-2xl mx-auto text-lg">
            Experience Litti Chokha through stunning motion — photos that come alive
          </p>
        </motion.div>

        {/* Full Motion Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {showcasePhotos.map((photo, i) => (
            <PhotoCard key={photo.title} photo={photo} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
