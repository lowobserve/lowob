# What Is Structured Output in AI?

Source: https://lowob.com/research/what-is-structured-output/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-15
Updated: 2026-12-23
Function: Strategy

> Summary: Structured output makes an AI answer follow a JSON schema so software can read it. Dated history from function calling in 2023 to MCP structured results.

**Structured output is a model feature that makes an AI response follow a fixed format, usually a JSON schema the developer supplies, so software can read it without guessing.** Providers now enforce the schema while the model writes, so the response parses and has the required fields. That fixes the format but not the facts, which means values can still be wrong, a model can refuse, and output can be cut off. MCP tools use the same idea for tool results, called structured tool output.

**IN SHORT:** Structured output makes an AI answer fit a form your software expects, with the right fields in the right places. It guarantees the shape of the answer, not whether the answer is true.

## Key facts

| Field | Value |
| --- | --- |
| Term | Structured output (structured outputs) |
| Also called | Structured outputs (OpenAI), JSON schema output, constrained decoding (the technique, loosely), strict mode |
| Created by | No single creator. OpenAI introduced the named feature "Structured Outputs" in its API on August 6, 2024 ([OpenAI](https://openai.com/index/introducing-structured-outputs-in-the-api/)); Anthropic and Google offer equivalents ([Anthropic docs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs), [Google docs](https://ai.google.dev/gemini-api/docs/structured-output.md.txt)) |
| First released | August 6, 2024, OpenAI, with gpt-4o-2024-08-06 ([OpenAI](https://openai.com/index/introducing-structured-outputs-in-the-api/)). JSON mode came earlier, at OpenAI DevDay on November 6, 2023 |
| Current version | Vendor-specific. Supported schema features differ by model and change often |
| Standard body | None. The schema language is JSON Schema, covered in [what is JSON and JSON Schema?](https://lowob.com/research/what-is-json-and-json-schema/) |
| MCP equivalent | Structured tool output, added in MCP revision 2025-06-18 ([MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol)) |
| Related terms | Function calling, JSON mode, JSON Schema, tool use, validation, hallucination |
| Checked | December 20, 2026 |

## What is structured output?

A language model writes text, but software needs fields. Most teams started by asking the model for JSON in the prompt and hoping, and that fails some of the time. Anthropic's documentation lists what goes wrong, including invalid JSON syntax, missing required fields, inconsistent data types, and schema violations that need retries.

Here's a plain case. An AI reads a sales email and has to fill a CRM form with the company, deal size and next step. Without structure it might write a paragraph, and with structured output it returns exactly those three fields, which your software can read. A person should still check that the deal size is what the email said.

![You supply a schema; the model writes an answer that fits it; your code validates the values; a person approves risky writes; then the record is saved and logged.](https://lowob.com/assets/research/visuals/what-is-structured-output-2.svg)

Structured output fixes the shape; you still check the values

Text version of this visual

1. Source: You supply a schema: Fields, types, required.
2. Agent: The model writes to fit it: Enforced during generation.
3. Output: The reply parses and has every field: Or the model refuses.
4. Tool call: Your code validates the values: Ranges, allowed lists, sources.
5. Person approves: A person approves risky writes: Before a CRM or send.
6. Data: The record is written: Logged.

The diagram has two checks after the model finishes, and both are yours. The provider fixes the shape. You check the values.

## How is it different from JSON mode and plain prompting?

You'll come across four approaches. The first three each guarantee a bit more than the last, and the fourth applies the same guarantee to tool calls.

| Approach | What it guarantees | Remaining risk |
| --- | --- | --- |
| Asking in the prompt | Nothing | Malformed or incomplete output |
| JSON mode | Valid JSON in most cases, but not a particular schema | Wrong or missing fields |
| Structured output | The response matches the supplied schema, in most cases | Wrong values, refusals, truncation |
| Strict tool use | Tool names and arguments match the tool's schema | Well-formed but wrong arguments |

JSON mode gives you valid JSON of any shape, while structured output gives you JSON that matches your schema. That's the whole gap, and it's the one that breaks integrations.

## How did structured output come about?

No one person or company invented it. It came together in steps, from OpenAI's function calling in June 2023 to the feature it named Structured Outputs in August 2024, and Anthropic and Google now offer their own versions. Software needed fields while models wrote text, and each step in the table below closed a little more of that gap.

| Date | Milestone | Source |
| --- | --- | --- |
| Jun 13, 2023 | OpenAI introduces function calling: the model returns a structured request naming a function and its arguments. | [OpenAI](https://openai.com/index/function-calling-and-other-api-updates/) |
| Nov 6, 2023 | OpenAI introduces JSON mode at DevDay: valid JSON, but not a particular schema | [OpenAI](https://openai.com/index/new-models-and-developer-products-announced-at-devday/) |
| Aug 6, 2024 | OpenAI introduces Structured Outputs: responses adhere to a supplied JSON Schema, launching with gpt-4o-2024-08-06 | [OpenAI](https://openai.com/index/introducing-structured-outputs-in-the-api/) |
| Aug 2024 | Tam et al., "Let Me Speak Freely?", study the effect of format restrictions on model performance. Revised October 2024 | [arXiv](https://arxiv.org/abs/2408.02442) |
| Jun 18, 2025 | MCP revision 2025-06-18 adds structured tool output | [MCP changelog](https://github.com/modelcontextprotocol/modelcontextprotocol) |
| Jul 28, 2026 | MCP 2026-07-28 lets structuredContent be any JSON value and allows any JSON Schema 2020-12 keywords in outputSchema | [MCP changelog](https://github.com/modelcontextprotocol/modelcontextprotocol) |

Where things stand today, OpenAI, Anthropic and Google enforce schemas during generation, though the schema features they support vary by model. It's the safer way for AI to write into a CRM, queue or approval step, provided the values are checked before anything acts on them.

## Which providers support it, and what are the limits?

All three main providers offer it, and each one supports only part of JSON Schema. Feature lists change often, so check each provider's documentation before you design a schema. The notes below are from November 2026.

What **lowob** can say from those readings:

- **OpenAI** describes converting the schema into a grammar and masking any next token that would break it.
- **Anthropic** describes "constrained sampling with compiled grammar artifacts," with JSON outputs for responses and strict tool use for function arguments. It capped strict tools at 20 per request when its docs were read in November 2026, and it caches schemas for up to 24 hours after last use.
- **Google's** Gemini API takes a schema alongside the request and tells developers to validate values in their application.

The guarantee has edges. A refusal, or a response that hits the token limit, may not match the schema. Also, the first request with a new schema is slower while the grammar is built, and complex schemas can be rejected.

## Does structured output stop hallucinations?

No. It guarantees the shape of the answer, not its truth. A model can fill every field with a wrong value, and a renewal date that parses isn't necessarily the date in the contract. OpenAI's own announcement says the feature "doesn't prevent all kinds of model mistakes." See [what is AI hallucination?](https://lowob.com/research/what-is-ai-hallucination/)

There's also a design cost. Tam and colleagues found that requiring formats such as JSON significantly reduced models' reasoning performance, and that stricter constraints generally caused larger drops. So for a judgment step, such as assessing deal risk, let the model reason in free text first and fill the structured fields last, or put a reasoning field ahead of the answer fields.

## How does it relate to function calling and MCP tool results?

Function calling is the model asking for a tool to be run, and structured output is the model's own answer fitting a schema. Both use the same schema language, and strict modes apply the same guarantee to a tool call's arguments. **lowob**'s [function calling page](https://lowob.com/research/what-is-function-calling/) has the detail.

MCP adds the mirror image for results. Revision 2025-06-18 added structured tool output, so a tool can return data that matches a declared outputSchema, and the 2026-07-28 revision loosened it so that structuredContent can be any JSON value and outputSchema can use any JSON Schema 2020-12 keyword. For how MCP tools are defined, see [MCP tools, resources and prompts](https://lowob.com/research/mcp-tools-resources-and-prompts/) and [what is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/)

## How do you use it safely?

Treat the schema as the agreement on what comes back, and let your own code check that the values inside it make sense.

| Practice | Why |
| --- | --- |
| Use enums for fixed lists such as stages and segments | Keeps values aligned with your definitions; Anthropic notes enum values can differ in capitalization, so compare without case |
| Make the reason field required | A missing reason is hard to rebuild later, and the reason is what a reviewer needs |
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

## What lowob would do

Pick one AI output your team copies into the CRM by hand and write its fields as a schema, with an enum for every fixed list and a required reason field. Then run 20 past examples through it and count how many parse and how many are correct. The second number is the one that decides whether a person stays in the loop, and for anything that writes to a customer record, **lowob** would keep one. See [human-in-the-loop AI](https://lowob.com/research/what-is-human-in-the-loop-ai/).

## Common questions

### What is the difference between JSON mode and structured output?

JSON mode makes the model return valid JSON of any shape, while structured output makes the response match a JSON Schema you supply, so the right fields are there with the right types.

### Does structured output stop hallucinations?

No. It guarantees the shape of the answer, not its truth, so check values against your own data and keep a person in the loop for anything that writes to a system.

### When did OpenAI introduce Structured Outputs?

OpenAI introduced them on August 6, 2024, with the model gpt-4o-2024-08-06. The company's post says outputs "reliably adhere to developer-supplied JSON Schemas." It followed JSON mode, which arrived at DevDay the year before.

### Does MCP have structured output?

Yes, for tool results. Revision 2025-06-18 added structured tool output, and revision 2026-07-28 allows any JSON value in structuredContent.

### Which providers support it, and can it fail?

OpenAI, Anthropic and Google all offer schema-based output, with features that differ by model. And yes, it can fail. The model may refuse, the output may be cut off, or the schema may use an unsupported feature.

### Does it cost extra?

It can add a little. Anthropic's docs say structured outputs add a system prompt that explains the format, which bills as a few extra input tokens. Other vendors set their own terms, so check each one's pricing page.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one AI answer that someone on your team copies into the CRM by hand and list the fields it should fill. That list is the start of your schema, and if you'd like help connecting it, bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-structured-output) Starts with a free one-hour consultation.

## Sources

- [OpenAI, Introducing Structured Outputs in the API](https://openai.com/index/introducing-structured-outputs-in-the-api/), August 6, 2024
- [Anthropic, Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs), read November 2026, main page read again December 23, 2026
- [Google, Gemini API structured outputs](https://ai.google.dev/gemini-api/docs/structured-output.md.txt), read November 2026
- [Tam et al., Let Me Speak Freely?](https://arxiv.org/abs/2408.02442), August 2024, revised October 2024
- [Model Context Protocol specification repository, changelogs for 2025-06-18 and 2026-07-28](https://github.com/modelcontextprotocol/modelcontextprotocol)
- Related on **lowob**: [What is function calling?](https://lowob.com/research/what-is-function-calling/), [What is JSON and JSON Schema?](https://lowob.com/research/what-is-json-and-json-schema/), [What is prompt caching?](https://lowob.com/research/what-is-prompt-caching/)

[OpenAI, New models and developer products announced at DevDay](https://openai.com/index/new-models-and-developer-products-announced-at-devday/), November 6, 2023

Next move: book **lowob** SYNAPSE to connect your tools: [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Structured Output in AI?. **lowob**. Published October 15, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-structured-output/](https://lowob.com/research/what-is-structured-output/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the November 6, 2023 date for JSON mode, corrected how the feature spread between providers, and added what Anthropic's docs say about cost.
- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.
- [What Is Function Calling (Tool Use) in AI?](https://lowob.com/research/what-is-function-calling/)
- [What Is a Decision Record?](https://lowob.com/research/what-is-a-decision-record/)
- [What Are Pipeline Stage Definitions?](https://lowob.com/research/what-are-pipeline-stage-definitions/)
- [The Ten Commercial Decisions Worth Recording](https://lowob.com/research/the-commercial-decisions-worth-recording/)
