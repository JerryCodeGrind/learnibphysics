export type UnitData = {
  title: string;
  slug: string;
  points: string[];
  sim?: { name: string; src: string; tip?: string };
};

export const TOPIC_UNITS: Record<string, UnitData[]> = {
  motion: [
    {
      title: "Kinematics",
      slug: "kinematics",
      points: ["Displacement, velocity, acceleration", "Equations of motion (SUVAT)", "Projectile motion", "Graphs of motion"],
      sim: {
        name: "Projectile Motion",
        src: "https://phet.colorado.edu/sims/html/projectile-motion/latest/projectile-motion_all.html",
        tip: "Adjust launch angle and speed — watch range vs height trade-offs. Try 45° for maximum range.",
      },
    },
    {
      title: "Dynamics",
      slug: "dynamics",
      points: ["Newton's three laws", "Free body diagrams", "Friction & air resistance", "Terminal velocity"],
      sim: {
        name: "Forces and Motion: Basics",
        src: "https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_en.html",
        tip: "Apply forces and observe acceleration — try the friction tab to explore F = μN.",
      },
    },
    {
      title: "Momentum",
      slug: "momentum",
      points: ["Linear momentum & impulse", "Conservation of momentum", "Elastic & inelastic collisions"],
      sim: {
        name: "Collision Lab",
        src: "https://phet.colorado.edu/sims/html/collision-lab/latest/collision-lab_all.html",
        tip: "Set elasticity to 0 for perfectly inelastic, 1 for perfectly elastic. Watch KE change.",
      },
    },
    {
      title: "Energy",
      slug: "energy",
      points: ["Work, energy & power", "Conservation of energy", "Efficiency", "Potential & kinetic energy"],
      sim: {
        name: "Energy Skate Park",
        src: "https://phet.colorado.edu/sims/html/energy-skate-park/latest/energy-skate-park_all.html",
        tip: "Enable energy bar charts — watch KE and PE trade off as the skater moves.",
      },
    },
  ],
  matter: [
    {
      title: "Thermal Physics",
      slug: "thermal-physics",
      points: ["Temperature & heat", "Specific heat capacity", "Latent heat", "Thermal expansion"],
      sim: {
        name: "States of Matter",
        src: "https://phet.colorado.edu/sims/html/states-of-matter/latest/states-of-matter_en.html",
        tip: "Heat and cool slowly near phase boundaries to see latent heat plateaus on the graph.",
      },
    },
    {
      title: "Gas Laws",
      slug: "gas-laws",
      points: ["Boyle's, Charles's & Gay-Lussac's laws", "Ideal gas equation pV = nRT", "Kinetic model of gases"],
      sim: {
        name: "Gas Properties",
        src: "https://phet.colorado.edu/sims/html/gas-properties/latest/gas-properties_all.html",
        tip: "Hold T constant and compress — watch pressure double when volume halves (Boyle's Law).",
      },
    },
    {
      title: "Solids & Materials",
      slug: "solids-materials",
      points: ["Stress, strain & Young's modulus", "Hooke's Law", "Elastic & plastic deformation"],
      sim: {
        name: "Masses and Springs",
        src: "https://phet.colorado.edu/sims/html/masses-and-springs/latest/masses-and-springs_all.html",
        tip: "Measure period vs mass — derive the spring constant k from the lab tab.",
      },
    },
    {
      title: "Fluids",
      slug: "fluids",
      points: ["Pressure in fluids", "Buoyancy & Archimedes' principle", "Fluid flow & continuity"],
      sim: {
        name: "Density",
        src: "https://phet.colorado.edu/sims/html/density/latest/density_en.html",
        tip: "Compare same-mass objects of different materials — which ones float? Apply ρ = m/V.",
      },
    },
  ],
  waves: [
    {
      title: "Oscillations & SHM",
      slug: "oscillations-shm",
      points: ["Simple harmonic motion", "Period & frequency", "Damping & resonance"],
      sim: {
        name: "Masses and Springs",
        src: "https://phet.colorado.edu/sims/html/masses-and-springs/latest/masses-and-springs_all.html",
        tip: "Enable damping — find the natural frequency and observe resonance build-up.",
      },
    },
    {
      title: "Wave Behaviour",
      slug: "wave-behaviour",
      points: ["Transverse & longitudinal waves", "Superposition & interference", "Diffraction"],
      sim: {
        name: "Wave Interference",
        src: "https://phet.colorado.edu/sims/html/wave-interference/latest/wave-interference_all.html",
        tip: "Switch to two-source mode — count nodal lines and verify against the path difference formula.",
      },
    },
    {
      title: "Sound",
      slug: "sound",
      points: ["Sound waves and pressure", "Frequency, pitch & amplitude", "The Doppler effect"],
      sim: {
        name: "Sound Waves",
        src: "https://phet.colorado.edu/sims/html/sound-waves/latest/sound-waves_all.html",
        tip: "Enable the listener and move the source — watch wavelength compress (Doppler effect).",
      },
    },
    {
      title: "Optics",
      slug: "optics",
      points: ["Reflection & refraction", "Snell's law & total internal reflection", "Lenses & mirrors", "Polarisation"],
      sim: {
        name: "Bending Light",
        src: "https://phet.colorado.edu/sims/html/bending-light/latest/bending-light_en.html",
        tip: "Slowly increase angle past critical — watch TIR snap on. Verify Snell's law n₁sinθ₁ = n₂sinθ₂.",
      },
    },
  ],
  fields: [
    {
      title: "Gravitational Fields",
      slug: "gravitational-fields",
      points: ["Newton's law of gravitation", "Gravitational fields & potential", "Orbital mechanics"],
      sim: {
        name: "Gravity and Orbits",
        src: "https://phet.colorado.edu/sims/html/gravity-and-orbits/latest/gravity-and-orbits_all.html",
        tip: "Halve the orbital radius — see how orbital speed increases by √2 (verify v = √(GM/r)).",
      },
    },
    {
      title: "Electric Fields",
      slug: "electric-fields",
      points: ["Coulomb's law", "Electric fields & potential", "Capacitance"],
      sim: {
        name: "Charges and Fields",
        src: "https://phet.colorado.edu/sims/html/charges-and-fields/latest/charges-and-fields_en.html",
        tip: "Plot field lines manually — compare to the equipotential overlay. Note E = -dV/dr.",
      },
    },
    {
      title: "Circuits",
      slug: "circuits",
      points: ["Current, voltage & resistance", "Kirchhoff's laws", "Series and parallel circuits"],
      sim: {
        name: "Circuit Construction Kit",
        src: "https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_all.html",
        tip: "Build a Wheatstone bridge — find the null condition where the galvanometer reads zero.",
      },
    },
    {
      title: "Magnetic Fields & Induction",
      slug: "magnetic-induction",
      points: ["Magnetic fields & force on a current", "Electromagnetic induction", "Faraday's & Lenz's law"],
      sim: {
        name: "Faraday's Electromagnetic Lab",
        src: "https://phet.colorado.edu/sims/html/faradays-electromagnetic-lab/latest/faradays-electromagnetic-lab_all.html",
        tip: "Move the magnet faster — watch induced EMF scale with rate of flux change (ε = -dΦ/dt).",
      },
    },
  ],
  nuclear: [
    {
      title: "Radioactive Decay",
      slug: "radioactive-decay",
      points: ["Alpha, beta & gamma decay", "Half-life & decay law N = N₀e^(-λt)", "Radiation detectors"],
      sim: {
        name: "Nuclear Fission",
        src: "https://phet.colorado.edu/sims/html/nuclear-fission/latest/nuclear-fission_all.html",
        tip: "Fire a single neutron — watch the branching chain reaction build exponentially.",
      },
    },
    {
      title: "Nuclear Energy",
      slug: "nuclear-energy",
      points: ["Mass defect & binding energy", "Fission & chain reactions", "Fusion & stellar nucleosynthesis"],
      sim: {
        name: "Nuclear Fission",
        src: "https://phet.colorado.edu/sims/html/nuclear-fission/latest/nuclear-fission_all.html",
        tip: "Add moderators — reduce neutron speed and observe how criticality changes.",
      },
    },
    {
      title: "Particle Physics",
      slug: "particle-physics",
      points: ["Standard model overview", "Quarks & leptons", "Particle interactions & Feynman diagrams"],
      sim: {
        name: "Rutherford Scattering",
        src: "https://phet.colorado.edu/sims/html/rutherford-scattering/latest/rutherford-scattering_all.html",
        tip: "Increase nuclear charge — watch more alpha particles deflect at large angles (Coulomb repulsion).",
      },
    },
  ],
};
