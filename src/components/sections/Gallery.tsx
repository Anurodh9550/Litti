"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import Image from "next/image";

const galleryRows = [
  {
    direction: "left",
    photos: [
      { src: "/images/litti-classic.png", title: "Classic Litti" },
      { src: "/images/litti-ghee-pour.png", title: "Ghee Pour" },
      { src: "/images/litti-wood-fire.png", title: "Wood Fire" },
      { src: "/images/litti-sattu-inside.png", title: "Sattu Inside" },
      { src: "/images/litti-village-cooking.png", title: "Village Cooking" },
      { src: "/images/litti-brass-plate.png", title: "Brass Plate" },
    ],
  },
  {
    direction: "right",
    photos: [
      { src: "/images/litti-leaf-plate.png", title: "Leaf Plate" },
      { src: "/images/litti-closeup-chokha.png", title: "Chokha Close-up" },
      { src: "/images/litti-dip-ghee.png", title: "Ghee Dip" },
      { src: "/images/litti-steaming.png", title: "Steaming Hot" },
      { src: "/images/litti-hand-stuffing.png", title: "Hand Stuffing" },
      { src: "/images/litti-traditional.png", title: "Traditional" },
    ],
  },
  {
    direction: "left",
    photos: [
      { src: "/images/litti-ghee-spoon.png", title: "Ghee Spoon" },
      { src: "/images/litti-stuffed.png", title: "Stuffed Litti" },
      { src: "/images/litti-wooden-plate.png", title: "Wooden Plate" },
      { src: "/images/litti-bowl-classic.png", title: "Bowl Classic" },
      { src: "/images/litti-dough-filling.png", title: "Dough Filling" },
      { src: "/images/litti-ghee-drip.png", title: "Ghee Drip" },
    ],
  },
];

function GalleryRow({ row, rowIndex }: { row: typeof galleryRows[0]; rowIndex: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="overflow-hidden w-full">
      <motion.div
        initial={{ x: row.direction === "left" ? "-10%" : "10%" }}
        animate={isInView ? { x: "0%" } : {}}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: rowIndex * 0.2 }}
        className="flex gap-4 overflow-x-auto scrollbar-hide pb-2"
      >
        {row.photos.map((photo, i) => (
          <motion.div
            key={photo.title}
            initial={{
              opacity: 0,
              rotate: row.direction === "left" ? -10 + i * 2 : 10 - i * 2,
            }}
            animate={
              isInView
                ? { opacity: 1, rotate: 0 }
                : {}
            }
            transition={{ duration: 0.8, delay: rowIndex * 0.2 + i * 0.1 }}
            whileHover={{ scale: 1.1, rotate: 0, zIndex: 30 }}
            className="relative shrink-0 w-[250px] sm:w-[300px] md:w-[350px] h-[200px] sm:h-[240px] md:h-[280px] rounded-2xl overflow-hidden group cursor-pointer shadow-xl shadow-black/50"
          >
            <Image
              src={photo.src}
              alt={photo.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
              loading="lazy"
              sizes="350px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/80 to-transparent opacity-50 group-hover:opacity-80 transition-opacity" />
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-cream font-semibold text-sm group-hover:text-golden transition-colors">{photo.title}</p>
            </div>
            <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-golden/30 transition-all duration-500" />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section id="gallery" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <img src="/images/litti-wooden-plate.png" alt="" className="w-full h-full object-cover opacity-[0.06]" />
        <div className="absolute inset-0 bg-[#0B0B0B]/25" />
      </div>

      <div className="max-w-[100vw] mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 px-4"
        >
          <span className="text-golden/60 text-sm tracking-[0.3em] uppercase">
            Heritage Gallery
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            <span className="gradient-text">Photo Gallery</span>
          </h2>
          <p className="text-cream/50 max-w-2xl mx-auto text-lg">
            A cinematic visual journey through Bihar&apos;s culinary heritage
          </p>
        </motion.div>

        {/* Animated Rows */}
        <div className="space-y-6">
          {galleryRows.map((row, i) => (
            <GalleryRow key={i} row={row} rowIndex={i} />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-[#0B0B0B]/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-cream hover:text-golden transition-colors"
          >
            <X size={28} />
          </button>
          <div className="relative max-w-4xl max-h-[80vh] w-full aspect-video">
            <Image src={lightbox} alt="Gallery" fill className="object-contain" />
          </div>
        </motion.div>
      )}
    </section>
  );
}
