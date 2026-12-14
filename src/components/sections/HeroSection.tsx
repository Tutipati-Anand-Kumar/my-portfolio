"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, FileText } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";

const brandLetters = "ANAND".split("");

export default function HeroSection() {
  const [revealReady, setRevealReady] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadyPreloaded =
      sessionStorage.getItem("anand_reel_preloaded") === "1";

    if (reducedMotion || alreadyPreloaded) {
      setRevealReady(true);
      return;
    }

    const onDone = () => setRevealReady(true);
    window.addEventListener("anand-preloader-done", onDone);
    const safetyTimer = window.setTimeout(() => setRevealReady(true), 2600);

    return () => {
      window.removeEventListener("anand-preloader-done", onDone);
      window.clearTimeout(safetyTimer);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-start lg:items-center pt-16 sm:pt-20 pb-[44vh] lg:pb-0 overflow-x-clip bg-[#F6F5F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-12 gap-2 lg:gap-8 items-start lg:items-center lg:min-h-[calc(100dvh-5.5rem)]">
          {/* Left Editorial Column (z-[25] above carried portrait) */}
          <div className="lg:col-span-6 space-y-2.5 sm:space-y-4 lg:space-y-6 relative z-[25] pt-2 lg:pt-0">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={revealReady ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="text-xs sm:text-base font-medium text-[#0B0D12]/75 tracking-tight"
              >
                Hi, I&apos;m{" "}
                <span className="font-semibold text-[#0B0D12]">
                  {personalInfo.name}
                </span>{" "}
                —
              </motion.p>
            </div>

            <h1 className="font-poster text-[2.95rem] sm:text-[4.6rem] xl:text-[6rem] uppercase leading-[0.89] tracking-[0.01em]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "108%" }}
                  animate={revealReady ? { y: "0%" } : { y: "108%" }}
                  transition={{
                    duration: 0.68,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block text-[#0B0D12]"
                >
                  FULL-STACK
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "108%" }}
                  animate={revealReady ? { y: "0%" } : { y: "108%" }}
                  transition={{
                    duration: 0.68,
                    delay: 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block text-[#DF1F26]"
                >
                  DEVELOPER.
                </motion.span>
              </span>
            </h1>

            <div className="overflow-hidden">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={revealReady ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.26,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-xs sm:text-[17px] text-[#0B0D12]/70 leading-snug sm:leading-relaxed max-w-md"
              >
                I build fast, reliable products across web, mobile, and desktop using MERN, Python &amp; Django, and modern backends.
              </motion.p>
            </div>

            {/* Primary Pill CTAs */}
            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={revealReady ? { y: 0, opacity: 1 } : { y: 18, opacity: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-0.5"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-full bg-[#DF1F26] text-white font-semibold text-xs sm:text-sm shadow-crimson hover:bg-[#c5171e] active:scale-[0.98] transition-all"
              >
                See my work
                <ArrowDown size={14} />
              </a>

              <Link
                href="/about#resume"
                className="studio-btn-secondary !px-4 sm:!px-6 !py-2.5 sm:!py-3.5 !text-xs sm:!text-sm"
              >
                <FileText size={14} className="text-[#DF1F26]" />
                Download resume
              </Link>
            </motion.div>
          </div>

          {/* Right column spacer for desktop CarriedSubjectLayer */}
          <div className="hidden lg:block lg:col-span-6 lg:min-h-[calc(100dvh-5.5rem)]" />
        </div>
      </div>

      {/* Section-anchored ANAND backdrop (scrolls naturally with Hero at z-[5], behind CarriedSubjectLayer z-[15]) */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute left-1/2 -translate-x-1/2 bottom-[8%] z-[5] w-max px-4 py-2 flex justify-center pointer-events-none select-none overflow-hidden"
      >
        <span className="inline-flex font-poster text-[clamp(6.8rem,26vw,9.8rem)] sm:text-[10.8rem] tracking-[0.02em] leading-[0.84] text-[#DF1F26] uppercase whitespace-nowrap">
          {brandLetters.map((char, idx) => (
            <motion.span
              key={`m-${char}-${idx}`}
              initial={{ y: "105%", opacity: 0 }}
              animate={
                revealReady ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }
              }
              transition={{
                duration: 0.62,
                delay: 0.08 + idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </span>
      </div>

      <div
        aria-hidden="true"
        className="hidden lg:flex absolute left-[72%] -translate-x-1/2 top-[11%] z-[5] w-max px-4 py-2 justify-center pointer-events-none select-none overflow-hidden"
      >
        <span className="inline-flex font-poster text-[clamp(8.5rem,11.5vw,13.5rem)] tracking-[0.02em] leading-[0.84] text-[#DF1F26] uppercase whitespace-nowrap">
          {brandLetters.map((char, idx) => (
            <motion.span
              key={`d-${char}-${idx}`}
              initial={{ y: "105%", opacity: 0 }}
              animate={
                revealReady ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }
              }
              transition={{
                duration: 0.62,
                delay: 0.08 + idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </span>
      </div>
    </section>
  );
}
