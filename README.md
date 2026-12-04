# Moveactive PWA

An installable, offline-ready **Activity & Workout Tracker** built with **React + Vite + TypeScript** and `vite-plugin-pwa`.

## Features

- **Installable PWA**: Configured with a full Web App Manifest (`Moveactive`), maskable & standard PNG icons (`192x192`, `512x512`, `180x180` Apple touch icon), app shortcuts (`Log Workout`, `Workout Timer`), and a Workbox service worker for offline caching.
- **In-App Install Experience**: Captures `beforeinstallprompt` on Chrome/Edge/Android to show an **Install App** button, and shows **Add to Home Screen** instructions on iOS Safari.
- **Offline Persistence**: Workouts, daily goals, streaks, and 7-day history are stored locally in `localStorage` with JSON backup export.
- **Live Workout Timer**: Built-in stopwatch that tracks elapsed time offline and logs sessions with estimated calories burned.

## Getting Started

```bash
npm install
npm run dev
```

## Production Build & PWA Install Test

Service workers and installability are best tested in a production preview over `localhost` (or HTTPS):

```bash
npm run build
npm run preview
```

Then open `http://localhost:4173` in Chrome or Edge:
1. Click **Install App** in the banner or header (or the browser's install icon in the address bar).
2. In DevTools -> **Application** -> **Manifest** & **Service Workers**, verify the manifest, icons, and active Workbox service worker.
3. Toggle **Offline** in DevTools -> **Network** and reload to verify offline support.
