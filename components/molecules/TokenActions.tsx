"use client";

import * as React from "react";
import { ExternalLink, Twitter, Send, Globe, Copy, Check } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/atoms/Popover";
import { formatAddress } from "@/lib/utils/format";
import type { Token } from "@/lib/types/token";

interface TokenActionsProps {
  token: Token;
}

export const TokenActions = React.memo<TokenActionsProps>(({ token }) => {
  const [copied, setCopied] = React.useState(false);

  const copyAddress = React.useCallback(() => {
    navigator.clipboard.writeText(token.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [token.address]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm">
          <ExternalLink className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-sm mb-2">{token.symbol}</h4>
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <span className="font-mono">{formatAddress(token.address)}</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={copyAddress}
              >
                {copied ? (
                  <Check className="h-3 w-3 text-green-500" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
              Social Links
            </p>
            <div className="flex flex-wrap gap-2">
              {token.social?.twitter && (
                <Button variant="outline" size="sm" asChild>
                  <a
                    href={`https://twitter.com/${token.social.twitter}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Twitter className="h-4 w-4 mr-1" />
                    Twitter
                  </a>
                </Button>
              )}
              {token.social?.telegram && (
                <Button variant="outline" size="sm" asChild>
                  <a
                    href={token.social.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Send className="h-4 w-4 mr-1" />
                    Telegram
                  </a>
                </Button>
              )}
              {token.social?.website && (
                <Button variant="outline" size="sm" asChild>
                  <a
                    href={token.social.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Globe className="h-4 w-4 mr-1" />
                    Website
                  </a>
                </Button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <p className="text-zinc-500 mb-1">Holders</p>
              <p className="font-semibold">{token.holders.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-zinc-500 mb-1">Liquidity</p>
              <p className="font-semibold">
                ${(token.liquidity / 1000).toFixed(0)}K
              </p>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
});

TokenActions.displayName = "TokenActions";
