"use client";

import { motion } from "framer-motion";
import { Heart, ArrowUp } from "lucide-react";
import Link from "next/link";

const sections = [
  { name: "Home", href: "#home" },
  { name: "What is Litti Chokha", href: "#about" },
  { name: "History", href: "#history" },
  { name: "Culture", href: "#culture" },
  { name: "Ingredients", href: "#ingredients" },
  { name: "Preparation", href: "#preparation" },
  { name: "Health Benefits", href: "#health" },
  { name: "Gallery", href: "#gallery" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-golden/10">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0B0B0B]/80" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <span className="font-[family-name:var(--font-playfair)] text-2xl font-bold gradient-text">
                The Soul of Bihar
              </span>
            </Link>
            <p className="text-cream/40 text-sm leading-relaxed">
              A cultural heritage website dedicated to Bihar&apos;s most iconic
              traditional food — Litti Chokha. Celebrating centuries of
              tradition, community, and culinary wisdom.
            </p>
          </div>

          {/* Sections */}
          <div>
            <h4 className="text-cream font-semibold mb-4 text-sm uppercase tracking-wider">
              Explore
            </h4>
            <ul className="space-y-3">
              {sections.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-cream/40 text-sm hover:text-golden transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-cream font-semibold mb-4 text-sm uppercase tracking-wider">
              About This Project
            </h4>
            <p className="text-cream/40 text-sm leading-relaxed">
              This is an educational and cultural heritage website. It is not
              associated with any business, restaurant, or food delivery
              service. Created to preserve and share Bihar&apos;s culinary
              heritage with the world.
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-golden/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-cream/30 text-sm flex items-center gap-1">
            Made with{" "}
            <Heart size={14} className="text-red-500 fill-red-500" /> for
            Bihar&apos;s Heritage
          </p>
          <motion.button
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full border border-golden/20 flex items-center justify-center text-golden hover:bg-golden/10 transition-colors"
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
