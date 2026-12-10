import { useEffect, useState } from 'react';
import {
  Activity,
  BatteryCharging,
  Footprints,
  Lightbulb,
  Power,
  Radar,
  RotateCcw,
  Server,
  Sparkles,
  Trash2,
  Zap,
} from 'lucide-react';
import {
  clearActivityApi,
  fetchDashboardState,
  resetDemoApi,
  simulateStepApi,
  updateControlsApi,
} from '../api/demoApi';
import {
  INITIAL_ACTIVITY_FEED,
  INITIAL_CHART_DATA,
  INITIAL_DEMO_STATE,
} from '../data/projectData';

export default function LiveDemoDashboard() {
  const [footsteps, setFootsteps] = useState(INITIAL_DEMO_STATE.footsteps);
  const [energyMj, setEnergyMj] = useState(INITIAL_DEMO_STATE.energyMj);
  const [batteryPercent, setBatteryPercent] = useState(
    INITIAL_DEMO_STATE.batteryPercent
  );
  const [mode, setMode] = useState(INITIAL_DEMO_STATE.mode);
  const [manualLedOn, setManualLedOn] = useState(INITIAL_DEMO_STATE.ledOn);
  const [motionDetected, setMotionDetected] = useState(
    INITIAL_DEMO_STATE.motionDetected
  );
  const [chartData, setChartData] = useState(INITIAL_CHART_DATA);
  const [activityFeed, setActivityFeed] = useState(INITIAL_ACTIVITY_FEED);
  const [backendConnected, setBackendConnected] = useState(false);
  const [storageMode, setStorageMode] = useState('offline');

  const applyServerState = (data) => {
    setFootsteps(data.footsteps);
    setEnergyMj(data.energyMj);
    setBatteryPercent(data.batteryPercent);
    setMode(data.mode);
    setManualLedOn(data.manualLedOn);
    setMotionDetected(data.motionDetected);
    setChartData(data.chartData);
    setActivityFeed(data.activityFeed);
    setBackendConnected(true);
    setStorageMode(data.storageMode || 'local-json-fallback');
  };

  useEffect(() => {
    let active = true;
    fetchDashboardState()
      .then((data) => {
        if (active) applyServerState(data);
      })
      .catch(() => {
        if (active) setBackendConnected(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // In Auto mode, LED turns ON when PIR motion is detected and battery > 0.
  // In Manual mode, the user's lighting toggle controls the LED directly.
  const isLedActive =
    batteryPercent > 0 && (mode === 'Auto' ? motionDetected : manualLedOn);

  const pushActivity = (title, detail, type) => {
    const newEntry = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      time: 'Just now',
      title,
      detail,
      type,
    };
    setActivityFeed((prev) => [newEntry, ...prev].slice(0, 6));
  };

  const handleSimulateStep = async () => {
    try {
      const data = await simulateStepApi();
      applyServerState(data);
      return;
    } catch {
      setBackendConnected(false);
    }

    const stepEnergy = 5;
    const nextSteps = footsteps + 1;
    const nextEnergy = energyMj + stepEnergy;
    const nextBattery = Math.min(100, batteryPercent + 1);

    setFootsteps(nextSteps);
    setEnergyMj(nextEnergy);
    setBatteryPercent(nextBattery);

    setChartData((prev) => {
      const updated = [...prev];
      const last = updated[updated.length - 1];
      updated[updated.length - 1] = {
        ...last,
        steps: last.steps + 1,
        energy: last.energy + stepEnergy,
      };
      return updated;
    });

    pushActivity(
      'Footstep impulse captured (Simulated)',
      `Step #${nextSteps} · +${stepEnergy} mJ added · Battery ${nextBattery}%`,
      'step'
    );
  };

  const handleModeChange = async (nextMode) => {
    if (nextMode === mode) return;
    try {
      const data = await updateControlsApi({ mode: nextMode });
      applyServerState(data);
      return;
    } catch {
      setBackendConnected(false);
    }

    setMode(nextMode);
    pushActivity(
      `Switched to ${nextMode} mode (Simulated)`,
      nextMode === 'Auto'
        ? 'LED output now responds automatically to PIR motion sensor.'
        : 'LED output is now controlled directly by the manual toggle.',
      'mode'
    );
  };

  const handleToggleMotion = async () => {
    const nextMotion = !motionDetected;
    try {
      const data = await updateControlsApi({ motionDetected: nextMotion });
      applyServerState(data);
      return;
    } catch {
      setBackendConnected(false);
    }

    setMotionDetected(nextMotion);
    pushActivity(
      nextMotion
        ? 'PIR motion detected (Simulated)'
        : 'No motion in corridor (Simulated)',
      mode === 'Auto'
        ? nextMotion
          ? 'Auto mode switched LED lighting ON.'
          : 'Auto mode switched LED lighting OFF to conserve energy.'
        : 'Motion state updated (Manual mode override active).',
      'motion'
    );
  };

  const handleToggleLed = async () => {
    if (mode !== 'Manual') return;
    const nextLed = !manualLedOn;
    try {
      const data = await updateControlsApi({ manualLedOn: nextLed });
      applyServerState(data);
      return;
    } catch {
      setBackendConnected(false);
    }

    setManualLedOn(nextLed);
    pushActivity(
      `Manual LED switched ${nextLed ? 'ON' : 'OFF'} (Simulated)`,
      nextLed
        ? 'Pathway LEDs illuminated using stored demo charge.'
        : 'Pathway LEDs turned off manually.',
      'led'
    );
  };

  const handleClearFeed = async () => {
    try {
      const data = await clearActivityApi();
      applyServerState(data);
      return;
    } catch {
      setBackendConnected(false);
    }
    setActivityFeed([]);
  };

  const handleResetDemo = async () => {
    try {
      const data = await resetDemoApi();
      applyServerState(data);
      return;
    } catch {
      setBackendConnected(false);
    }

    setFootsteps(0);
    setEnergyMj(0);
    setBatteryPercent(15);
    setMode('Auto');
    setManualLedOn(false);
    setMotionDetected(false);
    setChartData([
      { label: 'T-5', steps: 0, energy: 0 },
      { label: 'T-4', steps: 0, energy: 0 },
      { label: 'T-3', steps: 0, energy: 0 },
      { label: 'T-2', steps: 0, energy: 0 },
      { label: 'T-1', steps: 0, energy: 0 },
      { label: 'Now', steps: 0, energy: 0 },
    ]);
    setActivityFeed([]);
  };

  const maxChartEnergy = Math.max(
    100,
    ...chartData.map((point) => point.energy)
  );

  return (
    <section id="live-demo" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <Activity size={14} />
            <span>Interactive Full-Stack Prototype</span>
          </div>
          <h2 className="section-title">Live Demo Dashboard</h2>
          <p className="section-subtitle">
            Interact with the simulated microcontroller dashboard below. Simulate
            footsteps, toggle PIR motion detection, and switch between Auto and
            Manual LED lighting control.
          </p>
        </div>

        {/* Clear Simulated Demo Data Banner */}
        <div className="demo-banner" role="note" aria-label="Simulated Demo Data Notice">
          <div className="demo-banner-left">
            <span className="sim-tag">SIMULATED DEMO DATA</span>
            <span>
              All counters, charts, and sensor states are simulated demo values
              for presentation—no physical hardware sensors are connected.
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span
              className={`status-pill ${backendConnected ? 'active' : 'idle'}`}
              title="Backend API and Neon PostgreSQL connection status"
            >
              <Server size={13} />
              {!backendConnected
                ? 'Local Fallback Mode'
                : storageMode === 'neon-postgres'
                  ? 'Neon DB: Connected'
                  : 'API Connected (JSON Fallback)'}
            </span>
            <button
              type="button"
              className="btn-secondary"
              style={{ padding: '8px 14px', fontSize: '0.82rem' }}
              onClick={handleResetDemo}
            >
              <RotateCcw size={14} />
              Reset Demo
            </button>
          </div>
        </div>

        {/* Top 4 KPI Cards */}
        <div className="kpi-grid">
          <article className="glass-card kpi-card">
            <div className="kpi-top">
              <span className="kpi-icon">
                <Footprints size={20} />
              </span>
              <span className="sim-tag">SIMULATED DEMO DATA</span>
            </div>
            <div>
              <div className="kpi-value" data-testid="footsteps-value">
                {footsteps}
              </div>
              <div className="kpi-label">Total Footsteps Counted</div>
            </div>
            <div className="kpi-meta">Microcontroller step counter (Demo)</div>
          </article>

          <article className="glass-card kpi-card">
            <div className="kpi-top">
              <span className="kpi-icon" style={{ color: 'var(--lime-400)' }}>
                <Zap size={20} />
              </span>
              <span className="sim-tag">SIMULATED DEMO DATA</span>
            </div>
            <div>
              <div className="kpi-value" data-testid="energy-value">
                {energyMj} <span style={{ fontSize: '1rem', fontWeight: 500 }}>mJ</span>
              </div>
              <div className="kpi-label">Energy Harvested</div>
            </div>
            <div className="kpi-meta">+5 mJ simulated pulse per step</div>
          </article>

          <article className="glass-card kpi-card">
            <div className="kpi-top">
              <span className="kpi-icon">
                <BatteryCharging size={20} />
              </span>
              <span className="sim-tag">SIMULATED DEMO DATA</span>
            </div>
            <div>
              <div className="kpi-value" data-testid="battery-value">
                {batteryPercent}%
              </div>
              <div className="kpi-label">Battery / Capacitor Level</div>
            </div>
            <div className="progress-track" aria-label={`Battery charge ${batteryPercent}%`}>
              <div
                className="progress-fill"
                style={{ width: `${batteryPercent}%` }}
              />
            </div>
          </article>

          <article className="glass-card kpi-card">
            <div className="kpi-top">
              <div
                className={`led-bulb-preview ${isLedActive ? 'lit' : 'off'}`}
                aria-hidden="true"
              >
                <Lightbulb size={21} />
              </div>
              <span className="sim-tag">SIMULATED DEMO DATA</span>
            </div>
            <div>
              <div
                className="kpi-value"
                style={{
                  color: isLedActive ? 'var(--lime-300)' : 'var(--text-secondary)',
                }}
                data-testid="led-status-value"
              >
                {isLedActive ? 'LED ON' : 'LED OFF'}
              </div>
              <div className="kpi-label">
                LED Status · {mode} Mode
              </div>
            </div>
            <div className="kpi-meta">
              {mode === 'Auto'
                ? motionDetected
                  ? 'Active via PIR motion trigger'
                  : 'Standby until motion detected'
                : manualLedOn
                  ? 'Manually switched ON'
                  : 'Manually switched OFF'}
            </div>
          </article>
        </div>

        {/* Main Interactive Controls & Energy-Over-Time Chart */}
        <div className="dashboard-main-grid">
          {/* Interactive Control Panel */}
          <div className="glass-card panel-card">
            <div className="panel-header">
              <div>
                <h3 className="panel-title">Prototype Simulation Controls</h3>
                <span className="kpi-meta">SIMULATED DEMO DATA · API SYNCED</span>
              </div>
              <span
                className={`status-pill ${motionDetected ? 'active' : 'idle'}`}
                data-testid="motion-indicator"
              >
                <Radar size={14} />
                {motionDetected ? 'Motion Detected' : 'No Motion'}
              </span>
            </div>

            {/* Primary Simulate Step CTA */}
            <div
              style={{
                padding: '16px',
                borderRadius: '12px',
                background: 'var(--bg-inset)',
                border: '1px solid rgba(29, 78, 216, 0.22)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '14px',
                marginBottom: '16px',
              }}
            >
              <div>
                <div style={{ fontWeight: 600, marginBottom: '3px' }}>
                  Step onto the Piezo Tile
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Triggers a simulated piezo pulse, increments demo energy, and
                  updates the chart.
                </div>
              </div>
              <button
                type="button"
                className="btn-primary"
                onClick={handleSimulateStep}
              >
                <Footprints size={17} />
                Simulate a step
              </button>
            </div>

            <div className="controls-grid">
              {/* Auto / Manual Mode Control */}
              <div className="control-box">
                <div>
                  <div className="control-label">Lighting Control Mode</div>
                  <div className="control-hint">
                    Auto uses PIR motion; Manual gives direct switch control.
                  </div>
                </div>
                <div className="segmented-control" role="group" aria-label="Lighting Control Mode">
                  <button
                    type="button"
                    className={`segment-btn ${mode === 'Auto' ? 'active' : ''}`}
                    aria-pressed={mode === 'Auto'}
                    onClick={() => handleModeChange('Auto')}
                  >
                    Auto
                  </button>
                  <button
                    type="button"
                    className={`segment-btn ${mode === 'Manual' ? 'active' : ''}`}
                    aria-pressed={mode === 'Manual'}
                    onClick={() => handleModeChange('Manual')}
                  >
                    Manual
                  </button>
                </div>
              </div>

              {/* LED Lighting Toggle */}
              <div className="control-box">
                <div>
                  <div className="control-label">LED Lighting Toggle</div>
                  <div className="control-hint">
                    {mode === 'Auto'
                      ? 'Switch to Manual mode to override the LED directly.'
                      : 'Click to toggle the simulated LED array ON or OFF.'}
                  </div>
                </div>
                <button
                  type="button"
                  className={`toggle-btn ${isLedActive ? 'on' : ''}`}
                  disabled={mode === 'Auto'}
                  onClick={handleToggleLed}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <Power size={16} />
                    {isLedActive ? 'LED Power: ON' : 'LED Power: OFF'}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
                    {mode === 'Auto' ? 'LOCKED (AUTO)' : 'MANUAL'}
                  </span>
                </button>
              </div>

              {/* PIR Motion Sensor Simulation */}
              <div className="control-box" style={{ gridColumn: '1 / -1' }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                  }}
                >
                  <div>
                    <div className="control-label">
                      PIR Motion Sensor Simulation
                    </div>
                    <div className="control-hint">
                      Simulate pedestrian presence in front of the PIR sensor to
                      test Auto lighting behavior.
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`toggle-btn ${motionDetected ? 'on' : ''}`}
                    style={{ width: 'auto', minWidth: '210px' }}
                    onClick={handleToggleMotion}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <Radar size={16} />
                      {motionDetected ? 'Motion: Detected' : 'Motion: Clear'}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
                      TOGGLE
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Energy-Over-Time Chart */}
          <div className="glass-card panel-card">
            <div className="panel-header">
              <div>
                <h3 className="panel-title">Energy Harvested Over Time</h3>
                <span className="kpi-meta">SIMULATED DEMO DATA (mJ / INTERVAL)</span>
              </div>
              <Sparkles size={18} color="#1d4ed8" />
            </div>

            <div
              className="chart-surface"
              role="img"
              aria-label="Bar chart showing simulated energy harvested over recent intervals"
            >
              {chartData.map((point) => {
                const heightPercent = Math.max(
                  6,
                  Math.round((point.energy / maxChartEnergy) * 100)
                );
                return (
                  <div
                    key={point.label}
                    style={{
                      flex: 1,
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      gap: '8px',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        color: 'var(--royal-800)',
                      }}
                    >
                      {point.energy}
                    </span>
                    <div
                      style={{
                        width: '100%',
                        maxWidth: '42px',
                        height: `${heightPercent}%`,
                        borderRadius: '8px 8px 4px 4px',
                        background:
                          point.energy === 0
                            ? 'rgba(30, 58, 138, 0.14)'
                            : 'linear-gradient(180deg, var(--royal-600), var(--royal-800))',
                        boxShadow:
                          point.energy > 0
                            ? '0 6px 14px rgba(29, 78, 216, 0.2)'
                            : 'none',
                        transition: 'height 0.35s ease',
                      }}
                      title={`${point.label}: ${point.energy} mJ (${point.steps} simulated steps)`}
                    />
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {point.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <p
              style={{
                margin: '12px 0 0',
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
              }}
            >
              Each click on <strong>Simulate a step</strong> adds +5 mJ to the
              current interval bar (demo visualization only).
            </p>
          </div>
        </div>

        {/* Recent Activity Feed */}
        <div className="glass-card panel-card">
          <div className="panel-header">
            <div>
              <h3 className="panel-title">Recent Activity Feed</h3>
              <span className="kpi-meta">SIMULATED DEMO EVENT LOG</span>
            </div>
            {activityFeed.length > 0 && (
              <button
                type="button"
                className="btn-secondary"
                style={{ padding: '7px 12px', fontSize: '0.8rem' }}
                onClick={handleClearFeed}
              >
                <Trash2 size={14} />
                Clear Log
              </button>
            )}
          </div>

          {activityFeed.length === 0 ? (
            <div className="empty-state">
              <p style={{ margin: '0 0 10px', fontWeight: 600, color: 'var(--text-primary)' }}>
                No simulated events recorded yet
              </p>
              <p style={{ margin: '0 0 14px', fontSize: '0.88rem' }}>
                Click <strong>Simulate a step</strong> or toggle the motion and
                lighting controls above to populate this demo log.
              </p>
              <button
                type="button"
                className="btn-primary"
                style={{ padding: '9px 16px', fontSize: '0.85rem' }}
                onClick={handleSimulateStep}
              >
                <Footprints size={15} />
                Simulate first step
              </button>
            </div>
          ) : (
            <div className="activity-list">
              {activityFeed.map((item) => (
                <div key={item.id} className="activity-item">
                  <div>
                    <div className="activity-title">{item.title}</div>
                    <div className="activity-detail">{item.detail}</div>
                  </div>
                  <span className="activity-time">{item.time}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
