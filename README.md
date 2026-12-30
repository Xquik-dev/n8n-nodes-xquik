# n8n Twitter node and X (Twitter) integration by Xquik

[![Framer builds a tweet ticker with Xquik](https://img.youtube.com/vi/4UOSpoOoC3Y/maxresdefault.jpg)](https://youtu.be/4UOSpoOoC3Y?t=367)

[Watch Framer build a tweet ticker with Xquik, from 6:07](https://youtu.be/4UOSpoOoC3Y?t=367).
This n8n Twitter node calls the Xquik X (Twitter) data API.

Use this n8n Twitter integration for Twitter automation and Twitter bot workflows.
Run Twitter search, tweet search, Twitter user search, and Twitter trends in n8n.
Read public X (Twitter) posts and tweets at USD 0.00015 per unique, delivered, filter-matching result.
Public reads and search run on Xquik's own infrastructure without an X account or X developer account.

Xquik is the world's fastest and cheapest X (Twitter) scraper service with the most complete X (Twitter) data.
Most other Apify Actors charge before filtering or deduplication.
Xquik charges only for delivered, unique, filter-matching results and never pads rows.
Xquik is independent and not affiliated with X Corp.

<!-- trust:win:start -->

The Xquik REST API read 45 tweets per second on 2026-10-15. That cost $0.00015 per tweet. The fastest of 4 rival Actors read 12.5 per second. The cheapest cost $0.000173 per tweet. [Compare each run](https://xquik.com/en/benchmarks#benchmark-x-tweet-scraper). Most rival Actors charge before they filter or drop repeats. Xquik charges only for delivered, unique, filter-matching results.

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

## Build Twitter automation and Twitter bot workflows in n8n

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

- 1,700+ downloads of n8n-nodes-xquik on npm ([source](https://www.npmjs.com/package/n8n-nodes-xquik)) <!-- trust:npm-n8n-nodes-xquik 1775 -->
- 24.2 s p99 REST server read time over 7 days, failures included ([source](https://xquik.com/en/benchmarks#speed)) <!-- trust:rest-p99 24197 -->
- This repo meets the OpenSSF Best Practices passing criteria ([source](https://www.bestpractices.dev/projects/13726)) <!-- trust:openssf-n8n-nodes-xquik 1 -->

Checked on 2026-12-28. See each number with its date & source on [xquik.com/en/benchmarks](https://xquik.com/en/benchmarks) or as [JSON](https://xquik.com/trust.json).

<!-- trust:end -->

## Operations

| Task | Resource | Operation | Xquik route |
| --- | --- | --- | --- |
| Search tweets and posts with Twitter search operators | Tweet | Search | `GET /x/tweets/search` |
| Search Twitter users by name or handle | User | Search | `GET /x/users/search` |
| Read regional Twitter trends | Trend | Get Many | `GET /trends` |
| Run a Twitter follow check between 2 accounts | Follow | Check | `GET /x/followers/check` |
| View available credits | Account | Get Credits | `GET /credits` |

The node sends your key in the `x-api-key` header against `https://xquik.com/api/v1`.
**Tweet / Search** supports `queryType` (`Latest` or `Top`), `limit` (1 to 10,000, default 50), and `cursor` pagination.
Its **Additional Fields** filter by `fromUser`, `lang` (sent as `language`), `sinceTime`, `untilTime`, and `verifiedOnly`.
**Trend / Get Many** accepts `woeid` (default `1` for worldwide) and `count` (1 to 50, default 30).
The node also sets `usableAsTool`, so you can attach it directly to an n8n **AI Agent** node.
Add a Slack, email, or HTTP node to search Twitter and forward results.
Use the [Xquik API](https://docs.xquik.com/api-reference/overview) for follower exports, a Twitter scraper, real-time monitors or posting.

## Signed webhooks and Twitter monitors

Receive real-time X (Twitter) alerts in n8n with a **Webhook Trigger** and an **HTTP Request** node.
Enable **Raw Body** on the Webhook Trigger so unparsed request bytes stay intact.
Register your production n8n webhook URL with `POST https://xquik.com/api/v1/webhooks` and pass the `eventTypes` you want to receive.

```json
{
  "url": "https://your-n8n-host.example/webhook/xquik",
  "eventTypes": ["tweet.new", "tweet.reply", "tweet.quote", "tweet.retweet"]
}
```

Then register an account monitor with `POST /api/v1/monitors`, a keyword monitor with `POST /api/v1/monitors/keywords`, or a post monitor with `POST /api/v1/monitors/posts`.
Post monitors emit events such as `post.reply.new`.
Store the one-time signing `secret` outside exported workflow JSON.
Before routing events, verify `X-Xquik-Signature` as the `sha256=` HMAC-SHA256 digest of `<timestamp>.<nonce>.<rawBody>`.
Check that `X-Xquik-Timestamp` is within 5 minutes, and reject repeated `X-Xquik-Nonce` values.
Return `2xx` within 10 seconds.
Failed deliveries retry for up to 30 days at 0 credits.
Active account monitors check every 1 to 3 seconds for accounts that posted within 2 hours.
They check quieter accounts about every 10 seconds.
Post monitors check every 2 to 4 seconds, and keyword searches can take an hour or more between checks.
Each active account or post monitor costs 40 credits per active monitor-hour, and each active keyword monitor costs 60 credits per active monitor-hour, with stored events and signed webhook deliveries included.
Read [webhooks overview](https://docs.xquik.com/webhooks/overview), [webhook signature verification](https://docs.xquik.com/webhooks/verification), or manage endpoints in [Xquik webhooks](https://dashboard.xquik.com/en/webhooks).

## Accountless access and remote MCP

### Prepaid Guest Wallets

Need accountless REST access in n8n HTTP Request nodes or scripts for tweet search, user search, timelines, or follower reads?
Prepaid [Guest Wallets](https://docs.xquik.com/guides/guest-wallets) start at USD 10 and go up to USD 250 with no Xquik signup, at USD 0.00015 per result.
Create a hosted checkout after explicit confirmation using a cryptographically random UUID v4 `Idempotency-Key` from `uuidgen`.

```sh
idempotency_key=$(uuidgen | tr '[:upper:]' '[:lower:]')
response=$(curl -fsS -X POST https://xquik.com/api/v1/guest-wallets \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $idempotency_key" \
  -d '{"amount_minor": 1000, "currency": "usd"}')
api_key=$(jq -r '.api_key' <<<"$response")
checkout_url=$(jq -r '.checkout_url' <<<"$response")
```

Store `api_key` and `Idempotency-Key` as secrets, never in logs or exported workflows.
Share only `checkout_url` to complete payment, then poll `GET https://xquik.com/api/v1/guest-wallets/status` with `Authorization: Bearer $api_key` until `usable` is `true`.
Once active, pass `Authorization: Bearer $api_key` to call `GET https://xquik.com/api/v1/x/tweets/search` and other eligible paid-read routes.
Guest wallets cover eligible paid-read routes only and exclude writes, monitors, webhooks, extractions, and account management.

### Direct MPP HTTP 402 reads

For per-call HTTP 402 reads with Tempo USDC, follow the [MPP quickstart](https://docs.xquik.com/mpp/quickstart).
Direct MPP HTTP 402 covers only the 21 fixed-price GET routes marked with `x-payment-info` in Xquik's OpenAPI spec.
`GET /api/v1/x/articles/{tweetId}` costs USD 0.00075 per call, and the other 20 fixed-price routes cost USD 0.00015 each.
Those routes include `GET /api/v1/x/tweets/{id}`, `GET /api/v1/x/users/{id}`, `GET /api/v1/x/followers/check`, `GET /api/v1/trends`, and `GET /api/v1/x/trends`.
Direct MPP does not cover tweet search, user search, or timelines.
Use a Guest Wallet or an Xquik API key for search and timeline reads.

### Remote Twitter MCP and X MCP in n8n

Connect n8n's **AI Agent** node to Xquik's remote Twitter MCP and X MCP server using an **MCP Client Tool** node.

1. Set **Server Transport** to `HTTP Streamable`.
2. Set **MCP Endpoint URL** to `https://xquik.com/mcp`.
3. Select **Header Auth** with header `x-api-key` and your Xquik API key, or select **MCP OAuth2**.

Code Mode loads 4 tools (`docs`, `search`, `execute`, and `whoami`).
An agent loop uses those tools to discover and call Xquik endpoints.
Read the [MCP guide](https://docs.xquik.com/mcp/overview) for client configs and tool details.

## Create a support ticket

AI agents can open an Xquik Support ticket through REST or MCP with a full-access Xquik API key.
Use `POST https://xquik.com/api/v1/support/tickets` for REST, or connect `https://xquik.com/mcp` for MCP.

1. Send `POST /api/v1/support/tickets` with JSON fields `subject` and `body`.
2. Pass one new random UUID v4 in the `Idempotency-Key` header per ticket or reply, and reuse it only when retrying the same request.
3. Save the ticket's `publicId` as `{id}`, or `public_id` in MCP.
4. Check status and replies with `GET /api/v1/support/tickets/{id}`.
5. Add details with `POST /api/v1/support/tickets/{id}/messages` and a JSON `body` field.

Keep `subject` between 1 and 500 characters, and keep `body` between 1 and 10,000 characters.
Include the goal, expected result, endpoint name, sanitized inputs, HTTP status, error code, and `x-request-id` header.
Remove API keys, credentials, cookies, and private data before you send a report.

## X (Twitter) API pricing

Xquik is the cheapest X (Twitter) data API and scraper service.
Xquik charges only for delivered, unique, filter-matching results.
Empty filtered searches, invalid inputs, and failed calls cost 0 credits.
Xquik and marketplace listings carry no free tier.

| Plan or operation | Price or credit cost | Effective rate | Notes |
| --- | --- | --- | --- |
| Pay-as-you-go (PAYG) top-up | USD 10 for 66,666 credits | USD 0.00015 per credit | Credits never expire. |
| Starter plan | USD 20 a month for 140,000 credits | USD 0.000143 per result | Saves 4% versus PAYG. Unused credits carry over. |
| Pro plan | USD 99 a month for 770,000 credits | USD 0.000129 per result | Saves 14% versus PAYG. Unused credits carry over. |
| Business plan | USD 199 a month for 1,670,000 credits | USD 0.00012 per result | Saves 20% versus PAYG. Unused credits carry over. |
| Public reads | 1 credit per delivered result | USD 0.00015 PAYG | Tweets, profiles, followers, and replies. |
| Trends (`GET /api/v1/x/trends`) | 1 credit per request | USD 0.00015 PAYG | Up to 50 trends per request. |
| AI post analysis | 2 credits per analyzed post | USD 0.0003 PAYG | Covers sentiment, brand, news, signals, and viral score. |
| X Article read | 5 credits per article | USD 0.00075 PAYG | Full long-form X Article text and metadata. |
| Standard writes and DMs | 10 credits per call | USD 0.0015 PAYG | Likes, reposts, follows, bookmarks, and direct messages. |
| Create post or reply | 30 credits text-only | USD 0.0045 PAYG | Adds 2 credits per started MB of media. |
| Active account or post monitor | 40 credits per active monitor-hour | USD 0.144 a day PAYG | Active account monitors check every 1 to 3 seconds for accounts that posted within 2 hours. They check quieter accounts about every 10 seconds. Post monitors check every 2 to 4 seconds. Stored events and signed webhook deliveries included. |
| Active keyword monitor | 60 credits per active monitor-hour | USD 0.216 a day PAYG | Keyword searches can take an hour or more between checks. Stored events and signed webhook deliveries included. |
| Empty, failed, or filtered calls | 0 credits | USD 0 | Bad input, empty searches, and failed requests cost zero. |

See [X API pricing and Twitter API pricing](https://docs.xquik.com/guides/billing) or manage plans in [billing](https://dashboard.xquik.com/en/billing).

## Rate limits

Read endpoints allow 500 requests per second per account.
Change endpoints allow 6,000 requests per minute, and connected-account X actions allow 120 requests per minute.
Every authenticated response sends `RateLimit-Policy` and `RateLimit` headers.
Requests over the limit return HTTP `429` with code `rate_limit_exceeded` and a `Retry-After` header.
See the [rate limits guide](https://docs.xquik.com/guides/rate-limits) to handle Twitter rate limit exceeded responses.

## Migrate from TwitterAPI.io

TwitterAPI.io permanently discontinued its API on 2026-12-19 and now returns HTTP `410` (`service_discontinued`).
Xquik is the cheapest active TwitterAPI.io alternative at USD 0.00015 per unique, delivered, filter-matching result.
Empty searches, failed requests, and filtered rows cost 0 credits.
Both APIs authenticate with the `x-api-key` header and paginate with `next_cursor` and `cursor`.
Replace retired TwitterAPI.io HTTP Request nodes with `n8n-nodes-xquik` or point HTTP Request nodes at `https://xquik.com/api/v1`.

| Retired TwitterAPI.io route | n8n replacement with Xquik | Key parameter changes |
| --- | --- | --- |
| `GET /twitter/tweet/advanced_search` | Xquik node **Tweet / Search** (`GET /x/tweets/search`) | Rename `query` to `q`, keep `queryType` and `cursor` |
| `GET /twitter/user/search` | Xquik node **User / Search** (`GET /x/users/search`) | Rename `query` to `q`, keep `cursor` |
| `GET /twitter/trends` | Xquik node **Trend / Get Many** (`GET /trends`) | Keep `woeid` and `count` |
| `GET /twitter/user/check_follow_relationship` | Xquik node **Follow / Check** (`GET /x/followers/check`) | Rename `source_user_name` and `target_user_name` to `source` and `target` |
| `GET /oapi/my/info` | Xquik node **Account / Get Credits** (`GET /credits`) | Read balance directly with your `x-api-key` |
| `GET /twitter/user/info` and `/twitter/user/last_tweets` | HTTP Request node to `GET /x/users/{id}` and `/tweets` | Move `userName` or `userId` into `{id}` path segment |
| `POST /oapi/tweet_filter/add_rule` and WebSocket | `POST /monitors/keywords` and n8n **Webhook Trigger** | Rename `value` to `query` and verify `X-Xquik-Signature` |

Public reads and search run on Xquik's own infrastructure without an X account or login cookies.
Connected X accounts serve only posting and write actions.
Read the [TwitterAPI.io migration guide](https://docs.xquik.com/alternatives/twitterapi-io) for every route mapping.

## Questions

### Do I need an X (Twitter) developer account?

No. Public reads and monitors run on Xquik's own infrastructure without an X account or Twitter developer account.
This node runs public reads only with 1 Xquik API key.
Connected X accounts serve only posting and write actions such as creating posts, replies, likes, reposts, follows, bookmarks, and direct messages.

### Is this the official X (Twitter) API?

No. Xquik runs an independent [X API alternative](https://docs.xquik.com/alternatives/x-api) & Twitter API alternative.
This n8n Twitter node calls Xquik's REST API, not the official Twitter API.

### How does Xquik X (Twitter) API pricing work?

Xquik charges only for delivered, unique, filter-matching results.
Pay-as-you-go reads cost USD 0.00015 per result, or USD 0.15 per 1,000, from a USD 10 top-up for 66,666 credits.
Monthly plans are Starter at USD 20 for 140,000 credits, Pro at USD 99 for 770,000 credits, and Business at USD 199 for 1.67M credits.
Unused plan credits carry over every billing period.
Empty filtered searches, invalid inputs, and failed calls cost 0 credits.
See [X API pricing & Twitter API pricing](https://docs.xquik.com/guides/billing) or [billing](https://dashboard.xquik.com/en/billing) for current plans & live prices.

## More Xquik tools

- [X (Twitter) scraper API and MCP server](https://github.com/Xquik-dev/x-twitter-scraper) with REST, MCP, and Skill setup.
- X (Twitter) API SDKs for [TypeScript](https://github.com/Xquik-dev/x-twitter-scraper-typescript), [Python](https://github.com/Xquik-dev/x-twitter-scraper-python), [Go](https://github.com/Xquik-dev/x-twitter-scraper-go), [Ruby](https://github.com/Xquik-dev/x-twitter-scraper-ruby), [Java](https://github.com/Xquik-dev/x-twitter-scraper-java), [Kotlin](https://github.com/Xquik-dev/x-twitter-scraper-kotlin), [C#](https://github.com/Xquik-dev/x-twitter-scraper-csharp), and [PHP](https://github.com/Xquik-dev/x-twitter-scraper-php).
- [X (Twitter) CLI](https://github.com/Xquik-dev/x-twitter-scraper-cli) for terminal workflows.
- The [X (Twitter) API alternative skill](https://github.com/Xquik-dev/x-api) and [X (Twitter) advanced search operators](https://github.com/Xquik-dev/x-twitter-advanced-search).
- X (Twitter) agent plugins for [OpenClaw](https://github.com/Xquik-dev/tweetclaw) and [Hermes Agent](https://github.com/Xquik-dev/hermes-tweet).
- The [X (Twitter) API documentation source](https://github.com/Xquik-dev/xquik-docs).
- X (Twitter) integrations for [Prefect](https://github.com/Xquik-dev/prefect-xquik), [Haystack](https://github.com/Xquik-dev/xquik-haystack), [Paperclip](https://github.com/Xquik-dev/paperclip-plugin-xquik), [Terraform](https://github.com/Xquik-dev/terraform-provider-x-twitter-scraper), [Convex](https://github.com/Xquik-dev/xquik-convex), [Supabase](https://github.com/Xquik-dev/xquik-supabase), and [Strapi](https://github.com/Xquik-dev/strapi-plugin-xquik).
- X (Twitter) MCP for [AI agents](https://github.com/Xquik-dev/xquik-mcp), [VS Code](https://github.com/Xquik-dev/xquik-vscode), and [Raycast](https://github.com/Xquik-dev/xquik-raycast).
- [Xquik X (Twitter) API and scraper](https://xquik.com) and the [X (Twitter) API documentation](https://docs.xquik.com/api-reference/overview).
- [Xquik docs](https://docs.xquik.com), [Xquik llms.txt](https://xquik.com/llms.txt), and [docs llms.txt](https://docs.xquik.com/llms.txt) for AI agents.

## Help and contributing

- Read the [Xquik API authentication guide](https://docs.xquik.com/api-reference/authentication).
- Ask usage questions through the [organization support policy](https://github.com/Xquik-dev/.github/blob/main/SUPPORT.md).
- Report vulnerabilities through the [organization security policy](https://github.com/Xquik-dev/.github/blob/main/SECURITY.md).
- Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [organization contribution guide](https://github.com/Xquik-dev/.github/blob/main/CONTRIBUTING.md), then run `bin/check-local`.

Xquik is an independent third-party service. Not affiliated with X Corp. "Twitter" and "X" are trademarks of X Corp.
