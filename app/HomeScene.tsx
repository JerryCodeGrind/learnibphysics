"use client";
import { useEffect, useRef, useState } from "react";
import { useSolar, TOPICS, type Topic } from "@/app/SolarContext";
import type { HoveredPlanet } from "@/app/SolarCanvas";

function CustomCursor({ isHovering }: { isHovering: boolean }) {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + "px";
        dotRef.current.style.top  = e.clientY + "px";
      }
      if (ringRef.current) {
        ringRef.current.style.left = e.clientX + "px";
        ringRef.current.style.top  = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div ref={dotRef}  className={`cursor-dot  ${isHovering ? "hovering" : ""}`} />
      <div ref={ringRef} className={`cursor-ring ${isHovering ? "hovering" : ""}`} />
    </>
  );
}

export default function HomeScene() {
  const { heroVisible, setActiveTopic, notifyLoadingComplete } = useSolar();
  const [loading,      setLoading]      = useState(true);
  const [showLoading,  setShowLoading]  = useState(true); // false = don't render loading screen
  const [hovered,      setHovered]      = useState<HoveredPlanet>(null);
  const [mousePos,     setMousePos]     = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onHover = (e: Event) => setHovered((e as CustomEvent).detail);
    window.addEventListener("planet-hover", onHover);
    return () => window.removeEventListener("planet-hover", onHover);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Loading screen runs once. After it fades, fire notifyLoadingComplete so any
  // pending topic animation (from a direct URL visit) can play.
  // If navigating directly to a planet URL, skip the loading screen entirely.
  useEffect(() => {
    const slug = window.location.pathname.replace(/^\//, "").split("/")[0];
    const isDirectPlanet = TOPICS.some(t => t.slug === slug);

    if (isDirectPlanet) {
      // Don't render the loading screen at all — skip straight to animation
      setShowLoading(false);
      setLoading(false);
      notifyLoadingComplete();
      return;
    }

    const t = setTimeout(() => {
      setLoading(false);
      notifyLoadingComplete();
    }, 1500);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {/* Cursor — rendered at document root level so z-index 99999 is uncontested */}
      <CustomCursor isHovering={!!hovered && heroVisible} />

      <div className="ib-root">
        {/* Ambient nebula — slow-drifting color blobs behind everything */}
        <div className="nebula-blob" style={{ width: 700, height: 700, background: "#4fd9e8", top: "5%",  left: "45%", opacity: 0.045, animationDuration: "26s", animationDelay:  "0s"  }} />
        <div className="nebula-blob" style={{ width: 550, height: 550, background: "#a78bfa", top: "45%", left: "55%", opacity: 0.040, animationDuration: "33s", animationDelay: "-11s" }} />
        <div className="nebula-blob" style={{ width: 450, height: 450, background: "#f5c842", top: "25%", left: "15%", opacity: 0.030, animationDuration: "21s", animationDelay:  "-6s" }} />
        <div className="nebula-blob" style={{ width: 350, height: 350, background: "#fb923c", top: "70%", left: "30%", opacity: 0.025, animationDuration: "38s", animationDelay: "-18s" }} />

        <div className="vignette" />

        {hovered && heroVisible && (
          <div
            className="tooltip"
            style={{ left: mousePos.x + 20, top: mousePos.y - 20, borderColor: hovered.topic.color + "40" }}
          >
            <div className="tooltip-label" style={{ color: hovered.topic.color }}>IB Physics — Topic</div>
            <div className="tooltip-name">{hovered.topic.name}</div>
            <div className="tooltip-sub">{hovered.topic.sub}</div>
          </div>
        )}

        {/* Hero layer */}
        <div className={`hero-layer hero-fade ${heroVisible ? "hero-fade--in" : "hero-fade--out"}`}>
          <nav className="nav">
            <div className="nav-logo">IB<span> Physics</span></div>
            <ul className="nav-links">
              <li><a href="https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/physics/" target="_blank" rel="noopener noreferrer">IB Guide</a></li>
              <li><a href="https://phet.colorado.edu" target="_blank" rel="noopener noreferrer">PhET Sims</a></li>
            </ul>
          </nav>

          <div className="hero-text">
            <div className="hero-eyebrow">
              <div className="eyebrow-line" />
              IB Diploma Programme
            </div>
            <h1 className="hero-heading">
              The universe<br />is your <span className="hero-gradient">textbook</span>
            </h1>
            <p className="hero-body">
              Navigate the cosmos to explore every IB Physics topic. Each planet holds a world of
              knowledge — from Newtonian mechanics to quantum phenomena.
            </p>
            <div className="hero-hint">
              <span className="hero-hint-arrow">↗</span>
              Click any planet to begin exploring
            </div>
          </div>

          <div className="legend">
            {TOPICS.map(t => (
              <div key={t.name} className="legend-item" onClick={() => setActiveTopic(t as Topic)}>
                <div className="legend-dot" style={{ background: t.color }} />
                {t.name}
              </div>
            ))}
          </div>
        </div>

        {/* Loading screen — shows once on initial home load, skipped on direct planet URL */}
        {showLoading && (
          <div className={`loading-screen ${loading ? "visible" : ""}`}>
            <div className="loading-label">Initialising universe</div>
            <div className="loading-bar-track">
              <div className="loading-bar-fill" />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
