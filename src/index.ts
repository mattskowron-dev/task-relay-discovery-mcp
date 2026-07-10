#!/usr/bin/env node
/**
 * Task Relay Discovery MCP (stdio)
 * Exactly three tools. No paid execution. No wallet. No proxy.
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { findJobs, getJob, listJobs } from "./jobs.js";

const server = new McpServer({
  name: "task-relay-discovery",
  version: "1.0.0",
});

server.tool(
  "list_task_relay_jobs",
  "List Task Relay F1-F5 paid job contracts (discovery only; does not execute jobs)",
  {
    max_price_usdc: z.number().optional().describe("Optional max price filter in USDC"),
    task_type: z.string().optional().describe("Optional exact task_type filter"),
  },
  async ({ max_price_usdc, task_type }) => {
    const jobs = listJobs(max_price_usdc, task_type);
    return {
      content: [{ type: "text", text: JSON.stringify({ jobs }, null, 2) }],
    };
  }
);

server.tool(
  "find_task_relay_job",
  "Find Task Relay F1-F5 contracts matching a machine need (deterministic local match only; Task Relay jobs only)",
  {
    machine_need: z.string().describe("Machine need phrase (not a brand query)"),
    max_price_usdc: z.number().optional().describe("Optional max price filter in USDC"),
  },
  async ({ machine_need, max_price_usdc }) => {
    const result = findJobs(machine_need, max_price_usdc);
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  }
);

server.tool(
  "get_task_relay_job_contract",
  "Get exact public Task Relay job contract for F1-F5 (discovery only)",
  {
    franchise_id: z
      .enum(["F1", "F2", "F3", "F4", "F5", "f1", "f2", "f3", "f4", "f5"])
      .describe("Franchise id F1-F5"),
  },
  async ({ franchise_id }) => {
    const job = getJob(franchise_id);
    if (!job) {
      return {
        content: [{ type: "text", text: JSON.stringify({ error: "unknown franchise_id" }) }],
        isError: true,
      };
    }
    const { keywords: _k, ...contract } = job;
    return {
      content: [{ type: "text", text: JSON.stringify(contract, null, 2) }],
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
