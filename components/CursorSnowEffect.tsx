import React, { useEffect, useRef } from "react";
import { useDarkMode } from "@context/darkModeContext";

type Flake = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay: number;
  driftPhase: number;
};

const MAX_FLAKES = 48;

export default function CursorSnowEffect() {
  const { isDarkMode } = useDarkMode();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isDarkMode || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const flakes: Flake[] = [];
    let rafId: number | null = null;
    let lastSpawn = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const drawFrame = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = flakes.length - 1; i >= 0; i -= 1) {
        const flake = flakes[i];
        flake.driftPhase += 0.08;
        flake.x += flake.vx + Math.sin(flake.driftPhase) * 0.25;
        flake.y += flake.vy;
        flake.alpha -= flake.decay;

        if (flake.alpha <= 0.01) {
          flakes.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 238, 255, ${flake.alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (flakes.length > 0) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        rafId = null;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const now = performance.now();
      if (now - lastSpawn < 28) return;
      lastSpawn = now;

      const spawnCount = 2;
      for (let i = 0; i < spawnCount; i += 1) {
        if (flakes.length >= MAX_FLAKES) {
          flakes.shift();
        }
        const angle = Math.random() * Math.PI * 2;
        const spread = 6 + Math.random() * 14;
        flakes.push({
          x: event.clientX + Math.cos(angle) * spread,
          y: event.clientY + Math.sin(angle) * spread,
          vx: (Math.random() - 0.5) * 0.45,
          vy: 0.45 + Math.random() * 0.75,
          radius: 1.1 + Math.random() * 1.5,
          alpha: 0.45 + Math.random() * 0.3,
          decay: 0.012 + Math.random() * 0.01,
          driftPhase: Math.random() * Math.PI * 2,
        });
      }

      if (rafId === null) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, [isDarkMode]);

  if (!isDarkMode) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
