"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "History", href: "#history" },
  { name: "Culture", href: "#culture" },
  { name: "Ingredients", href: "#ingredients" },
  { name: "Preparation", href: "#preparation" },
  { name: "Health", href: "#health" },
  { name: "Gallery", href: "#gallery" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
    const sections = navLinks.map((l) => l.href.replace("#", ""));
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i]);
      if (el && el.getBoundingClientRect().top <= 150) {
        setActiveSection(sections[i]);
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0B0B0B]/95 backdrop-blur-xl shadow-lg shadow-black/30 border-b border-golden/10"
          : "bg-transparent"
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
        <div className="flex items-center justify-between h-14 sm:h-16 md:h-[68px]">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 shrink-0">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-golden to-orange flex items-center justify-center shadow-md shadow-golden/20">
              <span className="text-[#0B0B0B] font-bold text-[10px] sm:text-xs font-[family-name:var(--font-playfair)]">L</span>
            </div>
            <span className="font-[family-name:var(--font-playfair)] text-xs sm:text-sm md:text-base font-bold gradient-text whitespace-nowrap">
              The Soul of Bihar
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-0.5 lg:gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-2 lg:px-3 py-1.5 rounded-md text-[11px] lg:text-xs font-medium tracking-wide transition-all duration-200 hover:bg-white/5 ${
                    isActive ? "text-golden" : "text-cream/60 hover:text-cream"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeTab"
                      className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-3 lg:w-4 h-[2px] bg-golden rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="md:hidden w-9 h-9 rounded-lg bg-white/5 border border-golden/20 flex items-center justify-center text-golden active:scale-90 transition-transform"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-0 top-14 sm:top-16 bg-[#0B0B0B]/98 backdrop-blur-xl z-40"
          >
            <motion.nav
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col px-6 py-8 gap-2 h-full"
            >
              {navLinks.map((link, i) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all active:scale-[0.98] ${
                      isActive
                        ? "bg-gradient-to-r from-golden/15 to-orange/10 border border-golden/25 text-golden"
                        : "text-cream/60 hover:text-cream hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full transition-colors ${isActive ? "bg-golden shadow-md shadow-golden/40" : "bg-cream/20"}`} />
                    <span className="text-base font-medium">{link.name}</span>
                    {isActive && (
                      <span className="ml-auto text-[10px] text-golden/50 uppercase tracking-wider">Active</span>
                    )}
                  </motion.a>
                );
              })}

              <div className="mt-auto pb-8 pt-6 border-t border-golden/10">
                <p className="text-cream/20 text-[10px] text-center tracking-widest uppercase">
                  Litti Chokha — Cultural Heritage
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
