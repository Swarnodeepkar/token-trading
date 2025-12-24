/**
 * Core type definitions for token data
 */

export interface Token {
  id: string;
  symbol: string;
  name: string;
  address: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  volumeChange24h: number;
  marketCap: number;
  liquidity: number;
  holders: number;
  createdAt: number;
  status: TokenStatus;
  priceHistory: number[];
  verified: boolean;
  social?: {
    twitter?: string;
    telegram?: string;
    website?: string;
  };
}

export type TokenStatus = "new" | "final-stretch" | "migrated";

export interface TokenUpdate {
  id: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  timestamp: number;
}

export type SortField = keyof Token;

export type SortDirection = "asc" | "desc";

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

export interface FilterConfig {
  minPrice?: number;
  maxPrice?: number;
  minVolume?: number;
  maxVolume?: number;
  minMarketCap?: number;
  maxMarketCap?: number;
  verifiedOnly?: boolean;
}
