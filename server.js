const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server, path: '/ws' });

const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

const PUMP_API = 'https://frontend-api-v3.pump.fun';

app.get('/api/coins/latest', async (req, res) => {
  try {
    const response = await fetch(`${PUMP_API}/coins/latest?limit=50&offset=0&includeNsfw=false`, {
      headers: {
        'Accept': 'application/json',
        'Origin': 'https://pump.fun',
        'Referer': 'https://pump.fun/',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error('Error fetching latest coins:', err.message);
    res.status(500).json({ error: 'Failed to fetch latest coins' });
  }
});

app.get('/api/coins/featured', async (req, res) => {
  try {
    const response = await fetch(`${PUMP_API}/coins/featured?limit=20&offset=0&includeNsfw=false`, {
      headers: {
        'Accept': 'application/json',
        'Origin': 'https://pump.fun',
        'Referer': 'https://pump.fun/',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error('Error fetching featured coins:', err.message);
    res.status(500).json({ error: 'Failed to fetch featured coins' });
  }
});

app.get('/api/coins/king-of-the-hill', async (req, res) => {
  try {
    const response = await fetch(`${PUMP_API}/coins/king-of-the-hill?includeNsfw=false`, {
      headers: {
        'Accept': 'application/json',
        'Origin': 'https://pump.fun',
        'Referer': 'https://pump.fun/',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error('Error fetching KOTH:', err.message);
    res.status(500).json({ error: 'Failed to fetch KOTH' });
  }
});

app.get('/api/coin/:mint', async (req, res) => {
  try {
    const response = await fetch(`${PUMP_API}/coins/${req.params.mint}`, {
      headers: {
        'Accept': 'application/json',
        'Origin': 'https://pump.fun',
        'Referer': 'https://pump.fun/',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error('Error fetching coin:', err.message);
    res.status(500).json({ error: 'Failed to fetch coin' });
  }
});

let pumpPortalWs = null;
let reconnectTimer = null;
const clients = new Set();

function connectPumpPortal() {
  if (pumpPortalWs && pumpPortalWs.readyState === WebSocket.OPEN) return;

  console.log('[PumpPortal] Connecting to WebSocket...');
  pumpPortalWs = new WebSocket('wss://pumpportal.fun/api/data');

  pumpPortalWs.on('open', () => {
    console.log('[PumpPortal] Connected!');
    pumpPortalWs.send(JSON.stringify({ method: 'subscribeNewToken' }));
    console.log('[PumpPortal] Subscribed to new tokens');
  });

  pumpPortalWs.on('message', (data) => {
    const msg = data.toString();
    for (const client of clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(msg);
      }
    }
  });

  pumpPortalWs.on('close', () => {
    console.log('[PumpPortal] Disconnected. Reconnecting in 3s...');
    clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(connectPumpPortal, 3000);
  });

  pumpPortalWs.on('error', (err) => {
    console.error('[PumpPortal] Error:', err.message);
    pumpPortalWs.close();
  });
}

wss.on('connection', (ws) => {
  console.log('[Client] New WebSocket connection');
  clients.add(ws);
  connectPumpPortal();

  ws.on('close', () => {
    clients.delete(ws);
    console.log('[Client] Disconnected');
  });
});

server.listen(PORT, () => {
  console.log(`\n🚀 Pump.fun Token Landing Page running at http://localhost:${PORT}\n`);
  connectPumpPortal();
});
