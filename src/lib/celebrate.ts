"use client";

import confetti from "canvas-confetti";

type Tone = "light" | "dark";

const PALETTES: Record<Tone, string[]> = {
  light: ["#7C3AED", "#8B5CF6", "#C084FC", "#22D3EE", "#A5F3FC"],
  dark: ["#8B5CF6", "#EC4899", "#22D3EE", "#67E8F9", "#E2E8F0"],
};

let lastFire = 0;

export function fireCelebration({
  x,
  y,
  tone = "light",
}: {
  x: number;
  y: number;
  tone?: Tone;
}) {
  const now = performance.now();
  if (now - lastFire < 180) return;
  lastFire = now;

  const colors = PALETTES[tone];

  confetti({
    particleCount: 24,
    spread: 48,
    startVelocity: 24,
    gravity: 0.9,
    drift: 0.15,
    scalar: 0.9,
    ticks: 170,
    origin: { x, y },
    colors,
    shapes: ["circle"],
    disableForReducedMotion: true,
  });

  setTimeout(() => {
    confetti({
      particleCount: 12,
      spread: 72,
      startVelocity: 16,
      gravity: 0.7,
      drift: -0.1,
      scalar: 1.15,
      ticks: 240,
      origin: { x, y: Math.max(0, y - 0.02) },
      colors,
      shapes: ["circle"],
      disableForReducedMotion: true,
    });
  }, 80);
}
