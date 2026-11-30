"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  WebGLFallbackBoundary,
  isWebGLAvailable,
} from "@/components/errors/WebGLFallbackBoundary";

interface ViewportCanvas3DProps {
  children: (opts: { isMobile: boolean; reducedMotion: boolean }) => React.ReactNode;
  fallback?: React.ReactNode;
  className?: string;
  rootMargin?: string;
}

/**
 * Mounts WebGL 3D scenes only when near/inside the viewport and after
 * the entrance transition completes, preventing WebGL context exhaustion.
 */
export function ViewportCanvas3D({
  children,
  fallback = null,
  className = "h-full w-full",
  rootMargin = "300px 0px",
}: ViewportCanvas3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [entranceReady, setEntranceReady] = useState(false);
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
      setEntranceReady(true);
    }

    const onEntranceChange = (e: Event) => {
      const custom = e as CustomEvent<{ completed: boolean }>;
      if (custom.detail?.completed) {
        setEntranceReady(true);
      }
    };
    window.addEventListener("dv:entrance-state", onEntranceChange);

    const el = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            setInView(entry.isIntersecting);
          }
        },
        { rootMargin }
      );
      observer.observe(el);
    } else {
      setInView(true);
    }

    return () => {
      window.removeEventListener("dv:entrance-state", onEntranceChange);
      observer?.disconnect();
    };
  }, [rootMargin]);

  const shouldRender = entranceReady && inView && webglOk && !reducedMotion;

  return (
    <div ref={containerRef} className={className}>
      {shouldRender ? (
        <WebGLFallbackBoundary fallback={fallback}>
          {children({ isMobile, reducedMotion })}
        </WebGLFallbackBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
