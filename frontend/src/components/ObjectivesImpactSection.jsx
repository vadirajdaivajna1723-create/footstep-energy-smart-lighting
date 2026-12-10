import {
  Building2,
  CheckCircle2,
  Compass,
  Footprints,
  MapPin,
  TrainFront,
  Trees,
} from 'lucide-react';
import { APPLICATION_AREAS, PROJECT_OBJECTIVES } from '../data/projectData';

const AREA_ICONS = [Building2, Footprints, TrainFront, Trees];

export default function ObjectivesImpactSection() {
  return (
    <section id="objectives" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <Compass size={14} />
            <span>Goals & Use Cases</span>
          </div>
          <h2 className="section-title">Project Objectives & Potential Impact</h2>
          <p className="section-subtitle">
            Focused on demonstrating renewable micro-energy harvesting, digital
            monitoring, and automated pathway lighting for high-footfall environments.
          </p>
        </div>

        <div className="two-col-grid">
          {/* Objectives Column */}
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                margin: '0 0 16px',
              }}
            >
              Core Engineering Objectives
            </h3>
            <div className="list-stack">
              {PROJECT_OBJECTIVES.map((obj) => (
                <article key={obj.title} className="glass-card objective-item">
                  <span className="objective-icon">
                    <CheckCircle2 size={19} />
                  </span>
                  <div>
                    <h3>{obj.title}</h3>
                    <p>{obj.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Application Areas Column */}
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                margin: '0 0 16px',
              }}
            >
              Potential Application Areas
            </h3>
            <div className="impact-cards">
              {APPLICATION_AREAS.map((area, index) => {
                const Icon = AREA_ICONS[index] || MapPin;
                return (
                  <article key={area.title} className="glass-card impact-card">
                    <span className="kpi-icon">
                      <Icon size={19} />
                    </span>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </article>
                );
              })}
            </div>

            <div
              className="glass-card"
              style={{
                marginTop: '14px',
                padding: '16px 18px',
                borderColor: 'rgba(45, 212, 191, 0.28)',
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: '0.86rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--teal-400)' }}>Prototype Scope Note:</strong>{' '}
                These scenarios illustrate potential real-world contexts for
                low-power indicator and smart pathway lighting. Actual energy
                yield depends on tile design, pedestrian traffic, and circuit
                tuning.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
