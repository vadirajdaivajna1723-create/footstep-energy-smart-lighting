import fs from 'node:fs';
import path from 'node:path';

/**
 * Creates a fresh default simulated demo state.
 * All numbers are frontend/backend demo placeholders (not physical sensor data).
 */
export function createInitialDemoState() {
  return {
    footsteps: 128,
    energyMj: 640,
    batteryPercent: 68,
    mode: 'Auto',
    manualLedOn: true,
    motionDetected: true,
    chartData: [
      { label: 'T-5', steps: 12, energy: 60 },
      { label: 'T-4', steps: 19, energy: 95 },
      { label: 'T-3', steps: 15, energy: 75 },
      { label: 'T-2', steps: 28, energy: 140 },
      { label: 'T-1', steps: 24, energy: 120 },
      { label: 'Now', steps: 30, energy: 150 },
    ],
    activityFeed: [
      {
        id: 'act-1',
        time: 'Just now',
        title: 'Footstep impulse captured (Simulated)',
        detail: '+1 step · +5 mJ added to storage buffer',
        type: 'step',
      },
      {
        id: 'act-2',
        time: '12s ago',
        title: 'PIR motion sensor active (Simulated)',
        detail: 'Auto mode enabled LED corridor illumination',
        type: 'motion',
      },
      {
        id: 'act-3',
        time: '35s ago',
        title: 'Storage level updated (Simulated)',
        detail: 'Battery buffer reached 68% demo charge',
        type: 'battery',
      },
    ],
  };
}

/**
 * Creates a zeroed demo state when the user clicks "Reset Demo".
 */
export function createResetDemoState() {
  return {
    footsteps: 0,
    energyMj: 0,
    batteryPercent: 15,
    mode: 'Auto',
    manualLedOn: false,
    motionDetected: false,
    chartData: [
      { label: 'T-5', steps: 0, energy: 0 },
      { label: 'T-4', steps: 0, energy: 0 },
      { label: 'T-3', steps: 0, energy: 0 },
      { label: 'T-2', steps: 0, energy: 0 },
      { label: 'T-1', steps: 0, energy: 0 },
      { label: 'Now', steps: 0, energy: 0 },
    ],
    activityFeed: [],
  };
}

/**
 * Computes whether the simulated LED should be illuminated.
 */
export function computeLedActive(state) {
  return (
    state.batteryPercent > 0 &&
    (state.mode === 'Auto' ? state.motionDetected : state.manualLedOn)
  );
}

/**
 * Loads simulated state from disk or creates a new file on first run.
 */
export function loadDemoState(stateFilePath) {
  const resolved = path.resolve(stateFilePath);
  if (!fs.existsSync(resolved)) {
    const initial = createInitialDemoState();
    saveDemoState(resolved, initial);
    return initial;
  }

  try {
    const raw = fs.readFileSync(resolved, 'utf8');
    return JSON.parse(raw);
  } catch {
    const initial = createInitialDemoState();
    saveDemoState(resolved, initial);
    return initial;
  }
}

/**
 * Persists simulated demo state to disk as readable JSON.
 */
export function saveDemoState(stateFilePath, state) {
  const resolved = path.resolve(stateFilePath);
  fs.mkdirSync(path.dirname(resolved), { recursive: true });
  fs.writeFileSync(resolved, JSON.stringify(state, null, 2), 'utf8');
}
