import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import {
  computeLedActive,
  createResetDemoState,
  loadDemoState,
  saveDemoState,
} from './src/demoStore.js';
import { isDatabaseConfigured, NeonDemoStore } from './src/neonDb.js';

dotenv.config();

const PORT = Number(process.env.PORT) || 5000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';
const DATA_MODE = process.env.DATA_MODE || 'SIMULATED_DEMO_DATA';
const STEP_ENERGY_MJ = Number(process.env.STEP_ENERGY_MJ) || 5;
const SIM_STATE_FILE = process.env.SIM_STATE_FILE || './data/demo-state.json';
const DATABASE_URL = process.env.DATABASE_URL || '';

const app = express();

const allowedOrigins = CORS_ORIGIN.split(',')
  .map((origin) => origin.trim().replace(/\/$/, ''))
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes('*')) {
        return callback(null, true);
      }
      const normalized = origin.replace(/\/$/, '');
      if (allowedOrigins.includes(normalized)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
  })
);
app.use(express.json());

let neonStore = null;
let storageMode = 'local-json-fallback';
let demoState = loadDemoState(SIM_STATE_FILE);

function buildDashboardPayload(state) {
  return {
    ...state,
    ledActive: computeLedActive(state),
    stepEnergyMj: STEP_ENERGY_MJ,
    dataMode: DATA_MODE,
    storageMode,
    updatedAt: new Date().toISOString(),
  };
}

function prependLocalActivity(title, detail, type) {
  const entry = {
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    time: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
    title,
    detail,
    type,
  };
  demoState.activityFeed = [entry, ...demoState.activityFeed].slice(0, 6);
}

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'footstep-lighting-backend',
    dataMode: DATA_MODE,
    storageMode,
    neonConfigured: Boolean(neonStore),
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/dashboard', async (_req, res, next) => {
  try {
    const state = neonStore ? await neonStore.getState() : demoState;
    res.json(buildDashboardPayload(state));
  } catch (err) {
    next(err);
  }
});

app.post('/api/steps/simulate', async (_req, res, next) => {
  try {
    if (neonStore) {
      const state = await neonStore.simulateStep(STEP_ENERGY_MJ);
      return res.json(buildDashboardPayload(state));
    }

    demoState.footsteps += 1;
    demoState.energyMj += STEP_ENERGY_MJ;
    demoState.batteryPercent = Math.min(100, demoState.batteryPercent + 1);

    const lastPoint = demoState.chartData[demoState.chartData.length - 1];
    if (lastPoint) {
      lastPoint.steps += 1;
      lastPoint.energy += STEP_ENERGY_MJ;
    }

    prependLocalActivity(
      'Footstep impulse captured (Simulated)',
      `Step #${demoState.footsteps} · +${STEP_ENERGY_MJ} mJ added · Battery ${demoState.batteryPercent}%`,
      'step'
    );

    saveDemoState(SIM_STATE_FILE, demoState);
    return res.json(buildDashboardPayload(demoState));
  } catch (err) {
    return next(err);
  }
});

app.patch('/api/controls', async (req, res, next) => {
  try {
    const { mode, manualLedOn, motionDetected } = req.body ?? {};

    if (mode !== undefined && mode !== 'Auto' && mode !== 'Manual') {
      return res.status(400).json({ error: 'mode must be "Auto" or "Manual"' });
    }

    if (neonStore) {
      const state = await neonStore.updateControls({
        mode,
        manualLedOn,
        motionDetected,
      });
      return res.json(buildDashboardPayload(state));
    }

    if (mode !== undefined && mode !== demoState.mode) {
      demoState.mode = mode;
      prependLocalActivity(
        `Switched to ${mode} mode (Simulated)`,
        mode === 'Auto'
          ? 'LED output now responds automatically to PIR motion sensor.'
          : 'LED output is now controlled directly by the manual toggle.',
        'mode'
      );
    }

    if (
      typeof motionDetected === 'boolean' &&
      motionDetected !== demoState.motionDetected
    ) {
      demoState.motionDetected = motionDetected;
      prependLocalActivity(
        motionDetected
          ? 'PIR motion detected (Simulated)'
          : 'No motion in corridor (Simulated)',
        demoState.mode === 'Auto'
          ? motionDetected
            ? 'Auto mode switched LED lighting ON.'
            : 'Auto mode switched LED lighting OFF to conserve energy.'
          : 'Motion state updated (Manual mode override active).',
        'motion'
      );
    }

    if (
      typeof manualLedOn === 'boolean' &&
      manualLedOn !== demoState.manualLedOn
    ) {
      demoState.manualLedOn = manualLedOn;
      prependLocalActivity(
        `Manual LED switched ${manualLedOn ? 'ON' : 'OFF'} (Simulated)`,
        manualLedOn
          ? 'Pathway LEDs illuminated using stored demo charge.'
          : 'Pathway LEDs turned off manually.',
        'led'
      );
    }

    saveDemoState(SIM_STATE_FILE, demoState);
    return res.json(buildDashboardPayload(demoState));
  } catch (err) {
    return next(err);
  }
});

app.delete('/api/activity', async (_req, res, next) => {
  try {
    if (neonStore) {
      const state = await neonStore.clearActivity();
      return res.json(buildDashboardPayload(state));
    }

    demoState.activityFeed = [];
    saveDemoState(SIM_STATE_FILE, demoState);
    return res.json(buildDashboardPayload(demoState));
  } catch (err) {
    return next(err);
  }
});

app.post('/api/demo/reset', async (_req, res, next) => {
  try {
    if (neonStore) {
      const state = await neonStore.resetDemo();
      return res.json(buildDashboardPayload(state));
    }

    demoState = createResetDemoState();
    saveDemoState(SIM_STATE_FILE, demoState);
    return res.json(buildDashboardPayload(demoState));
  } catch (err) {
    return next(err);
  }
});

app.use((err, _req, res, _next) => {
  console.error('[backend] Request error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

async function startServer() {
  if (isDatabaseConfigured(DATABASE_URL)) {
    try {
      const store = new NeonDemoStore(DATABASE_URL);
      await store.init();
      neonStore = store;
      storageMode = 'neon-postgres';
      console.log('[backend] Connected to Neon PostgreSQL database.');
    } catch (err) {
      console.error(
        '[backend] Failed to connect to Neon PostgreSQL; falling back to local JSON store:',
        err.message
      );
      neonStore = null;
      storageMode = 'local-json-fallback';
    }
  } else {
    console.log(
      '[backend] DATABASE_URL not set to a Neon connection string yet; using local JSON fallback.'
    );
  }

  app.listen(PORT, () => {
    console.log(
      `[backend] ${DATA_MODE} API listening on http://localhost:${PORT} (storage: ${storageMode})`
    );
  });
}

startServer();
