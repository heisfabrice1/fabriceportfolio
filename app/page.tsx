"use client";

import React, { useState } from "react";
import LoadingScreen from "../components/LoadingScreen";

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#0f172a", color: "#f8fafc" }}>
      {/* 
        The loading screen handles its own 3-second display and fade.
        Once complete, it fires our callback to hide the loader from the layout tree.
      */}
      {isLoading && (
        <LoadingScreen 
          durationMs={3000} 
          onComplete={() => setIsLoading(false)} 
        />
      )}

      {/* Primary Landing Content */}
      <div 
        style={{
          maxWidth: "42rem",
          margin: "0 auto",
          padding: "5rem 1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
          textAlign: "center",
          opacity: isLoading ? 0 : 1,
          transition: "opacity 600ms ease"
        }}
      >
        <header>
          <span 
            style={{
              padding: "0.25rem 0.75rem",
              borderRadius: "9999px",
              backgroundColor: "rgba(59, 130, 246, 0.1)",
              color: "#3b82f6",
              fontSize: "0.75rem",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.05em"
            }}
          >
            Deploy Complete
          </span>
          
          <h1 
            style={{
              fontSize: "2.5rem",
              fontWeight: 800,
              letterSpacing: "-0.025em",
              color: "#ffffff",
              marginTop: "1rem"
            }}
          >
            Welcome to Next.js 15
          </h1>
        </header>

        <p style={{ color: "#94a3b8", fontSize: "1.125rem", lineHeight: 1.75 }}>
          Your premium 3D circular loading state finished loading. The application is now fully active, stable, and ready for user interactions.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: "1rem" }}>
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "0.75rem 1.5rem",
              borderRadius: "0.5rem",
              backgroundColor: "#3b82f6",
              color: "#ffffff",
              fontSize: "0.875rem",
              fontWeight: 600,
              textDecoration: "none"
            }}
          >
            Read Docs
          </a>
          <button
            onClick={() => setIsLoading(true)}
            style={{
              padding: "0.75rem 1.5rem",
              borderRadius: "0.5rem",
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              color: "#f8fafc",
              fontSize: "0.875rem",
              fontWeight: 600,
              border: "1px solid rgba(255, 255, 255, 0.1)",
              cursor: "pointer"
            }}
          >
            Re-run Loader
          </button>
        </div>
      </div>
    </main>
  );
}
