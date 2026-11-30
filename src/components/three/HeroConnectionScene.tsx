"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Line } from "@react-three/drei";
import * as THREE from "three";

export interface PointerState {
  x: number;
  y: number;
  active: boolean;
  lastMovedAt: number;
}

interface HeroConnectionSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<PointerState>;
  isMobile: boolean;
  reducedMotion: boolean;
  paused?: boolean;
  onContextLost?: () => void;
}

function InteractiveWorld({
  scrollProgressRef,
  pointerRef,
  isMobile,
  reducedMotion,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<PointerState>;
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const foregroundRef = useRef<THREE.Group>(null);
  const midgroundRef = useRef<THREE.Group>(null);
  const backgroundRef = useRef<THREE.Group>(null);
  const globeRef = useRef<THREE.Group>(null);
  const cursorLightRef = useRef<THREE.PointLight>(null);
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);

  const smoothPointer = useRef({ x: 0, y: 0 });

  const { curves, bezierCurves, candidateNodes, employerNodes, dustPositions } = useMemo(() => {
    const candidates: [number, number, number][] = isMobile
      ? [
          [-2.0, -0.45, 0.2],
          [-1.4, 0.65, -0.35],
          [-2.2, 0.25, -0.85],
        ]
      : [
          [-2.45, -0.55, 0.35],
          [-1.75, 0.78, -0.25],
          [-2.65, 0.35, -0.95],
          [-1.35, -0.85, -0.6],
        ];

    const employers: [number, number, number][] = isMobile
      ? [
          [1.95, 0.55, 0.15],
          [1.5, -0.55, -0.45],
          [2.2, -0.1, -0.8],
        ]
      : [
          [2.35, 0.68, 0.25],
          [1.7, -0.68, -0.35],
          [2.55, -0.1, -0.9],
          [1.25, 0.85, -0.75],
        ];

    const generatedCurves: THREE.Vector3[][] = [];
    const rawBeziers: THREE.QuadraticBezierCurve3[] = [];
    for (let i = 0; i < candidates.length; i++) {
      const start = new THREE.Vector3(...candidates[i]);
      const end = new THREE.Vector3(...employers[i % employers.length]);
      const mid = start.clone().lerp(end, 0.5);
      mid.y += i % 2 === 0 ? 0.85 : -0.68;
      mid.z += 0.45;
      const bezier = new THREE.QuadraticBezierCurve3(start, mid, end);
      rawBeziers.push(bezier);
      generatedCurves.push(bezier.getPoints(28));
    }

    const dustCount = isMobile ? 28 : 64;
    const dust = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const angle = i * 2.39996;
      const radius = 1.4 + (i % 7) * 0.42;
      dust[i * 3] = Math.cos(angle) * radius;
      dust[i * 3 + 1] = Math.sin(angle) * radius * 0.65;
      dust[i * 3 + 2] = -((i % 8) * 0.45) - 0.5;
    }

    return {
      curves: generatedCurves,
      bezierCurves: rawBeziers,
      candidateNodes: candidates,
      employerNodes: employers,
      dustPositions: dust,
    };
  }, [isMobile]);

  useFrame((state, delta) => {
    const now = performance.now();
    const ptr = pointerRef.current;
    const isIdle = !ptr.active || now - ptr.lastMovedAt > 2600;

    // Gradually return to default resting position when inactive or cursor leaves
    const targetPx = isIdle || reducedMotion ? 0 : ptr.x;
    const targetPy = isIdle || reducedMotion ? 0 : ptr.y;

    smoothPointer.current.x = THREE.MathUtils.lerp(smoothPointer.current.x, targetPx, 0.055);
    smoothPointer.current.y = THREE.MathUtils.lerp(smoothPointer.current.y, targetPy, 0.055);

    const sx = smoothPointer.current.x;
    const sy = smoothPointer.current.y;
    const scrollP = scrollProgressRef.current;

    // 1. Cursor-to-Camera X, Y & Distance-based 3D Zoom
    const distFromCenter = Math.min(1, Math.hypot(sx, sy));
    const zoomOffset = isIdle || reducedMotion ? 0 : (1 - distFromCenter) * 0.65 + 0.2;
    const targetCamX = sx * 0.62;
    const targetCamY = 0.08 + sy * 0.42 - scrollP * 0.25;
    const targetCamZ = 5.8 - zoomOffset + scrollP * 0.45;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.055);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.055);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.05);
    camera.lookAt(sx * 0.14, sy * 0.1, -0.35);

    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = 40 - zoomOffset * 3.2;
      if (Math.abs(camera.fov - targetFov) > 0.04) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.06);
        camera.updateProjectionMatrix();
      }
    }

    // Animate light pulses along opportunity curves
    if (!reducedMotion) {
      const elapsed = state.clock.getElapsedTime();
      bezierCurves.forEach((curve, idx) => {
        const mesh = pulseRefs.current[idx];
        if (!mesh) return;
        const t = (elapsed * (0.24 + idx * 0.04) + idx * 0.27) % 1;
        const pos = curve.getPoint(t);
        mesh.position.copy(pos);
      });
    }

    // 2. Multi-Speed Depth Layers (Foreground > Midground > Background)
    if (foregroundRef.current) {
      foregroundRef.current.position.x = THREE.MathUtils.lerp(
        foregroundRef.current.position.x,
        -sx * 0.45,
        0.06
      );
      foregroundRef.current.position.y = THREE.MathUtils.lerp(
        foregroundRef.current.position.y,
        -sy * 0.32,
        0.06
      );
      foregroundRef.current.rotation.y = THREE.MathUtils.lerp(
        foregroundRef.current.rotation.y,
        sx * 0.24 + scrollP * 0.4,
        0.06
      );
    }

    if (midgroundRef.current) {
      midgroundRef.current.rotation.y = THREE.MathUtils.lerp(
        midgroundRef.current.rotation.y,
        sx * 0.16 + scrollP * 0.5,
        0.05
      );
      midgroundRef.current.rotation.x = THREE.MathUtils.lerp(
        midgroundRef.current.rotation.x,
        -sy * 0.1 - scrollP * 0.14,
        0.05
      );
    }

    if (backgroundRef.current) {
      backgroundRef.current.position.x = THREE.MathUtils.lerp(
        backgroundRef.current.position.x,
        sx * 0.18,
        0.04
      );
      backgroundRef.current.position.y = THREE.MathUtils.lerp(
        backgroundRef.current.position.y,
        sy * 0.12,
        0.04
      );
    }

    // 3. Subtle 3D Globe Rotation (Global Opportunities)
    if (globeRef.current && !reducedMotion) {
      globeRef.current.rotation.y += delta * 0.12;
      globeRef.current.rotation.x = THREE.MathUtils.lerp(
        globeRef.current.rotation.x,
        sy * 0.2,
        0.05
      );
    }

    // 4. Cursor-Responsive Lighting for Realistic Glass Reflections
    if (cursorLightRef.current) {
      cursorLightRef.current.position.x = THREE.MathUtils.lerp(
        cursorLightRef.current.position.x,
        sx * 4.2,
        0.08
      );
      cursorLightRef.current.position.y = THREE.MathUtils.lerp(
        cursorLightRef.current.position.y,
        sy * 3.2,
        0.08
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 6, 5]} intensity={1.3} color="#FAF9F6" />
      <pointLight
        ref={cursorLightRef}
        position={[0, 0.5, 3.6]}
        intensity={1.45}
        color="#C84B31"
        distance={11}
      />

      {/* FOREGROUND LAYER: Dimensional Frosted Glass Fins (Fastest Parallax) */}
      <group ref={foregroundRef}>
        <Float speed={reducedMotion ? 0 : 1.0} floatIntensity={0.14} rotationIntensity={0.04}>
          <mesh position={[-0.7, 0.12, 0.75]} rotation={[0, 0.28, 0]}>
            <boxGeometry args={[1.15, 2.25, 0.05]} />
            <meshStandardMaterial
              color="#FFFFFF"
              transparent
              opacity={0.26}
              roughness={0.14}
              metalness={0.15}
            />
          </mesh>

          <mesh position={[0.85, -0.14, 0.95]} rotation={[0, -0.24, 0]}>
            <boxGeometry args={[1.05, 1.95, 0.05]} />
            <meshStandardMaterial
              color="#FAF9F6"
              transparent
              opacity={0.3}
              roughness={0.14}
              metalness={0.16}
            />
          </mesh>

          <mesh position={[0.08, 0.52, 0.45]} rotation={[0.1, 0.08, -0.06]}>
            <boxGeometry args={[1.45, 0.72, 0.04]} />
            <meshStandardMaterial
              color="#C84B31"
              transparent
              opacity={0.11}
              roughness={0.2}
              metalness={0.15}
            />
          </mesh>
        </Float>
      </group>

      {/* MIDGROUND LAYER: People, Connections & Global Opportunities Globe */}
      <group ref={midgroundRef}>
        {/* Subtle 3D Globe representing Global Opportunities */}
        <group ref={globeRef} position={[0, 0.05, -0.45]}>
          <mesh>
            <sphereGeometry args={[0.92, 20, 16]} />
            <meshStandardMaterial
              color="#CFC9BC"
              wireframe
              transparent
              opacity={0.42}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.86, 20, 20]} />
            <meshStandardMaterial
              color="#FAF9F6"
              transparent
              opacity={0.18}
              roughness={0.2}
            />
          </mesh>
        </group>

        {/* Candidate Forms (Warm Charcoal & Stone) */}
        {candidateNodes.map((pos, idx) => (
          <group key={`cand-${idx}`} position={pos}>
            <mesh position={[0, 0.24, 0]}>
              <sphereGeometry args={[0.1, 18, 18]} />
              <meshStandardMaterial color="#141413" metalness={0.5} roughness={0.28} />
            </mesh>
            <mesh position={[0, -0.06, 0]}>
              <capsuleGeometry args={[0.085, 0.26, 8, 14]} />
              <meshStandardMaterial color="#5C5A55" metalness={0.35} roughness={0.4} />
            </mesh>
          </group>
        ))}

        {/* Employer / Opportunity Forms (Terracotta & Charcoal) */}
        {employerNodes.map((pos, idx) => (
          <group key={`emp-${idx}`} position={pos}>
            <mesh position={[0, 0.24, 0]}>
              <sphereGeometry args={[0.1, 18, 18]} />
              <meshStandardMaterial color="#C84B31" metalness={0.58} roughness={0.22} />
            </mesh>
            <mesh position={[0, -0.06, 0]}>
              <capsuleGeometry args={[0.09, 0.28, 8, 14]} />
              <meshStandardMaterial color="#141413" metalness={0.6} roughness={0.25} />
            </mesh>
          </group>
        ))}

        {/* Interconnected Light Pathways + Travelling Opportunity Pulses */}
        {curves.map((pts, idx) => (
          <React.Fragment key={`arc-${idx}`}>
            <Line
              points={pts}
              color={idx % 2 === 0 ? "#C84B31" : "#5C5A55"}
              lineWidth={1.35}
              transparent
              opacity={idx % 2 === 0 ? 0.62 : 0.36}
            />
            <mesh
              ref={(el) => {
                pulseRefs.current[idx] = el;
              }}
            >
              <sphereGeometry args={[0.042, 12, 12]} />
              <meshBasicMaterial
                color={idx % 2 === 0 ? "#C84B31" : "#141413"}
                transparent
                opacity={0.85}
              />
            </mesh>
          </React.Fragment>
        ))}
      </group>

      {/* BACKGROUND LAYER: Distant Architectural Orbit Ring & Depth Dust (Slowest Parallax) */}
      <group ref={backgroundRef} position={[0, 0, -2.2]}>
        <mesh rotation={[Math.PI / 2.8, 0.2, 0]}>
          <torusGeometry args={[2.6, 0.014, 12, 96]} />
          <meshStandardMaterial color="#CFC9BC" transparent opacity={0.45} />
        </mesh>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[dustPositions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            size={0.032}
            color="#C84B31"
            transparent
            opacity={0.38}
            sizeAttenuation
          />
        </points>
      </group>
    </>
  );
}

export default function HeroConnectionScene({
  scrollProgressRef,
  pointerRef,
  isMobile,
  reducedMotion,
  paused = false,
  onContextLost,
}: HeroConnectionSceneProps) {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        frameloop={paused ? "never" : "always"}
        dpr={isMobile ? [1, 1.15] : [1, 1.5]}
        camera={{ position: [0, 0.08, 5.8], fov: 40 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            onContextLost?.();
          });
        }}
      >
        <InteractiveWorld
          scrollProgressRef={scrollProgressRef}
          pointerRef={pointerRef}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
