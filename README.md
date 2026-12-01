# serpkeep-mcp

Zero-dependency MCP stdio bridge and client configuration for **SerpKeep** (`https://serpkeep.com/mcp`), a hosted multi-source SEO MCP server for **Google Search Console**, **Google Analytics 4**, and **Bing Webmaster Tools**.

Connect Claude, Cursor, Claude Code, or ChatGPT in under 60 seconds with OAuth 2.1 + PKCE S256, without maintaining local Python environments or static GCP service account JSON files.

## Quick start (hosted remote MCP, recommended)

### Claude (Web and Desktop)
1. Open **Settings -> Connectors -> Add custom connector**.
2. Enter the remote MCP URL:
   ```text
   https://serpkeep.com/mcp
   ```
3. Complete OAuth 2.1 sign-in to connect your Google Search Console (and optional GA4 / Bing) workspace, or test immediately with the built-in sample dataset.

### Cursor (`.cursor/mcp.json`)
```json
{
  "mcpServers": {
    "serpkeep": {
      "url": "https://serpkeep.com/mcp"
    }
  }
}
```

### Claude Code
```bash
claude mcp add --transport http serpkeep https://serpkeep.com/mcp
```

### ChatGPT / OpenAI MCP clients
Connect `https://serpkeep.com/mcp` using OAuth 2.1 Dynamic Client Registration (`/.well-known/oauth-protected-resource`).

## Zero-dependency stdio bridge (`npx -y serpkeep-mcp`)

If your MCP host only supports local stdio servers, run `serpkeep-mcp` via `npx` (requires Node 18+, zero runtime dependencies):

```bash
# Verify connectivity and list all 10 tools against the public sample dataset
npx -y serpkeep-mcp --check

# Print ready-to-paste client config for cursor, claude, or claude-code
npx -y serpkeep-mcp --print-config cursor

# Run the stdio bridge with a personal MCP Bearer token from https://serpkeep.com/dashboard
SERPKEEP_TOKEN=sk_mcp_your_token npx -y serpkeep-mcp
```

CLI flags:
- `--url <url>` (or `SERPKEEP_MCP_URL`): override the remote MCP endpoint (default `https://serpkeep.com/mcp`).
- `--token <bearer>` (or `SERPKEEP_TOKEN`): personal MCP Bearer token (default `serpkeep_demo`).
- `--check`: verify connectivity and print discovered tools.
- `--print-config <cursor|claude|claude-code>`: print client setup snippet.
- `--version` / `--help`: display version or usage.

See [examples/claude-desktop-stdio.json](./examples/claude-desktop-stdio.json) and [examples/cursor-mcp.json](./examples/cursor-mcp.json).

## Available MCP tools (10 annotated tools)

| Tool | Source | Description |
| --- | --- | --- |
| `list_properties` | GSC | List verified Search Console properties with archived row counts and synced date ranges. |
| `sync_property` | GSC | Pull 25,000-row Search Analytics batches into your permanent archive. |
| `query_search_analytics` | GSC | Query clicks, impressions, CTR, and position across ranges older than 16 months. |
| `find_cannibalization` | GSC | Detect queries split across competing URLs with wasted-click scores and canonical fixes. |
| `find_striking_distance` | GSC | Surface Page 2 queries (positions 6 to 25) ranked by estimated Top-3 click upside. |
| `compare_periods` | GSC | Diff any two date ranges for Core Update winners, losers, and position shifts. |
| `export_unlimited_rows` | GSC | Export full CSV or JSON rows without the 1,000-row Search Console UI cap. |
| `query_ga4_organic` | GA4 | Query GA4 organic search landing-page sessions, engaged sessions, users, and key events. |
| `query_bing_webmaster` | Bing | Query Bing Webmaster Tools clicks, impressions, CTR, and average position. |
| `generate_client_report` | All | Generate a Markdown or JSON SEO change report combining period deltas, cannibalization, Page 2 wins, GA4, and Bing. |

## Hosted multi-site archive and agency client reports

Need permanent Search Console history past Google's 16-month cutoff, multi-client workspaces across GSC + GA4 + Bing, and 1-click Markdown/HTML/CSV client SEO change reports?

- Connect your workspace in 30 seconds: [https://serpkeep.com](https://serpkeep.com)
- Live browser MCP playground: [https://serpkeep.com/mcp](https://serpkeep.com/mcp)
- Free zero-signup browser SEO tools: [https://serpkeep.com/tools/keyword-cannibalization-checker](https://serpkeep.com/tools/keyword-cannibalization-checker)

## License

MIT License. See [LICENSE](./LICENSE).
