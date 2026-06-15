"use client";

import React from "react";
import styles from "./Loader.module.css";

export default function Loader() {
  // Generate the 8 reactive 3D glowing nodes
  const dotsCount = Array.from({ length: 8 });

  return (
    <div className={styles.loaderContainer} aria-live="polite" aria-busy="true">
      {/* Dynamic Ambient Blur Glow Layer */}
      <div className={styles.glow} />
      
      {/* Outer 3D active spinning track */}
      <div className={styles.ring} />
      
      {/* Inverse inner fast spinning track */}
      <div className={styles.ringInner} />
      
      {/* Orbits holding 8 pulsing neon nodes */}
      <div className={styles.dotsContainer}>
        {dotsCount.map((_, index) => (
          <div 
            key={index} 
            className={styles.dot} 
            style={{
              // Inline fallback override to handle potential custom color overlays
              color: index % 2 === 0 ? "#3b82f6" : "#10b981"
            }}
          />
        ))}
      </div>
      
      {/* Pure display center identifier */}
      <span className={styles.centerText}>Loading...</span>
    </div>
  );
}
