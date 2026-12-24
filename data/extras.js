/* GS7 Physics — Inline SVG Diagrams, Practice Quiz & Constants */

window.GS7_DIAGRAMS = {
  projectile: {
    caption: 'Projectile Motion: horizontal velocity u cosθ stays constant while vertical velocity reverses sign at H_max.',
    svg: `<svg viewBox="0 0 540 210" width="540" height="210" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrB" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" class="svg-primary-fill"/></marker>
        <marker id="arrA" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" class="svg-accent-fill"/></marker>
      </defs>
      <line x1="36" y1="175" x2="510" y2="175" class="svg-stroke" stroke-width="1.8"/>
      <line x1="50" y1="190" x2="50" y2="25" class="svg-muted" stroke-width="1.2" stroke-dasharray="4 4"/>
      <path d="M 50 175 Q 260 -15 470 175" fill="none" class="svg-primary" stroke-width="2.6"/>
      <line x1="50" y1="175" x2="115" y2="116" class="svg-accent" stroke-width="2.2" marker-end="url(#arrA)"/>
      <path d="M 85 175 A 35 35 0 0 0 76 151" fill="none" class="svg-accent" stroke-width="1.5"/>
      <text x="92" y="164" class="svg-text-accent">θ</text>
      <text x="80" y="108" class="svg-text-accent">u</text>
      <line x1="260" y1="80" x2="260" y2="175" class="svg-muted" stroke-width="1.3" stroke-dasharray="4 3"/>
      <line x1="260" y1="80" x2="325" y2="80" class="svg-primary" stroke-width="2.2" marker-end="url(#arrB)"/>
      <circle cx="260" cy="80" r="4.5" class="svg-accent-fill"/>
      <text x="275" y="68" class="svg-text-primary">v = u cosθ (v_y = 0)</text>
      <text x="266" y="135" class="svg-text-muted">H = u²sin²θ / 2g</text>
      <line x1="50" y1="194" x2="470" y2="194" class="svg-muted" stroke-width="1.4"/>
      <text x="215" y="206" class="svg-text">R = u²sin2θ / g</text>
      <text x="415" y="160" class="svg-text-muted">g ↓ (const)</text>
    </svg>`
  },
  incline: {
    caption: 'Free-Body Diagram on a rough incline: resolve weight mg parallel and perpendicular to the plane.',
    svg: `<svg viewBox="0 0 500 220" width="500" height="220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrB2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" class="svg-primary-fill"/></marker>
        <marker id="arrA2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" class="svg-accent-fill"/></marker>
      </defs>
      <polygon points="80,190 420,190 420,65" class="svg-panel" stroke-width="1.8"/>
      <text x="128" y="182" class="svg-text">θ</text>
      <g transform="translate(260,124) rotate(-20.2)">
        <rect x="-26" y="-32" width="52" height="32" rx="4" fill="#2563eb" fill-opacity="0.18" class="svg-primary" stroke-width="2"/>
        <text x="0" y="-12" text-anchor="middle" class="svg-text-primary">m</text>
        <line x1="0" y1="-32" x2="0" y2="-82" class="svg-primary" stroke-width="2.2" marker-end="url(#arrB2)"/>
        <text x="8" y="-74" class="svg-text-primary">N = mg cosθ</text>
        <line x1="26" y1="-16" x2="86" y2="-16" class="svg-accent" stroke-width="2.2" marker-end="url(#arrA2)"/>
        <text x="48" y="-26" class="svg-text-accent">f ≤ μN</text>
        <line x1="-26" y1="-16" x2="-88" y2="-16" class="svg-stroke" stroke-width="2" marker-end="url(#arrB2)"/>
        <text x="-102" y="-26" class="svg-text">mg sinθ</text>
      </g>
      <line x1="254" y1="108" x2="254" y2="180" class="svg-stroke" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arrB2)"/>
      <text x="262" y="176" class="svg-text">mg</text>
    </svg>`
  },
  'vertical-circle': {
    caption: 'Vertical Circular Motion (string): critical speeds at bottom, horizontal, and top positions.',
    svg: `<svg viewBox="0 0 460 220" width="460" height="220" xmlns="http://www.w3.org/2000/svg">
      <circle cx="200" cy="110" r="76" fill="none" class="svg-primary" stroke-width="2" stroke-dasharray="5 4"/>
      <circle cx="200" cy="110" r="4" class="svg-accent-fill"/>
      <line x1="200" y1="110" x2="200" y2="186" class="svg-stroke" stroke-width="1.6"/>
      <circle cx="200" cy="34" r="6" class="svg-primary-fill"/>
      <text x="215" y="38" class="svg-text-primary">Top: v ≥ √(gR), T = 0</text>
      <circle cx="276" cy="110" r="6" class="svg-primary-fill"/>
      <text x="290" y="114" class="svg-text">Mid: v = √(3gR), T = 3mg</text>
      <circle cx="200" cy="186" r="7" class="svg-accent-fill"/>
      <text x="215" y="191" class="svg-text-accent">Bottom: v ≥ √(5gR), T = 6mg</text>
      <text x="115" y="114" class="svg-text-muted">R = string</text>
    </svg>`
  },
  rolling: {
    caption: 'Pure Rolling on flat ground (v_cm = ωR): velocity adds at top (2v) and cancels at contact (0).',
    svg: `<svg viewBox="0 0 480 200" width="480" height="200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrR" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" class="svg-primary-fill"/></marker>
      </defs>
      <line x1="40" y1="168" x2="440" y2="168" class="svg-stroke" stroke-width="2"/>
      <circle cx="200" cy="106" r="62" class="svg-panel" stroke-width="2.4"/>
      <circle cx="200" cy="106" r="3.5" class="svg-accent-fill"/>
      <line x1="200" y1="44" x2="310" y2="44" class="svg-primary" stroke-width="2.4" marker-end="url(#arrR)"/>
      <text x="318" y="48" class="svg-text-primary">v_top = 2v_cm</text>
      <line x1="200" y1="106" x2="262" y2="106" class="svg-primary" stroke-width="2.2" marker-end="url(#arrR)"/>
      <text x="272" y="110" class="svg-text">v_cm = ωR</text>
      <circle cx="200" cy="168" r="5" class="svg-accent-fill"/>
      <text x="215" y="185" class="svg-text-accent">ICOR: v_contact = 0</text>
      <path d="M 150 68 A 60 60 0 0 1 178 48" fill="none" class="svg-accent" stroke-width="1.8" marker-end="url(#arrR)"/>
      <text x="128" y="58" class="svg-text-accent">ω</text>
    </svg>`
  },
  orbit: {
    caption: 'Satellite Orbit: Kepler’s 2nd law ensures constant areal velocity (faster at perihelion, slower at aphelion).',
    svg: `<svg viewBox="0 0 460 190" width="460" height="190" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="230" cy="95" rx="165" ry="68" fill="none" class="svg-primary" stroke-width="2"/>
      <circle cx="145" cy="95" r="14" class="svg-accent-fill"/>
      <text x="145" y="99" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">M</text>
      <circle cx="65" cy="95" r="5.5" class="svg-primary-fill"/>
      <text x="14" y="82" class="svg-text-primary">Perihelion</text>
      <text x="14" y="96" class="svg-text-muted">(v_max)</text>
      <circle cx="395" cy="95" r="5.5" class="svg-primary-fill"/>
      <text x="403" y="88" class="svg-text-primary">Aphelion</text>
      <text x="403" y="102" class="svg-text-muted">(v_min)</text>
      <line x1="65" y1="95" x2="395" y2="95" class="svg-muted" stroke-width="1" stroke-dasharray="4 4"/>
      <text x="240" y="114" class="svg-text-muted">2a = major axis</text>
    </svg>`
  },
  carnot: {
    caption: 'Carnot P–V Cycle: two isothermal curves (T_H, T_C) alternating with two steeper adiabatic curves.',
    svg: `<svg viewBox="0 0 460 220" width="460" height="220" xmlns="http://www.w3.org/2000/svg">
      <line x1="70" y1="185" x2="400" y2="185" class="svg-stroke" stroke-width="1.8"/>
      <line x1="70" y1="185" x2="70" y2="25" class="svg-stroke" stroke-width="1.8"/>
      <text x="406" y="189" class="svg-text">V</text>
      <text x="58" y="24" class="svg-text">P</text>
      <path d="M 110 55 Q 165 65 225 88 L 285 150 Q 220 155 158 140 Z" fill="#2563eb" fill-opacity="0.12" class="svg-primary" stroke-width="2.2"/>
      <circle cx="110" cy="55" r="4" class="svg-accent-fill"/><text x="95" y="48" class="svg-text">A</text>
      <circle cx="225" cy="88" r="4" class="svg-accent-fill"/><text x="233" y="84" class="svg-text">B</text>
      <circle cx="285" cy="150" r="4" class="svg-accent-fill"/><text x="293" y="155" class="svg-text">C</text>
      <circle cx="158" cy="140" r="4" class="svg-accent-fill"/><text x="142" y="152" class="svg-text">D</text>
      <text x="150" y="54" class="svg-text-primary">Isothermal (T_H)</text>
      <text x="268" y="116" class="svg-text-muted">Adiabatic</text>
      <text x="180" y="168" class="svg-text-accent">Isothermal (T_C)</text>
      <text x="82" y="116" class="svg-text-muted">Adiabatic</text>
    </svg>`
  },
  'standing-wave': {
    caption: 'Closed Organ Pipe Harmonics: node (N) at the closed end, antinode (A) at the open end.',
    svg: `<svg viewBox="0 0 480 185" width="480" height="185" xmlns="http://www.w3.org/2000/svg">
      <text x="20" y="50" class="svg-text-primary">Fundamental (f₁ = v/4L)</text>
      <line x1="210" y1="22" x2="210" y2="72" class="svg-stroke" stroke-width="4"/>
      <line x1="210" y1="22" x2="430" y2="22" class="svg-stroke" stroke-width="1.8"/>
      <line x1="210" y1="72" x2="430" y2="72" class="svg-stroke" stroke-width="1.8"/>
      <path d="M 210 47 Q 320 26 430 24" fill="none" class="svg-primary" stroke-width="2"/>
      <path d="M 210 47 Q 320 68 430 70" fill="none" class="svg-primary" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="195" y="51" class="svg-text-accent">N</text><text x="438" y="51" class="svg-text-accent">A</text>

      <text x="20" y="138" class="svg-text-primary">1st Overtone (3f₁ = 3v/4L)</text>
      <line x1="210" y1="110" x2="210" y2="160" class="svg-stroke" stroke-width="4"/>
      <line x1="210" y1="110" x2="430" y2="110" class="svg-stroke" stroke-width="1.8"/>
      <line x1="210" y1="160" x2="430" y2="160" class="svg-stroke" stroke-width="1.8"/>
      <path d="M 210 135 Q 247 105 283 135 T 357 135 Q 393 108 430 112" fill="none" class="svg-primary" stroke-width="2"/>
      <path d="M 210 135 Q 247 165 283 135 T 357 135 Q 393 162 430 158" fill="none" class="svg-primary" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="350" y="176" class="svg-text-muted">L = 3λ/4</text>
    </svg>`
  },
  capacitor: {
    caption: 'Parallel-plate capacitor with a partial dielectric slab of thickness t and constant K.',
    svg: `<svg viewBox="0 0 460 190" width="460" height="190" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="95" x2="145" y2="95" class="svg-stroke" stroke-width="2"/>
      <line x1="315" y1="95" x2="400" y2="95" class="svg-stroke" stroke-width="2"/>
      <rect x="145" y="30" width="10" height="130" rx="2" class="svg-primary-fill"/>
      <rect x="305" y="30" width="10" height="130" rx="2" class="svg-primary-fill"/>
      <rect x="200" y="36" width="58" height="118" rx="4" fill="#d97706" fill-opacity="0.22" class="svg-accent" stroke-width="2"/>
      <text x="229" y="100" text-anchor="middle" class="svg-text-accent">K</text>
      <text x="122" y="42" class="svg-text-primary">+Q</text>
      <text x="323" y="42" class="svg-text-primary">−Q</text>
      <line x1="200" y1="168" x2="258" y2="168" class="svg-accent" stroke-width="1.5"/>
      <text x="229" y="182" text-anchor="middle" class="svg-text-accent">t</text>
      <line x1="155" y1="20" x2="305" y2="20" class="svg-muted" stroke-width="1.4"/>
      <text x="229" y="14" text-anchor="middle" class="svg-text">d</text>
    </svg>`
  },
  'rc-circuit': {
    caption: 'RC charging curve: capacitor reaches 63.2% of CV in one time constant τ = RC.',
    svg: `<svg viewBox="0 0 460 190" width="460" height="190" xmlns="http://www.w3.org/2000/svg">
      <line x1="70" y1="158" x2="410" y2="158" class="svg-stroke" stroke-width="1.8"/>
      <line x1="70" y1="158" x2="70" y2="24" class="svg-stroke" stroke-width="1.8"/>
      <line x1="70" y1="42" x2="400" y2="42" class="svg-muted" stroke-width="1.2" stroke-dasharray="5 4"/>
      <text x="22" y="46" class="svg-text-primary">Q_max = CV</text>
      <path d="M 70 158 C 120 75, 200 47, 400 44" fill="none" class="svg-primary" stroke-width="2.6"/>
      <line x1="150" y1="158" x2="150" y2="85" class="svg-accent" stroke-width="1.4" stroke-dasharray="4 3"/>
      <line x1="70" y1="85" x2="150" y2="85" class="svg-accent" stroke-width="1.4" stroke-dasharray="4 3"/>
      <circle cx="150" cy="85" r="4" class="svg-accent-fill"/>
      <text x="136" y="176" class="svg-text-accent">τ = RC</text>
      <text x="160" y="92" class="svg-text-accent">0.632 CV</text>
      <text x="415" y="162" class="svg-text">t</text>
      <text x="48" y="20" class="svg-text">q(t)</text>
    </svg>`
  },
  lorentz: {
    caption: 'Charged particle entering uniform B perpendicular to v follows a circle of radius r = mv/(qB).',
    svg: `<svg viewBox="0 0 460 190" width="460" height="190" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="18" width="380" height="154" rx="10" class="svg-panel" stroke-width="1.4"/>
      <g class="svg-text-muted" font-size="14">
        <text x="70" y="48">×</text><text x="140" y="48">×</text><text x="210" y="48">×</text><text x="280" y="48">×</text><text x="350" y="48">×</text>
        <text x="70" y="100">×</text><text x="140" y="100">×</text><text x="280" y="100">×</text><text x="350" y="100">×</text>
        <text x="70" y="152">×</text><text x="140" y="152">×</text><text x="210" y="152">×</text><text x="280" y="152">×</text><text x="350" y="152">×</text>
      </g>
      <circle cx="215" cy="95" r="48" fill="none" class="svg-primary" stroke-width="2.4"/>
      <circle cx="215" cy="143" r="6" class="svg-accent-fill"/>
      <line x1="215" y1="95" x2="263" y2="95" class="svg-muted" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="228" y="88" class="svg-text-primary">r = mv/qB</text>
      <text x="196" y="160" class="svg-text-accent">+q, v→</text>
      <text x="372" y="160" class="svg-text-muted">B (in)</text>
    </svg>`
  },
  ydse: {
    caption: 'Young’s Double Slit (YDSE): path difference Δx = d sinθ ≈ yd/D produces equally spaced fringes β = λD/d.',
    svg: `<svg viewBox="0 0 480 200" width="480" height="200" xmlns="http://www.w3.org/2000/svg">
      <line x1="120" y1="20" x2="120" y2="68" class="svg-stroke" stroke-width="4"/>
      <line x1="120" y1="78" x2="120" y2="122" class="svg-stroke" stroke-width="4"/>
      <line x1="120" y1="132" x2="120" y2="180" class="svg-stroke" stroke-width="4"/>
      <line x1="380" y1="20" x2="380" y2="180" class="svg-stroke" stroke-width="3"/>
      <line x1="120" y1="73" x2="380" y2="45" class="svg-primary" stroke-width="1.8"/>
      <line x1="120" y1="127" x2="380" y2="45" class="svg-primary" stroke-width="1.8"/>
      <line x1="120" y1="100" x2="380" y2="100" class="svg-muted" stroke-width="1.2" stroke-dasharray="4 4"/>
      <circle cx="380" cy="45" r="4" class="svg-accent-fill"/>
      <text x="390" y="49" class="svg-text-accent">P (bright)</text>
      <text x="390" y="104" class="svg-text-muted">O (central)</text>
      <text x="86" y="77" class="svg-text">S₁</text>
      <text x="86" y="131" class="svg-text">S₂</text>
      <text x="72" y="104" class="svg-text-primary">d</text>
      <text x="235" y="176" class="svg-text">D (D ≫ d)</text>
      <line x1="120" y1="164" x2="380" y2="164" class="svg-muted" stroke-width="1.2"/>
    </svg>`
  },
  bohr: {
    caption: 'Hydrogen energy levels E_n = −13.6/n² eV: Lyman (UV), Balmer (Visible), and Paschen (IR) series.',
    svg: `<svg viewBox="0 0 480 200" width="480" height="200" xmlns="http://www.w3.org/2000/svg">
      <line x1="80" y1="28" x2="390" y2="28" class="svg-muted" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="20" y="32" class="svg-text-muted">n=∞</text><text x="398" y="32" class="svg-text-muted">0 eV</text>
      <line x1="80" y1="54" x2="390" y2="54" class="svg-stroke" stroke-width="1.6"/>
      <text x="20" y="58" class="svg-text">n=4</text><text x="398" y="58" class="svg-text">−0.85 eV</text>
      <line x1="80" y1="74" x2="390" y2="74" class="svg-stroke" stroke-width="1.6"/>
      <text x="20" y="78" class="svg-text">n=3</text><text x="398" y="78" class="svg-text">−1.51 eV</text>
      <line x1="80" y1="106" x2="390" y2="106" class="svg-stroke" stroke-width="1.8"/>
      <text x="20" y="110" class="svg-text">n=2</text><text x="398" y="110" class="svg-text">−3.40 eV</text>
      <line x1="80" y1="172" x2="390" y2="172" class="svg-primary" stroke-width="2.4"/>
      <text x="20" y="176" class="svg-text-primary">n=1</text><text x="398" y="176" class="svg-text-primary">−13.6 eV</text>
      <line x1="150" y1="106" x2="150" y2="170" class="svg-primary" stroke-width="2.2"/>
      <line x1="170" y1="74" x2="170" y2="170" class="svg-primary" stroke-width="2.2"/>
      <text x="122" y="150" class="svg-text-primary">Lyman</text>
      <line x1="270" y1="74" x2="270" y2="104" class="svg-accent" stroke-width="2.2"/>
      <line x1="290" y1="54" x2="290" y2="104" class="svg-accent" stroke-width="2.2"/>
      <text x="255" y="128" class="svg-text-accent">Balmer (10.2 eV gap to n=1)</text>
    </svg>`
  }
};

