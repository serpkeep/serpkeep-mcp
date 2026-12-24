---
name: serpkeep
description: Explain changes in Google Search Console clicks and prepare SEO client reports through SerpKeep's hosted MCP server. Use when the user asks why search traffic moved, wants to compare two periods, find pages competing for one query, find page 2 queries worth improving, export Search Console rows, or write a monthly SEO report.
version: 1.0.0
homepage: https://serpkeep.com
---

# SerpKeep

SerpKeep saves a copy of a site's Google Search Console data and answers questions about it. This skill explains how to use its hosted MCP server. It contains instructions only: no scripts, no local install and no API key.

## Connect

- MCP server URL: `https://serpkeep.com/mcp` (Streamable HTTP, OAuth 2.1 with dynamic client registration)

```json
{
  "mcpServers": {
    "serpkeep": {
      "url": "https://serpkeep.com/mcp"
    }
  }
}
```

To use their own data, the user signs in with Google at https://serpkeep.com first, then approves the connection in the same browser. Without that sign-in the connection answers from a sample property.

Every tool call goes to serpkeep.com. Search Console access is read-only, so nothing in the user's Google account is changed. `sync_property` is the one tool that writes: it saves rows to the user's SerpKeep workspace.

## Before answering

1. Call `list_properties`. Check `dataSource`: `live` is the user's own data and `demo` is the sample property. Tell the user when it is `demo`.
2. Check the saved date range for the property. Both periods of a comparison must fall inside it.
3. If the saved dates are too old, offer to run `sync_property`. A property holds up to 15,000 web rows, newest dates first, so a sync can replace older rows.

## Which tool to use

| The user wants to | Tool |
|---|---|
| See connected sites and saved dates | `list_properties` |
| Refresh the saved data | `sync_property` |
| Look up clicks, impressions, CTR or position | `query_search_analytics` |
| Know why traffic went up or down | `compare_periods` |
| Find pages competing for the same query | `find_cannibalization` |
| Find queries in positions 11 to 20 | `find_striking_distance` |
| Find queries with a low click rate for their position | `find_ctr_opportunities` |
| Get saved rows as CSV or JSON | `export_unlimited_rows` |
| Write a client report | `generate_client_report` |
| Check redirects, robots.txt, sitemap, titles and canonicals | `audit_site_seo` |
| See available AI Overviews and AI Mode data | `get_ai_visibility` |
| Add organic sessions from Google Analytics 4 | `query_ga4_organic` |
| Add Bing search data | `query_bing_webmaster` |

Google Analytics 4 and Bing are connected separately in the SerpKeep dashboard.

## Explain a drop in clicks

1. `list_properties` to confirm the property and its saved dates.
2. `compare_periods` with two periods of equal length. Use the same weekdays in both.
3. Name the pages and queries that account for most of the change. Separate lost position from lost impressions: a page can hold its position while fewer people search.
4. `find_cannibalization` if two pages swapped places for a query.
5. State the exact dates, the property and any limit the tool reports. Say what the data shows, and mark guesses about the cause as guesses.

## Monthly client report

1. Choose the reporting month and the one before it, and check that both are saved.
2. `generate_client_report` in Markdown. Check the Google Analytics and Bing dates separately if they are included.
3. Add a short summary in plain words: what changed, which pages it affected and what to do next.

Estimated click gains are estimates. Do not present them as a forecast.
