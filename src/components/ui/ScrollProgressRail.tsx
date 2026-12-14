"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgressRail({
  sections = [
    { id: "hero", label: "Intro" },
    { id: "about", label: "About" },
    { id: "work", label: "Work" },
    { id: "journey", label: "Journey" },
    { id: "skills", label: "Toolkit" },
    { id: "awards", label: "Awards" },
    { id: "contact", label: "Contact" },
  ],
}: {
  sections?: Array<{ id: string; label: string }>;
}) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState(sections[0]?.id ?? "hero");

  useEffect(() => {
    const handleScroll = () => {
      const midpoint = window.scrollY + window.innerHeight * 0.4;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= midpoint) {
          setActiveId(sections[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] origin-left bg-[#DF1F26] z-[60] pointer-events-none no-print"
      />

      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden 2xl:flex flex-col items-end gap-2 no-print">
        <div className="px-1.5 py-2.5 rounded-full bg-white/90 backdrop-blur-xl border border-black/10 shadow-sm flex flex-col gap-2.5">
          {sections.map((sec) => {
            const isActive = activeId === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="group flex items-center justify-end gap-2"
                aria-label={`Jump to ${sec.label}`}
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-1.5 h-5 bg-[#DF1F26]"
                      : "w-1.5 h-1.5 bg-slate-300 group-hover:bg-[#DF1F26]/60"
                  }`}
                />
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
}
