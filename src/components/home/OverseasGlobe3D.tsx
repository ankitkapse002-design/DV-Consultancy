"use client";

import React, { useRef } from "react";
import dynamic from "next/dynamic";
import { ViewportCanvas3D } from "@/components/three/ViewportCanvas3D";
import type { GlobePointerState } from "@/components/three/OverseasGlobeScene";

const OverseasGlobeScene = dynamic(
  () => import("@/components/three/OverseasGlobeScene"),
  { ssr: false }
);

export function OverseasGlobe3D({ className = "h-48 w-full" }: { className?: string }) {
  const pointerRef = useRef<GlobePointerState>({
    x: 0,
    y: 0,
    active: false,
    lastMovedAt: 0,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current = {
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
      active: true,
      lastMovedAt: performance.now(),
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className}
    >
      <ViewportCanvas3D>
        {({ isMobile, reducedMotion }) => (
          <OverseasGlobeScene
            pointerRef={pointerRef}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />
        )}
      </ViewportCanvas3D>
    </div>
  );
}
