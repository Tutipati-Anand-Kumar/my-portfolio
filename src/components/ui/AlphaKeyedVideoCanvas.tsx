"use client";

import React, { useEffect, useRef } from "react";

interface AlphaKeyedVideoCanvasProps {
  src: string;
  poster?: string;
  /** Normalized scroll progress [0..1] for interactive scrubbing when active */
  scrollProgress?: number;
  scrollProgressRef?: React.RefObject<number | null>;
  active?: boolean;
  activeRef?: React.RefObject<boolean | null>;
  className?: string;
}

const PROC_W = 768;
const PROC_H = 432;

/**
 * Renders a studio-backdrop MP4 onto a high-clarity transparent RGBA canvas by flood-filling
 * uniform bright neutral background pixels starting from top/left/right borders.
 * Only re-keys when video timestamp changes for sharp HD clarity with minimal CPU load.
 */
export default function AlphaKeyedVideoCanvas({
  src,
  poster,
  scrollProgress,
  scrollProgressRef,
  active = true,
  activeRef,
  className = "",
}: AlphaKeyedVideoCanvasProps) {
  const displayCanvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrollPropRef = useRef<number | undefined>(scrollProgress);
  scrollPropRef.current = scrollProgress;

  useEffect(() => {
    const displayCanvas = displayCanvasRef.current;
    const video = videoRef.current;
    if (!displayCanvas || !video) return;

    const procCanvas = document.createElement("canvas");
    procCanvas.width = PROC_W;
    procCanvas.height = PROC_H;
    const procCtx = procCanvas.getContext("2d", { willReadFrequently: true });
    const dispCtx = displayCanvas.getContext("2d");
    if (!procCtx || !dispCtx) return;

    const totalPixels = PROC_W * PROC_H;
    const visited = new Uint8Array(totalPixels);
    const isBg = new Uint8Array(totalPixels);
    const queue = new Int32Array(totalPixels);

    let lastKeyedTime = -1;
    let lastDispW = 0;
    let lastDispH = 0;

    const keyAndDraw = (force = false) => {
      if (video.readyState < 2 || video.videoWidth === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = displayCanvas.getBoundingClientRect();
      const targetW = Math.max(PROC_W, Math.round((rect.width || PROC_W) * dpr));
      const targetH = Math.max(PROC_H, Math.round((rect.height || PROC_H) * dpr));
      const resized = targetW !== lastDispW || targetH !== lastDispH;

      if (!force && !resized && Math.abs(video.currentTime - lastKeyedTime) < 0.001) {
        return;
      }

      lastKeyedTime = video.currentTime;
      lastDispW = targetW;
      lastDispH = targetH;

      procCtx.drawImage(video, 0, 0, PROC_W, PROC_H);
      const frame = procCtx.getImageData(0, 0, PROC_W, PROC_H);
      const data = frame.data;

      visited.fill(0);
      isBg.fill(0);
      let head = 0;
      let tail = 0;

      const trySeed = (idx: number) => {
        if (visited[idx]) return;
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
        const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
        if (minC >= 208 && maxC - minC <= 24) {
          visited[idx] = 1;
          isBg[idx] = 1;
          queue[tail++] = idx;
        }
      };

      for (let x = 0; x < PROC_W; x++) {
        trySeed(x);
      }
      for (let y = 0; y < PROC_H - 8; y++) {
        trySeed(y * PROC_W);
        trySeed(y * PROC_W + (PROC_W - 1));
      }

      while (head < tail) {
        const idx = queue[head++];
        const x = idx % PROC_W;
        const y = (idx - x) / PROC_W;

        if (x > 0) trySeed(idx - 1);
        if (x < PROC_W - 1) trySeed(idx + 1);
        if (y > 0) trySeed(idx - PROC_W);
        if (y < PROC_H - 1) trySeed(idx + PROC_W);
      }

      for (let i = 0; i < totalPixels; i++) {
        if (isBg[i]) {
          data[i * 4 + 3] = 0;
        } else {
          const x = i % PROC_W;
          const y = (i - x) / PROC_W;
          const touchesBg =
            (x > 0 && isBg[i - 1]) ||
            (x < PROC_W - 1 && isBg[i + 1]) ||
            (y > 0 && isBg[i - PROC_W]) ||
            (y < PROC_H - 1 && isBg[i + PROC_W]);
          if (touchesBg) {
            const p = i * 4;
            const minC = Math.min(data[p], data[p + 1], data[p + 2]);
            if (minC > 192) {
              const fade = Math.max(0, Math.min(1, (226 - minC) / 34));
              data[p + 3] = Math.round(data[p + 3] * fade);
            }
          }
        }
      }

      procCtx.putImageData(frame, 0, 0);

      if (displayCanvas.width !== targetW || displayCanvas.height !== targetH) {
        displayCanvas.width = targetW;
        displayCanvas.height = targetH;
      }

      dispCtx.imageSmoothingEnabled = true;
      dispCtx.imageSmoothingQuality = "high";
      dispCtx.clearRect(0, 0, displayCanvas.width, displayCanvas.height);
      dispCtx.drawImage(
        procCanvas,
        0,
        0,
        displayCanvas.width,
        displayCanvas.height
      );
    };

    let rafId = 0;
    let lastSeek = 0;
    const tick = (now: number) => {
      const isActive = activeRef ? Boolean(activeRef.current) : active;
      if (isActive && video.readyState >= 2) {
        const sp =
          scrollProgressRef && scrollProgressRef.current !== null
            ? scrollProgressRef.current
            : scrollPropRef.current;
        if (typeof sp === "number" && video.duration > 0) {
          if (!video.paused) video.pause();
          const targetTime = ((sp * 2.2) % 1) * video.duration;
          if (
            Math.abs(video.currentTime - targetTime) > 0.032 &&
            now - lastSeek > 34
          ) {
            video.currentTime = targetTime;
            lastSeek = now;
          }
        } else if (video.paused) {
          video.play().catch(() => {});
        }
        keyAndDraw();
      }
      rafId = requestAnimationFrame(tick);
    };

    const onReady = () => keyAndDraw(true);
    video.addEventListener("loadeddata", onReady);
    video.addEventListener("seeked", onReady);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("seeked", onReady);
    };
  }, [active, activeRef, scrollProgressRef]);

  return (
    <div className={`relative w-full h-full ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="auto"
        className="sr-only"
      />
      <canvas
        ref={displayCanvasRef}
        className="w-full h-full object-contain"
      />
    </div>
  );
}
