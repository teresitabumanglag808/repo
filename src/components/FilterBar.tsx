import { Search, LayoutGrid, List, ArrowUpDown } from 'lucide-react';
import type { SortField, ViewMode } from '../types';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortField: SortField;
  onSortChange: (field: SortField) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  totalShown: number;
  totalAll: number;
}

export function FilterBar({
  searchQuery,
  onSearchChange,
  sortField,
  onSortChange,
  viewMode,
  onViewModeChange,
  totalShown,
  totalAll,
}: FilterBarProps) {
  return (
    <div style={styles.bar}>
      <div style={styles.searchWrap}>
        <Search size={16} color="#555570" style={{ flexShrink: 0 }} />
        <input
          type="text"
          placeholder="Search by name, symbol, or mint address..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          style={styles.searchInput}
        />
        {searchQuery && (
          <button
            style={styles.clearBtn}
            onClick={() => onSearchChange('')}
          >
            ✕
          </button>
        )}
      </div>

      <div style={styles.controls}>
        <span style={styles.countLabel}>
          {totalShown} / {totalAll}
        </span>

        <div style={styles.sortGroup}>
          <ArrowUpDown size={14} color="#555570" />
          {(['created', 'marketCap', 'name'] as SortField[]).map((field) => (
            <button
              key={field}
              style={{
                ...styles.sortBtn,
                ...(sortField === field ? styles.sortBtnActive : {}),
              }}
              onClick={() => onSortChange(field)}
            >
              {field === 'created' ? 'Recent' : field === 'marketCap' ? 'MCap' : 'Name'}
            </button>
          ))}
        </div>

        <div style={styles.viewToggle}>
          <button
            style={{
              ...styles.viewBtn,
              ...(viewMode === 'grid' ? styles.viewBtnActive : {}),
            }}
            onClick={() => onViewModeChange('grid')}
          >
            <LayoutGrid size={16} />
          </button>
          <button
            style={{
              ...styles.viewBtn,
              ...(viewMode === 'list' ? styles.viewBtnActive : {}),
            }}
            onClick={() => onViewModeChange('list')}
          >
            <List size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  bar: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 16,
    padding: '16px 24px',
    maxWidth: 1440,
    margin: '0 auto',
  },
  searchWrap: {
    flex: '1 1 300px',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '10px 16px',
    borderRadius: 'var(--radius)',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    transition: 'border-color 0.2s',
  },
  searchInput: {
    flex: 1,
    background: 'none',
    border: 'none',
    outline: 'none',
    fontSize: 14,
    color: 'var(--text-primary)',
    fontFamily: "'Inter', sans-serif",
  },
  clearBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    fontSize: 14,
    padding: '2px 6px',
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    flexWrap: 'wrap',
  },
  countLabel: {
    fontSize: 12,
    fontFamily: "'JetBrains Mono', monospace",
    color: 'var(--text-muted)',
    padding: '6px 12px',
    borderRadius: 100,
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid var(--border)',
  },
  sortGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    padding: '4px',
    borderRadius: 'var(--radius)',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
  },
  sortBtn: {
    padding: '6px 12px',
    borderRadius: 8,
    border: 'none',
    background: 'transparent',
    color: 'var(--text-muted)',
    fontSize: 12,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontFamily: "'Inter', sans-serif",
  },
  sortBtnActive: {
    background: 'rgba(0, 255, 136, 0.1)',
    color: '#00ff88',
  },
  viewToggle: {
    display: 'flex',
    padding: '4px',
    borderRadius: 'var(--radius)',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    gap: 2,
  },
  viewBtn: {
    padding: '6px 10px',
    borderRadius: 8,
    border: 'none',
    background: 'transparent',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s',
  },
  viewBtnActive: {
    background: 'rgba(0, 255, 136, 0.1)',
    color: '#00ff88',
  },
};
