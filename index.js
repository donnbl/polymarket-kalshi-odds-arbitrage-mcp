#!/usr/bin/env node
/**
 * Zero-dependency client for the live Apify Actor:
 * https://apify.com/statuesque_mainland/prediction-markets-odds-radar
 */
const ACTOR_ID = "statuesque_mainland~prediction-markets-odds-radar";
const ENDPOINT = `https://api.apify.com/v2/acts/${ACTOR_ID}/run-sync-get-dataset-items`;

function parseArgs(argv) {
  const args = { help: false, dryRun: false, query: "", maxMarkets: 20 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--help" || a === "-h") args.help = true;
    else if (a === "--dry-run") args.dryRun = true;
    else if (a === "--query" && argv[i + 1]) args.query = argv[++i];
    else if (a === "--max" && argv[i + 1]) args.maxMarkets = Number(argv[++i]) || 20;
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(`Usage: APIFY_TOKEN=<token> node index.js [--query <term>] [--max <n>] [--dry-run]

Fetches live Polymarket & Kalshi prediction market odds, spreads & arbitrage signals
from the Pay-Per-Event Apify Actor:
  https://apify.com/statuesque_mainland/prediction-markets-odds-radar

Options:
  --query <term>  Optional keyword filter (e.g. "fed", "election", "bitcoin")
  --max <n>       Maximum records per run (default: 20)
  --dry-run       Print request payload without calling the API
  --help          Show this help text`);
    return;
  }

  const input = {
    query: args.query,
    maxMarkets: args.maxMarkets,
  };

  if (args.dryRun) {
    console.log(JSON.stringify({ endpoint: ENDPOINT, input }, null, 2));
    return;
  }

  const token = process.env.APIFY_TOKEN;
  if (!token) {
    console.error("Missing APIFY_TOKEN environment variable. Get one at https://console.apify.com/settings/integrations");
    process.exit(1);
  }

  const res = await fetch(`${ENDPOINT}?token=${encodeURIComponent(token)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error(`Apify API error (${res.status}): ${text.slice(0, 400)}`);
    process.exit(1);
  }

  const items = await res.json();
  console.log(JSON.stringify(items, null, 2));
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
