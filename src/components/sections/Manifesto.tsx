"use client";

import { useEffect, useMemo, useRef } from "react";
import "./Manifesto.css";

const lines = [
  "LA INNOVACIÓN ES CONEXIÓN",
  "UNIMOS LA COMPLEJIDAD",
  "DIGITAL CON LA",
  "EXPERIENCIA HUMANA PARA",
  "CONVERTIR TU VISIÓN EN",
  "IMPULSO REAL",
];

const DIM_OPACITY = 0.12;
const LERP = 0.14;

type WordToken = {
  text: string;
  globalIndex: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(value: number) {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
}

function buildWordLines(source: string[]) {
  let globalIndex = 0;

  return source.map((line) => {
    const words = line.split(/\s+/).filter(Boolean);
    const tokens: WordToken[] = words.map((text) => ({
      text,
      globalIndex: globalIndex++,
    }));

    return tokens;
  });
}

function wordOpacity(globalProgress: number, index: number, total: number) {
  const p = clamp(globalProgress / 0.78, 0, 1);
  const step = 1 / (total + 1.2);
  const start = index * step * 0.82;
  const end = start + step * 2.8;
  const t = smoothstep(clamp((p - start) / (end - start), 0, 1));

  return DIM_OPACITY + t * (1 - DIM_OPACITY);
}

export function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const progressRef = useRef(0);
  const targetRef = useRef(0);
  const frameRef = useRef(0);

  const wordLines = useMemo(() => buildWordLines(lines), []);
  const totalWords = useMemo(
    () => wordLines.reduce((sum, row) => sum + row.length, 0),
    [wordLines]
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      wordRefs.current.forEach((word) => {
        if (!word) return;
        word.style.opacity = "1";
      });
      return;
    }

    const readTarget = () => {
      const section = sectionRef.current;
      if (!section) return 0;

      const scrollRoot =
        section.closest<HTMLElement>(".manifesto-section") ?? section;
      const rect = scrollRoot.getBoundingClientRect();
      const viewport = window.innerHeight;
      const startAt = viewport * 0.98;
      const endAt = viewport * 0.28;
      const range = rect.height + startAt - endAt;
      const scrolled = startAt - rect.top;

      return clamp(scrolled / range, 0, 1);
    };

    const applyWords = (progress: number) => {
      wordRefs.current.forEach((word, index) => {
        if (!word) return;
        word.style.opacity = String(wordOpacity(progress, index, totalWords));
      });
    };

    const tick = () => {
      targetRef.current = readTarget();

      const delta = targetRef.current - progressRef.current;
      if (Math.abs(delta) > 0.0004) {
        progressRef.current += delta * LERP;
        applyWords(progressRef.current);
        frameRef.current = requestAnimationFrame(tick);
        return;
      }

      progressRef.current = targetRef.current;
      applyWords(progressRef.current);
    };

    const onScroll = () => {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(tick);
    };

    progressRef.current = readTarget();
    targetRef.current = progressRef.current;
    applyWords(progressRef.current);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [totalWords]);

  return (
    <section ref={sectionRef} className="manifesto" aria-label="Manifiesto Nexcor">
      <div className="manifesto__grid" aria-hidden="true" />
      <div className="manifesto__container">
        {wordLines.map((row, lineIndex) => (
          <p key={lines[lineIndex]} className="manifesto__line">
            {row.map((token) => (
              <span
                key={`${lines[lineIndex]}-${token.globalIndex}`}
                ref={(el) => {
                  wordRefs.current[token.globalIndex] = el;
                }}
                className="manifesto__word"
              >
                {token.text}
              </span>
            ))}
          </p>
        ))}
      </div>
    </section>
  );
}
