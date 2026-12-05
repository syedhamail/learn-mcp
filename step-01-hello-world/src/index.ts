
import { createMcpHandler } from "agents/mcp/server";
import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

const handler = createMcpHandler(() => {
  const server = new McpServer({
    name: "learn-mcp-step-01",
    version: "0.1.0",
  });

  server.registerTool(
    "greet",
    {
      description: "Return a friendly greeting for the given name",
      inputSchema: {
        name: z.string().describe("The name to greet"),
      },
    },
    async ({ name }) => {
      return {
        content: [
          {
            type: "text",
            text: `Hello, ${name}! Welcome to the learn-mcp bootcamp.`,
          },
        ],
      };
    }
  );

  server.registerTool(
    "get_time",
    {
      description:
        "Return the current time in the given IANA timezone (defaults to UTC)",
      inputSchema: {
        timezone: z
          .string()
          .optional()
          .describe("IANA timezone, e.g., 'America/New_York'"),
      },
    },
    async ({ timezone }) => {
      const now = new Date();

      const time = timezone
        ? now.toLocaleString("en-US", { timeZone: timezone })
        : now.toISOString();

      return {
        content: [
          {
            type: "text",
            text: `Current time${timezone ? ` in ${timezone}` : " (UTC)"}: ${time}`,
          },
        ],
      };
    }
  );

  return server;
});

export default {
  fetch(request, env, ctx) {
    return handler(request, env, ctx);
  },
} satisfies ExportedHandler;
