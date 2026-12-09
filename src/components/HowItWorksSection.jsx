import {
  BatteryCharging,
  Cpu,
  Footprints,
  GitBranch,
  Lightbulb,
  Waves,
  ArrowRight,
} from 'lucide-react';
import { HOW_IT_WORKS_STAGES } from '../data/projectData';

const STAGE_ICONS = [
  Footprints,
  Waves,
  GitBranch,
  BatteryCharging,
  Cpu,
  Lightbulb,
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <GitBranch size={14} />
            <span>Working Principle</span>
          </div>
          <h2 className="section-title">How It Works: Step-by-Step Energy Flow</h2>
          <p className="section-subtitle">
            From mechanical pressure beneath a floor tile to smart LED illumination,
            the prototype follows a clear six-stage energy conversion and control
            sequence.
          </p>
        </div>

        {/* Compact Sequence Strip */}
        <div
          className="glass-card"
          style={{
            padding: '14px 18px',
            marginBottom: '26px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '10px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
          }}
          aria-label="Process Sequence Summary"
        >
          {HOW_IT_WORKS_STAGES.map((stage, idx) => (
            <span
              key={stage.step}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}
            >
              <span
                style={{
                  color:
                    stage.accent === 'lime' ? 'var(--lime-300)' : 'var(--teal-400)',
                  fontWeight: 600,
                }}
              >
                {stage.title}
              </span>
              {idx < HOW_IT_WORKS_STAGES.length - 1 && (
                <ArrowRight size={14} color="#64748b" />
              )}
            </span>
          ))}
        </div>

        <div className="flow-grid">
          {HOW_IT_WORKS_STAGES.map((stage, index) => {
            const Icon = STAGE_ICONS[index] || Cpu;
            return (
              <article key={stage.step} className="glass-card flow-card">
                <div className="flow-step-row">
                  <span className="flow-step-num">STAGE {stage.step}</span>
                  <span className="flow-short-tag">{stage.shortTag}</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '10px',
                  }}
                >
                  <span
                    className="kpi-icon"
                    style={{
                      color:
                        stage.accent === 'lime'
                          ? 'var(--lime-400)'
                          : 'var(--teal-400)',
                    }}
                  >
                    <Icon size={20} />
                  </span>
                  <h3 style={{ margin: 0 }}>{stage.title}</h3>
                </div>
                <p>{stage.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
