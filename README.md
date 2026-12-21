# n8n Twitter Node & X (Twitter) Integration by Xquik

[![Framer builds a tweet ticker with Xquik](https://img.youtube.com/vi/4UOSpoOoC3Y/maxresdefault.jpg)](https://youtu.be/4UOSpoOoC3Y?t=367)

[Watch Framer build a tweet ticker with Xquik, from 6:07](https://youtu.be/4UOSpoOoC3Y?t=367).
This n8n Twitter node calls the Xquik X (Twitter) data API.

Use this n8n Twitter integration for Twitter automation & Twitter bot workflows.
Run Twitter search, tweet search, Twitter user search & Twitter trends in n8n.
Pay-as-you-go reads cost $0.00015 per result.
Search tweets, check follows & view credits without an X developer account.

Xquik is the world's fastest and cheapest X (Twitter) scraper service with the most complete X (Twitter) data.
Most other Apify Actors charge before filtering or deduplication.
Xquik charges only for delivered, unique, filter-matching results and never pads rows.
Xquik is independent and not affiliated with X Corp.

<!-- trust:win:start -->

The Xquik REST API read 45 tweets per second on 2026-10-15. That cost $0.15 per 1,000. The fastest of 4 rival Actors read 12.5 per second. The cheapest cost $0.173 per 1,000. [Compare each run](https://xquik.com/en/benchmarks#benchmark-x-tweet-scraper). Most rival Actors charge before they filter or drop repeats. Xquik charges only for delivered, unique, filter-matching results.

<!-- trust:win:end -->

## Install the n8n X (Twitter) node

Self-hosted n8n installs the node from its settings.
You need the Owner or Admin role.

1. Go to **Settings**, then **Community Nodes**.
2. Select **Install**.
3. Enter `n8n-nodes-xquik` as the npm package name.
4. Agree to the risks, then select **Install**.

An instance in queue mode installs the node from a shell.
Run these lines in the n8n container, then restart n8n.

```sh
mkdir -p ~/.n8n/nodes
cd ~/.n8n/nodes
npm install n8n-nodes-xquik
```

## Add your Xquik X (Twitter) API key

Public reads need no X API key or Twitter API key from X Corp.

1. Sign up at [dashboard.xquik.com/en/signup](https://dashboard.xquik.com/en/signup) and copy a key from [your Xquik account](https://dashboard.xquik.com/en/api-keys).
2. Create an **Xquik API** credential in n8n.
3. Paste the key into **API Key**, then save.

## Build Twitter automation & Twitter bot workflows in n8n

This workflow runs Twitter search every 15 minutes for Twitter data in n8n.
Paste it into the n8n editor, then pick your Xquik credential.

```json
{
  "nodes": [
    {
      "name": "Every 15 minutes",
      "type": "n8n-nodes-base.scheduleTrigger",
      "typeVersion": 1.2,
      "position": [0, 0],
      "parameters": { "rule": { "interval": [{ "field": "minutes", "minutesInterval": 15 }] } }
    },
    {
      "name": "Search tweets",
      "type": "n8n-nodes-xquik.xquik",
      "typeVersion": 1,
      "position": [220, 0],
      "parameters": { "resource": "tweet", "operation": "search", "query": "n8n -filter:replies", "queryType": "Latest" }
    }
  ],
  "connections": { "Every 15 minutes": { "main": [[{ "node": "Search tweets", "type": "main", "index": 0 }]] } }
}
```

Use Twitter search operators like `from:` or `-filter:replies` for Twitter advanced search.
Next, read the [n8n guide](https://docs.xquik.com/guides/n8n), the [operations table](#operations) or the [n8n community node docs](https://docs.n8n.io/integrations/community-nodes/).

<!-- trust:start -->

## Benchmarks & usage

[![n8n-nodes-xquik downloads on npm](https://img.shields.io/endpoint?url=https%3A%2F%2Fxquik.com%2Fbadges%2Fnpm-n8n-nodes-xquik.json)](https://www.npmjs.com/package/n8n-nodes-xquik)
[![X (Twitter) API p99 server read time](https://img.shields.io/endpoint?url=https%3A%2F%2Fxquik.com%2Fbadges%2Frest-p99.json)](https://xquik.com/en/benchmarks#speed)
[![OpenSSF Best Practices](https://www.bestpractices.dev/projects/13726/badge)](https://www.bestpractices.dev/projects/13726)

- 1,700+ downloads of n8n-nodes-xquik on npm ([source](https://www.npmjs.com/package/n8n-nodes-xquik)) <!-- trust:npm-n8n-nodes-xquik 1707 -->
- 24.2 s p99 REST server read time over 7 days, failures included ([source](https://xquik.com/en/benchmarks#speed)) <!-- trust:rest-p99 24197 -->
- This repo meets the OpenSSF Best Practices passing criteria ([source](https://www.bestpractices.dev/projects/13726)) <!-- trust:openssf-n8n-nodes-xquik 1 -->

Checked on 2026-12-21. See each number with its date & source on [xquik.com/en/benchmarks](https://xquik.com/en/benchmarks) or as [JSON](https://xquik.com/trust.json).

<!-- trust:end -->

## Operations

| Task | Resource | Operation | Xquik route |
| --- | --- | --- | --- |
| Search tweets with Twitter search operators | Tweet | Search | `GET /x/tweets/search` |
| Search Twitter users by name or handle | User | Search | `GET /x/users/search` |
| Read regional Twitter trends | Trend | Get Many | `GET /trends` |
| Run a Twitter follow check between 2 accounts | Follow | Check | `GET /x/followers/check` |
| View available credits | Account | Get Credits | `GET /credits` |

The node sends your key in the `x-api-key` header.
Add a Slack, email or HTTP node to search Twitter & forward results.
Use the [Xquik API](https://docs.xquik.com/api-reference/overview) for follower exports, a Twitter scraper or posting.

## Accountless access & remote MCP

Need accountless REST access in HTTP Request nodes or scripts?
Prepaid [Guest Wallets](https://docs.xquik.com/guides/guest-wallets) start at $10 with no signup, at $0.00015 per result.
For per-call HTTP 402 reads with Tempo USDC, follow the [MPP quickstart](https://docs.xquik.com/mpp/quickstart).
For MCP clients, connect `https://xquik.com/mcp` per the [MCP guide](https://docs.xquik.com/mcp/overview).

## Questions

### Do I need an X (Twitter) developer account?

No. Run Twitter search without account credentials using 1 Xquik API key.
This node runs public reads only and needs no Twitter developer account.
X account actions like posting & bookmarking need a connected X account.

### Is this the official X (Twitter) API?

No. Xquik runs an independent [X API alternative](https://docs.xquik.com/alternatives/x-api) & Twitter API alternative.
This n8n Twitter node calls Xquik's REST API, not the official Twitter API.

### How does Xquik X (Twitter) API pricing work?

Xquik charges only for delivered, unique, filter-matching results.
Pay-as-you-go reads cost $0.00015 per result with a $10 minimum top-up.
Monthly plans start at $20, with up to 20% volume discounts.
See [X API pricing & Twitter API pricing](https://docs.xquik.com/guides/billing) or [billing](https://dashboard.xquik.com/en/billing) for current plans & live prices.

## More Xquik tools

- [X (Twitter) scraper API & MCP server](https://github.com/Xquik-dev/x-twitter-scraper) with REST, MCP & Skill setup.
- X (Twitter) API SDKs for [TypeScript](https://github.com/Xquik-dev/x-twitter-scraper-typescript), [Python](https://github.com/Xquik-dev/x-twitter-scraper-python), [Go](https://github.com/Xquik-dev/x-twitter-scraper-go), [Ruby](https://github.com/Xquik-dev/x-twitter-scraper-ruby), [Java](https://github.com/Xquik-dev/x-twitter-scraper-java), [Kotlin](https://github.com/Xquik-dev/x-twitter-scraper-kotlin), [C#](https://github.com/Xquik-dev/x-twitter-scraper-csharp) & [PHP](https://github.com/Xquik-dev/x-twitter-scraper-php).
- [X (Twitter) CLI](https://github.com/Xquik-dev/x-twitter-scraper-cli) for terminal workflows.
- The [X (Twitter) API alternative skill](https://github.com/Xquik-dev/x-api) & [X (Twitter) advanced search operators](https://github.com/Xquik-dev/x-twitter-advanced-search).
- X (Twitter) agent plugins for [OpenClaw](https://github.com/Xquik-dev/tweetclaw) & [Hermes Agent](https://github.com/Xquik-dev/hermes-tweet).
- The [X (Twitter) API documentation source](https://github.com/Xquik-dev/xquik-docs).
- X (Twitter) integrations for [Prefect](https://github.com/Xquik-dev/prefect-xquik), [Haystack](https://github.com/Xquik-dev/xquik-haystack), [Paperclip](https://github.com/Xquik-dev/paperclip-plugin-xquik), [Terraform](https://github.com/Xquik-dev/terraform-provider-x-twitter-scraper), [Convex](https://github.com/Xquik-dev/xquik-convex), [Supabase](https://github.com/Xquik-dev/xquik-supabase) & [Strapi](https://github.com/Xquik-dev/strapi-plugin-xquik).
- X (Twitter) MCP for [AI agents](https://github.com/Xquik-dev/xquik-mcp), [VS Code](https://github.com/Xquik-dev/xquik-vscode) & [Raycast](https://github.com/Xquik-dev/xquik-raycast).
- [Xquik X (Twitter) API & scraper](https://xquik.com) and the [X (Twitter) API documentation](https://docs.xquik.com/api-reference/overview).
- [Xquik docs](https://docs.xquik.com), [Xquik llms.txt](https://xquik.com/llms.txt) & [docs llms.txt](https://docs.xquik.com/llms.txt) for AI agents.

## Help & contributing

- Read the [Xquik API authentication guide](https://docs.xquik.com/api-reference/authentication).
- Ask usage questions through the [organization support policy](https://github.com/Xquik-dev/.github/blob/main/SUPPORT.md).
- Report vulnerabilities through the [organization security policy](https://github.com/Xquik-dev/.github/blob/main/SECURITY.md).
- Read the [contribution guide](https://github.com/Xquik-dev/.github/blob/main/CONTRIBUTING.md), then run `bin/check-local`.

Xquik is an independent third-party service. Not affiliated with X Corp. "Twitter" and "X" are trademarks of X Corp.
