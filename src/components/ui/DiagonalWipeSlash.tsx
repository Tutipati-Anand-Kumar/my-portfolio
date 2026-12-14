"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Scroll-driven diagonal crimson slash wipe matching reference video transitions (00:08, 00:12).
 */
export default function DiagonalWipeSlash() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 25%"],
  });

  const slashX = useTransform(scrollYProgress, [0, 0.5, 1], ["-25%", "45%", "115%"]);
  const slashOpacity = useTransform(scrollYProgress, [0, 0.2, 0.85, 1], [0, 0.95, 0.95, 0]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-full overflow-hidden z-[28]"
    >
      <motion.div
        style={{ x: slashX, opacity: slashOpacity }}
        className="absolute -top-16 bottom-[-4rem] left-0 w-[2px] bg-[#DF1F26] shadow-[0_0_18px_rgba(223,31,38,0.45)] rotate-[14deg] origin-center"
      />
    </div>
  );
}
