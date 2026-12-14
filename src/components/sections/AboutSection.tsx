"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const aboutStats = [
  { to: 1, suffix: " YR", label: "MS Tech Hive", crimson: false, decimals: 0 },
  { to: 12, suffix: "+", label: "Domain Apps", crimson: true, decimals: 0 },
  { to: 8.0, suffix: "", label: "B.Tech ECE CGPA", crimson: false, decimals: 1 },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-[96dvh] lg:min-h-[100dvh] flex items-start lg:items-center pt-16 pb-[45vh] lg:py-0 overflow-x-clip bg-[#F6F5F0]"
    >
      {/* Rich Warm Coral/Peach Radial Spotlight matching Reference Video 00:03–00:04 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(62% 72% at 26% 52%, rgba(223, 31, 38, 0.24) 0%, rgba(245, 158, 11, 0.12) 40%, rgba(246, 245, 240, 0) 76%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Desktop Left Space reserved for CarriedSubjectLayer (seated pose) */}
          <div className="hidden lg:block lg:col-span-5" />

          {/* Right (Desktop) / Top (Mobile) Editorial Statement + High-Contrast Counting Stats (z-[25]) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 relative z-[25] space-y-5 lg:space-y-10"
          >
            <div className="space-y-2.5 sm:space-y-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#DF1F26]">
                (01) — ABOUT ME
              </span>

              <h2 className="font-display text-[1.28rem] sm:text-3xl lg:text-[2.35rem] font-bold tracking-[-0.02em] text-[#0B0D12] leading-[1.24]">
                <span>Full Stack Developer who loves{" "}</span>
                <span className="text-[#DF1F26]">shipping</span>
                <span>. I turn messy workflows into{" "}</span>
                <span className="text-[#DF1F26]">products</span>
                <span>
                  {" "}
                  people actually use — designing clean APIs, multi-platform
                  apps, and{" "}
                </span>
                <span className="text-[#DF1F26]">AI</span>
                <span> features that feel effortless.</span>
              </h2>
            </div>

            {/* High-Contrast Counting Stats Row matching Reference Video 00:04 */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-1 sm:pt-4">
              {aboutStats.map((stat) => (
                <div key={stat.label}>
                  <p
                    className={`font-poster text-3xl sm:text-5xl lg:text-[3.5rem] leading-none tabular-nums ${
                      stat.crimson ? "text-[#DF1F26]" : "text-[#0B0D12]"
                    }`}
                  >
                    <AnimatedCounter
                      to={stat.to}
                      decimals={stat.decimals}
                      suffix={stat.suffix}
                    />
                  </p>
                  <p className="font-mono text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-[#0B0D12]/60 mt-1 sm:mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
