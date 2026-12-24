export const PACKAGE_VERSION = "0.2.4";
export const DEFAULT_ENDPOINT = "https://serpkeep.com/mcp";
export const DEFAULT_TOKEN = "serpkeep_demo";

export function validateEndpointUrl(rawUrl) {
  const candidate = String(rawUrl || "").trim();
  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error(`Invalid MCP endpoint URL: ${candidate}`);
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error(`MCP endpoint URL must use https:// or http:// (got ${parsed.protocol})`);
  }
  return parsed.toString();
}

export function parseCliArgs(argv = [], env = process.env) {
  const result = {
    endpoint: env.SERPKEEP_MCP_URL?.trim() || DEFAULT_ENDPOINT,
    token: env.SERPKEEP_TOKEN?.trim() || DEFAULT_TOKEN,
    mode: "stdio", // "stdio" | "help" | "version" | "check" | "print-config"
    configTarget: "cursor",
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") {
      result.mode = "help";
      return result;
    }
    if (arg === "-v" || arg === "--version") {
      result.mode = "version";
      return result;
    }
    if (arg === "--check") {
      result.mode = "check";
      continue;
    }
    if (arg === "--print-config") {
      result.mode = "print-config";
      const next = argv[i + 1];
      if (next && !next.startsWith("-")) {
        result.configTarget = next.toLowerCase();
        i++;
      }
      continue;
    }
    if (arg === "--url" || arg === "--endpoint") {
      const next = argv[i + 1];
      if (!next) throw new Error(`Missing value after ${arg}`);
      result.endpoint = next.trim();
      i++;
      continue;
    }
    if (arg.startsWith("--url=")) {
      result.endpoint = arg.slice("--url=".length).trim();
      continue;
    }
    if (arg.startsWith("--endpoint=")) {
      result.endpoint = arg.slice("--endpoint=".length).trim();
      continue;
    }
    if (arg === "--token") {
      const next = argv[i + 1];
      if (!next) throw new Error("Missing value after --token");
      result.token = next.trim();
      i++;
      continue;
    }
    if (arg.startsWith("--token=")) {
      result.token = arg.slice("--token=".length).trim();
      continue;
    }
    throw new Error(`Unknown argument: ${arg}. Run serpkeep-mcp --help for usage.`);
  }

  result.endpoint = validateEndpointUrl(result.endpoint);
  if (!result.token) {
    result.token = DEFAULT_TOKEN;
  }
  return result;
}

export function buildClientConfigSnippet(target, endpoint = DEFAULT_ENDPOINT) {
  const cleanUrl = validateEndpointUrl(endpoint);
  if (target === "claude-code") {
    return `claude mcp add --transport http serpkeep ${cleanUrl}`;
  }
  if (target === "claude" || target === "claude-desktop") {
    return JSON.stringify(
      {
        mcpServers: {
          serpkeep: {
            command: "npx",
            args: ["-y", "serpkeep-mcp"],
            env: {
              SERPKEEP_TOKEN: "serpkeep_demo",
            },
          },
        },
      },
      null,
      2
    );
  }
  return JSON.stringify(
    {
      mcpServers: {
        serpkeep: {
          url: cleanUrl,
        },
      },
    },
    null,
    2
  );
}

export function formatHelpText() {
  return [
    `serpkeep-mcp v${PACKAGE_VERSION}`,
    "Zero-dependency stdio-to-Streamable-HTTP MCP bridge for SerpKeep (GSC, GA4, Bing).",
    "",
    "Usage:",
    "  npx -y serpkeep-mcp [options]",
    "",
    "Options:",
    `  --url <url>                  Remote MCP endpoint (default: ${DEFAULT_ENDPOINT})`,
    "  --token <bearer>             Bearer token (or set SERPKEEP_TOKEN; default: serpkeep_demo)",
    "  --check                      Run a live tools/list check against the endpoint",
    "  --print-config <target>      Print config for cursor, claude, or claude-code",
    "  -v, --version                Print package version",
    "  -h, --help                   Show this help text",
    "",
    "Without a token the bridge answers from SerpKeep's sample data.",
    `Use your own Search Console data: sign in free at ${SIGNUP_URL}`,
  ].join("\n");
}

/** Where a CLI user signs up. The tag lets SerpKeep count visits that came from the npm package. */
export const SIGNUP_URL = "https://serpkeep.com/?utm_source=npm&utm_medium=cli";

/** One line for stderr (stdout carries the protocol), shown when the bridge runs on sample data. */
export function sampleDataNotice(token) {
  if (token && token !== DEFAULT_TOKEN) return null;
  return `serpkeep-mcp ${PACKAGE_VERSION}: answering from sample data. Sign in free to use your own Search Console data: ${SIGNUP_URL}`;
}

export async function forwardJsonRpcLine(
  line,
  { endpoint = DEFAULT_ENDPOINT, token = DEFAULT_TOKEN, fetchImpl = globalThis.fetch } = {}
) {
  const trimmed = String(line || "").trim();
  if (!trimmed) return null;

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return JSON.stringify({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error: invalid JSON on stdin." },
    });
  }

  try {
    const res = await fetchImpl(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        Authorization: `Bearer ${token}`,
        "User-Agent": `serpkeep-mcp/${PACKAGE_VERSION}`,
      },
      body: JSON.stringify(parsed),
    });

    if (res.status === 202 || res.status === 204) {
      return null;
    }

    const text = await res.text();
    if (!res.ok) {
      return JSON.stringify({
        jsonrpc: "2.0",
        id: parsed.id ?? null,
        error: {
          code: -32000,
          message: `Remote MCP server returned HTTP ${res.status}.`,
        },
      });
    }

    return text.trim() || null;
  } catch (err) {
    return JSON.stringify({
      jsonrpc: "2.0",
      id: parsed.id ?? null,
      error: {
        code: -32001,
        message: err instanceof Error ? err.message : "Network error calling SerpKeep MCP.",
      },
    });
  }
}
