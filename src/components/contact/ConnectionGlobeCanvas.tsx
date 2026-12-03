"use client";

import * as React from "react";

interface HubNode {
  label: string;
  lat: number;
  lon: number;
  isHq?: boolean;
}

const HUB_NODES: HubNode[] = [
  { label: "Bengaluru HQ", lat: 12.97, lon: 77.59, isHq: true },
  { label: "Mumbai", lat: 19.08, lon: 72.88 },
  { label: "Delhi NCR", lat: 28.61, lon: 77.21 },
  { label: "Hyderabad", lat: 17.39, lon: 78.49 },
  { label: "Chennai", lat: 13.08, lon: 80.27 },
  { label: "Kochi", lat: 9.93, lon: 76.27 },
  { label: "Kolkata", lat: 22.57, lon: 88.36 },
  { label: "Dubai", lat: 25.2, lon: 55.27 },
  { label: "Singapore", lat: 1.35, lon: 103.82 },
  { label: "London", lat: 51.51, lon: -0.13 },
  { label: "Tokyo", lat: 35.68, lon: 139.65 },
  { label: "New York", lat: 40.71, lon: -74.0 },
];

const CONNECTION_PAIRS: Array<[number, number, number]> = [
  [0, 1, 0.0],   // Bengaluru -> Mumbai
  [0, 2, 0.22],  // Bengaluru -> Delhi NCR
  [0, 7, 0.45],  // Bengaluru -> Dubai
  [0, 8, 0.65],  // Bengaluru -> Singapore
  [0, 6, 0.35],  // Bengaluru -> Kolkata
  [2, 9, 0.55],  // Delhi NCR -> London
  [8, 10, 0.15], // Singapore -> Tokyo
  [9, 11, 0.78], // London -> New York
  [1, 7, 0.88],  // Mumbai -> Dubai
  [0, 4, 0.5],   // Bengaluru -> Chennai
  [0, 3, 0.72],  // Bengaluru -> Hyderabad
  [0, 5, 0.3],   // Bengaluru -> Kochi
];

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function latLonToVec3(latDeg: number, lonDeg: number): Vec3 {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return {
    x: Math.cos(lat) * Math.sin(lon),
    y: -Math.sin(lat),
    z: Math.cos(lat) * Math.cos(lon),
  };
}

function rotatePoint(v: Vec3, yaw: number, pitch: number): Vec3 {
  // Yaw around Y axis
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const x1 = v.x * cosY + v.z * sinY;
  const z1 = -v.x * sinY + v.z * cosY;

  // Pitch around X axis
  const cosX = Math.cos(pitch);
  const sinX = Math.sin(pitch);
  const y2 = v.y * cosX - z1 * sinX;
  const z2 = v.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

function generateFibonacciSphere(count: number): Vec3[] {
  const pts: Vec3[] = [];
  const goldenRatio = (1 + Math.sqrt(5)) / 2;
  for (let i = 0; i < count; i++) {
    const theta = (2 * Math.PI * i) / goldenRatio;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    pts.push({
      x: Math.sin(phi) * Math.cos(theta),
      y: Math.cos(phi),
      z: Math.sin(phi) * Math.sin(theta),
    });
  }
  return pts;
}

function slerpElevated(a: Vec3, b: Vec3, t: number, arcHeight: number): Vec3 {
  const dot = Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z));
  const omega = Math.acos(dot);
  let x: number;
  let y: number;
  let z: number;

  if (omega < 0.001) {
    x = a.x + (b.x - a.x) * t;
    y = a.y + (b.y - a.y) * t;
    z = a.z + (b.z - a.z) * t;
  } else {
    const sinOmega = Math.sin(omega);
    const s0 = Math.sin((1 - t) * omega) / sinOmega;
    const s1 = Math.sin(t * omega) / sinOmega;
    x = s0 * a.x + s1 * b.x;
    y = s0 * a.y + s1 * b.y;
    z = s0 * a.z + s1 * b.z;
  }

  const lift = 1 + Math.sin(t * Math.PI) * arcHeight;
  return { x: x * lift, y: y * lift, z: z * lift };
}

