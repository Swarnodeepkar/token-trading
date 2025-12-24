import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Token, TokenUpdate, SortConfig, FilterConfig } from "../types/token";

interface TokenState {
  tokens: Token[];
  sortConfig: SortConfig;
  filterConfig: FilterConfig;
  selectedTokenId: string | null;
}

const initialState: TokenState = {
  tokens: [],
  sortConfig: {
    field: "createdAt",
    direction: "desc",
  },
  filterConfig: {},
  selectedTokenId: null,
};

const tokenSlice = createSlice({
  name: "tokens",
  initialState,
  reducers: {
    setTokens: (state, action: PayloadAction<Token[]>) => {
      state.tokens = action.payload;
    },
    updateToken: (state, action: PayloadAction<TokenUpdate>) => {
      const index = state.tokens.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) {
        state.tokens[index] = {
          ...state.tokens[index],
          price: action.payload.price,
          priceChange24h: action.payload.priceChange24h,
          volume24h: action.payload.volume24h,
        };
      }
    },
    updateMultipleTokens: (state, action: PayloadAction<TokenUpdate[]>) => {
      action.payload.forEach((update) => {
        const index = state.tokens.findIndex((t) => t.id === update.id);
        if (index !== -1) {
          state.tokens[index] = {
            ...state.tokens[index],
            price: update.price,
            priceChange24h: update.priceChange24h,
            volume24h: update.volume24h,
          };
        }
      });
    },
    setSortConfig: (state, action: PayloadAction<SortConfig>) => {
      state.sortConfig = action.payload;
    },
    setFilterConfig: (state, action: PayloadAction<FilterConfig>) => {
      state.filterConfig = action.payload;
    },
    setSelectedTokenId: (state, action: PayloadAction<string | null>) => {
      state.selectedTokenId = action.payload;
    },
  },
});

export const {
  setTokens,
  updateToken,
  updateMultipleTokens,
  setSortConfig,
  setFilterConfig,
  setSelectedTokenId,
} = tokenSlice.actions;

export default tokenSlice.reducer;
