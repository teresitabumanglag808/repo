import type { ApiSource } from '../types';
import { Globe, Wifi, AlertCircle, ExternalLink } from 'lucide-react';

interface HeroProps {
  sources: ApiSource[];
}

export function HeroSection({ sources }: HeroProps) {
  const activeSources = sources.filter(s => s.status === 'active');

  return (
    <section style={styles.hero}>
      <div style={styles.heroInner}>
        <div style={styles.badge}>
          <Wifi size={12} />
          <span>{activeSources.length} API Sources Connected</span>
        </div>

        <h2 style={styles.heroTitle}>
          Real-Time <span style={styles.gradient}>Pump.fun</span> Token Feed
        </h2>
        <p style={styles.heroDesc}>
          Aggregating data from multiple APIs — Pump.fun Frontend v3, DexScreener, and more.
          Track new token launches, king-of-the-hill coins, and boosted tokens in real time.
        </p>

        <div style={styles.apiGrid}>
          {sources.map((source) => (
            <div
              key={source.name}
              style={{
                ...styles.apiCard,
                borderColor: source.status === 'active' ? 'rgba(0,255,136,0.2)' : 'rgba(255,68,68,0.2)',
              }}
            >
              <div style={styles.apiCardHeader}>
                {source.status === 'active' ? (
                  <Globe size={14} color="#00ff88" />
                ) : (
                  <AlertCircle size={14} color="#ff4444" />
                )}
                <span style={styles.apiName}>{source.name}</span>
                <span style={{
                  ...styles.apiStatus,
                  color: source.status === 'active' ? '#00ff88' : '#ff4444',
                  background: source.status === 'active' ? 'rgba(0,255,136,0.1)' : 'rgba(255,68,68,0.1)',
                }}>
                  {source.status === 'active' ? '● LIVE' : '○ DOWN'}
                </span>
              </div>
              <div style={styles.apiCardBody}>
                <span style={styles.apiCount}>
                  {source.tokenCount} tokens
                </span>
                <span style={styles.apiDesc}>{source.description}</span>
              </div>
              {source.docsUrl && (
                <a href={source.docsUrl} target="_blank" rel="noopener" style={styles.apiLink}>
                  <ExternalLink size={11} /> Docs
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  hero: {
    padding: '48px 24px 32px',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  heroInner: {
    maxWidth: 1000,
    margin: '0 auto',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '5px 14px',
    borderRadius: 100,
    background: 'rgba(0, 255, 136, 0.08)',
    border: '1px solid rgba(0, 255, 136, 0.2)',
    color: '#00ff88',
    fontSize: 12,
    fontWeight: 600,
    marginBottom: 20,
    letterSpacing: '0.03em',
  },
  heroTitle: {
    fontSize: 'clamp(28px, 4vw, 48px)',
    fontWeight: 800,
    letterSpacing: '-0.03em',
    lineHeight: 1.15,
    marginBottom: 16,
    color: 'var(--text-primary)',
  },
  gradient: {
    background: 'linear-gradient(135deg, #00ff88, #00ccff, #8855ff)',
    backgroundSize: '200% auto',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    animation: 'gradientShift 4s ease infinite',
  },
  heroDesc: {
    fontSize: 15,
    color: 'var(--text-secondary)',
    maxWidth: 600,
    margin: '0 auto 32px',
    lineHeight: 1.7,
  },
  apiGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 12,
    maxWidth: 900,
    margin: '0 auto',
  },
  apiCard: {
    padding: '14px 16px',
    borderRadius: 'var(--radius)',
    background: 'var(--bg-card)',
    border: '1px solid',
    textAlign: 'left' as const,
    transition: 'all 0.2s ease',
  },
  apiCardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  apiName: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--text-primary)',
    flex: 1,
  },
  apiStatus: {
    fontSize: 10,
    fontWeight: 700,
    padding: '2px 8px',
    borderRadius: 100,
    fontFamily: "'JetBrains Mono', monospace",
  },
  apiCardBody: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 2,
  },
  apiCount: {
    fontSize: 18,
    fontWeight: 700,
    fontFamily: "'JetBrains Mono', monospace",
    color: 'var(--text-primary)',
  },
  apiDesc: {
    fontSize: 11,
    color: 'var(--text-muted)',
  },
  apiLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
    fontSize: 11,
    color: 'var(--accent-cyan)',
    textDecoration: 'none',
  },
};
