"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { ViewportCanvas3D } from "@/components/three/ViewportCanvas3D";
import type { PointerRefState } from "@/components/three/AboutArchitectureScene";

const AboutArchitectureScene = dynamic(
  () => import("@/components/three/AboutArchitectureScene"),
  { ssr: false }
);

export function AboutArchitecture3D() {
  const pointerRef = useRef<PointerRefState>({
    x: 0,
    y: 0,
    active: false,
    lastMovedAt: 0,
  });

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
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

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 opacity-80">
      <ViewportCanvas3D>
        {({ isMobile, reducedMotion }) => (
          <AboutArchitectureScene
            pointerRef={pointerRef}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />
        )}
      </ViewportCanvas3D>
    </div>
  );
}
