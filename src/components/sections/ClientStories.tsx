"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { clientStories } from "@/lib/clientStories";
import { useQuoteLines } from "@/hooks/useQuoteLines";
import "./ClientStories.css";

type Phase = "idle" | "exit" | "enter";

const LINE_STAGGER_MS = 58;
const LINE_DURATION_MS = 360;

function accordionDuration(lineCount: number) {
  return LINE_DURATION_MS + Math.max(0, lineCount - 1) * LINE_STAGGER_MS;
}

type AccordionQuoteProps = {
  storyId: string;
  quote: string;
  phase: Phase;
  onLineCount: (storyId: string, count: number) => void;
};

function AccordionQuote({ storyId, quote, phase, onLineCount }: AccordionQuoteProps) {
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const lines = useQuoteLines(quote, quoteRef);

  useEffect(() => {
    onLineCount(storyId, lines.length);
  }, [storyId, lines.length, onLineCount]);

  return (
    <blockquote ref={quoteRef} className="client-stories__quote">
      {lines.map((line, lineIndex) => {
        const staggerIndex =
          phase === "exit" ? lines.length - 1 - lineIndex : lineIndex;

        return (
          <span
            key={`${quote}-${lineIndex}`}
            className={`client-stories__line${
              phase !== "idle" ? ` client-stories__line--${phase}` : ""
            }`}
            style={{ "--stagger": staggerIndex } as CSSProperties}
          >
            <span className="client-stories__line-inner">
              {lineIndex === 0 ? "\u201C" : null}
              {line}
              {lineIndex === lines.length - 1 ? "\u201D" : null}
            </span>
          </span>
        );
      })}
    </blockquote>
  );
}

export function ClientStories() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [isAnimating, setIsAnimating] = useState(false);
  const lineCountRef = useRef(4);
  const lineCountsCache = useRef<Record<string, number>>({});

  const total = clientStories.length;
  const story = clientStories[index];

  const handleLineCount = useCallback((storyId: string, count: number) => {
    lineCountRef.current = count;
    lineCountsCache.current[storyId] = count;
  }, []);

  const goTo = useCallback(
    (nextIndex: number) => {
      if (isAnimating || nextIndex === index) return;

      const leavingStory = clientStories[index];
      const exitLineCount =
        lineCountsCache.current[leavingStory.id] ?? lineCountRef.current;

      setPhase("exit");
      setIsAnimating(true);

      window.setTimeout(() => {
        setIndex(nextIndex);

        const enteringStory = clientStories[nextIndex];
        const enterLineCount =
          lineCountsCache.current[enteringStory.id] ?? exitLineCount;

        setPhase("enter");

        window.setTimeout(() => {
          setPhase("idle");
          setIsAnimating(false);
        }, accordionDuration(enterLineCount));
      }, accordionDuration(exitLineCount));
    },
    [index, isAnimating]
  );

  const goPrev = useCallback(() => {
    goTo(index === 0 ? total - 1 : index - 1);
  }, [goTo, index, total]);

  const goNext = useCallback(() => {
    goTo(index === total - 1 ? 0 : index + 1);
  }, [goTo, index, total]);

  const progress = ((index + 1) / total) * 100;

  return (
    <aside className="client-stories" aria-label="Historias reales de clientes">
      <div className="client-stories__progress" aria-hidden="true">
        <span
          className="client-stories__progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="client-stories__toolbar">
        <div className="client-stories__nav">
          <button
            type="button"
            className="client-stories__arrow"
            onClick={goPrev}
            aria-label="Reseña anterior"
            disabled={isAnimating}
          >
            ←
          </button>
          <button
            type="button"
            className="client-stories__arrow"
            onClick={goNext}
            aria-label="Siguiente reseña"
            disabled={isAnimating}
          >
            →
          </button>
        </div>
        <span className="client-stories__counter" aria-live="polite">
          {String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
        </span>
      </div>

      <p className="client-stories__eyebrow">(Historias reales de clientes)</p>

      <div className="client-stories__body">
        <div className="client-stories__quote-viewport">
          <article
            className="client-stories__card"
            aria-label={`Reseña ${index + 1} de ${total}`}
          >
            <AccordionQuote
              key={story.id}
              storyId={story.id}
              quote={story.quote}
              phase={phase}
              onLineCount={handleLineCount}
            />
          </article>
        </div>

        <footer
          key={story.id}
          className={`client-stories__author${
            phase === "enter" ? " client-stories__author--enter" : ""
          }`}
        >
          {/* <span className="client-stories__avatar" aria-hidden="true">
            {story.initials}
          </span> */}
          <div className="client-stories__meta">
            <cite className="client-stories__name">{story.name}</cite>
            <p className="client-stories__role">{story.role}</p>
          </div>
        </footer>
      </div>
    </aside>
  );
}
