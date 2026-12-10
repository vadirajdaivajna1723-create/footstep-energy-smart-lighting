import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Pool } from 'pg';
import {
  createInitialDemoState,
  createResetDemoState,
} from './demoStore.js';

/**
 * Checks whether DATABASE_URL looks like a real PostgreSQL / Neon URI
 * rather than an unedited placeholder.
 */
export function isDatabaseConfigured(databaseUrl) {
  if (!databaseUrl) return false;
  const trimmed = databaseUrl.trim();
  if (!trimmed) return false;
  if (
    trimmed.includes('USER:PASSWORD') ||
    trimmed.includes('YOUR_NEON_HOST') ||
    trimmed.includes('your-neon-host')
  ) {
    return false;
  }
  return trimmed.startsWith('postgres://') || trimmed.startsWith('postgresql://');
}

export class NeonDemoStore {
  constructor(databaseUrl) {
    const isLocal =
      databaseUrl.includes('localhost') || databaseUrl.includes('127.0.0.1');

    this.pool = new Pool({
      connectionString: databaseUrl,
      ssl: isLocal ? false : { rejectUnauthorized: false },
    });
  }

  async init() {
    const currentDir = path.dirname(fileURLToPath(import.meta.url));
    const schemaPath = path.resolve(currentDir, '../sql/schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    await this.pool.query(schemaSql);

    const existing = await this.pool.query(
      'SELECT id FROM demo_system_state WHERE id = 1'
    );
    if (existing.rowCount === 0) {
      await this.seedState(createInitialDemoState());
    }
  }

  async seedState(seed) {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      await client.query('DELETE FROM demo_activity_logs');
      await client.query('DELETE FROM demo_energy_intervals');
      await client.query('DELETE FROM demo_system_state');

      await client.query(
        `INSERT INTO demo_system_state
          (id, footsteps, energy_mj, battery_percent, mode, manual_led_on, motion_detected)
         VALUES (1, $1, $2, $3, $4, $5, $6)`,
        [
          seed.footsteps,
          seed.energyMj,
          seed.batteryPercent,
          seed.mode,
          seed.manualLedOn,
          seed.motionDetected,
        ]
      );

      for (let i = 0; i < seed.chartData.length; i += 1) {
        const pt = seed.chartData[i];
        await client.query(
          `INSERT INTO demo_energy_intervals (sort_order, label, steps, energy)
           VALUES ($1, $2, $3, $4)`,
          [i, pt.label, pt.steps, pt.energy]
        );
      }

      for (const item of seed.activityFeed) {
        await client.query(
          `INSERT INTO demo_activity_logs (id, time_label, title, detail, event_type)
           VALUES ($1, $2, $3, $4, $5)`,
          [item.id, item.time, item.title, item.detail, item.type]
        );
      }

      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  }

  async getState() {
    const [stateRes, chartRes, logsRes] = await Promise.all([
      this.pool.query(
        `SELECT footsteps, energy_mj, battery_percent, mode, manual_led_on, motion_detected
         FROM demo_system_state WHERE id = 1`
      ),
      this.pool.query(
        `SELECT label, steps, energy
         FROM demo_energy_intervals
         ORDER BY sort_order ASC`
      ),
      this.pool.query(
        `SELECT id, time_label, title, detail, event_type
         FROM demo_activity_logs
         ORDER BY created_at DESC
         LIMIT 6`
      ),
    ]);

    const row = stateRes.rows[0];
    return {
      footsteps: row.footsteps,
      energyMj: row.energy_mj,
      batteryPercent: row.battery_percent,
      mode: row.mode,
      manualLedOn: row.manual_led_on,
      motionDetected: row.motion_detected,
      chartData: chartRes.rows.map((r) => ({
        label: r.label,
        steps: r.steps,
        energy: r.energy,
      })),
      activityFeed: logsRes.rows.map((r) => ({
        id: r.id,
        time: r.time_label,
        title: r.title,
        detail: r.detail,
        type: r.event_type,
      })),
    };
  }

  async simulateStep(stepEnergyMj) {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');

      const updateRes = await client.query(
        `UPDATE demo_system_state
         SET footsteps = footsteps + 1,
             energy_mj = energy_mj + $1,
             battery_percent = LEAST(100, battery_percent + 1),
             updated_at = NOW()
         WHERE id = 1
         RETURNING footsteps, energy_mj, battery_percent`,
        [stepEnergyMj]
      );

      const updated = updateRes.rows[0];

      await client.query(
        `UPDATE demo_energy_intervals
         SET steps = steps + 1,
             energy = energy + $1
         WHERE sort_order = (SELECT MAX(sort_order) FROM demo_energy_intervals)`,
        [stepEnergyMj]
      );

      const entryId = `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const timeLabel = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });

      await client.query(
        `INSERT INTO demo_activity_logs (id, time_label, title, detail, event_type)
         VALUES ($1, $2, $3, $4, $5)`,
        [
          entryId,
          timeLabel,
          'Footstep impulse captured (Simulated)',
          `Step #${updated.footsteps} · +${stepEnergyMj} mJ added · Battery ${updated.battery_percent}%`,
          'step',
        ]
      );

      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }

    return this.getState();
  }

  async updateControls({ mode, manualLedOn, motionDetected }) {
    const current = await this.getState();
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');

      const nextMode = mode ?? current.mode;
      const nextMotion =
        typeof motionDetected === 'boolean'
          ? motionDetected
          : current.motionDetected;
      const nextManualLed =
        typeof manualLedOn === 'boolean' ? manualLedOn : current.manualLedOn;

      await client.query(
        `UPDATE demo_system_state
         SET mode = $1,
             motion_detected = $2,
             manual_led_on = $3,
             updated_at = NOW()
         WHERE id = 1`,
        [nextMode, nextMotion, nextManualLed]
      );

      const logEvent = async (title, detail, type) => {
        const entryId = `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        const timeLabel = new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
        await client.query(
          `INSERT INTO demo_activity_logs (id, time_label, title, detail, event_type)
           VALUES ($1, $2, $3, $4, $5)`,
          [entryId, timeLabel, title, detail, type]
        );
      };

      if (mode !== undefined && mode !== current.mode) {
        await logEvent(
          `Switched to ${mode} mode (Simulated)`,
          mode === 'Auto'
            ? 'LED output now responds automatically to PIR motion sensor.'
            : 'LED output is now controlled directly by the manual toggle.',
          'mode'
        );
      }

      if (
        typeof motionDetected === 'boolean' &&
        motionDetected !== current.motionDetected
      ) {
        await logEvent(
          motionDetected
            ? 'PIR motion detected (Simulated)'
            : 'No motion in corridor (Simulated)',
          nextMode === 'Auto'
            ? motionDetected
              ? 'Auto mode switched LED lighting ON.'
              : 'Auto mode switched LED lighting OFF to conserve energy.'
            : 'Motion state updated (Manual mode override active).',
          'motion'
        );
      }

      if (
        typeof manualLedOn === 'boolean' &&
        manualLedOn !== current.manualLedOn
      ) {
        await logEvent(
          `Manual LED switched ${manualLedOn ? 'ON' : 'OFF'} (Simulated)`,
          manualLedOn
            ? 'Pathway LEDs illuminated using stored demo charge.'
            : 'Pathway LEDs turned off manually.',
          'led'
        );
      }

      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }

    return this.getState();
  }

  async clearActivity() {
    await this.pool.query('DELETE FROM demo_activity_logs');
    return this.getState();
  }

  async resetDemo() {
    await this.seedState(createResetDemoState());
    return this.getState();
  }
}
