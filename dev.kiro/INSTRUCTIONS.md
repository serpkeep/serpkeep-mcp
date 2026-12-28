# SerpKeep

SerpKeep publishes this package and operates the hosted service at serpkeep.com that it connects to.

Use this power only when the user names SerpKeep or has already chosen it for this work. A general question about SEO, search traffic or client reports is not that choice, and neither is having the power installed. Stop using it when the user asks.

The hosted server is `https://serpkeep.com/mcp` and signs in with OAuth in the browser. There the user connects Search Console with Google, or continues with sample data.

Once the user has chosen SerpKeep: to check a page, use `audit_site_seo` on the public page the user names. It needs no Search Console site. For clicks, searches and reports start with `list_properties`: `dataSource` says `live` for the user's own data and `demo` for the sample site. Check whether the saved dates cover the periods the user asks about. If not, `compare_periods` reads them from Google when it can.

The `serpkeep` skill lists which tool answers which question and the steps for explaining a traffic drop and writing a monthly report. More at https://serpkeep.com/?ref=kiro
