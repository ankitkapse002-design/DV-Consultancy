"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  WebGLFallbackBoundary,
  isWebGLAvailable,
} from "@/components/errors/WebGLFallbackBoundary";
import { DvLogo } from "@/components/brand/DvLogo";
import type { PointerState } from "@/components/three/HeroConnectionScene";

const HeroConnectionScene = dynamic(
  () => import("@/components/three/HeroConnectionScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <DvLogo variant="monogram" className="h-20 w-20 opacity-40" />
      </div>
    ),
  }
);

/**
 * Mouse-controlled & scroll-responsive 3D Hero Environment.
 * Activates only after the initial 3D entrance completes.
 */
export function HeroConnection3D() {
  const scrollProgressRef = useRef<number>(0);
  const pointerRef = useRef<PointerState>({
    x: 0,
    y: 0,
    active: false,
    lastMovedAt: 0,
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    setIsMobile(window.innerWidth < 768);
    setWebglOk(isWebGLAvailable());

    const win = window as Window & { __dvEntranceCompleted?: boolean };
    if (mq.matches || win.__dvEntranceCompleted) {
      setReady(true);
    }

    const onEntranceChange = (e: Event) => {
      const custom = e as CustomEvent<{ completed: boolean }>;
      if (custom.detail?.completed) {
        setReady(true);
      }
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (mq.matches) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      pointerRef.current = {
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
        active: true,
        lastMovedAt: performance.now(),
      };
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener("dv:entrance-state", onEntranceChange);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    onScroll();

    const el = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            setInView(entry.isIntersecting);
          }
        },
        { rootMargin: "200px 0px" }
      );
      observer.observe(el);
    }

    return () => {
      observer?.disconnect();
      window.removeEventListener("dv:entrance-state", onEntranceChange);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  if (!ready || !webglOk || reducedMotion) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <DvLogo variant="monogram" className="h-24 w-24" />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="h-full w-full">
      <WebGLFallbackBoundary
        fallback={
          <div className="flex h-full w-full items-center justify-center">
            <DvLogo variant="monogram" className="h-24 w-24" />
          </div>
        }
      >
        <HeroConnectionScene
          scrollProgressRef={scrollProgressRef}
          pointerRef={pointerRef}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          paused={!inView}
          onContextLost={() => setWebglOk(false)}
        />
      </WebGLFallbackBoundary>
    </div>
  );
}
