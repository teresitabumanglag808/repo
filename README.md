# PumpScope — Live Pump.fun Token Tracker

Real-time landing page that displays all new tokens launching on [Pump.fun](https://pump.fun).

## Features

- **Real-time token feed** — new tokens appear automatically every 30 seconds
- **Three views** — New Tokens, Graduating (bonding curve >80%), Graduated (migrated to Raydium)
- **Search & sort** — filter by name/symbol/address, sort by newest/market cap/replies
- **Bonding curve progress** — visual progress bars for each token
- **Direct links** — one-click open on Pump.fun or Solscan
- **Beautiful dark UI** — modern crypto-style design with animated backgrounds
- **Zero dependencies** — pure HTML/CSS/JS, no build step needed

## API Sources

| API | Base URL | Auth |
|-----|----------|------|
| Pump.fun Client API | `client-api-2-74b1891ee9f9.herokuapp.com` | None |
| PumpFun API (free) | `api.pumpfunapi.org` | None |
| Pump.fun Frontend API v3 | `frontend-api-v3.pump.fun` | JWT (optional) |

## Quick Start

```bash
npm start
# or
node server.js
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
