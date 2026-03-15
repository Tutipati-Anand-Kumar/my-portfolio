"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  // { name: "Expertise", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!mounted) return null;

  return (
    <nav className="fixed w-full z-50 pt-2 md:pt-6 px-1 md:px-6 pointer-events-none">
      <div className="container mx-auto flex justify-center md:justify-start">
        <div className={`capsule-nav pointer-events-auto transition-all duration-300 w-fit ${scrolled ? "px-12 py-4 scale-105" : ""}`}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="branding-text text-xl md:text-2xl text-white cursor-pointer md:mr-12"
          >
            ANAND
          </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 border-l border-white/20 pl-8">
          {navLinks.map((link, idx) => (
            <div key={link.name} className="flex items-center gap-6">
              <a
                href={link.href}
                className="font-medium hover:text-blue-400 transition-colors text-white text-sm tracking-widest whitespace-nowrap uppercase"
              >
                {link.name}
              </a>
              {idx < navLinks.length - 1 && <span className="text-white/20 text-xs">|</span>}
            </div>
          ))}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center ml-auto">
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-white">
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        </div>
      </div>
 
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -20, x: "-50%" }}
            className="absolute top-20 left-1/2 w-[180px] glass md:hidden rounded-2xl overflow-hidden shadow-2xl z-50 translate-x-[-50%]"
          >
            <div className="flex flex-col p-4 gap-4 text-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-xs font-bold text-white tracking-widest uppercase hover:text-blue-400"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
