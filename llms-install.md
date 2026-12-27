# Installing SerpKeep for Cline

SerpKeep is a hosted remote MCP server for SEO audits of public pages and for Google Search Console. There is nothing to build or install locally, and no API key.

## 1. Add the server

Cline CLI:

```bash
cline mcp add serpkeep https://serpkeep.com/mcp --transport streamableHttp --yes
```

Cline in VS Code: add this to `cline_mcp_settings.json`:

```json
{
  "mcpServers": {
    "serpkeep": {
      "type": "streamableHttp",
      "url": "https://serpkeep.com/mcp"
    }
  }
}
```

## 2. Sign in

On first connection Cline opens SerpKeep's OAuth page (OAuth 2.1 with PKCE and dynamic client registration). Connect Search Console there with Google and approve, or continue with sample data, which is enough to test the setup.

More at https://serpkeep.com/?ref=cline

## 3. Check it works

Call `list_properties` with `{}`. In the result, `dataSource` is `live` for your own data or `demo` for the sample property. `audit_site_seo` checks any public page and needs no Search Console site. With a site connected, try `compare_periods` or `generate_client_report` on a property from that list.

## Clients that only run local processes

```bash
npx -y serpkeep-mcp --check
```

The `serpkeep-mcp` npm package is a zero-dependency stdio bridge to the same hosted server.
