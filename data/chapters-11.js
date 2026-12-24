/* GS7 Physics — Class 11 JEE Main & Advanced Chapters */
window.GS7_CHAPTERS_11 = [
  {
    id: 'kinematics',
    num: '01',
    cls: '11',
    unit: 'Mechanics',
    title: 'Kinematics (1D & 2D)',
    subtitle: 'Motion in a straight line, projectile trajectories, river-boat & relative velocity.',
    weightage: 'High Yield',
    jeeQuestions: '2–3 Qs / paper',
    readTime: '12 min',
    diagramId: 'projectile',
    concepts: [
      '<strong>Instantaneous vs Average:</strong> Average velocity <code>v<sub>avg</sub> = Δr⃗ / Δt</code> depends only on displacement; instantaneous velocity <code>v⃗ = dr⃗/dt</code> is always tangent to the path.',
      '<strong>Calculus Equations:</strong> Always valid even for variable acceleration: <code>v = dx/dt</code>, <code>a = dv/dt = v·dv/dx</code>. Area under <code>v–t</code> curve gives displacement; area under <code>a–t</code> gives change in velocity.',
      '<strong>Uniform Acceleration Only:</strong> Equations <code>v = u + at</code>, <code>s = ut + ½at²</code>, <code>v² − u² = 2as</code> strictly require constant acceleration vector <code>a⃗</code>.',
      '<strong>Projectile Independence:</strong> Horizontal motion has <code>a<sub>x</sub> = 0</code> (constant <code>u cosθ</code>); vertical motion has <code>a<sub>y</sub> = −g</code>. Trajectory is a parabola symmetric around the highest point.',
      '<strong>Complementary Angles:</strong> Angles <code>θ</code> and <code>(90° − θ)</code> give the same horizontal range <code>R</code>; maximum range occurs at <code>θ = 45°</code> where <code>R<sub>max</sub> = u²/g = 4H<sub>max</sub></code>.',
      '<strong>Relative Motion:</strong> <code>v⃗<sub>AB</sub> = v⃗<sub>A</sub> − v⃗<sub>B</sub></code>. For minimum-time river crossing, swim perpendicular to the flow; for shortest path (zero drift), head upstream at <code>sinα = v<sub>river</sub>/v<sub>swimmer</sub></code> (requires <code>v<sub>s</sub> &gt; v<sub>r</sub></code>).'
    ],
    formulas: [
      { id: 'kin-1', name: 'Velocity-Time', expr: 'v = u + at', note: 'Constant acceleration only' },
      { id: 'kin-2', name: 'Displacement (n-th sec)', expr: 's<sub>n</sub> = u + (a/2)(2n − 1)', note: 'Distance only if v does not reverse' },
      { id: 'kin-3', name: 'Time of Flight', expr: 'T = 2u sinθ / g', note: 'Ground-to-ground projectile' },
      { id: 'kin-4', name: 'Max Height', expr: 'H = u² sin²θ / (2g)', note: 'At top: v<sub>x</sub> = u cosθ, v<sub>y</sub> = 0' },
      { id: 'kin-5', name: 'Horizontal Range', expr: 'R = u² sin2θ / g', note: 'R = 4H cotθ identity' },
      { id: 'kin-6', name: 'Trajectory Equation', expr: 'y = x tanθ − gx² / (2u² cos²θ)', note: 'Also y = x tanθ (1 − x/R)' },
      { id: 'kin-7', name: 'Relative Acceleration', expr: 'a⃗<sub>AB</sub> = a⃗<sub>A</sub> − a⃗<sub>B</sub>', note: 'For two projectiles in air: a⃗<sub>rel</sub> = 0' },
      { id: 'kin-8', name: 'Centripetal Accel.', expr: 'a<sub>c</sub> = v²/R = ω²R', note: 'Total a = √(a<sub>t</sub>² + a<sub>c</sub>²)' }
    ],
    example: {
      question: 'A stone is thrown vertically upward at u = 20 m/s from the top of a 25 m tall tower (g = 10 m/s²). Find the total time to hit the ground and its speed on impact.',
      steps: [
        'Choose upward as +y and the launch point as y = 0. So u = +20 m/s, a = −10 m/s², and ground is at y = −25 m.',
        'Apply s = ut + ½at²:  −25 = 20t − 5t²  ⇒  t² − 4t − 5 = 0.',
        'Factor: (t − 5)(t + 1) = 0. Rejecting negative time gives t = 5 s.',
        'Velocity at impact: v = u + at = 20 − 10(5) = −30 m/s (downward).'
      ],
      answer: 'Time = 5 s, Impact speed = 30 m/s'
    },
    traps: [
      'Do not confuse <strong>distance</strong> with <strong>displacement</strong> when velocity changes sign—find when <code>v = 0</code> first and split the time interval.',
      'For rain-man problems, always draw <code>v⃗<sub>rain/man</sub> = v⃗<sub>rain</sub> − v⃗<sub>man</sub></code> as vectors and hold the umbrella opposite to <code>v⃗<sub>rain/man</sub></code>.',
      'At the highest point of a projectile, speed is <strong>not zero</strong> (it equals <code>u cosθ</code>) and acceleration is still <code>g</code> downward.'
    ]
  },
  {
    id: 'nlm',
    num: '02',
    cls: '11',
    unit: 'Mechanics',
    title: 'Laws of Motion & Friction',
    subtitle: 'Free-body diagrams, constraints, pseudo forces, static/kinetic friction & banking.',
    weightage: 'High Yield',
    jeeQuestions: '1–2 Qs / paper',
    readTime: '11 min',
    diagramId: 'incline',
    concepts: [
      '<strong>FBD Discipline:</strong> Isolate the system, show only <em>external</em> forces acting on it (weight, normal, tension, friction, spring), and choose axes parallel/perpendicular to acceleration.',
      '<strong>String Constraint:</strong> For an inextensible massless string, <code>Σ T⃗ · a⃗ = 0</code> (virtual work method). Speed of any two points along the string direction must match.',
      '<strong>Pseudo Force:</strong> In a non-inertial frame accelerating at <code>a⃗<sub>0</sub></code>, add <code>F⃗<sub>pseudo</sub> = −m a⃗<sub>0</sub></code> to every mass in addition to real forces.',
      '<strong>Static Friction Is Self-Adjusting:</strong> <code>0 ≤ f<sub>s</sub> ≤ μ<sub>s</sub>N</code>. It does <em>not</em> automatically equal <code>μ<sub>s</sub>N</code> unless motion is impending. Kinetic friction is constant: <code>f<sub>k</sub> = μ<sub>k</sub>N</code>.',
      '<strong>Angle of Repose (α):</strong> On an incline, a block just starts sliding when <code>tanα = μ<sub>s</sub></code>. Minimum pulling force on a flat floor is <code>mg sinα</code> applied at angle <code>α = tan⁻¹(μ<sub>s</sub>)</code> above horizontal.',
      '<strong>Banking of Roads:</strong> Ideal speed without friction: <code>v = √(Rg tanθ)</code>. With friction <code>μ</code>, safe speed range spans <code>v<sub>min</sub></code> to <code>v<sub>max</sub></code>.'
    ],
    formulas: [
      { id: 'nlm-1', name: 'Newton’s 2nd Law', expr: 'F⃗<sub>net</sub> = dp⃗/dt = ma⃗', note: 'In inertial frame (constant mass)' },
      { id: 'nlm-2', name: 'Pseudo Force', expr: 'F⃗<sub>p</sub> = −m a⃗<sub>frame</sub>', note: 'Applied at center of mass' },
      { id: 'nlm-3', name: 'Limiting Friction', expr: 'f<sub>s,max</sub> = μ<sub>s</sub>N', note: 'Static friction adjusts up to f<sub>s,max</sub>' },
      { id: 'nlm-4', name: 'Contact Force', expr: 'R = √(N² + f²) = N√(1 + μ²)', note: 'At impending slip: tanλ = μ<sub>s</sub>' },
      { id: 'nlm-5', name: 'Banked Road (No μ)', expr: 'v<sub>0</sub> = √(Rg tanθ)', note: 'No lateral friction needed' },
      { id: 'nlm-6', name: 'Max Speed on Banked Road', expr: 'v<sub>max</sub> = √[Rg (tanθ + μ)/(1 − μ tanθ)]', note: 'Requires μ tanθ < 1' }
    ],
    example: {
      question: 'A 5 kg block rests on a rough 37° incline (sin37° = 3/5, cos37° = 4/5) with μ = 0.25 and g = 10 m/s². Find its acceleration down the plane.',
      steps: [
        'Normal reaction perpendicular to incline: N = mg cos37° = 5 × 10 × (4/5) = 40 N.',
        'Driving component down the incline: mg sin37° = 5 × 10 × (3/5) = 30 N.',
        'Limiting friction: f<sub>max</sub> = μN = 0.25 × 40 = 10 N < 30 N, so the block slides.',
        'Net force down incline: F<sub>net</sub> = 30 − 10 = 20 N ⇒ a = 20/5 = 4 m/s².'
      ],
      answer: 'a = 4 m/s² down the incline'
    },
    traps: [
      'Action and reaction forces act on <strong>two different bodies</strong>—they never cancel each other in a single FBD.',
      'Normal reaction is <em>not</em> always <code>mg cosθ</code>; check for vertical applied forces or vertical acceleration of the wedge/lift.',
      'Static friction <strong>can</strong> do work if the surface itself moves (e.g., upper block carried along by a pulled lower block).'
    ]
  },
  {
    id: 'wep',
    num: '03',
    cls: '11',
    unit: 'Mechanics',
    title: 'Work, Energy & Power',
    subtitle: 'Work-energy theorem, potential energy curves, vertical circular motion & collisions.',
    weightage: 'High Yield',
    jeeQuestions: '2 Qs / paper',
    readTime: '11 min',
    diagramId: 'vertical-circle',
    concepts: [
      '<strong>Work-Energy Theorem (WET):</strong> The single most powerful shortcut in mechanics: <code>W<sub>all forces</sub> = ΔK = K<sub>f</sub> − K<sub>i</sub></code> (holds in both inertial and non-inertial frames if pseudo-force work is included).',
      '<strong>Conservative Force & Equilibrium:</strong> <code>F = −dU/dx</code>. At equilibrium <code>dU/dx = 0</code>: stable if <code>d²U/dx² &gt; 0</code> (U minimum), unstable if <code>d²U/dx² &lt; 0</code> (U maximum).',
      '<strong>Vertical Circular Motion (String):</strong> Minimum speed at bottom to complete full loop is <code>√(5gR)</code> (top speed = <code>√(gR)</code>, tension <code>T<sub>top</sub> = 0</code>). Tension difference: <code>T<sub>bottom</sub> − T<sub>top</sub> = 6mg</code>.',
      '<strong>Light Rod vs String:</strong> For a rigid massless rod, minimum bottom speed to just reach the top is <code>√(4gR)</code> because velocity at top can be zero.',
      '<strong>Center of Mass (COM):</strong> <code>r⃗<sub>cm</sub> = Σm<sub>i</sub>r⃗<sub>i</sub> / Σm<sub>i</sub></code>. Internal forces never alter COM velocity or total linear momentum.',
      '<strong>Collisions (e = Coefficient of Restitution):</strong> Along the line of impact, <code>e = (v<sub>2</sub> − v<sub>1</sub>)/(u<sub>1</sub> − u<sub>2</sub>)</code>. Elastic: <code>e = 1</code> (KE conserved); perfectly inelastic: <code>e = 0</code> (max KE loss).'
    ],
    formulas: [
      { id: 'wep-1', name: 'Work-Energy Theorem', expr: 'W<sub>cons</sub> + W<sub>non-cons</sub> + W<sub>ext</sub> = ΔK', note: 'Also W<sub>non-cons</sub> + W<sub>ext</sub> = Δ(K + U)' },
      { id: 'wep-2', name: 'Spring Potential', expr: 'U<sub>s</sub> = ½kx²', note: 'F<sub>s</sub> = −kx' },
      { id: 'wep-3', name: 'Instantaneous Power', expr: 'P = F⃗ · v⃗ = dW/dt', note: 'Constant P ⇒ v ∝ √t' },
      { id: 'wep-4', name: 'Vertical Circle (String)', expr: 'v<sub>min,bottom</sub> = √(5gR)', note: 'If u ≤ √(2gR): oscillates; between √2gR and √5gR: slacks' },
      { id: 'wep-5', name: 'Head-On Loss of KE', expr: 'ΔK<sub>loss</sub> = ½ [m<sub>1</sub>m<sub>2</sub>/(m<sub>1</sub>+m<sub>2</sub>)] (1 − e²)(u<sub>1</sub> − u<sub>2</sub>)²', note: 'Zero for elastic (e = 1)' },
      { id: 'wep-6', name: 'Elastic Exchange (Equal m)', expr: 'v<sub>1</sub> = u<sub>2</sub>,  v<sub>2</sub> = u<sub>1</sub>', note: '1D head-on, m<sub>1</sub> = m<sub>2</sub>, e = 1' }
    ],
    example: {
      question: 'A 2 kg mass moving at 10 m/s collides head-on elastically (e = 1) with a stationary 1 kg mass. Find their velocities after the collision.',
      steps: [
        'Use momentum conservation: 2(10) + 1(0) = 2v<sub>1</sub> + v<sub>2</sub>  ⇒  2v<sub>1</sub> + v<sub>2</sub> = 20.',
        'Use restitution (e = 1): v<sub>2</sub> − v<sub>1</sub> = u<sub>1</sub> − u<sub>2</sub> = 10  ⇒  v<sub>2</sub> = v<sub>1</sub> + 10.',
        'Substitute: 2v<sub>1</sub> + (v<sub>1</sub> + 10) = 20  ⇒  3v<sub>1</sub> = 10  ⇒  v<sub>1</sub> = 10/3 m/s.',
        'Therefore v<sub>2</sub> = 10/3 + 10 = 40/3 m/s. (KE check: 100 J before and after.)'
      ],
      answer: 'v₁ = 10/3 m/s, v₂ = 40/3 m/s'
    },
    traps: [
      'A force that is <strong>perpendicular to velocity</strong> (like magnetic force or centripetal normal) does zero work.',
      'For oblique collisions, linear momentum is conserved along both axes, but restitution <code>e</code> applies <strong>only along the common normal</strong> (line of impact).',
      'Watch spring compression energy: when a block of mass <code>m</code> is gently released onto a vertical spring, maximum extension is <code>2mg/k</code>, NOT the equilibrium extension <code>mg/k</code>!'
    ]
  },
  {
    id: 'rotation',
    num: '04',
    cls: '11',
    unit: 'Mechanics',
    title: 'Rotational Motion',
    subtitle: 'Moment of inertia, torque, angular momentum conservation & pure rolling.',
    weightage: 'High Yield',
    jeeQuestions: '2–3 Qs / paper',
    readTime: '14 min',
    diagramId: 'rolling',
    concepts: [
      '<strong>Parallel & Perpendicular Axes:</strong> Parallel: <code>I = I<sub>cm</sub> + Md²</code> (any rigid body). Perpendicular: <code>I<sub>z</sub> = I<sub>x</sub> + I<sub>y</sub></code> (strictly for <strong>planar/lamina</strong> bodies).',
      '<strong>Standard MOI Values (about symmetry axis):</strong> Ring <code>MR²</code>, Disc/Solid Cylinder <code>½MR²</code>, Hollow Sphere <code>⅔MR²</code>, Solid Sphere <code>⅖MR²</code>, Rod (COM) <code>ML²/12</code>, Rod (end) <code>ML²/3</code>.',
      '<strong>Angular Momentum:</strong> <code>L⃗ = r⃗ × p⃗ + I<sub>cm</sub>ω⃗</code>. If net external torque about a fixed point (or COM) is zero, <code>L⃗</code> is conserved even if internal shape changes.',
      '<strong>Instantaneous Center of Rotation (ICOR):</strong> In pure rolling on a stationary floor, the contact point has zero velocity (<code>v<sub>cm</sub> = ωR</code>) and acts as a pure pivot.',
      '<strong>Rolling Down an Incline:</strong> Write <code>β = 1 + I<sub>cm</sub>/(MR²)</code>. Solid sphere (β = 7/5 = 1.4) reaches the bottom fastest, followed by disc (1.5), hollow sphere (1.67), and ring (2.0).',
      '<strong>Friction Direction in Rolling:</strong> Do not guess! Check <code>a<sub>cm</sub></code> vs <code>αR</code> without friction—static friction acts to oppose impending slip at the contact point.'
    ],
    formulas: [
      { id: 'rot-1', name: 'Parallel Axis Theorem', expr: 'I = I<sub>cm</sub> + Md²', note: 'Axes must be parallel' },
      { id: 'rot-2', name: 'Torque Equation', expr: 'τ<sub>ext</sub> = Iα = dL/dt', note: 'Valid about fixed point or COM' },
      { id: 'rot-3', name: 'Total Rolling KE', expr: 'K = ½Mv<sub>cm</sub>² (1 + k²/R²)', note: 'k = radius of gyration (I = Mk²)' },
      { id: 'rot-4', name: 'Incline Acceleration', expr: 'a = g sinθ / (1 + I<sub>cm</sub>/MR²)', note: 'Pure rolling from rest' },
      { id: 'rot-5', name: 'Min μ for Pure Rolling', expr: 'μ<sub>min</sub> = tanθ / (1 + MR²/I<sub>cm</sub>)', note: 'Solid sphere: (2/7)tanθ' },
      { id: 'rot-6', name: 'Angular Impulse', expr: 'J<sub>ang</sub> = ∫τ dt = ΔL', note: 'Same line of action as linear impulse' }
    ],
    example: {
      question: 'A solid sphere (I = ⅖MR²) rolls without slipping down a 30° incline (g = 10 m/s²). Find its linear acceleration and minimum coefficient of friction required.',
      steps: [
        'For a solid sphere, I<sub>cm</sub>/(MR²) = 2/5.',
        'Acceleration: a = g sin30° / (1 + 2/5) = 5 / (7/5) = 25/7 ≈ 3.57 m/s².',
        'Minimum μ: μ<sub>min</sub> = tan30° / (1 + 5/2) = (1/√3) / (7/2) = 2 / (7√3) ≈ 0.165.'
      ],
      answer: 'a = 25/7 m/s², μ_min = 2/(7√3)'
    },
    traps: [
      'Never apply <code>I<sub>z</sub> = I<sub>x</sub> + I<sub>y</sub></code> to 3D bodies like spheres or cylinders—it works <strong>only for 2D flat laminas</strong>.',
      'Friction on a purely rolling body on a fixed ground does <strong>zero work</strong> because the instantaneous contact point is at rest.',
      'For a rod hitting a pivot/ball, conserve angular momentum about the <strong>hinge</strong> (since hinge impulse exerts zero torque there), NOT linear momentum!'
    ]
  },
  {
    id: 'gravitation',
    num: '05',
    cls: '11',
    unit: 'Mechanics',
    title: 'Gravitation',
    subtitle: 'Kepler’s laws, gravitational field & potential, satellite orbits & escape speed.',
    weightage: 'Medium-High',
    jeeQuestions: '1–2 Qs / paper',
    readTime: '8 min',
    diagramId: 'orbit',
    concepts: [
      '<strong>Variation of g:</strong> Above surface (h ≪ R): <code>g′ ≈ g(1 − 2h/R)</code>. Exact: <code>g′ = g/(1 + h/R)²</code>. Inside uniform Earth (depth d): <code>g′ = g(1 − d/R)</code>.',
      '<strong>Shell Theorem:</strong> Inside a uniform spherical shell, field <code>E = 0</code> and potential is constant <code>V = −GM/R</code>. Outside, all mass behaves as if concentrated at the center.',
      '<strong>Gravitational Potential inside Solid Sphere:</strong> <code>V = −(GM / 2R³)(3R² − r²)</code>. At center <code>r = 0</code>, <code>V<sub>center</sub> = (3/2) V<sub>surface</sub> = −3GM/(2R)</code>.',
      '<strong>Kepler’s Laws:</strong> (1) Elliptical orbits with Sun at one focus; (2) Areal velocity <code>dA/dt = L/(2m) = constant</code>; (3) <code>T² ∝ a³</code> (semi-major axis <code>a</code>).',
      '<strong>Satellite Energies:</strong> In a circular orbit, <code>K = +GMm/(2r)</code>, <code>U = −GMm/r</code>, and total energy <code>E = −GMm/(2r) = −K = U/2</code>. Binding energy = <code>+GMm/(2r)</code>.'
    ],
    formulas: [
      { id: 'grv-1', name: 'Newton’s Law', expr: 'F = GMm / r²', note: 'Always attractive, central & conservative' },
      { id: 'grv-2', name: 'Escape Velocity', expr: 'v<sub>e</sub> = √(2GM/R) = √(2gR)', note: 'Earth: ≈ 11.2 km/s (mass-independent)' },
      { id: 'grv-3', name: 'Orbital Velocity', expr: 'v<sub>o</sub> = √(GM/r) = v<sub>e</sub>/√2 (at r≈R)', note: 'Time period T = 2π√(r³/GM)' },
      { id: 'grv-4', name: 'Total Orbit Energy', expr: 'E = −GMm / (2a)', note: 'a = semi-major axis of ellipse' },
      { id: 'grv-5', name: 'Surface to Height h', expr: 'ΔU = mgh / (1 + h/R)', note: 'For h = R, ΔU = mgR/2' },
      { id: 'grv-6', name: 'Kepler’s 3rd Law', expr: 'T² = (4π²/GM) a³', note: 'Independent of satellite mass' }
    ],
    example: {
      question: 'A planet has 8 times Earth’s mass and 2 times Earth’s radius. What is its escape velocity if Earth’s escape velocity is 11.2 km/s?',
      steps: [
        'Escape velocity formula: v<sub>e</sub> = √(2GM/R).',
        'Ratio: v<sub>e,p</sub> / v<sub>e,E</sub> = √[(M<sub>p</sub>/M<sub>E</sub>) × (R<sub>E</sub>/R<sub>p</sub>)] = √(8 / 2) = √4 = 2.',
        'Multiply: v<sub>e,p</sub> = 2 × 11.2 = 22.4 km/s.'
      ],
      answer: 'v_e = 22.4 km/s'
    },
    traps: [
      'The approximation <code>g(1 − 2h/R)</code> fails when <code>h</code> is comparable to <code>R</code> (use the exact inverse-square formula).',
      'Watch negative signs in energy: when a satellite drops to a <strong>lower orbit</strong>, its kinetic energy <strong>increases</strong> while potential and total energy decrease.'
    ]
  },
  {
    id: 'thermo',
    num: '06',
    cls: '11',
    unit: 'Thermal Physics',
    title: 'Thermodynamics & KTG',
    subtitle: 'Ideal gases, RMS speeds, degrees of freedom, polytropic processes & Carnot cycles.',
    weightage: 'High Yield',
    jeeQuestions: '2–3 Qs / paper',
    readTime: '12 min',
    diagramId: 'carnot',
    concepts: [
      '<strong>Kinetic Theory of Gases:</strong> Pressure <code>P = ⅓ρv<sub>rms</sub>²</code>. Average translational KE per molecule is <code>(3/2)k<sub>B</sub>T</code> (independent of gas atomicity).',
      '<strong>Degrees of Freedom (f):</strong> Monoatomic <code>f = 3</code> (γ = 5/3), Diatomic rigid <code>f = 5</code> (γ = 7/5), Polyatomic non-linear rigid <code>f = 6</code> (γ = 4/3).',
      '<strong>First Law (Physics Convention):</strong> <code>Q = ΔU + W</code>, where <code>W = ∫P dV</code> is work done <em>by</em> the gas. Note: Chemistry uses <code>ΔU = q + w</code> with opposite sign for <code>w</code>!',
      '<strong>Internal Energy:</strong> For an ideal gas, <code>ΔU = nC<sub>V</sub>ΔT</code> ALWAYS—regardless of the process (even irreversible or adiabatic).',
      '<strong>Four Key Processes:</strong> Isobaric (<code>W = PΔV = nRΔT</code>), Isochoric (<code>W = 0, Q = ΔU</code>), Isothermal (<code>ΔU = 0, Q = W</code>), Adiabatic (<code>Q = 0, W = −ΔU</code>).',
      '<strong>Carnot Efficiency:</strong> Maximum possible efficiency between two reservoirs (T in <strong>Kelvin</strong>): <code>η = 1 − T<sub>C</sub>/T<sub>H</sub></code>. No real engine operating between the same temperatures can beat it.'
    ],
    formulas: [
      { id: 'th-1', name: 'Molecular Speeds', expr: 'v<sub>rms</sub> = √(3RT/M), v<sub>avg</sub> = √(8RT/πM), v<sub>mp</sub> = √(2RT/M)', note: 'Ratio v<sub>mp</sub> : v<sub>avg</sub> : v<sub>rms</sub> ≈ 1 : 1.13 : 1.22' },
      { id: 'th-2', name: 'Mayer’s Relation', expr: 'C<sub>P</sub> − C<sub>V</sub> = R,   γ = 1 + 2/f', note: 'C<sub>V</sub> = (f/2)R' },
      { id: 'th-3', name: 'Isothermal Work', expr: 'W = nRT ln(V<sub>f</sub>/V<sub>i</sub>)', note: 'Also nRT ln(P<sub>i</sub>/P<sub>f</sub>)' },
      { id: 'th-4', name: 'Adiabatic Relation', expr: 'PV<sup>γ</sup> = const,  TV<sup>γ−1</sup> = const', note: 'W = nR(T<sub>i</sub> − T<sub>f</sub>)/(γ − 1)' },
      { id: 'th-5', name: 'Polytropic Heat Cap.', expr: 'C = C<sub>V</sub> + R/(1 − x)', note: 'For PV<sup>x</sup> = const' },
      { id: 'th-6', name: 'Carnot Engine', expr: 'η = W/Q<sub>H</sub> = 1 − T<sub>C</sub>/T<sub>H</sub>', note: 'T must be in Kelvin!' }
    ],
    example: {
      question: 'A Carnot engine operates between 600 K and 300 K and absorbs 1000 J of heat from the hot source. Find its efficiency, work output, and heat rejected.',
      steps: [
        'Efficiency: η = 1 − T<sub>C</sub>/T<sub>H</sub> = 1 − 300/600 = 0.5 (50%).',
        'Work output: W = η Q<sub>H</sub> = 0.5 × 1000 = 500 J.',
        'Heat rejected: Q<sub>C</sub> = Q<sub>H</sub> − W = 1000 − 500 = 500 J.'
      ],
      answer: 'η = 50%, W = 500 J, Q_C = 500 J'
    },
    traps: [
      'Always convert temperatures to <strong>Kelvin</strong> before computing <code>η</code>, <code>ΔU</code> ratios, or adiabatic relations.',
      'On a P–V diagram, the adiabatic curve is <strong>steeper</strong> than the isothermal curve by a factor of <code>γ</code>: <code>(dP/dV)<sub>ad</sub> = γ (dP/dV)<sub>iso</sub></code>.',
      'For gas mixtures, find effective <code>C<sub>V,mix</sub> = (n<sub>1</sub>C<sub>V1</sub> + n<sub>2</sub>C<sub>V2</sub>)/(n<sub>1</sub> + n<sub>2</sub>)</code>, never average <code>γ</code> directly.'
    ]
  },
  {
    id: 'shm-waves',
    num: '07',
    cls: '11',
    unit: 'Oscillations & Waves',
    title: 'SHM & Waves',
    subtitle: 'Simple harmonic motion, pendulums, standing waves, organ pipes, beats & Doppler effect.',
    weightage: 'High Yield',
    jeeQuestions: '2 Qs / paper',
    readTime: '12 min',
    diagramId: 'standing-wave',
    concepts: [
      '<strong>SHM Condition:</strong> <code>a = −ω²x</code>. Position <code>x = A sin(ωt + φ)</code>; velocity <code>v = ω√(A² − x²)</code>. Phase difference between <code>x</code> and <code>v</code> is <code>π/2</code>, between <code>x</code> and <code>a</code> is <code>π</code>.',
      '<strong>Energy in SHM:</strong> Total energy <code>E = ½kA² = constant</code>. Kinetic and potential energy each oscillate at frequency <code>2f</code> (double the SHM frequency).',
      '<strong>Spring Combinations:</strong> Series: <code>1/k<sub>eq</sub> = Σ 1/k<sub>i</sub></code>; Parallel: <code>k<sub>eq</sub> = Σ k<sub>i</sub></code>. Cutting a spring of constant <code>k</code> into <code>n</code> equal pieces makes each <code>nk</code>.',
      '<strong>Standing Waves & Organ Pipes:</strong> Distance between adjacent node and antinode is <code>λ/4</code>; node-to-node is <code>λ/2</code>. Open pipe gives ALL harmonics; closed pipe gives ONLY <strong>odd</strong> harmonics.',
      '<strong>Beats:</strong> Two close frequencies interfere to give <code>f<sub>beat</sub> = |f<sub>1</sub> − f<sub>2</sub>|</code>. Waxing a tuning fork lowers its frequency; filing it raises it.',
      '<strong>Doppler Effect:</strong> Observer moving <em>toward</em> source uses <code>+</code> in numerator; source moving <em>toward</em> observer uses <code>−</code> in denominator.'
    ],
    formulas: [
      { id: 'wav-1', name: 'Simple Pendulum', expr: 'T = 2π√(L / g<sub>eff</sub>)', note: 'In lift accelerating up: g<sub>eff</sub> = g + a' },
      { id: 'wav-2', name: 'Physical Pendulum', expr: 'T = 2π√(I / mgd)', note: 'd = distance from pivot to COM' },
      { id: 'wav-3', name: 'Wave Speed on String', expr: 'v = √(T / μ)', note: 'μ = mass per unit length' },
      { id: 'wav-4', name: 'Open Organ Pipe', expr: 'f<sub>n</sub> = nv / (2L),  n = 1, 2, 3…', note: 'All harmonics present' },
      { id: 'wav-5', name: 'Closed Organ Pipe', expr: 'f<sub>n</sub> = nv / (4L),  n = 1, 3, 5…', note: 'Odd harmonics only (with end correction e = 0.6r)' },
      { id: 'wav-6', name: 'Doppler Effect', expr: 'f′ = f (v ± v<sub>o</sub>) / (v ∓ v<sub>s</sub>)', note: 'Top signs = approaching' }
    ],
    example: {
      question: 'A closed organ pipe has length L = 0.85 m and the speed of sound is v = 340 m/s. Find its fundamental frequency and first overtone.',
      steps: [
        'For a closed organ pipe, fundamental (n = 1): f<sub>1</sub> = v / (4L) = 340 / (4 × 0.85) = 340 / 3.4 = 100 Hz.',
        'Closed pipes support only odd harmonics, so the first overtone is the 3rd harmonic (n = 3).',
        'First overtone: f<sub>3</sub> = 3f<sub>1</sub> = 3 × 100 = 300 Hz.'
      ],
      answer: 'f₁ = 100 Hz, First overtone = 300 Hz'
    },
    traps: [
      'A <strong>closed organ pipe’s first overtone</strong> is the <strong>3rd harmonic</strong> (3f<sub>1</sub>), not the 2nd harmonic!',
      'At an open end of a pipe there is a <strong>displacement antinode</strong> and a <strong>pressure node</strong>.',
      'For a transverse wave <code>y = A sin(kx − ωt)</code>, wave velocity is <code>+ω/k</code>, while particle velocity is <code>∂y/∂t</code>.'
    ]
  }
];
