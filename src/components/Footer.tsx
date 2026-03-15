"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Instagram, ChevronUp } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  const socials = [
    { icon: <Github size={16} />, href: "https://github.com/Tutipati-Anand-Kumar", label: "GitHub" },
    { icon: <Linkedin size={16} />, href: "https://www.linkedin.com/in/anand-kumar-tutipati-b16796371/", label: "LinkedIn" },
    { icon: <Twitter size={16} />, href: "https://x.com/anandk85260", label: "Twitter" },
    { icon: <Instagram size={16} />, href: "https://www.instagram.com/anand_killar__14386", label: "Instagram" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative h-20 bg-[#0a0f1e] overflow-hidden flex items-center">
      {/* Decorative Top Border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-center md:justify-between gap-4 h-full">
        {/* Logo/Name - Compact */}
        <div className="flex items-center gap-4 order-2 md:order-1">
          <h2 className="text-sm font-black uppercase tracking-[0.3em] bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 hidden lg:block">
            ANAND
          </h2>
          <p className="text-slate-400 text-[10px] font-medium md:border-l md:border-white/10 md:pl-4 py-1">
            &copy; {currentYear} <span className="text-white font-bold">Tutipati Anand Kumar</span>
          </p>
        </div>

        {/* Social Links - Truly Centered */}
        <div className="flex gap-3 order-1 md:order-2 md:absolute md:left-1/2 md:-translate-x-1/2">
          {socials.map((social, idx) => (
            <a
              key={idx}
              href= {social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-blue-400 hover:bg-white/10 transition-all hover:-translate-y-1"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Empty div to balance space on md screens if needed, or just let justice prevail */}
        <div className="hidden md:block w-32 order-3" />
      </div>

      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[400px] h-[100px] bg-blue-600/5 blur-[50px] rounded-full pointer-events-none" />
    </footer>
  );
}
