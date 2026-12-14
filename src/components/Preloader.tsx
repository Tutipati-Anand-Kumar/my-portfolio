"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const CRITICAL_PRELOAD_COUNT = 14;

export default function Preloader() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"counting" | "slit" | "done">("counting");
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const alreadySeen =
      typeof window !== "undefined" &&
      sessionStorage.getItem("anand_reel_preloaded") === "1";

    if (reducedMotion || alreadySeen || pathname !== "/") {
      setPhase("done");
      return;
    }

    document.body.style.overflow = "hidden";

    const preloadUrls = [
      "/assets/keyframes/hero-cutout.webp",
      "/assets/keyframes/about-cutout.webp",
      "/assets/keyframes/orbit-cutout.webp",
      "/assets/keyframes/outro-cutout.webp",
      ...Array.from({ length: CRITICAL_PRELOAD_COUNT }, (_, i) => {
        const num = String(i + 1).padStart(4, "0");
        return `/frames/frame_${num}.webp`;
      }),
    ];

    let loaded = 0;
    const total = preloadUrls.length;
    preloadUrls.forEach((src) => {
      const img = new window.Image();
      img.onload = img.onerror = () => {
        loaded += 1;
      };
      img.src = src;
    });

    const startTime = performance.now();
    const minDuration = 1050;
    const maxDuration = 2000;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const timeRatio = Math.min(1, elapsed / minDuration);
      const assetRatio = loaded / Math.max(1, total);
      const blended = Math.min(1, timeRatio * 0.72 + assetRatio * 0.28);
      const forceComplete = elapsed >= maxDuration;
      const nextVal = forceComplete ? 100 : Math.min(99, Math.round(blended * 100));

      setPercent((prev) => Math.max(prev, nextVal));

      if ((timeRatio >= 1 && assetRatio >= 0.85) || forceComplete) {
        setPercent(100);
        setTimeout(() => {
          setPhase("slit");
          sessionStorage.setItem("anand_reel_preloaded", "1");
        }, 220);
        setTimeout(() => {
          setPhase("done");
          document.body.style.overflow = "";
          window.dispatchEvent(new CustomEvent("anand-preloader-done"));
        }, 880);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = "";
    };
  }, [pathname]);

  if (phase === "done") return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[9999] overflow-hidden select-none no-print pointer-events-none"
        aria-hidden="true"
      >
        {/* Top Solid Opaque Crimson Curtain */}
        <motion.div
          initial={{ y: "0%" }}
          animate={{ y: phase === "slit" ? "-100%" : "0%" }}
          transition={{ duration: 0.58, delay: 0.08, ease: [0.77, 0, 0.175, 1] }}
          className="absolute inset-x-0 top-0 h-1/2 bg-[#DF1F26] flex flex-col items-center justify-start pt-10 px-6 text-white"
        >
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: phase === "slit" ? 0 : 0.9, y: 0 }}
            transition={{ duration: 0.25 }}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-white/85 whitespace-nowrap"
          >
            PORTFOLIO 2026 • ANAND
          </motion.p>
        </motion.div>

        {/* Bottom Solid Opaque Crimson Curtain */}
        <motion.div
          initial={{ y: "0%" }}
          animate={{ y: phase === "slit" ? "100%" : "0%" }}
          transition={{ duration: 0.58, delay: 0.08, ease: [0.77, 0, 0.175, 1] }}
          className="absolute inset-x-0 bottom-0 h-1/2 bg-[#DF1F26] flex flex-col items-center justify-end pb-10 px-6 text-white"
        >
          <motion.div
            animate={{ opacity: phase === "slit" ? 0 : 1 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-center gap-3 w-64"
          >
            <div className="w-full h-[2px] bg-white/25 overflow-hidden rounded-full">
              <div
                className="h-full bg-white transition-all duration-100 ease-out"
                style={{ width: `${percent}%` }}
              />
            </div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white/85 whitespace-nowrap">
              LOADING FRAMES OF MOTION
            </p>
          </motion.div>
        </motion.div>

        {/* Center Numeric Counter -> Contracts to White Ring Dot matching Video 00:00 */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={
              phase === "slit"
                ? { scale: 0.16, opacity: 0 }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.22, ease: [0.76, 0, 0.24, 1] }}
            className="font-poster text-[6.5rem] sm:text-[9rem] leading-none tracking-tight text-white tabular-nums"
          >
            {percent}
          </motion.div>

          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={
              phase === "slit"
                ? { scale: [0.6, 1.15, 0], opacity: [0, 1, 0] }
                : { scale: 0, opacity: 0 }
            }
            transition={{ duration: 0.34, ease: "easeOut" }}
            className="absolute h-4 w-4 rounded-full border-2 border-white"
          />
        </div>
      </div>
    </AnimatePresence>
  );
}
