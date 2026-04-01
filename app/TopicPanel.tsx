"use client";
import { useEffect, useState, useCallback } from "react";
import { useSolar } from "@/app/SolarContext";

// ─── PhET simulation data per topic unit ──────────────────────────────────────
const TOPIC_UNITS: Record<string, {
  title: string;
  points: string[];
  sim?: { name: string; src: string; tip?: string };
}[]> = {
  motion: [
    {
      title: "Kinematics",
      points: ["Displacement, velocity, acceleration", "Equations of motion", "Projectile motion", "Graphs of motion"],
      sim: {
        name: "Projectile Motion",
        src: "https://phet.colorado.edu/sims/html/projectile-motion/latest/projectile-motion_all.html",
        tip: "Adjust launch angle and speed — watch range vs height trade-offs",
      },
    },
    {
      title: "Dynamics",
      points: ["Newton's three laws", "Free body diagrams", "Friction & air resistance", "Terminal velocity"],
      sim: {
        name: "Forces and Motion: Basics",
        src: "https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_en.html",
        tip: "Apply forces and observe acceleration — try the friction tab",
      },
    },
    {
      title: "Momentum",
      points: ["Linear momentum & impulse", "Conservation of momentum", "Elastic & inelastic collisions"],
      sim: {
        name: "Collision Lab",
        src: "https://phet.colorado.edu/sims/html/collision-lab/latest/collision-lab_all.html",
        tip: "Set elasticity to 0 for perfectly inelastic, 1 for elastic",
      },
    },
    {
      title: "Energy",
      points: ["Work, energy & power", "Conservation of energy", "Efficiency", "Potential & kinetic energy"],
      sim: {
        name: "Energy Skate Park",
        src: "https://phet.colorado.edu/sims/html/energy-skate-park/latest/energy-skate-park_all.html",
        tip: "Enable energy bar charts — watch KE and PE trade off perfectly",
      },
    },
  ],
  matter: [
    {
      title: "Thermal Physics",
      points: ["Temperature & heat", "Specific heat capacity", "Latent heat", "Thermal expansion"],
      sim: {
        name: "States of Matter",
        src: "https://phet.colorado.edu/sims/html/states-of-matter/latest/states-of-matter_en.html",
        tip: "Heat and cool slowly near phase boundaries to see latent heat plateaus",
      },
    },
    {
      title: "Gas Laws",
      points: ["Boyle's, Charles's & Gay-Lussac's laws", "Ideal gas equation", "Kinetic model of gases"],
      sim: {
        name: "Gas Properties",
        src: "https://phet.colorado.edu/sims/html/gas-properties/latest/gas-properties_all.html",
        tip: "Hold T constant and compress — watch pressure double when volume halves",
      },
    },
    {
      title: "Solids & Materials",
      points: ["Stress, strain & Young's modulus", "Hooke's Law", "Elastic & plastic deformation"],
      sim: {
        name: "Masses and Springs",
        src: "https://phet.colorado.edu/sims/html/masses-and-springs/latest/masses-and-springs_all.html",
        tip: "Measure period vs mass — derive k from the spring constant lab",
      },
    },
    {
      title: "Fluids",
      points: ["Pressure in fluids", "Buoyancy & Archimedes' principle", "Fluid flow"],
      sim: {
        name: "Density",
        src: "https://phet.colorado.edu/sims/html/density/latest/density_en.html",
        tip: "Compare same-mass objects of different materials — which ones float?",
      },
    },
  ],
  waves: [
    {
      title: "Oscillations & SHM",
      points: ["Simple harmonic motion", "Period & frequency", "Damping & resonance"],
      sim: {
        name: "Masses and Springs",
        src: "https://phet.colorado.edu/sims/html/masses-and-springs/latest/masses-and-springs_all.html",
        tip: "Enable damping — find the natural frequency and observe resonance",
      },
    },
    {
      title: "Wave Behaviour",
      points: ["Transverse & longitudinal waves", "Superposition & interference", "Diffraction"],
      sim: {
        name: "Wave Interference",
        src: "https://phet.colorado.edu/sims/html/wave-interference/latest/wave-interference_all.html",
        tip: "Switch to two-source mode — count nodal lines against the formula",
      },
    },
    {
      title: "Sound",
      points: ["Sound waves and pressure", "Frequency, pitch & amplitude", "The Doppler effect"],
      sim: {
        name: "Sound Waves",
        src: "https://phet.colorado.edu/sims/html/sound-waves/latest/sound-waves_all.html",
        tip: "Enable the listener and move the source — watch wavelength compress",
      },
    },
    {
      title: "Optics",
      points: ["Reflection & refraction", "Snell's law & TIR", "Lenses & mirrors", "Polarisation"],
      sim: {
        name: "Bending Light",
        src: "https://phet.colorado.edu/sims/html/bending-light/latest/bending-light_en.html",
        tip: "Slowly increase angle past critical — watch TIR snap on",
      },
    },
  ],
  fields: [
    {
      title: "Gravitational Fields",
      points: ["Newton's law of gravitation", "Gravitational fields & potential", "Orbital mechanics"],
      sim: {
        name: "Gravity and Orbits",
        src: "https://phet.colorado.edu/sims/html/gravity-and-orbits/latest/gravity-and-orbits_all.html",
        tip: "Halve the orbital radius — see how orbital speed changes by √2",
      },
    },
    {
      title: "Electric Fields",
      points: ["Coulomb's law", "Electric fields & potential", "Capacitance"],
      sim: {
        name: "Charges and Fields",
        src: "https://phet.colorado.edu/sims/html/charges-and-fields/latest/charges-and-fields_en.html",
        tip: "Plot field lines manually — compare to the equipotential overlay",
      },
    },
    {
      title: "Circuits",
      points: ["Current, voltage & resistance", "Kirchhoff's laws", "Series and parallel circuits"],
      sim: {
        name: "Circuit Construction Kit",
        src: "https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_all.html",
        tip: "Build a Wheatstone bridge — measure the null condition",
      },
    },
    {
      title: "Magnetic Fields & Induction",
      points: ["Magnetic fields & force", "Electromagnetic induction", "Faraday's & Lenz's law"],
      sim: {
        name: "Faraday's Electromagnetic Lab",
        src: "https://phet.colorado.edu/sims/html/faradays-electromagnetic-lab/latest/faradays-electromagnetic-lab_all.html",
        tip: "Move the magnet faster — watch induced EMF scale with rate of change",
      },
    },
  ],
  nuclear: [
    {
      title: "Radioactive Decay",
      points: ["Alpha, beta & gamma decay", "Half-life & decay law", "Radiation detectors"],
      sim: {
        name: "Nuclear Fission",
        src: "https://phet.colorado.edu/sims/html/nuclear-fission/latest/nuclear-fission_all.html",
        tip: "Fire a single neutron — watch the branching chain reaction build",
      },
    },
    {
      title: "Nuclear Energy",
      points: ["Mass defect & binding energy", "Fission & chain reactions", "Fusion & stellar nucleosynthesis"],
      sim: {
        name: "Nuclear Fission",
        src: "https://phet.colorado.edu/sims/html/nuclear-fission/latest/nuclear-fission_all.html",
        tip: "Add moderators — reduce neutron speed and see how criticality changes",
      },
    },
    {
      title: "Particle Physics",
      points: ["Standard model overview", "Quarks & leptons", "Particle interactions & Feynman diagrams"],
      sim: {
        name: "Rutherford Scattering",
        src: "https://phet.colorado.edu/sims/html/rutherford-scattering/latest/rutherford-scattering_all.html",
        tip: "Increase nuclear charge — watch more alpha particles deflect at large angles",
      },
    },
  ],
};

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
      {/* Header bar */}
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
            className="sim-external-btn"
            title="Open in new tab"
          >
            ↗
          </a>
          <button className="sim-close-btn" onClick={onClose}>✕</button>
        </div>
      </div>

      {/* Sim content area */}
      <div className="sim-content">
        {!launched ? (
          // Launch screen
          <div className="sim-launch-screen">
            <div className="sim-launch-glow" style={{ background: topicColor }} />
            <div className="sim-launch-icon">
              <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" width="80" height="80">
                <circle cx="40" cy="40" r="38" stroke={topicColor} strokeWidth="1.5" opacity="0.3" />
                <circle cx="40" cy="40" r="28" stroke={topicColor} strokeWidth="1" opacity="0.2" />
                <polygon points="32,25 32,55 58,40" fill={topicColor} opacity="0.9" />
              </svg>
            </div>
            <div className="sim-launch-name">{sim.name}</div>
            {sim.tip && (
              <div className="sim-launch-tip">
                <span className="sim-tip-label">Tip</span>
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
            <div className="sim-launch-credit">Powered by PhET Interactive Simulations · University of Colorado Boulder</div>
          </div>
        ) : (
          // Iframe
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
  const { activeTopic, setActiveTopic } = useSolar();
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

  if (!displayed) return null;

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
            const isActive = activeSim?.src === unit.sim?.src;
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
                  <button
                    className="card-btn"
                    style={{ borderColor: displayed.color + "60", color: displayed.color }}
                  >
                    Study →
                  </button>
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

        {/* PhET credit */}
        <div className="phet-credit">
          <span>Interactive simulations by</span>
          <a href="https://phet.colorado.edu" target="_blank" rel="noopener noreferrer">
            PhET · University of Colorado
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