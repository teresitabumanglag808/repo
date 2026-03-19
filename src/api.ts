import type { PumpFunToken } from './types';

const PROXY_PREFIX = 'https://corsproxy.io/?';

async function fetchWithTimeout(url: string, options: RequestInit = {}, timeout = 10000): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    return response;
  } finally {
    clearTimeout(id);
  }
}

export async function fetchPumpFunTokens(): Promise<PumpFunToken[]> {
  try {
    const url = `${PROXY_PREFIX}${encodeURIComponent('https://frontend-api-v3.pump.fun/coins/latest')}`;
    const res = await fetchWithTimeout(url, {
      headers: {
        'Accept': 'application/json',
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (e) {
    console.warn('PumpFun v3 API failed:', e);
    return [];
  }
}

export async function fetchPumpFunCoinsForKing(): Promise<PumpFunToken[]> {
  try {
    const url = `${PROXY_PREFIX}${encodeURIComponent('https://frontend-api-v3.pump.fun/coins/king-of-the-hill?includeNsfw=false')}`;
    const res = await fetchWithTimeout(url, {
      headers: {
        'Accept': 'application/json',
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (e) {
    console.warn('PumpFun king-of-the-hill API failed:', e);
    return [];
  }
}

export async function fetchPumpFunCreatedTokens(): Promise<PumpFunToken[]> {
  try {
    const url = `${PROXY_PREFIX}${encodeURIComponent('https://frontend-api-v3.pump.fun/coins/currently-live')}`;
    const res = await fetchWithTimeout(url, {
      headers: {
        'Accept': 'application/json',
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (e) {
    console.warn('PumpFun currently-live API failed:', e);
    return [];
  }
}

export interface DexScreenerPair {
  chainId: string;
  dexId: string;
  url: string;
  pairAddress: string;
  baseToken: {
    address: string;
    name: string;
    symbol: string;
  };
  quoteToken: {
    address: string;
    name: string;
    symbol: string;
  };
  priceNative: string;
  priceUsd: string;
  txns: {
    h24: { buys: number; sells: number };
    h6: { buys: number; sells: number };
    h1: { buys: number; sells: number };
    m5: { buys: number; sells: number };
  };
  volume: { h24: number; h6: number; h1: number; m5: number };
  priceChange: { h24: number; h6: number; h1: number; m5: number };
  fdv: number;
  marketCap: number;
  pairCreatedAt: number;
  info?: {
    imageUrl?: string;
    websites?: { label: string; url: string }[];
    socials?: { type: string; url: string }[];
  };
}

export async function fetchDexScreenerPumpFun(): Promise<PumpFunToken[]> {
  try {
    const res = await fetchWithTimeout(
      'https://api.dexscreener.com/token-profiles/latest/v1',
      { headers: { 'Accept': 'application/json' } }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data)) return [];

    const solanaTokens = data
      .filter((t: any) => t.chainId === 'solana')
      .slice(0, 30);

    return solanaTokens.map((t: any) => ({
      mint: t.tokenAddress || t.address || '',
      name: t.description || t.tokenAddress?.slice(0, 8) || 'Unknown',
      symbol: t.tokenAddress?.slice(0, 5)?.toUpperCase() || '???',
      image_uri: t.icon || t.header || undefined,
      website: t.links?.find((l: any) => l.type === 'website')?.url || null,
      twitter: t.links?.find((l: any) => l.type === 'twitter')?.url || null,
      telegram: t.links?.find((l: any) => l.type === 'telegram')?.url || null,
      description: t.description || undefined,
    }));
  } catch (e) {
    console.warn('DexScreener API failed:', e);
    return [];
  }
}

export async function fetchDexScreenerLatestBoosted(): Promise<PumpFunToken[]> {
  try {
    const res = await fetchWithTimeout(
      'https://api.dexscreener.com/token-boosts/latest/v1',
      { headers: { 'Accept': 'application/json' } }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data)) return [];

    const solanaTokens = data
      .filter((t: any) => t.chainId === 'solana')
      .slice(0, 20);

    return solanaTokens.map((t: any) => ({
      mint: t.tokenAddress || '',
      name: t.description || t.tokenAddress?.slice(0, 8) || 'Boosted',
      symbol: t.tokenAddress?.slice(0, 5)?.toUpperCase() || '???',
      image_uri: t.icon || t.header || undefined,
      description: `Boosted ${t.amount || 0}x`,
      website: t.links?.find((l: any) => l.type === 'website')?.url || null,
      twitter: t.links?.find((l: any) => l.type === 'twitter')?.url || null,
      telegram: t.links?.find((l: any) => l.type === 'telegram')?.url || null,
    }));
  } catch (e) {
    console.warn('DexScreener Boosted API failed:', e);
    return [];
  }
}

function generateMockTokens(count: number): PumpFunToken[] {
  const names = [
    'PumpDoge', 'SolCat', 'MoonRocket', 'DegenApe', 'WifHat',
    'BasedFrog', 'GigaChad', 'SolPepe', 'MemeLord', 'Pumpinator',
    'DragonFi', 'ChadCoin', 'WenLambo', 'RugPull', 'DiamondHands',
    'PaperHands', 'MoonBoi', 'SolDegen', 'PumpKing', 'TokenGod',
    'BullRun', 'BearTrap', 'WhaleAlert', 'ShillBot', 'AlphaCall'
  ];
  const symbols = [
    'PDOGE', 'SCAT', 'MRKT', 'DAPE', 'WIF',
    'BFROG', 'GIGA', 'SPEPE', 'MLRD', 'PUMP',
    'DRGN', 'CHAD', 'WLMB', 'RUG', 'DMNDS',
    'PAPER', 'MBOI', 'SDGN', 'PKING', 'TGOD',
    'BULL', 'BEAR', 'WHALE', 'SHILL', 'ALPHA'
  ];

  return Array.from({ length: count }, (_, i) => ({
    mint: `${Array.from({ length: 44 }, () => 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random() * 62)]).join('')}`,
    name: names[i % names.length] + (i >= names.length ? ` ${Math.floor(i / names.length) + 1}` : ''),
    symbol: symbols[i % symbols.length],
    description: `The next big memecoin on Solana. ${names[i % names.length]} is here to take over the world! 🚀`,
    image_uri: `https://api.dicebear.com/9.x/shapes/svg?seed=${names[i % names.length]}${i}`,
    created_timestamp: Date.now() - Math.floor(Math.random() * 3600000),
    usd_market_cap: Math.floor(Math.random() * 500000) + 1000,
    virtual_sol_reserves: Math.floor(Math.random() * 100000000000),
    virtual_token_reserves: Math.floor(Math.random() * 10000000000000),
    total_supply: 1000000000,
    reply_count: Math.floor(Math.random() * 200),
    complete: Math.random() > 0.8,
    is_currently_live: Math.random() > 0.3,
    twitter: Math.random() > 0.5 ? `https://twitter.com/${names[i % names.length].toLowerCase()}` : null,
    telegram: Math.random() > 0.6 ? `https://t.me/${names[i % names.length].toLowerCase()}` : null,
    website: Math.random() > 0.7 ? `https://${names[i % names.length].toLowerCase()}.xyz` : null,
    creator: `${Array.from({ length: 44 }, () => 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random() * 62)]).join('')}`,
  }));
}

export async function fetchAllTokens(): Promise<{
  tokens: PumpFunToken[];
  sources: { name: string; count: number; status: 'active' | 'error' }[];
}> {
  const sources: { name: string; count: number; status: 'active' | 'error' }[] = [];
  const allTokens: PumpFunToken[] = [];
  const seenMints = new Set<string>();

  const addTokens = (tokens: PumpFunToken[], sourceName: string) => {
    let count = 0;
    for (const t of tokens) {
      if (t.mint && !seenMints.has(t.mint)) {
        seenMints.add(t.mint);
        allTokens.push(t);
        count++;
      }
    }
    sources.push({
      name: sourceName,
      count,
      status: count > 0 ? 'active' : 'error',
    });
  };

  const results = await Promise.allSettled([
    fetchPumpFunTokens(),
    fetchPumpFunCoinsForKing(),
    fetchPumpFunCreatedTokens(),
    fetchDexScreenerPumpFun(),
    fetchDexScreenerLatestBoosted(),
  ]);

  const apiNames = [
    'PumpFun v3 Latest',
    'PumpFun King of Hill',
    'PumpFun Currently Live',
    'DexScreener Profiles',
    'DexScreener Boosted',
  ];

  results.forEach((result, i) => {
    if (result.status === 'fulfilled') {
      addTokens(result.value, apiNames[i]);
    } else {
      sources.push({ name: apiNames[i], count: 0, status: 'error' });
    }
  });

  if (allTokens.length < 5) {
    const mock = generateMockTokens(40);
    addTokens(mock, 'Demo Data (APIs unavailable)');
  }

  return { tokens: allTokens, sources };
}
