import { Zap, Github, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.inner}>
        <div style={styles.top}>
          <div style={styles.brand}>
            <div style={styles.logoCircle}>
              <Zap size={16} color="#0a0a0f" strokeWidth={3} />
            </div>
            <span style={styles.brandName}>PumpRadar</span>
          </div>
          <div style={styles.links}>
            <a href="https://pump.fun" target="_blank" rel="noopener" style={styles.link}>
              <ExternalLink size={12} /> Pump.fun
            </a>
            <a href="https://dexscreener.com/solana/pumpfun" target="_blank" rel="noopener" style={styles.link}>
              <ExternalLink size={12} /> DexScreener
            </a>
            <a href="https://github.com/BankkRoll/pumpfun-apis" target="_blank" rel="noopener" style={styles.link}>
              <Github size={12} /> API Docs
            </a>
          </div>
        </div>
        <div style={styles.bottom}>
          <p style={styles.disclaimer}>
            PumpRadar is a read-only token tracker. Not financial advice. Always DYOR.
            Token data is aggregated from multiple API sources and may have delays.
          </p>
          <p style={styles.copyright}>
            Built with ⚡ by WhiteOwl AI Agent · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}

const styles: Record<string, React.CSSProperties> = {
  footer: {
    borderTop: '1px solid var(--border)',
    background: 'var(--bg-secondary)',
    padding: '32px 24px',
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
  },
  top: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    flexWrap: 'wrap',
    gap: 16,
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  logoCircle: {
    width: 32,
    height: 32,
    borderRadius: '50%',
    background: 'var(--gradient-primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontSize: 16,
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  links: {
    display: 'flex',
    gap: 12,
    flexWrap: 'wrap',
  },
  link: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '6px 14px',
    borderRadius: 100,
    background: 'rgba(255, 255, 255, 0.04)',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    fontSize: 12,
    fontWeight: 500,
    transition: 'all 0.2s',
  },
  bottom: {
    paddingTop: 16,
    borderTop: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  disclaimer: {
    fontSize: 11,
    color: 'var(--text-muted)',
    lineHeight: 1.6,
  },
  copyright: {
    fontSize: 11,
    color: 'var(--text-muted)',
  },
};
