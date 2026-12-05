https://learn-mcp-step-01.stockroom-mcp-hamail.workers.dev/mcp

# Step 01 — Hello World MCP Server

## Overview
A remote MCP server built with TypeScript, Cloudflare Workers and MCP SDK v2.

## Tools
- greet: Returns a greeting for the supplied name.
- get_time: Returns the current time in an optional IANA timezone.

## Install
npm install

## Run locally
npm run dev

Local endpoint: http://127.0.0.1:8787/mcp

## Type checking
npm run typecheck

## Run tests
npm test

The Vitest Workers test sends 20 concurrent greet requests with different names and verifies that responses do not mix.

## MCP Inspector
Run: npx @modelcontextprotocol/inspector

Transport: Streamable HTTP
Local URL: http://127.0.0.1:8787/mcp

## Deploy
Authenticate: npx wrangler login
Deploy: npx wrangler deploy

## Public endpoint
https://learn-mcp-step-01.stockroom-mcp-hamail.workers.dev/mcp

## Architecture
The Worker uses createMcpHandler from agents/mcp/server. The handler is created once at module scope. Its factory creates a fresh McpServer and registers the tools for each request.

This avoids sharing request-specific server state between concurrent requests.

## Verification
Both greet and get_time were successfully tested using:
- Claude Desktop
- Claude.ai
- MCP Inspector locally
- MCP Inspector with the deployed Worker
- ChatGPT

Worker name: learn-mcp-step-01
Cloudflare subdomain: stockroom-mcp-hamail
