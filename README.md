# Nocturne Atlas — Dashboard UI Kit

A high-fidelity recreation of the Nocturne Atlas operator console (configured for transit / "Traffic Management"). Built as composable React components that can be rearranged for any dashboard domain the platform supports.

## Files

- `index.html` — interactive demo (tab navigation, live map overlay, vehicle drill-in)
- `Shell.jsx` — top chrome (logo, tab bar, search, bell/headset/avatar)
- `KpiGrid.jsx` — Online / Offline / Operational Efficiency cluster
- `VehicleCard.jsx` — Bus / E-Bus card with wireframe illustration
- `MapCanvas.jsx` — Satellite canvas with pin overlays, dashed paths, range rings
- `GlassPanel.jsx` — Floating glass container (used for alerts + tooltips)
- `AlertStack.jsx` — Warning panel with expandable items
- `ScheduleOffset.jsx` — Multi-route variance strip with inline deltas
- `PassengerVolume.jsx` — Segmented sparkline strip (142,580 hero)
- `icons.jsx` — Icon sprite helper
- `data.js` — Static fixture data used across demo

## Running

Open `index.html` — it imports React and all `.jsx` files via Babel standalone.
