"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { GlassInput } from "@/components/ui/GlassInput";
import { PageLoader } from "@/components/ui/PageLoader";
import { ShaderBackground } from "@/components/ui/ShaderBackground";
import "./Hero.css";

const MIN_LOADER_MS = 400;
const REVEAL_START_MS = 280;
const LOADER_EXIT_MS = 720;

export function Hero() {
  const [shaderReady, setShaderReady] = useState(false);
  const [minTimePassed, setMinTimePassed] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [isRevealing, setIsRevealing] = useState(false);
  const parallaxRef = useRef({ x: 0, y: 0 });
  const parallaxTargetRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const contentParallaxRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  const isReady = shaderReady && minTimePassed;

  const handleShaderReady = useCallback(() => {
    setShaderReady(true);
  }, []);

  const handleEmailSubmit = useCallback((email: string) => {
    if (!email) return;
    //  servicio email
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setMinTimePassed(true), MIN_LOADER_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isReady) return;

    const revealTimer = window.setTimeout(
      () => setIsRevealing(true),
      REVEAL_START_MS
    );
    const hideTimer = window.setTimeout(
      () => setShowLoader(false),
      LOADER_EXIT_MS
    );

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(hideTimer);
    };
  }, [isReady]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const hasHover = window.matchMedia("(hover: hover)").matches;

    if (prefersReducedMotion) return;

    let animationFrame = 0;

    const handleMouseMove = (event: MouseEvent) => {
      if (isMobile || !hasHover) return;

      parallaxTargetRef.current = {
        x: (event.clientX / window.innerWidth - 0.5) * 18,
        y: (event.clientY / window.innerHeight - 0.5) * 12,
      };
    };

    const handleScroll = () => {
      scrollRef.current = window.scrollY;
    };

    const tick = () => {
      const current = parallaxRef.current;
      const target = parallaxTargetRef.current;

      if (!isMobile && hasHover) {
        current.x += (target.x - current.x) * 0.07;
        current.y += (target.y - current.y) * 0.07;
      }

      const scrollY = scrollRef.current;
      const progress = Math.min(1, scrollY / (window.innerHeight * 0.9));
      const scrollShift = scrollY * 0.46;
      const scale = 1 - progress * 0.07;
      const contentOpacity = Math.max(0, 1 - progress * 0.95);

      const layer = contentParallaxRef.current;
      if (layer) {
        layer.style.transform = `translate3d(${current.x}px, calc(${current.y}px - ${scrollShift}px), 0) scale(${scale})`;
        layer.style.opacity = String(contentOpacity);
      }

      const indicator = scrollIndicatorRef.current;
      if (indicator) {
        indicator.style.opacity = String(Math.max(0, 1 - progress * 2.4));
      }

      animationFrame = requestAnimationFrame(tick);
    };

    handleScroll();
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    animationFrame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      <PageLoader
        visible={showLoader}
        ready={isReady}
        exiting={isRevealing}
      />

      <section
        className={`hero${isRevealing ? " hero--revealing" : ""}${!showLoader ? " hero--revealed" : ""}`}
        id="inicio"
      >
        <ShaderBackground
          revealing={isRevealing}
          onReady={handleShaderReady}
        />

        <div className="hero__overlay" aria-hidden="true" />

        <div className="hero__reveal" aria-hidden="true">
          <span className="hero__reveal-glow" />
          <span className="hero__reveal-scan" />
        </div>

        <div className="hero__content">
          <div className="hero__content-parallax" ref={contentParallaxRef}>
            <h1 className="hero__logo">
              <span className="hero__logo-stack">
                <Image
                  src="/images/nexcor-mark.png"
                  alt=""
                  width={120}
                  height={80}
                  priority
                  className="hero__logo-mark"
                  aria-hidden
                />
                <Image
                  src="/images/nexcor-logo.png"
                  alt="Nexcor"
                  width={420}
                  height={90}
                  priority
                  className="hero__logo-wordmark"
                />
              </span>
            </h1>
            <p className="hero__eyebrow">
              Digitalización · Automatización · Evolución
            </p>
            <p className="hero__subtitle">
              Atravesamos la complejidad digital para que tu empresa llegue más
              lejos con IA, automatización y software a medida.
            </p>
            <div className="hero__form">
              <p className="hero__form-cta">¿Hablamos?</p>
              <GlassInput
                placeholder="tu@empresa.com"
                submitLabel="Enviar email"
                onSend={handleEmailSubmit}
              />
              <p className="hero__form-hint">
                Cuéntanos tu proyecto y te respondemos en 24h.
              </p>
            </div>
          </div>
        </div>

        <div className="hero__scroll" ref={scrollIndicatorRef} aria-hidden="true">
          <span />
        </div>
      </section>
    </>
  );
}