const SPHERE_DOTS = generateFibonacciSphere(560);
const HUB_VECTORS = HUB_NODES.map((h) => ({
  ...h,
  vec: latLonToVec3(h.lat, h.lon),
}));

export function ConnectionGlobeCanvas({
  className = "h-full w-full",
}: {
  className?: string;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  // Start centered facing Bengaluru/India (~77° E)
  const yawRef = React.useRef(-(77 * Math.PI) / 180);
  const pitchRef = React.useRef(0.28);
  const velYawRef = React.useRef(0);
  const dragRef = React.useRef(false);
  const prevPointerRef = React.useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let startTime = performance.now();

    const render = (now: number) => {
      const elapsed = (now - startTime) * 0.001;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(200, Math.round(rect.width));
      const height = Math.max(200, Math.round(rect.height));

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      if (!dragRef.current) {
        if (!prefersReduced) {
          // East-to-West smooth rotation
          yawRef.current -= 0.0038;
        }
        yawRef.current += velYawRef.current;
        velYawRef.current *= 0.94;
        pitchRef.current += (0.28 - pitchRef.current) * 0.02;
      }

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.42;
      const yaw = yawRef.current;
      const pitch = pitchRef.current;

      // Subtle atmospheric halo
      const halo = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.4,
        cx,
        cy,
        radius * 1.15
      );
      halo.addColorStop(0, "rgba(217, 119, 50, 0.07)");
      halo.addColorStop(0.7, "rgba(217, 119, 50, 0.025)");
      halo.addColorStop(1, "rgba(217, 119, 50, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Subtle outer sphere rim
      ctx.strokeStyle = "rgba(32, 32, 29, 0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Faint equatorial & tilted meridian rings
      ctx.strokeStyle = "rgba(217, 119, 50, 0.18)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let step = 0; step <= 64; step++) {
        const a = (step / 64) * Math.PI * 2;
        const p = rotatePoint({ x: Math.cos(a), y: 0, z: Math.sin(a) }, yaw, pitch);
        const sx = cx + p.x * radius;
        const sy = cy + p.y * radius;
        if (step === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      // 3D Dotted Spherical Matrix
      for (let i = 0; i < SPHERE_DOTS.length; i++) {
        const rot = rotatePoint(SPHERE_DOTS[i], yaw, pitch);
        const depth = (rot.z + 1) * 0.5; // 0 = far back, 1 = front
        const sx = cx + rot.x * radius;
        const sy = cy + rot.y * radius;
        const dotSize = 0.75 + depth * 1.15;
        const alpha = 0.08 + depth * 0.34;
        ctx.fillStyle = `rgba(32, 32, 29, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, dotSize, 0, Math.PI * 2);
        ctx.fill();
      }

      // Great-Circle Connection Arcs + Moving Pulses
      const arcSteps = 34;
      for (let c = 0; c < CONNECTION_PAIRS.length; c++) {
        const [fromIdx, toIdx, phaseOffset] = CONNECTION_PAIRS[c];
        const fromVec = HUB_VECTORS[fromIdx].vec;
        const toVec = HUB_VECTORS[toIdx].vec;

        // Calculate chord distance so longer arcs curve proportionally higher
        const dx = fromVec.x - toVec.x;
        const dy = fromVec.y - toVec.y;
        const dz = fromVec.z - toVec.z;
        const chord = Math.sqrt(dx * dx + dy * dy + dz * dz);
        const arcHeight = Math.min(0.38, 0.1 + chord * 0.16);

        // Draw subtle dashed/solid base arc on front hemisphere
        for (let s = 0; s < arcSteps; s++) {
          const t0 = s / arcSteps;
          const t1 = (s + 1) / arcSteps;
          const p0 = rotatePoint(
            slerpElevated(fromVec, toVec, t0, arcHeight),
            yaw,
            pitch
          );
          const p1 = rotatePoint(
            slerpElevated(fromVec, toVec, t1, arcHeight),
            yaw,
            pitch
          );
          const zAvg = (p0.z + p1.z) * 0.5;
          if (zAvg < -0.15) continue;

          const visAlpha = Math.max(0.06, Math.min(0.62, (zAvg + 0.25) * 0.65));
          ctx.strokeStyle = `rgba(217, 119, 50, ${visAlpha.toFixed(3)})`;
          ctx.lineWidth = zAvg > 0.2 ? 1.65 : 1.05;
          ctx.beginPath();
          ctx.moveTo(cx + p0.x * radius, cy + p0.y * radius);
          ctx.lineTo(cx + p1.x * radius, cy + p1.y * radius);
          ctx.stroke();
        }

        // Travelling Signal Pulse along Arc
        if (!prefersReduced) {
          const pulseT = (elapsed * 0.36 + phaseOffset) % 1;
          const pulsePos = rotatePoint(
            slerpElevated(fromVec, toVec, pulseT, arcHeight),
            yaw,
            pitch
          );
          if (pulsePos.z > -0.05) {
            const px = cx + pulsePos.x * radius;
            const py = cy + pulsePos.y * radius;
            ctx.fillStyle = "rgba(217, 119, 50, 0.28)";
            ctx.beginPath();
            ctx.arc(px, py, 5.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#D97732";
            ctx.beginPath();
            ctx.arc(px, py, 2.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // City & Hub Pins
      for (let h = 0; h < HUB_VECTORS.length; h++) {
        const hub = HUB_VECTORS[h];
        const rot = rotatePoint(hub.vec, yaw, pitch);
        if (rot.z < -0.08) continue;

        const hx = cx + rot.x * radius;
        const hy = cy + rot.y * radius;
        const frontAlpha = Math.min(1, (rot.z + 0.15) * 1.15);

        if (hub.isHq) {
          // Animated HQ pulse ring for Bengaluru
          const ringProgress = prefersReduced ? 0.5 : (elapsed * 0.75) % 1;
          const ringR = 5 + ringProgress * 14;
          const ringAlpha = (1 - ringProgress) * 0.65 * frontAlpha;
          ctx.strokeStyle = `rgba(217, 119, 50, ${ringAlpha.toFixed(3)})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(hx, hy, ringR, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = `rgba(217, 119, 50, ${frontAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(hx, hy, 4.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(166, 75, 39, ${(frontAlpha * 0.85).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(hx, hy, 2.7, 0, Math.PI * 2);
          ctx.fill();
        }

        // Crisp hub labels when near front center
        if (rot.z > 0.35 && (hub.isHq || h <= 4 || h === 7 || h === 8)) {
          ctx.font = hub.isHq
            ? "600 11px Inter, system-ui, sans-serif"
            : "500 10px Inter, system-ui, sans-serif";
          ctx.fillStyle = `rgba(32, 32, 29, ${(frontAlpha * 0.88).toFixed(3)})`;
          ctx.fillText(hub.label, hx + 7, hy + 3.5);
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    startTime = performance.now();
    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    dragRef.current = true;
    velYawRef.current = 0;
    prevPointerRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - prevPointerRef.current.x;
    const dy = e.clientY - prevPointerRef.current.y;
    prevPointerRef.current = { x: e.clientX, y: e.clientY };

    yawRef.current += dx * 0.007;
    velYawRef.current = dx * 0.004;
    pitchRef.current = Math.max(
      -0.85,
      Math.min(0.95, pitchRef.current + dy * 0.005)
    );
  };

  const handlePointerUp = () => {
    dragRef.current = false;
  };

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive animated Pan-India and global connection globe centered on Bengaluru"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`cursor-grab active:cursor-grabbing touch-pan-y select-none ${className}`}
    />
  );
}
