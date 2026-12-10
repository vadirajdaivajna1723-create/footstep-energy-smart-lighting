# Footstep Energy-Based Smart Lighting System

A full-stack prototype built with **React + Vite** (`frontend/`) and **Node.js + Express** (`backend/`) for a college engineering project presentation. It demonstrates how piezoelectric floor tiles can harvest mechanical footstep energy, store it for low-power LED illumination, and integrate with microcontroller and motion-sensing control logic.

> **Prototype Notice:** All telemetry, charts, and activity logs in the Live Demo Dashboard use **SIMULATED DEMO DATA**. No physical hardware, sensors, or external cloud services are connected.

---

## Key Features

- **Project Overview & Animated Diagram** (`frontend/src/components/HeroSection.jsx`)
  - Presents the concept (*"Every step can power a brighter path."*) with quick navigation to the live demo and system flow.
  - Custom animated SVG diagram illustrating a person stepping onto a piezoelectric tile, energy flowing through a rectifier and storage stage, and powering an LED lamp.
- **Full-Stack Live Demo Dashboard** (`frontend/src/components/LiveDemoDashboard.jsx` + `backend/server.js`)
  - Clearly labeled **SIMULATED DEMO DATA** cards for **Total Footsteps Counted**, **Energy Harvested (mJ)**, **Battery / Capacitor Level (%)**, and **LED Status**.
  - **Simulate a step** button calls the backend API (`POST /api/steps/simulate`) to increment footsteps, energy, battery level, chart data, and activity feed—persisting demo state to `backend/data/demo-state.json` (with automatic local fallback if the backend is offline).
  - **Auto / Manual** lighting control mode, **LED Lighting Toggle**, **PIR Motion Sensor Simulation** toggle, and **Reset Demo** with an empty state.
- **How It Works & Hardware Components**
  - Six-stage conversion flow (`Footstep → Piezoelectric Sensor → Bridge Rectifier → Charging / Storage → Microcontroller → LED Lighting`).
  - Hardware cards covering piezoelectric sensors, bridge rectifier, capacitor / rechargeable battery, Arduino Uno / ESP32 (as prototype controller options), PIR motion sensor, DC–DC converter, and LED lights.
- **Objectives, Impact & Future Scope**
  - Summarizes engineering goals, potential application areas (college corridors, pedestrian walkways, railway stations, public spaces), and future scope (IoT monitoring, improved energy storage, and hybrid solar integration).

---

## Environment Variables (`.env`)

Both `backend/.env` and `frontend/.env` are created (alongside `.env.example` templates):

### `backend/.env`
```env
PORT=5000
CORS_ORIGIN=http://localhost:5173
DATA_MODE=SIMULATED_DEMO_DATA
STEP_ENERGY_MJ=5
SIM_STATE_FILE=./data/demo-state.json

# Paste your Neon PostgreSQL connection string below:
DATABASE_URL=postgresql://USER:PASSWORD@YOUR_NEON_HOST.neon.tech/neondb?sslmode=require
```

> **Neon PostgreSQL Setup:** Create a project at [Neon](https://console.neon.tech), copy your connection string into `DATABASE_URL` in `backend/.env`, and restart the backend. The server automatically runs `backend/sql/schema.sql` to create `demo_system_state`, `demo_energy_intervals`, and `demo_activity_logs` and seeds initial simulated demo values. If `DATABASE_URL` is left blank, the backend automatically falls back to `backend/data/demo-state.json`.

### `frontend/.env`
```env
VITE_API_BASE_URL=http://localhost:5000
VITE_APP_NAME=Footstep Energy-Based Smart Lighting System
VITE_DATA_MODE=SIMULATED_DEMO_DATA
```

---

## Project Structure

```text
├── .gitignore
├── package.json
├── README.md
├── backend/
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   └── src/
│       └── demoStore.js
└── frontend/
    ├── .env
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── index.css
        ├── main.jsx
        ├── api/
        │   └── demoApi.js
        ├── data/
        │   └── projectData.js
        └── components/
            ├── Navbar.jsx
            ├── HeroSection.jsx
            ├── LiveDemoDashboard.jsx
            ├── HowItWorksSection.jsx
            ├── ComponentsSection.jsx
            ├── ObjectivesImpactSection.jsx
            └── AboutFutureScopeSection.jsx
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm --prefix backend install
npm --prefix frontend install
```
*(On Windows PowerShell, use `npm.cmd` if `npm.ps1` is blocked by execution policy.)*

### 2. Run Backend & Frontend

Open two terminals (or use the root convenience scripts):

Terminal 1 — Backend API (`http://localhost:5000`):
```bash
npm --prefix backend run dev
```

Terminal 2 — Frontend UI (`http://localhost:5173`):
```bash
npm --prefix frontend run dev
```

### 3. Production Build (Frontend)

```bash
npm --prefix frontend run build
```

---

## Backend API Endpoints (Simulated Demo)

- `GET /api/health` — Health check & data mode status
- `GET /api/dashboard` — Fetch current simulated dashboard telemetry
- `POST /api/steps/simulate` — Increment simulated footstep & energy values
- `PATCH /api/controls` — Update `mode`, `manualLedOn`, or `motionDetected`
- `DELETE /api/activity` — Clear simulated event feed
- `POST /api/demo/reset` — Reset simulated demo state

---

## Deployment (Backend on Render + Frontend on Vercel)

### Step 1: Deploy Backend on Render
1. Push this repository to GitHub.
2. In the [Render Dashboard](https://dashboard.render.com), click **New + → Web Service** (or **Blueprint** using `render.yaml`) and connect your GitHub repository.
3. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
4. Add Environment Variables:
   - `DATABASE_URL` = your Neon PostgreSQL connection string
   - `DATA_MODE` = `SIMULATED_DEMO_DATA`
   - `STEP_ENERGY_MJ` = `5`
   - `CORS_ORIGIN` = `http://localhost:5173` (update this with your Vercel URL once Step 2 finishes)
5. Deploy and copy your Render URL (e.g., `https://footstep-lighting-backend.onrender.com`).

### Step 2: Deploy Frontend on Vercel
1. In the [Vercel Dashboard](https://vercel.com/new), import the same GitHub repository.
2. Set **Root Directory** to `frontend` (Framework Preset: **Vite**).
3. Add Environment Variables:
   - `VITE_API_BASE_URL` = your Render backend URL (no trailing slash)
   - `VITE_APP_NAME` = `Footstep Energy-Based Smart Lighting System`
   - `VITE_DATA_MODE` = `SIMULATED_DEMO_DATA`
4. Click **Deploy** and copy your live Vercel URL (e.g., `https://footstep-lighting.vercel.app`).

### Step 3: Link CORS on Render
1. Go back to your Render service → **Environment** and set `CORS_ORIGIN` to your Vercel URL (or comma-separated: `https://your-app.vercel.app,http://localhost:5173`).
2. Save changes so Render redeploys with your Vercel origin allowed.
