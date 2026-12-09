import { BatteryPlus, Cloud, GraduationCap, SunMedium } from 'lucide-react';
import { FUTURE_SCOPE_ITEMS } from '../data/projectData';

const FUTURE_ICONS = [Cloud, BatteryPlus, SunMedium];

export default function AboutFutureScopeSection() {
  return (
    <>
      <section id="about" className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">
              <GraduationCap size={14} />
              <span>Project Summary</span>
            </div>
            <h2 className="section-title">About the Project & Future Scope</h2>
            <p className="section-subtitle">
              A student-built clean-energy concept combining mechanical energy
              harvesting with microcontroller automation.
            </p>
          </div>

          <div className="glass-card about-card">
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.3rem',
                margin: '0 0 10px',
              }}
            >
              Footstep Energy-Based Smart Lighting System
            </h3>
            <p style={{ margin: '0 0 12px', color: 'var(--text-secondary)' }}>
              This college mini-project explores how everyday human movement can
              supplement low-power smart lighting. By embedding piezoelectric
              transducers beneath a floor tile, each step produces an electrical
              pulse that is rectified, buffered in a capacitor or rechargeable
              battery, and regulated to power LEDs.
            </p>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
              On the control side, the design supports flexible prototype options:
              an <strong>Arduino Uno</strong> with an optional local{' '}
              <strong>LCD readout</strong> for bench demonstrations, or an{' '}
              <strong>ESP32</strong> microcontroller for wireless{' '}
              <strong>IoT dashboard</strong> monitoring, paired with a PIR motion
              sensor so illumination turns on only when needed.
            </p>

            <div style={{ marginTop: '28px' }}>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.2rem',
                  margin: '0 0 6px',
                  color: 'var(--lime-300)',
                }}
              >
                Future Scope
              </h3>
              <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                Planned enhancements to expand the prototype beyond a single
                demonstration tile:
              </p>

              <div className="future-grid">
                {FUTURE_SCOPE_ITEMS.map((item, idx) => {
                  const Icon = FUTURE_ICONS[idx] || Cloud;
                  return (
                    <article
                      key={item.title}
                      className="glass-card future-card"
                      style={{ background: 'rgba(6, 13, 27, 0.72)' }}
                    >
                      <span className="kpi-icon">
                        <Icon size={20} />
                      </span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong style={{ color: 'var(--text-primary)' }}>
              Footstep Energy-Based Smart Lighting System
            </strong>{' '}
            · College Engineering Project Prototype
          </div>
          <div>
            Frontend-only interactive demonstration · All dashboard values are{' '}
            <span style={{ color: 'var(--amber-400)' }}>SIMULATED DEMO DATA</span>
          </div>
        </div>
      </footer>
    </>
  );
}
