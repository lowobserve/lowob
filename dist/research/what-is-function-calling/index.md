# What Is Function Calling? Code for OpenAI, Claude and Gemini, and How It Differs From MCP

Source: https://lowob.com/research/what-is-function-calling/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-09-05
Function: Systems
Research checked: 2026-11-28

> Summary: Function calling lets an AI model ask your software to run a tool. How it works, side-by-side code for OpenAI, Claude and Gemini, and function calling vs MCP.

<section id="answer">

**Function calling (also called tool use) is how an AI model asks your software to do something.** You describe the functions available; the model replies with a structured request naming one function and its arguments; your code decides whether to run it and sends the result back. The model never runs your function itself. OpenAI introduced it on June 13, 2023.

</section>

**IN SHORT:** The model asks, your software acts. Every major API (OpenAI, Anthropic, Google) works the same way with different field names, and the code below shows all three. MCP sits one layer up: it standardizes how tools are served, while function calling is how the model asks to use them.

## Key facts

| | |
| --- | --- |
| Also called | Tool use (Anthropic), function calling (OpenAI, Google) |
| Introduced | OpenAI, June 13, 2023, for gpt-4-0613 and gpt-3.5-turbo-0613 |
| What you send | Tool definitions: name, description, JSON Schema for the arguments |
| What comes back | A structured call: tool name, arguments, and an ID to match the result |
| Who runs the function | Your code (except vendor-hosted tools such as web search) |
| Suggested tool count | Fewer than 20 at the start of a turn (OpenAI guide, soft limit) |
| Token cost | Definitions billed as input tokens; Anthropic adds 286 to 804 system prompt tokens depending on model and tool_choice |
| Related standard | Model Context Protocol, current spec version 2026-07-28 |
| Last checked | November 28, 2026 |

## How does function calling work?

Function calling is a four-step round trip, and it's the same at every vendor.

1. **You send the question plus tool definitions.** Each definition has a name, a plain-language description and an input schema (a JSON Schema that lists the arguments and their types).
2. **The model replies with a tool call instead of an answer.** It names the function and fills in the arguments, for example `get_order_status` with `{"order_id": "1234"}`.
3. **Your code checks the request and runs it.** This is where your rules live: permissions, limits, approvals.
4. **You send the result back and the model writes its answer.** The result carries the call's ID so the model knows which request it answers.

The model may ask for several tools in one reply (parallel calls), or chain calls across turns, for example looking up a customer and then their open invoices. Google calls the second pattern compositional calling.

**If you already know this:** the parts that matter in production are the controls around step 3, the `tool_choice` setting, strict schemas, and what you do with tool output, which is untrusted text.

## Function calling code: OpenAI vs Claude vs Gemini

Here's the same tool, an order lookup, in each vendor's Python SDK. These are minimal sketches written from each vendor's docs as of November 2026; replace `MODEL_ID` with a current model from the vendor's models page, and check the docs before you ship, because field names change.

### Anthropic (Claude Messages API)

```python
import anthropic
client = anthropic.Anthropic()

tools = [{
    "name": "get_order_status",
    "description": "Look up the shipping status of one order by its ID. "
                   "Use when the customer asks where an order is. "
                   "Returns status and carrier only, not payment details.",
    "input_schema": {
        "type": "object",
        "properties": {"order_id": {"type": "string"}},
        "required": ["order_id"],
    },
    "strict": True,
}]

messages = [{"role": "user", "content": "Where is order 1234?"}]
resp = client.messages.create(model="MODEL_ID", max_tokens=1024,
                              tools=tools, messages=messages)

if resp.stop_reason == "tool_use":
    call = next(b for b in resp.content if b.type == "tool_use")
    result = lookup_order(call.input["order_id"])   # your code
    messages += [
        {"role": "assistant", "content": resp.content},
        {"role": "user", "content": [{"type": "tool_result",
                                      "tool_use_id": call.id,
                                      "content": result}]},
    ]
    final = client.messages.create(model="MODEL_ID", max_tokens=1024,
                                   tools=tools, messages=messages)
```

