"use client";

import { useEffect, useState } from "react";

const BIRTHDAY = new Date("2026-03-08T17:00:00");

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function getTimeLeft() {
  const diff = BIRTHDAY.getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  };
}

function CountdownUnit({ value, label }: { value: string; label: string }) {
  return (
    <div className="countdown-card">
      <div
        style={{
          fontSize: "clamp(2rem, 6vw, 3.5rem)",
          fontWeight: 800,
          color: "#ffd700",
          textShadow: "0 0 20px rgba(255,215,0,0.8)",
          lineHeight: 1,
          fontFamily: "var(--font-nunito)",
          position: "relative",
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: "clamp(0.65rem, 2vw, 0.85rem)",
          color: "#fde8f0",
          textTransform: "uppercase",
          letterSpacing: "2px",
          marginTop: "6px",
          position: "relative",
        }}
      >
        {label}
      </div>
    </div>
  );
}

export default function Countdown() {
  const [time, setTime] = useState<ReturnType<typeof getTimeLeft>>(null);

  useEffect(() => {
    setTime(getTimeLeft());
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!time) {
    return (
      <p
        style={{
          fontFamily: "var(--font-dancing-script)",
          fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
          color: "#ffd700",
          textShadow: "0 0 20px rgba(255,215,0,0.8)",
          textAlign: "center",
        }}
      >
        The Party Has Started!
      </p>
    );
  }

  return (
    <div>
      <p
        style={{
          fontFamily: "var(--font-dancing-script)",
          fontSize: "clamp(1.1rem, 3vw, 1.6rem)",
          color: "#fde8f0",
          textShadow: "0 0 10px rgba(255,255,255,0.4)",
          marginBottom: "16px",
          textAlign: "center",
        }}
      >
        ✨ The Magic Begins In... ✨
      </p>
      <div
        style={{
          display: "flex",
          gap: "14px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <CountdownUnit value={pad(time.days)} label="Days" />
        <CountdownUnit value={pad(time.hours)} label="Hours" />
        <CountdownUnit value={pad(time.minutes)} label="Minutes" />
        <CountdownUnit value={pad(time.seconds)} label="Seconds" />
      </div>
    </div>
  );
}
