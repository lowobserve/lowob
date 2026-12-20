# How to give an agent your company's knowledge (and make it cite its sources)

Source: https://lowob.com/research/agents/how-to-give-an-agent-company-knowledge/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Give an agent your own documents with one folder, an index and a skill that cites the file and heading for every answer, and says so when it doesn't know.

<section id="answer">

**To give an agent your company's knowledge, put the documents it should trust in one folder with an index and an "Updated:" date on each file, then use a skill that answers only from those files and cites the file and heading every time.** The skill below does the answering. If the answer isn't in your files, it says "Not in our documents" and doesn't guess.

</section>

**IN SHORT:** You don't need a vector database to start. One folder, one index file and a date on every document is enough for a few dozen files. The skill picks the newest file when two disagree, and every claim carries a citation you can check.

## Key facts

| Fact | Detail |
|---|---|
| Where reference files can live | A skill can hold longer reference text in its own `references/` folder, kept one level deep ([Agent Skills specification](https://agentskills.io/specification)) |
| How Claude Code finds files | It loads project files and settings, and its agent reads files with built-in tools such as Read ([Claude Agent SDK](https://pypi.org/project/claude-agent-sdk/)) |
| Bigger sets, OpenAI | OpenAI's SDK has a hosted file search tool that works over vector stores ([OpenAI Agents SDK: tools](https://openai.github.io/openai-agents-python/tools/)) |
| The folder's size limit | None from a vendor. **lowob**'s rule of thumb is a folder up to about 50 files; beyond that, use file search or enterprise search (**lowob** view) |
| Test result | The skill cited file and heading, picked the newer of two conflicting files, and answered "Not in our documents" for a missing topic (**lowob** test, December 20, 2026) |

## The opening five

### Want this? Copy this skill

This skill answers "how do we…" questions using only your own documents, and cites the file and heading for every claim. If the answer isn't in your documents, it says so and doesn't guess. You set it up with one folder of plain files and an index.

````markdown
---
name: company-knowledge-answers
description: Answers questions about how the company works using only the documents in the knowledge folder, and cites the file and heading for every claim. Says "not in our documents" instead of guessing. Use when a teammate asks about policy, pricing rules, process, onboarding or "how do we..." questions.
---

# Answer from company knowledge

## Where knowledge lives
The `knowledge/` folder. Each file covers one topic. Start with `knowledge/INDEX.md`, which lists every file and what it covers.

## Steps
1. Read `knowledge/INDEX.md`. Pick at most 3 files that match the question.
2. Read those files. Find the passages that answer the question.
3. Answer in 3 to 6 sentences. After each claim, cite the file and heading in brackets, like `[pricing-rules.md > Discounts]`.
4. If the files disagree, say which says what and which is newer (use the "Updated:" line at the top of each file).
5. If the answer isn't in the files, reply: "Not in our documents. The closest is [file > heading]." and suggest who might know, if a file names an owner.

## Rules
- Never answer from general knowledge when the question is about this company.
- Quote exact numbers and dates from the files; don't round them.
````

The folder it expects, as an example:

```
knowledge/
  INDEX.md              # one line per file: file name – what it covers – owner
  pricing-rules.md      # starts with "Updated: 2026-11-30"
  onboarding.md
  refunds.md
```

Visual: The knowledge folder

1. Knowledge/: INDEX.md; pricing-rules.md (Updated: 2026-11-30); onboarding.md; refunds.md
2. Agent: company-knowledge-answers
3. Link 1: company-knowledge-answers to INDEX.md, reads first
### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest route is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `company-knowledge-answers`, ZIP the folder, and upload it under Customize > Skills > + > "Upload a skill". This needs code execution switched on ([Claude support](https://support.claude.com/en/articles/12512180)). Menu names move, so check the current label.
- **Claude Code:** save it to `.claude/skills/company-knowledge-answers/SKILL.md` in a project, or `~/.claude/skills/company-knowledge-answers/SKILL.md` for every project. Then type `/company-knowledge-answers` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans have skills is not confirmed as of December 20, 2026.
- **Best fit:** Claude Code, because it reads the `knowledge/` folder directly. In Claude or ChatGPT, add the files to a Project's knowledge and paste the skill into the Project instructions.
- **First message:** "Using our knowledge docs: what discount can sales offer without approval?"

### What you should see

Tested by **lowob** on December 20, 2026, using the template text exactly. Your output will differ in wording. **lowob** hasn't yet re-run it in each app.

The sample files: `INDEX.md` lists `pricing-rules.md` (covers discounts and approvals; owner: finance) and `refunds.md`. `pricing-rules.md` (Updated: 2026-11-30) has a "Discounts" heading that says: "Sales may offer up to 10% on annual plans. Anything above 10% needs the finance lead's approval." A second file, `old-sales-playbook.md` (Updated: 2025-06-01), says "up to 15%".

The question: "What discount can sales offer without approval?"

The output:

> Sales can offer up to 10% on annual plans without approval [pricing-rules.md > Discounts]. Anything above 10% needs the finance lead's approval [pricing-rules.md > Discounts]. An older file says up to 15% [old-sales-playbook.md > Discounts], but pricing-rules.md is newer (updated 2026-11-30 vs 2025-06-01), so use 10%.

A second question: "Do we offer a nonprofit discount?" The answer: "Not in our documents. The closest is [pricing-rules.md > Discounts]. Finance owns this file."

Visual: Without vs with the skill

1. Before (Without): "Typically 10 to 20% is standard in B2B."
2. After (With): "Up to 10% on annual plans [pricing-rules.md > Discounts]. Older playbook says 15%, but pricing-rules is newer."
### Make it yours

1. **`knowledge/`:** use your own folder path, or a Drive folder through a connector (see **lowob**'s [MCP connection guide](https://lowob.com/research/agents/how-to-connect-tools-through-mcp/)).
2. **"At most 3 files":** raise it for broad questions, but keep it low to save tokens.
3. **Citation format:** match your wiki's link style.
4. **"Suggest who might know":** point it at an owner column in `INDEX.md`.

### When it goes wrong

The usual failure is an answer from general knowledge, like "Typically companies offer…". The one-line fix: keep the rule "Never answer from general knowledge…", and add "Every sentence must end in a [file > heading] citation or be removed."

## What is the minimum setup: folder, index, dates?

Three things: a folder of plain files, one file per topic, and an `INDEX.md` that lists each file and who owns it. Put an "Updated:" line at the top of every file. That's the whole system. The index tells the agent where to look, so it reads three files and not three hundred.

In **lowob**'s worked example, a fictional 12-person firm called Quillmoor has new hires who ask the same 30 questions in their first month. The ops lead writes eight files and an index, and the onboarding Q&A agent answers from them. The agent never edits the files. The file's owner approves every change.

Visual: Question to cited answer

1. Person: "What discount can we offer?"
2. Data: Read INDEX.md
3. Tool call: Open up to 3 files
4. Agent step: Newer file wins on conflict
5. Output: Answer with [file > heading]

## Why do citations matter more than answers?

Because a cited answer can be checked in ten seconds, and an uncited one has to be trusted. "Up to 10% [pricing-rules.md > Discounts]" lets a salesperson click through and confirm. "Typically 10 to 20%" is a guess dressed as a fact.

The citation also keeps the agent honest in the other direction. When it has to attach a file and heading to every claim, it can't slip in something from general knowledge, because there's nothing to cite.

## What happens when two files disagree?

The skill tells you what each says and picks the newer one, using the "Updated:" line. This is the real problem for small teams: old documents never get deleted. In **lowob**'s test, an old sales playbook said 15% and the current pricing file said 10%. The agent reported both, said which was newer, and recommended 10%.

An index plus a date is a zero-cost way to handle stale files. It doesn't fix the stale file, so schedule a clean-up. **lowob**'s own project docs follow the same dated-file pattern, which is why the "Updated:" rule is in the skill.

## Why is "Not in our documents" a good answer?

Because the alternative is a confident wrong one. If nobody wrote down the nonprofit discount, the agent shouldn't make one up. The skill replies "Not in our documents", points at the closest file, and names the owner if the index lists one. That sends the question to a person who can answer it, and shows you a gap to fill.

## Folder, file search or enterprise search: which one?

Start with a folder. Move up only when you outgrow it.

| | Folder + this skill | File search (vector store) | Enterprise search |
|---|---|---|---|
| Size | Up to about 50 files (**lowob**'s rule of thumb) | Hundreds of files | Files spread across many apps |
| Setup | Write an index and dates | Upload files to a hosted store | Connect each app |
| Citations | File and heading, by the skill's rule | Depends on the tool | Depends on the product |
| Extra cost | None | Vendor pricing | Vendor pricing |

Visual: Folder, file search or enterprise search?

- Question: Under ~50 files?
-   If yes: Answer: A folder + this skill
-   If no: Question: Files spread across many apps?
-     If yes: Answer: Enterprise search
-     If no: Answer: File search / vector store
OpenAI's SDK has a hosted file search tool for the middle option. For the last one, see **lowob**'s research on [enterprise search for AI agents](https://lowob.com/research/enterprise-search-for-ai-agents/), the [enterprise search and brain products](https://lowob.com/synapse/stack/enterprise-search-and-brain-products/) list, the [semantic and context layer](https://lowob.com/synapse/stack/semantic-and-context-layer/) and [vector and search databases](https://lowob.com/synapse/stack/vector-and-search-databases/). For how knowledge differs from memory, see [what is agent memory](https://lowob.com/research/what-is-agent-memory/).

Prices from groundcontrol by **lowob**, read December 20, 2026: Notion AI is $20 a seat a month, Slack enterprise search has a free plan with the paid price not published, Google Drive's price is not confirmed, and Claude is $20 a month or $17 on annual billing ($200).

## How do you keep it current?

Give every file an owner and a date, and review the dates monthly. Each answer reads the index plus up to three files, so short, focused files keep the cost down. Only put files in the folder that everyone using the agent may read. The agent will quote anything it can open.

## What we'd do

1. Pick the 8 to 10 documents people ask about most.
2. Put each in `knowledge/` with "Updated: YYYY-MM-DD" at the top.
3. Write `INDEX.md`: file name, what it covers, owner.
4. Install the skill and ask five questions you know the answer to.
5. Ask one question you know isn't covered, and check it says "Not in our documents".
6. Review the dates once a month.

Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Do I need a vector database?

Not for a few dozen files. Use file search or enterprise search when you have hundreds.

### Can it read Google Drive?

Yes, through a connector or an MCP server. See **lowob**'s [guide to connecting tools through MCP](https://lowob.com/research/agents/how-to-connect-tools-through-mcp/), including Google's February 2027 rule.

### What about confidential files?

Only put files in the folder that everyone using the agent may read.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude Agent SDK on PyPI](https://pypi.org/project/claude-agent-sdk/)
- [OpenAI Agents SDK: tools](https://openai.github.io/openai-agents-python/tools/)
- [Claude support: skills](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob**, tool entries read December 20, 2026
- **lowob** test run, December 20, 2026 (template text unchanged)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Enterprise Search for AI Agents: Glean and Alternatives Compared](https://lowob.com/research/enterprise-search-for-ai-agents/)
- [The Best Enterprise Search and Company Brain Products for 2027](https://lowob.com/synapse/stack/enterprise-search-and-brain-products/)
- [The Best Semantic Layer and Context Layer Tools for 2027](https://lowob.com/synapse/stack/semantic-and-context-layer/)
- [The Best Vector Databases for 2027](https://lowob.com/synapse/stack/vector-and-search-databases/)
- [What Is Agent Memory?](https://lowob.com/research/what-is-agent-memory/)