window.GS7_QUIZ = [
  {
    chapter: 'kinematics', unit: 'Mechanics',
    q: 'For a projectile launched from level ground, if its horizontal range equals 4 times its maximum height (R = 4H), what is the launch angle?',
    options: ['30°', '45°', '60°', 'tan⁻¹(2)'],
    answer: 1,
    explain: 'Use the identity R = 4H cotθ. Given R = 4H, cotθ = 1, so θ = 45°.'
  },
  {
    chapter: 'kinematics', unit: 'Mechanics',
    q: 'At the highest point of an oblique projectile (launch angle 60°), its acceleration is:',
    options: ['Zero', 'g/2 downward', 'g downward', '√3 g/2 horizontal'],
    answer: 2,
    explain: 'Ignoring air resistance, gravity acts constantly throughout flight, so a = g downward at every point.'
  },
  {
    chapter: 'nlm', unit: 'Mechanics',
    q: 'A block sits stationary on a flat rough table (μ_s = 0.5, weight = 20 N). If you push it horizontally with 6 N, the static friction force is:',
    options: ['10 N', '6 N', '4 N', '0 N'],
    answer: 1,
    explain: 'Limiting friction is μ_s N = 0.5 × 20 = 10 N. Because static friction is self-adjusting and 6 N < 10 N, f_s = 6 N.'
  },
  {
    chapter: 'nlm', unit: 'Mechanics',
    q: 'If the coefficient of static friction is μ_s, the angle of repose on an incline satisfies:',
    options: ['sinα = μ_s', 'cosα = μ_s', 'tanα = μ_s', 'cotα = μ_s'],
    answer: 2,
    explain: 'Impending slip occurs when mg sinα = μ_s mg cosα ⇒ tanα = μ_s.'
  },
  {
    chapter: 'wep', unit: 'Mechanics',
    q: 'The minimum speed at the bottom of a vertical circle (string of radius R) required to complete the full loop is:',
    options: ['√(2gR)', '√(3gR)', '√(4gR)', '√(5gR)'],
    answer: 3,
    explain: 'Tension can drop to zero at the top (v_top = √gR). By energy conservation: ½mv_b² = ½mgR + 2mgR ⇒ v_b = √(5gR).'
  },
  {
    chapter: 'wep', unit: 'Mechanics',
    q: 'In a head-on elastic collision between two identical masses (m₁ = m₂), they always:',
    options: ['Stick together', 'Stop simultaneously', 'Exchange their velocities', 'Lose half their KE'],
    answer: 2,
    explain: 'With m₁ = m₂ and e = 1, momentum and KE conservation yield v₁ = u₂ and v₂ = u₁.'
  },
  {
    chapter: 'rotation', unit: 'Mechanics',
    q: 'Which rigid body released from rest reaches the bottom of an incline first while pure rolling?',
    options: ['Ring', 'Hollow sphere', 'Solid disc', 'Solid sphere'],
    answer: 3,
    explain: 'a = g sinθ / (1 + I/MR²). Solid sphere has the smallest I/MR² (= 2/5 = 0.4), giving the largest acceleration.'
  },
  {
    chapter: 'rotation', unit: 'Mechanics',
    q: 'The perpendicular axes theorem (I_z = I_x + I_y) is strictly valid for:',
    options: ['Any 3D rigid body', 'Only spheres', 'Only 2D planar laminas', 'Only symmetric cylinders'],
    answer: 2,
    explain: 'It applies exclusively to flat (planar) bodies lying in the x–y plane.'
  },
  {
    chapter: 'gravitation', unit: 'Mechanics',
    q: 'If a satellite moves to a circular orbit closer to Earth, its total mechanical energy:',
    options: ['Increases', 'Decreases (becomes more negative)', 'Remains constant', 'Becomes zero'],
    answer: 1,
    explain: 'E = −GMm/(2r). Reducing r makes E more negative (decreases), while kinetic energy +GMm/(2r) increases.'
  },
  {
    chapter: 'gravitation', unit: 'Mechanics',
    q: 'The escape velocity from a planet’s surface is related to the low-orbit satellite speed v_o by:',
    options: ['v_e = v_o', 'v_e = √2 v_o', 'v_e = 2 v_o', 'v_e = v_o / √2'],
    answer: 1,
    explain: 'v_e = √(2GM/R) and v_o = √(GM/R), so v_e = √2 v_o.'
  },
  {
    chapter: 'thermo', unit: 'Thermal Physics',
    q: 'For an ideal gas, the change in internal energy ΔU = nC_V ΔT applies to:',
    options: ['Only isochoric processes', 'Only reversible processes', 'Only isothermal processes', 'All processes (even irreversible)'],
    answer: 3,
    explain: 'Internal energy of an ideal gas is purely a state function of temperature, so ΔU = nC_V ΔT holds always.'
  },
  {
    chapter: 'thermo', unit: 'Thermal Physics',
    q: 'A Carnot engine working between 27°C and 327°C has an efficiency of:',
    options: ['91.7%', '50%', '33.3%', '66.7%'],
    answer: 1,
    explain: 'Convert to Kelvin first! T_C = 300 K, T_H = 600 K. η = 1 − 300/600 = 0.5 = 50%.'
  },
  {
    chapter: 'shm-waves', unit: 'Oscillations & Waves',
    q: 'If a particle performs SHM with frequency f, its kinetic energy oscillates with frequency:',
    options: ['f/2', 'f', '2f', '4f'],
    answer: 2,
    explain: 'KE = ½mω²A² cos²(ωt) = ¼mω²A² (1 + cos 2ωt), which oscillates at 2f.'
  },
  {
    chapter: 'shm-waves', unit: 'Oscillations & Waves',
    q: 'The ratio of the first overtone frequency of a closed organ pipe to that of an open organ pipe of equal length L is:',
    options: ['3 : 4', '1 : 2', '3 : 2', '2 : 3'],
    answer: 0,
    explain: 'Closed pipe 1st overtone = 3v/(4L). Open pipe 1st overtone = 2v/(2L) = v/L. Ratio = (3/4) : 1 = 3 : 4.'
  },
  {
    chapter: 'electrostatics', unit: 'Electromagnetism',
    q: 'A dielectric slab (K > 1) is inserted inside a parallel-plate capacitor while the battery stays connected. What happens to the stored energy U?',
    options: ['Becomes U/K', 'Remains U', 'Becomes KU', 'Becomes K²U'],
    answer: 2,
    explain: 'Battery keeps V constant while C becomes KC. Since U = ½CV², energy increases by a factor of K.'
  },
  {
    chapter: 'electrostatics', unit: 'Electromagnetism',
    q: 'Inside a hollow charged spherical conductor of radius R and charge Q, the electric field and potential are:',
    options: ['E = 0, V = 0', 'E = 0, V = kQ/R', 'E = kQ/R², V = 0', 'E = kQ/R², V = kQ/R'],
    answer: 1,
    explain: 'By Gauss’s law E = 0 inside, so potential is constant throughout and equals the surface value kQ/R.'
  },
  {
    chapter: 'current-electricity', unit: 'Electromagnetism',
    q: 'A wire of resistance R is stretched uniformly until its length triples (volume constant). The new resistance is:',
    options: ['3R', '6R', '9R', 'R/9'],
    answer: 2,
    explain: 'Stretching by factor n gives R′ = n²R. With n = 3, R′ = 9R.'
  },
  {
    chapter: 'magnetism-emi', unit: 'Electromagnetism',
    q: 'When a proton enters a uniform magnetic field at 90° to the field, doubling its speed will:',
    options: ['Double its time period', 'Halve its time period', 'Double its orbit radius', 'Keep radius unchanged'],
    answer: 2,
    explain: 'Radius r = mv/(qB) doubles, while time period T = 2πm/(qB) is completely independent of speed.'
  },
  {
    chapter: 'magnetism-emi', unit: 'Electromagnetism',
    q: 'At resonance in a series LCR circuit driven by AC voltage, the power factor cosφ equals:',
    options: ['0', '1/√2', '1/2', '1'],
    answer: 3,
    explain: 'At resonance X_L = X_C, so impedance Z = R and power factor cosφ = R/Z = 1.'
  },
  {
    chapter: 'optics', unit: 'Optics',
    q: 'If a YDSE apparatus in air is fully immersed in water (μ = 4/3), the fringe width becomes:',
    options: ['(4/3)β', '(3/4)β', 'β (unchanged)', '(9/16)β'],
    answer: 1,
    explain: 'In water, λ′ = λ/μ, so β′ = λ′D/d = β/μ = (3/4)β.'
  },
  {
    chapter: 'optics', unit: 'Optics',
    q: 'Two thin lenses of powers +6 D and −2 D are kept in contact. The focal length of the combination is:',
    options: ['+25 cm', '−25 cm', '+50 cm', '+12.5 cm'],
    answer: 0,
    explain: 'P_eq = +6 + (−2) = +4 D ⇒ f = 1/P_eq = 0.25 m = +25 cm (converging).'
  },
  {
    chapter: 'modern-physics', unit: 'Modern Physics',
    q: 'In the photoelectric effect, increasing the intensity of monochromatic light (above threshold frequency) increases:',
    options: ['Stopping potential', 'Maximum KE of electrons', 'Saturation photocurrent', 'Threshold frequency'],
    answer: 2,
    explain: 'Higher intensity means more photons per second → more emitted electrons → higher saturation current. K_max depends only on frequency.'
  },
  {
    chapter: 'modern-physics', unit: 'Modern Physics',
    q: 'How many distinct spectral emission lines can a hydrogen atom emit when excited to the n = 4 state?',
    options: ['3', '4', '6', '10'],
    answer: 2,
    explain: 'Number of spectral lines = n(n − 1)/2 = 4(3)/2 = 6.'
  },
  {
    chapter: 'modern-physics', unit: 'Modern Physics',
    q: 'If a radioactive sample has half-life T_1/2 = 10 days, its mean life τ is approximately:',
    options: ['6.93 days', '10 days', '14.4 days', '20 days'],
    answer: 2,
    explain: 'τ = 1/λ = T_1/2 / 0.693 ≈ 1.443 × 10 ≈ 14.4 days.'
  }
];

