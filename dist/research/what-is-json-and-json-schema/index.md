# What Is JSON and JSON Schema?

Source: https://lowob.com/research/what-is-json-and-json-schema/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: JSON is the text format APIs use to exchange data; JSON Schema describes what a document must contain. Dated history and how MCP and AI tools use both.

<section id="answer">

**JSON is a lightweight, text-based, language-independent format for exchanging data, and JSON Schema is a standard way to describe what a JSON document must contain so software can check it.** JSON (JavaScript Object Notation) writes data as named fields, lists, numbers and text, and is the usual format for web APIs. A JSON Schema lists the fields a document may have, their types and which are required. AI tools use schemas to describe tool inputs and to force model output into a fixed shape.

</section>

**IN SHORT:** JSON is a plain-text way to write down data; JSON Schema is the rulebook that says what that data must look like. One is the form you fill in, the other is the checklist that tells you whether you filled it in properly.

## Key facts

| Field | Value |
|---|---|
| Terms | JSON; JSON Schema |
| Also called | JSON: JavaScript Object Notation. JSON Schema: a schema, a JSON schema file |
| Created by | JSON: widely credited to Douglas Crockford, which **lowob** has not confirmed from a primary source. JSON Schema: first commit in its specification repository by Kris Zyp, September 28, 2010 ([GitHub, json-schema-spec](https://github.com/json-schema-org/json-schema-spec)) |
| First released | JSON Schema repository: September 28, 2010 ([GitHub](https://github.com/json-schema-org/json-schema-spec)). JSON's origin year: not confirmed as of December 20, 2026 |
| Current version | JSON: RFC 8259, December 2017, STD 90 ([RFC Editor](https://www.rfc-editor.org/info/rfc8259)). JSON Schema: 2020-12 is the default dialect in MCP since November 25, 2025 ([MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol)); the latest IETF draft tag **lowob** read is draft-bhutton-json-schema-01, June 10, 2022 ([GitHub](https://github.com/json-schema-org/json-schema-spec)) |
| Standard body | JSON: IETF (RFC 8259); Ecma also publishes ECMA-404, date not confirmed. JSON Schema: a community project published as IETF Internet-Drafts. **lowob** read it as not an RFC, but did not recheck its datatracker status |
| Related terms | API, structured output, function calling, YAML, XML, OpenAPI, tool schema, validation |
| Checked | December 20, 2026 |

## What is JSON?

Think of it as a way to write information as text that both people and programs can read. It's built from a few pieces: named fields (called keys), values, lists, numbers, true or false, and text in quotes. RFC 8259 calls it "a lightweight, text-based, language-independent data interchange format." Language-independent means a program in Python, Java or JavaScript can all read the same message.

It's a format, not a language and not a database. It carries data between systems. Web forms, CRMs, payment services and AI tools mostly pass JSON back and forth.

## What does JSON look like?

Say a form on your website sends this to your CRM:

```
{ "name": "Ada", "email": "ada@example.com" }
```

That is the whole message. It has two fields, `name` and `email`, each with a text value. The curly braces mark one record. Square brackets would mark a list. Standard JSON has no comment syntax, so you can't leave notes inside it.

Visual: A schema says what is allowed; the validator checks the data

1. Source: A schema describes the shape: Fields, types, which are required.
2. Input: A JSON document arrives: From an API or a model.
3. Tool call: A validator compares them: Missing field? Wrong type?
4. Stop: Mismatch: reject or retry: Log the error.
5. Output: Match: pass it on: Safe for your system to read.
Notice the last two steps in the diagram. The data is checked before it's trusted, and a mismatch stops it at the door.

## What is JSON Schema?

JSON Schema is a rulebook for a JSON document. It says which fields may appear, what type each one is, and which are required, so software can check whether a document matches. It isn't part of JSON itself. It's a separate specification, and a program that checks a document against it is called a validator.

Back to the CRM. It publishes a schema saying name is text and required, and email is text and required. If a message arrives with no email, the validator rejects it before it enters the CRM. Nobody has to read the bad record.

## What does a JSON Schema look like?

A schema is itself written in JSON. This one describes the message above:

```
{
  "type": "object",
  "properties": {
    "name":  { "type": "string" },
    "email": { "type": "string" }
  },
  "required": ["name", "email"]
}
```

Read it top to bottom. The document must be an object. It may have `name` and `email`, each text. Both are required. Add a field the schema doesn't allow, or drop a required one, and the check fails.

## How did JSON and JSON Schema come about?

No one invented the problem. XML was heavy to read and write for web programs, so teams wanted something smaller and plainer that every language could handle. JSON filled that gap. As JSON spread, they then needed a way to say what a given message must contain, and JSON Schema supplies that.

| Date | Milestone | Source |
|---|---|---|
| Sept 28, 2010 | First commit in the JSON Schema specification repository, "added spec and reference schemas," by Kris Zyp | [GitHub, json-schema-spec](https://github.com/json-schema-org/json-schema-spec) |
| Dec 2017 | IETF publishes RFC 8259, an Internet Standard (STD 90), edited by Tim Bray. It obsoletes RFC 7159 | [RFC Editor](https://www.rfc-editor.org/info/rfc8259) |
| Jan 27, 2021 | Tag draft-bhutton-json-schema-00 is dated in the repository. **lowob** hasn't confirmed which dialect it maps to | [GitHub, tags](https://github.com/json-schema-org/json-schema-spec) |
| Aug 6, 2024 | OpenAI Structured Outputs: model outputs "reliably adhere to developer-supplied JSON Schemas" | [OpenAI](https://openai.com/index/introducing-structured-outputs-in-the-api/) |
| Nov 25, 2025 | MCP revision 2025-11-25 makes JSON Schema 2020-12 the default dialect for MCP schemas | [MCP changelog](https://github.com/modelcontextprotocol/modelcontextprotocol) |
| Jul 28, 2026 | MCP 2026-07-28 allows any JSON Schema 2020-12 keywords in inputSchema and outputSchema, and any JSON value in structuredContent | [MCP changelog](https://github.com/modelcontextprotocol/modelcontextprotocol) |

Two gaps to be straight about. Who first wrote JSON, and in what year, isn't something **lowob** read from a primary source, so **lowob** won't print a name or year as fact. The same goes for ECMA-404's date. Where it stands today: JSON is the default format of web APIs and AI tool definitions, and the schema is how tools and models agree on shapes.

## Which JSON Schema version (dialect) matters?

A schema should say which dialect it speaks, because JSON Schema has several versions: draft-04, draft-07, 2019-09 and 2020-12. A tool that expects one dialect can misread a schema written for another.

For AI work, the one to know is 2020-12. MCP made it the default on November 25, 2025, and the July 28, 2026 revision allows any of its keywords in tool input and output schemas. If you build or buy MCP tools, ask which dialect they validate against.

## How do AI tools use JSON Schema?

They use it to agree on shape. A schema gives the model and the software a shared description of an input or an output.

- **Function calling and MCP tools.** The schema tells the model what arguments a tool takes. In MCP, a tool's `inputSchema` is JSON Schema. See [what is function calling?](https://lowob.com/research/what-is-function-calling/) and [MCP tools, resources and prompts](https://lowob.com/research/mcp-tools-resources-and-prompts/).
- **Structured output.** The schema forces a model's answer into a fixed form so code can read it. OpenAI introduced this on August 6, 2024, and **lowob**'s [structured output page](https://lowob.com/research/what-is-structured-output/) covers how Anthropic and Google offer equivalents.
- **APIs.** OpenAPI is a way to describe HTTP APIs and also uses JSON Schema. **lowob** hasn't sourced which OpenAPI versions, so check the one you use.

Don't mix up JSON and JSON-RPC. JSON-RPC 2.0 is a convention for calling named methods with JSON messages, and MCP uses it. It carries JSON; it isn't JSON. For the bigger picture, see [what is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/) and [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/).

One more mix-up: JSON and YAML. Both write structured data as text. YAML is easier to read and common in config files. The stricter JSON is the usual format for API messages.

A schema fixes the shape, not the truth. A model can return a perfectly valid record with a wrong value in it. That's covered in [what is AI hallucination?](https://lowob.com/research/what-is-ai-hallucination/)

## Copy this

A starter checklist for any schema you write (copy into your notes):

1. Say which dialect you use.
2. Mark required fields.
3. Keep field names plain.
4. Always validate model output before it writes to a system.

## What we'd do

Take one AI output your team copies into a system by hand this week. Write its fields as a small schema like the one above: one field per fact, a type for each, and a required list. Then run ten past examples through a validator and count how many pass.

You'll learn two things fast. Which fields people leave blank, and which values the schema can't judge. The first you fix with the schema. The second still needs a person.

## Common questions

### Who invented JSON?

JSON is widely credited to Douglas Crockford. **lowob** hasn't read a primary source for that, so cite one before you repeat it as fact.

### Is JSON Schema an RFC?

It's published as IETF Internet-Drafts. As of the latest tag **lowob** read, it isn't an RFC, but **lowob** didn't recheck its datatracker status on December 20, 2026.

### Does JSON allow comments?

No. Standard JSON has no comment syntax.

### Can a model produce JSON that does not match the schema?

Without enforcement, yes. With structured output on, major providers enforce the schema during generation, but the values can still be wrong.

### Which JSON Schema version does MCP use?

JSON Schema 2020-12. Revision 2025-11-25 made it the default dialect, and revision 2026-07-28 allows any 2020-12 keywords.

## Sources

- [RFC 8259, The JavaScript Object Notation (JSON) Data Interchange Format](https://www.rfc-editor.org/info/rfc8259)
- [JSON Schema specification repository, commit history and tags](https://github.com/json-schema-org/json-schema-spec)
- [OpenAI, Introducing Structured Outputs in the API](https://openai.com/index/introducing-structured-outputs-in-the-api/)
- [Model Context Protocol specification repository, changelogs for 2025-11-25 and 2026-07-28](https://github.com/modelcontextprotocol/modelcontextprotocol)
- Related on **lowob**: [What is structured output?](https://lowob.com/research/what-is-structured-output/), [What is function calling?](https://lowob.com/research/what-is-function-calling/), [What is an API?](https://lowob.com/research/what-is-an-api/)

Next move: book **lowob** SYNAPSE to connect your tools: [lowob.com/contact/?offer=synapse](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is Structured Output in AI?](https://lowob.com/research/what-is-structured-output/)
- [Function Calling (Tool Calling): OpenAI, Claude, Gemini, MCP](https://lowob.com/research/what-is-function-calling/)
- [MCP vs API Integrations: What Changes and What Does Not](https://lowob.com/research/mcp-vs-api-integrations/)
- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [What Is AI Hallucination?](https://lowob.com/research/what-is-ai-hallucination/)
