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
  controlledIdx,
  controlledDir,
  onIdxChange,
}: {
  milestoneKey: string;
  title: string;
  period: string;
  subtitle: string;
  photos: JourneyPhoto[];
  onOpen: (photoIdx: number) => void;
  compact?: boolean;
  controlledIdx?: number;
  controlledDir?: number;
  onIdxChange?: (nextIdx: number) => void;
}) {
  const [internalIdx, setInternalIdx] = useState(0);
  const [internalDir, setInternalDir] = useState(1);

  const isControlled = controlledIdx !== undefined;
  const idx = isControlled
    ? Math.max(0, Math.min(photos.length - 1, controlledIdx))
    : internalIdx;
  const dir = isControlled && controlledDir !== undefined ? controlledDir : internalDir;

  useEffect(() => {
    setInternalIdx(0);
    setInternalDir(1);
    photos.forEach((p) => {
      const preload = new window.Image();
      preload.src = p.src;
    });
    if (isControlled || photos.length <= 1) return;
    const timer = setInterval(() => {
      setInternalDir(1);
      setInternalIdx((prev) => (prev + 1) % photos.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [milestoneKey, photos, isControlled]);

  if (photos.length === 0) {
    return (
      <motion.div
        key={milestoneKey}
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -10, pointerEvents: "none" }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        style={{
          gridArea: "1 / 1",
          ...(compact
            ? { height: "clamp(155px, 21dvh, 195px)" }
            : { aspectRatio: "16 / 10" }),
        }}
        className={`relative w-full rounded-2xl sm:rounded-3xl bg-white/35 backdrop-blur-2xl border border-white/75 shadow-[0_22px_55px_-14px_rgba(11,13,18,0.14),inset_0_1px_0_0_rgba(255,255,255,0.75)] flex flex-col justify-center items-center text-center ${
          compact ? "p-4" : "p-6"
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
    const nextIdx = (idx - 1 + photos.length) % photos.length;
    setInternalDir(-1);
    if (isControlled && onIdxChange) {
      onIdxChange(nextIdx);
    } else {
      setInternalIdx(nextIdx);
    }
  };
  const stepNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIdx = (idx + 1) % photos.length;
    setInternalDir(1);
    if (isControlled && onIdxChange) {
      onIdxChange(nextIdx);
    } else {
      setInternalIdx(nextIdx);
    }
  };

  return (
    <motion.div
      key={milestoneKey}
      initial={{ opacity: 0, scale: 0.94, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -10, pointerEvents: "none" }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      style={{ gridArea: "1 / 1" }}
      className="relative w-fit max-w-full mx-auto"
    >
      {/* Fanned back card layer when multiple photos exist */}
      {photos.length > 1 && nextPhoto && (
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 4, x: compact ? 6 : 10, y: compact ? 4 : 6 }}
          transition={{ type: "spring", stiffness: 240, damping: 22 }}
          className="absolute inset-0 rounded-2xl sm:rounded-3xl bg-white/40 backdrop-blur-xl border border-white/75 shadow-sm overflow-hidden pointer-events-none"
        >
          <Image
            src={nextPhoto.src}
            alt=""
            fill
            sizes={compact ? "90vw" : "445px"}
            className="object-cover opacity-40"
          />
        </motion.div>
      )}

      {/* Active Front Full-Image Frosted Frame (Natural Aspect Ratio — No Letterbox Gap) */}
      <div
        onClick={() => onOpen(idx)}
        title="Click to view full screen"
        className="relative rounded-2xl sm:rounded-3xl bg-white/25 backdrop-blur-xl border border-white/80 shadow-[0_24px_60px_-14px_rgba(11,13,18,0.18)] overflow-hidden cursor-zoom-in group/stage"
      >
        <div className="relative overflow-hidden flex items-center justify-center">
          <AnimatePresence mode="popLayout" initial={false} custom={dir}>
            <motion.div
              key={current.src}
              custom={dir}
              initial={{ opacity: 0.25, x: dir * 16, scale: 1.03 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{
                opacity: 0,
                x: -dir * 16,
              }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center justify-center transition-transform duration-700 group-hover/stage:scale-[1.03]"
            >
              <img
                src={current.src}
                alt={current.caption}
                loading="eager"
                decoding="async"
                style={compact ? { maxHeight: "22dvh" } : { maxHeight: "340px" }}
                className="block max-w-full w-auto h-auto"
              />
            </motion.div>
          </AnimatePresence>

          {/* Minimal Glass Controls Only — No Text Clutter */}
          <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-full bg-white/65 backdrop-blur-md border border-white/80 font-mono text-[9.5px] font-bold text-[#0B0D12] shadow-sm pointer-events-none">
            0{idx + 1} / 0{photos.length}
          </div>

          <span className="absolute top-2 right-2 z-10 p-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 text-[#0B0D12] group-hover/stage:bg-[#DF1F26] group-hover/stage:text-white transition-colors shadow-sm pointer-events-none">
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
                        setInternalDir(i > idx ? 1 : -1);
                        if (isControlled && onIdxChange) {
                          onIdxChange(i);
                        } else {
                          setInternalIdx(i);
                        }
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
