"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const homeSections = [
  { name: "About", id: "about", href: "/#about" },
  { name: "Work", id: "work", href: "/#work" },
  { name: "Journey", id: "journey", href: "/#journey" },
  { name: "Toolkit", id: "skills", href: "/#skills" },
  { name: "Awards", id: "awards", href: "/#awards" },
  { name: "Contact", id: "contact", href: "/#contact" },
];

const routeLinks = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
  { name: "Projects", href: "/projects" },
  { name: "About & CV", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (!isHome) return;

      const marker = window.scrollY + window.innerHeight * 0.42;
      let current = "hero";
      for (const sec of homeSections) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= marker) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const items = isHome
    ? homeSections
    : routeLinks.map((r) => ({ ...r, id: r.href }));

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 no-print ${
        scrolled
          ? "bg-[#F6F5F0]/95 backdrop-blur-md border-b border-black/[0.06] py-3"
          : "bg-[#F6F5F0]/80 backdrop-blur-sm py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Editorial Wordmark ANAND• */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF1F26]/50 rounded-md"
          aria-label="Tutipati Anand Kumar Home"
        >
          <span className="font-poster text-2xl sm:text-[1.7rem] tracking-[0.02em] leading-none text-[#0B0D12] transition-colors">
            ANAND
            <span className="text-[#DF1F26]">•</span>
          </span>
        </Link>

        {/* Desktop Minimal Editorial Navigation matching reference video */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1.5"
        >
          {items.map((item) => {
            const active = isHome
              ? activeSection === item.id
              : pathname === item.href;

            const pillClass = `relative px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF1F26]/50 ${
              active
                ? "text-white"
                : "text-[#0B0D12]/75 hover:text-[#DF1F26]"
            }`;

            const pillContent = (
              <>
                {active && (
                  <motion.span
                    layoutId="editorialActiveNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full -z-10 shadow-sm bg-[#DF1F26]"
                  />
                )}
                {item.name}
              </>
            );

            if (isHome) {
              return (
                <a
                  key={item.name}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById(item.id)
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className={pillClass}
                >
                  {pillContent}
                </a>
              );
            }

            return (
              <Link key={item.name} href={item.href} className={pillClass}>
                {pillContent}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2.5 rounded-full backdrop-blur-xl border shadow-sm transition-colors bg-white/95 border-black/10 text-[#0B0D12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF1F26]/50"
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-3 mx-4 rounded-2xl bg-white border border-black/10 shadow-studio-lg p-3"
          >
            <div className="flex flex-col gap-1">
              {items.map((item) => {
                const active = isHome
                  ? activeSection === item.id
                  : pathname === item.href;

                if (isHome) {
                  return (
                    <a
                      key={item.name}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setIsOpen(false);
                        document
                          .getElementById(item.id)
                          ?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between ${
                        active
                          ? "bg-[#DF1F26] text-white"
                          : "text-[#0B0D12]/80 hover:bg-black/5"
                      }`}
                    >
                      <span>{item.name}</span>
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between ${
                      active
                        ? "bg-[#DF1F26] text-white"
                        : "text-[#0B0D12]/80 hover:bg-black/5"
                    }`}
                  >
                    <span>{item.name}</span>
                  </Link>
                );
              })}
              <div className="pt-2 mt-1 border-t border-black/10 flex flex-wrap gap-2 px-1">
                <Link
                  href="/projects"
                  onClick={() => setIsOpen(false)}
                  className="text-xs font-semibold text-[#DF1F26] px-3 py-1.5 rounded-full bg-[#DF1F26]/10"
                >
                  Personal Projects
                </Link>
                <Link
                  href="/about#resume"
                  onClick={() => setIsOpen(false)}
                  className="text-xs font-semibold text-[#0B0D12] px-3 py-1.5 rounded-full bg-black/5"
                >
                  Resume
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
