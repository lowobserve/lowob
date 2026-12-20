# How to build your own small MCP server (in about 20 lines of Python)

Source: https://lowob.com/research/agents/how-to-build-a-small-mcp-server/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: A complete 20-line MCP server that lets an agent look up your own price list, tested on the current Python SDK. Copy it, connect it, make it yours.

<section id="answer">

**A small MCP server is a short program that offers your agent one or more tools, such as "find a price", over a standard connection; in Python, about 20 lines with the official mcp package is enough.** The server below reads a CSV file and offers one tool, `find_price`. **lowob** ran it on December 20, 2026 against the current Python SDK, and the real output is on this page.

</section>

**IN SHORT:** If your agent keeps guessing at your own data, such as prices, products or FAQs, give it a tool that looks the answer up. A tool is a function with a plain-English description. The model reads the description, decides when to call it, and quotes what comes back.

## Key facts

| Fact | Detail |
|---|---|
| Current Python SDK | `mcp` 2.4.0; in 2.x, `FastMCP` was renamed `MCPServer`, imported from `mcp.server.mcpserver` ([mcp on PyPI](https://pypi.org/project/mcp/)) |
| Current spec | Version 2026-07-28; the one before it is 2025-11-25 ([MCP spec changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog)) |
| Stateless change | 2026-07-28 removes the `initialize` handshake, and each request carries its own version and capabilities ([MCP spec changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog)) |
| Sessions | Protocol-level sessions and the `Mcp-Session-Id` header are removed from Streamable HTTP ([MCP spec changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog)) |
| Transports | stdio (a subprocess the client launches) and Streamable HTTP ([MCP spec, transports](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports)) |
| Credentials | stdio servers should take credentials from the environment; HTTP servers should follow the OAuth 2.1-based flow ([MCP spec, authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)) |
| Registry | Public servers only; the MCP Registry does not support private servers ([MCP Registry docs](https://modelcontextprotocol.io/registry/about)) |
| Tested run | The 20-line server ran over stdio and answered `list_tools` and `call_tool` from the official Python client (**lowob** test, December 20, 2026) |

## The opening five

### Want this? Copy this skill

Want your agent to look up your own data, such as a price book, a product list or an FAQ sheet? This is a complete MCP server in about 20 lines. It reads a CSV and offers one tool, `find_price`. It uses the current Python SDK, `mcp` 2.x, where `FastMCP` is now `MCPServer`. It is a Python program, not a SKILL.md, so save it as `price_book.py`.

````python
"""A tiny MCP server that lets an agent look up your own price book.

Run it:  pip install "mcp>=2"
         python price_book.py          # speaks MCP over stdio
"""
import csv
from pathlib import Path

from mcp.server.mcpserver import MCPServer

PRICES = Path(__file__).with_name("prices.csv")   # columns: sku,name,price_usd,updated
server = MCPServer("price-book")


@server.tool()
def find_price(search: str) -> str:
    """Find products whose name or SKU contains the search text. Returns sku, name, price and the date it was last updated."""
    rows = list(csv.DictReader(PRICES.open(encoding="utf-8")))
    hits = [r for r in rows if search.lower() in (r["name"] + r["sku"]).lower()]
    if not hits:
        return f"No product matches '{search}'."
    return "\n".join(f"{r['sku']} | {r['name']} | ${r['price_usd']} | updated {r['updated']}" for r in hits[:10])


if __name__ == "__main__":
    server.run()   # stdio by default
````

And the sample data file, `prices.csv` (fictional products):

````text
sku,name,price_usd,updated
DK-110,Standing desk frame,420,2026-11-30
DK-120,Standing desk frame (wide),510,2026-11-30
CH-201,Task chair,260,2026-12-01
````

### Try it in 5 minutes

1. Run `pip install "mcp>=2"`, then save both files in one folder.
2. **Claude Code:** add it as a local (stdio) server with `claude mcp add price-book -- python /full/path/price_book.py`. **lowob** checked that form against `claude mcp add --help` on December 20, 2026.
3. **Claude Agent SDK:** `mcp_servers={"prices": {"type": "stdio", "command": "python", "args": ["price_book.py"]}}`, plus `allowed_tools=["mcp__prices__find_price"]`.
4. **OpenAI Agents SDK:** `MCPServerStdio(params={"command": "python", "args": ["price_book.py"]})`. Use it inside `async with` and pass it as `Agent(mcp_servers=[server])`. **lowob** checked the `params` keys (command, args, env, cwd) against openai-agents 0.28.0.
5. **First message:** "What do our standing desk frames cost, and when were the prices last updated?"

### What you should see

**lowob** tested this on December 20, 2026. The server was launched over stdio and called with the official `mcp` 2.4.0 Python client (`ClientSession.list_tools`, then `call_tool("find_price", {"search": "desk"})`). This is the real output:

```
TOOLS: [('find_price', 'Find products whose name or SKU contains the search text. Returns sku, name, price and the date it was last updated.')]
RESULT: ['DK-110 | Standing desk frame | $420 | updated 2026-11-30\nDK-120 | Standing desk frame (wide) | $510 | updated 2026-11-30']
```

A search for "audit" returned `No product matches 'audit'.`

Visual: The tested run

1. Tool call: list_tools: find_price returned
2. Tool call: call_tool find_price "desk": 2 rows
3. Tool call: call_tool find_price "audit": No match
4. Done: Server healthy: stdio, mcp 2.4.0
**lowob** has not run an agent's full answer to the first message against a model yet. A correct answer quotes both prices and the 2026-11-30 date.

### Make it yours

1. **`PRICES = …prices.csv`:** point it at your file, or swap in a database query.
2. **The docstring of `find_price`:** the model reads this to decide when to call the tool, so describe your data in your own words.
3. **`hits[:10]`:** the most rows returned. Keeping it low keeps tokens down.
4. **`MCPServer("price-book")`:** the server name. It becomes part of the tool name in Claude (`mcp__price-book__…`).
5. **A second tool:** write another function with `@server.tool()`.

### When it goes wrong

The usual failure is `ModuleNotFoundError: No module named 'mcp.server.fastmcp'`. You're running a 2025 tutorial on mcp 2.x. The one-line fix: use `from mcp.server.mcpserver import MCPServer`, or pin `pip install "mcp<2"` to keep the old code working.

Visual: mcp 1.x vs 2.x

1. Before (Old tutorials): from mcp.server.fastmcp import FastMCP
2. After (mcp 2.x (Dec 2026)): from mcp.server.mcpserver import MCPServer

## When should you build your own server, and when not?

Build one when the answer lives in your own data and an existing connector doesn't reach it. A price list in a spreadsheet, an internal FAQ, a product catalog: all good fits. If a vendor already offers an MCP server for the app, use theirs instead, because you won't have to maintain it.

In **lowob**'s worked example, a fictional 12-person firm called Quillmoor keeps prices in a sheet and exports it to CSV. The server lets its deal agent quote current prices, with dates, instead of guessing. The agent's instruction is one line: quote prices only from `find_price`, with the updated date.

Visual: One question, one tool call

1. Person: "What do desk frames cost?"
2. Agent step: Model picks find_price
3. Tool call: Server reads prices.csv
4. Data: 2 rows with dates
5. Output: Answer with prices + date

## What do the 20 lines do?

| Line | What it does |
|---|---|
| `from mcp.server.mcpserver import MCPServer` | Loads the 2.x server class |
| `PRICES = Path(__file__).with_name("prices.csv")` | Finds the CSV next to the script |
| `server = MCPServer("price-book")` | Creates the server and names it |
| `@server.tool()` | Registers the function below it as a tool |
| The docstring | The description the model reads |
| `search.lower() in (r["name"] + r["sku"]).lower()` | A simple, case-insensitive match on name or SKU |
| `hits[:10]` | Returns at most 10 rows |
| `server.run()` | Starts the server; stdio by default |

The signature, `find_price(search: str) -> str`, says the tool takes one piece of text and returns text.

## How do you write tool descriptions the model understands?

Write the docstring as if you were telling a new colleague what the tool is for. "Find products whose name or SKU contains the search text" says what goes in. "Returns sku, name, price and the date it was last updated" says what comes out. The model uses those two sentences to decide whether to call the tool at all, so vague wording leads to a tool that never gets used, or one that's called for the wrong question.

## How do you go remote: HTTP, sign-in and hosting?

Start local. A stdio server runs on your own machine and needs no hosting. To let others use it, you need Streamable HTTP, a place to host it, and sign-in. In mcp 2.4.0, `server.run` accepts `transport='streamable-http'`, which **lowob** confirmed by inspecting its signature. A hosted version hasn't been built or tested.

Visual: Local now, remote later

1. Your laptop: price_book.py; prices.csv
2. Agent host: Claude Code / SDK
3. Later: remote: HTTP + OAuth
4. Link 1: Claude Code / SDK to price_book.py, stdio
HTTP servers should follow the OAuth-based flow in the spec, so don't put a prices endpoint on the open internet without it. For hosting options and what they cost, see [what it costs to run an MCP server](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/) and [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/). From groundcontrol by **lowob** (read December 20, 2026): Cloudflare lists $5 a month minimum, Smithery has a free plan with the paid price not published, and MCP itself is a free, open protocol.

## How do you keep it private and safe?

Keep it local, and keep it read-only. The server above only reads a file, so it needs no approval step. A write tool, like "update price", would need someone in finance to approve each change. The MCP Registry only accepts public servers, so an internal one never belongs there. Before you make anything remote, read **lowob**'s [MCP security checklist](https://lowob.com/research/mcp-security-checklist/).

## What changed in mcp 2.x?

Two things, and old tutorials get both wrong. The Python class is now `MCPServer`, not `FastMCP`. And the spec behind it went stateless on 2026-07-28: no `initialize` handshake, no session header, and servers must implement `server/discover`. Roots, Sampling and Logging are deprecated. A tutorial that walks you through initialization or sessions is out of date.

| | Old tutorials | mcp 2.x (December 2026) |
|---|---|---|
| Import | `from mcp.server.fastmcp import FastMCP` | `from mcp.server.mcpserver import MCPServer` |
| Class | `FastMCP` | `MCPServer` |
| Handshake | `initialize` first | None; each request carries its own version |

## What we'd do

1. Pick one table you wish your agent would stop guessing at.
2. Export it as CSV with a date column, and save it next to the script.
3. Run the 20 lines and call it from a test client, as **lowob** did.
4. Connect it to Claude Code or your SDK of choice, locally.
5. Tell the agent to quote only from the tool, with the date.
6. Only think about going remote once a second person needs it.

Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Do I need to host it?

Not for local use. stdio runs it on your machine. Remote use needs hosting and sign-in.

### Can I list it in the MCP Registry?

Only public servers. The registry doesn't support private ones, so keep internal data off it.

### Which language?

Python and TypeScript both have official SDKs. This page uses Python, `mcp` 2.4.0. The TypeScript package was at 1.32.3 when **lowob** checked.

## Sources

- [mcp on PyPI](https://pypi.org/project/mcp/)
- [MCP specification 2026-07-28: changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog)
- [MCP specification 2026-07-28: transports](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports)
- [MCP specification 2026-07-28: authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)
- [MCP Registry: about](https://modelcontextprotocol.io/registry/about)
- **lowob** test run over stdio with the official client, December 20, 2026
- groundcontrol by **lowob**, tool entries read December 20, 2026

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What it costs to run an MCP server: a worked monthly bill](https://lowob.com/research/what-it-costs-to-run-an-mcp-server/)
- [Remote vs local MCP servers: which to use, with a table](https://lowob.com/research/remote-vs-local-mcp-servers/)
- [MCP Security Checklist: The Real Risks and 12 Controls (2027)](https://lowob.com/research/mcp-security-checklist/)
- [Model Context Protocol Review (2027)](https://lowob.com/synapse/tools/model-context-protocol/)
- [The Best AI Agent Frameworks and SDKs for 2027](https://lowob.com/synapse/stack/agent-frameworks-sdks-and-standards/)
