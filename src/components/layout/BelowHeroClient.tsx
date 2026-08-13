"use client";

import { useEffect, useState } from "react";
import { ParticleMesh } from "@/components/ui/ParticleMesh";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import "./BelowHero.css";
import "@/styles/below-dark.css";

import { BELOW_THEME_STORAGE_KEY, type BelowTheme } from "@/lib/belowTheme";

type BelowHeroClientProps = {
  children: React.ReactNode;
};

export function BelowHeroClient({ children }: BelowHeroClientProps) {
  const [theme, setTheme] = useState<BelowTheme>("light");

  useEffect(() => {
    const stored = localStorage.getItem(BELOW_THEME_STORAGE_KEY);
    if (stored === "dark" || stored === "light") {
      setTheme(stored);
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem(BELOW_THEME_STORAGE_KEY, next);
      return next;
    });
  };

  return (
    <div className="below-hero" data-theme={theme}>
      <div className="below-hero__toolbar">
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </div>
      <ParticleMesh />
      <div className="below-hero__grid" aria-hidden="true" />
      <div className="below-hero__content">{children}</div>
    </div>
  );
}
