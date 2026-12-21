# What Is Structured Output in AI?

Source: https://lowob.com/research/what-is-structured-output/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-15
Updated: 2026-12-20
Function: Strategy

> Summary: Structured output makes an AI answer follow a JSON schema so software can read it. Dated history from function calling in 2023 to MCP structured results.

<section id="answer">

**Structured output is a model feature that makes an AI response follow a fixed format, usually a JSON schema the developer supplies, so software can read it without guessing.** Providers now enforce the schema while the model writes, so the response parses and has the required fields. That fixes the format, not the facts: values can still be wrong, a model can refuse, and output can be cut off. MCP tools use the same idea for tool results, called structured tool output.

</section>

**IN SHORT:** Structured output makes an AI answer fit a form your software expects, with the right fields in the right places. It guarantees the shape of the answer, not whether the answer is true.

## Key facts

| Field | Value |
|---|---|
| Term | Structured output (structured outputs) |
| Also called | Structured outputs (OpenAI), JSON schema output, constrained decoding (the technique, loosely), strict mode |
| Created by | No single creator. OpenAI introduced the named feature "Structured Outputs" in its API on August 6, 2024 ([OpenAI](https://openai.com/index/introducing-structured-outputs-in-the-api/)); Anthropic and Google offer equivalents ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs), [Google docs](https://ai.google.dev/gemini-api/docs/structured-output.md.txt)) |
| First released | August 6, 2024, OpenAI, with gpt-4o-2024-08-06 ([OpenAI](https://openai.com/index/introducing-structured-outputs-in-the-api/)). JSON mode came earlier, at OpenAI DevDay in 2023; **lowob** did not read the exact date |
| Current version | Vendor-specific. Supported schema features differ by model and change often |
| Standard body | None. The schema language is JSON Schema, covered in [what is JSON and JSON Schema?](https://lowob.com/research/what-is-json-and-json-schema/) |
| MCP equivalent | Structured tool output, added in MCP revision 2025-06-18 ([MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol)) |
| Related terms | Function calling, JSON mode, JSON Schema, tool use, validation, hallucination |
| Checked | December 20, 2026 |

## What is structured output?

A language model writes text. Software needs fields. Asking the model for JSON in the prompt and hoping is how most teams started, and it fails some of the time. Anthropic's documentation lists what goes wrong: invalid JSON syntax, missing required fields, inconsistent data types, and schema violations that need retries.

Here's a plain case. An AI reads a sales email and has to fill a CRM form: company, deal size and next step. Without structure it might write a paragraph. With structured output it returns exactly those three fields. Your software can read them. A person should still check that the deal size is what the email said.

Visual: Structured output fixes the shape; you still check the values

1. Source: You supply a schema: Fields, types, required.
2. Agent: The model writes to fit it: Enforced during generation.
3. Output: The reply parses and has every field: Or the model refuses.
4. Tool call: Your code validates the values: Ranges, allowed lists, sources.
5. Person approves: A person approves risky writes: Before a CRM or send.
6. Data: The record is written: Logged.
The diagram has two checks after the model finishes, and both are yours. The provider fixes the shape. You check the values.

## How is it different from JSON mode and plain prompting?

Providers have moved through four stages, and each guarantees a bit more than the last.

| Approach | What it guarantees | Remaining risk |
|---|---|---|
| Asking in the prompt | Nothing | Malformed or incomplete output |
| JSON mode | Valid JSON is more likely, but not a particular schema | Wrong or missing fields |
| Structured output | The response matches the supplied schema, in most cases | Wrong values, refusals, truncation |
| Strict tool use | Tool names and arguments match the tool's schema | Well-formed but wrong arguments |

JSON mode gives you valid JSON of any shape. Structured output gives you JSON that matches your schema. That's the whole gap, and it's the one that breaks integrations.

## How did structured output come about?

No one invented it. The named feature appeared across providers during 2023 and 2024. Software needed fields, models wrote text, and each step in the table below closed a little more of that gap.

| Date | Milestone | Source |
|---|---|---|
| Jun 13, 2023 | OpenAI introduces function calling: the model returns a structured request naming a function and its arguments. Date as stated on the function-calling page | [lowob, what is function calling?](https://lowob.com/research/what-is-function-calling/) (secondary source) |
| 2023 (DevDay) | OpenAI introduces JSON mode: valid JSON, but not a particular schema. Exact date not read | [OpenAI](https://openai.com/index/introducing-structured-outputs-in-the-api/) |
| Aug 6, 2024 | OpenAI introduces Structured Outputs: responses adhere to a supplied JSON Schema, launching with gpt-4o-2024-08-06 | [OpenAI](https://openai.com/index/introducing-structured-outputs-in-the-api/) |
| Aug 2024 | Tam et al., "Let Me Speak Freely?", study the effect of format restrictions on model performance. Revised October 2024 | [arXiv](https://arxiv.org/abs/2408.02442) (secondary source; **lowob** did not fetch it for this update) |
| Jun 18, 2025 | MCP revision 2025-06-18 adds structured tool output | [MCP changelog](https://github.com/modelcontextprotocol/modelcontextprotocol) |
| Jul 28, 2026 | MCP 2026-07-28 lets structuredContent be any JSON value and allows any JSON Schema 2020-12 keywords in outputSchema | [MCP changelog](https://github.com/modelcontextprotocol/modelcontextprotocol) |

Where it stands today: OpenAI, Anthropic and Google enforce schemas during generation, though supported schema features vary by model. It's the safer way for AI to write into a CRM, queue or approval step, provided the values are checked before anything acts on them.

## Which providers support it, and what are the limits?

All three main providers offer it, each supporting only part of JSON Schema. **lowob** lasts read Anthropic's and Google's documentation in November 2026 and did not re-read their feature lists for this update, so check them before you design a schema.

What **lowob** can say from those readings:

- **OpenAI** describes converting the schema into a grammar and masking any next token that would break it.
- **Anthropic** describes "constrained sampling with compiled grammar artifacts," with JSON outputs for responses and strict tool use for function arguments. It caps strict tools at 20 per request and caches compiled grammars for 24 hours.
- **Google's** Gemini API takes a schema alongside the request and tells developers to validate values in their application.

The guarantee has edges. A refusal, or a response that hits the token limit, may not match the schema. The first request with a new schema is slower while the grammar is built. And complex schemas can be rejected.

## Does structured output stop hallucinations?

No. It guarantees the shape of the answer, not its truth. A model can fill every field with a wrong value, and a renewal date that parses isn't necessarily the date in the contract. OpenAI's own announcement says the feature "doesn't prevent all kinds of model mistakes." See [what is AI hallucination?](https://lowob.com/research/what-is-ai-hallucination/)

There's also a design cost. Tam and colleagues found that requiring formats such as JSON significantly reduced models' reasoning performance, and that stricter constraints generally caused larger drops. For a judgment step, such as assessing deal risk, let the model reason in free text first and fill the structured fields last, or put a reasoning field ahead of the answer fields.

## How does it relate to function calling and MCP tool results?

Function calling is the model asking for a tool to be run. Structured output is the model's own answer fitting a schema. Both use the same schema language, and strict modes apply the same guarantee to a tool call's arguments. **lowob**'s [function calling page](https://lowob.com/research/what-is-function-calling/) has the detail.

MCP adds the mirror image for results. Revision 2025-06-18 added structured tool output, so a tool can return data that matches a declared outputSchema. The 2026-07-28 revision loosened it: structuredContent can be any JSON value, and outputSchema can use any JSON Schema 2020-12 keyword. For how MCP tools are defined, see [MCP tools, resources and prompts](https://lowob.com/research/mcp-tools-resources-and-prompts/) and [what is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/)

## How do you use it safely?

Treat the schema as a contract and your code as the referee.

| Practice | Why |
|---|---|
| Use enums for fixed lists such as stages and segments | Keeps values aligned with your definitions; Anthropic notes enum values can differ in capitalization, so compare without case |
| Make the reason field required | Blank reasons are the most common gap in commercial records |
| Validate values in code after parsing | Schema compliance is not accuracy |
| Handle refusal and token-limit stops explicitly | Both can break the schema |
| Keep schemas flat and short | Complex schemas compile slowly or are rejected |
| Keep personal data out of schema definitions | Anthropic caches schemas for up to 24 hours |

## Copy this

Structured output checklist (copy into your build notes):

1. Write the schema first: one field per fact, with types and allowed values.
2. Make fields nullable when the answer may not exist, so the model can say "unknown" instead of guessing.
3. Validate values after parsing (ranges, lists, links).
4. Handle refusals and cut-off output.
5. Never let a validated record write to a system without the approval your policy requires. See [what is an approval gate?](https://lowob.com/research/what-is-an-approval-gate/)

## What we'd do

Pick one AI output your team copies into the CRM by hand. Write its fields as a schema, with an enum for every fixed list and a required reason field. Run 20 past examples through it and count two numbers: how many parse, and how many are correct. The second number is the one that decides whether a person stays in the loop, and for anything that writes to a customer record, **lowob** would keep one. See [human-in-the-loop AI](https://lowob.com/research/what-is-human-in-the-loop-ai/).

## Common questions

### What is the difference between JSON mode and structured output?

JSON mode makes the model return valid JSON of any shape. Structured output makes the response match a JSON Schema you supply, so the right fields are present with the right types.

### Does structured output stop hallucinations?

No. It guarantees the shape of the answer, not its truth. Check values against your own data and keep a person in the loop for anything that writes to a system.

### When did OpenAI introduce Structured Outputs?

August 6, 2024, with the model gpt-4o-2024-08-06. OpenAI's post says outputs "reliably adhere to developer-supplied JSON Schemas." It followed JSON mode, introduced at DevDay the year before.

### Does MCP have structured output?

Yes, for tool results. Revision 2025-06-18 added structured tool output, and revision 2026-07-28 allows any JSON value in structuredContent.

### Which providers support it, and can it fail?

OpenAI, Anthropic and Google all offer schema-based output, with features that differ by model. It can fail: the model may refuse, the output may be cut off, or the schema may use an unsupported feature.

### Does it cost extra?

Pricing is vendor-specific. Check each vendor's pricing page.

## Sources

- [OpenAI, Introducing Structured Outputs in the API](https://openai.com/index/introducing-structured-outputs-in-the-api/), August 6, 2024
- [Anthropic, Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs), read November 2026
- [Google, Gemini API structured outputs](https://ai.google.dev/gemini-api/docs/structured-output.md.txt), read November 2026
- [Tam et al., Let Me Speak Freely?](https://arxiv.org/abs/2408.02442), August 2024, revised October 2024
- [Model Context Protocol specification repository, changelogs for 2025-06-18 and 2026-07-28](https://github.com/modelcontextprotocol/modelcontextprotocol)
- Related on **lowob**: [What is function calling?](https://lowob.com/research/what-is-function-calling/), [What is JSON and JSON Schema?](https://lowob.com/research/what-is-json-and-json-schema/), [What is prompt caching?](https://lowob.com/research/what-is-prompt-caching/)

Next move: book **lowob** SYNAPSE to connect your tools: [lowob.com/contact/?offer=synapse](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.

## Related research

- [Function Calling (Tool Calling): OpenAI, Claude, Gemini, MCP](https://lowob.com/research/what-is-function-calling/)
- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [What Is AI Hallucination?](https://lowob.com/research/what-is-ai-hallucination/)
- [What Is an Approval Gate for AI Agents?](https://lowob.com/research/what-is-an-approval-gate/)
- [What Is Prompt Caching?](https://lowob.com/research/what-is-prompt-caching/)
- [What Is Human-in-the-Loop AI?](https://lowob.com/research/what-is-human-in-the-loop-ai/)
