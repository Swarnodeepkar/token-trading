import type { TokenUpdate } from "../types/token";
import { generateTokenUpdate } from "./mockData";

/**
 * Mock WebSocket service for simulating real-time token price updates
 */
export class MockWebSocketService {
  private callbacks: Set<(updates: TokenUpdate[]) => void> = new Set();
  private intervalId: NodeJS.Timeout | null = null;
  private tokenIds: string[] = [];
  private tokenPrices: Map<string, number> = new Map();

  constructor(private updateInterval: number = 2000) {}

  connect(tokenIds: string[], initialPrices: Map<string, number>): void {
    this.tokenIds = tokenIds;
    this.tokenPrices = new Map(initialPrices);
    this.startUpdates();
  }

  disconnect(): void {
    this.stopUpdates();
    this.callbacks.clear();
  }

  subscribe(callback: (updates: TokenUpdate[]) => void): () => void {
    this.callbacks.add(callback);
    return () => {
      this.callbacks.delete(callback);
    };
  }

  private startUpdates(): void {
    if (this.intervalId) return;

    this.intervalId = setInterval(() => {
      const updates: TokenUpdate[] = [];

      // Update random tokens (30-50% of all tokens per tick)
      const updateCount = Math.floor(
        this.tokenIds.length * (0.3 + Math.random() * 0.2)
      );

      const shuffled = [...this.tokenIds].sort(() => Math.random() - 0.5);
      const tokensToUpdate = shuffled.slice(0, updateCount);

      tokensToUpdate.forEach((tokenId) => {
        const currentPrice = this.tokenPrices.get(tokenId) ?? 1;
        const update = generateTokenUpdate(tokenId, currentPrice);
        this.tokenPrices.set(tokenId, update.price);
        updates.push(update);
      });

      if (updates.length > 0) {
        this.callbacks.forEach((callback) => callback(updates));
      }
    }, this.updateInterval);
  }

  private stopUpdates(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  setUpdateInterval(interval: number): void {
    this.updateInterval = interval;
    if (this.intervalId) {
      this.stopUpdates();
      this.startUpdates();
    }
  }
}

export const websocketService = new MockWebSocketService();
