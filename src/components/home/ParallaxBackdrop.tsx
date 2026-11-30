"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";

interface ParallaxBackdropProps {
  src: string;
  alt?: string;
  depth?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * GPU-accelerated pointer-driven parallax layer for editorial photography.
 * Runs its animation loop only when visible AND actively interpolating,
 * consuming 0% CPU when idle or offscreen.
 */
export function ParallaxBackdrop({
  src,
  alt = "",
  depth = 14,
  className = "opacity-20",
  sizes = "100vw",
  priority = false,
}: ParallaxBackdropProps) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;
    let isVisible = false;

    const tick = () => {
      rafId = 0;
      if (!isVisible) return;

      const dx = targetX - currentX;
      const dy = targetY - currentY;

      if (Math.abs(dx) < 0.04 && Math.abs(dy) < 0.04) {
        currentX = targetX;
        currentY = targetY;
        if (layerRef.current) {
          layerRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) scale(1.06)`;
        }
        return; // Settled: stop RAF loop until next movement
      }

      currentX += dx * 0.065;
      currentY += dy * 0.065;

      if (layerRef.current) {
        layerRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) scale(1.06)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (!rafId && isVisible) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const el = layerRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            isVisible = entry.isIntersecting;
            if (isVisible) {
              scheduleTick();
            } else if (rafId) {
              cancelAnimationFrame(rafId);
              rafId = 0;
            }
          }
        },
        { rootMargin: "160px 0px" }
      );
      observer.observe(el);
    } else {
      isVisible = true;
    }

    const resetToNeutral = () => {
      targetX = 0;
      targetY = 0;
      scheduleTick();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible || e.pointerType === "touch") return;
      targetX = ((e.clientX / window.innerWidth) * 2 - 1) * -depth;
      targetY = ((e.clientY / window.innerHeight) * 2 - 1) * -depth;
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(resetToNeutral, 2600);
      scheduleTick();
    };

    const onPointerLeave = () => {
      if (idleTimer) clearTimeout(idleTimer);
      resetToNeutral();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (idleTimer) clearTimeout(idleTimer);
      observer?.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [depth]);

  return (
    <div
      ref={layerRef}
      aria-hidden={alt === ""}
      className="pointer-events-none absolute inset-0 will-change-transform"
      style={{ transform: "scale(1.06)" }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover ${className}`}
      />
    </div>
  );
}
