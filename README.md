# Pump.fun Tokens — Live Landing Page

Real-time landing page for all new tokens launched on **Pump.fun** (Solana).

![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![License](https://img.shields.io/badge/license-ISC-blue)

## Features

- **Real-time token feed** via PumpPortal WebSocket API
- **REST API proxy** to Pump.fun Frontend API v3 (latest coins, King of the Hill)
- **Beautiful dark-themed UI** with animated token cards
- **Search & filter** by name, symbol, or mint address
- **Sort** by newest, oldest, name, or market cap
- **Pause/resume** live feed
- **Copy mint address** with one click
- **Direct links** to Pump.fun and Solscan for each token

## API Sources

| Source | Type | Endpoint |
|--------|------|----------|
| PumpPortal | WebSocket | `wss://pumpportal.fun/api/data` |
| Pump.fun Frontend API v3 | REST | `https://frontend-api-v3.pump.fun/coins/latest` |
| Pump.fun KOTH | REST | `https://frontend-api-v3.pump.fun/coins/king-of-the-hill` |

## Quick Start

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Architecture

```
server.js          — Express + WebSocket server (proxies APIs, relays WS)
public/index.html  — Frontend SPA (HTML/CSS/JS, connects to server WS)
```

The server acts as a bridge:
1. Connects to PumpPortal WebSocket and subscribes to `subscribeNewToken`
2. Relays new token events to all connected browser clients
3. Proxies REST calls to Pump.fun API to avoid CORS issues