window.GS7_CONSTANTS = [
  { name: 'Speed of light in vacuum (c)', value: '3.00 × 10⁸ m/s', dim: '[L T⁻¹]' },
  { name: 'Planck constant (h)', value: '6.626 × 10⁻³⁴ J·s', dim: '[M L² T⁻¹]' },
  { name: 'hc shortcut (Modern Physics)', value: '1240 eV·nm  (12400 eV·Å)', dim: '[M L³ T⁻²]' },
  { name: 'Universal gravitational const (G)', value: '6.67 × 10⁻¹¹ N·m²/kg²', dim: '[M⁻¹ L³ T⁻²]' },
  { name: 'Elementary charge (e)', value: '1.60 × 10⁻¹⁹ C', dim: '[A T]' },
  { name: 'Permittivity of free space (ε₀)', value: '8.85 × 10⁻¹² F/m (C²/N·m²)', dim: '[M⁻¹ L⁻³ T⁴ A²]' },
  { name: 'Coulomb constant (1/4πε₀)', value: '9.0 × 10⁹ N·m²/C²', dim: '[M L³ T⁻⁴ A⁻²]' },
  { name: 'Permeability of free space (μ₀)', value: '4π × 10⁻⁷ T·m/A (H/m)', dim: '[M L T⁻² A⁻²]' },
  { name: 'Universal gas constant (R)', value: '8.314 J/(mol·K) ≈ 2 cal/(mol·K)', dim: '[M L² T⁻² K⁻¹ mol⁻¹]' },
  { name: 'Boltzmann constant (k_B)', value: '1.38 × 10⁻²³ J/K', dim: '[M L² T⁻² K⁻¹]' },
  { name: 'Stefan-Boltzmann constant (σ)', value: '5.67 × 10⁻⁸ W/(m²·K⁴)', dim: '[M T⁻³ K⁻⁴]' },
  { name: 'Rydberg constant (R_H)', value: '1.097 × 10⁷ m⁻¹', dim: '[L⁻¹]' },
  { name: 'Electron mass (m_e)', value: '9.11 × 10⁻³¹ kg (0.511 MeV/c²)', dim: '[M]' },
  { name: 'Avogadro number (N_A)', value: '6.022 × 10²³ mol⁻¹', dim: '[mol⁻¹]' }
];

