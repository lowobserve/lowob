---
id: "BC-12"
title: "Function Calling (Tool Calling): OpenAI, Claude, Gemini, MCP"
slug: "what-is-function-calling"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "rebuild"
datePublished: "2026-09-05"
dateModified: "2026-12-13"
canonical_candidate: "https://lowob.com/research/what-is-function-calling/"
primary_section: "Systems"
search_query: "function calling"
secondary_queries: ["tool calling", "tool use and function calling", "what is function calling", "function calling vs mcp", "openai function calling", "claude tool use", "gemini function calling", "tool_choice", "strict mode function calling"]
seo_title: "Function Calling (Tool Calling): OpenAI, Claude, Gemini, MCP"
meta_description: "Function calling lets a model ask your code to run a function. Code for OpenAI, Claude and Gemini, tool_choice and strict mode, token costs, and MCP compared."
aeo_question: "What is function calling (tool calling) in an AI model API?"
ai_summary: "Function calling, also called tool calling or tool use, lets an AI model ask your code to run a function. You send tool definitions (name, description, JSON Schema); the model returns a structured call with arguments and an ID; your code decides whether to run it and sends the result back. OpenAI introduced it on June 13, 2023. OpenAI, Anthropic and Google all work this way with different field names. Definitions are billed as input tokens, and Anthropic adds a tool-use system prompt of 286 to 804 tokens depending on model and tool_choice. MCP is an open protocol one layer up that standardizes how tools are served; MCP tools usually reach the model through function calling."
social_description: "The model asks, your code acts. Side-by-side function calling code for OpenAI, Claude and Gemini, what tool definitions cost in tokens and dollars, and where MCP fits."
visual_alt: "Bar chart of tokens Anthropic adds per request for tool use, by Claude model, with auto and forced tool choice. Opus 5.5, Sonnet 5.5 and Haiku 5.5 add 286 with auto; Opus 4.7 adds the most, 804 with forced choice."
robots: "index,follow"
language: "en-US"
reading_time: "14-minute read"
pillar: "Systems"
charts: ["/assets/research/batch-c/what-is-function-calling-1.svg", "/assets/research/batch-c/what-is-function-calling-2.svg", "/assets/research/batch-c/what-is-function-calling-3.svg"]
related_services: ["lowob SYNAPSE"]
cta_source: "batchc-bc-12"
---

# Function calling (tool calling): code for OpenAI, Claude and Gemini, and how it differs from MCP

