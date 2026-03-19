import { useState, useEffect } from 'react';
import { Activity, Radio, Zap } from 'lucide-react';

interface HeaderProps {
  tokenCount: number;
  isLoading: boolean;
  onRefresh: () => void;
}

export function Header({ tokenCount, isLoading, onRefresh }: HeaderProps) {
  const [solPrice, setSolPrice] = useState<number | null>(null);

  useEffect(() => {
    fetch('https://api.dexscreener.com/latest/dex/tokens/So11111111111111111111111111111111111111112')
      .then(r => r.json())
      .then(d => {
        if (d.pairs?.[0]?.priceUsd) {
          setSolPrice(parseFloat(d.pairs[0].priceUsd));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <header style={styles.header}>
      <div style={styles.headerBg} />
      <div style={styles.headerContent}>
        <div style={styles.left}>
          <div style={styles.logoWrap}>
            <div style={styles.logoCircle}>
              <Zap size={22} color="#0a0a0f" strokeWidth={3} />
            </div>
            <div>
              <h1 style={styles.title}>
                Pump<span style={styles.titleAccent}>Radar</span>
              </h1>
              <p style={styles.subtitle}>Live Pump.fun Token Tracker</p>
            </div>
          </div>
        </div>

        <div style={styles.center}>
          <div style={styles.statPill}>
            <Activity size={14} color="#00ff88" />
            <span style={styles.statValue}>{tokenCount}</span>
            <span style={styles.statLabel}>tokens</span>
          </div>
          {solPrice && (
            <div style={styles.statPill}>
              <span style={styles.solIcon}>◎</span>
              <span style={styles.statValue}>${solPrice.toFixed(2)}</span>
              <span style={styles.statLabel}>SOL</span>
            </div>
          )}
          <div style={{
            ...styles.statPill,
            background: isLoading ? 'rgba(0, 255, 136, 0.15)' : 'rgba(255, 68, 68, 0.1)',
          }}>
            <Radio
              size={14}
              color={isLoading ? '#00ff88' : '#00ff88'}
              style={isLoading ? { animation: 'pulse-glow 1s infinite' } : {}}
            />
            <span style={{
              ...styles.statValue,
              color: '#00ff88',
            }}>
              {isLoading ? 'SYNCING' : 'LIVE'}
            </span>
          </div>
        </div>

        <div style={styles.right}>
          <button onClick={onRefresh} style={styles.refreshBtn} disabled={isLoading}>
            {isLoading ? '⟳ Loading...' : '⟳ Refresh'}
          </button>
        </div>
      </div>
    </header>
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    borderBottom: '1px solid var(--border)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
  },
  headerBg: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(10, 10, 15, 0.85)',
    zIndex: -1,
  },
  headerContent: {
    maxWidth: 1440,
    margin: '0 auto',
    padding: '14px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 24,
  },
  left: { flex: '0 0 auto' },
  center: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    flex: '1 1 auto',
    justifyContent: 'center',
  },
  right: { flex: '0 0 auto' },
  logoWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  logoCircle: {
    width: 40,
    height: 40,
    borderRadius: '50%',
    background: 'var(--gradient-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 20px rgba(0, 255, 136, 0.3)',
  },
  title: {
    fontSize: 20,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    lineHeight: 1.2,
    color: 'var(--text-primary)',
  },
  titleAccent: {
    background: 'var(--gradient-primary)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    fontSize: 11,
    color: 'var(--text-muted)',
    fontWeight: 500,
    letterSpacing: '0.05em',
    textTransform: 'uppercase' as const,
  },
  statPill: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '6px 14px',
    borderRadius: 100,
    background: 'rgba(255, 255, 255, 0.04)',
    border: '1px solid var(--border)',
    fontSize: 13,
  },
  statValue: {
    fontFamily: "'JetBrains Mono', monospace",
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  statLabel: {
    color: 'var(--text-muted)',
    fontWeight: 400,
  },
  solIcon: {
    fontSize: 16,
    color: 'var(--accent-purple)',
  },
  refreshBtn: {
    padding: '8px 20px',
    borderRadius: 100,
    border: '1px solid var(--border)',
    background: 'rgba(0, 255, 136, 0.08)',
    color: 'var(--accent-green)',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    fontFamily: "'Inter', sans-serif",
  },
};
