"use client";

import React, { useEffect, useRef, useState } from "react";
import frameManifest from "@/data/frameManifest.json";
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
 * Persistent full-viewport 3D subject stage across ALL screen sizes (mobile + desktop).
 * Smoothly carries Anand across Hero -> About -> Sticky Work -> Journey -> Toolkit -> Awards -> Contact
 * with scroll-scrubbed frames, 3D CSS perspective tilt, and alpha-keyed scroll-reactive Work typing canvas.
 */
export default function CarriedSubjectLayer() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasLayerRef = useRef<HTMLDivElement>(null);
  const aboutLayerRef = useRef<HTMLDivElement>(null);
  const workLayerRef = useRef<HTMLDivElement>(null);

  const workProgressRef = useRef<number>(0);
  const workActiveRef = useRef<boolean>(false);

  const framesRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const currentFrameRef = useRef<number>(1);
  const [canvasReady, setCanvasReady] = useState(false);

  const totalFrames = frameManifest.totalFrames;
  const clip1End = frameManifest.clip1Frames;

  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let img = framesRef.current.get(frameIndex);
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let d = 1; d < totalFrames; d++) {
        const down = framesRef.current.get(frameIndex - d);
        if (down && down.complete && down.naturalWidth > 0) {
          img = down;
          break;
        }
        const up = framesRef.current.get(frameIndex + d);
        if (up && up.complete && up.naturalWidth > 0) {
          img = up;
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const boxRatio = canvas.width / canvas.height;
    let drawW = canvas.width;
    let drawH = canvas.height;
    if (imgRatio > boxRatio) {
      drawW = canvas.width;
      drawH = drawW / imgRatio;
    } else {
      drawH = canvas.height;
      drawW = drawH * imgRatio;
    }
    const offsetX = (canvas.width - drawW) / 2;
    const offsetY = canvas.height - drawH;
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  // Preload all transparent WebP sequence frames progressively
  useEffect(() => {
    let cancelled = false;
    const order: number[] = [];
    for (let f = 1; f <= totalFrames; f += 3) order.push(f);
    for (let f = 1; f <= totalFrames; f++) {
      if ((f - 1) % 3 !== 0) order.push(f);
    }

    const loadIdx = (idx: number) => {
      if (cancelled || framesRef.current.has(idx)) return;
      const num = String(idx).padStart(4, "0");
      const img = new window.Image();
      img.decoding = "async";
      img.onload = () => {
        if (cancelled) return;
        framesRef.current.set(idx, img);
        if (idx === 1 || framesRef.current.size >= 3) {
          setCanvasReady(true);
          drawFrame(currentFrameRef.current);
        }
      };
      img.src = `${frameManifest.prefix}${num}${frameManifest.ext}`;
    };

    loadIdx(1);
    loadIdx(clip1End);
    loadIdx(totalFrames);

    let cursor = 0;
    const timer = window.setInterval(() => {
      for (let k = 0; k < 5 && cursor < order.length; k++) {
        loadIdx(order[cursor++]);
      }
      if (cursor >= order.length) window.clearInterval(timer);
    }, 30);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [totalFrames, clip1End]);

  // Continuous universal scroll + 3D tilt + work canvas scroll-scrubbing
  useEffect(() => {
    const stage = stageRef.current;
    const canvasLayer = canvasLayerRef.current;
    const aboutLayer = aboutLayerRef.current;
    const workLayer = workLayerRef.current;
    if (!stage || !canvasLayer || !aboutLayer || !workLayer) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let mouseTargetX = 0;
    let mouseTargetY = 0;
    let mouseCurrentX = 0;
    let mouseCurrentY = 0;

    let smoothedScroll = window.scrollY;
    let lastScrollVal = window.scrollY;
    let scrollVelocity = 0;
    let rafId = 0;

    const getAnchorTop = (id: string) => {
      const el = document.getElementById(id);
      if (!el) return null;
      return {
        top: el.getBoundingClientRect().top + window.scrollY,
        height: el.offsetHeight,
      };
    };

    const computeAndApply = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isDesktop = vw >= 1024;

      const aboutBox = getAnchorTop("about");
      const workBox = getAnchorTop("work");
      const journeyBox = getAnchorTop("journey");
      const skillsBox = getAnchorTop("skills");
      const skillsOrbitBox = getAnchorTop("skills-orbit-hub");
      const awardsBox = getAnchorTop("awards");
      const contactBox = getAnchorTop("contact");

      const heroY = 0;
      const aboutY = aboutBox
        ? isDesktop
          ? aboutBox.top + Math.max(0, (aboutBox.height - vh) * 0.5)
          : aboutBox.top
        : vh;
      const workStartY = workBox ? workBox.top : vh * 2;
      const workEndY = workBox
        ? Math.max(workStartY + 1, workBox.top + workBox.height - vh)
        : workStartY + vh;
      const journeyStartY = journeyBox ? journeyBox.top : workEndY + vh;
      const journeyEndY = journeyBox
        ? Math.max(journeyStartY + 1, journeyBox.top + journeyBox.height - vh)
        : journeyStartY + 1;

      // On mobile, hold Anand inside #skills-orbit-hub across Toolkit before transitioning to Awards
      const skillsStartY =
        !isDesktop && skillsOrbitBox
          ? Math.max(
              journeyEndY + 1,
              skillsOrbitBox.top + skillsOrbitBox.height * 0.5 - vh * 0.56
            )
          : skillsBox
          ? Math.max(
              journeyEndY + 1,
              skillsBox.top + Math.max(0, (skillsBox.height - vh) * 0.5)
            )
          : journeyEndY + vh;
      const skillsEndY =
        !isDesktop && skillsBox
          ? Math.max(skillsStartY + 1, skillsBox.top + skillsBox.height - vh * 0.86)
          : skillsStartY + 1;

      const awardsY =
        !isDesktop && awardsBox
          ? Math.max(skillsEndY + 1, awardsBox.top)
          : awardsBox
          ? Math.max(skillsEndY + 1, awardsBox.top + Math.max(0, (awardsBox.height - vh) * 0.5))
          : skillsEndY + vh;
      const contactY = contactBox ? Math.max(awardsY + 1, contactBox.top) : awardsY + vh;

      // 10 keyframes: Hero -> About -> WorkStart -> WorkEnd -> JourneyStart -> JourneyEnd -> SkillsStart -> SkillsEnd -> Awards -> Contact
      const anchors = [
        heroY,
        aboutY,
        workStartY,
        workEndY,
        journeyStartY,
        journeyEndY,
        skillsStartY,
        skillsEndY,
        awardsY,
        contactY,
      ];

      const xTargets = isDesktop
        ? [24, -22, 23.5, 23.5, -22, -22, 18.5, 18.5, 26, 1.5]
        : [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      const yTargetsVh = isDesktop
        ? [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        : [0, 0, 0, 0, 0, 0, -13, -13, 0, -23];
      const scaleTargets = isDesktop
        ? [0.94, 0.98, 1.0, 1.0, 0.98, 0.98, 0.95, 0.95, 0.96, 1.05]
        : [1.0, 0.98, 0.94, 0.94, 0.9, 0.9, 0.88, 0.88, 0.9, 0.96];
      const yawTargets = [0, 9, -8, -8, 9, 9, -5, -5, -7, 0];

      const sy = smoothedScroll;

      let seg = 0;
      for (let i = 0; i < anchors.length - 1; i++) {
        if (sy >= anchors[i]) seg = i;
      }

      const startY = anchors[seg];
      const endY = Math.max(
        startY + 1,
        anchors[Math.min(anchors.length - 1, seg + 1)]
      );
      const rawT =
        seg >= anchors.length - 1 ? 1 : clamp((sy - startY) / (endY - startY), 0, 1);

      const travelT =
        seg === 0 || seg === 3 || seg === 5
          ? smoothstep(clamp((rawT - 0.08) / 0.56, 0, 1))
          : smoothstep(rawT);

      const nextIdx = Math.min(anchors.length - 1, seg + 1);
      const xVw =
        seg >= anchors.length - 1
          ? xTargets[xTargets.length - 1]
          : lerp(xTargets[seg], xTargets[nextIdx], travelT);
      const yVh =
        seg >= anchors.length - 1
          ? yTargetsVh[yTargetsVh.length - 1]
          : lerp(yTargetsVh[seg], yTargetsVh[nextIdx], travelT);
      const scale =
        seg >= anchors.length - 1
          ? scaleTargets[scaleTargets.length - 1]
          : lerp(scaleTargets[seg], scaleTargets[nextIdx], travelT);
      const baseYaw =
        seg >= anchors.length - 1
          ? yawTargets[yawTargets.length - 1]
          : lerp(yawTargets[seg], yawTargets[nextIdx], travelT);

      let frame = 1;
      let canvasOp = 1;
      let aboutOp = 0;
      let workOp = 0;
      let onCrimson = false;
      let workLocalT = 0;

      if (seg === 0) {
        // Hero -> About: scrub clip1 (1 -> 50) & crossfade into seated About
        const scrubT = clamp(rawT / 0.58, 0, 1);
        frame = lerp(1, clip1End, smoothstep(scrubT));
        const fadeT = clamp((rawT - 0.48) / 0.36, 0, 1);
        canvasOp = 1 - smoothstep(fadeT);
        aboutOp = smoothstep(fadeT);
      } else if (seg === 1) {
        // About -> WorkStart
        frame = clip1End;
        const fadeOut = clamp(rawT / 0.42, 0, 1);
        const fadeIn = clamp((rawT - 0.36) / 0.48, 0, 1);
        canvasOp = 0;
        aboutOp = 1 - smoothstep(fadeOut);
        workOp = smoothstep(fadeIn);
        workLocalT = 0;
      } else if (seg === 2) {
        // Sticky Work
        frame = clip1End;
        canvasOp = 0;
        aboutOp = 0;
        workOp = 1;
        workLocalT = rawT;
      } else if (seg === 3) {
        // WorkEnd -> JourneyStart
        frame = clip1End;
        const fadeOut = clamp(rawT / 0.32, 0, 1);
        const fadeIn = clamp((rawT - 0.44) / 0.4, 0, 1);
        workOp = 1 - smoothstep(fadeOut);
        canvasOp = smoothstep(fadeIn);
        aboutOp = 0;
        workLocalT = 1;
      } else if (seg === 4 || seg === 5 || seg === 6) {
        // JourneyStart -> JourneyEnd -> SkillsStart -> SkillsEnd
        frame = clip1End;
        canvasOp = 1;
      } else if (seg === 7) {
        // SkillsEnd -> Awards: on mobile briefly soften opacity mid-cross while Awards top bar passes up
        frame = clip1End;
        canvasOp = isDesktop
          ? 1
          : 1 - 0.72 * Math.sin(Math.PI * clamp((rawT - 0.1) / 0.75, 0, 1));
      } else {
        // Awards -> Contact: scrub clip2 (50 -> 79, crossing arms)
        const scrubT = clamp(rawT / 0.85, 0, 1);
        frame = lerp(clip1End, totalFrames, smoothstep(scrubT));
        canvasOp = 1;
        onCrimson = rawT > 0.45 || seg >= 9;
      }

      workActiveRef.current = workOp > 0.04;
      workProgressRef.current = workLocalT;

      if (workOp > 0.04) {
        const workTiltY = (workLocalT - 0.5) * 14;
        const workTiltX = Math.sin(workLocalT * Math.PI * 4) * 3;
        const workZoom = 0.96 + Math.sin(workLocalT * Math.PI) * 0.06;
        workLayer.style.transform = `translate3d(-50%, 0, 0) rotateY(${workTiltY.toFixed(
          2
        )}deg) rotateX(${workTiltX.toFixed(2)}deg) scale(${workZoom.toFixed(3)})`;
      }

      if (!reducedMotion) {
        mouseCurrentX = lerp(mouseCurrentX, mouseTargetX, 0.08);
        mouseCurrentY = lerp(mouseCurrentY, mouseTargetY, 0.08);
      }

      const tx = (xVw / 100) * vw + mouseCurrentX;
      const ty = (yVh / 100) * vh + mouseCurrentY;
      const dynRotY = reducedMotion
        ? 0
        : baseYaw + clamp(scrollVelocity * 0.25, -8, 8) + mouseCurrentX * 0.45;
      const dynRotX = reducedMotion
        ? 0
        : clamp(-scrollVelocity * 0.14, -4, 4) - mouseCurrentY * 0.35;

      stage.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(
        1
      )}px, 0) rotateY(${dynRotY.toFixed(2)}deg) rotateX(${dynRotX.toFixed(
        2
      )}deg) scale(${scale.toFixed(3)})`;

      canvasLayer.style.opacity = canvasOp.toFixed(3);
      canvasLayer.style.filter = onCrimson
        ? "brightness(0.97) contrast(1.06)"
        : "none";
      const bottomFade =
        !isDesktop || onCrimson
          ? "linear-gradient(to bottom, black 84%, transparent 100%)"
          : "none";
      canvasLayer.style.maskImage = bottomFade;
      canvasLayer.style.webkitMaskImage = bottomFade;

      aboutLayer.style.opacity = aboutOp.toFixed(3);
      workLayer.style.opacity = workOp.toFixed(3);

      const targetFrame = clamp(Math.round(frame), 1, totalFrames);
      if (targetFrame !== currentFrameRef.current) {
        currentFrameRef.current = targetFrame;
        drawFrame(targetFrame);
      }
    };

    const tick = () => {
      const targetScroll = window.scrollY;
      const delta = targetScroll - lastScrollVal;
      lastScrollVal = targetScroll;
      scrollVelocity = lerp(scrollVelocity, delta, 0.18);

      smoothedScroll = reducedMotion
        ? targetScroll
        : lerp(smoothedScroll, targetScroll, 0.24);
      computeAndApply();
      rafId = requestAnimationFrame(tick);
    };

    const onMouseMove = (e: MouseEvent) => {
      if (reducedMotion) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      mouseTargetX = nx * 14;
      mouseTargetY = ny * 8;
    };

    const onResize = () => {
      drawFrame(currentFrameRef.current);
      computeAndApply();
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
    };
  }, [totalFrames, clip1End]);

  return (
    <div
      aria-hidden="true"
      style={{ perspective: "1200px" }}
      className="flex fixed inset-0 z-[15] pointer-events-none select-none items-end justify-center overflow-hidden"
    >
      <div
        ref={stageRef}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-[320px] sm:w-[390px] lg:w-[440px] xl:w-[490px] h-[50vh] sm:h-[58vh] lg:h-[82vh] max-h-[780px] flex items-end justify-center will-change-transform origin-bottom"
      >
        {/* Scrubbed Standing / Outro Cutout Canvas */}
        <div ref={canvasLayerRef} className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/keyframes/hero-cutout.webp"
            alt=""
            className={`absolute inset-0 w-full h-full object-contain object-bottom transition-opacity duration-200 ${
              canvasReady ? "opacity-0" : "opacity-100"
            }`}
          />
          <canvas
            ref={canvasRef}
            className={`relative z-10 w-full h-full transition-opacity duration-200 ${
              canvasReady ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>

        {/* Seated About Cutout with gentle bottom fade */}
        <div
          ref={aboutLayerRef}
          className="absolute inset-0 opacity-0 flex items-end justify-center"
          style={{
            maskImage: "linear-gradient(to bottom, black 84%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 84%, transparent 100%)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/keyframes/about-cutout.webp"
            alt=""
            className="w-[96%] h-[96%] object-contain object-bottom"
          />
        </div>

        {/* True Alpha-Keyed Scroll-Scrubbed Work Desk + Laptop Typing Canvas */}
        <div
          ref={workLayerRef}
          className="absolute left-1/2 bottom-[2%] lg:bottom-0 w-[355px] sm:w-[440px] lg:w-[660px] xl:w-[760px] aspect-[16/9] opacity-0 flex items-end justify-center will-change-transform"
          style={{
            transform: "translate3d(-50%, 0, 0)",
            transformStyle: "preserve-3d",
          }}
        >
          <AlphaKeyedVideoCanvas
            src="/assets/video/work-typing.mp4"
            poster="/assets/keyframes/work-typing-poster.webp"
            scrollProgressRef={workProgressRef}
            activeRef={workActiveRef}
          />
        </div>
      </div>
    </div>
  );
}
