# Installing SerpKeep for Cline

SerpKeep is a hosted remote MCP server for Google Search Console. There is nothing to build or install locally, and no API key.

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

On first connection Cline opens SerpKeep's OAuth page (OAuth 2.1 with PKCE and dynamic client registration). Approve it in the browser.

To use your own Search Console data, sign in at https://serpkeep.com with Google in that same browser before approving. Without a SerpKeep sign-in the connection uses a sample property, which is enough to test the setup.

## 3. Check it works

Call `list_properties` with `{}`. In the result, `dataSource` is `live` for your own data or `demo` for the sample property. Then try `compare_periods` or `generate_client_report` on a property from that list.

## Clients that only run local processes

```bash
npx -y serpkeep-mcp --check
```

The `serpkeep-mcp` npm package is a zero-dependency stdio bridge to the same hosted server.
