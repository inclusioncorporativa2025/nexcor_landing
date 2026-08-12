"use client";

import { useCallback, useEffect, useState } from "react";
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

  const isReady = shaderReady && minTimePassed;

  const handleShaderReady = useCallback(() => {
    setShaderReady(true);
  }, []);

  const handleEmailSubmit = useCallback((email: string) => {
    if (!email) return;
    // TODO: conectar con backend o servicio de newsletter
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
          <p className="hero__eyebrow">Tecnología e Inteligencia Artificial</p>
          <h1 className="hero__title">Nexcor</h1>
          <p className="hero__subtitle">
            Impulsamos la transformación digital con soluciones de IA,
            automatización y software a medida para empresas que quieren liderar
            el futuro.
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

        <div className="hero__scroll" aria-hidden="true">
          <span />
        </div>
      </section>
    </>
  );
}