The signal is `stop_reason: "tool_use"`; the reply is a `tool_result` block that quotes the call's `id` as `tool_use_id`.

### OpenAI (Responses API)

```python
import json
from openai import OpenAI
client = OpenAI()

tools = [{
    "type": "function",
    "name": "get_order_status",
    "description": "Look up the shipping status of one order by its ID.",
    "parameters": {
        "type": "object",
        "properties": {"order_id": {"type": "string"}},
        "required": ["order_id"],
        "additionalProperties": False,
    },
    "strict": True,
}]

items = [{"role": "user", "content": "Where is order 1234?"}]
resp = client.responses.create(model="MODEL_ID", tools=tools, input=items)
items += resp.output

for item in resp.output:
    if item.type == "function_call":
        args = json.loads(item.arguments)
        items.append({"type": "function_call_output",
                      "call_id": item.call_id,
                      "output": lookup_order(args["order_id"])})

final = client.responses.create(model="MODEL_ID", tools=tools, input=items)
print(final.output_text)
```

OpenAI's guide says to assume a response may contain zero, one or several calls, so loop over them. Older Chat Completions code uses `tool_calls` and `role: "tool"` messages instead; OpenAI says some newer models need the Responses API for tool calling.

### Google (Gemini API, generateContent)

```python
from google import genai
from google.genai import types
client = genai.Client()

get_order_status = {
    "name": "get_order_status",
    "description": "Look up the shipping status of one order by its ID.",
    "parameters": {
        "type": "object",
        "properties": {"order_id": {"type": "string"}},
        "required": ["order_id"],
    },
}
config = types.GenerateContentConfig(
    tools=[types.Tool(function_declarations=[get_order_status])])

resp = client.models.generate_content(
    model="MODEL_ID", contents="Where is order 1234?", config=config)

part = resp.candidates[0].content.parts[0]
if part.function_call:
    call = part.function_call
    reply = types.Part.from_function_response(
        name=call.name,
        response={"result": lookup_order(call.args["order_id"])},
        id=call.id)
    # send the model's turn plus `reply` back in the next request
```

