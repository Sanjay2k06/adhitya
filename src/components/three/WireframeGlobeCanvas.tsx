"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type * as THREE from "three";

function WireframeGlobeMesh() {
  const globeRef = React.useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!globeRef.current) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduced) {
      globeRef.current.rotation.y += delta * 0.28;
    }
    const targetX = 0.28 + state.pointer.y * 0.22;
    globeRef.current.rotation.x +=
      (targetX - globeRef.current.rotation.x) * Math.min(1, delta * 4);
  });

  return (
    <group ref={globeRef}>
      {/* Primary wireframe sphere in brand ink */}
      <mesh>
        <sphereGeometry args={[1.65, 24, 18]} />
        <meshBasicMaterial
          color="#20201D"
          wireframe
          transparent
          opacity={0.28}
        />
      </mesh>

      {/* Terracotta meridian & equatorial orbital rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.68, 0.014, 12, 72]} />
        <meshBasicMaterial color="#D97732" transparent opacity={0.85} />
      </mesh>
      <mesh rotation={[0.42, 0.75, 0]}>
        <torusGeometry args={[1.82, 0.01, 12, 72]} />
        <meshBasicMaterial color="#A64B27" transparent opacity={0.55} />
      </mesh>

      {/* Regional India Hub Marker */}
      <mesh position={[0.45, 0.36, 1.54]}>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshBasicMaterial color="#D97732" />
      </mesh>
      <mesh position={[0.45, 0.36, 1.54]} rotation={[0, 0.3, 0]}>
        <torusGeometry args={[0.16, 0.014, 10, 32]} />
        <meshBasicMaterial color="#D97732" />
      </mesh>
    </group>
  );
}

function detectWebGL(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function WireframeGlobeCanvas({ className }: { className?: string }) {
  const [webglReady] = React.useState<boolean>(() => detectWebGL());

  if (!webglReady) {
    return (
      <div className={className} aria-hidden="true">
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <circle
            cx="100"
            cy="100"
            r="86"
            fill="none"
            stroke="#20201D"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
          <ellipse
            cx="100"
            cy="100"
            rx="43"
            ry="86"
            fill="none"
            stroke="#20201D"
            strokeOpacity="0.25"
            strokeWidth="1.2"
          />
          <ellipse
            cx="100"
            cy="100"
            rx="86"
            ry="32"
            fill="none"
            stroke="#D97732"
            strokeWidth="1.5"
          />
          <circle cx="122" cy="84" r="5.5" fill="#D97732" />
        </svg>
      </div>
    );
  }

  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 4.25], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <WireframeGlobeMesh />
      </Canvas>
    </div>
  );
}
