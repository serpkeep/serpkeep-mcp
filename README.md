# serpkeep-mcp

Lightweight open-source MCP configuration and zero-dependency stdio bridge for **SerpKeep** (`https://serpkeep.com/mcp`), a hosted multi-source SEO MCP server for **Google Search Console**, **Google Analytics 4**, and **Bing Webmaster Tools**.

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

## Zero-dependency stdio bridge (for stdio-only hosts)

If your MCP host only supports local stdio servers, run the included Node 18+ bridge (`bin/serpkeep-mcp.mjs`). It requires zero npm packages:

```bash
# Test against the public read-only sample dataset
SERPKEEP_TOKEN=serpkeep_demo node ./bin/serpkeep-mcp.mjs

# Or use a personal MCP Bearer token minted from https://serpkeep.com/dashboard
SERPKEEP_TOKEN=sk_mcp_your_token node ./bin/serpkeep-mcp.mjs
```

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
