# SerpKeep

Use this power when the user asks about Google Search Console clicks, SEO reports for a client, pages competing for one query, or queries on page 2 of Google.

The hosted server is `https://serpkeep.com/mcp` and signs in with OAuth in the browser. To use their own data, the user signs in with Google at https://serpkeep.com first, then approves the connection in the same browser. Without that sign-in the server answers from a sample property.

Start with `list_properties`. `dataSource` says `live` for the user's own data and `demo` for the sample property. Check that the saved dates cover the periods the user asks about before comparing them.

The `serpkeep` skill lists which tool answers which question and the steps for explaining a drop and writing a monthly report.
