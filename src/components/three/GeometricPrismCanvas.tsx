"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface TorusMeshProps {
  variant?: "dark" | "light";
  interactive?: boolean;
  scrollProgressRef?: React.MutableRefObject<number>;
}

const MUTED_STONE = new THREE.Color("#69665F");
const TERRACOTTA = new THREE.Color("#D97732");
const BURNT_COPPER = new THREE.Color("#A64B27");

function ScrollRevealTorus({
  variant = "light",
  interactive = true,
  scrollProgressRef,
}: TorusMeshProps) {
  const groupRef = React.useRef<THREE.Group>(null);
  const torusMatRef = React.useRef<THREE.MeshStandardMaterial>(null);
  const coreMatRef = React.useRef<THREE.MeshStandardMaterial>(null);
  const entryProgressRef = React.useRef(0);
  const tempColorRef = React.useRef(new THREE.Color());

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // One-shot entrance settle (no infinite continuous spinning)
    if (entryProgressRef.current < 1) {
      entryProgressRef.current = Math.min(
        1,
        entryProgressRef.current + delta * 1.1
      );
    }

    const scrollP = scrollProgressRef ? scrollProgressRef.current : 0.7;
    const easeOut = 1 - Math.pow(1 - entryProgressRef.current, 3);

    const targetX =
      0.42 +
      scrollP * Math.PI * 1.1 +
      (interactive ? state.pointer.y * 0.3 : 0);
    const targetY =
      0.55 +
      scrollP * Math.PI * 1.8 +
      (1 - easeOut) * 1.2 +
      (interactive ? state.pointer.x * 0.45 : 0);

    groupRef.current.rotation.x +=
      (targetX - groupRef.current.rotation.x) * Math.min(1, delta * 7);
    groupRef.current.rotation.y +=
      (targetY - groupRef.current.rotation.y) * Math.min(1, delta * 7);

    // Reveal colour progressively with scroll (muted stone -> terracotta -> burnt copper)
    const colorT = Math.min(1, Math.max(0, scrollP * 1.35));
    if (colorT < 0.65) {
      tempColorRef.current.lerpColors(MUTED_STONE, TERRACOTTA, colorT / 0.65);
    } else {
      tempColorRef.current.lerpColors(
        TERRACOTTA,
        BURNT_COPPER,
        (colorT - 0.65) / 0.35
      );
    }

    if (torusMatRef.current) {
      torusMatRef.current.color.copy(tempColorRef.current);
      torusMatRef.current.emissive.copy(tempColorRef.current);
      torusMatRef.current.emissiveIntensity = 0.08 + colorT * 0.28;
    }

    if (coreMatRef.current) {
      coreMatRef.current.color.copy(tempColorRef.current);
    }
  });

  const wireColor = variant === "dark" ? "#FFFAF0" : "#20201D";

  return (
    <group ref={groupRef}>
      {/* Primary architectural Torus whose colour reveals on scroll */}
      <mesh rotation={[0.35, 0.2, 0]}>
        <torusGeometry args={[1.45, 0.32, 24, 72]} />
        <meshStandardMaterial
          ref={torusMatRef}
          color="#69665F"
          roughness={0.32}
          metalness={0.62}
        />
      </mesh>

      {/* Outer geometric wireframe torus ring */}
      <mesh rotation={[-0.45, 0.35, 0]}>
        <torusGeometry args={[1.95, 0.02, 12, 64]} />
        <meshBasicMaterial
          color={wireColor}
          wireframe
          transparent
          opacity={variant === "dark" ? 0.35 : 0.26}
        />
      </mesh>

      {/* Inner faceted architectural core */}
      <mesh>
        <octahedronGeometry args={[0.58, 0]} />
        <meshStandardMaterial
          ref={coreMatRef}
          color="#69665F"
          roughness={0.38}
          metalness={0.55}
        />
      </mesh>
    </group>
  );
}

function detectWebGLSupport(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function GeometricPrismCanvas({
  variant = "light",
  interactive = true,
  scrollProgressRef,
  className,
}: {
  variant?: "dark" | "light";
  interactive?: boolean;
  scrollProgressRef?: React.MutableRefObject<number>;
  className?: string;
}) {
  const [webglReady] = React.useState<boolean>(() => detectWebGLSupport());

  if (!webglReady) {
    return (
      <div className={className} aria-hidden="true">
        <svg viewBox="0 0 120 120" className="h-full w-full">
          <circle
            cx="60"
            cy="60"
            r="38"
            fill="none"
            stroke="#D97732"
            strokeWidth="12"
          />
          <polygon
            points="60,38 82,60 60,82 38,60"
            fill="#A64B27"
            fillOpacity="0.9"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.4], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.0} />
        <directionalLight position={[4, 5, 4]} intensity={1.9} color="#FFFAF0" />
        <directionalLight position={[-4, -3, 3]} intensity={1.0} color="#D97732" />
        <ScrollRevealTorus
          variant={variant}
          interactive={interactive}
          scrollProgressRef={scrollProgressRef}
        />
      </Canvas>
    </div>
  );
}
