"use client";

import { useEffect } from "react";
import { useAppDispatch } from "../store/hooks";
import { updateMultipleTokens } from "../store/tokenSlice";
import { websocketService } from "../services/websocket";
import type { Token } from "../types/token";

/**
 * Custom hook to manage WebSocket connection for real-time token updates
 */
export function useWebSocket(tokens: Token[]) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (tokens.length === 0) return;

    const tokenIds = tokens.map((t) => t.id);
    const initialPrices = new Map(tokens.map((t) => [t.id, t.price]));

    websocketService.connect(tokenIds, initialPrices);

    const unsubscribe = websocketService.subscribe((updates) => {
      dispatch(updateMultipleTokens(updates));
    });

    return () => {
      unsubscribe();
      websocketService.disconnect();
    };
  }, [tokens, dispatch]);
}
