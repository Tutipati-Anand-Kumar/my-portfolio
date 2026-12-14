"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Code2, Expand } from "lucide-react";
import type { JourneyPhoto } from "@/data/portfolioData";
import GlassPhotoLightbox from "@/components/ui/GlassPhotoLightbox";

/**
 * Scroll-driven & click-interactive frosted-glass fanned photo stage.
 * Works across desktop (large card) and mobile (fluid compact card above portrait).
 */
export function JourneyActivePhotoStage({
  milestoneKey,
  title,
  period,
  subtitle,
  photos,
  onOpen,
  compact = false,
}: {
  milestoneKey: string;
  title: string;
  period: string;
  subtitle: string;
  photos: JourneyPhoto[];
  onOpen: (photoIdx: number) => void;
  compact?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);

  useEffect(() => {
    setIdx(0);
    setDir(1);
    if (photos.length <= 1) return;
    const timer = setInterval(() => {
      setDir(1);
      setIdx((prev) => (prev + 1) % photos.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [milestoneKey, photos.length]);

  if (photos.length === 0) {
    return (
      <motion.div
        key={milestoneKey}
        initial={{ opacity: 0, scale: 0.8, y: 20, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
        exit={{ opacity: 0, scale: 0.85, y: -14 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className={`relative w-full rounded-2xl sm:rounded-3xl bg-white/35 backdrop-blur-2xl border border-white/75 shadow-[0_22px_55px_-14px_rgba(11,13,18,0.14),inset_0_1px_0_0_rgba(255,255,255,0.75)] flex flex-col justify-center items-center text-center ${
          compact ? "h-[126px] p-4" : "aspect-[16/11] p-6"
        }`}
      >
        <div className="p-2.5 sm:p-3 rounded-2xl bg-[#DF1F26]/10 text-[#DF1F26] mb-2">
          <Code2 size={compact ? 20 : 26} />
        </div>
        <p className="font-mono text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.16em] text-[#DF1F26]">
          {period}
        </p>
        <p className="font-poster text-base sm:text-xl uppercase text-[#0B0D12] mt-0.5 leading-tight">
          {title}
        </p>
        <p className="text-[10.5px] sm:text-xs text-[#0B0D12]/65 mt-1 line-clamp-2">
          {subtitle}
        </p>
      </motion.div>
    );
  }

  const current = photos[idx] ?? photos[0];
  const nextPhoto = photos[(idx + 1) % photos.length];

  const stepPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDir(-1);
    setIdx((i) => (i - 1 + photos.length) % photos.length);
  };
  const stepNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDir(1);
    setIdx((i) => (i + 1) % photos.length);
  };

  return (
    <motion.div
      key={milestoneKey}
      initial={{ opacity: 0, scale: 0.72, y: 28, rotate: -3 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: -18, rotate: 2 }}
      transition={{ type: "spring", stiffness: 290, damping: 23 }}
      className="relative w-full"
    >
      {/* Fanned back card layer when multiple photos exist */}
      {photos.length > 1 && nextPhoto && (
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 4, x: compact ? 6 : 10, y: compact ? 4 : 6 }}
          transition={{ type: "spring", stiffness: 240, damping: 22 }}
          className="absolute inset-0 rounded-2xl sm:rounded-3xl bg-white/40 backdrop-blur-xl border border-white/70 shadow-sm overflow-hidden pointer-events-none"
        >
          <Image
            src={nextPhoto.src}
            alt=""
            fill
            sizes="360px"
            className="object-cover opacity-55"
          />
        </motion.div>
      )}

      {/* Active Front Frosted Glass Photo Frame */}
      <div
        onClick={() => onOpen(idx)}
        title="Click to view full screen"
        className={`relative rounded-2xl sm:rounded-3xl bg-white/35 backdrop-blur-2xl border border-white/80 shadow-[0_24px_60px_-14px_rgba(11,13,18,0.18),inset_0_1px_0_0_rgba(255,255,255,0.75)] p-1.5 sm:p-2 cursor-zoom-in group/stage`}
      >
        <div
          className={`relative w-full overflow-hidden rounded-xl sm:rounded-2xl bg-white/25 ${
            compact ? "h-[clamp(112px,16dvh,152px)]" : "aspect-[16/11]"
          }`}
        >
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={current.src}
              custom={dir}
              initial={{ opacity: 0, x: dir * 24, scale: 1.07 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -dir * 24, scale: 0.96 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full h-full transition-transform duration-700 group-hover/stage:scale-[1.04]"
            >
              <Image
                src={current.src}
                alt={current.caption}
                fill
                sizes={compact ? "90vw" : "380px"}
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Minimal Glass Controls Only — No Text Clutter */}
          <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/60 backdrop-blur-md border border-white/80 font-mono text-[9.5px] font-bold text-[#0B0D12] shadow-sm pointer-events-none">
            0{idx + 1} / 0{photos.length}
          </div>

          <span className="absolute top-2 right-2 p-1.5 rounded-full bg-white/65 backdrop-blur-md border border-white/80 text-[#0B0D12] group-hover/stage:bg-[#DF1F26] group-hover/stage:text-white transition-colors shadow-sm pointer-events-none">
            <Expand size={11} />
          </span>

          {photos.length > 1 && (
            <>
              <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none opacity-90 sm:opacity-0 sm:group-hover/stage:opacity-100 transition-opacity z-10">
                <button
                  type="button"
                  onClick={stepPrev}
                  aria-label="Previous milestone photo"
                  className="pointer-events-auto p-1.5 rounded-full bg-white/70 hover:bg-[#DF1F26] text-[#0B0D12] hover:text-white backdrop-blur-md border border-white/80 shadow-sm transition-colors"
                >
                  <ChevronLeft size={13} />
                </button>
                <button
                  type="button"
                  onClick={stepNext}
                  aria-label="Next milestone photo"
                  className="pointer-events-auto p-1.5 rounded-full bg-white/70 hover:bg-[#DF1F26] text-[#0B0D12] hover:text-white backdrop-blur-md border border-white/80 shadow-sm transition-colors"
                >
                  <ChevronRight size={13} />
                </button>
              </div>

              <div className="absolute bottom-2 right-2 flex gap-1.5 px-2 py-1 rounded-full bg-white/60 backdrop-blur-md border border-white/80 shadow-sm z-10">
                {photos.map((p, i) => (
                  <button
                    key={p.src}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDir(i > idx ? 1 : -1);
                      setIdx(i);
                    }}
                    aria-label={`View photo ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === idx ? "w-4 bg-[#DF1F26]" : "w-1.5 bg-[#0B0D12]/30"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function JourneyLightboxModal({
  open,
  photos,
  initialIndex,
  onClose,
}: {
  open: boolean;
  photos: JourneyPhoto[];
  initialIndex: number;
  onClose: () => void;
}) {
  return (
    <GlassPhotoLightbox
      open={open}
      images={photos.map((p) => ({ src: p.src, alt: p.caption }))}
      initialIndex={initialIndex}
      onClose={onClose}
    />
  );
}
