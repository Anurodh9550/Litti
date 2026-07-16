"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const bgPhotos = [
  "/images/litti-classic.png",
  "/images/litti-wood-fire.png",
  "/images/litti-ghee-pour.png",
  "/images/litti-sattu-inside.png",
  "/images/litti-village-cooking.png",
  "/images/litti-brass-plate.png",
  "/images/litti-leaf-plate.png",
  "/images/litti-closeup-chokha.png",
  "/images/litti-steaming.png",
  "/images/litti-dip-ghee.png",
  "/images/litti-hand-stuffing.png",
  "/images/litti-traditional.png",
];

export function BackgroundPhotos() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = window.scrollY / scrollHeight;
      const index = Math.min(
        Math.floor(scrollPercent * bgPhotos.length),
        bgPhotos.length - 1
      );
      setCurrentIndex(index);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {bgPhotos.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === currentIndex ? "opacity-20" : "opacity-0"
          }`}
        >
          <Image
            src={src}
            alt=""
            fill
            className="object-cover"
            loading="lazy"
            sizes="100vw"
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-[#0B0B0B]/60" />
    </div>
  );
}
