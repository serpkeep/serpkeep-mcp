# serpkeep-mcp

Run an SEO audit on any public page, explain a traffic drop and write SEO reports for clients in Claude, ChatGPT or Cursor with [SerpKeep's hosted Google Search Console MCP server](https://serpkeep.com/google-search-console-mcp?utm_source=npm&utm_medium=readme). Compare clicks across two periods, find competing pages and export saved rows as CSV or JSON. Connect Bing Webmaster Tools separately to add Bing search data. Google Analytics 4: coming soon.

**Start here:** [sign in to SerpKeep free with Google](https://serpkeep.com/?utm_source=npm&utm_medium=readme) to use your own Search Console data. Without an account you can check public pages and try the other tools on sample data.

**Who runs it:** SerpKeep publishes this package and operates the hosted service at serpkeep.com. Every tool call goes to that service, which stores a copy of the Search Console rows of the sites you connect.

Use the hosted URL directly in clients that support remote MCP. This package provides a zero-dependency stdio bridge for clients that need a local process.

[SerpKeep plans](https://serpkeep.com/pricing?utm_source=npm&utm_medium=readme) include free on-demand Search Console reports. Paid plans cost $29 a month for Pro, $79 for Agency and $149 for Scale (USD).

When you add the hosted server, the approval page opens in your browser: connect Search Console with Google there, or continue with sample data. Run `list_properties` and check for `dataSource` set to `live`. If it says `demo`, reconnect and choose Google. Search Console access is read-only. Add Bing separately in the dashboard.

[Setup and a two-period example](https://serpkeep.com/google-search-console-mcp?utm_source=npm&utm_medium=readme) · [Tool reference](https://serpkeep.com/docs?utm_source=npm&utm_medium=readme#mcp) · [Try sample data](https://serpkeep.com/mcp?utm_source=npm&utm_medium=readme#playground)

## Quick start (hosted remote MCP, recommended)

### Claude (Web and Desktop)
1. Open **Settings -> Connectors -> Add custom connector**.
2. Enter the remote MCP URL:
   ```text
   https://serpkeep.com/mcp
   ```
3. Approve access and check the property list.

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

### Gemini CLI
```bash
gemini extensions install https://github.com/serpkeep/serpkeep-mcp
```

### Agent plugin and skill
This repository is also an [Agent Plugins](https://agent-plugins.org) package. `plugin.json`, `mcp.json` and `skills/serpkeep` connect the hosted server and explain which tool answers which question. Clients that load that format, such as Kiro, Cursor and Hermes Agent, can install it from the repository URL. To add only the skill:
```bash
npx skills add serpkeep/serpkeep-mcp
```

### ChatGPT / OpenAI MCP clients
Connect `https://serpkeep.com/mcp` using OAuth 2.1 Dynamic Client Registration (`/.well-known/oauth-protected-resource`).

## Zero-dependency stdio bridge (`npx -y serpkeep-mcp`)

If your MCP host only supports local stdio servers, run `serpkeep-mcp` via `npx` (requires Node 18+, zero runtime dependencies):

```bash
# Verify connectivity and list all 13 standard tools against the public sample dataset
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

## Available MCP tools (13 standard tools)

| Tool | Source | Description |
| --- | --- | --- |
| `list_properties` | GSC | List verified Search Console properties with archived row counts and synced date ranges. |
| `sync_property` | GSC | Sync on demand. The default fetch limit is 25,000 web rows. Up to 15,000 are saved per property. |
| `query_search_analytics` | GSC | Query clicks, impressions, CTR and position for saved dates. Default sync omits country and device. |
| `find_cannibalization` | GSC | Detect queries split across competing URLs with wasted-click scores and canonical fixes. |
| `find_striking_distance` | GSC | Surface Page 2 queries (positions 11 to 20 by default) ranked by estimated Top-3 click upside. |
| `compare_periods` | GSC | Compare two periods, read from Google when the days are not saved, and review up to 25 changes by absolute click difference. |
| `export_unlimited_rows` | GSC | Export saved rows in CSV or JSON. Storage limits apply despite the tool name. |
| `query_ga4_organic` | GA4 | Query organic landing page sessions. Request users or key events separately. |
| `query_bing_webmaster` | Bing | Query Bing Webmaster Tools clicks, impressions, CTR, and average position. |
| `generate_client_report` | All | Generate a Markdown or JSON report. Check optional GA4 and Bing dates separately. |
| `find_ctr_opportunities` | GSC | Compare CTR with position benchmarks. |
| `audit_site_seo` | Web | SEO audit of any public page: redirects, crawl files, titles, headings and canonicals. |
| `get_ai_visibility` | GSC | Inspect available AI Overviews and AI Mode data. |

## Storage and export limits

SerpKeep keeps up to 15,000 web rows per property, newest dates first. A new sync can displace earlier rows. The snapshot expires 365 days after its last write. Keep independent copies and check that both periods are present before comparing. Sync on demand while Google still supplies the data.

- Connect your workspace: [https://serpkeep.com](https://serpkeep.com?utm_source=npm&utm_medium=readme)
- Live browser MCP playground: [https://serpkeep.com/mcp](https://serpkeep.com/mcp?utm_source=npm&utm_medium=readme)
- Free zero-signup browser SEO tools: [https://serpkeep.com/tools/keyword-cannibalization-checker](https://serpkeep.com/tools/keyword-cannibalization-checker?utm_source=npm&utm_medium=readme)

## Privacy and support

- Privacy policy: [https://serpkeep.com/privacy](https://serpkeep.com/privacy)
- Support: [hello@serpkeep.com](mailto:hello@serpkeep.com)

## License

MIT License. See [LICENSE](./LICENSE).