*By [Chris Wells](https://lowob.com/about/#chris) · Published September 5, 2026 · Updated December 13, 2026 · 14-minute read · Systems*

<section id="answer">

**Function calling (tool calling) lets a model ask your code to run a function. OpenAI introduced it on June 13, 2023 for gpt-4-0613 and gpt-3.5-turbo-0613 ([OpenAI](https://openai.com/index/function-calling-and-other-api-updates)). You describe the functions available, the model replies with a structured request naming one function and its arguments, and your code decides whether to run it and sends the result back. The model never runs your function itself. OpenAI, Anthropic and Google all work this way, with different field names.**

</section>

**IN SHORT:** The model asks, your software acts. Every tool definition you send is billed as input tokens, so a short tool list is cheaper as well as safer. The Model Context Protocol (MCP) sits one layer up: it standardizes how tools are served to many apps, and in most setups those tools still reach the model through function calling.

## Key facts

| Fact | Detail |
|---|---|
| Also called | Tool calling (OpenAI's guide says function calling is "also known as tool calling"); tool use (Anthropic) ([OpenAI](https://developers.openai.com/api/docs/guides/function-calling), [Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)) |
| Introduced | OpenAI, June 13, 2023, for gpt-4-0613 and gpt-3.5-turbo-0613 ([OpenAI](https://openai.com/index/function-calling-and-other-api-updates)) |
| What you send | Tool definitions: name, description, JSON Schema for the arguments |
| What comes back | A structured call: tool name, arguments, and an ID to match the result |
| Who runs the function | Your code, except vendor-run tools such as Anthropic's web search or code execution |
| Suggested tool count | Fewer than 20 at the start of a turn, a "soft suggestion" in OpenAI's guide ([OpenAI](https://developers.openai.com/api/docs/guides/function-calling)) |
| Token cost | Definitions billed as input tokens; Anthropic adds 286 to 804 tool-use system prompt tokens depending on model and tool_choice ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)) |
| Related standard | Model Context Protocol, current spec version 2026-07-28 ([MCP](https://modelcontextprotocol.io/specification/latest)) |
| Last checked | December 13, 2026. The Gemini docs and the MCP spec were read from copies dated November 2 and October 28, 2026. |

## What changed since November 28

- **New name, named models.** OpenAI's guide now says function calling is also known as tool calling, and states that "GPT-6 Astra and GPT-6.1 Sol require the Responses API for tool calling."
- **Longer list of Claude models that reject forced tool choice.** Anthropic's page names Fable 5.1 and 5.2 and Mythos 5.1 and 5.2 alongside Opus 5.5 and Sonnet 5.5.
- **MCP connector limits.** Anthropic's newer `mcp-client-2026-09-15` header adds tool-list pinning, and its page states the connector can't reach local STDIO servers directly.
- **Dollars.** The token example now converts to dollars at December 13 list prices, with three new charts.

## What is function calling (tool calling)?

Function calling is a feature of a model API that lets the model reply with a request to run a named function, with arguments, instead of a text answer. OpenAI's June 13, 2023 launch post said the model can choose to output a JSON object with arguments for the functions you describe, and gpt-4-32k-0613 got the same improvements as the two launch models ([OpenAI](https://openai.com/index/function-calling-and-other-api-updates)).

The names vary by vendor. OpenAI's guide says function calling is also known as tool calling, and treats a function as one kind of tool, with custom tools and built-in tools as separate categories ([OpenAI](https://developers.openai.com/api/docs/guides/function-calling)). Anthropic calls the whole feature **tool use**. It splits tools into client tools, which run in your application (your own tools plus Anthropic-schema tools such as bash, text_editor, memory and computer), and server tools, which run on Anthropic's side: web_search, web_fetch, code_execution, tool_search and the advisor tool ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)). Google calls it function calling.

A **tool definition** is the description you send: a name, a plain-language description and an input schema. The **input schema** is a JSON Schema, a standard format that lists each argument and its type.

Who this is for: anyone building an assistant or agent that has to look something up or change something in another system. If all you need is a JSON-shaped answer and nothing runs, tool definitions add cost and moving parts you don't need.

## How does function calling work, step by step?

Function calling is a four-step round trip, and the steps are the same at every vendor.

1. **You send the question plus tool definitions.** Each definition carries a name, a description and an input schema.
2. **The model replies with a tool call.** It names the function and fills in the arguments, for example `get_order_status` with `{"order_id": "1234"}`. On Anthropic this arrives with `stop_reason: "tool_use"` and one or more `tool_use` blocks, each with an id, a name and an input ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)).
3. **Your code checks the request and runs it.** This is where your rules live: permissions, limits, approvals.
4. **You send the result back, and the model writes its answer.** The result carries the call's ID so the model knows which request it answers.

The model may ask for several tools in one reply. OpenAI's guide says a response can include zero, one or multiple function calls ([OpenAI](https://developers.openai.com/api/docs/guides/function-calling)). Google describes two patterns: **parallel** calls, several independent calls in one turn with results mapped back by ID in any order, and **compositional** calls, a chain where one result feeds the next ([Google](https://ai.google.dev/gemini-api/docs/generate-content/function-calling.md.txt)).

Steps 1 and 4 are separate requests, and both carry the tool list. Every round trip pays for the definitions at least twice.

## What does function calling code look like in OpenAI, Claude and Gemini?

Here's the same tool, an order lookup, in each vendor's Python SDK. These are minimal sketches from each vendor's docs. Replace MODEL_ID with a current model from the vendor's models page, and check the docs before you ship, because field names change.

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

The signal is `stop_reason: "tool_use"`. Your reply is a `tool_result` block that quotes the call's id as `tool_use_id` ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)).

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

Loop over the output, since one response can hold several calls. The guide states that "GPT-6 Astra and GPT-6.1 Sol require the Responses API for tool calling" ([OpenAI](https://developers.openai.com/api/docs/guides/function-calling)).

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

Google says Gemini 3 models always return a unique id with each call, and you send that exact id back in the function response ([Google](https://ai.google.dev/gemini-api/docs/generate-content/function-calling.md.txt)). Its newer Interactions API, at the `/v1beta/interactions` endpoint, uses a `function_call` step (name, arguments, id) and a `function_result` step (name, call_id, result) ([Google](https://ai.google.dev/gemini-api/docs/function-calling.md.txt)). Google's docs describe automatic function calling, where the SDK runs your function for you, as "Python SDK only at the moment." Separately, the Python and JavaScript SDKs can run MCP tools automatically.

## How do tool_choice, strict mode and parallel calls differ by vendor?

The three APIs offer the same controls under different names. **tool_choice** decides whether the model may, must or can't call a tool. **Strict mode** makes the model's arguments match your schema. A **parallel** setting decides whether one reply can hold several calls.

| Control | Anthropic | OpenAI (Responses) | Google Gemini |
|---|---|---|---|
| Schema field | `input_schema` | `parameters` | `parameters` |
| Model's request | `tool_use` block, `stop_reason: "tool_use"` | `function_call` item | `function_call` part |
| Your reply | `tool_result` with `tool_use_id` | `function_call_output` with `call_id` | `function_response` with `id` |
| Let the model decide | `{"type": "auto"}` (default with tools) | `"auto"` (default) | `AUTO` (default with only function declarations) |
| Force some tool | `{"type": "any"}` | `"required"` | `ANY` |
| Force one tool | `{"type": "tool", "name": ...}` | `{"type": "function", "name": ...}` | `ANY` with `allowed_function_names` |
| Limit to a subset | Not covered in the pages reviewed | `allowed_tools` | `ANY` with `allowed_function_names` |
| Turn tools off | `{"type": "none"}` | `"none"` | `NONE` |
| Schema enforcement | `strict: true` | `strict: true` | `VALIDATED` mode |
| One call per turn | `disable_parallel_tool_use: true`, inside tool_choice | `parallel_tool_calls: false` | No single flag described |
| Vendor-run tools | web_search, web_fetch, code_execution, tool_search, advisor | Built-in tools, remote MCP | Built-in tools (not re-checked December 13) |

Sources: [Anthropic define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools), [Anthropic parallel tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use), [OpenAI function calling guide](https://developers.openai.com/api/docs/guides/function-calling), [Gemini function calling](https://ai.google.dev/gemini-api/docs/generate-content/function-calling.md.txt), checked December 13, 2026.
**OpenAI.** Strict mode needs `additionalProperties: false` on every object and every property listed in `required`. An optional field stays in `required` with `"null"` added to its type, and to its enum if it has one. With `strict: true`, a schema that doesn't conform is rejected with an error. If you leave `strict` out, the Responses API tries to normalize the schema to strict and falls back to non-strict, while Chat Completions defaults to non-strict. `allowed_tools` restricts the model to a subset while the full list stays in the request, which the guide says helps caching. Setting `parallel_tool_calls` to false limits the model to zero or one call. On GPT-5 and later models, built-in tools can't be part of a parallel batch, and the guide warns that gpt-4.1-nano-2025-04-14 may emit duplicate calls, so it says to turn parallel calls off for that model ([OpenAI](https://developers.openai.com/api/docs/guides/function-calling)).

**Anthropic.** `strict: true` on a custom tool makes calls match the schema, though the page cautions that behavior for missing required parameters isn't guaranteed with ambiguous prompts or less capable models. The forced choices, `any` and `tool`, return a 400 error on Claude Fable 5.2, Mythos 5.2, Opus 5.5, Sonnet 5.5, Fable 5.1 and Mythos 5.1. For those, Anthropic says to use `auto` with strict tool use, or structured outputs. Opus 5 and Haiku 5.5 accept forced calls but return no thinking block, and manual extended thinking also errors with `any` or `tool` ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)). The single-call flag `disable_parallel_tool_use: true` sits inside the tool_choice object. With `auto` it allows at most one tool per response, and with `any` or `tool` exactly one ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use)).

**Google.** `VALIDATED` is the default when built-in tools or structured outputs are also on, and Google says it reduces malformed calls compared with `AUTO`. `NONE` is the same as sending no declarations ([Google](https://ai.google.dev/gemini-api/docs/generate-content/function-calling.md.txt)).

The **lowob** view: if you support more than one vendor, write your code against `auto` with strict schemas on OpenAI and Anthropic, and `AUTO` or `VALIDATED` on Gemini. Forcing a call looks tidy in a demo, but on six Claude models it returns a 400 error.

## How much do tool definitions cost in tokens?

Tool definitions are billed as input tokens on every request that carries them. OpenAI's guide says functions are injected into the system message, count against the context window and are billed as input tokens ([OpenAI](https://developers.openai.com/api/docs/guides/function-calling)). Anthropic counts the `tools` parameter as input tokens, adds a tool-use system prompt on top, and also counts the `tool_use` and `tool_result` blocks. Server tools add their own usage charges, for example per web search ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)).

Anthropic publishes the size of that system prompt by model: the fixed cost of turning tools on, before a single definition.

![Opus 4.7 with forced tool choice adds the most tokens: 804. Bar chart of the tool-use system prompt Anthropic adds per request, auto and forced: Opus 5.5, Sonnet 5.5 and Haiku 5.5 add 286 with auto.](/assets/research/batch-c/what-is-function-calling-1.svg)
*Chart: **lowob** RESEARCH. Source: Anthropic tool use overview, checked Dec 13, 2026*

| Model | auto or none | any or tool (forced) |
|---|---|---|
| Opus 5.5, Sonnet 5.5 | 286 | Rejected (400 error) |
| Haiku 5.5 | 286 | 406 |
| Opus 5 | 286 | 406 |
| Opus 4.8 | 290 | 410 |
| Sonnet 5 | 354 | 474 |
| Opus 4.6, Sonnet 4.6 | 497 | 589 |
| Opus 4.5, Sonnet 4.5, Haiku 4.5 | 496 | 588 |
| Opus 4.7 | 675 | 804 |
| Opus 4.1, Opus 4, Sonnet 4 | 313 | 315 |

Source: [Anthropic tool use overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), checked December 13, 2026. No tokens are added when no tools are given and tool_choice is none.

The size of your definitions depends on the vendor, the schema and the model, so the only reliable number is one you measure, for example with Anthropic's token counting endpoint. Across model generations, Anthropic's pricing page says Claude 4.7 and later models use a tokenizer that produces about 30% more tokens for the same text ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)).

Here's an illustrative example. Assume each definition is 120 tokens. That figure is an assumption; measure your own.

![At 25 tools, definitions make up 91% of the 3,286-token overhead. Illustrative stacked bars: 5 tools add 886 tokens per request (286 system prompt plus 600 definitions); 25 tools add 3,286.](/assets/research/batch-c/what-is-function-calling-2.svg)
*Chart: **lowob** RESEARCH. Source: Anthropic tool use overview (system prompt, Dec 13, 2026); **lowob** illustrative example (120 tokens per definition)*

- **Five tools (illustrative):** 286 + 5 × 120 = 286 + 600 = **886 tokens** per request, before any messages.
- **Twenty-five tools (illustrative):** 286 + 25 × 120 = 286 + 3,000 = **3,286 tokens** per request. Definitions are 3,000 ÷ 3,286, about 91% of it.

To turn tokens into dollars, multiply by the model's input price. At 10,000 requests a month (an illustrative volume), using Anthropic's standard input prices checked December 13, 2026 ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)):

| Model (input price per 1M tokens) | 5 tools: 8.86M tokens a month | 25 tools: 32.86M tokens a month |
|---|---|---|
| Claude Haiku 5.5 ($0.10, prompts up to 100k tokens) | 8.86 × $0.10 = $0.89 | 32.86 × $0.10 = $3.29 |
| Claude Sonnet 5.5 ($2) | 8.86 × $2 = $17.72 | 32.86 × $2 = $65.72 |
| Claude Opus 5.5 ($4) | 8.86 × $4 = $35.44 | 32.86 × $4 = $131.44 |

The monthly token counts are 10,000 × 886 = 8,860,000 and 10,000 × 3,286 = 32,860,000. These are list prices for standard requests; batch processing is half price ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)).

On a small model the overhead is a rounding error. On a large model at volume, going from 5 tools to 25 multiplies a fixed cost by about 3.7 (3,286 ÷ 886) before the model reads a word of the conversation. Vendor-run tools carry their own fees on top: Anthropic lists web search at $10 per 1,000 searches plus tokens, and OpenAI at $10 per 1,000 calls plus content tokens ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing)). For the full price table by model, see [AI inference cost](/research/what-is-ai-inference-cost/), and for how tokens are counted, [what is a token in AI](/research/what-is-a-token-in-ai/).

## What's the difference between function calling and MCP?

Function calling is the request a model makes inside one API call. The [Model Context Protocol (MCP)](/research/what-is-the-model-context-protocol/) is an open standard for how tools are described, discovered and served, so the same tool server can plug into many AI applications. In most setups MCP tools reach the model through function calling: the app lists a server's tools, passes them to the model as definitions, and forwards the model's call to the server.

MCP's base protocol is JSON-RPC 2.0 between hosts, clients and servers. A **host** is the AI application, a **client** is the connector inside it, and a **server** offers the tools. The current specification, version 2026-07-28, describes "stateless, self-contained requests" with capabilities negotiated per request ([MCP](https://modelcontextprotocol.io/specification/latest)).

| | Function calling | MCP |
|---|---|---|
| What it is | A feature of a model API | An open protocol (JSON-RPC 2.0) between apps and tool servers |
| Where tools are defined | In your request, per call | On an MCP server, discovered with `tools/list` |
| How a tool runs | Your code runs it | The server runs it after `tools/call` |
| Portability | Rewritten per vendor (see the table above) | One server works with any MCP-capable host |
| Beyond tools | Tools only | Server features: tools, resources (data) and prompts. Client feature: elicitation. Optional extensions: Tasks, Skills over MCP, MCP Apps |
| Result format | Text or JSON you choose | A content array (text, image, audio, resource_link, embedded resource), optional `structuredContent`, and `isError` for execution errors |
| Safety stance | Up to your code | Hosts must get explicit user consent before invoking any tool; there SHOULD always be a human able to deny calls |
| Fits | A few tools inside one product | Tools shared across many assistants and teams |

Sources: [MCP specification](https://modelcontextprotocol.io/specification/latest), [MCP tools](https://modelcontextprotocol.io/specification/2026-07-28/server/tools.md), read from copies dated October 28, 2026. The spec also says tool annotations, the hints a server gives about what a tool does, are untrusted unless they come from a trusted server.

The **lowob** view: start with plain function calling for your first two or three tools. Move to MCP when the same tool, say a CRM lookup, is needed by more than one assistant, because that's when rewriting definitions per vendor starts to cost you. The longer version of that trade-off is in [MCP vs API integrations](/research/mcp-vs-api-integrations/).

## Can a remote MCP server replace your own tool code?

For the tool part, yes, on OpenAI and Anthropic. Both let you point the model at a remote MCP server and have the vendor's platform make the calls, so you don't write the loop from the code section yourself. What changes is who forwards the call.

**OpenAI.** The Responses API takes a tool of type `mcp` with a `server_label`, a `server_url` (or a `tunnel_id` to reach a local server through Secure MCP Tunnel), an `authorization` value, an `allowed_tools` list and a `require_approval` setting of "always", "never" or a per-tool object. By default OpenAI asks for approval before data is shared with a connector or remote MCP server, and the page warns that a malicious server can exfiltrate data from the model's context. Cost is token-based only, covering definitions and calls, with no per-call fee. Legacy built-in connectors set with `connector_id` are deprecated for models released after September 1, 2026 ([OpenAI](https://developers.openai.com/api/docs/guides/tools-connectors-mcp)).

**Anthropic.** The MCP connector is in beta. You add an `mcp_servers` list, where each entry has type `"url"`, a `url` that must start with `https://`, a `name` and an optional `authorization_token`, plus a `tools` entry of type `mcp_toolset` with `mcp_server_name`, `default_config`, `configs` and `cache_control`. The current beta header is `mcp-client-2025-11-20`. A newer header, `mcp-client-2026-09-15`, adds tool-list pinning, and `mcp-client-2025-04-04` is deprecated. Only tool calls are supported, over Streamable HTTP and SSE transports, and local STDIO servers can't connect directly. The page states the connector isn't eligible for ZDR or HIPAA, and lists it on the Claude API, Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed) and Microsoft Foundry. Amazon Bedrock isn't listed ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector)).

![The current MCP spec version is dated July 28, 2026. Timeline from OpenAI's function calling launch on June 13, 2023 through Anthropic MCP connector header versions and OpenAI's September 1, 2026 connector cutoff.](/assets/research/batch-c/what-is-function-calling-3.svg)
*Chart: **lowob** RESEARCH. Source: OpenAI, Anthropic MCP connector doc, MCP specification, checked Dec 13, 2026. Header dates are version labels; they do not mark when each feature launched.*

Google's docs, as read for this page, describe SDK-side automatic running of MCP tools in Python and JavaScript, which is different from the vendor making the call server-side.

Who a remote MCP server is NOT for: anything that has to run on a laptop or inside a private network with no public HTTPS endpoint, unless you use OpenAI's tunnel option, and any workload you need to run under ZDR or HIPAA terms on Anthropic, since the page states its connector isn't eligible for either. In those cases you keep the tool loop in your own code and call the MCP server from there.

## How many tools can you give a model?

Fewer than 20 at the start of a turn is OpenAI's guidance, and the guide calls it a soft suggestion. For larger sets it points to tool search, which only gpt-5.4 and later models support ([OpenAI](https://developers.openai.com/api/docs/guides/function-calling)). Anthropic offers tool_search as a server tool ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)). **Tool search** means the model looks up relevant tools on demand instead of receiving every definition up front.

The limit is about choice as much as tokens. The model picks a tool from its name and description, so twenty similar descriptions are harder to choose between than five distinct ones. Anthropic advises aiming for at least three to four sentences for each tool description ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)). MCP adds a naming rule: tool names SHOULD be 1 to 128 characters ([MCP tools](https://modelcontextprotocol.io/specification/2026-07-28/server/tools.md)).

Don't read leaderboard scores as proof that long tasks will work. The Berkeley Function Calling Leaderboard paper by Patil, Mao, Yan, Ji and colleagues (ICML 2025) finds top models handle single-turn calls well, while memory, decisions that depend on changing state, and long-horizon reasoning remain open challenges ([PMLR](https://proceedings.mlr.press/v267/patil25a.html)).

Past about a dozen tools, **lowob** would split the assistant by task before reaching for tool search. Two assistants with eight tools each are easier to test than one with sixteen.

## How do you make function calling safe for a commercial team?

Put the rules in code and treat the tool list as a permission list.

- **The tool list is a permission list.** Offer `create_draft_email` and leave out `send_email`. A tool that doesn't exist can't be misused. This is the core of [excessive agency](/research/what-is-excessive-agency/).
- **Rules belong in the function.** If discounts above 15% need approval, the function enforces it, whatever the model asks for. Prompts can't enforce anything.
- **Tool output is untrusted data.** An email body or web page returned by a tool can contain instructions. That's how [prompt injection](/research/what-is-prompt-injection/) gets in.
- **Narrow tools are safer than broad ones.** A free-form `update_crm` invites mistakes. `set_deal_stage` with a fixed list of stages doesn't.
- **Approval on anything that leaves the building.** MCP's spec says hosts must obtain explicit user consent before invoking any tool, and OpenAI's remote MCP tool asks for approval by default. Keep it that way for anything that writes.
- **Log every call.** Record the tool name, arguments, result size and who approved it. If you can't see which tool ran with which arguments, you can't debug or audit it. The span layout for that is in [OpenTelemetry for AI agents](/research/opentelemetry-for-ai-agents-setup-guide/).

Strict mode helps with shape. It doesn't check meaning: a perfectly valid `order_id` can still belong to someone else's customer, and Anthropic's page cautions that strict behavior for missing required parameters isn't guaranteed with ambiguous prompts or less capable models ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)).

## What does a meeting-prep assistant's tool list look like?

Here's an illustrative design for a seller's meeting-prep assistant. The tool names are invented for this example, and no product uses them.

| Tool | Reads or writes | Control |
|---|---|---|
| `get_account(account_id)` | Read | Only accounts the seller owns |
| `list_open_opportunities(account_id)` | Read | Same scope |
| `get_recent_emails(account_id, days)` | Read | `days` capped at 30 in code; output treated as untrusted |
| `create_brief_draft(account_id, text)` | Write, draft only | Saved to the seller's drafts, never sent |
| `log_note(opportunity_id, text)` | Write | Seller approves before it saves |

Five tools, three of them read-only, with no send, no delete and no pay. With the same illustrative assumptions as above (Opus 5.5, `auto`, 120 tokens per definition), that's 286 + 600 = 886 tokens per request. A brief takes at least two requests (the call and the answer), so at least 1,772 tokens of overhead per brief. On Opus 5.5 at $4 per million input tokens that's 1,772 × $4 ÷ 1,000,000, about $0.007 per brief. At 10,000 requests a month it's the $35.44 in the table above.

Suppose a sales lead asks to add `send_email`, `update_deal_amount`, `create_task` and seventeen more until the list reaches 25. The overhead rises to 3,286 tokens per request and $131.44 a month at the same volume, and two of the new tools act on customers or revenue without a person in front of them. The cost is the smaller problem. In this design, `send_email` stays out and `create_brief_draft` covers the need.

## What **lowob** would do

1. List every tool your assistant or agent can call today, with what it reads and writes.
2. Remove any tool that sends, deletes or pays, and replace it with a draft or request version a person completes.
3. Rewrite each description to three or four sentences: what, when, when not, what it returns.
4. Use `auto` with strict schemas, then add argument checks in code for anything with money or customer impact.
5. Measure your real definition tokens with the vendor's counter and price them at your monthly volume.
6. Log every call with tool name, arguments, result size and who approved it.
7. Once a second assistant needs the same tool, wrap it as an MCP server instead of copying the definition.

## Common questions

### What is function calling?
A way for an AI model to ask your application to run a function. You describe the functions; the model replies with a structured request naming one and its arguments; your code decides whether to run it and sends back the result. OpenAI introduced it on June 13, 2023.

### Is function calling the same as tool calling or tool use?
Yes. OpenAI's guide says function calling is also known as tool calling, Anthropic calls it tool use, and Google calls it function calling. The mechanism is the same: a tool definition goes in, a structured call comes out, a result goes back.

### Does the model run the function itself?
Not for functions you define. Your code runs them. The exception is vendor-run tools, such as Anthropic's web search or code execution, which run on the provider's side.

### What is the difference between function calling and MCP?
Function calling is how a model asks for a tool inside one API request. MCP is an open protocol for how tools are described, discovered and served, so one tool server can work with many AI apps. MCP tools usually reach the model through function calling.

### How many functions can you give a model?
OpenAI's guide suggests fewer than 20 available at the start of a turn, as a soft suggestion. Past that, use tool search (gpt-5.4 or later on OpenAI; a server tool on Anthropic) or split the work.

### What does strict mode do in function calling?
It makes the model's arguments match your JSON Schema. OpenAI and Anthropic both support a `strict` flag, and Gemini's `VALIDATED` mode reduces malformed calls. On OpenAI, strict needs `additionalProperties: false` and every field in `required`. Validate arguments in your own code as well.

### What is tool_choice?
The setting that decides whether the model may call a tool (`auto`), must call one (`any` on Anthropic, `required` on OpenAI, `ANY` on Gemini), must call a named one, or can't call any (`none`). Some Claude models, including Opus 5.5 and Sonnet 5.5, return a 400 error for the forced options.

### Do tool definitions cost money?
Yes. They're billed as input tokens on every request. Anthropic adds a tool-use system prompt of 286 tokens on its 5.5 models with `auto`, and up to 804 on Opus 4.7 with forced choice, as of December 13, 2026.

### Can you make parallel function calls?
Yes. A reply can hold several calls, which you match back by ID. To limit it to one, set `parallel_tool_calls: false` on OpenAI or `disable_parallel_tool_use: true` inside tool_choice on Anthropic. Gemini's docs describe no single flag.

### Is function calling safe for sending emails or updating a CRM?
Only with controls. Offer draft tools instead of send tools, check every argument in code, and require a person to approve anything that reaches a customer or moves money.

## Next move

Write down every tool your assistant can call and mark each one read, draft or act. Anything marked act gets a person in front of it this week. Then count the definition tokens and price them at your monthly volume with the table above.

If you want your tools connected, scoped and logged without the trial and error, [Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batchc-bc-12). To see what else your stack needs, try the free [stack builder](/synapse/stack/).

## Related research

- [What is the Model Context Protocol (MCP)?](/research/what-is-the-model-context-protocol/)
- [MCP vs API integrations](/research/mcp-vs-api-integrations/)
- [What is an AI agent?](/research/what-is-an-ai-agent/)
- [What is excessive agency?](/research/what-is-excessive-agency/)
- [What is prompt injection?](/research/what-is-prompt-injection/)
- [AI Inference Cost: Price per Token by Model (Dec 2026)](/research/what-is-ai-inference-cost/)
- [OpenTelemetry for AI agents: a setup guide](/research/opentelemetry-for-ai-agents-setup-guide/)

## Sources

- [OpenAI: Function calling and other API updates, June 13, 2023](https://openai.com/index/function-calling-and-other-api-updates)
- [OpenAI API docs: Function calling guide](https://developers.openai.com/api/docs/guides/function-calling)
- [OpenAI API docs: Connectors and MCP servers](https://developers.openai.com/api/docs/guides/tools-connectors-mcp)
- [OpenAI API docs: Pricing](https://developers.openai.com/api/docs/pricing)
- [Anthropic: Tool use with Claude, overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
- [Anthropic: Define tools (tool_choice and descriptions)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)
- [Anthropic: Parallel tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use)
- [Anthropic: MCP connector](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector)
- [Anthropic: Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Google: Gemini API function calling (generateContent)](https://ai.google.dev/gemini-api/docs/generate-content/function-calling.md.txt)
- [Google: Gemini API function calling (Interactions API)](https://ai.google.dev/gemini-api/docs/function-calling.md.txt)
- [Model Context Protocol: Specification (version 2026-07-28)](https://modelcontextprotocol.io/specification/latest)
- [Model Context Protocol: Tools](https://modelcontextprotocol.io/specification/2026-07-28/server/tools.md)
- [Patil et al.: The Berkeley Function Calling Leaderboard (BFCL), ICML 2025](https://proceedings.mlr.press/v267/patil25a.html)

## Changelog

- December 13, 2026: Rebuilt around "function calling" and "tool calling." Added OpenAI's "tool calling" name; named GPT-6 Astra and GPT-6.1 Sol as requiring the Responses API; added OpenAI's behavior when `strict` is omitted, `allowed_tools`, and the parallel-call limits for GPT-5+ built-in tools and gpt-4.1-nano; extended the list of Claude models that reject forced tool choice to Fable 5.1 and 5.2 and Mythos 5.1 and 5.2; noted the Anthropic parallel flag sits inside tool_choice; added Anthropic's tool_search and advisor server tools, the `mcp-client-2026-09-15` header, the STDIO and ZDR/HIPAA limits and platform list; added the OpenAI MCP tunnel option, cost model and `connector_id` deprecation; noted the Interactions API endpoint is v1beta; added the full Anthropic token table, a worked token and dollar example at December 13 prices, three charts and new questions on tool_choice and parallel calls. Removed the past AWS re:Invent calendar item. Removed the Book **lowob** READ offer.
- November 28, 2026: Edited and fact-checked before launch: token counts, the 20-tool guidance, strict mode, tool_choice limits, Gemini modes, the MCP spec version and both vendors' MCP connectors; added side-by-side code, a field-name comparison, a function calling vs MCP table, remote MCP options, a worked tool design and an expanded FAQ.
- November 17, 2026: Previous update.
- September 5, 2026: First published.

*Last checked December 13, 2026. Written by Chris Wells, **lowob**.*