window.GS7_DIMENSIONS = [
  { qty: 'Force / Thrust', dim: '[M L T⁻²]', unit: 'N' },
  { qty: 'Work / Energy / Torque', dim: '[M L² T⁻²]', unit: 'J (N·m)' },
  { qty: 'Power', dim: '[M L² T⁻³]', unit: 'W' },
  { qty: 'Pressure / Stress / Young’s Modulus', dim: '[M L⁻¹ T⁻²]', unit: 'Pa' },
  { qty: 'Surface Tension', dim: '[M T⁻²]', unit: 'N/m' },
  { qty: 'Coefficient of Viscosity (η)', dim: '[M L⁻¹ T⁻¹]', unit: 'Pa·s' },
  { qty: 'Angular Momentum & Planck’s h', dim: '[M L² T⁻¹]', unit: 'J·s' },
  { qty: 'Electric Potential / EMF (V)', dim: '[M L² T⁻³ A⁻¹]', unit: 'V' },
  { qty: 'Resistance (R)', dim: '[M L² T⁻³ A⁻²]', unit: 'Ω' },
  { qty: 'Capacitance (C)', dim: '[M⁻¹ L⁻² T⁴ A²]', unit: 'F' },
  { qty: 'Inductance (L)', dim: '[M L² T⁻² A⁻²]', unit: 'H' },
  { qty: 'Magnetic Field (B)', dim: '[M T⁻² A⁻¹]', unit: 'T' },
  { qty: 'Magnetic Flux (Φ_B)', dim: '[M L² T⁻² A⁻¹]', unit: 'Wb' },
  { qty: 'Time constants: RC, L/R, √(LC)', dim: '[T]', unit: 's' }
];
