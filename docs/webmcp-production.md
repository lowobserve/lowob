# WebMCP production readiness

## Findings on lowob.com

The former Cloudflare setting enabled both **Content Credentials (C2PA)** and **Site MCP server** for the zone. Live HTML contained one `/.webmcp/bridge.js` tag with `data-packs="c2pa,mcp-server-client"` and no `data-mcp-url` override. Cloudflare inserts that tag at the edge. The Site MCP Server pack uses the page's origin and the visitor's session to discover and invoke tools. Its default endpoint is `/mcp`. [Cloudflare WebMCP developer preview](https://blog.cloudflare.com/webmcp/)

The production release uses a static-assets Worker with no Worker entry point for an MCP server. A production probe found the following.

| Probe | Observed result |
| --- | --- |
| `GET /mcp`, `OPTIONS /mcp`, and JSON-RPC `initialize` via `POST /mcp` | HTTP 404 |
| `GET /api/mcp` and `GET /.well-known/mcp` | HTTP 404 |
| `GET /.webmcp/bridge.js` after switching WebMCP off | HTTP 404 |
| Homepage, Research and CORTEX stack | HTTP 200, no bridge in the returned HTML |

The missing same-origin server explains why the Site MCP Server pack could not discover tools. The tested pages returned HTTP 200, consistent with Cloudflare's documented fallback when the browser lacks WebMCP or the endpoint is unavailable. [Cloudflare's MCP endpoint and fallback behavior](https://blog.cloudflare.com/webmcp-commerce/)

## Conditions for re-enabling

1. **For image provenance**, enable Content Credentials alone on a test hostname or a narrow set of public paths. Check an image with known C2PA metadata in a browser that exposes WebMCP. Cloudflare's current reader exposes decoded metadata with `signatureVerified: false`. Use a C2PA verifier when a decision depends on the signature. [Cloudflare on Content Credentials](https://blog.cloudflare.com/webmcp/#checking-out-content-metadata)
2. **For site tools**, implement a same-origin endpoint at `/mcp`, or set the exact endpoint in Advanced MCP settings. Expose a small public, read-only tool list first. Exercise the current Cloudflare bridge with a WebMCP-capable browser and verify its discovery and tool calls against the real transport. Check the browser's request headers, lifecycle and session handling, including the bridge's JSON response expectations. [Cloudflare WebMCP developer preview](https://blog.cloudflare.com/webmcp/) · [MCP Streamable HTTP](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports)
3. Validate the request Origin, authenticate protected tools on the server, authorize each call, and validate inputs against the tool schema. Test anonymous, authorized and unauthorized sessions. Keep writes out of the first rollout. Any later write tools need separate review, explicit user approval for the action and audit logs. [MCP transport security guidance](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports#security-warning)
4. Use a Cloudflare Configuration Rule for the test hostname or public route if available in this zone. Confirm one bridge tag with the intended pack on matching pages, a working JavaScript response for the bridge, and ordinary page behavior in browsers with and without WebMCP. Confirm the excluded pages serve the expected HTML. Extend the rule only after the tests pass. Disable the rule or its packs to roll back the canary. [Cloudflare Rulesets API](https://developers.cloudflare.com/api/rulesets/methods/replace/)

The dashboard currently shows both packs off. The endpoint and browser acceptance tests above are rollout gates for a future enablement.
