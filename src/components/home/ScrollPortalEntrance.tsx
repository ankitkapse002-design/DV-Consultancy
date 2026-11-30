"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DvLogo } from "@/components/brand/DvLogo";
import {
  WebGLFallbackBoundary,
  isWebGLAvailable,
} from "@/components/errors/WebGLFallbackBoundary";

const ScrollPortalScene = dynamic(
  () => import("@/components/three/ScrollPortalScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#141413]">
        <DvLogo variant="monogram" className="h-24 w-24 text-[#F5F3EE]" />
        <span className="mt-5 font-serif text-sm tracking-[0.38em] text-[#F5F3EE]/90 uppercase sm:text-base">
          CONSULTANCY
        </span>
      </div>
    ),
  }
);

/**
 * Scroll-driven 3D DV Monogram -> Glass Portal -> Website Reveal.
 * Uses a native sticky 100vh stage inside a 240vh scroll track synchronized
 * with GSAP ScrollTrigger (no DOM reparenting, no scroll locking, no instructions).
 */
export function ScrollPortalEntrance() {
  const trackRef = useRef<HTMLDivElement>(null);
  const ivoryVeilRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const wordmarkInnerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);

  const [enabled, setEnabled] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [webglOk, setWebglOk] = useState(true);
  const [scenePaused, setScenePaused] = useState(false);
  const completedRef = useRef<boolean>(false);

  const emitEntranceState = (completed: boolean) => {
    if (typeof window === "undefined") return;
    (window as Window & { __dvEntranceCompleted?: boolean }).__dvEntranceCompleted = completed;
    window.dispatchEvent(
      new CustomEvent("dv:entrance-state", { detail: { completed } })
    );
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hasHash = Boolean(window.location.hash);

    setReducedMotion(mq.matches);
    setIsMobile(window.innerWidth < 768);
    setWebglOk(isWebGLAvailable());

    // Bypass entrance track if user prefers reduced motion or navigated directly to a section hash
    if (mq.matches || hasHash) {
      setEnabled(false);
      completedRef.current = true;
      emitEntranceState(true);
      return;
    }

    // Entrance is active: hide chatbot until scroll transition completes
    completedRef.current = false;
    emitEntranceState(false);

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (!trackRef.current) return;

      ScrollTrigger.create({
        trigger: trackRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          progressRef.current = p;

          // Keep CONSULTANCY lockup clearly visible on initial load, fading cleanly before portal entry
          if (wordmarkRef.current) {
            const fadeOut = p > 0.3 ? Math.max(0, 1 - (p - 0.3) / 0.22) : 1;
            const pushScale = 1 + Math.min(0.18, p * 0.35);
            wordmarkRef.current.style.opacity = String(fadeOut);
            wordmarkRef.current.style.transform = `scale(${pushScale.toFixed(3)})`;
          }

          // Smoothly cross-fade dark portal into Warm Ivory (#F5F3EE) as user emerges into Hero
          if (ivoryVeilRef.current) {
            const veil = p > 0.78 ? Math.min(1, (p - 0.78) / 0.2) : 0;
            ivoryVeilRef.current.style.opacity = String(veil);
          }

          // Signal entrance completion only after portal transition reveals homepage
          if (!completedRef.current && p >= 0.96) {
            completedRef.current = true;
            setScenePaused(true);
            emitEntranceState(true);
          } else if (completedRef.current && p < 0.9) {
            completedRef.current = false;
            setScenePaused(false);
            emitEntranceState(false);
          }
        },
      });
    }, trackRef);

    let rafId = 0;
    let targetRx = 0;
    let targetRy = 0;
    let curRx = 0;
    let curRy = 0;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;

    const tickTilt = () => {
      rafId = 0;
      if (progressRef.current > 0.55) return;

      const dx = targetRx - curRx;
      const dy = targetRy - curRy;
      if (Math.abs(dx) < 0.02 && Math.abs(dy) < 0.02) {
        curRx = targetRx;
        curRy = targetRy;
        if (wordmarkInnerRef.current) {
          wordmarkInnerRef.current.style.transform = `perspective(900px) rotateX(${curRx.toFixed(2)}deg) rotateY(${curRy.toFixed(2)}deg)`;
        }
        return; // Settled: stop RAF until next pointer movement
      }

      curRx += dx * 0.08;
      curRy += dy * 0.08;
      if (wordmarkInnerRef.current) {
        wordmarkInnerRef.current.style.transform = `perspective(900px) rotateX(${curRx.toFixed(2)}deg) rotateY(${curRy.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(tickTilt);
    };

    const scheduleTilt = () => {
      if (!rafId && progressRef.current <= 0.55) {
        rafId = requestAnimationFrame(tickTilt);
      }
    };

    const resetTilt = () => {
      targetRx = 0;
      targetRy = 0;
      scheduleTilt();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || progressRef.current > 0.55) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetRy = nx * 7;
      targetRx = -ny * 5;
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(resetTilt, 2400);
      scheduleTilt();
    };

    const onPointerLeave = () => {
      if (idleTimer) clearTimeout(idleTimer);
      resetTilt();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (idleTimer) clearTimeout(idleTimer);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      ctx.revert();
    };
  }, []);

  if (!enabled) {
    return null;
  }

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className="relative h-[230vh] w-full bg-[#141413]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#141413]">
        {/* 3D Canvas or Static Architectural Fallback */}
        <div className="absolute inset-0">
          {webglOk ? (
            <WebGLFallbackBoundary
              fallback={
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#141413]">
                  <DvLogo variant="monogram" className="h-24 w-24 text-[#F5F3EE]" />
                  <span className="mt-5 font-serif text-sm tracking-[0.38em] text-[#F5F3EE]/90 uppercase sm:text-base">
                    CONSULTANCY
                  </span>
                </div>
              }
            >
              <ScrollPortalScene
                progressRef={progressRef}
                isMobile={isMobile}
                reducedMotion={reducedMotion}
                paused={scenePaused}
                onContextLost={() => setWebglOk(false)}
              />
            </WebGLFallbackBoundary>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#141413]">
              <DvLogo variant="monogram" className="h-24 w-24 text-[#F5F3EE]" />
              <span className="mt-5 font-serif text-sm tracking-[0.38em] text-[#F5F3EE]/90 uppercase sm:text-base">
                CONSULTANCY
              </span>
            </div>
          )}
        </div>

        {/* Corporate CONSULTANCY Lockup beneath the 3D DV Monogram */}
        <div
          ref={wordmarkRef}
          className="pointer-events-none absolute inset-x-0 top-1/2 z-10 flex justify-center px-4"
          style={{
            marginTop: "clamp(7rem, 20.5vh, 11.25rem)",
            opacity: 1,
          }}
        >
          <div
            ref={wordmarkInnerRef}
            className="flex flex-col items-center text-center will-change-transform"
          >
            <div
              aria-hidden="true"
              className="mb-3 h-px w-14 bg-gradient-to-r from-transparent via-[#C84B31]/80 to-transparent sm:w-20"
            />
            <span
              className="font-sans text-[13px] font-semibold tracking-[0.42em] uppercase sm:text-base sm:tracking-[0.5em] md:text-lg"
              style={{
                color: "#F5F3EE",
                textShadow:
                  "0 2px 14px rgba(0, 0, 0, 0.75), 0 1px 0 rgba(207, 201, 188, 0.25)",
                paddingLeft: "0.42em",
              }}
            >
              CONSULTANCY
            </span>
          </div>
        </div>

        {/* Seamless Warm Ivory Veil Transition into Hero */}
        <div
          ref={ivoryVeilRef}
          className="pointer-events-none absolute inset-0 z-20 bg-[#F5F3EE]"
          style={{ opacity: 0 }}
        />
      </div>
    </div>
  );
}
