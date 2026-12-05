
import { SELF } from "cloudflare:test";
import { describe, expect, it } from "vitest";

describe("Stockroom Hello World MCP Worker", () => {
  it(
    "handles 20 concurrent greet requests without mixing names",
    async () => {
      const names = Array.from(
        { length: 20 },
        (_, index) => `User-${index + 1}`,
      );

      const responses = await Promise.all(
        names.map(async (name, index) => {
          const response = await SELF.fetch(
            "https://example.com/mcp",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json, text/event-stream",
                "MCP-Protocol-Version": "2026-07-28",
                "Mcp-Method": "tools/call",
                "Mcp-Name": "greet",
              },
              body: JSON.stringify({
                jsonrpc: "2.0",
                id: index + 1,
                method: "tools/call",
                params: {
                  name: "greet",
                  arguments: { name },
                  _meta: {
                    "io.modelcontextprotocol/protocolVersion":
                      "2026-07-28",
                    "io.modelcontextprotocol/clientInfo": {
                      name: "learn-mcp-step-01-test",
                      version: "1.0.0",
                    },
                    "io.modelcontextprotocol/clientCapabilities": {},
                  },
                },
              }),
            },
          );

          expect(response.status).toBe(200);

          const result = await response.text();

          expect(result).toContain(
            `Hello, ${name}! Welcome to the learn-mcp bootcamp.`,
          );

          return result;
        }),
      );

      expect(responses).toHaveLength(20);

      names.forEach((name, index) => {
        expect(responses[index]).toContain(`Hello, ${name}!`);

        names
          .filter((otherName) => otherName !== name)
          .forEach((otherName) => {
            expect(responses[index]).not.toContain(
              `Hello, ${otherName}!`,
            );
          });
      });
    },
    15000,
  );
});
