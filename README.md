# Polymarket & Kalshi Odds Radar — Node.js & MCP Client

Zero-dependency Node.js CLI & MCP server configuration for pulling live **Polymarket** and **Kalshi** prediction market odds, spreads, liquidity, and potential arbitrage signals as normalized JSON — powered by the live Pay-Per-Event Apify Actor:

- **Apify Store (Run Cloud or MCP):** https://apify.com/statuesque_mainland/prediction-markets-odds-radar
- **All Diamond Prime Tools & APIs:** https://dprime.org/links/

## Quick Start (Node.js 18+)

```bash
export APIFY_TOKEN="your_apify_token"
node index.js --query "fed" --max 25
```

Preview payload without calling the API:

```bash
node index.js --dry-run --query "bitcoin" --max 10
```

## Connect via MCP (Claude, Cursor, Antigravity)

Copy [`mcp-config.json`](./mcp-config.json) into your MCP client config and set `APIFY_TOKEN`.

## License

MIT
