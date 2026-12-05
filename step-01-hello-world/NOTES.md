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

## Reflection

- **What I learned:** I learned how to build a remote MCP server using TypeScript, Cloudflare Workers, and the MCP SDK. I understood how Streamable HTTP allows AI clients to communicate with remote MCP servers, how to register tools using McpServer, and why createMcpHandler should create a fresh server instance for each request. I also learned how to test concurrent tool calls and connect my MCP server to Claude and ChatGPT.

- **What was hard and how I got past it:** The most challenging part was connecting my local MCP server to Claude Desktop on Windows. Claude was not reading the configuration file I initially edited. I investigated the application logs, found the correct configuration path for the Windows Store version, and fixed the command configuration using cmd.exe and npx.cmd. I also learned how to verify the public HTTPS endpoint and distinguish an expected HTTP 405 response to a browser GET request from an actual connection failure.

- **What I will learn next on my own:** I want to learn more about MCP authentication and OAuth, secure remote server connections, persistent storage with Cloudflare D1 and Neon, and how to build more advanced MCP tools and interactive MCP Apps. I also want to explore how to make MCP servers multi-tenant and production-ready.
