import type { PumpFunToken } from '../types';
import { ExternalLink, MessageCircle, Clock, TrendingUp, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface TokenCardProps {
  token: PumpFunToken;
  index: number;
  viewMode: 'grid' | 'list';
}

function formatMarketCap(mc?: number): string {
  if (!mc) return '—';
  if (mc >= 1_000_000) return `$${(mc / 1_000_000).toFixed(2)}M`;
  if (mc >= 1_000) return `$${(mc / 1_000).toFixed(1)}K`;
  return `$${mc.toFixed(0)}`;
}

function formatTime(ts?: number): string {
  if (!ts) return '—';
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function truncateAddress(addr: string): string {
  if (addr.length < 12) return addr;
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

export function TokenCard({ token, index, viewMode }: TokenCardProps) {
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(token.mint).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const openPumpFun = () => {
    window.open(`https://pump.fun/coin/${token.mint}`, '_blank');
  };

  const hasImage = token.image_uri && !imgError;

  if (viewMode === 'list') {
    return (
      <div
        style={{
          ...listStyles.row,
          animationDelay: `${index * 30}ms`,
        }}
        onClick={openPumpFun}
      >
        <div style={listStyles.tokenInfo}>
          <div style={listStyles.avatar}>
            {hasImage ? (
              <img
                src={token.image_uri}
                alt={token.symbol}
                style={listStyles.avatarImg}
                onError={() => setImgError(true)}
              />
            ) : (
              <div style={listStyles.avatarFallback}>
                {token.symbol?.slice(0, 2) || '??'}
              </div>
            )}
          </div>
          <div>
            <div style={listStyles.name}>
              {token.name?.slice(0, 20) || 'Unknown'}
              {token.is_currently_live && <span style={listStyles.liveDot}>●</span>}
            </div>
            <div style={listStyles.symbol}>${token.symbol || '???'}</div>
          </div>
        </div>

        <div style={listStyles.mintCol} onClick={handleCopy}>
          <span style={listStyles.mintText}>{truncateAddress(token.mint)}</span>
          {copied ? <Check size={12} color="#00ff88" /> : <Copy size={12} color="#555570" />}
        </div>

        <div style={listStyles.mcCol}>
          <TrendingUp size={12} color="#00ff88" />
          <span>{formatMarketCap(token.usd_market_cap)}</span>
        </div>

        <div style={listStyles.timeCol}>
          <Clock size={12} color="#555570" />
          <span>{formatTime(token.created_timestamp)}</span>
        </div>

        <div style={listStyles.repliesCol}>
          <MessageCircle size={12} color="#555570" />
          <span>{token.reply_count ?? '—'}</span>
        </div>

        <div style={listStyles.statusCol}>
          {token.complete ? (
            <span style={listStyles.badgeGraduated}>Graduated</span>
          ) : (
            <span style={listStyles.badgeBonding}>Bonding</span>
          )}
        </div>

        <div style={listStyles.linkCol}>
          <ExternalLink size={14} color="#00ccff" />
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        ...cardStyles.card,
        animationDelay: `${index * 40}ms`,
      }}
      onClick={openPumpFun}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(0, 255, 136, 0.3)';
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.5), 0 0 20px rgba(0, 255, 136, 0.06)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)';
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLDivElement).style.boxShadow = 'var(--shadow-card)';
      }}
    >
      <div style={cardStyles.cardHeader}>
        <div style={cardStyles.avatarWrap}>
          {hasImage ? (
            <img
              src={token.image_uri}
              alt={token.symbol}
              style={cardStyles.avatar}
              onError={() => setImgError(true)}
              loading="lazy"
            />
          ) : (
            <div style={cardStyles.avatarFallback}>
              {token.symbol?.slice(0, 2) || '??'}
            </div>
          )}
          {token.is_currently_live && (
            <div style={cardStyles.liveIndicator} />
          )}
        </div>

        <div style={cardStyles.headerRight}>
          {token.complete ? (
            <span style={cardStyles.badgeGraduated}>🎓 Graduated</span>
          ) : (
            <span style={cardStyles.badgeBonding}>📈 Bonding</span>
          )}
        </div>
      </div>

      <div style={cardStyles.nameRow}>
        <h3 style={cardStyles.name}>{token.name?.slice(0, 24) || 'Unknown Token'}</h3>
        <span style={cardStyles.symbol}>${token.symbol || '???'}</span>
      </div>

      {token.description && (
        <p style={cardStyles.desc}>
          {token.description.slice(0, 80)}
          {token.description.length > 80 ? '...' : ''}
        </p>
      )}

      <div style={cardStyles.mintRow}>
        <span style={cardStyles.mintLabel}>CA:</span>
        <span style={cardStyles.mintAddr}>{truncateAddress(token.mint)}</span>
        <button
          style={cardStyles.copyBtn}
          onClick={handleCopy}
          title="Copy mint address"
        >
          {copied ? <Check size={12} color="#00ff88" /> : <Copy size={12} />}
        </button>
      </div>

      <div style={cardStyles.statsGrid}>
        <div style={cardStyles.stat}>
          <span style={cardStyles.statLabel}>Market Cap</span>
          <span style={cardStyles.statValue}>{formatMarketCap(token.usd_market_cap)}</span>
        </div>
        <div style={cardStyles.stat}>
          <span style={cardStyles.statLabel}>Replies</span>
          <span style={cardStyles.statValue}>{token.reply_count ?? '—'}</span>
        </div>
        <div style={cardStyles.stat}>
          <span style={cardStyles.statLabel}>Created</span>
          <span style={cardStyles.statValue}>{formatTime(token.created_timestamp)}</span>
        </div>
      </div>

      <div style={cardStyles.footer}>
        <div style={cardStyles.socials}>
          {token.twitter && (
            <a href={token.twitter} target="_blank" rel="noopener" style={cardStyles.socialLink}
              onClick={(e) => e.stopPropagation()}>
              𝕏
            </a>
          )}
          {token.telegram && (
            <a href={token.telegram} target="_blank" rel="noopener" style={cardStyles.socialLink}
              onClick={(e) => e.stopPropagation()}>
              ✈️
            </a>
          )}
          {token.website && (
            <a href={token.website} target="_blank" rel="noopener" style={cardStyles.socialLink}
              onClick={(e) => e.stopPropagation()}>
              🌐
            </a>
          )}
        </div>
        <a
          href={`https://pump.fun/coin/${token.mint}`}
          target="_blank"
          rel="noopener"
          style={cardStyles.viewBtn}
          onClick={(e) => e.stopPropagation()}
        >
          View on Pump.fun <ExternalLink size={12} />
        </a>
      </div>
    </div>
  );
}