Google tells you to pass back the exact `id` from the call. Its newer Interactions API uses `function_call` and `function_result` steps with a `call_id`, and the Python SDK can run calls for you automatically (a Python-only feature, per Google's docs).

### The same idea, three vocabularies

| | Anthropic | OpenAI (Responses) | Google Gemini |
| --- | --- | --- | --- |
| Schema field | `input_schema` | `parameters` | `parameters` |
| Model's request | `tool_use` block, `stop_reason: "tool_use"` | `function_call` item | `function_call` part |
| Your reply | `tool_result` with `tool_use_id` | `function_call_output` with `call_id` | `function_response` with `id` |
| Let the model decide | `{"type": "auto"}` | `"auto"` | `AUTO` |
| Force some tool | `{"type": "any"}` | `"required"` | `ANY` |
| Force one tool | `{"type": "tool", "name": ...}` | `{"type": "function", "name": ...}` | `ANY` with `allowed_function_names` |
| Turn tools off | `{"type": "none"}` | `"none"` | `NONE` |
| Schema enforcement | `strict: true` | `strict: true` | `VALIDATED` mode |
| One call per turn | `disable_parallel_tool_use` | `parallel_tool_calls: false` | Not a single flag in the docs we read |
| Vendor-run tools | Web search, web fetch, code execution | Built-in tools, remote MCP | Google Search and others |

The fine print worth knowing:

- **OpenAI strict mode** needs `additionalProperties: false` on every object and every field listed in `required`; optional fields are modeled by allowing `null`. A strict request with a non-conforming schema is rejected.
- **Anthropic** says some recent Claude models, including Opus 5.5 and Sonnet 5.5, return an error for forced `any` and `tool` choices; for those, use `auto` with strict tool use. It also recommends at least three to four sentences per tool description.
- **Gemini's VALIDATED mode** is the default when built-in tools or structured outputs are also on, and Google says it reduces malformed calls compared with AUTO. Gemini 3 models attach an ID to every call, and you must send that exact ID back.

## What's the difference between function calling and MCP?

Function calling is the request a model makes inside one API call. The Model Context Protocol (MCP) is an open standard for how tools are described, discovered and served, so the same tool server can plug into many AI applications. In most setups MCP tools reach the model through function calling: the app lists a server's tools, passes them to the model as definitions, and forwards the model's call to the server.

| | Function calling | MCP |
| --- | --- | --- |
| What it is | A feature of a model API | An open protocol (JSON-RPC 2.0) between apps and tool servers |
| Where tools are defined | In your request, per call | On an MCP server, discovered with `tools/list` |
| How a tool runs | Your code runs it | The server runs it after `tools/call` |
| Portability | Rewritten per vendor (see table above) | One server works with any MCP-capable host |
| Beyond tools | Tools only | Tools, resources (data) and prompts; clients can offer elicitation |
| Result format | Text or JSON you choose | `content` blocks, optional `structuredContent`, `isError` flag |
| Safety stance | Up to your code | Spec says hosts must get consent before invoking tools; a human should be able to deny calls |
| Best for | A few tools inside one product | Tools shared across many assistants and teams |

Both big API vendors now let a remote MCP server stand in for your own tool code. OpenAI's Responses API takes a tool of type `mcp` with a `server_url`, an `allowed_tools` list and a `require_approval` setting, and by default asks for approval before sending data to the server. Anthropic's Messages API takes an `mcp_servers` list plus an `mcp_toolset` entry in `tools`. It's in beta, supports only the tool part of MCP, and only reaches remote servers over HTTPS.

Our view: start with plain function calling for your first two or three tools. Move to MCP when the same tool (say, a CRM lookup) is needed by more than one assistant, because that's when rewriting definitions per vendor starts to cost you. More on that trade-off in [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/).

## Why does function calling matter for a commercial team?

It turns an assistant from something that writes into something that does. That's where the value and the risk both come from.

- **The tool list is a permission list.** Offer `create_draft_email`, not `send_email`. A tool that doesn't exist can't be misused. See [excessive agency](https://lowob.com/research/what-is-excessive-agency/).
- **Put rules in code, not prompts.** If discounts above 15% need approval, the function enforces it, whatever the model asks for.
- **Treat tool output as data.** An email body or web page returned by a tool can contain instructions. That's how [prompt injection](https://lowob.com/research/what-is-prompt-injection/) gets in.
- **Narrow tools beat broad ones.** A free-form `update_crm` invites mistakes; `set_deal_stage` with a fixed list of stages doesn't.

## Worked example: a meeting-prep assistant

Here's an illustrative design for a seller's meeting-prep assistant. The tool names are ours, not a product's.

| Tool | Reads or writes | Control |
| --- | --- | --- |
| `get_account(account_id)` | Read | Only accounts the seller owns |
| `list_open_opportunities(account_id)` | Read | Same scope |
| `get_recent_emails(account_id, days)` | Read | `days` capped at 30 in code; output treated as untrusted |
| `create_brief_draft(account_id, text)` | Write, draft only | Saved to the seller's drafts, never sent |
| `log_note(opportunity_id, text)` | Write | Seller approves before it saves |

Five tools, three of them read-only, no send, no delete, no pay. Each call costs tokens: on Anthropic, the tool-use system prompt alone is 286 tokens on recent models with `auto`, before your definitions. Keeping the list short is cheaper as well as safer.

## Common mistakes

- **Vague descriptions.** The model picks tools from the description. Say what it does, when to use it, when not to, and what it returns.
- **Too many tools.** Past about 20, use tool search (OpenAI and Anthropic both offer it; on OpenAI it needs gpt-5.4 or later) or split by task.
- **Trusting benchmark scores for long tasks.** The Berkeley Function Calling Leaderboard paper (ICML 2025) finds top models handle single calls well but still struggle with memory, dynamic decisions and long-horizon reasoning.
- **No logging.** If you can't see which tool ran with which arguments, you can't debug or audit it.

## What we'd do

1. List every tool your assistant or agent can call today, with what it reads and writes.
2. Remove any tool that sends, deletes or pays, and replace it with a draft or request version a person completes.
3. Rewrite each description to three or four sentences: what, when, when not, what it returns.
4. Turn on strict schemas, then add argument checks in code for anything with money or customer impact.
5. Log every call with tool name, arguments, result size and who approved it.
6. Once a second assistant needs the same tool, wrap it as an MCP server instead of copying the definition.

## Common questions

**What is function calling?**
A way for an AI model to ask your application to run a function. You describe the functions; the model replies with a structured request naming one and its arguments; your code decides whether to run it and sends back the result.

**Is function calling the same as tool use?**
Yes. OpenAI and Google say function calling, Anthropic says tool use. The mechanism is the same: a tool definition goes in, a structured call comes out, a result goes back.

**Does the model run the function itself?**
Not for functions you define. Your code runs them. The exception is vendor-hosted tools, such as Anthropic's web search or code execution, which run on the provider's side.

**What is the difference between function calling and MCP?**
Function calling is how a model asks for a tool inside one API request. MCP is an open protocol for how tools are described, discovered and served, so one tool server can work with many AI apps. MCP tools usually reach the model through function calling.

**How many functions can I give a model?**
OpenAI's guide suggests aiming for fewer than 20 available at the start of a turn, as a soft limit. Past that, use tool search or split the work, because every definition costs tokens and makes the choice harder.

**What does strict mode do?**
It makes the model's arguments match your JSON schema exactly. OpenAI and Anthropic both support a strict flag; Gemini's VALIDATED mode enforces schemas. You should still validate arguments in your own code.

**Is function calling safe for sending emails or updating a CRM?**
Only with controls. Offer draft tools instead of send tools, check every argument in code, and require a person to approve anything that reaches a customer or moves money.

**Do tool definitions cost money?**
Yes. Definitions are billed as input tokens on OpenAI, and Anthropic adds a tool-use system prompt of a few hundred tokens per request on top of your definitions.

## Next move

Write down every tool your assistant can call and mark each one read, draft or act. Anything marked act gets a person in front of it this week. Then read [what MCP is](https://lowob.com/research/what-is-the-model-context-protocol/) and [when MCP beats a direct API integration](https://lowob.com/research/mcp-vs-api-integrations/).

## Changelog

- 2026-11-28: Edited and fact-checked before launch: rechecked token counts, the 20-tool guidance, strict mode, tool_choice limits, Gemini modes, the MCP spec version and both vendors' MCP connectors against current docs (all confirmed); named the Claude models that reject forced tool choice; added Gemini's call ID requirement and OpenAI's tool search model floor; added a round-trip diagram for Rob.
- 2026-11-28: Added side-by-side code for Anthropic, OpenAI and Gemini; a field-name comparison table; tool_choice and strict-mode details; a function calling vs MCP table using the 2026-07-28 MCP spec; remote MCP options from OpenAI and Anthropic; a worked tool design; token cost notes; expanded FAQ.
- 2026-11-17: Previous update.

## Sources

- [OpenAI: Function calling and other API updates, June 13, 2023](https://openai.com/index/function-calling-and-other-api-updates)
- [OpenAI API docs: Function calling guide](https://developers.openai.com/api/docs/guides/function-calling)
- [OpenAI API docs: Connectors and MCP servers](https://developers.openai.com/api/docs/guides/tools-connectors-mcp)
- [Anthropic: Tool use with Claude, overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
- [Anthropic: Define tools (tool_choice and descriptions)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)
- [Anthropic: MCP connector](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector)
- [Google: Gemini API function calling (generateContent)](https://ai.google.dev/gemini-api/docs/generate-content/function-calling.md.txt)
- [Google: Gemini API function calling (Interactions API)](https://ai.google.dev/gemini-api/docs/function-calling.md.txt)
- [Model Context Protocol: Specification (version 2026-07-28)](https://modelcontextprotocol.io/specification/latest)
- [Model Context Protocol: Tools](https://modelcontextprotocol.io/specification/2026-07-28/server/tools.md)
- [Patil et al.: The Berkeley Function Calling Leaderboard (BFCL), ICML 2025](https://proceedings.mlr.press/v267/patil25a.html)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
