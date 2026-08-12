"use client";

import { useEffect, useRef, useState } from "react";

export function useInViewport<T extends Element>(rootMargin = "0px") {
  const ref = useRef<T>(null);
  const [isInViewport, setIsInViewport] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInViewport(entry.isIntersecting);
      },
      { threshold: 0, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, isInViewport };
}
