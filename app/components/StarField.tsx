"use client";

import { useEffect, useRef } from "react";

export default function StarField() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    for (let i = 0; i < 90; i++) {
      const star = document.createElement("div");
      const size = Math.random() * 3 + 1;
      const duration = Math.random() * 3 + 1;
      const delay = Math.random() * 3;
      Object.assign(star.style, {
        position: "absolute",
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: "50%",
        background: "white",
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animation: `twinkle ${duration}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
      });
      container.appendChild(star);
    }

    return () => {
      while (container.firstChild) container.removeChild(container.firstChild);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "55%",
        pointerEvents: "none",
      }}
    />
  );
}
