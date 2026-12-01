#!/usr/bin/env node
/**
 * Minimal zero-dependency stdio-to-Streamable-HTTP bridge for SerpKeep MCP.
 * Native remote HTTP clients (Claude, Cursor, ChatGPT) can connect directly to:
 *   https://serpkeep.com/mcp
 * Use this bridge only for stdio-only MCP hosts.
 */
import readline from "node:readline";

const ENDPOINT = (process.env.SERPKEEP_MCP_URL || "https://serpkeep.com/mcp").trim();
const TOKEN = (process.env.SERPKEEP_TOKEN || "serpkeep_demo").trim();

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

async function forwardLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error: invalid JSON on stdin." },
      }) + "\n"
    );
    return;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        Authorization: `Bearer ${TOKEN}`,
      },
      body: JSON.stringify(parsed),
    });

    if (res.status === 202 || res.status === 204) {
      return;
    }

    const text = await res.text();
    if (!res.ok) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: parsed.id ?? null,
          error: {
            code: -32000,
            message: `Remote MCP server returned HTTP ${res.status}.`,
          },
        }) + "\n"
      );
      return;
    }

    if (text.trim()) {
      process.stdout.write(text.trim() + "\n");
    }
  } catch (err) {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: "2.0",
        id: parsed.id ?? null,
        error: {
          code: -32001,
          message: err instanceof Error ? err.message : "Network error calling SerpKeep MCP.",
        },
      }) + "\n"
    );
  }
}

rl.on("line", (line) => {
  void forwardLine(line);
});
