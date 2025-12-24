"use client";

import { useRef, useEffect } from "react";
import type { Token } from "../types/token";

/**
 * Custom hook to track previous token prices for flash animations
 */
export function usePreviousPrices(tokens: Token[]): Map<string, number> {
  const previousPricesRef = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    tokens.forEach((token) => {
      if (!previousPricesRef.current.has(token.id)) {
        previousPricesRef.current.set(token.id, token.price);
      }
    });
  }, []);

  useEffect(() => {
    const newPrices = new Map<string, number>();
    tokens.forEach((token) => {
      newPrices.set(token.id, token.price);
    });

    const timeoutId = setTimeout(() => {
      previousPricesRef.current = newPrices;
    }, 650);

    return () => clearTimeout(timeoutId);
  }, [tokens]);

  return previousPricesRef.current;
}
