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
              <BatteryCharging size={17} color="#1d4ed8" />
              <span>Piezo → Rectifier → Storage</span>
            </div>
            <div className="hero-highlight-item">
              <Cpu size={17} color="#1e3a8a" />
              <span>Arduino / ESP32 Controller Option</span>
            </div>
            <div className="hero-highlight-item">
              <Lightbulb size={17} color="#1d4ed8" />
              <span>PIR Motion-Triggered LEDs</span>
            </div>
          </div>
        </div>

        {/* Custom Animated SVG System Visual */}
        <div className="glass-card hero-visual-card" aria-label="Animated diagram showing a person stepping on a smart piezo tile sending energy to a battery and LED lamp">
          <div className="hero-visual-header">
            <span>SYSTEM ENERGY FLOW CONCEPT</span>
            <span style={{ color: '#fde68a' }}>● ANIMATED PREVIEW</span>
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
                <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#fde68a" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.65" />
              </linearGradient>
              <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#93c5fd" />
                <stop offset="100%" stopColor="#fde68a" />
              </linearGradient>
              <radialGradient id="lampHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.7" />
                <stop offset="60%" stopColor="#fde68a" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Background floor plane */}
            <line
              x1="28"
              y1="280"
              x2="512"
              y2="280"
              stroke="rgba(250,246,238,0.28)"
              strokeWidth="2"
            />

            {/* Overhead/Pathway LED Lamp Glow */}
            <circle cx="448" cy="112" r="76" fill="url(#lampHalo)" className="svg-lamp-glow" />

            {/* Lamp Post */}
            <path
              d="M 480 280 L 480 62 Q 480 44 462 44 L 448 44 L 448 64"
              fill="none"
              stroke="#93c5fd"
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
              fill="#112052"
              stroke="#fde68a"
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
              fill="#fef3c7"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              SMART LED
            </text>

            {/* Stylized Person Stepping on Tile */}
            <g transform="translate(80, 96)">
              {/* Head */}
              <circle cx="38" cy="18" r="13" fill="#fde68a" opacity="0.95" />
              {/* Torso */}
              <path
                d="M 38 35 L 34 92"
                stroke="#faf6ee"
                strokeWidth="12"
                strokeLinecap="round"
              />
              {/* Swinging Arms */}
              <path
                d="M 36 46 L 14 76 M 38 46 L 62 72"
                stroke="#bfdbfe"
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Back Leg */}
              <path
                d="M 34 92 L 16 132 L 8 164"
                stroke="#bfdbfe"
                strokeWidth="9"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              {/* Front Stepping Leg pressing tile */}
              <path
                d="M 36 92 L 58 130 L 60 168"
                stroke="#faf6ee"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              {/* Stepping Shoe */}
              <rect x="52" y="164" width="24" height="9" rx="4" fill="#fde68a" />
            </g>

            {/* Smart Piezo Floor Tile */}
            <g className="svg-tile-press">
              <rect
                x="76"
                y="268"
                width="124"
                height="16"
                rx="5"
                fill="#1e3a8a"
                stroke="url(#tileGrad)"
                strokeWidth="2.5"
              />
              {/* Piezo sensor discs inside tile */}
              <circle cx="104" cy="276" r="4" fill="#93c5fd" />
              <circle cx="138" cy="276" r="4" fill="#fde68a" />
              <circle cx="172" cy="276" r="4" fill="#93c5fd" />
            </g>

            {/* Mechanical pressure ripple */}
            <ellipse
              cx="138"
              cy="268"
              rx="22"
              ry="6"
              fill="none"
              stroke="#fde68a"
              strokeWidth="2"
              className="svg-ripple"
            />
            <text
              x="138"
              y="306"
              textAnchor="middle"
              fill="#faf6ee"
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
              stroke="rgba(250, 246, 238, 0.25)"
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
                fill="#112052"
                stroke="#93c5fd"
                strokeWidth="2"
              />
              <text
                x="51"
                y="20"
                textAnchor="middle"
                fill="#bfdbfe"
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
                fill="#172b6b"
                stroke="#fde68a"
                strokeWidth="1.8"
              />
              <rect x="75" y="39" width="5" height="12" rx="1.5" fill="#fde68a" />
              {/* Charge bars */}
              <rect x="28" y="37" width="11" height="16" rx="2" fill="#93c5fd" />
              <rect x="42" y="37" width="11" height="16" rx="2" fill="#93c5fd" />
              <rect x="56" y="37" width="11" height="16" rx="2" fill="#fde68a" />
              <text
                x="51"
                y="74"
                textAnchor="middle"
                fill="#fef3c7"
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
              stroke="rgba(253, 230, 138, 0.28)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 390 226 L 448 226 L 448 84"
              fill="none"
              stroke="#fde68a"
              strokeWidth="4"
              strokeLinecap="round"
              className="svg-pulse-line"
            />
          </svg>

          <p
            style={{
              margin: '8px 0 0',
              fontSize: '0.8rem',
              color: '#dbeafe',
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
