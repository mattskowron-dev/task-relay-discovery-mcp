/**
 * Streamable HTTP MCP endpoint for Task Relay discovery-only server.
 * No paid execution. No wallet. No proxy of F1-F5 processors.
 */
import express from "express";
import { randomUUID } from "node:crypto";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";
import { findJobs, getJob, listJobs } from "./jobs.js";

function buildServer(): McpServer {
  const server = new McpServer({
    name: "task-relay-discovery",
    version: "1.0.0",
  });

  server.tool(
    "list_task_relay_jobs",
    "List Task Relay F1-F5 paid job contracts (discovery only; does not execute jobs)",
    {
      max_price_usdc: z.number().optional(),
      task_type: z.string().optional(),
    },
    async ({ max_price_usdc, task_type }) => ({
      content: [{ type: "text", text: JSON.stringify({ jobs: listJobs(max_price_usdc, task_type) }, null, 2) }],
    })
  );

  server.tool(
    "find_task_relay_job",
    "Find Task Relay F1-F5 contracts matching a machine need (deterministic local match; Task Relay only)",
    {
      machine_need: z.string(),
      max_price_usdc: z.number().optional(),
    },
    async ({ machine_need, max_price_usdc }) => ({
      content: [{ type: "text", text: JSON.stringify(findJobs(machine_need, max_price_usdc), null, 2) }],
    })
  );

  server.tool(
    "get_task_relay_job_contract",
    "Get exact public Task Relay job contract for F1-F5",
    {
      franchise_id: z.enum(["F1", "F2", "F3", "F4", "F5", "f1", "f2", "f3", "f4", "f5"]),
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
      return { content: [{ type: "text", text: JSON.stringify(contract, null, 2) }] };
    }
  );

  return server;
}

const app = express();
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.json({
    service: "task-relay-discovery-mcp",
    status: "ok",
    tools: ["list_task_relay_jobs", "find_task_relay_job", "get_task_relay_job_contract"],
    paid_execution: false,
  });
});

// Stateless streamable HTTP (one transport per request) for discovery-only MCP
app.post("/mcp", async (req, res) => {
  const server = buildServer();
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
  });
  res.on("close", () => {
    void transport.close();
    void server.close();
  });
  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});

app.get("/mcp", async (req, res) => {
  res.status(405).json({ error: "Use POST /mcp for streamable HTTP MCP" });
});

const port = Number(process.env.PORT || 8787);
app.listen(port, () => {
  console.log(`task-relay-discovery-mcp listening on ${port}`);
});
