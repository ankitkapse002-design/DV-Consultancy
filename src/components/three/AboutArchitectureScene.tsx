"use client";

import React, { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export interface PointerRefState {
  x: number;
  y: number;
  active: boolean;
  lastMovedAt: number;
}

function ArchitecturalRig({
  pointerRef,
  reducedMotion,
}: {
  pointerRef: React.MutableRefObject<PointerRefState>;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const backGroupRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const smoothPtr = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    const now = performance.now();
    const ptr = pointerRef.current;
    const isIdle = !ptr.active || now - ptr.lastMovedAt > 2600;
    const tx = isIdle || reducedMotion ? 0 : ptr.x;
    const ty = isIdle || reducedMotion ? 0 : ptr.y;

    smoothPtr.current.x = THREE.MathUtils.lerp(smoothPtr.current.x, tx, 0.05);
    smoothPtr.current.y = THREE.MathUtils.lerp(smoothPtr.current.y, ty, 0.05);

    const sx = smoothPtr.current.x;
    const sy = smoothPtr.current.y;
    const t = state.clock.getElapsedTime();

    const dist = Math.min(1, Math.hypot(sx, sy));
    const zoom = isIdle || reducedMotion ? 0 : (1 - dist) * 0.45 + 0.15;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, sx * 0.45, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, sy * 0.28, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 6.2 - zoom, 0.05);
    camera.lookAt(0, 0, -0.5);

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        sx * 0.16 + Math.sin(t * 0.25) * 0.04,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -sy * 0.1,
        0.05
      );
    }

    if (backGroupRef.current) {
      backGroupRef.current.position.x = THREE.MathUtils.lerp(
        backGroupRef.current.position.x,
        -sx * 0.24,
        0.04
      );
      backGroupRef.current.position.y = THREE.MathUtils.lerp(
        backGroupRef.current.position.y,
        -sy * 0.16,
        0.04
      );
    }

    if (lightRef.current) {
      lightRef.current.position.x = THREE.MathUtils.lerp(
        lightRef.current.position.x,
        sx * 4.0,
        0.07
      );
      lightRef.current.position.y = THREE.MathUtils.lerp(
        lightRef.current.position.y,
        sy * 2.5,
        0.07
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 5, 4]} intensity={0.9} color="#F5F3EE" />
      <pointLight
        ref={lightRef}
        position={[1.5, 0.5, 3]}
        intensity={1.6}
        color="#C84B31"
        distance={11}
      />

      <group ref={groupRef} position={[1.4, 0, -0.4]}>
        <mesh position={[-0.6, 0.2, 0.4]} rotation={[0, 0.35, 0]}>
          <boxGeometry args={[1.6, 2.5, 0.04]} />
          <meshStandardMaterial
            color="#F5F3EE"
            transparent
            opacity={0.09}
            roughness={0.18}
            metalness={0.22}
          />
        </mesh>
        <mesh position={[0.45, -0.15, -0.15]} rotation={[0, -0.25, 0]}>
          <boxGeometry args={[1.4, 2.2, 0.04]} />
          <meshStandardMaterial
            color="#C84B31"
            transparent
            opacity={0.11}
            roughness={0.22}
            metalness={0.25}
          />
        </mesh>
      </group>

      <group ref={backGroupRef} position={[-0.5, 0, -2.0]}>
        <mesh rotation={[0.3, 0.4, 0]}>
          <torusGeometry args={[2.1, 0.012, 10, 72]} />
          <meshStandardMaterial color="#CFC9BC" transparent opacity={0.18} />
        </mesh>
      </group>
    </>
  );
}

export default function AboutArchitectureScene({
  pointerRef,
  isMobile,
  reducedMotion,
}: {
  pointerRef: React.MutableRefObject<PointerRefState>;
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.2] : [1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <ArchitecturalRig pointerRef={pointerRef} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
