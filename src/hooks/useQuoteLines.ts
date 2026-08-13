"use client";

import { useCallback, useEffect, useLayoutEffect, useState, type RefObject } from "react";

export function splitQuoteIntoLines(
  quote: string,
  containerWidth: number,
  font: string
): string[] {
  if (!containerWidth) return [quote];

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return [quote];

  ctx.font = font;

  const words = quote.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    const measureText =
      lines.length === 0 ? `\u201C${candidate}` : candidate;

    if (ctx.measureText(measureText).width > containerWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }

  if (current) lines.push(current);
  return lines.length ? lines : [quote];
}

export function useQuoteLines(
  quote: string,
  containerRef: RefObject<HTMLElement | null>
) {
  const [lines, setLines] = useState<string[]>([quote]);

  const measure = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;

    const width = el.clientWidth;
    if (!width) return;

    const style = getComputedStyle(el);
    const font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    setLines(splitQuoteIntoLines(quote, width, font));
  }, [quote, containerRef]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure, containerRef]);

  return lines;
}
