import { ArrowRight, Play, Cpu, BatteryCharging, Lightbulb } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="overview" className="hero-section bg-grid-pattern">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <Cpu size={14} />
            <span>Student Innovation Prototype · Clean Energy</span>
          </div>

          <h1 className="hero-title">
            Every step can power a{' '}
            <span className="hero-title-accent">brighter path.</span>
          </h1>

          <p className="hero-desc">
            The <strong>Footstep Energy-Based Smart Lighting System</strong> captures
            mechanical pressure from everyday footsteps using piezoelectric sensors
            beneath a floor tile, rectifies and stores that electrical energy in a
            capacitor or battery, and intelligently powers low-energy LED lighting
            with microcontroller and motion-sensing logic.
          </p>

          <div className="hero-actions">
            <a href="#live-demo" className="btn-primary">
              <Play size={17} />
              View live demo
            </a>
            <a href="#how-it-works" className="btn-secondary">
              Explore the system
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="hero-highlights">
            <div className="hero-highlight-item">
              <BatteryCharging size={17} color="#2dd4bf" />
              <span>Piezo → Rectifier → Storage</span>
            </div>
            <div className="hero-highlight-item">
              <Cpu size={17} color="#a3e635" />
              <span>Arduino / ESP32 Controller Option</span>
            </div>
            <div className="hero-highlight-item">
              <Lightbulb size={17} color="#2dd4bf" />
              <span>PIR Motion-Triggered LEDs</span>
            </div>
          </div>
        </div>

        {/* Custom Animated SVG System Visual */}
        <div className="glass-card hero-visual-card" aria-label="Animated diagram showing a person stepping on a smart piezo tile sending energy to a battery and LED lamp">
          <div className="hero-visual-header">
            <span>SYSTEM ENERGY FLOW CONCEPT</span>
            <span style={{ color: 'var(--lime-400)' }}>● ANIMATED PREVIEW</span>
          </div>

          <svg
            viewBox="0 0 540 360"
            width="100%"
            height="auto"
            role="img"
            aria-labelledby="hero-diagram-title"
          >
            <title id="hero-diagram-title">
              Person stepping on a piezoelectric floor tile sending an energy pulse to a battery and LED lamp
            </title>

            <defs>
              <linearGradient id="tileGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#a3e635" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2dd4bf" />
                <stop offset="100%" stopColor="#a3e635" />
              </linearGradient>
              <radialGradient id="lampHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#a3e635" stopOpacity="0.55" />
                <stop offset="60%" stopColor="#2dd4bf" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Background floor plane */}
            <line
              x1="28"
              y1="280"
              x2="512"
              y2="280"
              stroke="rgba(148,163,184,0.22)"
              strokeWidth="2"
            />

            {/* Overhead/Pathway LED Lamp Glow */}
            <circle cx="448" cy="112" r="76" fill="url(#lampHalo)" className="svg-lamp-glow" />

            {/* Lamp Post */}
            <path
              d="M 480 280 L 480 62 Q 480 44 462 44 L 448 44 L 448 64"
              fill="none"
              stroke="#64748b"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* LED Fixture */}
            <rect
              x="424"
              y="64"
              width="48"
              height="14"
              rx="6"
              fill="#0f172a"
              stroke="#a3e635"
              strokeWidth="2"
            />
            {/* LED Light Rays */}
            <polygon
              points="430,78 466,78 492,205 404,205"
              fill="url(#lampHalo)"
              className="svg-lamp-glow"
            />
            <text
              x="448"
              y="32"
              textAnchor="middle"
              fill="#bef264"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              SMART LED
            </text>

            {/* Stylized Person Stepping on Tile */}
            <g transform="translate(80, 96)">
              {/* Head */}
              <circle cx="38" cy="18" r="13" fill="#2dd4bf" opacity="0.9" />
              {/* Torso */}
              <path
                d="M 38 35 L 34 92"
                stroke="#e2e8f0"
                strokeWidth="12"
                strokeLinecap="round"
              />
              {/* Swinging Arms */}
              <path
                d="M 36 46 L 14 76 M 38 46 L 62 72"
                stroke="#94a3b8"
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Back Leg */}
              <path
                d="M 34 92 L 16 132 L 8 164"
                stroke="#94a3b8"
                strokeWidth="9"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              {/* Front Stepping Leg pressing tile */}
              <path
                d="M 36 92 L 58 130 L 60 168"
                stroke="#f8fafc"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              {/* Stepping Shoe */}
              <rect x="52" y="164" width="24" height="9" rx="4" fill="#a3e635" />
            </g>

            {/* Smart Piezo Floor Tile */}
            <g className="svg-tile-press">
              <rect
                x="76"
                y="268"
                width="124"
                height="16"
                rx="5"
                fill="#0f2342"
                stroke="url(#tileGrad)"
                strokeWidth="2.5"
              />
              {/* Piezo sensor discs inside tile */}
              <circle cx="104" cy="276" r="4" fill="#2dd4bf" />
              <circle cx="138" cy="276" r="4" fill="#a3e635" />
              <circle cx="172" cy="276" r="4" fill="#2dd4bf" />
            </g>

            {/* Mechanical pressure ripple */}
            <ellipse
              cx="138"
              cy="268"
              rx="22"
              ry="6"
              fill="none"
              stroke="#a3e635"
              strokeWidth="2"
              className="svg-ripple"
            />
            <text
              x="138"
              y="306"
              textAnchor="middle"
              fill="#2dd4bf"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              PIEZO FLOOR TILE
            </text>

            {/* Energy Pulse Path: Tile -> Rectifier/Battery -> LED Lamp */}
            <path
              d="M 200 276 L 260 276 L 260 226 L 288 226"
              fill="none"
              stroke="rgba(45, 212, 191, 0.28)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 200 276 L 260 276 L 260 226 L 288 226"
              fill="none"
              stroke="url(#flowGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              className="svg-pulse-line"
            />

            {/* Rectifier + Battery Storage Unit */}
            <g transform="translate(288, 184)">
              <rect
                x="0"
                y="0"
                width="102"
                height="84"
                rx="12"
                fill="#0b1730"
                stroke="#2dd4bf"
                strokeWidth="2"
              />
              <text
                x="51"
                y="20"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
              >
                RECTIFIER + MCU
              </text>
              {/* Battery body */}
              <rect
                x="23"
                y="32"
                width="52"
                height="26"
                rx="4"
                fill="#050b18"
                stroke="#a3e635"
                strokeWidth="1.8"
              />
              <rect x="75" y="39" width="5" height="12" rx="1.5" fill="#a3e635" />
              {/* Charge bars */}
              <rect x="28" y="37" width="11" height="16" rx="2" fill="#2dd4bf" />
              <rect x="42" y="37" width="11" height="16" rx="2" fill="#2dd4bf" />
              <rect x="56" y="37" width="11" height="16" rx="2" fill="#a3e635" />
              <text
                x="51"
                y="74"
                textAnchor="middle"
                fill="#bef264"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
              >
                STORED DC
              </text>
            </g>

            {/* Energy Pulse Path: Battery -> LED Lamp */}
            <path
              d="M 390 226 L 448 226 L 448 84"
              fill="none"
              stroke="rgba(163, 230, 53, 0.25)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 390 226 L 448 226 L 448 84"
              fill="none"
              stroke="#a3e635"
              strokeWidth="4"
              strokeLinecap="round"
              className="svg-pulse-line"
            />
          </svg>

          <p
            style={{
              margin: '8px 0 0',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              textAlign: 'center',
            }}
          >
            Mechanical stress → AC pulse → Rectified DC storage → Motion-aware LED output
          </p>
        </div>
      </div>
    </section>
  );
}
