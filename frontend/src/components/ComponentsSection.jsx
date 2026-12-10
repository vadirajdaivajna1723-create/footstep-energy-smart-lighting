import {
  BatteryCharging,
  CircuitBoard,
  Cpu,
  Disc,
  Gauge,
  Lightbulb,
  Radar,
} from 'lucide-react';
import { HARDWARE_COMPONENTS } from '../data/projectData';

const COMPONENT_ICONS = {
  piezo: Disc,
  rectifier: CircuitBoard,
  storage: BatteryCharging,
  mcu: Cpu,
  pir: Radar,
  dcdc: Gauge,
  led: Lightbulb,
};

export default function ComponentsSection() {
  return (
    <section id="components" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <CircuitBoard size={14} />
            <span>Hardware Architecture</span>
          </div>
          <h2 className="section-title">Key System Components</h2>
          <p className="section-subtitle">
            Each stage uses accessible electronics suited for an academic
            prototype. Controller and display choices such as Arduino Uno, ESP32,
            local LCD, or IoT dashboards can be selected based on prototype needs.
          </p>
        </div>

        <div className="components-grid">
          {HARDWARE_COMPONENTS.map((comp) => {
            const Icon = COMPONENT_ICONS[comp.id] || CircuitBoard;
            return (
              <article key={comp.id} className="glass-card component-card">
                <div className="component-header">
                  <span className="kpi-icon">
                    <Icon size={20} />
                  </span>
                  <span className="component-badge">{comp.badge}</span>
                </div>
                <div>
                  <h3>{comp.name}</h3>
                  <div className="component-category">{comp.category}</div>
                </div>
                <p>{comp.role}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
