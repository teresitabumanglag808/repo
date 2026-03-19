import { useState, useEffect, useMemo, useCallback } from 'react';
import type { PumpFunToken, ApiSource, SortField, ViewMode } from './types';
import { fetchAllTokens } from './api';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FilterBar } from './components/FilterBar';
import { TokenCard } from './components/TokenCard';
import { ApiInfoSection } from './components/ApiInfoSection';
import { Footer } from './components/Footer';
import { LoadingScreen } from './components/LoadingScreen';

const API_DESCRIPTIONS: Record<string, { desc: string; docs?: string }> = {
  'PumpFun v3 Latest': {
    desc: 'Latest created tokens from Pump.fun Frontend API v3',
    docs: 'https://github.com/BankkRoll/pumpfun-apis',
  },
  'PumpFun King of Hill': {
    desc: 'King-of-the-hill tokens with highest activity',
    docs: 'https://github.com/BankkRoll/pumpfun-apis',
  },
  'PumpFun Currently Live': {
    desc: 'Currently live streaming tokens on Pump.fun',
    docs: 'https://github.com/BankkRoll/pumpfun-apis',
  },
  'DexScreener Profiles': {
    desc: 'Latest Solana token profiles from DexScreener',
    docs: 'https://docs.dexscreener.com/api/reference',
  },
  'DexScreener Boosted': {
    desc: 'Boosted/promoted tokens from DexScreener',
    docs: 'https://docs.dexscreener.com/api/reference',
  },
  'Demo Data (APIs unavailable)': {
    desc: 'Fallback demo data when APIs are unreachable',
  },
};

function App() {
  const [tokens, setTokens] = useState<PumpFunToken[]>([]);
  const [sources, setSources] = useState<ApiSource[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('created');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const loadTokens = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await fetchAllTokens();
      setTokens(result.tokens);
      setSources(
        result.sources.map((s) => ({
          name: s.name,
          url: '',
          status: s.status,
          tokenCount: s.count,
          description: API_DESCRIPTIONS[s.name]?.desc || s.name,
          docsUrl: API_DESCRIPTIONS[s.name]?.docs,
        }))
      );
    } catch (err) {
      console.error('Failed to load tokens:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTokens();
  }, [loadTokens]);

  const filteredTokens = useMemo(() => {
    let result = [...tokens];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.name?.toLowerCase().includes(q) ||
          t.symbol?.toLowerCase().includes(q) ||
          t.mint?.toLowerCase().includes(q)
      );
    }

    result.sort((a, b) => {
      switch (sortField) {
        case 'created':
          return (b.created_timestamp || 0) - (a.created_timestamp || 0);
        case 'marketCap':
          return (b.usd_market_cap || 0) - (a.usd_market_cap || 0);
        case 'name':
          return (a.name || '').localeCompare(b.name || '');
        default:
          return 0;
      }
    });

    return result;
  }, [tokens, searchQuery, sortField]);

  if (isLoading && tokens.length === 0) {
    return <LoadingScreen />;
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header
        tokenCount={tokens.length}
        isLoading={isLoading}
        onRefresh={loadTokens}
      />

      <HeroSection sources={sources} />

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortField={sortField}
        onSortChange={setSortField}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        totalShown={filteredTokens.length}
        totalAll={tokens.length}
      />

      <main style={mainStyles.main}>
        {filteredTokens.length === 0 ? (
          <div style={mainStyles.empty}>
            <p style={mainStyles.emptyTitle}>No tokens found</p>
            <p style={mainStyles.emptyText}>
              {searchQuery
                ? `No tokens match "${searchQuery}". Try a different search.`
                : 'Loading tokens from APIs...'}
            </p>
          </div>
        ) : viewMode === 'grid' ? (
          <div style={mainStyles.grid}>
            {filteredTokens.map((token, i) => (
              <TokenCard key={token.mint} token={token} index={i} viewMode="grid" />
            ))}
          </div>
        ) : (
          <div style={mainStyles.listContainer}>
            <div style={mainStyles.listHeader}>
              <span style={{ ...mainStyles.listHeaderCell, gridColumn: '1' }}>Token</span>
              <span style={{ ...mainStyles.listHeaderCell, gridColumn: '2' }}>Contract</span>
              <span style={{ ...mainStyles.listHeaderCell, gridColumn: '3' }}>MCap</span>
              <span style={{ ...mainStyles.listHeaderCell, gridColumn: '4' }}>Created</span>
              <span style={{ ...mainStyles.listHeaderCell, gridColumn: '5' }}>Replies</span>
              <span style={{ ...mainStyles.listHeaderCell, gridColumn: '6' }}>Status</span>
              <span style={{ ...mainStyles.listHeaderCell, gridColumn: '7' }}></span>
            </div>
            <div style={mainStyles.list}>
              {filteredTokens.map((token, i) => (
                <TokenCard key={token.mint} token={token} index={i} viewMode="list" />
              ))}
            </div>
          </div>
        )}
      </main>

      <ApiInfoSection />
      <Footer />
    </div>
  );
}

const mainStyles: Record<string, React.CSSProperties> = {
  main: {
    flex: 1,
    maxWidth: 1440,
    margin: '0 auto',
    padding: '0 24px 48px',
    width: '100%',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: 16,
  },
  listContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  listHeader: {
    display: 'grid',
    gridTemplateColumns: '2fr 1.5fr 1fr 1fr 0.8fr 0.8fr 0.5fr',
    gap: 12,
    padding: '8px 16px',
    borderRadius: 'var(--radius)',
    background: 'rgba(255, 255, 255, 0.02)',
  },
  listHeaderCell: {
    fontSize: 10,
    fontWeight: 700,
    color: 'var(--text-muted)',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.08em',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  empty: {
    textAlign: 'center',
    padding: '80px 20px',
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: 'var(--text-muted)',
  },
};

export default App;
