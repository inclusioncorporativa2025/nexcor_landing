"use client";

import "./PageLoader.css";

type PageLoaderProps = {
  visible: boolean;
  ready?: boolean;
  exiting?: boolean;
};

const SPARKS = Array.from({ length: 16 }, (_, index) => ({
  angle: (360 / 16) * index + (index % 2 === 0 ? 6 : -4),
  delay: (index % 4) * 0.018,
  size: 2 + (index % 3),
  distance: 70 + (index % 5) * 28,
  duration: 0.48 + (index % 3) * 0.06,
}));

export function PageLoader({ visible, ready = false, exiting = false }: PageLoaderProps) {
  return (
    <div
      className={`loader${visible ? "" : " loader--hidden"}${ready ? " loader--ready" : ""}${exiting ? " loader--exiting" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Cargando Nexcor"
      aria-hidden={!visible}
    >
      <div className="loader__burst" aria-hidden="true">
        <span className="loader__burst-haze" />
        <span className="loader__burst-corona" />
        <span className="loader__burst-core" />
        <span className="loader__burst-flash" />
        <span className="loader__burst-chroma" />
        <span className="loader__burst-shockwave" />
        <span className="loader__burst-shockwave loader__burst-shockwave--2" />
        <span className="loader__burst-rays" />
        <span className="loader__burst-grain" />

        {SPARKS.map((spark, index) => (
          <span
            key={index}
            className="loader__spark"
            style={
              {
                "--angle": `${spark.angle}deg`,
                "--delay": `${spark.delay}s`,
                "--size": `${spark.size}px`,
                "--dist": `${spark.distance}px`,
                "--duration": `${spark.duration}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="loader__inner">
        <p className="loader__brand">Nexcor</p>

        <div className="loader__bar" aria-hidden="true">
          <span className="loader__bar-glow" />
          <span className="loader__bar-core" />
          <span className="loader__bar-ignite" />
        </div>

        <p className="loader__hint">
          {ready ? "Listo" : "Inicializando experiencia"}
        </p>
      </div>
    </div>
  );
}
