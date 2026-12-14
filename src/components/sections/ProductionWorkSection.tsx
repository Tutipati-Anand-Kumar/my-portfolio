"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { productionProducts } from "@/data/portfolioData";
import { ProductionDevicePreview } from "@/components/ui/ProductMockupFrame";
import AlphaKeyedVideoCanvas from "@/components/ui/AlphaKeyedVideoCanvas";

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smoothstep(t: number) {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

/**
 * Dwell steadily on each card, then glide cleanly between cards as you scroll.
 */
function computeDeckProgress(scrollRatio: number, total: number) {
  if (total <= 1) return 0;
  const maxIdx = total - 1;
  const u = clamp(scrollRatio, 0, 1) * maxIdx;
  const seg = Math.min(maxIdx - 1, Math.floor(u));
  const f = u - seg;
  const glide = f <= 0.4 ? 0 : f >= 0.64 ? 1 : smoothstep((f - 0.4) / 0.24);
  return seg + glide;
}

const conciseDeckSummaries: Record<string, string> = {
  mscurechain:
    "All-in-one hospital platform across web, mobile, and desktop for check-in, doctor visits, labs, pharmacy, and billing.",
  "mscurechain-patient":
    "Patient mobile companion for QR appointment booking, live queue tokens, family reports, prescriptions, and SOS support.",
  "ms-billings":
    "Complete restaurant POS and billing platform supporting counter checkout, table service, QR ordering, and kitchen sync.",
  "ynr-fishes":
    "End-to-end retail and wholesale operations platform covering live orders, stock monitoring, ledgers, and fleet dispatch.",
  "ms-tech-hive":
    "Company web portal and team workspace for careers, invoicing, and payroll—plus 7 tailored local business billing apps.",
};

export default function ProductionWorkSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const targetPosRef = useRef(0);
  const smoothedPosRef = useRef(0);
  const targetEnterRef = useRef(standalone ? 1 : 0);
  const smoothedEnterRef = useRef(standalone ? 0.85 : 0);
  const rafDamperRef = useRef(0);

  const [deckPos, setDeckPos] = useState(0);
  const [enterProgress, setEnterProgress] = useState(standalone ? 1 : 0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const total = productionProducts.length;
  const clampedActive = clamp(Math.round(deckPos), 0, total - 1);
  const activeProduct = productionProducts[clampedActive] ?? productionProducts[0];

  const startDamper = useCallback(() => {
    if (rafDamperRef.current) return;
    const step = () => {
      const targetDeck = targetPosRef.current;
      const targetEnter = targetEnterRef.current;
      const nextDeck = lerp(smoothedPosRef.current, targetDeck, 0.11);
      const nextEnter = lerp(smoothedEnterRef.current, targetEnter, 0.11);
      const deckSettled = Math.abs(targetDeck - nextDeck) < 0.0008;
      const enterSettled = Math.abs(targetEnter - nextEnter) < 0.0008;

      if (deckSettled && enterSettled) {
        smoothedPosRef.current = targetDeck;
        smoothedEnterRef.current = targetEnter;
        setDeckPos(targetDeck);
        setEnterProgress(targetEnter);
        rafDamperRef.current = 0;
        return;
      }

      smoothedPosRef.current = deckSettled ? targetDeck : nextDeck;
      smoothedEnterRef.current = enterSettled ? targetEnter : nextEnter;
      setDeckPos(smoothedPosRef.current);
      setEnterProgress(smoothedEnterRef.current);
      rafDamperRef.current = requestAnimationFrame(step);
    };
    rafDamperRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    if (standalone) {
      targetPosRef.current = activeIndex;
      targetEnterRef.current = 1;
      startDamper();
    }
  }, [activeIndex, standalone, startDamper]);

  useEffect(() => {
    const updateViewport = () => setIsMobile(window.innerWidth < 768);
    updateViewport();

    if (standalone) {
      window.addEventListener("resize", updateViewport);
      return () => {
        cancelAnimationFrame(rafDamperRef.current);
        rafDamperRef.current = 0;
        window.removeEventListener("resize", updateViewport);
      };
    }

    let scrollRaf = 0;
    const syncScroll = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // Large-scale spring pop-up entrance right as #work enters active viewport
      const nextEnter = reducedMotion
        ? 1
        : clamp((vh * 0.44 - rect.top) / Math.max(1, vh * 0.47), 0, 1);

      const maxTravel = Math.max(1, el.offsetHeight - vh);
      const progress = clamp(-rect.top / maxTravel, 0, 1);
      const nextPos = computeDeckProgress(progress, total);

      if (reducedMotion) {
        smoothedPosRef.current = nextPos;
        smoothedEnterRef.current = 1;
        setDeckPos(nextPos);
        setEnterProgress(1);
      } else {
        targetPosRef.current = nextPos;
        targetEnterRef.current = nextEnter;
        startDamper();
      }

      const nextIdx = clamp(Math.round(nextPos), 0, total - 1);
      setActiveIndex((prev) => (prev !== nextIdx ? nextIdx : prev));
    };

    const onScroll = () => {
      cancelAnimationFrame(scrollRaf);
      scrollRaf = requestAnimationFrame(syncScroll);
    };

    const onResize = () => {
      updateViewport();
      onScroll();
    };

    syncScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(scrollRaf);
      cancelAnimationFrame(rafDamperRef.current);
      rafDamperRef.current = 0;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [standalone, total]);

  const jumpToProject = (idx: number) => {
    const clamped = (idx + total) % total;
    const el = sectionRef.current;
    if (!standalone && el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const maxTravel = Math.max(1, el.offsetHeight - window.innerHeight);
      const uTarget = clamped === total - 1 ? total - 1 : clamped + 0.12;
      const targetY = top + (uTarget / Math.max(1, total - 1)) * maxTravel;
      window.scrollTo({ top: targetY, behavior: "smooth" });
      return;
    }
    setActiveIndex(clamped);
  };

  const barPercent = clamp(
    (1 / total + (deckPos / Math.max(1, total - 1)) * ((total - 1) / total)) * 100,
    20,
    100
  );

  return (
    <section
      ref={sectionRef}
      id="work"
      className={`relative bg-[#F6F5F0] overflow-x-clip ${
        standalone ? "py-14" : "h-[300vh] lg:h-[340vh]"
      }`}
    >
      <div
        className={`${
          standalone
            ? ""
            : "sticky top-0 z-[25] min-h-[100dvh] flex items-start lg:items-center pt-16 pb-[26vh] lg:py-0"
        } w-full`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full space-y-2.5 sm:space-y-4 lg:pt-6 min-w-0">
          {/* Calm Editorial Header Matching Reference */}
          <div className="relative z-[30] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#DF1F26]">
                (02) — SELECTED WORK
              </span>
              <div className="flex items-baseline gap-1">
                <span className="font-poster text-2xl sm:text-5xl text-[#0B0D12] leading-none tabular-nums">
                  {activeProduct.number}
                </span>
                <span className="font-mono text-[11px] sm:text-xs font-bold text-[#0B0D12]/40">
                  / 0{total}
                </span>
              </div>
              <div className="hidden sm:block h-[2px] w-28 lg:w-44 bg-black/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#DF1F26] rounded-full"
                  style={{ width: `${barPercent}%` }}
                />
              </div>
            </div>

            {!standalone && (
              <Link
                href="/projects"
                className="inline-flex items-center gap-1 text-[10.5px] sm:text-xs font-semibold text-[#0B0D12]/60 hover:text-[#DF1F26] transition-colors shrink-0"
              >
                <Layers size={11} /> Personal Builds <ArrowUpRight size={11} />
              </Link>
            )}
          </div>

          {/* Large-Scale 3D Pop-Up Stacked Deck Beside Typing Subject */}
          <div className="grid lg:grid-cols-12 gap-4 lg:gap-6 items-center min-w-0">
            <div className="lg:col-span-7 relative z-[25] w-full min-w-0 pt-3 sm:pt-6">
              <div
                className="relative w-full max-w-[770px] will-change-transform"
                style={{
                  height: isMobile ? "318px" : "455px",
                  perspective: "1400px",
                  opacity: clamp(enterProgress * 1.9, 0, 1),
                  transform: `translate3d(0, ${(1 - smoothstep(enterProgress)) * (isMobile ? 64 : 110) - Math.sin(enterProgress * Math.PI) * 6}px, 0) scale(${
                    0.56 + 0.44 * smoothstep(enterProgress) + Math.sin(enterProgress * Math.PI) * 0.05
                  })`,
                  transformOrigin: "center center",
                }}
              >
                {productionProducts.map((product, idx) => {
                  const delta = idx - deckPos;
                  let y = 0;
                  let scale = 1;
                  let opacity = 1;
                  let contentOpacity = 1;
                  let rotateX = 0;
                  let isFront = false;
                  let pointerEvents: "auto" | "none" = "none";

                  if (delta <= 0) {
                    const depth = -delta;
                    if (depth > 2.35) {
                      y = -(isMobile ? 18 : 30);
                      scale = 0.85;
                      opacity = 0;
                      contentOpacity = 0;
                      rotateX = -2.5;
                    } else {
                      const d = Math.min(depth, 2.35);
                      y = -d * (isMobile ? 8 : 14);
                      scale = 1 - d * 0.045;
                      rotateX = -d * 1.4;
                      opacity =
                        depth <= 1.6
                          ? 1 - depth * 0.1
                          : clamp(0.84 * (1 - (depth - 1.6) / 0.75), 0, 0.84);
                      contentOpacity = clamp(1 - depth * 1.65, 0, 1);
                      isFront = depth < 0.25;
                      pointerEvents = depth < 0.35 ? "auto" : "none";
                    }
                  } else {
                    if (delta >= 0.94) {
                      y = isMobile ? 64 : 116;
                      scale = 0.58;
                      opacity = 0;
                      contentOpacity = 0;
                      rotateX = 7;
                    } else {
                      const rise = clamp(1 - delta / 0.94, 0, 1);
                      const eased = smoothstep(rise);
                      y = (1 - eased) * (isMobile ? 64 : 116) - Math.sin(rise * Math.PI) * 6;
                      scale = 0.58 + 0.42 * eased + Math.sin(rise * Math.PI) * 0.045;
                      rotateX = (1 - eased) * 7;
                      opacity = clamp(rise * 2.2, 0, 1);
                      contentOpacity = clamp(rise * 1.7, 0, 1);
                      isFront = delta < 0.25;
                      pointerEvents = delta < 0.35 ? "auto" : "none";
                    }
                  }

                  const summaryText = conciseDeckSummaries[product.id] ?? product.summary;

                  return (
                    <div
                      key={product.id}
                      style={{
                        zIndex: 10 + idx,
                        opacity,
                        pointerEvents,
                        transform: `translate3d(0, ${y}px, 0) scale(${scale}) rotateX(${rotateX}deg)`,
                        transformOrigin: delta <= 0 ? "top center" : "center center",
                        backgroundColor: isFront
                          ? "rgba(255, 255, 255, 0.97)"
                          : "rgba(229, 226, 217, 0.95)",
                        boxShadow: isFront
                          ? "0 24px 58px -16px rgba(11, 13, 18, 0.15)"
                          : "0 10px 26px -14px rgba(11, 13, 18, 0.12)",
                      }}
                      className="absolute inset-0 rounded-2xl sm:rounded-[28px] backdrop-blur-md border border-black/[0.11] p-3 sm:p-5 lg:p-6 overflow-hidden will-change-transform"
                    >
                      {product.mockupType === "patient-app" ? (
                        <div
                          style={{ opacity: contentOpacity }}
                          className="flex items-center justify-between gap-3 sm:gap-6 h-full min-w-0"
                        >
                          {/* Left Editorial Copy + Key Highlights for Tall Portrait App */}
                          <div className="flex-1 flex flex-col justify-between h-full min-w-0 py-0.5">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="font-mono text-[10px] sm:text-[11px] font-bold text-[#DF1F26]/85 shrink-0">
                                {product.number}
                              </span>
                              <span className="font-mono text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0B0D12]/40 truncate">
                                {product.category}
                              </span>
                              <div className="hidden sm:flex items-center gap-1 ml-1">
                                {product.platforms.map((platform) => (
                                  <span
                                    key={platform}
                                    className="px-2 py-0.5 rounded bg-black/[0.045] text-[9.5px] font-medium text-[#0B0D12]/60"
                                  >
                                    {platform}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="my-auto space-y-2 sm:space-y-3 py-1 min-w-0">
                              <h2 className="font-poster text-xl sm:text-3xl lg:text-[2.35rem] uppercase tracking-tight text-[#0B0D12] leading-[0.94]">
                                {product.name}
                              </h2>

                              <p className="text-[10.5px] sm:text-[13px] text-[#0B0D12]/68 leading-[1.35] sm:leading-relaxed max-w-[420px]">
                                {summaryText}
                              </p>

                              <ul className="hidden sm:space-y-1.5 sm:block pt-0.5">
                                {product.userHighlights.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2 text-[11.5px] text-[#0B0D12]/72 leading-snug"
                                  >
                                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#DF1F26] shrink-0" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex items-center justify-between pt-1">
                              <Link
                                href="/work"
                                className="inline-flex items-center gap-1 text-[10.5px] sm:text-xs font-bold text-[#DF1F26] hover:underline"
                              >
                                Case Overview <ArrowUpRight size={11} />
                              </Link>

                              <div className="flex items-center gap-0.5 opacity-60 hover:opacity-100 transition-opacity">
                                <button
                                  type="button"
                                  onClick={() => jumpToProject(idx - 1)}
                                  aria-label="Previous product"
                                  className="p-1 rounded-full text-[#0B0D12]/70 hover:text-[#DF1F26] transition-colors"
                                >
                                  <ArrowLeft size={13} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => jumpToProject(idx + 1)}
                                  aria-label="Next product"
                                  className="p-1 rounded-full text-[#0B0D12]/70 hover:text-[#DF1F26] transition-colors"
                                >
                                  <ArrowRight size={13} />
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Right Full-Height Portrait App Screen (Journey Glass Style) */}
                          <div className="shrink-0 flex items-center justify-center">
                            <ProductionDevicePreview product={product} />
                          </div>
                        </div>
                      ) : (
                        <div
                          style={{ opacity: contentOpacity }}
                          className="flex flex-col justify-between gap-2 sm:gap-3 h-full min-w-0"
                        >
                          {/* Compact Top Editorial Header (Eliminates Wasted Space) */}
                          <div className="space-y-1 sm:space-y-1.5 shrink-0 min-w-0">
                            <div className="flex items-center justify-between gap-2 min-w-0">
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="font-mono text-[10px] sm:text-[11px] font-bold text-[#DF1F26]/85 shrink-0">
                                  {product.number}
                                </span>
                                <span className="font-mono text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0B0D12]/40 truncate">
                                  {product.category}
                                </span>
                                <div className="hidden md:flex items-center gap-1 ml-1">
                                  {product.platforms.map((platform) => (
                                    <span
                                      key={platform}
                                      className="px-2 py-0.5 rounded bg-black/[0.045] text-[9.5px] font-medium text-[#0B0D12]/60"
                                    >
                                      {platform}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                                {product.liveUrl ? (
                                  <a
                                    href={product.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[10.5px] sm:text-xs font-bold text-[#DF1F26] hover:underline"
                                  >
                                    Visit Live <ExternalLink size={11} />
                                  </a>
                                ) : (
                                  <Link
                                    href="/work"
                                    className="inline-flex items-center gap-1 text-[10.5px] sm:text-xs font-bold text-[#DF1F26] hover:underline"
                                  >
                                    Case Overview <ArrowUpRight size={11} />
                                  </Link>
                                )}

                                <div className="flex items-center gap-0.5 opacity-60 hover:opacity-100 transition-opacity">
                                  <button
                                    type="button"
                                    onClick={() => jumpToProject(idx - 1)}
                                    aria-label="Previous product"
                                    className="p-1 rounded-full text-[#0B0D12]/70 hover:text-[#DF1F26] transition-colors"
                                  >
                                    <ArrowLeft size={13} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => jumpToProject(idx + 1)}
                                    aria-label="Next product"
                                    className="p-1 rounded-full text-[#0B0D12]/70 hover:text-[#DF1F26] transition-colors"
                                  >
                                    <ArrowRight size={13} />
                                  </button>
                                </div>
                              </div>
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1 sm:gap-4 min-w-0">
                              <h2 className="font-poster text-xl sm:text-3xl lg:text-[2.15rem] uppercase tracking-tight text-[#0B0D12] leading-[0.94] shrink-0">
                                {product.name}
                              </h2>

                              <p className="text-[10.5px] sm:text-[12px] text-[#0B0D12]/66 leading-[1.3] sm:leading-snug line-clamp-2 min-w-0 sm:max-w-[420px] sm:text-right">
                                {summaryText}
                              </p>
                            </div>
                          </div>

                          {/* Large Full-Width Journey-Style Fanned Photo Showcase */}
                          <div className="flex-1 min-h-0 flex items-center justify-center w-full min-w-0 pb-1">
                            <ProductionDevicePreview product={product} />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Space reserved on Home for CarriedSubjectLayer (desktop & mobile); inline video ONLY on standalone /work */}
            {standalone && (
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[440px] aspect-[16/10] flex items-end justify-center overflow-hidden">
                  <AlphaKeyedVideoCanvas
                    src="/assets/video/work-typing.mp4"
                    poster="/assets/keyframes/work-typing-poster.webp"
                    active
                  />
                </div>
              </div>
            )}
          </div>

          {/* Full grid shown ONLY on standalone /work route */}
          {standalone && (
            <div className="relative z-[25] grid md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
              {productionProducts.map((product) => (
                <div
                  key={product.id}
                  className="rounded-2xl bg-white border border-black/10 p-6 shadow-studio-card space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#DF1F26]">
                      {product.number} · {product.category}
                    </span>
                    {product.liveUrl && (
                      <a
                        href={product.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#0B0D12]/60 hover:text-[#DF1F26] inline-flex items-center gap-1"
                      >
                        Live <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                  <div>
                    <h3 className="font-poster text-2xl uppercase text-[#0B0D12]">
                      {product.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#DF1F26]">
                      {product.headline}
                    </p>
                  </div>
                  <p className="text-xs text-[#0B0D12]/70 leading-relaxed">
                    {product.summary}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