const cardStyles: Record<string, React.CSSProperties> = {
  card: {
    background: 'var(--bg-card)',
    borderRadius: 'var(--radius-lg)',
    border: '1px solid var(--border)',
    padding: 20,
    cursor: 'pointer',
    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: 'var(--shadow-card)',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    animation: 'fadeIn 0.4s ease forwards',
    opacity: 0,
    position: 'relative',
    overflow: 'hidden',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  avatarWrap: {
    position: 'relative',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 'var(--radius)',
    objectFit: 'cover',
    background: 'var(--bg-secondary)',
  },
  avatarFallback: {
    width: 48,
    height: 48,
    borderRadius: 'var(--radius)',
    background: 'linear-gradient(135deg, rgba(0,255,136,0.15), rgba(0,204,255,0.15))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 16,
    fontWeight: 700,
    color: 'var(--accent-green)',
    fontFamily: "'JetBrains Mono', monospace",
  },
  liveIndicator: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 10,
    height: 10,
    borderRadius: '50%',
    background: '#00ff88',
    border: '2px solid var(--bg-card)',
    boxShadow: '0 0 8px rgba(0,255,136,0.6)',
  },
  headerRight: {
    display: 'flex',
    gap: 6,
  },
  badgeGraduated: {
    fontSize: 10,
    fontWeight: 700,
    padding: '3px 8px',
    borderRadius: 100,
    background: 'rgba(136, 85, 255, 0.12)',
    color: '#8855ff',
    border: '1px solid rgba(136, 85, 255, 0.2)',
  },
  badgeBonding: {
    fontSize: 10,
    fontWeight: 700,
    padding: '3px 8px',
    borderRadius: 100,
    background: 'rgba(0, 255, 136, 0.08)',
    color: '#00ff88',
    border: '1px solid rgba(0, 255, 136, 0.2)',
  },
  nameRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: 700,
    color: 'var(--text-primary)',
    letterSpacing: '-0.01em',
  },
  symbol: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--accent-cyan)',
    fontFamily: "'JetBrains Mono', monospace",
  },
  desc: {
    fontSize: 12,
    color: 'var(--text-muted)',
    lineHeight: 1.5,
  },
  mintRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '6px 10px',
    borderRadius: 8,
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid var(--border)',
  },
  mintLabel: {
    fontSize: 10,
    fontWeight: 700,
    color: 'var(--text-muted)',
    letterSpacing: '0.05em',
    textTransform: 'uppercase' as const,
  },
  mintAddr: {
    fontSize: 12,
    fontFamily: "'JetBrains Mono', monospace",
    color: 'var(--text-secondary)',
    flex: 1,
  },
  copyBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 4,
    color: 'var(--text-muted)',
    display: 'flex',
    alignItems: 'center',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 8,
  },
  stat: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    padding: '8px 0',
  },
  statLabel: {
    fontSize: 10,
    fontWeight: 500,
    color: 'var(--text-muted)',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
  },
  statValue: {
    fontSize: 14,
    fontWeight: 700,
    fontFamily: "'JetBrains Mono', monospace",
    color: 'var(--text-primary)',
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
    paddingTop: 12,
    borderTop: '1px solid var(--border)',
  },
  socials: {
    display: 'flex',
    gap: 6,
  },
  socialLink: {
    width: 28,
    height: 28,
    borderRadius: 8,
    background: 'rgba(255, 255, 255, 0.04)',
    border: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
    fontSize: 12,
    transition: 'all 0.2s ease',
  },
  viewBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '6px 14px',
    borderRadius: 100,
    background: 'rgba(0, 255, 136, 0.08)',
    border: '1px solid rgba(0, 255, 136, 0.2)',
    color: '#00ff88',
    fontSize: 11,
    fontWeight: 600,
    textDecoration: 'none',
    transition: 'all 0.2s ease',
  },
};

