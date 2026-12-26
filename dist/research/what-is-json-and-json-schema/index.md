# What Is JSON and JSON Schema?

Source: https://lowob.com/research/what-is-json-and-json-schema/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: JSON is the text format APIs use to exchange data; JSON Schema describes what a document must contain. Dated history and how MCP and AI tools use both.

**JSON is a lightweight, text-based, language-independent format for exchanging data, and JSON Schema is a standard way to describe what a JSON document must contain so software can check it.** JSON (JavaScript Object Notation) writes data as named fields, lists, numbers and text, and is the usual format for web APIs. A JSON Schema lists the fields a document may have, their types and which are required. AI tools use schemas to describe tool inputs and to force model output into a fixed shape.

**IN SHORT:** JSON is a plain-text way to write down data, and JSON Schema is the rulebook that says what that data has to look like. So if the JSON is the form you fill in, the schema is the checklist that tells you whether you filled it in properly.

## Key facts

| Field | Value |
| --- | --- |
| Terms | JSON; JSON Schema |
| Also called | JSON: JavaScript Object Notation. JSON Schema: a schema, a JSON schema file |
| Created by | JSON: Douglas Crockford, who wrote the first JSON RFC (RFC 4627, 2006). JSON Schema: Kris Zyp, who submitted the first proposal in 2007 ([json-schema.org](https://json-schema.org/overview/what-is-jsonschema)) |
| First released | JSON Schema: first proposed October 2, 2007 ([json-schema.org](https://json-schema.org/overview/what-is-jsonschema)), first Internet-Draft December 5, 2009 ([version list](https://json-schema.org/specification-links)). JSON's origin year: not confirmed as of December 20, 2026 |
| Current version | JSON: RFC 8259, December 2017, STD 90 ([RFC Editor](https://www.rfc-editor.org/info/rfc8259)). JSON Schema: 2020-12 is the default dialect in MCP since November 25, 2025 ([MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol)); the latest IETF draft tag **lowob** read is draft-bhutton-json-schema-01, June 10, 2022 ([GitHub](https://github.com/json-schema-org/json-schema-spec)) |
| Standard body | JSON: IETF (RFC 8259); Ecma also publishes ECMA-404, first published October 2013. JSON Schema: a community project published as IETF Internet-Drafts; the latest draft **lowob** read isn't an RFC |
| Related terms | API, structured output, function calling, YAML, XML, OpenAPI, tool schema, validation |
| Checked | December 20, 2026 |

## What is JSON?

Think of it as a way to write information as text that both people and programs can read. It's built from a few pieces, which are named fields (called keys), values, lists, numbers, true or false, and text in quotes. RFC 8259 calls it "a lightweight, text-based, language-independent data interchange format." Language-independent means programs in Python, Java or JavaScript can all read the same message.

It's a format, so it isn't a programming language or a database. Its job is to carry data between systems, and web forms, CRMs, payment services and AI tools mostly pass JSON back and forth.

## What does JSON look like?

Say a form on your website sends this to your CRM:

```
{ "name": "Ada", "email": "ada@example.com" }
```

That's the whole message. It has two fields, `name` and `email`, each with a text value. The curly braces mark one record, and square brackets would mark a list. Standard JSON has no comment syntax, so you can't leave notes inside it.

![A schema describes allowed fields and types; a JSON document arrives; a validator compares it; a mismatch is rejected or retried, and a match is passed on.](https://lowob.com/assets/research/visuals/what-is-json-and-json-schema-2.svg)

A schema says what is allowed; the validator checks the data

Text version of this visual

1. Source: A schema describes the shape: Fields, types, which are required.
2. Input: A JSON document arrives: From an API or a model.
3. Tool call: A validator compares them: Missing field? Wrong type?
4. Stop: Mismatch: reject or retry: Log the error.
5. Output: Match: pass it on: Safe for your system to read.

Notice the last two steps in the diagram. The data is checked before it's trusted, and a mismatch stops it at the door.

## What is JSON Schema?

JSON Schema is a rulebook for a JSON document. It says which fields to expect, what type each one is and which are required, so software can check whether a document matches. It isn't part of JSON itself but a separate specification, and a program that checks a document against it is called a validator.

Go back to the CRM, and say it publishes a schema in which name and email are both text and both required. If a message arrives with no email, the validator rejects it before it enters the CRM, and nobody has to read the bad record.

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

Reading from the top, the document must be an object, `name` and `email` both have to be text, and both are required. If you drop a required field or send a number where text should be, the check fails. An extra field would still pass, though, because JSON Schema allows fields you haven't listed unless you add `"additionalProperties": false` to the schema.

## How did JSON and JSON Schema come about?

JSON caught on as a smaller, plainer way to pass data around than XML, and json.org has a page that calls it ["The Fat-Free Alternative to XML"](https://json.org/fatfree.html). JSON on its own doesn't say what a given message must contain, which is the part JSON Schema supplies.

| Date | Milestone | Source |
| --- | --- | --- |
| Oct 2, 2007 | Kris Zyp submits the first JSON Schema proposal to json.com | [json-schema.org](https://json-schema.org/overview/what-is-jsonschema) |
| Dec 5, 2009 | First JSON Schema Internet-Draft, draft-zyp-json-schema-00, replaced by 01 the same day because of a markup error | [JSON Schema version list](https://json-schema.org/specification-links) |
| Sept 28, 2010 | First commit in the JSON Schema specification repository, "added spec and reference schemas," by Kris Zyp | [GitHub, json-schema-spec](https://github.com/json-schema-org/json-schema-spec) |
| Dec 2017 | IETF publishes RFC 8259, an Internet Standard (STD 90), edited by Tim Bray. It obsoletes RFC 7159 | [RFC Editor](https://www.rfc-editor.org/info/rfc8259) |
| Jan 27, 2021 | Date on the draft-bhutton-json-schema-00 tag in the specification repository | [GitHub, tags](https://github.com/json-schema-org/json-schema-spec) |
| Aug 6, 2024 | OpenAI Structured Outputs: model outputs "reliably adhere to developer-supplied JSON Schemas" | [OpenAI](https://openai.com/index/introducing-structured-outputs-in-the-api/) |
| Nov 25, 2025 | MCP revision 2025-11-25 makes JSON Schema 2020-12 the default dialect for MCP schemas | [MCP changelog](https://github.com/modelcontextprotocol/modelcontextprotocol) |
| Jul 28, 2026 | MCP 2026-07-28 allows any JSON Schema 2020-12 keywords in inputSchema and outputSchema, and any JSON value in structuredContent | [MCP changelog](https://github.com/modelcontextprotocol/modelcontextprotocol) |

Where things stand today, JSON is the default format of web APIs and AI tool definitions, and the schema is how tools and models agree on shapes.

## Which JSON Schema version (dialect) matters?

A schema should say which dialect it speaks, because JSON Schema has several versions, including draft-04, draft-06, draft-07, 2019-09 and 2020-12. A tool that expects one dialect can misread a schema written for another.

For AI work, the one to know is 2020-12. MCP made it the default on November 25, 2025, and the July 28, 2026 revision allows any of its keywords in tool input and output schemas. So if you build or buy MCP tools, ask which dialect they validate against.

## How do AI tools use JSON Schema?

They use it to agree on shape, since a schema gives the model and the software a shared description of an input or an output.

- **Function calling and MCP tools.** The schema tells the model what arguments a tool takes. In MCP, a tool's `inputSchema` is JSON Schema. See [what is function calling?](https://lowob.com/research/what-is-function-calling/) and [MCP tools, resources and prompts](https://lowob.com/research/mcp-tools-resources-and-prompts/).
- **Structured output.** The schema forces a model's answer into a fixed form so code can read it. OpenAI introduced this on August 6, 2024, and **lowob**'s [structured output page](https://lowob.com/research/what-is-structured-output/) covers how Anthropic and Google offer equivalents.
- **APIs.** OpenAPI is a way to describe HTTP APIs and also uses JSON Schema. OpenAPI 3.1 and later align with JSON Schema 2020-12. Older versions differ, so check the one you use.

Don't mix up JSON and JSON-RPC. JSON-RPC 2.0 is a convention for calling named methods with JSON messages, and MCP uses it, so it carries JSON but isn't JSON. For the bigger picture, see [what is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/) and [MCP vs API integrations](https://lowob.com/research/mcp-vs-api-integrations/).

JSON and YAML are another common mix-up, as both write structured data as text. YAML is easier to read and common in config files, while the stricter JSON is the usual format for API messages.

Keep in mind that a schema can check the shape of a record but not whether it's true, so a model can return a perfectly valid record with a wrong value in it. That's covered in [what is AI hallucination?](https://lowob.com/research/what-is-ai-hallucination/)

## Copy this

A starter checklist for any schema you write (copy into your notes):

1. Say which dialect you use.
2. Mark required fields.
3. Keep field names plain.
4. Always validate model output before it writes to a system.

## What lowob would do

Take one AI output your team copies into a system by hand this week, and write its fields as a small schema like the one above, with one field per fact, a type for each and a required list. Then run ten past examples through a validator and count how many pass.

You'll quickly learn which fields people leave blank and which values the schema can't judge. You can fix the first with the schema, but the second still needs a person.

## Common questions

### Who invented JSON?

Douglas Crockford is credited with JSON and wrote its first RFC (RFC 4627, 2006).

### Is JSON Schema an RFC?

No. It's published as IETF Internet-Drafts, and the latest draft **lowob** read isn't an RFC.

### Does JSON allow comments?

No. Standard JSON has no comment syntax.

### Can a model produce JSON that does not match the schema?

It can if nothing is enforcing the schema. With structured output on, major providers enforce it during generation, but the values can still be wrong.

### Which JSON Schema version does MCP use?

JSON Schema 2020-12. Revision 2025-11-25 made it the default dialect, and revision 2026-07-28 allows any 2020-12 keywords.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Bring the schema and the ten results from the step above to a call. If you'd like help connecting the tools on either side of it, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-json-and-json-schema) Starts with a free one-hour consultation.

## Sources

- [RFC 8259, The JavaScript Object Notation (JSON) Data Interchange Format](https://www.rfc-editor.org/info/rfc8259)
- [JSON Schema specification repository, commit history and tags](https://github.com/json-schema-org/json-schema-spec)
- [JSON Schema, history](https://json-schema.org/overview/what-is-jsonschema) and [list of all versions with dates](https://json-schema.org/specification-links), read December 23, 2026
- [OpenAI, Introducing Structured Outputs in the API](https://openai.com/index/introducing-structured-outputs-in-the-api/)
- [Model Context Protocol specification repository, changelogs for 2025-11-25 and 2026-07-28](https://github.com/modelcontextprotocol/modelcontextprotocol)
- Related on **lowob**: [What is structured output?](https://lowob.com/research/what-is-structured-output/), [What is function calling?](https://lowob.com/research/what-is-function-calling/), [What is an API?](https://lowob.com/research/what-is-an-api/)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is JSON and JSON Schema?. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-json-and-json-schema/](https://lowob.com/research/what-is-json-and-json-schema/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected when JSON Schema began (proposed in 2007, first published as a draft in 2009) and what happens when a message has an extra field.
- December 20, 2026: First published.
