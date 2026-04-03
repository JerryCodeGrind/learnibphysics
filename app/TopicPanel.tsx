"use client";
import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useSolar } from "@/app/SolarContext";
import { TOPIC_UNITS } from "@/app/studyData";

// ─── Sim Panel ────────────────────────────────────────────────────────────────
function SimPanel({
  sim,
  topicColor,
  onClose,
}: {
  sim: { name: string; src: string; tip?: string } | null;
  topicColor: string;
  onClose: () => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const [launched, setLaunched] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setLaunched(false);
  }, [sim?.src]);

  if (!sim) return null;

  return (
    <div className="sim-panel" style={{ "--topic-color": topicColor } as React.CSSProperties}>
      <div className="sim-header">
        <div className="sim-header-left">
          <span className="sim-badge">PhET Simulation</span>
          <span className="sim-title-text">{sim.name}</span>
        </div>
        <div className="sim-header-right">
          <a
            href={sim.src}
            target="_blank"
            rel="noopener noreferrer"
            className="sim-icon-btn"
            title="Open in new tab"
          >
            ↗
          </a>
          <button className="sim-icon-btn sim-close-btn" onClick={onClose} title="Close">✕</button>
        </div>
      </div>

      <div className="sim-content">
        {!launched ? (
          <div className="sim-launch-screen">
            <div className="sim-launch-glow" style={{ background: topicColor }} />
            <div className="sim-launch-icon">
              <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" width="72" height="72">
                <circle cx="40" cy="40" r="38" stroke={topicColor} strokeWidth="1.5" opacity="0.25" />
                <circle cx="40" cy="40" r="26" stroke={topicColor} strokeWidth="1" opacity="0.15" />
                <polygon points="32,24 32,56 60,40" fill={topicColor} opacity="0.9" />
              </svg>
            </div>
            <div className="sim-launch-name">{sim.name}</div>
            {sim.tip && (
              <div className="sim-launch-tip">
                <span className="sim-tip-label">Lab tip</span>
                {sim.tip}
              </div>
            )}
            <button
              className="sim-launch-btn"
              style={{ background: topicColor }}
              onClick={() => setLaunched(true)}
            >
              Launch Simulation
            </button>
            <div className="sim-launch-credit">
              PhET Interactive Simulations · University of Colorado Boulder
            </div>
          </div>
        ) : (
          <>
            {!loaded && (
              <div className="sim-loading">
                <div className="sim-loading-ring" style={{ borderTopColor: topicColor }} />
                <div className="sim-loading-text">Loading simulation…</div>
              </div>
            )}
            <iframe
              key={sim.src}
              src={sim.src}
              className="sim-iframe"
              style={{ opacity: loaded ? 1 : 0 }}
              onLoad={() => setLoaded(true)}
              allow="fullscreen"
              loading="lazy"
              title={sim.name}
            />
          </>
        )}
      </div>
    </div>
  );
}

// ─── Main TopicPanel ──────────────────────────────────────────────────────────
export default function TopicPanel() {
  const { activeTopic, setActiveTopic, panelHidden } = useSolar();
  const [visible,   setVisible]   = useState(false);
  const [displayed, setDisplayed] = useState(activeTopic);
  const [activeSim, setActiveSim] = useState<{ name: string; src: string; tip?: string } | null>(null);

  useEffect(() => {
    if (activeTopic) {
      setDisplayed(activeTopic);
      setActiveSim(null);
      const t = setTimeout(() => setVisible(true), 80);
      return () => clearTimeout(t);
    } else {
      setVisible(false);
      setActiveSim(null);
      const t = setTimeout(() => setDisplayed(null), 600);
      return () => clearTimeout(t);
    }
  }, [activeTopic]);

  const handleSimOpen = useCallback((sim: { name: string; src: string; tip?: string }) => {
    setActiveSim(sim);
  }, []);

  if (!displayed || panelHidden) return null;

  const units = TOPIC_UNITS[displayed.slug] ?? [];
  const hasSim = !!activeSim;

  return (
    <div
      className={`topic-panel ${visible ? "topic-panel--in" : ""} ${hasSim ? "topic-panel--sim-open" : ""}`}
      style={{ "--topic-color": displayed.color } as React.CSSProperties}
    >
      {/* ── Left: unit list ──────────────────────────────────────────────── */}
      <div className="topic-panel-inner">
        <button className="nav-back" onClick={() => setActiveTopic(null)}>← Solar System</button>

        <div className="topic-eyebrow" style={{ marginTop: 36 }}>
          <div className="eyebrow-line" style={{ background: displayed.color }} />
          IB Physics — Topic
        </div>
        <h1 className="topic-heading" style={{ color: displayed.color }}>{displayed.name}</h1>
        <p className="topic-sub">{displayed.sub}</p>

        <div className="topic-units-list">
          {units.map((unit, i) => {
            const isActive = activeSim?.src === unit.sim?.src && activeSim?.name === unit.sim?.name;
            return (
              <div
                key={i}
                className={`topic-card ${isActive ? "topic-card--active" : ""}`}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="card-number" style={{ color: displayed.color }}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h2 className="card-title">{unit.title}</h2>
                <ul className="card-points">
                  {unit.points.map((p, j) => <li key={j}>{p}</li>)}
                </ul>
                <div className="card-actions">
                  <Link
                    href={`/study/${displayed.slug}/${unit.slug}`}
                    className="card-btn"
                    style={{ borderColor: displayed.color + "60", color: displayed.color }}
                  >
                    Study →
                  </Link>
                  {unit.sim && (
                    <button
                      className={`card-sim-btn ${isActive ? "card-sim-btn--active" : ""}`}
                      style={isActive
                        ? { background: displayed.color, color: "#02040a", borderColor: displayed.color }
                        : { borderColor: displayed.color + "40", color: displayed.color + "cc" }
                      }
                      onClick={() => isActive ? setActiveSim(null) : handleSimOpen(unit.sim!)}
                    >
                      {isActive ? "▸ Simulating" : "⬡ Simulate"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="phet-credit">
          <span>Interactive simulations by</span>
          <a href="https://phet.colorado.edu" target="_blank" rel="noopener noreferrer">
            PhET · University of Colorado Boulder
          </a>
        </div>
      </div>

      {/* ── Right: sim viewer ────────────────────────────────────────────── */}
      <div className={`sim-panel-wrapper ${hasSim ? "sim-panel-wrapper--in" : ""}`}>
        <SimPanel
          sim={activeSim}
          topicColor={displayed.color}
          onClose={() => setActiveSim(null)}
        />
      </div>
    </div>
  );
}
