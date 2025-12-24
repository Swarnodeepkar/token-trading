import type { Token, TokenStatus } from "../types/token";

const TOKEN_NAMES = [
  { symbol: "PEPE", name: "Pepe Coin" },
  { symbol: "DOGE", name: "Dogecoin" },
  { symbol: "SHIB", name: "Shiba Inu" },
  { symbol: "FLOKI", name: "Floki Inu" },
  { symbol: "BONK", name: "Bonk" },
  { symbol: "WIF", name: "dogwifhat" },
  { symbol: "MEME", name: "Memecoin" },
  { symbol: "COQ", name: "Coq Inu" },
  { symbol: "MYRO", name: "Myro" },
  { symbol: "GIGA", name: "Giga Chad" },
  { symbol: "MONG", name: "MongCoin" },
  { symbol: "TURBO", name: "TurboCoin" },
  { symbol: "SPONGE", name: "Sponge Token" },
  { symbol: "WOJAK", name: "Wojak" },
  { symbol: "BRETT", name: "Brett" },
];

function generatePriceHistory(): number[] {
  const points = 20;
  const history: number[] = [];
  let price = 50 + Math.random() * 50;

  for (let i = 0; i < points; i++) {
    const change = (Math.random() - 0.5) * 10;
    price = Math.max(10, price + change);
    history.push(price);
  }

  return history;
}

function generateAddress(): string {
  const chars = "0123456789abcdef";
  let address = "0x";
  for (let i = 0; i < 40; i++) {
    address += chars[Math.floor(Math.random() * chars.length)];
  }
  return address;
}

export function generateMockTokens(count: number = 30): Token[] {
  const statuses: TokenStatus[] = ["new", "final-stretch", "migrated"];
  const tokens: Token[] = [];

  for (let i = 0; i < count; i++) {
    const tokenInfo = TOKEN_NAMES[i % TOKEN_NAMES.length];
    const price = Math.random() * 10;
    const priceChange = (Math.random() - 0.5) * 100;
    const volume = Math.random() * 10_000_000;
    const marketCap = volume * (2 + Math.random() * 8);

    tokens.push({
      id: `token-${i}`,
      symbol: `${tokenInfo.symbol}${i > TOKEN_NAMES.length - 1 ? i : ""}`,
      name: `${tokenInfo.name}${i > TOKEN_NAMES.length - 1 ? ` ${i}` : ""}`,
      address: generateAddress(),
      price,
      priceChange24h: priceChange,
      volume24h: volume,
      volumeChange24h: (Math.random() - 0.5) * 80,
      marketCap,
      liquidity: volume * 0.3,
      holders: Math.floor(Math.random() * 50000) + 1000,
      createdAt: Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      priceHistory: generatePriceHistory(),
      verified: Math.random() > 0.5,
      social: {
        twitter: Math.random() > 0.3 ? `@${tokenInfo.symbol.toLowerCase()}` : undefined,
        telegram: Math.random() > 0.4 ? `https://t.me/${tokenInfo.symbol.toLowerCase()}` : undefined,
        website: Math.random() > 0.5 ? `https://${tokenInfo.symbol.toLowerCase()}.com` : undefined,
      },
    });
  }

  return tokens;
}

export function generateTokenUpdate(tokenId: string, currentPrice: number) {
  const change = (Math.random() - 0.5) * 0.5;
  const newPrice = Math.max(0.001, currentPrice + change);
  const priceChange = ((newPrice - currentPrice) / currentPrice) * 100;

  return {
    id: tokenId,
    price: newPrice,
    priceChange24h: priceChange,
    volume24h: Math.random() * 10_000_000,
    timestamp: Date.now(),
  };
}
