"use client";

import React, { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { DvMonogram3D } from "./DvMonogram3D";

interface ScrollPortalSceneProps {
  progressRef: React.MutableRefObject<number>;
  isMobile: boolean;
  reducedMotion: boolean;
  paused?: boolean;
  onContextLost?: () => void;
}

function CameraAndLightRig({
  progressRef,
  reducedMotion,
}: {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const pointerLightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const p = progressRef.current;

    // Camera Journey:
    // Phase 1 (0.0 -> 0.2): z = 6.4
    // Phase 2 (0.2 -> 0.45): z = 6.4 -> 3.6
    // Phase 3 (0.45 -> 0.72): z = 3.6 -> 2.1
    // Phase 4 (0.72 -> 1.0): z = 2.1 -> -2.0 (flying through portal)
    const targetZ = THREE.MathUtils.lerp(6.4, -2.0, THREE.MathUtils.smoothstep(p, 0.08, 0.96));
    const pointerOffsetX = reducedMotion ? 0 : state.pointer.x * 0.22;
    const pointerOffsetY = reducedMotion ? 0 : state.pointer.y * 0.16;

    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.12);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointerOffsetX, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointerOffsetY, 0.06);
    camera.lookAt(0, 0, -1.5);

    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = 42 + THREE.MathUtils.smoothstep(p, 0.65, 1.0) * 14;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.1);
        camera.updateProjectionMatrix();
      }
    }

    // Cursor-responsive lighting direction
    if (pointerLightRef.current && !reducedMotion) {
      pointerLightRef.current.position.x = THREE.MathUtils.lerp(
        pointerLightRef.current.position.x,
        state.pointer.x * 4.5,
        0.08
      );
      pointerLightRef.current.position.y = THREE.MathUtils.lerp(
        pointerLightRef.current.position.y,
        state.pointer.y * 3.5,
        0.08
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 5]} intensity={1.5} color="#F5F3EE" />
      <directionalLight position={[-4, -3, 2]} intensity={0.65} color="#CFC9BC" />
      <pointLight
        ref={pointerLightRef}
        position={[0, 0, 3.8]}
        intensity={1.6}
        color="#C84B31"
        distance={12}
      />
    </>
  );
}

export default function ScrollPortalScene({
  progressRef,
  isMobile,
  reducedMotion,
  paused = false,
  onContextLost,
}: ScrollPortalSceneProps) {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        frameloop={paused ? "never" : "always"}
        dpr={isMobile ? [1, 1.15] : [1, 1.5]}
        camera={{ position: [0, 0, 6.4], fov: 42 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            onContextLost?.();
          });
        }}
      >
        <color attach="background" args={["#141413"]} />
        <fog attach="fog" args={["#141413", 4.5, 13.5]} />
        <CameraAndLightRig progressRef={progressRef} reducedMotion={reducedMotion} />
        <DvMonogram3D
          progressRef={progressRef}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
