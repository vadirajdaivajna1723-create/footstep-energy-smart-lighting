-- Neon PostgreSQL schema for Footstep Energy-Based Smart Lighting System
-- Stores simulated prototype demo state, interval energy chart data, and activity logs.

CREATE TABLE IF NOT EXISTS demo_system_state (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  footsteps INTEGER NOT NULL DEFAULT 128,
  energy_mj INTEGER NOT NULL DEFAULT 640,
  battery_percent INTEGER NOT NULL DEFAULT 68,
  mode TEXT NOT NULL DEFAULT 'Auto' CHECK (mode IN ('Auto', 'Manual')),
  manual_led_on BOOLEAN NOT NULL DEFAULT TRUE,
  motion_detected BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS demo_energy_intervals (
  sort_order INTEGER PRIMARY KEY,
  label TEXT NOT NULL,
  steps INTEGER NOT NULL DEFAULT 0,
  energy INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS demo_activity_logs (
  id TEXT PRIMARY KEY,
  time_label TEXT NOT NULL,
  title TEXT NOT NULL,
  detail TEXT NOT NULL,
  event_type TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
