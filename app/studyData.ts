export type UnitData = {
  title: string;
  slug: string;
  points: string[];
  summary: string[];
  formulas: { label: string; latex: string }[];
  sim?: { name: string; src: string; tip?: string };
};

export const TOPIC_UNITS: Record<string, UnitData[]> = {
  motion: [
    {
      title: "Kinematics",
      slug: "kinematics",
      points: ["Displacement, velocity, acceleration", "Equations of motion (SUVAT)", "Projectile motion", "Graphs of motion"],
      summary: [
        "Kinematics describes motion without asking what causes it. Displacement is a vector giving the change in position; velocity is the rate of change of displacement; acceleration is the rate of change of velocity. All three are vectors — direction matters.",
        "The four SUVAT equations apply whenever acceleration is constant. Projectile motion is analysed by splitting into independent horizontal (constant velocity) and vertical (constant acceleration g = 9.81 m s⁻²) components. At maximum height the vertical component of velocity is zero.",
        "On a displacement-time graph the gradient gives velocity. On a velocity-time graph the gradient gives acceleration and the area underneath gives displacement.",
      ],
      formulas: [
        { label: "Velocity from acceleration", latex: "v = u + at" },
        { label: "Displacement (v unknown)", latex: "s = ut + \\tfrac{1}{2}at^2" },
        { label: "Velocity from displacement", latex: "v^2 = u^2 + 2as" },
        { label: "Average velocity", latex: "s = \\dfrac{(u+v)}{2}\\,t" },
      ],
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
      summary: [
        "Dynamics links motion to its causes. Newton's first law states that a body remains at rest or moves with constant velocity unless acted on by a net external force. The second law quantifies this: net force equals mass times acceleration. The third law states that forces always occur in equal and opposite action-reaction pairs on different bodies.",
        "Free body diagrams isolate a single object and show every force acting on it with correct directions. Friction opposes relative sliding and is proportional to the normal force: f = μN. Static friction can be larger than kinetic friction.",
        "As an object falls, drag increases with speed. Terminal velocity is reached when drag equals weight, giving zero net force and constant velocity.",
      ],
      formulas: [
        { label: "Newton's second law", latex: "F_{\\text{net}} = ma" },
        { label: "Weight", latex: "W = mg" },
        { label: "Friction force", latex: "f = \\mu N" },
        { label: "Drag (Stokes, low speed)", latex: "F_d = 6\\pi\\eta r v" },
      ],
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
      summary: [
        "Linear momentum p = mv is a vector quantity. The impulse-momentum theorem states that the impulse (net force × time) equals the change in momentum. This is simply Newton's second law rewritten.",
        "The law of conservation of momentum: in a closed system with no external forces, total momentum is constant. This holds in all collisions. In an elastic collision, kinetic energy is also conserved. In a perfectly inelastic collision, objects stick together and kinetic energy is lost to internal energy.",
        "The coefficient of restitution e = (relative speed of separation)/(relative speed of approach) ranges from 0 (perfectly inelastic) to 1 (perfectly elastic).",
      ],
      formulas: [
        { label: "Linear momentum", latex: "p = mv" },
        { label: "Impulse", latex: "J = F\\Delta t = \\Delta p" },
        { label: "Conservation of momentum", latex: "m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2" },
        { label: "Elastic collision (KE conserved)", latex: "\\tfrac{1}{2}m_1 u_1^2 + \\tfrac{1}{2}m_2 u_2^2 = \\tfrac{1}{2}m_1 v_1^2 + \\tfrac{1}{2}m_2 v_2^2" },
      ],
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
      summary: [
        "Work is done when a force moves its point of application: W = Fs cos θ. Energy is the capacity to do work. The work-energy theorem states that the net work done on an object equals its change in kinetic energy.",
        "The law of conservation of energy: energy cannot be created or destroyed, only converted between forms. In any isolated system, total mechanical energy (KE + PE) is constant if no non-conservative forces act. Friction converts mechanical energy to thermal energy.",
        "Power is the rate of energy transfer. Efficiency is the fraction of input energy usefully transferred; it is always less than 100% due to unavoidable energy losses.",
      ],
      formulas: [
        { label: "Work done", latex: "W = Fs\\cos\\theta" },
        { label: "Kinetic energy", latex: "E_k = \\tfrac{1}{2}mv^2" },
        { label: "Gravitational PE", latex: "E_p = mgh" },
        { label: "Power", latex: "P = \\dfrac{W}{t} = Fv" },
        { label: "Efficiency", latex: "\\eta = \\dfrac{\\text{useful output energy}}{\\text{total input energy}}" },
      ],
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
      summary: [
        "Temperature is a measure of the average kinetic energy of particles; heat (thermal energy) is the total internal energy transferred due to a temperature difference. They are not the same thing.",
        "Specific heat capacity c is the energy needed to raise 1 kg of a substance by 1 K. Latent heat L is the energy required to change state at constant temperature — there is no temperature change during a phase transition because energy goes into breaking intermolecular bonds.",
        "Most solids and liquids expand when heated. The linear expansion coefficient α relates a small temperature change to the fractional change in length. Water is anomalous — it contracts as it warms from 0 °C to 4 °C.",
      ],
      formulas: [
        { label: "Heating without phase change", latex: "Q = mc\\Delta T" },
        { label: "Latent heat (phase change)", latex: "Q = mL" },
        { label: "Linear thermal expansion", latex: "\\Delta L = \\alpha L_0 \\Delta T" },
        { label: "Temperature conversion", latex: "T\\,(\\text{K}) = T\\,(°\\text{C}) + 273.15" },
      ],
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
      summary: [
        "The three empirical gas laws describe relationships between pressure p, volume V, and temperature T for a fixed amount of ideal gas: Boyle's (p ∝ 1/V at constant T), Charles's (V ∝ T at constant p), and Gay-Lussac's (p ∝ T at constant V). They combine into the ideal gas equation.",
        "An ideal gas has molecules with negligible volume and no intermolecular forces except during elastic collisions. Real gases deviate at high pressures and low temperatures when these assumptions break down.",
        "The kinetic model explains macroscopic properties. Pressure arises from molecules colliding with container walls; temperature is proportional to the mean translational kinetic energy of molecules.",
      ],
      formulas: [
        { label: "Ideal gas equation", latex: "pV = nRT" },
        { label: "Combined gas law", latex: "\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2}" },
        { label: "Mean kinetic energy of a molecule", latex: "\\langle E_k \\rangle = \\tfrac{3}{2}k_B T" },
        { label: "Root-mean-square speed", latex: "v_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}}" },
      ],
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
      summary: [
        "Stress σ is the force per unit cross-sectional area applied to a material; strain ε is the fractional change in length. Young's modulus E is the ratio of stress to strain in the linear (elastic) region — it is a material property independent of sample dimensions.",
        "Hooke's Law states that extension is proportional to applied force up to the proportional limit. Beyond the elastic limit, the material deforms plastically and does not return to its original shape on unloading.",
        "Stress-strain graphs reveal key features: the proportional limit, elastic limit, yield point, ultimate tensile stress (UTS), and fracture point. The area under the graph up to fracture equals the energy absorbed per unit volume.",
      ],
      formulas: [
        { label: "Stress", latex: "\\sigma = \\dfrac{F}{A}" },
        { label: "Strain", latex: "\\varepsilon = \\dfrac{\\Delta L}{L_0}" },
        { label: "Young's modulus", latex: "E = \\dfrac{\\sigma}{\\varepsilon} = \\dfrac{FL_0}{A\\,\\Delta L}" },
        { label: "Hooke's Law", latex: "F = kx" },
        { label: "Elastic strain energy", latex: "E_{\\text{el}} = \\tfrac{1}{2}kx^2 = \\tfrac{1}{2}Fx" },
      ],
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
      summary: [
        "Pressure in a static fluid increases with depth: p = ρgh. This acts equally in all directions at a given depth (Pascal's principle). Gauge pressure is measured relative to atmospheric pressure.",
        "Archimedes' principle: a submerged object experiences an upward buoyant force equal to the weight of fluid displaced. An object floats when its average density is less than the fluid's density.",
        "For an ideal (incompressible, non-viscous) fluid in steady flow, the continuity equation conserves mass flux. Bernoulli's equation is conservation of energy per unit volume along a streamline — fast flow means low pressure.",
      ],
      formulas: [
        { label: "Fluid pressure at depth", latex: "p = p_0 + \\rho g h" },
        { label: "Buoyant force", latex: "F_b = \\rho_{\\text{fluid}}\\, V_{\\text{submerged}}\\, g" },
        { label: "Continuity equation", latex: "A_1 v_1 = A_2 v_2" },
        { label: "Bernoulli's equation", latex: "p + \\tfrac{1}{2}\\rho v^2 + \\rho g h = \\text{const}" },
      ],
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
      summary: [
        "Simple harmonic motion (SHM) occurs when the restoring force is proportional to and directed opposite to displacement: F = −kx. This produces sinusoidal oscillations. Period T and frequency f are related by T = 1/f; both are independent of amplitude for ideal SHM.",
        "Energy oscillates between kinetic and potential. At the equilibrium position, KE is maximum and PE is zero; at maximum displacement (amplitude), KE is zero and PE is maximum. Total energy is proportional to the square of the amplitude.",
        "Damping reduces amplitude over time due to energy loss. Resonance occurs when the driving frequency matches the natural frequency — amplitude is maximum (limited by damping). Heavier damping lowers and broadens the resonance peak.",
      ],
      formulas: [
        { label: "SHM acceleration", latex: "a = -\\omega^2 x" },
        { label: "Angular frequency", latex: "\\omega = 2\\pi f = \\dfrac{2\\pi}{T}" },
        { label: "Spring-mass period", latex: "T = 2\\pi\\sqrt{\\dfrac{m}{k}}" },
        { label: "Simple pendulum period", latex: "T = 2\\pi\\sqrt{\\dfrac{L}{g}}" },
        { label: "Total SHM energy", latex: "E = \\tfrac{1}{2}kA^2 = \\tfrac{1}{2}m\\omega^2 A^2" },
      ],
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
      summary: [
        "A wave transfers energy without transferring matter. Transverse waves have oscillations perpendicular to the direction of travel (e.g. light); longitudinal waves have oscillations parallel to travel (e.g. sound). All waves obey v = fλ.",
        "The superposition principle: when two waves overlap, the resultant displacement is the algebraic sum. Constructive interference (path difference = nλ) produces antinodes; destructive interference (path difference = (n+½)λ) produces nodes. Interference is only stable (coherent) for sources with a constant phase relationship.",
        "Diffraction is the spreading of waves around obstacles or through gaps. It is most pronounced when the gap width is comparable to the wavelength. Single-slit diffraction produces a central maximum flanked by weaker maxima.",
      ],
      formulas: [
        { label: "Wave equation", latex: "v = f\\lambda" },
        { label: "Constructive interference", latex: "\\Delta r = n\\lambda,\\quad n = 0,1,2,\\ldots" },
        { label: "Destructive interference", latex: "\\Delta r = \\left(n+\\tfrac{1}{2}\\right)\\lambda" },
        { label: "Double-slit fringe spacing", latex: "\\Delta y = \\dfrac{\\lambda D}{d}" },
        { label: "Single-slit first minimum", latex: "\\sin\\theta = \\dfrac{\\lambda}{b}" },
      ],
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
      summary: [
        "Sound is a longitudinal mechanical wave — molecules oscillate parallel to the direction of propagation, creating alternating compressions and rarefactions. It requires a medium; it cannot travel through a vacuum. Speed in air ≈ 340 m s⁻¹ at 20 °C.",
        "Intensity I is the power per unit area (W m⁻²). The decibel scale is logarithmic: a tenfold increase in intensity corresponds to +10 dB. The threshold of human hearing I₀ = 10⁻¹² W m⁻².",
        "The Doppler effect: when a source and observer move relative to each other, the observed frequency differs from the emitted frequency. If they approach, observed f is higher; if they recede, it is lower. Used in radar, medical ultrasound, and measuring stellar velocities (red/blue shift).",
      ],
      formulas: [
        { label: "Intensity (from point source)", latex: "I = \\dfrac{P}{4\\pi r^2}" },
        { label: "Sound intensity level", latex: "\\beta = 10\\log_{10}\\!\\left(\\dfrac{I}{I_0}\\right)\\text{ dB}" },
        { label: "Doppler effect", latex: "f' = f\\,\\dfrac{v \\pm v_{\\text{obs}}}{v \\mp v_{\\text{src}}}" },
      ],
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
      summary: [
        "Reflection obeys the law of reflection (angle of incidence = angle of reflection). Refraction occurs because light changes speed at an interface between media. The refractive index n = c/v; a denser medium has a higher n and bends light toward the normal.",
        "Total internal reflection (TIR) occurs when light travels from a denser to less-dense medium at an angle exceeding the critical angle θ_c. TIR is the basis of optical fibres. For lenses and curved mirrors, the thin lens equation relates object distance u, image distance v, and focal length f.",
        "Polarisation is a property of transverse waves only — the oscillation is confined to a single plane. Unpolarised light can be polarised by transmission through a polaroid filter or by reflection. Malus's law gives the transmitted intensity through a polariser.",
      ],
      formulas: [
        { label: "Snell's law", latex: "n_1\\sin\\theta_1 = n_2\\sin\\theta_2" },
        { label: "Critical angle", latex: "\\sin\\theta_c = \\dfrac{n_2}{n_1}" },
        { label: "Thin lens / mirror equation", latex: "\\dfrac{1}{f} = \\dfrac{1}{u} + \\dfrac{1}{v}" },
        { label: "Magnification", latex: "m = -\\dfrac{v}{u} = \\dfrac{h_i}{h_o}" },
        { label: "Malus's law (polarisation)", latex: "I = I_0\\cos^2\\theta" },
      ],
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
      summary: [
        "Newton's law of gravitation: every mass attracts every other mass with a force proportional to the product of their masses and inversely proportional to the square of their separation. The gravitational field strength g at a point is the force per unit mass experienced there.",
        "Gravitational potential V is the work done per unit mass to bring a test mass from infinity to that point; it is always negative (bound system). Equipotential surfaces are perpendicular to field lines.",
        "For circular orbital motion, gravitational force provides the centripetal force. This gives Kepler's third law: T² ∝ r³. A geostationary orbit has T = 24 h and hovers above a fixed point on Earth's equator.",
      ],
      formulas: [
        { label: "Newton's law of gravitation", latex: "F = \\dfrac{GMm}{r^2}" },
        { label: "Gravitational field strength", latex: "g = \\dfrac{GM}{r^2}" },
        { label: "Gravitational potential", latex: "V = -\\dfrac{GM}{r}" },
        { label: "Orbital speed", latex: "v = \\sqrt{\\dfrac{GM}{r}}" },
        { label: "Kepler's third law", latex: "T^2 = \\dfrac{4\\pi^2}{GM}\\,r^3" },
      ],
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
      summary: [
        "Coulomb's law describes the electrostatic force between point charges — it has the same inverse-square form as gravity but can be attractive or repulsive. The electric field E at a point is the force per unit positive charge; field lines point away from positive and toward negative charges.",
        "Electric potential V is the work done per unit charge to bring a positive test charge from infinity. The relationship E = −dV/dr means field points in the direction of decreasing potential. Equipotential surfaces are perpendicular to field lines.",
        "A capacitor stores charge and energy in an electric field. Capacitance C = Q/V. For a parallel-plate capacitor, C = ε₀A/d. Energy stored equals ½QV = ½CV² = Q²/2C.",
      ],
      formulas: [
        { label: "Coulomb's law", latex: "F = \\dfrac{kq_1 q_2}{r^2} = \\dfrac{q_1 q_2}{4\\pi\\varepsilon_0 r^2}" },
        { label: "Electric field (point charge)", latex: "E = \\dfrac{kq}{r^2}" },
        { label: "Electric potential (point charge)", latex: "V = \\dfrac{kq}{r}" },
        { label: "Capacitance", latex: "C = \\dfrac{Q}{V} = \\dfrac{\\varepsilon_0 A}{d}" },
        { label: "Energy stored in capacitor", latex: "E = \\tfrac{1}{2}QV = \\tfrac{1}{2}CV^2" },
      ],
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
      summary: [
        "Electric current is the rate of flow of charge. Resistance quantifies opposition to current; Ohm's law (V = IR) applies to ohmic conductors at constant temperature. Resistivity ρ is an intrinsic material property relating resistance to dimensions.",
        "Kirchhoff's current law (KCL): the sum of currents entering a junction equals the sum leaving — charge is conserved. Kirchhoff's voltage law (KVL): the sum of EMFs around any closed loop equals the sum of potential drops — energy is conserved.",
        "In series, resistors share the same current and their resistances add. In parallel, resistors share the same voltage and their reciprocal resistances add. Real cells have internal resistance r, causing terminal voltage to drop under load.",
      ],
      formulas: [
        { label: "Ohm's law", latex: "V = IR" },
        { label: "Resistivity", latex: "R = \\dfrac{\\rho L}{A}" },
        { label: "Power dissipated", latex: "P = VI = I^2 R = \\dfrac{V^2}{R}" },
        { label: "Series resistance", latex: "R_{\\text{total}} = R_1 + R_2 + \\cdots" },
        { label: "Parallel resistance", latex: "\\dfrac{1}{R_{\\text{total}}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\cdots" },
        { label: "Terminal voltage", latex: "V_{\\text{term}} = \\mathcal{E} - Ir" },
      ],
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
      summary: [
        "A magnetic field exerts a force on moving charges and current-carrying conductors. The direction is given by Fleming's left-hand rule (for conventional current). Magnetic flux density B (in Tesla) measures field strength.",
        "Electromagnetic induction: a changing magnetic flux through a circuit induces an EMF. Faraday's law quantifies the induced EMF as the rate of change of flux linkage. Lenz's law states that the induced current opposes the change causing it — a consequence of energy conservation.",
        "Transformers use mutual induction to change AC voltages. For an ideal transformer, the voltage ratio equals the turns ratio. Combined with Faraday's law, power is conserved: V₁I₁ = V₂I₂.",
      ],
      formulas: [
        { label: "Force on current", latex: "F = BIL\\sin\\theta" },
        { label: "Force on moving charge", latex: "F = qvB\\sin\\theta" },
        { label: "Magnetic flux", latex: "\\Phi = BA\\cos\\theta" },
        { label: "Faraday's law (induced EMF)", latex: "\\mathcal{E} = -\\dfrac{d(N\\Phi)}{dt}" },
        { label: "Transformer ratio", latex: "\\dfrac{V_1}{V_2} = \\dfrac{N_1}{N_2}" },
      ],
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
      summary: [
        "Radioactive decay is a spontaneous, random process by which an unstable nucleus emits radiation to reach a lower energy state. Alpha (α) decay emits a helium-4 nucleus; beta-minus (β⁻) decay converts a neutron to a proton emitting an electron and antineutrino; gamma (γ) decay releases a high-energy photon without changing Z or A.",
        "The decay constant λ is the probability per unit time that a given nucleus decays. Activity A = λN decreases exponentially with time. The half-life t½ = ln2/λ is the time for half the nuclei to decay — it is constant and independent of the number present.",
        "Radiation detectors include the Geiger-Müller tube (counts individual ionising events) and scintillation detectors. Absorbed dose (in Gy) measures energy deposited per kg; effective dose (in Sv) accounts for biological damage by different radiation types.",
      ],
      formulas: [
        { label: "Exponential decay law", latex: "N = N_0\\,e^{-\\lambda t}" },
        { label: "Activity", latex: "A = \\lambda N = A_0\\,e^{-\\lambda t}" },
        { label: "Half-life", latex: "t_{\\tfrac{1}{2}} = \\dfrac{\\ln 2}{\\lambda}" },
        { label: "Alpha decay", latex: "{}^A_Z X \\rightarrow {}^{A-4}_{Z-2}Y + {}^4_2\\text{He}" },
        { label: "Beta-minus decay", latex: "{}^A_Z X \\rightarrow {}^{A}_{Z+1}Y + e^- + \\bar{\\nu}_e" },
      ],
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
      summary: [
        "The mass of a nucleus is always less than the sum of its constituent protons and neutrons — this mass defect Δm is converted to binding energy via E = Δmc². The binding energy per nucleon peaks around iron-56 (Fe); nuclei lighter than Fe release energy by fusion, heavier nuclei by fission.",
        "Nuclear fission splits a heavy nucleus (e.g. U-235) into smaller fragments, releasing 2–3 neutrons and ~200 MeV of energy. A chain reaction is self-sustaining when, on average, one neutron from each fission triggers another. A moderator slows neutrons to thermal energies; control rods absorb excess neutrons.",
        "Fusion combines light nuclei (e.g. D + T → He-4 + n) releasing more energy per unit mass than fission. It requires extremely high temperatures (~10⁸ K) to overcome Coulomb repulsion — these conditions occur in stellar cores and are the goal of tokamak research.",
      ],
      formulas: [
        { label: "Mass-energy equivalence", latex: "E = \\Delta m\\, c^2" },
        { label: "Binding energy per nucleon", latex: "BE/A = \\dfrac{\\Delta m\\, c^2}{A}" },
        { label: "Deuterium-Tritium fusion", latex: "{}^2_1\\text{H} + {}^3_1\\text{H} \\rightarrow {}^4_2\\text{He} + {}^1_0\\text{n} + 17.6\\text{ MeV}" },
        { label: "Uranium-235 fission (example)", latex: "{}^{235}_{92}\\text{U} + n \\rightarrow {}^{141}_{56}\\text{Ba} + {}^{92}_{36}\\text{Kr} + 3n" },
      ],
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
      summary: [
        "The Standard Model classifies all known fundamental particles. Fermions (spin-½) are the matter particles: quarks (up, down, charm, strange, top, bottom) combine to form hadrons; leptons (electron, muon, tau and their neutrinos) do not feel the strong force. Each has an antimatter partner.",
        "The four fundamental forces (gravity, electromagnetism, weak nuclear, strong nuclear) are mediated by exchange particles called bosons: photons (EM), W⁺/W⁻/Z⁰ (weak), gluons (strong). The Higgs boson gives particles mass.",
        "Feynman diagrams are space-time representations of particle interactions. Conservation laws that must hold at every vertex: lepton number, baryon number, charge, energy, and momentum. Strangeness is conserved in strong/EM interactions but can change in weak interactions.",
      ],
      formulas: [
        { label: "Quark composition: proton", latex: "p = uud \\quad (Q = +1e)" },
        { label: "Quark composition: neutron", latex: "n = udd \\quad (Q = 0)" },
        { label: "Beta-minus (quark level)", latex: "d \\rightarrow u + W^- \\rightarrow u + e^- + \\bar{\\nu}_e" },
        { label: "Baryon number conservation", latex: "B_{\\text{initial}} = B_{\\text{final}}" },
        { label: "de Broglie wavelength", latex: "\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv}" },
      ],
      sim: {
        name: "Rutherford Scattering",
        src: "https://phet.colorado.edu/sims/html/rutherford-scattering/latest/rutherford-scattering_all.html",
        tip: "Increase nuclear charge — watch more alpha particles deflect at large angles (Coulomb repulsion).",
      },
    },
  ],
};
