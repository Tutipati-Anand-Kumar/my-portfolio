"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import DiagonalWipeSlash from "@/components/ui/DiagonalWipeSlash";

const metricTiles = [
  { figure: 1, decimals: 0, suffix: "+", label: "YR PRODUCTION", variant: "solid-red" as const },
  { figure: 12, decimals: 0, suffix: "+", label: "SHIPPED APPS", variant: "light-red" as const },
  { figure: 3, decimals: 0, suffix: "X", label: "PLATFORMS", variant: "light-red" as const },
  { figure: 8.0, decimals: 1, suffix: "", label: "B.TECH CGPA", variant: "dark" as const },
];

const ringCards = [
  {
    num: "01",
    title: "MS Tech Hive — Production",
    sub: "Full Stack Developer · 1 Year",
    featured: true,
  },
  {
    num: "02",
    title: "Azura 2K24 Project Expo",
    sub: "2nd Prize · RK College of Engineering",
    featured: false,
  },
  {
    num: "03",
    title: "Azura 2K24 Treasure Hunt",
    sub: "1st Prize · Problem Solving",
    featured: false,
  },
  {
    num: "04",
    title: "Pratibha Award Recipient",
    sub: "10.0 GPA · Academic Excellence",
    featured: true,
  },
  {
    num: "05",
    title: "NMMS National Merit",
    sub: "National Scholarship Recipient",
    featured: false,
  },
  {
    num: "06",
    title: "QSpiders Full Stack",
    sub: "Python · Django · Web Intensive",
    featured: false,
  },
  {
    num: "07",
    title: "MSCureChain Platform",
    sub: "Web · Mobile · Desktop Healthcare",
    featured: true,
  },
  {
    num: "08",
    title: "MS Billings Suite",
    sub: "Dining · POS · QR Ordering",
    featured: false,
  },
  {
    num: "09",
    title: "YNR Fishes Operations",
    sub: "Retail · Wholesale · Logistics",
    featured: false,
  },
  {
    num: "10",
    title: "VXL IT Solutions",
    sub: "Web Development Internship",
    featured: false,
  },
];

export default function AwardsSection() {
  const angleStep = 360 / ringCards.length;

  return (
    <section
      id="awards"
      className="relative min-h-[100dvh] flex items-start lg:items-center pt-16 pb-[48vh] lg:py-20 bg-[#F6F5F0] overflow-x-clip"
    >
      <DiagonalWipeSlash />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-12 gap-3 lg:gap-8 items-center">
          {/* Left 8 Cols (Desktop) / Top (Mobile): compact 4-across mobile row + 3D ring strictly in upper ~36vh */}
          <div className="lg:col-span-8 relative z-[25] space-y-2.5 sm:space-y-4 lg:space-y-10">
            <div className="space-y-1.5 sm:space-y-4">
              <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#DF1F26]">
                (05) — PROOF OF WORK
              </span>

              {/* 4 High-Contrast Counting Metric Tiles (single row on mobile so bottom stays open for CarriedSubjectLayer) */}
              <div className="grid grid-cols-4 gap-1.5 sm:gap-4 max-w-3xl">
                {metricTiles.map((tile, i) => {
                  const styleClass =
                    tile.variant === "solid-red"
                      ? "bg-[#DF1F26] text-white border-[#DF1F26] shadow-crimson"
                      : tile.variant === "dark"
                      ? "bg-[#14161F] text-white border-[#14161F] shadow-studio"
                      : "bg-white text-[#DF1F26] border-[#DF1F26]/25 shadow-studio";

                  const labelClass =
                    tile.variant === "light-red"
                      ? "text-[#0B0D12]/65"
                      : "text-white/80";

                  return (
                    <motion.div
                      key={tile.label}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.4, delay: i * 0.06 }}
                      className={`rounded-xl sm:rounded-2xl border px-2 py-2 sm:px-5 sm:py-5 ${styleClass}`}
                    >
                      <p className="font-poster text-xl sm:text-5xl leading-none tracking-tight tabular-nums">
                        <AnimatedCounter
                          to={tile.figure}
                          decimals={tile.decimals}
                          suffix={tile.suffix}
                        />
                      </p>
                      <p
                        className={`font-mono text-[7px] sm:text-[10px] font-bold uppercase tracking-wider mt-1 sm:mt-2 leading-tight ${labelClass}`}
                      >
                        {tile.label}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* 3D Hollow Cylindrical Ring Carousel */}
            <div className="pt-0 flex flex-col items-center lg:items-start">
              <div
                className="relative w-full max-w-[660px] h-[110px] sm:h-[220px] lg:h-[270px] flex items-center justify-center overflow-visible"
                style={{ perspective: "1100px" }}
              >
                <div className="scale-[0.44] sm:scale-[0.85] lg:scale-100 origin-center flex items-center justify-center">
                  <div
                    className="ring-3d-carousel relative w-[154px] sm:w-[168px] h-[128px] sm:h-[140px]"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {ringCards.map((card, i) => (
                      <div
                        key={card.num}
                        style={{
                          transform: `rotateY(${i * angleStep}deg) translateZ(248px)`,
                          transformStyle: "preserve-3d",
                        }}
                        className="absolute inset-0"
                      >
                        {/* Opaque Front Card Face */}
                        <div
                          style={{ backfaceVisibility: "hidden" }}
                          className={`absolute inset-0 rounded-xl p-3.5 border shadow-studio flex flex-col justify-between overflow-hidden ${
                            card.featured
                              ? "bg-[#DF1F26] text-white border-[#DF1F26]"
                              : "bg-white text-[#0B0D12] border-black/15"
                          }`}
                        >
                          <div
                            className={`h-1 w-full rounded-full ${
                              card.featured ? "bg-white/40" : "bg-[#DF1F26]"
                            }`}
                          />
                          <div>
                            <span
                              className={`font-mono text-[9px] font-bold block ${
                                card.featured ? "text-white/75" : "text-[#DF1F26]"
                              }`}
                            >
                              {card.num}
                            </span>
                            <p className="font-display text-xs font-extrabold leading-snug mt-0.5">
                              {card.title}
                            </p>
                            <p
                              className={`font-mono text-[9px] mt-1 leading-tight ${
                                card.featured ? "text-white/80" : "text-[#0B0D12]/60"
                              }`}
                            >
                              {card.sub}
                            </p>
                          </div>
                        </div>

                        {/* Clean Opaque Back Face */}
                        <div
                          style={{
                            transform: "rotateY(180deg)",
                            backfaceVisibility: "hidden",
                          }}
                          className={`absolute inset-0 rounded-xl border ${
                            card.featured
                              ? "bg-[#B81920] border-[#A3151B]"
                              : "bg-[#EAE8E1] border-black/10"
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Right 4 Cols reserved for CarriedSubjectLayer (+26vw) */}
          <div className="hidden lg:block lg:col-span-4" />
        </div>
      </div>
    </section>
  );
}
