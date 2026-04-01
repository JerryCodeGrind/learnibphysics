"use client";
import { useCallback } from "react";
import SolarCanvas, { type HoveredPlanet } from "@/app/SolarCanvas";
import { useSolar, type Topic } from "@/app/SolarContext";

export default function PersistentCanvas() {
  const { setActiveTopic } = useSolar();

  const handleHover = useCallback((h: HoveredPlanet) => {
    window.dispatchEvent(new CustomEvent("planet-hover", { detail: h }));
  }, []);

  const handlePlanetClick = useCallback((topic: Topic) => {
    setActiveTopic(topic);
  }, [setActiveTopic]);

  return (
    // The canvas must NEVER intercept pointer events — it sits behind everything.
    // Planet clicks are caught via window-level raycasting click listener in SolarCanvas.
    // Removing the conditional pointer-events so the topic panel's back button,
    // scroll, and mouse parallax all work at all times.
    <div className="persistent-canvas-root" style={{ pointerEvents: "none" }}>
      <SolarCanvas
        onHover={handleHover}
        onPlanetClick={handlePlanetClick}
      />
    </div>
  );
}