"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface DvMonogram3DProps {
  progressRef: React.MutableRefObject<number>;
  isMobile: boolean;
  reducedMotion: boolean;
}

/**
 * Genuine 3D extruded geometry recreating the approved D V Consultancy monogram:
 * - Architectural D frame with inner cutout
 * - Forward-breaking V aperture in terracotta metallic-glass
 * - Concentric frosted glass portal frames that expand during Phase 3-4
 */
export function DvMonogram3D({
  progressRef,
  isMobile,
  reducedMotion,
}: DvMonogram3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const dMeshRef = useRef<THREE.Mesh>(null);
  const vMeshRef = useRef<THREE.Mesh>(null);
  const portalOuterRef = useRef<THREE.Mesh>(null);
  const portalInnerRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const { dGeometry, vGeometry, portalFrameGeo, particlePositions } = useMemo(() => {
    // 1. Extruded Architectural "D" Frame (centered around origin)
    const dOuter = new THREE.Shape();
    dOuter.moveTo(-0.95, -0.95);
    dOuter.lineTo(-0.15, -0.95);
    dOuter.absarc(-0.15, 0, 0.95, -Math.PI / 2, Math.PI / 2, false);
    dOuter.lineTo(-0.95, 0.95);
    dOuter.closePath();

    const dHole = new THREE.Path();
    dHole.moveTo(-0.68, -0.68);
    dHole.lineTo(-0.15, -0.68);
    dHole.absarc(-0.15, 0, 0.68, -Math.PI / 2, Math.PI / 2, false);
    dHole.lineTo(-0.68, 0.68);
    dHole.closePath();
    dOuter.holes.push(dHole);

    const dGeo = new THREE.ExtrudeGeometry(dOuter, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.025,
      bevelSegments: 3,
      curveSegments: 32,
    });
    dGeo.center();

    // 2. Extruded Forward-Breaking "V" Blade
    const vShape = new THREE.Shape();
    vShape.moveTo(-0.42, 0.48);
    vShape.lineTo(-0.18, 0.48);
    vShape.lineTo(0.08, -0.22);
    vShape.lineTo(0.86, 0.92);
    vShape.lineTo(1.12, 0.92);
    vShape.lineTo(0.16, -0.58);
    vShape.lineTo(-0.04, -0.58);
    vShape.closePath();

    const vGeo = new THREE.ExtrudeGeometry(vShape, {
      depth: 0.26,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.02,
      bevelSegments: 3,
    });
    vGeo.center();

    // 3. Dimensional Glass Portal Frame (square-arch ring)
    const pOuter = new THREE.Shape();
    pOuter.moveTo(-1.55, -1.55);
    pOuter.lineTo(1.55, -1.55);
    pOuter.lineTo(1.55, 1.55);
    pOuter.lineTo(-1.55, 1.55);
    pOuter.closePath();

    const pHole = new THREE.Path();
    pHole.moveTo(-1.32, -1.32);
    pHole.lineTo(-1.32, 1.32);
    pHole.lineTo(1.32, 1.32);
    pHole.lineTo(1.32, -1.32);
    pHole.closePath();
    pOuter.holes.push(pHole);

    const pGeo = new THREE.ExtrudeGeometry(pOuter, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    pGeo.center();

    // 4. Subtle Atmospheric Particles (reduced on mobile)
    const count = isMobile ? 36 : 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = i * 2.39996;
      const radius = 1.8 + (i % 6) * 0.45;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius * 0.65;
      positions[i * 3 + 2] = -((i % 10) * 0.6) + 1.5;
    }

    return {
      dGeometry: dGeo,
      vGeometry: vGeo,
      portalFrameGeo: pGeo,
      particlePositions: positions,
    };
  }, [isMobile]);

  // Clean GPU disposal on unmount
  useEffect(() => {
    return () => {
      dGeometry.dispose();
      vGeometry.dispose();
      portalFrameGeo.dispose();
    };
  }, [dGeometry, vGeometry, portalFrameGeo]);

  useFrame((state, delta) => {
    const p = progressRef.current; // 0..1
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      // Gentle controlled idle rotation + subtle pointer parallax
      const idleRotY = reducedMotion ? 0 : Math.sin(t * 0.35) * 0.14;
      const pointerX = reducedMotion ? 0 : state.pointer.y * 0.1;
      const pointerY = reducedMotion ? 0 : state.pointer.x * 0.14;

      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        pointerX,
        0.05
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        idleRotY + pointerY,
        0.05
      );
    }

    // Phase 3 Transformation (0.45 -> 0.78): D & V separate smoothly as portal expands
    const transformT = THREE.MathUtils.smoothstep(p, 0.45, 0.78);
    if (dMeshRef.current) {
      dMeshRef.current.position.x = -0.15 - transformT * 0.85;
      dMeshRef.current.position.z = transformT * 0.4;
      dMeshRef.current.rotation.y = -transformT * 0.45;
    }
    if (vMeshRef.current) {
      vMeshRef.current.position.x = 0.25 + transformT * 0.85;
      vMeshRef.current.position.z = 0.18 + transformT * 0.55;
      vMeshRef.current.rotation.y = transformT * 0.45;
    }

    // Glass Portal Rings expand from behind monogram into full gateway
    const portalScale = 0.75 + THREE.MathUtils.smoothstep(p, 0.3, 0.85) * 1.9;
    if (portalOuterRef.current) {
      portalOuterRef.current.scale.setScalar(portalScale);
      portalOuterRef.current.rotation.z = p * 0.45;
    }
    if (portalInnerRef.current) {
      portalInnerRef.current.scale.setScalar(portalScale * 0.76);
      portalInnerRef.current.rotation.z = -p * 0.6;
    }

    if (particlesRef.current && !reducedMotion) {
      particlesRef.current.rotation.z += delta * 0.025;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Extruded Architectural D */}
      <mesh ref={dMeshRef} geometry={dGeometry} position={[-0.15, 0, 0]} castShadow>
        <meshStandardMaterial
          color="#CFC9BC"
          metalness={0.86}
          roughness={0.22}
        />
      </mesh>

      {/* Extruded Forward-Breaking V */}
      <mesh ref={vMeshRef} geometry={vGeometry} position={[0.25, 0.08, 0.18]} castShadow>
        <meshStandardMaterial
          color="#C84B31"
          metalness={0.68}
          roughness={0.18}
          emissive="#C84B31"
          emissiveIntensity={0.12}
        />
      </mesh>

      {/* Dimensional Frosted Glass Portal Frames */}
      <mesh ref={portalOuterRef} geometry={portalFrameGeo} position={[0, 0, -0.55]}>
        <meshStandardMaterial
          color="#F5F3EE"
          metalness={0.18}
          roughness={0.18}
          transparent
          opacity={0.32}
        />
      </mesh>

      <mesh ref={portalInnerRef} geometry={portalFrameGeo} position={[0, 0, -1.2]}>
        <meshStandardMaterial
          color="#C84B31"
          metalness={0.22}
          roughness={0.2}
          transparent
          opacity={0.22}
        />
      </mesh>

      {/* Subtle Atmospheric Dust */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color="#F5F3EE"
          transparent
          opacity={0.5}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