const listStyles: Record<string, React.CSSProperties> = {
  row: {
    display: 'grid',
    gridTemplateColumns: '2fr 1.5fr 1fr 1fr 0.8fr 0.8fr 0.5fr',
    alignItems: 'center',
    gap: 12,
    padding: '12px 16px',
    borderRadius: 'var(--radius)',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    animation: 'fadeIn 0.3s ease forwards',
    opacity: 0,
  },
  tokenInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    position: 'relative',
    flexShrink: 0,
  },
  avatarImg: {
    width: 32,
    height: 32,
    borderRadius: 8,
    objectFit: 'cover',
  },
  avatarFallback: {
    width: 32,
    height: 32,
    borderRadius: 8,
    background: 'linear-gradient(135deg, rgba(0,255,136,0.15), rgba(0,204,255,0.15))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 11,
    fontWeight: 700,
    color: 'var(--accent-green)',
    fontFamily: "'JetBrains Mono', monospace",
  },
  name: {
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  liveDot: {
    color: '#00ff88',
    fontSize: 8,
    marginLeft: 4,
  },
  symbol: {
    fontSize: 11,
    color: 'var(--text-muted)',
    fontFamily: "'JetBrains Mono', monospace",
  },
  mintCol: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    cursor: 'pointer',
  },
  mintText: {
    fontSize: 12,
    fontFamily: "'JetBrains Mono', monospace",
    color: 'var(--text-secondary)',
  },
  mcCol: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 13,
    fontWeight: 600,
    fontFamily: "'JetBrains Mono', monospace",
    color: 'var(--text-primary)',
  },
  timeCol: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 12,
    color: 'var(--text-muted)',
  },
  repliesCol: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 12,
    color: 'var(--text-muted)',
  },
  statusCol: {},
  badgeGraduated: {
    fontSize: 10,
    fontWeight: 700,
    padding: '2px 8px',
    borderRadius: 100,
    background: 'rgba(136, 85, 255, 0.12)',
    color: '#8855ff',
  },
  badgeBonding: {
    fontSize: 10,
    fontWeight: 700,
    padding: '2px 8px',
    borderRadius: 100,
    background: 'rgba(0, 255, 136, 0.08)',
    color: '#00ff88',
  },
  linkCol: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
};
