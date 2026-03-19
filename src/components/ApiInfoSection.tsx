import { ExternalLink, Server, Zap, Shield, Code2 } from 'lucide-react';

interface ApiInfo {
  name: string;
  baseUrl: string;
  endpoints: string[];
  auth: string;
  status: string;
  description: string;
  docsUrl: string;
  color: string;
}

const API_LIST: ApiInfo[] = [
  {
    name: 'Pump.fun Frontend API v3',
    baseUrl: 'https://frontend-api-v3.pump.fun',
    endpoints: [
      'GET /coins/latest',
      'GET /coins/currently-live',
      'GET /coins/king-of-the-hill',
      'GET /coins/{mint}',
      'GET /trades/all/{mint}',
      'GET /sol-price',
    ],
    auth: 'JWT Bearer Token',
    status: 'Primary',
    description: 'Official Pump.fun frontend API. 483+ endpoints documented. Powers the main pump.fun website.',
    docsUrl: 'https://github.com/BankkRoll/pumpfun-apis',
    color: '#00ff88',
  },
  {
    name: 'Pump.fun Advanced API v2',
    baseUrl: 'https://advanced-api-v2.pump.fun',
    endpoints: [
      'POST /coins/mints',
      'GET /analytics/trending',
      'GET /coins/featured',
    ],
    auth: 'JWT Bearer Token',
    status: 'Active',
    description: 'Advanced analytics API for detailed market data, trending coins, and batch mint queries.',
    docsUrl: 'https://github.com/BankkRoll/pumpfun-apis',
    color: '#8855ff',
  },
  {
    name: 'DexScreener API',
    baseUrl: 'https://api.dexscreener.com',
    endpoints: [
      'GET /token-profiles/latest/v1',
      'GET /token-boosts/latest/v1',
      'GET /latest/dex/search?q=',
      'GET /latest/dex/pairs/{chain}/{pair}',
      'GET /latest/dex/tokens/{chain}/{token}',
    ],
    auth: 'No Auth Required',
    status: 'Free',
    description: 'Free public API for DEX token data. Supports Solana/Pump.fun pairs. Real-time WebSocket feeds available.',
    docsUrl: 'https://docs.dexscreener.com/api/reference',
    color: '#00ccff',
  },
  {
    name: 'PumpFunAPI.org',
    baseUrl: 'https://api.pumpfunapi.org',
    endpoints: [
      'GET /price/{mint}',
      'GET /stream/new-tokens',
      'POST /buy',
      'POST /sell',
    ],
    auth: 'No Auth (read), Fee (trade)',
    status: 'Free Tier',
    description: 'Community-built API. Free price streaming, 0.0005 SOL fee for trades. No registration required.',
    docsUrl: 'https://docs.pumpfunapi.org',
    color: '#ff8844',
  },
  {
    name: 'Pump.fun Additional APIs',
    baseUrl: 'Various subdomains',
    endpoints: [
      'profile-api.pump.fun',
      'swap-api.pump.fun',
      'volatility-api-v2.pump.fun',
      'clips-api.pump.fun',
      'market-api.pump.fun',
    ],
    auth: 'JWT Bearer Token',
    status: 'Discovered',
    description: 'Additional Pump.fun microservices for profiles, swaps, volatility data, clips, and market info.',
    docsUrl: 'https://github.com/BankkRoll/pumpfun-apis',
    color: '#ff55aa',
  },
];

export function ApiInfoSection() {
  return (
    <section style={styles.section}>
      <div style={styles.inner}>
        <div style={styles.sectionHeader}>
          <div style={styles.iconWrap}>
            <Server size={20} color="#00ff88" />
          </div>
          <div>
            <h2 style={styles.sectionTitle}>All Pump.fun APIs</h2>
            <p style={styles.sectionDesc}>
              Complete list of discovered and documented APIs that work with Pump.fun
            </p>
          </div>
        </div>

        <div style={styles.apiList}>
          {API_LIST.map((api) => (
            <div key={api.name} style={{ ...styles.apiCard, borderLeftColor: api.color }}>
              <div style={styles.apiHeader}>
                <div style={styles.apiNameRow}>
                  <Zap size={14} color={api.color} />
                  <h3 style={styles.apiName}>{api.name}</h3>
                  <span style={{
                    ...styles.statusBadge,
                    color: api.color,
                    background: `${api.color}18`,
                    border: `1px solid ${api.color}30`,
                  }}>
                    {api.status}
                  </span>
                </div>
                <a href={api.docsUrl} target="_blank" rel="noopener" style={styles.docsLink}>
                  <ExternalLink size={12} /> Docs
                </a>
              </div>

              <p style={styles.apiDescription}>{api.description}</p>

              <div style={styles.metaRow}>
                <div style={styles.metaItem}>
                  <Code2 size={12} color="#555570" />
                  <span style={styles.metaLabel}>Base:</span>
                  <code style={styles.codeText}>{api.baseUrl}</code>
                </div>
                <div style={styles.metaItem}>
                  <Shield size={12} color="#555570" />
                  <span style={styles.metaLabel}>Auth:</span>
                  <span style={styles.authText}>{api.auth}</span>
                </div>
              </div>

              <div style={styles.endpointList}>
                {api.endpoints.map((ep, i) => (
                  <code key={i} style={styles.endpoint}>{ep}</code>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  section: {
    padding: '48px 24px',
    borderTop: '1px solid var(--border)',
    background: 'var(--bg-secondary)',
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    marginBottom: 32,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 'var(--radius)',
    background: 'rgba(0, 255, 136, 0.08)',
    border: '1px solid rgba(0, 255, 136, 0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  sectionDesc: {
    fontSize: 14,
    color: 'var(--text-muted)',
    marginTop: 2,
  },
  apiList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  apiCard: {
    padding: '20px 24px',
    borderRadius: 'var(--radius-lg)',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderLeft: '3px solid',
    transition: 'all 0.2s ease',
  },
  apiHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  apiNameRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  apiName: {
    fontSize: 16,
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  statusBadge: {
    fontSize: 10,
    fontWeight: 700,
    padding: '3px 10px',
    borderRadius: 100,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
  },
  docsLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 12,
    color: 'var(--accent-cyan)',
    textDecoration: 'none',
    padding: '4px 12px',
    borderRadius: 100,
    border: '1px solid rgba(0, 204, 255, 0.2)',
    background: 'rgba(0, 204, 255, 0.05)',
  },
  apiDescription: {
    fontSize: 13,
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
    marginBottom: 12,
  },
  metaRow: {
    display: 'flex',
    gap: 24,
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    fontSize: 12,
  },
  metaLabel: {
    color: 'var(--text-muted)',
    fontWeight: 500,
  },
  codeText: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    color: 'var(--accent-cyan)',
    background: 'rgba(0, 204, 255, 0.08)',
    padding: '2px 8px',
    borderRadius: 4,
  },
  authText: {
    color: 'var(--text-secondary)',
    fontWeight: 500,
  },
  endpointList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 6,
  },
  endpoint: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    color: 'var(--accent-green)',
    background: 'rgba(0, 255, 136, 0.06)',
    padding: '4px 10px',
    borderRadius: 6,
    border: '1px solid rgba(0, 255, 136, 0.1)',
  },
};
