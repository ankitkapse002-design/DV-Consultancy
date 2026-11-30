"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";

export interface GlobePointerState {
  x: number;
  y: number;
  active: boolean;
  lastMovedAt: number;
}

function latLngToVec3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function GlobeWorld({
  pointerRef,
  reducedMotion,
}: {
  pointerRef: React.MutableRefObject<GlobePointerState>;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const globeGroupRef = useRef<THREE.Group>(null);
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);
  const lightRef = useRef<THREE.PointLight>(null);
  const smoothPtr = useRef({ x: 0, y: 0 });

  const { arcs, beziers, hubPoints } = useMemo(() => {
    const r = 1.15;
    // Nagpur / India origin
    const nagpur = latLngToVec3(21.15, 79.08, r);
    const hubs = [
      latLngToVec3(51.5, -0.12, r), // London / Europe
      latLngToVec3(25.2, 55.27, r), // Dubai / Middle East
      latLngToVec3(43.65, -79.38, r), // Toronto / North America
      latLngToVec3(1.35, 103.82, r), // Singapore / APAC
      latLngToVec3(-33.86, 151.2, r), // Sydney / Australia
    ];

    const arcPoints: THREE.Vector3[][] = [];
    const rawCurves: THREE.QuadraticBezierCurve3[] = [];

    hubs.forEach((dest) => {
      const mid = nagpur.clone().add(dest).multiplyScalar(0.5);
      const dist = nagpur.distanceTo(dest);
      mid.normalize().multiplyScalar(r + dist * 0.34);
      const curve = new THREE.QuadraticBezierCurve3(nagpur, mid, dest);
      rawCurves.push(curve);
      arcPoints.push(curve.getPoints(32));
    });

    return { arcs: arcPoints, beziers: rawCurves, hubPoints: [nagpur, ...hubs] };
  }, []);

  useFrame((state, delta) => {
    const now = performance.now();
    const ptr = pointerRef.current;
    const isIdle = !ptr.active || now - ptr.lastMovedAt > 2600;
    const tx = isIdle || reducedMotion ? 0 : ptr.x;
    const ty = isIdle || reducedMotion ? 0 : ptr.y;

    smoothPtr.current.x = THREE.MathUtils.lerp(smoothPtr.current.x, tx, 0.06);
    smoothPtr.current.y = THREE.MathUtils.lerp(smoothPtr.current.y, ty, 0.06);

    const sx = smoothPtr.current.x;
    const sy = smoothPtr.current.y;

    const dist = Math.min(1, Math.hypot(sx, sy));
    const zoom = isIdle || reducedMotion ? 0 : (1 - dist) * 0.45 + 0.12;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, sx * 0.4, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, sy * 0.3, 0.06);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 3.85 - zoom, 0.06);
    camera.lookAt(0, 0, 0);

    if (globeGroupRef.current && !reducedMotion) {
      globeGroupRef.current.rotation.y += delta * 0.14;
      globeGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        globeGroupRef.current.rotation.x,
        0.22 + sy * 0.25,
        0.06
      );
      globeGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        globeGroupRef.current.rotation.z,
        -sx * 0.14,
        0.06
      );
    }

    if (!reducedMotion) {
      const elapsed = state.clock.getElapsedTime();
      beziers.forEach((curve, idx) => {
        const mesh = pulseRefs.current[idx];
        if (!mesh) return;
        const t = (elapsed * (0.28 + idx * 0.03) + idx * 0.2) % 1;
        mesh.position.copy(curve.getPoint(t));
      });
    }

    if (lightRef.current) {
      lightRef.current.position.x = THREE.MathUtils.lerp(
        lightRef.current.position.x,
        sx * 3.5,
        0.08
      );
      lightRef.current.position.y = THREE.MathUtils.lerp(
        lightRef.current.position.y,
        sy * 3.0,
        0.08
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 4, 4]} intensity={1.15} color="#FAF9F6" />
      <pointLight ref={lightRef} position={[0, 1, 3]} intensity={1.4} color="#C84B31" distance={9} />

      <group ref={globeGroupRef} rotation={[0.22, -1.2, 0]}>
        {/* Inner Translucent Glass Core */}
        <mesh>
          <sphereGeometry args={[1.1, 24, 24]} />
          <meshStandardMaterial
            color="#FAF9F6"
            transparent
            opacity={0.32}
            roughness={0.18}
            metalness={0.1}
          />
        </mesh>

        {/* Architectural Meridian Wireframe */}
        <mesh>
          <sphereGeometry args={[1.14, 24, 18]} />
          <meshStandardMaterial color="#CFC9BC" wireframe transparent opacity={0.55} />
        </mesh>

        {/* Orbital Ring */}
        <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[1.52, 0.01, 10, 84]} />
          <meshStandardMaterial color="#C84B31" transparent opacity={0.42} />
        </mesh>

        {/* Global Hub Nodes */}
        {hubPoints.map((pt, idx) => (
          <mesh key={`hub-${idx}`} position={pt}>
            <sphereGeometry args={[idx === 0 ? 0.055 : 0.038, 14, 14]} />
            <meshStandardMaterial
              color={idx === 0 ? "#C84B31" : "#141413"}
              emissive={idx === 0 ? "#C84B31" : "#000000"}
              emissiveIntensity={idx === 0 ? 0.45 : 0}
            />
          </mesh>
        ))}

        {/* International Pathways & Travelling Pulses */}
        {arcs.map((pts, idx) => (
          <React.Fragment key={`globe-arc-${idx}`}>
            <Line
              points={pts}
              color="#C84B31"
              lineWidth={1.35}
              transparent
              opacity={0.72}
            />
            <mesh
              ref={(el) => {
                pulseRefs.current[idx] = el;
              }}
            >
              <sphereGeometry args={[0.028, 10, 10]} />
              <meshBasicMaterial color="#141413" />
            </mesh>
          </React.Fragment>
        ))}
      </group>
    </>
  );
}

export default function OverseasGlobeScene({
  pointerRef,
  isMobile,
  reducedMotion,
}: {
  pointerRef: React.MutableRefObject<GlobePointerState>;
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.6]}
        camera={{ position: [0, 0, 3.85], fov: 40 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <GlobeWorld pointerRef={pointerRef} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
