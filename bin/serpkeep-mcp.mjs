#!/usr/bin/env node
/**
 * Zero-dependency stdio-to-Streamable-HTTP bridge for SerpKeep MCP.
 * Native remote HTTP clients (Claude, Cursor, ChatGPT) can connect directly to:
 *   https://serpkeep.com/mcp
 * Use `npx -y serpkeep-mcp` for stdio-only MCP hosts or quick CLI checks.
 */
import readline from "node:readline";
import {
  PACKAGE_VERSION,
  buildClientConfigSnippet,
  formatHelpText,
  forwardJsonRpcLine,
  parseCliArgs,
  sampleDataNotice,
} from "../lib/bridge.mjs";

let config;
try {
  config = parseCliArgs(process.argv.slice(2), process.env);
} catch (err) {
  process.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
  process.exit(1);
}

if (config.mode === "help") {
  process.stdout.write(`${formatHelpText()}\n`);
  process.exit(0);
}

if (config.mode === "version") {
  process.stdout.write(`${PACKAGE_VERSION}\n`);
  process.exit(0);
}

if (config.mode === "print-config") {
  process.stdout.write(`${buildClientConfigSnippet(config.configTarget, config.endpoint)}\n`);
  process.exit(0);
}

if (config.mode === "check") {
  const payload = JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} });
  const raw = await forwardJsonRpcLine(payload, {
    endpoint: config.endpoint,
    token: config.token,
  });
  if (!raw) {
    process.stderr.write("No response received from remote MCP endpoint.\n");
    process.exit(1);
  }
  const parsed = JSON.parse(raw);
  if (parsed.error) {
    process.stderr.write(`MCP check failed: ${parsed.error.message}\n`);
    process.exit(1);
  }
  const tools = parsed.result?.tools ?? [];
  process.stdout.write(
    `Connected to ${config.endpoint} (${tools.length} tools: ${tools.map((t) => t.name).join(", ")})\n`
  );
  const notice = sampleDataNotice(config.token);
  if (notice) process.stdout.write(`${notice}\n`);
  process.exit(0);
}

{
  const notice = sampleDataNotice(config.token);
  if (notice) process.stderr.write(`${notice}\n`);
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on("line", (line) => {
  void forwardJsonRpcLine(line, {
    endpoint: config.endpoint,
    token: config.token,
  }).then((output) => {
    if (output) {
      process.stdout.write(`${output}\n`);
    }
  });
});
