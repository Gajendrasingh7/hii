/* GS7 Physics — Class 12 JEE Main & Advanced Chapters */
window.GS7_CHAPTERS_12 = [
  {
    id: 'electrostatics',
    num: '08',
    cls: '12',
    unit: 'Electromagnetism',
    title: 'Electrostatics & Capacitors',
    subtitle: 'Coulomb’s law, Gauss’s law, electric dipoles, potential, conductors & dielectrics.',
    weightage: 'High Yield',
    jeeQuestions: '2–3 Qs / paper',
    readTime: '13 min',
    diagramId: 'capacitor',
    concepts: [
      '<strong>Gauss’s Law:</strong> <code>∮E⃗·dA⃗ = q<sub>in</sub>/ε<sub>0</sub></code>. Note that <code>E⃗</code> is the net field due to <em>all</em> charges (inside + outside), while flux depends only on <code>q<sub>in</sub></code>.',
      '<strong>Conductors in Electrostatic Equilibrium:</strong> Field inside bulk is zero; excess charge resides strictly on the outer surface; surface is equipotential; field just outside is <code>σ/ε<sub>0</sub></code> perpendicular to surface.',
      '<strong>Electric Dipole:</strong> Axial field <code>E<sub>ax</sub> = 2kp/r³</code>; equatorial field <code>E<sub>eq</sub> = −kp/r³</code> (opposite to <code>p⃗</code>). Potential energy in uniform field: <code>U = −p⃗·E⃗</code>.',
      '<strong>Capacitors with Dielectric (K):</strong> Battery <strong>disconnected</strong> → <code>Q</code> constant, <code>C′ = KC</code>, <code>V′ = V/K</code>, <code>U′ = U/K</code>. Battery <strong>connected</strong> → <code>V</code> constant, <code>Q′ = KQ</code>, <code>U′ = KU</code>.',
      '<strong>Charge Sharing:</strong> Connecting two capacitors gives common potential <code>V = (C<sub>1</sub>V<sub>1</sub> + C<sub>2</sub>V<sub>2</sub>)/(C<sub>1</sub> + C<sub>2</sub>)</code> with heat loss <code>½[C<sub>1</sub>C<sub>2</sub>/(C<sub>1</sub>+C<sub>2</sub>)](V<sub>1</sub> − V<sub>2</sub>)²</code>.'
    ],
    formulas: [
      { id: 'el-1', name: 'Coulomb Constant', expr: 'k = 1/(4πε<sub>0</sub>) = 9×10⁹ N·m²/C²', note: 'F = kq<sub>1</sub>q<sub>2</sub>/r²' },
      { id: 'el-2', name: 'Infinite Sheet Field', expr: 'E = σ / (2ε<sub>0</sub>)', note: 'Conductor surface: σ/ε<sub>0</sub>' },
      { id: 'el-3', name: 'Field from Potential', expr: 'E⃗ = −∇V = −(∂V/∂x î + ∂V/∂y ĵ + ∂V/∂z k̂)', note: 'Points toward decreasing V' },
      { id: 'el-4', name: 'Dipole Torque & PE', expr: 'τ⃗ = p⃗ × E⃗,   U = −p⃗ · E⃗', note: 'Stable equilibrium at θ = 0°' },
      { id: 'el-5', name: 'Parallel-Plate Capacitor', expr: 'C = ε<sub>0</sub>A / (d − t + t/K)', note: 'With dielectric slab of thickness t' },
      { id: 'el-6', name: 'Capacitor Energy', expr: 'U = ½CV² = Q²/(2C) = ½QV', note: 'Energy density u = ½ε<sub>0</sub>E²' }
    ],
    example: {
      question: 'A 6 μF capacitor and a 3 μF capacitor are connected in series across a 12 V battery. Find the charge on each, voltage across each, and total stored energy.',
      steps: [
        'Equivalent capacitance in series: 1/C<sub>eq</sub> = 1/6 + 1/3 = 3/6  ⇒  C<sub>eq</sub> = 2 μF.',
        'Series capacitors carry identical charge: Q = C<sub>eq</sub>V = 2 × 12 = 24 μC.',
        'Voltage across 6 μF: V<sub>1</sub> = 24/6 = 4 V. Voltage across 3 μF: V<sub>2</sub> = 24/3 = 8 V. (Check: 4 + 8 = 12 V.)',
        'Total stored energy: U = ½ C<sub>eq</sub> V² = ½ × 2 × 12² = 144 μJ.'
      ],
      answer: 'Q = 24 μC, V₁ = 4 V, V₂ = 8 V, U = 144 μJ'
    },
    traps: [
      'A spherical shell’s <strong>potential inside</strong> is NOT zero—it is constant and equal to the surface value <code>kQ/R</code>.',
      'Series capacitors divide voltage <strong>inversely</strong> to capacitance (<code>V ∝ 1/C</code>), opposite to resistors!',
      'Work done by battery during charging is <code>QV</code>, while stored energy is <code>½QV</code>—the missing half is dissipated as heat.'
    ]
  },
  {
    id: 'current-electricity',
    num: '09',
    cls: '12',
    unit: 'Electromagnetism',
    title: 'Current Electricity',
    subtitle: 'Drift velocity, Kirchhoff’s laws, Wheatstone bridge, RC transients & measuring meters.',
    weightage: 'High Yield',
    jeeQuestions: '2–3 Qs / paper',
    readTime: '11 min',
    diagramId: 'rc-circuit',
    concepts: [
      '<strong>Microscopic Ohm’s Law:</strong> <code>J⃗ = σE⃗</code>, <code>I = neAv<sub>d</sub></code>. Stretching a wire to <code>n</code> times its length (constant volume) changes resistance to <code>R′ = n²R</code>.',
      '<strong>Kirchhoff’s Laws:</strong> KCL (<code>ΣI = 0</code> at a node) is charge conservation; KVL (<code>ΣΔV = 0</code> in a loop) is energy conservation. Use nodal analysis whenever multiple batteries appear.',
      '<strong>Cells in Combination:</strong> Equivalent EMF of parallel cells: <code>E<sub>eq</sub> = (Σ E<sub>i</sub>/r<sub>i</sub>) / (Σ 1/r<sub>i</sub>)</code> and <code>1/r<sub>eq</sub> = Σ 1/r<sub>i</sub></code>.',
      '<strong>RC Circuits:</strong> At <code>t = 0</code>, an uncharged capacitor acts as a <strong>short circuit</strong> (wire). At <code>t → ∞</code> (steady state), it acts as an <strong>open circuit</strong> (zero current). Time constant <code>τ = R<sub>th</sub>C</code>.',
      '<strong>Galvanometer Conversions:</strong> To <strong>Ammeter</strong>: small shunt <code>S = I<sub>g</sub>G / (I − I<sub>g</sub>)</code> in <em>parallel</em>. To <strong>Voltmeter</strong>: high resistor <code>R = V/I<sub>g</sub> − G</code> in <em>series</em>.'
    ],
    formulas: [
      { id: 'cur-1', name: 'Wire Stretching', expr: 'R′ = n²R  (or R / m⁴ for radius)', note: 'Volume A·L stays constant' },
      { id: 'cur-2', name: 'Temperature Dependence', expr: 'R<sub>T</sub> = R<sub>0</sub>(1 + αΔT)', note: 'α > 0 metals, α < 0 semiconductors' },
      { id: 'cur-3', name: 'Balanced Wheatstone', expr: 'R<sub>1</sub> / R<sub>2</sub> = R<sub>3</sub> / R<sub>4</sub>', note: 'Middle branch carries zero current' },
      { id: 'cur-4', name: 'RC Charging', expr: 'q(t) = CV(1 − e<sup>−t/RC</sup>)', note: 'At t = τ: 63.2% charged' },
      { id: 'cur-5', name: 'RC Discharging', expr: 'q(t) = q<sub>0</sub> e<sup>−t/RC</sup>', note: 'At t = τ: 36.8% remaining' },
      { id: 'cur-6', name: 'Max Power Transfer', expr: 'R<sub>load</sub> = r<sub>internal</sub>  ⇒  P<sub>max</sub> = E²/(4r)', note: 'Efficiency is 50% at max power' }
    ],
    example: {
      question: 'A 10 Ω uniform copper wire is stretched uniformly to double its original length without breaking. Calculate its new resistance.',
      steps: [
        'Volume remains constant: A′L′ = AL. Since L′ = 2L, the new cross-sectional area is A′ = A/2.',
        'New resistance: R′ = ρL′/A′ = ρ(2L)/(A/2) = 4(ρL/A) = 4R.',
        'Substitute R = 10 Ω: R′ = 4 × 10 = 40 Ω.'
      ],
      answer: 'R′ = 40 Ω'
    },
    traps: [
      'A real battery’s terminal voltage is <code>E − Ir</code> while <strong>discharging</strong>, but <code>E + Ir</code> while <strong>charging</strong>!',
      'Bulbs rated at the same voltage: lower wattage bulb has <strong>higher resistance</strong> (<code>R = V²/P</code>), so it glows brighter in series.'
    ]
  },
  {
    id: 'magnetism-emi',
    num: '10',
    cls: '12',
    unit: 'Electromagnetism',
    title: 'Magnetism, EMI & AC',
    subtitle: 'Biot-Savart, Ampère’s law, Lorentz force, Faraday-Lenz induction & series LCR resonance.',
    weightage: 'High Yield',
    jeeQuestions: '3–4 Qs / paper',
    readTime: '14 min',
    diagramId: 'lorentz',
    concepts: [
      '<strong>Magnetic Field Shortcuts:</strong> Infinite wire <code>μ<sub>0</sub>I/(2πd)</code>; finite wire <code>(μ<sub>0</sub>I/4πd)(sinθ<sub>1</sub> + sinθ<sub>2</sub>)</code>; circular arc of angle <code>φ</code> at center <code>μ<sub>0</sub>Iφ/(4πR)</code>; solenoid <code>μ<sub>0</sub>nI</code>.',
      '<strong>Charged Particle in B:</strong> If <code>v⃗ ⊥ B⃗</code>, uniform circle with radius <code>r = mv/(qB)</code> and time period <code>T = 2πm/(qB)</code> (independent of speed!). Oblique entry gives a helix of pitch <code>v cosθ · T</code>.',
      '<strong>Faraday & Lenz:</strong> Induced EMF magnitude <code>|ε| = N|dΦ/dt|</code>. Lenz’s law ensures induced current always <em>opposes the change</em> in flux that caused it (conservation of energy).',
      '<strong>Motional EMF:</strong> Straight rod of length <code>L</code> sweeping perpendicular to <code>B</code> develops <code>ε = BLv</code>. Rod rotating about one end at <code>ω</code> develops <code>ε = ½BωL²</code>.',
      '<strong>Series LCR & AC Resonance:</strong> Impedance <code>Z = √[R² + (X<sub>L</sub> − X<sub>C</sub>)²]</code>. At resonance <code>ω<sub>0</sub> = 1/√(LC)</code>, <code>X<sub>L</sub> = X<sub>C</sub></code>, <code>Z = R</code> (minimum), current is maximum, and power factor <code>cosφ = 1</code>.'
    ],
    formulas: [
      { id: 'mag-1', name: 'Lorentz Force', expr: 'F⃗ = q(E⃗ + v⃗ × B⃗)', note: 'Magnetic part does zero work' },
      { id: 'mag-2', name: 'Magnetic Torque', expr: 'τ⃗ = M⃗ × B⃗,   M = NIA', note: 'Potential energy U = −M⃗·B⃗' },
      { id: 'mag-3', name: 'Circular Loop (Axis)', expr: 'B = μ<sub>0</sub>IR² / [2(R² + x²)<sup>3/2</sup>]', note: 'At center x = 0: μ<sub>0</sub>I/(2R)' },
      { id: 'mag-4', name: 'Faraday’s Law', expr: 'ε = −N dΦ<sub>B</sub>/dt', note: 'Induced charge q = NΔΦ / R' },
      { id: 'mag-5', name: 'LR Growth', expr: 'I(t) = (E/R)(1 − e<sup>−Rt/L</sup>)', note: 'Energy in inductor: U = ½LI²' },
      { id: 'mag-6', name: 'AC Average Power', expr: 'P<sub>avg</sub> = V<sub>rms</sub>I<sub>rms</sub> cosφ', note: 'cosφ = R/Z (wattless when φ = 90°)' }
    ],
    example: {
      question: 'A 50-turn circular coil of radius 0.1 m and resistance 5 Ω sits perpendicular to a uniform magnetic field that drops from 0.4 T to 0 T in 0.2 s. Find the induced EMF and current.',
      steps: [
        'Area of one turn: A = πr² = π(0.1)² = 0.01π m².',
        'Change in flux per turn: |ΔΦ| = ΔB · A = 0.4 × 0.01π = 0.004π Wb.',
        'Induced EMF: |ε| = N |ΔΦ| / Δt = 50 × 0.004π / 0.2 = π ≈ 3.14 V.',
        'Induced current: I = |ε| / R = π / 5 ≈ 0.628 A.'
      ],
      answer: 'ε = π V (≈ 3.14 V), I = π/5 A (≈ 0.63 A)'
    },
    traps: [
      'AC meters (ammeter/voltmeter) read <strong>RMS values</strong> (<code>V<sub>0</sub>/√2</code>), never peak values.',
      'A magnetic field changes only the <strong>direction</strong> of a charge’s velocity, never its speed or kinetic energy.',
      'Induced <strong>total charge</strong> <code>Δq = NΔΦ/R</code> is completely independent of how fast the flux changes!'
    ]
  },
  {
    id: 'optics',
    num: '11',
    cls: '12',
    unit: 'Optics',
    title: 'Ray & Wave Optics',
    subtitle: 'Mirrors, lenses, total internal reflection, prisms, YDSE interference & diffraction.',
    weightage: 'High Yield',
    jeeQuestions: '2–3 Qs / paper',
    readTime: '13 min',
    diagramId: 'ydse',
    concepts: [
      '<strong>Sign Convention:</strong> Measure distances from pole/optical center along the incident ray direction as <code>+</code>. For concave mirror/converging lens, <code>f</code> is negative (mirror) / positive (lens).',
      '<strong>Total Internal Reflection (TIR):</strong> Needs ray moving from <em>denser to rarer</em> medium AND angle of incidence <code>i &gt; θ<sub>c</sub></code> where <code>sinθ<sub>c</sub> = n<sub>rarer</sub>/n<sub>denser</sub></code>.',
      '<strong>Thin Lens & Silvering:</strong> Combine touching lenses using <code>P<sub>eq</sub> = P<sub>1</sub> + P<sub>2</sub></code>. A silvered lens acts as a mirror with <code>1/F = 1/f<sub>m</sub> − 2/f<sub>L</sub></code> (sign-checked via powers: <code>P<sub>eq</sub> = 2P<sub>L</sub> + P<sub>m</sub></code>).',
      '<strong>Prism Minimum Deviation:</strong> Symmetric ray path gives <code>i = e</code>, <code>r<sub>1</sub> = r<sub>2</sub> = A/2</code>, and <code>n = sin[(A + δ<sub>m</sub>)/2] / sin(A/2)</code>.',
      '<strong>Young’s Double Slit (YDSE):</strong> Fringe width <code>β = λD/d</code>. Inserting a slab of thickness <code>t</code> and index <code>μ</code> shifts the entire pattern by <code>Δy = (μ − 1)t D/d</code> toward the slit with the slab.',
      '<strong>Single-Slit Diffraction:</strong> Central bright maximum has width <code>2λD/a</code> (twice the width of secondary maxima). Minima occur at <code>a sinθ = nλ</code>.'
    ],
    formulas: [
      { id: 'opt-1', name: 'Mirror Formula', expr: '1/v + 1/u = 1/f,   m = −v/u', note: 'Concave f < 0, Convex f > 0' },
      { id: 'opt-2', name: 'Lens Maker’s Formula', expr: '1/f = (μ<sub>rel</sub> − 1)(1/R<sub>1</sub> − 1/R<sub>2</sub>)', note: 'μ<sub>rel</sub> = μ<sub>lens</sub>/μ<sub>medium</sub>' },
      { id: 'opt-3', name: 'Snell’s Law & Apparent Depth', expr: 'n<sub>1</sub> sinθ<sub>1</sub> = n<sub>2</sub> sinθ<sub>2</sub>,  d<sub>app</sub> = d/μ<sub>rel</sub>', note: 'Normal shift = d(1 − 1/μ)' },
      { id: 'opt-4', name: 'YDSE Fringe Width', expr: 'β = λD / d', note: 'Maxima: d sinθ = nλ; Minima: (n + ½)λ' },
      { id: 'opt-5', name: 'Interference Intensity', expr: 'I = I<sub>1</sub> + I<sub>2</sub> + 2√(I<sub>1</sub>I<sub>2</sub>) cosφ', note: 'For I<sub>1</sub>=I<sub>2</sub>=I<sub>0</sub>: I = 4I<sub>0</sub> cos²(φ/2)' },
      { id: 'opt-6', name: 'Malus’s Law', expr: 'I = I<sub>0</sub> cos²θ', note: 'Unpolarized through first polarizer: I<sub>0</sub>/2' }
    ],
    example: {
      question: 'An object is placed 30 cm in front of a concave mirror of focal length 20 cm. Find the image position, magnification, and nature of the image.',
      steps: [
        'Cartesian sign convention: u = −30 cm, f = −20 cm.',
        'Mirror formula: 1/v = 1/f − 1/u = −1/20 − (−1/30) = (−3 + 2)/60 = −1/60.',
        'Therefore v = −60 cm (60 cm in front of the mirror).',
        'Magnification: m = −v/u = −(−60)/(−30) = −2 ⇒ Real, inverted, and magnified 2×.'
      ],
      answer: 'v = −60 cm, m = −2 (real, inverted, 2×)'
    },
    traps: [
      'A concave mirror gives a <strong>virtual erect</strong> image only when the object lies between the pole and focus (<code>|u| &lt; |f|</code>).',
      'When YDSE is submerged in water (refractive index <code>μ</code>), wavelength shrinks to <code>λ/μ</code>, so fringe width shrinks to <code>β/μ</code>.',
      'In single-slit diffraction, <code>a sinθ = nλ</code> gives <strong>minima</strong> (opposite to YDSE maxima condition!).'
    ]
  },
  {
    id: 'modern-physics',
    num: '12',
    cls: '12',
    unit: 'Modern Physics',
    title: 'Modern Physics & Nuclei',
    subtitle: 'Photoelectric effect, Bohr atom, de Broglie waves, X-rays & radioactive decay.',
    weightage: 'Highest ROI',
    jeeQuestions: '3–4 Qs / paper',
    readTime: '11 min',
    diagramId: 'bohr',
    concepts: [
      '<strong>Quick Photon Shortcut:</strong> Memorize <code>hc ≈ 1240 eV·nm = 12400 eV·Å</code>. A 400 nm photon instantly gives <code>E = 1240/400 = 3.1 eV</code>!',
      '<strong>Photoelectric Effect:</strong> Stopping potential <code>V<sub>s</sub></code> depends on <strong>frequency</strong> (and work function <code>φ</code>), NOT intensity. Saturation current depends on intensity (photon flux).',
      '<strong>Bohr Model (Hydrogen-like):</strong> Valid only for single-electron species (H, He⁺, Li²⁺). Energies are negative and quantized: <code>E<sub>n</sub> = −13.6 Z²/n² eV</code>. Spectral lines from level <code>n</code> to ground = <code>n(n−1)/2</code>.',
      '<strong>de Broglie Wavelength:</strong> For an electron accelerated through potential <code>V</code> (volts), <code>λ ≈ 12.27 / √V Å</code>. Equal momentum means equal wavelength.',
      '<strong>Nuclear Stability & Decay:</strong> Nuclear density is roughly constant for all nuclei (<code>R = R<sub>0</sub>A<sup>1/3</sup></code>). Activity follows the exact same exponential law as number of nuclei: <code>A = λN = A<sub>0</sub>e<sup>−λt</sup></code>.'
    ],
    formulas: [
      { id: 'mod-1', name: 'Einstein Photoelectric', expr: 'K<sub>max</sub> = eV<sub>s</sub> = hc/λ − φ', note: 'hc ≈ 1240 eV·nm' },
      { id: 'mod-2', name: 'Bohr Radius & Speed', expr: 'r<sub>n</sub> = 0.529 (n²/Z) Å,   v<sub>n</sub> ∝ Z/n', note: 'K<sub>n</sub> = |E<sub>n</sub>|, U<sub>n</sub> = 2E<sub>n</sub>' },
      { id: 'mod-3', name: 'Rydberg Formula', expr: '1/λ = RZ²(1/n<sub>1</sub>² − 1/n<sub>2</sub>²)', note: 'Lyman n₁=1 (UV), Balmer n₁=2 (Vis)' },
      { id: 'mod-4', name: 'de Broglie Wavelength', expr: 'λ = h/p = h/√(2mK)', note: 'Electrons: 12.27/√V Å' },
      { id: 'mod-5', name: 'Radioactive Half-Life', expr: 'T<sub>1/2</sub> = ln2 / λ ≈ 0.693 / λ', note: 'Mean life τ = 1/λ = T<sub>1/2</sub>/0.693' },
      { id: 'mod-6', name: 'X-Ray Cutoff λ_min', expr: 'λ<sub>min</sub> = hc / (eV) ≈ 12400 / V Å', note: 'Independent of target material' }
    ],
    example: {
      question: 'Light of wavelength 310 nm strikes a metal plate with work function φ = 2.0 eV. Find the maximum kinetic energy of photoelectrons and the stopping potential.',
      steps: [
        'Use the JEE shortcut hc = 1240 eV·nm: Photon energy E = 1240 / 310 = 4.0 eV.',
        'Apply Einstein’s equation: K<sub>max</sub> = E − φ = 4.0 − 2.0 = 2.0 eV.',
        'Stopping potential: V<sub>s</sub> = K<sub>max</sub> / e = 2.0 V.'
      ],
      answer: 'K_max = 2.0 eV, Stopping potential V_s = 2.0 V'
    },
    traps: [
      'Intensity of light increases the <strong>number of photoelectrons</strong> (photocurrent), NEVER their maximum kinetic energy.',
      'In radioactive decay, mean life <code>τ = 1/λ</code> is <strong>longer</strong> than half-life (<code>τ ≈ 1.44 T<sub>1/2</sub></code>).',
      'Watch the <strong>mass number A</strong> in nuclear Q-value: <code>Q = (BE<sub>products</sub> − BE<sub>reactants</sub>)</code>, whereas using atomic masses it is <code>(m<sub>reactants</sub> − m<sub>products</sub>)c²</code>.'
    ]
  }
];
