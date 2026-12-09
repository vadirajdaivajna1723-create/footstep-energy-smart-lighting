# Footstep Energy-Based Smart Lighting System

A responsive frontend website prototype built with **React** and **Vite** for a college engineering project presentation. It demonstrates how piezoelectric floor tiles can harvest mechanical footstep energy, store it for low-power LED illumination, and integrate with microcontroller and motion-sensing control logic.

> **Prototype Notice:** All metrics, charts, and activity logs in the Live Demo Dashboard use **SIMULATED DEMO DATA** on the frontend. No physical hardware, sensors, backend server, or API keys are required.

---

## Key Features

- **Project Overview & Animated Diagram** (`HeroSection.jsx`)
  - Introduces the concept (*"Every step can power a brighter path."*) with quick navigation to the live demo and system flow.
  - Custom animated SVG diagram illustrating a person stepping onto a piezoelectric tile, energy flowing through a rectifier and storage stage, and powering an LED lamp.
- **Interactive Live Demo Dashboard** (`LiveDemoDashboard.jsx`)
  - Displays clearly labeled **SIMULATED DEMO DATA** cards for **Total Footsteps Counted**, **Energy Harvested (mJ)**, **Battery / Capacitor Level (%)**, and **LED Status**.
  - **Simulate a step** button increments demo footsteps, energy, battery level, the energy-over-time bar chart, and the activity log.
  - **Auto / Manual** lighting control mode, working **LED Lighting Toggle** (active in Manual mode), **PIR Motion Sensor Simulation** toggle, and **Reset Demo** with a clean empty state.
- **How It Works** (`HowItWorksSection.jsx`)
  - Six-stage breakdown: `Footstep → Piezoelectric Sensor → Bridge Rectifier → Charging / Storage → Microcontroller → LED Lighting`.
- **Hardware Components** (`ComponentsSection.jsx`)
  - Cards covering piezoelectric sensors, bridge rectifier, capacitor / rechargeable battery, Arduino Uno / ESP32 (presented as prototype controller choices), PIR motion sensor, DC–DC converter, and LED lights.
- **Objectives, Impact & Future Scope** (`ObjectivesImpactSection.jsx`, `AboutFutureScopeSection.jsx`)
  - Summarizes engineering goals, potential application areas (college corridors, pedestrian walkways, railway stations, public spaces), and future enhancements (IoT monitoring, improved energy storage, and hybrid solar integration).

---

## Tech Stack

- **React 19**
- **Vite 6**
- **Lucide React** (icons)
- **Custom CSS** (deep navy, teal, and electric-lime theme with responsive grid/flex layouts)

---

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── data/
    │   └── projectData.js                  # Central file to edit text, components, and initial demo values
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

### Prerequisites

- **Node.js** (v18 or later recommended) and **npm**

### Installation & Running Locally

1. Install dependencies:

   ```bash
   npm install
   ```

   *(On Windows PowerShell, if `npm.ps1` is blocked by execution policy, use `npm.cmd install`.)*

2. Start the development server:

   ```bash
   npm run dev
   ```

   *(Or `npm.cmd run dev` on Windows PowerShell.)*

3. Open the local URL shown in your terminal (typically `http://localhost:5173/`).

### Production Build

```bash
npm run build
npm run preview
```

---

## Customizing Content

To edit component descriptions, project objectives, future scope items, or initial simulated dashboard values for your presentation, update `src/data/projectData.js`.
