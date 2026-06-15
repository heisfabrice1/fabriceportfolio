"use client";

import React, { useState, useEffect } from "react";
import Loader from "./Loader";

interface LoadingScreenProps {
  onComplete?: () => void;
  durationMs?: number;
}

export default function LoadingScreen({ onComplete, durationMs = 3000 }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);
  const [isFadingIn, setIsFadingIn] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Trigger smooth fade-in in next frame
    const introTimer = setTimeout(() => {
      setIsFadingIn(true);
    }, 50);

    // Lock body-scrolling to keep loading experience clean and premium
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Stage 1: Trigger fade-out class slightly before 3 seconds
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, durationMs - 400); // 400ms transition buffer

    // Stage 2: Completely hide and notify parent complete structure
    const completeTimer = setTimeout(() => {
      setVisible(false);
      if (onComplete) {
        onComplete();
      }
    }, durationMs);

    return () => {
      clearTimeout(introTimer);
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
      document.body.style.overflow = originalOverflow;
    };
  }, [durationMs, onComplete]);

  if (!visible) return null;

  // Compute precise transition opacity based on mounting/unmounting state
  const opacityVal = isFadingOut ? 0 : (isFadingIn ? 1 : 0);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0f172a", // Dark slate background matching guidelines
        transition: "opacity 400ms cubic-bezier(0.4, 0, 0.2, 1), visibility 400ms",
        opacity: opacityVal,
        pointerEvents: isFadingOut ? "none" : "auto",
        gap: "24px"
      }}
    >
      {/* Centered Circular 3D Loader */}
      <Loader />

      {/* Decorative tagline */}
      <p 
        style={{
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontSize: "12px",
          color: "#64748b",
          textTransform: "uppercase",
          letterSpacing: "4px",
          fontWeight: 600,
          animation: "pulseText 1.5s ease-in-out infinite alternate"
        }}
      >
        Securing Environment Handshake
      </p>

      {/* Embedded keyframe CSS to support clean pulsing animations without tailwind dependence */}
      <style>{`
        @keyframes pulseText {
          0% { opacity: 0.4; transform: translateY(0); }
          100% { opacity: 0.85; transform: translateY(-1px); }
        }
      `}</style>
    </div>
  );
}
