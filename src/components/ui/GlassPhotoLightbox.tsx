"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

export interface LightboxImageItem {
  src: string;
  alt: string;
}

export default function GlassPhotoLightbox({
  open,
  images,
  initialIndex = 0,
  onClose,
}: {
  open: boolean;
  images: LightboxImageItem[];
  initialIndex?: number;
  onClose: () => void;
}) {
  const [idx, setIdx] = useState(initialIndex);
  const [dir, setDir] = useState(1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) setIdx(initialIndex);
  }, [initialIndex, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && images.length > 1) {
        setDir(1);
        setIdx((i) => (i + 1) % images.length);
      }
      if (e.key === "ArrowLeft" && images.length > 1) {
        setDir(-1);
        setIdx((i) => (i - 1 + images.length) % images.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, images.length]);

  const current = images[idx] ?? images[0];
  if (!mounted) return null;

  const stepPrev = () => {
    setDir(-1);
    setIdx((i) => (i - 1 + images.length) % images.length);
  };
  const stepNext = () => {
    setDir(1);
    setIdx((i) => (i + 1) % images.length);
  };

  return createPortal(
    <AnimatePresence>
      {open && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-white/10 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6"
        >
      <motion.div
        initial={{ opacity: 0, scale: 0.84, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.88, y: 12 }}
        transition={{ type: "spring", stiffness: 310, damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[92dvh] flex flex-col gap-2.5 sm:gap-3 rounded-2xl sm:rounded-3xl bg-white/25 backdrop-blur-2xl border border-white/65 shadow-[0_24px_70px_-14px_rgba(11,13,18,0.18),inset_0_1px_0_0_rgba(255,255,255,0.7)] p-2 sm:p-3.5"
      >
        {/* Main Pure-Image Glass Stage */}
        <div className="relative w-full aspect-[16/10] max-h-[72dvh] rounded-xl sm:rounded-2xl overflow-hidden bg-white/15">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={current.src}
              custom={dir}
              initial={{ opacity: 0, x: dir * 28, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -dir * 28, scale: 0.98 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full h-full"
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 768px) 96vw, 896px"
                className="object-contain"
              />
            </motion.div>
          </AnimatePresence>

          {images.length > 1 && (
            <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/55 backdrop-blur-md border border-white/75 font-mono text-[10px] font-bold text-[#0B0D12] shadow-sm pointer-events-none">
              0{idx + 1} / 0{images.length}
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/60 hover:bg-[#DF1F26] text-[#0B0D12] hover:text-white backdrop-blur-md border border-white/75 shadow-sm transition-colors z-10"
          >
            <X size={16} />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={stepPrev}
                aria-label="Previous photo"
                className="absolute left-2.5 sm:left-3.5 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-white/60 hover:bg-[#DF1F26] text-[#0B0D12] hover:text-white backdrop-blur-md border border-white/75 shadow-sm transition-colors z-10"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={stepNext}
                aria-label="Next photo"
                className="absolute right-2.5 sm:right-3.5 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-white/60 hover:bg-[#DF1F26] text-[#0B0D12] hover:text-white backdrop-blur-md border border-white/75 shadow-sm transition-colors z-10"
              >
                <ArrowRight size={16} />
              </button>
            </>
          )}
        </div>

        {/* Pure Thumbnail Strip Only (No Extra Text) */}
        {images.length > 1 && (
          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-0.5">
            {images.map((item, i) => (
              <button
                key={item.src}
                type="button"
                onClick={() => {
                  setDir(i > idx ? 1 : -1);
                  setIdx(i);
                }}
                aria-label={`View photo ${i + 1}`}
                className={`relative w-14 h-9 sm:w-16 sm:h-11 rounded-lg overflow-hidden shrink-0 transition-all backdrop-blur-md ${
                  i === idx
                    ? "ring-2 ring-[#DF1F26] scale-105 opacity-100"
                    : "opacity-65 hover:opacity-100 border border-white/70"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
