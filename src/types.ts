export interface PumpFunToken {
  mint: string;
  name: string;
  symbol: string;
  description?: string;
  image_uri?: string;
  metadata_uri?: string;
  twitter?: string | null;
  telegram?: string | null;
  website?: string | null;
  bonding_curve?: string;
  associated_bonding_curve?: string;
  creator?: string;
  created_timestamp?: number;
  raydium_pool?: string | null;
  complete?: boolean;
  virtual_sol_reserves?: number;
  virtual_token_reserves?: number;
  total_supply?: number;
  market_cap?: number;
  usd_market_cap?: number;
  reply_count?: number;
  is_currently_live?: boolean;
  king_of_the_hill_timestamp?: number | null;
  nsfw?: boolean;
}

export interface ApiSource {
  name: string;
  url: string;
  status: 'active' | 'error' | 'loading';
  tokenCount: number;
  description: string;
  docsUrl?: string;
}

export type SortField = 'created' | 'marketCap' | 'name';
export type SortDirection = 'asc' | 'desc';
export type ViewMode = 'grid' | 'list';
