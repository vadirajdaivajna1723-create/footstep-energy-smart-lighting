/**
 * Central content & initial simulated demo values for the
 * "Footstep Energy-Based Smart Lighting System" prototype.
 *
 * Edit this file to update component descriptions, process stages,
 * objectives, or initial simulated telemetry values.
 */

export const INITIAL_DEMO_STATE = {
  footsteps: 128,
  energyMj: 640, // Simulated demo millijoules
  batteryPercent: 68, // Simulated demo charge level
  ledOn: true,
  mode: 'Auto', // 'Auto' | 'Manual'
  motionDetected: true,
};

export const INITIAL_CHART_DATA = [
  { label: 'T-5', steps: 12, energy: 60 },
  { label: 'T-4', steps: 19, energy: 95 },
  { label: 'T-3', steps: 15, energy: 75 },
  { label: 'T-2', steps: 28, energy: 140 },
  { label: 'T-1', steps: 24, energy: 120 },
  { label: 'Now', steps: 30, energy: 150 },
];

export const INITIAL_ACTIVITY_FEED = [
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
];

export const HOW_IT_WORKS_STAGES = [
  {
    step: '01',
    title: 'Footstep',
    shortTag: 'Mechanical Pressure',
    description:
      'A person steps onto a specially mounted floor tile, applying downward mechanical pressure onto the sensor array underneath.',
    accent: 'teal',
  },
  {
    step: '02',
    title: 'Piezoelectric Sensor',
    shortTag: 'AC Voltage Pulse',
    description:
      'Piezoelectric discs flex under the applied pressure and convert mechanical stress into brief alternating-current (AC) electrical pulses.',
    accent: 'lime',
  },
  {
    step: '03',
    title: 'Bridge Rectifier',
    shortTag: 'AC to DC Conversion',
    description:
      'A full-wave bridge rectifier converts the bidirectional AC pulses into unidirectional DC current suitable for charging.',
    accent: 'teal',
  },
  {
    step: '04',
    title: 'Charging / Storage',
    shortTag: 'Capacitor & Battery',
    description:
      'A smoothing capacitor stabilizes the pulses and transfers charge into a rechargeable battery (with voltage regulation) for later use.',
    accent: 'lime',
  },
  {
    step: '05',
    title: 'Microcontroller',
    shortTag: 'Arduino / ESP32 Logic',
    description:
      'A prototype controller such as an Arduino Uno or ESP32 counts footsteps, reads storage levels, and checks the PIR motion sensor.',
    accent: 'teal',
  },
  {
    step: '06',
    title: 'LED Lighting',
    shortTag: 'Smart Illumination',
    description:
      'Low-power LED lights turn on automatically when motion is detected or manually via user control, conserving stored energy when idle.',
    accent: 'lime',
  },
];

export const HARDWARE_COMPONENTS = [
  {
    id: 'piezo',
    name: 'Piezoelectric Sensors',
    category: 'Energy Transducer',
    role: 'Mounted beneath the floor tile to generate small electrical voltage pulses whenever mechanical footstep pressure is applied.',
    badge: 'Input Stage',
  },
  {
    id: 'rectifier',
    name: 'Bridge Rectifier',
    category: 'Power Conditioning',
    role: 'Converts the alternating voltage spikes from piezoelectric discs into steady-polarity direct current (DC) for charging.',
    badge: 'AC → DC',
  },
  {
    id: 'storage',
    name: 'Capacitor / Rechargeable Battery',
    category: 'Energy Storage',
    role: 'Buffers rapid footstep energy bursts in a capacitor and stores accumulated charge in a rechargeable battery for on-demand lighting.',
    badge: 'Storage',
  },
  {
    id: 'mcu',
    name: 'Arduino Uno / ESP32',
    category: 'Prototype Controller Option',
    role: 'Serves as the control unit (prototype choice) to count footsteps, monitor charge status, and drive either an LCD readout or IoT dashboard.',
    badge: 'Control Option',
  },
  {
    id: 'pir',
    name: 'PIR Motion Sensor',
    category: 'Presence Detection',
    role: 'Detects nearby movement so the LEDs activate only when someone is present in Auto mode, preventing wasted battery charge.',
    badge: 'Smart Trigger',
  },
  {
    id: 'dcdc',
    name: 'DC–DC Converter',
    category: 'Voltage Regulation',
    role: 'Steps and regulates the stored battery voltage to a stable level required by the microcontroller and LED lighting load.',
    badge: 'Regulation',
  },
  {
    id: 'led',
    name: 'LED Lights',
    category: 'Output Load',
    role: 'Provides bright, low-power pathway illumination controlled by the microcontroller based on motion status or manual override.',
    badge: 'Output Stage',
  },
];

export const PROJECT_OBJECTIVES = [
  {
    title: 'Kinetic Energy Harvesting',
    description:
      'Demonstrate how everyday pedestrian footsteps on a tiled surface can be converted into usable electrical energy using piezoelectric transducers.',
  },
  {
    title: 'Footstep Counting & Telemetry',
    description:
      'Track each step event digitally with a microcontroller so foot traffic and simulated energy accumulation can be observed in real time.',
  },
  {
    title: 'Energy Monitoring & Storage',
    description:
      'Capture irregular mechanical pulses through rectification and regulation into a capacitor/battery stage for stable low-voltage output.',
  },
  {
    title: 'Automatic Motion-Based Lighting',
    description:
      'Combine harvested storage with PIR motion sensing so LED lights operate intelligently only when pedestrians approach.',
  },
];

export const APPLICATION_AREAS = [
  {
    title: 'College Corridors & Campuses',
    description:
      'High-footfall hallways, staircases, and campus walkways between lecture blocks where students pass throughout the day.',
  },
  {
    title: 'Pedestrian Walkways',
    description:
      'Covered paths, footbridges, and campus crossings suited for low-power directional or safety indicator LEDs.',
  },
  {
    title: 'Railway & Metro Stations',
    description:
      'Ticket queues, entry concourses, and platform corridors that experience concentrated pedestrian movement.',
  },
  {
    title: 'Public Spaces & Plazas',
    description:
      'Parks, exhibition halls, and civic entrances exploring supplemental micro-energy harvesting for ambient path lighting.',
  },
];

export const FUTURE_SCOPE_ITEMS = [
  {
    title: 'Live IoT Monitoring & Cloud Telemetry',
    description:
      'Using an ESP32 Wi-Fi module to stream real sensor counts, voltage logs, and lighting health metrics to a remote web or mobile dashboard alongside optional local LCD status.',
  },
  {
    title: 'Improved Energy Storage & Supercapacitors',
    description:
      'Integrating low-leakage supercapacitors and dedicated energy-harvesting PMICs to capture brief piezo pulses more effectively and extend battery lifespan.',
  },
  {
    title: 'Hybrid Solar Integration',
    description:
      'Pairing footstep tiles with small rooftop or ambient solar panels so outdoor pathways can charge from both sunlight and pedestrian movement.',
  },
];
