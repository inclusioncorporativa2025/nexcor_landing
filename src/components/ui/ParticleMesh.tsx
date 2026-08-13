"use client";

import { useEffect, useRef } from "react";
import "./ParticleMesh.css";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  pulseRate: number;
  spark: number;
};

type Signal = {
  from: number;
  to: number;
  progress: number;
  speed: number;
};

const PARTICLE_COUNT_DESKTOP = 52;
const PARTICLE_COUNT_MOBILE = 30;
const CONNECTION_DISTANCE = 140;
const MAX_SPEED = 0.28;
const SIGNAL_SPEED = 0.018;
const LINE_OPACITY_BASE = 0.24;
const LINE_OPACITY_ACTIVITY = 0.42;
const LINE_OPACITY_SYNAPSE = 0.5;

function createParticles(width: number, height: number, count: number): Particle[] {
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * MAX_SPEED,
    vy: (Math.random() - 0.5) * MAX_SPEED,
    phase: Math.random() * Math.PI * 2,
    pulseRate: 0.012 + Math.random() * 0.018,
    spark: Math.random(),
  }));
}

function getTwinkle(particle: Particle, time: number) {
  const wave = 0.5 + 0.5 * Math.sin(time * particle.pulseRate + particle.phase);
  return Math.min(1, wave * 0.55 + particle.spark * 0.85);
}

export function ParticleMesh() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    let animationFrame = 0;
    let isTabVisible = document.visibilityState === "visible";
    let isInView = true;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let signals: Signal[] = [];
    let time = 0;
    const particleCount = window.matchMedia("(max-width: 768px)").matches
      ? PARTICLE_COUNT_MOBILE
      : PARTICLE_COUNT_DESKTOP;

    const isActive = () => isTabVisible && isInView;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();

      width = Math.max(1, Math.floor(rect.width * dpr));
      height = Math.max(1, Math.floor(rect.height * dpr));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      if (particles.length === 0) {
        particles = createParticles(width, height, particleCount);
      }
    };

    const spawnSignal = (from: number, to: number) => {
      if (signals.length > 24) return;
      signals.push({
        from,
        to,
        progress: 0,
        speed: SIGNAL_SPEED + Math.random() * 0.012,
      });
    };

    const handleVisibilityChange = () => {
      isTabVisible = document.visibilityState === "visible";
      if (isActive()) {
        animationFrame = requestAnimationFrame(render);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isActive()) {
          animationFrame = requestAnimationFrame(render);
        }
      },
      { threshold: 0 }
    );

    const render = () => {
      if (!isActive()) return;

      resize();
      time += 1;
      ctx.clearRect(0, 0, width, height);

      const twinkles = particles.map((p) => getTwinkle(p, time));

      for (const particle of particles) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.spark *= 0.965;

        if (Math.random() < 0.004) {
          particle.spark = 0.75 + Math.random() * 0.25;
        }

        if (particle.x <= 0 || particle.x >= width) particle.vx *= -1;
        if (particle.y <= 0 || particle.y >= height) particle.vy *= -1;

        particle.x = Math.max(0, Math.min(width, particle.x));
        particle.y = Math.max(0, Math.min(height, particle.y));
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.hypot(dx, dy);

          if (distance >= CONNECTION_DISTANCE) continue;

          const proximity = 1 - distance / CONNECTION_DISTANCE;
          const activity = (twinkles[i] + twinkles[j]) * 0.5;
          const synapse = (a.spark + b.spark) * 0.35;
          const opacity = proximity * (
            LINE_OPACITY_BASE +
            activity * LINE_OPACITY_ACTIVITY +
            synapse * LINE_OPACITY_SYNAPSE
          );
          const lineOpacity = Math.min(0.78, Math.max(0.14, opacity));

          ctx.strokeStyle = `rgba(26, 62, 211, ${lineOpacity})`;
          ctx.lineWidth = 1 + activity * 0.85;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          if (
            (a.spark > 0.55 || b.spark > 0.55) &&
            Math.random() < 0.012 * proximity
          ) {
            spawnSignal(i, j);
          }
        }
      }

      signals = signals.filter((signal) => {
        signal.progress += signal.speed;
        if (signal.progress >= 1) return false;

        const from = particles[signal.from];
        const to = particles[signal.to];
        const x = from.x + (to.x - from.x) * signal.progress;
        const y = from.y + (to.y - from.y) * signal.progress;
        const fade = 1 - Math.abs(signal.progress - 0.5) * 2;

        ctx.fillStyle = `rgba(130, 71, 215, ${0.42 + fade * 0.48})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.2 + fade * 1.2, 0, Math.PI * 2);
        ctx.fill();

        return true;
      });

      particles.forEach((particle, index) => {
        const twinkle = twinkles[index];
        const radius = 1.1 + twinkle * 2.2;
        const coreAlpha = 0.25 + twinkle * 0.75;

        if (twinkle > 0.45) {
          const glow = ctx.createRadialGradient(
            particle.x,
            particle.y,
            0,
            particle.x,
            particle.y,
            radius * 4
          );
          glow.addColorStop(0, `rgba(71, 84, 234, ${twinkle * 0.5})`);
          glow.addColorStop(1, "rgba(71, 84, 234, 0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, radius * 4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(26, 62, 211, ${Math.min(0.92, coreAlpha * 0.95)})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
        ctx.fill();

        if (twinkle > 0.72) {
          ctx.fillStyle = `rgba(169, 54, 219, ${(twinkle - 0.72) * 2.2})`;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, radius * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animationFrame = requestAnimationFrame(render);
    };

    const resizeObserver = new ResizeObserver(resize);

    resize();
    resizeObserver.observe(canvas);
    intersectionObserver.observe(canvas);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    animationFrame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className="particle-mesh" aria-hidden="true" />
  );
}
