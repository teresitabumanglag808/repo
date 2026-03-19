# PumpRadar — Live Pump.fun Token Tracker

A beautiful, real-time landing page that aggregates new Pump.fun tokens from multiple API sources.

## APIs Integrated

| API | Base URL | Auth | Description |
|-----|----------|------|-------------|
| **Pump.fun Frontend API v3** | `https://frontend-api-v3.pump.fun` | JWT | Official API — latest, live, king-of-hill tokens |
| **Pump.fun Advanced API v2** | `https://advanced-api-v2.pump.fun` | JWT | Analytics, trending, batch queries |
| **DexScreener** | `https://api.dexscreener.com` | None | Free token profiles & boosted tokens |
| **PumpFunAPI.org** | `https://api.pumpfunapi.org` | None | Community API — prices, streaming |
| **Pump.fun Microservices** | Various subdomains | JWT | profile, swap, volatility, clips, market APIs |

## Features

- Real-time token feed from 5+ API sources
- Grid and list view modes
- Search by name, symbol, or contract address
- Sort by creation time, market cap, or name
- Copy contract addresses with one click
- Direct links to Pump.fun token pages
- SOL price display
- Responsive dark-themed design
- API documentation reference section

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Tech Stack

- React 19 + TypeScript
- Vite
- Lucide React (icons)
- No CSS framework — custom dark theme with CSS variables
