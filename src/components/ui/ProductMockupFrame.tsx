"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Expand,
  FileText,
  QrCode,
  ShieldAlert,
  Terminal,
} from "lucide-react";
import type { ProductionProduct } from "@/data/portfolioData";
import GlassPhotoLightbox from "@/components/ui/GlassPhotoLightbox";

export function ImageCarousel({
  images,
  alt,
  aspectClass = "aspect-video",
  variant = "default",
  containerStyle,
  naturalSize = false,
  portrait = false,
}: {
  images: string[];
  alt: string;
  aspectClass?: string;
  variant?: "default" | "crimson";
  containerStyle?: React.CSSProperties;
  naturalSize?: boolean;
  portrait?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    images.forEach((src) => {
      const preload = new window.Image();
      preload.src = src;
    });
  }, [images]);

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((i) => (i - 1 + images.length) % images.length);
  };
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((i) => (i + 1) % images.length);
  };

  const isCrimson = variant === "crimson";
  const nextSrc = images[(idx + 1) % images.length];

  if (naturalSize) {
    return (
      <>
        <div
          style={containerStyle}
          className="relative w-fit max-w-full mx-auto px-1 py-1.5"
        >
          {/* Fanned back card layer matching Journey photo style */}
          {images.length > 1 && nextSrc && (
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 1.8, x: 7, y: 5 }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
              className="absolute inset-x-1 inset-y-1.5 rounded-2xl sm:rounded-3xl bg-white/40 backdrop-blur-xl border border-white/75 shadow-sm overflow-hidden pointer-events-none"
            >
              <Image
                src={nextSrc}
                alt=""
                fill
                sizes="(max-width: 768px) 92vw, 600px"
                className="object-cover opacity-40"
              />
            </motion.div>
          )}

          {/* Active Front Full-Image Frosted Frame (Journey Style) */}
          <div
            onClick={() => setLightboxOpen(true)}
            title="Click to expand preview"
            className="relative rounded-2xl sm:rounded-3xl bg-white/25 backdrop-blur-xl border border-white/80 shadow-[0_20px_50px_-14px_rgba(11,13,18,0.18)] overflow-hidden group/carousel cursor-zoom-in"
          >
            <div className="relative overflow-hidden flex items-center justify-center">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={images[idx]}
                  initial={{ opacity: 0.25, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                  className="relative flex items-center justify-center transition-transform duration-500 group-hover/carousel:scale-[1.03]"
                >
                  <img
                    src={images[idx]}
                    alt={`${alt} screenshot ${idx + 1}`}
                    loading="eager"
                    decoding="async"
                    className={`block max-w-full w-auto h-auto ${
                      portrait
                        ? "max-h-60 sm:max-h-80 lg:max-h-96"
                        : "max-h-40 sm:max-h-64 lg:max-h-72"
                    }`}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Top-Left Index Pill (Same as Journey) */}
              <div
                className={`absolute z-20 rounded-full bg-white/65 backdrop-blur-md border border-white/80 font-mono font-bold text-[#0B0D12] shadow-sm pointer-events-none ${
                  portrait
                    ? "top-1.5 left-1.5 px-1.5 py-0.5 text-[8.5px]"
                    : "top-2 left-2 px-2 py-0.5 text-[9.5px]"
                }`}
              >
                0{idx + 1} / 0{images.length}
              </div>

              {/* Top-Right Expand Button (Same as Journey) */}
              <span
                className={`absolute z-20 rounded-full bg-white/70 backdrop-blur-md border border-white/80 text-[#0B0D12] group-hover/carousel:bg-[#DF1F26] group-hover/carousel:text-white transition-colors shadow-sm pointer-events-none ${
                  portrait ? "top-1.5 right-1.5 p-1" : "top-2 right-2 p-1.5"
                }`}
              >
                <Expand size={portrait ? 10 : 11} />
              </span>

              {images.length > 1 && (
                <>
                  <div
                    className={`absolute top-1/2 -translate-y-1/2 flex justify-between pointer-events-none opacity-90 sm:opacity-0 sm:group-hover/carousel:opacity-100 transition-opacity z-20 ${
                      portrait ? "inset-x-1" : "inset-x-2"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous preview"
                      className={`pointer-events-auto rounded-full bg-white/70 hover:bg-[#DF1F26] text-[#0B0D12] hover:text-white backdrop-blur-md border border-white/80 shadow-sm transition-colors ${
                        portrait ? "p-1 sm:p-1.5" : "p-1.5"
                      }`}
                    >
                      <ChevronLeft size={portrait ? 11 : 13} />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next preview"
                      className={`pointer-events-auto rounded-full bg-white/70 hover:bg-[#DF1F26] text-[#0B0D12] hover:text-white backdrop-blur-md border border-white/80 shadow-sm transition-colors ${
                        portrait ? "p-1 sm:p-1.5" : "p-1.5"
                      }`}
                    >
                      <ChevronRight size={portrait ? 11 : 13} />
                    </button>
                  </div>

                  <div
                    className={`absolute flex z-20 rounded-full bg-white/60 backdrop-blur-md border border-white/80 shadow-sm ${
                      portrait
                        ? "bottom-1.5 left-1/2 -translate-x-1/2 gap-1 px-1.5 py-1"
                        : "bottom-2 right-2 gap-1.5 px-2 py-1"
                    }`}
                  >
                    {images.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIdx(i);
                        }}
                        aria-label={`View slide ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i === idx
                            ? portrait
                              ? "w-2.5 sm:w-3.5 bg-[#DF1F26]"
                              : "w-4 bg-[#DF1F26]"
                            : "w-1.5 bg-[#0B0D12]/30 hover:bg-[#0B0D12]/60"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <GlassPhotoLightbox
          open={lightboxOpen}
          images={images.map((src, i) => ({
            src,
            alt: `${alt} preview ${i + 1}`,
          }))}
          initialIndex={idx}
          onClose={() => setLightboxOpen(false)}
        />
      </>
    );
  }

  return (
    <>
      <div
        onClick={() => setLightboxOpen(true)}
        title="Click to expand preview"
        style={containerStyle}
        className={`relative w-full ${
          aspectClass === "aspect-video"
            ? "h-[132px] sm:h-auto aspect-video"
            : aspectClass
        } overflow-hidden rounded-xl group/carousel cursor-zoom-in ${
          isCrimson
            ? "bg-white ring-1 ring-white/30 shadow-[0_14px_28px_rgba(0,0,0,0.2)]"
            : "bg-white border border-black/10 shadow-sm"
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={images[idx]}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative h-full w-full transition-transform duration-500 group-hover/carousel:scale-[1.03]"
          >
            <Image
              src={images[idx]}
              alt={`${alt} screenshot ${idx + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 560px"
              className={isCrimson ? "object-cover object-top" : "object-contain bg-white"}
            />
          </motion.div>
        </AnimatePresence>

        <span className="absolute top-2 right-2 p-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 text-[#0B0D12] opacity-0 group-hover/carousel:opacity-100 transition-opacity z-20 pointer-events-none shadow-sm">
          <Expand size={11} />
        </span>

        {images.length > 1 && (
          <>
            <div className="absolute inset-0 flex items-center justify-between px-2 opacity-0 group-hover/carousel:opacity-100 transition-opacity z-20 pointer-events-none">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous preview"
                className="pointer-events-auto p-1.5 rounded-full bg-white/95 text-[#0B0D12] shadow-sm border border-black/10 hover:bg-[#C81E2B] hover:text-white transition-colors"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next preview"
                className="pointer-events-auto p-1.5 rounded-full bg-white/95 text-[#0B0D12] shadow-sm border border-black/10 hover:bg-[#C81E2B] hover:text-white transition-colors"
              >
                <ChevronRight size={14} />
              </button>
            </div>
            <div className="absolute bottom-2 right-2 flex gap-1.5 z-20 px-2 py-1 rounded-full bg-white/65 backdrop-blur-md border border-white/80 shadow-sm">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIdx(i);
                  }}
                  aria-label={`View slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === idx ? "w-4 bg-[#DF1F26]" : "w-1.5 bg-[#0B0D12]/30 hover:bg-[#0B0D12]/60"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <GlassPhotoLightbox
        open={lightboxOpen}
        images={images.map((src, i) => ({
          src,
          alt: `${alt} preview ${i + 1}`,
        }))}
        initialIndex={idx}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}

/**
 * Clean real-photo & mobile preview panels for Selected Work cards.
 */
export function ProductionDevicePreview({
  product,
}: {
  product: ProductionProduct;
}) {
  if (product.images && product.images.length > 0) {
    const isPortrait = product.mockupType === "patient-app";
    return (
      <div
        className={`${
          isPortrait ? "w-auto" : "w-full"
        } min-w-0 flex items-center justify-center`}
      >
        <ImageCarousel
          images={product.images}
          alt={product.name}
          naturalSize
          portrait={isPortrait}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-between h-full gap-1.5 sm:gap-2.5 w-full min-w-0">
      <div className="hidden sm:flex items-center justify-between gap-2 px-0.5">
        <span className="font-mono text-[10px] font-semibold text-white/90">
          Patient Companion
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-white text-[#DF1F26] px-2 py-0.5 text-[9px] font-extrabold uppercase">
          <ShieldAlert size={10} /> SOS Ready
        </span>
      </div>

      <div className="rounded-xl bg-white text-[#0B0D12] p-2.5 sm:p-3 shadow-md flex items-center justify-between gap-2 my-auto">
        <div className="flex items-center gap-2 min-w-0">
          <div className="p-1.5 sm:p-2 rounded-lg bg-[#DF1F26]/10 text-[#DF1F26] shrink-0">
            <QrCode size={16} />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] sm:text-xs font-extrabold text-[#0B0D12] truncate">
              QR Check-In · Token #14
            </p>
            <p className="text-[9.5px] sm:text-[10px] text-[#0B0D12]/60 truncate">
              Live Waiting Queue &amp; Family Sync
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 text-[9.5px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Live
        </span>
      </div>

      <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
        <div className="rounded-lg sm:rounded-xl bg-white/15 border border-white/25 px-2.5 py-1.5 sm:py-2 text-white">
          <CalendarCheck size={13} className="text-white mb-0.5" />
          <p className="text-[10px] sm:text-[11px] font-bold leading-tight">Appointments</p>
          <p className="text-[8.5px] sm:text-[9px] text-white/75">Instant QR booking</p>
        </div>
        <div className="rounded-lg sm:rounded-xl bg-white/15 border border-white/25 px-2.5 py-1.5 sm:py-2 text-white">
          <FileText size={13} className="text-white mb-0.5" />
          <p className="text-[10px] sm:text-[11px] font-bold leading-tight">Lab &amp; Bills</p>
          <p className="text-[8.5px] sm:text-[9px] text-white/75">One shared login</p>
        </div>
      </div>

      <div className="hidden sm:flex items-center justify-between gap-2 rounded-lg bg-[#161112]/80 px-2.5 py-1.5 font-mono text-[9.5px] text-white/95">
        <span className="inline-flex items-center gap-1.5 truncate">
          <Clock size={11} /> Medicine Reminders Active
        </span>
        <span className="text-[9px] uppercase tracking-wider text-white/80 shrink-0">
          Mobile App
        </span>
      </div>
    </div>
  );
}

export function CliTerminalPreview() {
  return (
    <div className="w-full aspect-video rounded-xl bg-[#0B0D12] border border-black/20 p-4 flex flex-col justify-between font-mono text-xs overflow-hidden text-white">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#C81E2B]" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 text-[11px] text-white/60 font-sans font-medium">
            python booking_suite.py
          </span>
        </div>
        <Terminal size={14} className="text-[#C81E2B]" />
      </div>

      <div className="space-y-1.5 text-[11px] leading-relaxed text-white/85 my-auto">
        <p>
          <span className="text-[#C81E2B] font-bold">$</span> Select Suite:{" "}
          <span className="text-amber-300 font-semibold">[1] Food  [2] Movie  [3] Event</span>
        </p>
        <p className="text-white/55">Auth: Admin / User Verified (SQLite)</p>
        <p>
          <span className="text-emerald-400 font-semibold">✓</span> Seat Map Updated · A12, A13
          Reserved
        </p>
        <p>
          <span className="text-emerald-400 font-semibold">✓</span> Booking Persisted to{" "}
          <span className="text-white">bookings.db</span>
        </p>
      </div>

      <div className="flex gap-2 pt-2 border-t border-white/10 font-sans">
        {["Food CLI", "Movie CLI", "Event CLI"].map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-md bg-white/10 border border-white/10 text-[10px] font-semibold text-white/85"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export function VerilogBenchmarkPreview() {
  return (
    <div className="w-full aspect-video rounded-xl bg-[#F7F7F5] border border-black/10 p-4 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] font-semibold text-[#C81E2B] bg-[#C81E2B]/10 border border-[#C81E2B]/20 px-2.5 py-0.5 rounded-md">
          Xilinx Vivado · RTL Benchmark
        </span>
        <Cpu size={16} className="text-[#C81E2B]" />
      </div>

      <div className="space-y-2.5 my-auto">
        <div>
          <div className="flex justify-between text-[11px] font-semibold text-[#0B0D12] mb-1">
            <span>Kogge-Stone Adder (High Speed)</span>
            <span className="text-[#C81E2B]">Lower Delay</span>
          </div>
          <div className="h-2 rounded-full bg-black/10 overflow-hidden">
            <div className="h-full w-[86%] rounded-full bg-[#C81E2B]" />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-[11px] font-semibold text-[#0B0D12] mb-1">
            <span>Brent-Kung Adder (Compact Area)</span>
            <span className="text-[#0B0D12]/70">Lower Area &amp; Power</span>
          </div>
          <div className="h-2 rounded-full bg-black/10 overflow-hidden">
            <div className="h-full w-[68%] rounded-full bg-[#0B0D12]" />
          </div>
        </div>
      </div>

      <div className="flex justify-between text-[10px] font-mono text-[#0B0D12]/55 border-t border-black/10 pt-2">
        <span>module prefix_adder(a, b, cin, sum)</span>
        <span>Delay · Area · Power</span>
      </div>
    </div>
  );
}
