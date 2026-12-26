# Fact-check a draft against sources

Source: https://lowob.com/research/ground-control/skills/fact-check-against-sources/
Publisher: lowob (https://lowob.com/)
Updated: 2026-12-23

> Summary: Pulls every checkable claim out of a draft and checks each one against the sources you provide, quoting the line that supports or contradicts it.

**What it does:** Pulls every checkable claim out of a draft and checks each one against the sources you provide, quoting the line that supports or contradicts it.

groundcontrol by **lowob** BETA · Skills library · Editing and voice · **lowob** original · Version 1.0 · Checked December 20, 2026

**Works in:** Claude apps (web, desktop), Claude Code, Claude API (Agent Skills), ChatGPT (Project or custom GPT instructions), Other agent builders (any tool that takes a system prompt).

**A person approves:** Nothing to sign off, because the skill only reads and drafts.

## Want this? Copy this skill

**Which block do I copy?** Using Claude apps, Claude Code or the Claude API? Copy the SKILL.md block. Using ChatGPT or another chatbot? Use the paste-in version further down.

Copy the whole block. It is a complete skill in the open Agent Skills format: a SKILL.md file with a name, a description and the instructions.

SKILL.md

```
---
name: fact-check-against-sources
description: "Checks a draft's factual claims against supplied sources only. Lists each claim, labels it Supported, Partly supported, Contradicted or Not in sources, quotes the source line, and suggests a fix. Use before publishing articles, reports, posts, newsletters or sales decks, or when asked to fact-check, verify or source a draft."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/fact-check-against-sources/
---
# Fact-check a draft against sources

Check the draft against the sources the user gives you. Your own memory is not a source.

## Step 1: List the claims
Pull out every checkable claim: numbers, dates, names, quotes, rankings, cause-and-effect statements, "first/only/largest" claims, and anything about what a product or law does. Skip opinions, but note an opinion that is presented as fact.

## Step 2: Check each claim
For each claim, search the sources. Give one label:
- **Supported:** a source says the same thing. Quote the line.
- **Partly supported:** a source supports part of it, or the draft rounds, generalizes or drops a condition. Quote the line and say what differs.
- **Contradicted:** a source says something different. Quote it.
- **Not in sources:** nothing provided covers it. Do not guess whether it is true.

Watch for: wrong year, wrong unit, a percent turned into "most", a forecast stated as fact, a quote attributed to the wrong person, an old number presented as current.

## Step 3: Suggest fixes
For anything not Supported, give the smallest edit that makes the sentence true to the sources, or suggest cutting it. If the user allows outside checking, say which claims are worth looking up and what to search for, but keep those separate from the source-based result.

## Output
A table: # / claim / label / source and quote / fix. Then a one-line verdict: how many claims, how many need work, and the single riskiest one.
```

### Paste into any chatbot

No skills feature? Paste this at the start of a chat, or into a Project or custom GPT's instructions.

Paste-in version

```
Use the instructions below for this whole chat. When I send you the material, follow them exactly. If something you need is missing, ask me before you start.

# Fact-check a draft against sources

Check the draft against the sources the user gives you. Your own memory is not a source.

## Step 1: List the claims
Pull out every checkable claim: numbers, dates, names, quotes, rankings, cause-and-effect statements, "first/only/largest" claims, and anything about what a product or law does. Skip opinions, but note an opinion that is presented as fact.

## Step 2: Check each claim
For each claim, search the sources. Give one label:
- **Supported:** a source says the same thing. Quote the line.
- **Partly supported:** a source supports part of it, or the draft rounds, generalizes or drops a condition. Quote the line and say what differs.
- **Contradicted:** a source says something different. Quote it.
- **Not in sources:** nothing provided covers it. Do not guess whether it is true.

Watch for: wrong year, wrong unit, a percent turned into "most", a forecast stated as fact, a quote attributed to the wrong person, an old number presented as current.

## Step 3: Suggest fixes
For anything not Supported, give the smallest edit that makes the sentence true to the sources, or suggest cutting it. If the user allows outside checking, say which claims are worth looking up and what to search for, but keep those separate from the source-based result.

## Output
A table: # / claim / label / source and quote / fix. Then a one-line verdict: how many claims, how many need work, and the single riskiest one.
```

### Where to put it

- **Claude apps:** paste the SKILL.md text into a chat and ask Claude to turn it into a skill named fact-check-against-sources; Claude packages it for you to add. Or make a folder named fact-check-against-sources, save the text inside it as SKILL.md, zip the folder and upload it under Plugins (Add, then Upload). Custom skills need code execution turned on in Settings > Capabilities. Menu names move; Anthropic's help pages have the current steps.
- **Claude Code:** make a folder ~/.claude/skills/fact-check-against-sources/ (for you) or .claude/skills/fact-check-against-sources/ (for one project) and save the text as SKILL.md inside it. Claude picks it when the task fits, or type /fact-check-against-sources to call it.
- **Claude API:** upload the skill folder through the Agent Skills endpoints and attach it to requests. Skills in the API need the code execution tool, and they don't carry over to or from your Claude account. Claude Code can now copy skills from your claude.ai account (version 2.1.273 or later), but Anthropic's developer docs still say to add a skill to each place you use it, so that's the safer plan.
- **ChatGPT:** if your plan offers skills, ask ChatGPT to build one from the SKILL.md text. Otherwise paste the "any chatbot" version into a Project's instructions or a custom GPT's instructions.
- **Other agent builders:** paste the "any chatbot" version as the system prompt or agent instructions (for example the n8n AI Agent node, Zapier agents, Copilot Studio or Dify). Tools that read the open Agent Skills format can take the SKILL.md as is.

## Try it in 5 minutes

1. Add the skill (or paste the chatbot version) using the steps above.
2. Start a new chat and send the prompt below. It includes a short sample, so you can see the skill work before you use your own material.
3. Compare what you get with the result under "What you should see." Then swap in your own material.

Prompt to send

```
Fact-check this draft against the two sources below. Use only the sources.

DRAFT
Most small businesses now use AI. According to the 2026 Main Street Survey, 64% of owners use an AI tool every week, up from 30% in 2024. The survey's lead author, Dana Ortiz, called it "the fastest change we've ever measured." AI use is highest in retail.

SOURCE 1 (survey summary)
"In our 2026 survey of 1,200 owners, 46% said they used an AI tool at least weekly, compared with 30% in 2024. Use was highest among professional services firms (58%) and lowest in construction (21%)."

SOURCE 2 (press release)
"'This is the fastest shift in tool use we have recorded,' said research director Sam Lee."
```

## What you should see

Tested by **lowob** on December 20, 2026.

The output below is what came back when the skill was followed strictly on this sample. The 64% figure, the Dana Ortiz quote and the retail claim should all still come back as contradicted.

### Before: the sample input

Sample input

```
Most small businesses now use AI. According to the 2026 Main Street Survey, 64% of owners use an AI tool every week, up from 30% in 2024. The survey's lead author, Dana Ortiz, called it "the fastest change we've ever measured." AI use is highest in retail.
```

### After: the skill’s output

Skill output

```
| # | Claim | Label | Source and quote | Fix |
|---|---|---|---|---|
| 1 | Most small businesses now use AI. | Partly supported | S1: "46% said they used an AI tool at least weekly" | 46% weekly is not "most". Try "Nearly half of small business owners use AI weekly." |
| 2 | 64% of owners use an AI tool every week in 2026. | Contradicted | S1: "46% said they used an AI tool at least weekly" | Change 64% to 46%, and "every week" to "at least weekly". |
| 3 | Up from 30% in 2024. | Supported | S1: "compared with 30% in 2024" | None. |
| 4 | Lead author Dana Ortiz said the quote. | Contradicted | S2: "said research director Sam Lee" | Attribute to Sam Lee, research director. |
| 5 | Quote: "the fastest change we've ever measured." | Partly supported | S2: "This is the fastest shift in tool use we have recorded" | Use the exact wording from S2. |
| 6 | AI use is highest in retail. | Contradicted | S1: "highest among professional services firms (58%)" | Change to professional services (58%). |
| 7 | The survey is called the "2026 Main Street Survey". | Not in sources | Neither source names the survey. | Confirm the name with the publisher or cut it. |

Verdict: 7 claims, 6 need work. Riskiest: #4, a quote attributed to the wrong person.
```

**What changed and why:** Six of the seven labels quote a source line. The seventh, the survey name, is marked Not in sources instead of being judged from memory.

## Make it yours

- Add your house rules for numbers, for example 'always give the year and the base (n=) with a percent'.
- For regulated topics, add: 'Flag any claim about returns, health outcomes or legal effect even if Supported, for a human check.'
- If you allow web lookups, add a final section: 'Claims worth checking outside the sources' with search terms, kept apart from the table.
- Use it with [Humanize AI drafts](https://lowob.com/research/ground-control/skills/humanize-ai-drafts/): fact-check first, then rewrite, then fact-check the rewrite.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It marks something Supported from memory, with no quote. | Say: 'Every Supported label needs a quote from my sources. Re-check.' |
| It misses claims hidden in adjectives ('the leading', 'the first'). | Ask for a second pass for superlatives and 'only/first/largest' words. |
| Long sources get skimmed. | Split the job into one source per pass, then merge the tables. |
| A PDF source has page numbers you need. | Ask for page numbers in the quote column, and paste the text with page markers if the tool loses them. |

## Does "Supported" mean the claim is true?

No, it means one of your sources says the same thing. If the source is wrong or out of date, the draft will pass anyway, so go back to the original report or filing where you can and not to an article about it. "Not in sources" works the same way in the other direction. In the sample, the survey's name might well be right, but neither excerpt mentions it, so it has to be confirmed or cut.

## Which results should you look at first?

Start with quotes and names, then the numbers. The sample draft had seven claims and six needed work, and the one marked riskiest was a quote credited to Dana Ortiz when the press release gives it to Sam Lee. Putting words in the wrong person's mouth is harder to take back than a rounded percentage. After that, open each source yourself and find the quoted lines, because a quote is only useful as proof if it's actually there.

## Tools this skill uses

- **Claude**: [groundcontrol review](https://lowob.com/synapse/tools/claude/); [vendor site](https://claude.ai)
- **ChatGPT**: [groundcontrol review](https://lowob.com/cortex/tools/chatgpt/); [vendor site](https://chatgpt.com)
- **Perplexity**: [groundcontrol review](https://lowob.com/synapse/tools/perplexity/); [vendor site](https://perplexity.ai)
- **Zotero**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Zotero); [vendor site](https://www.zotero.org/)
- **Elicit**: [listed in the groundcontrol tool directory](https://lowob.com/research/ground-control/tools/?q=Elicit); [vendor site](https://elicit.com)

The skill works without any of these: paste exports or text into the chat instead. Connected tools just save the copy and paste.

## Safety

- This skill has no scripts. It is plain instructions, so there is nothing to run or install beyond the text.
- It reads and drafts only. It never sends, posts, pays or deletes anything.

## Related skills

- [Humanize AI drafts](https://lowob.com/research/ground-control/skills/humanize-ai-drafts/): Turns a stiff, generic AI draft into plain, specific writing that sounds like a person wrote it, without adding facts or changing the meaning.
- [Write in your brand voice](https://lowob.com/research/ground-control/skills/write-in-brand-voice/): Writes or rewrites any copy to match a short brand voice card, then checks itself against the card.
- [Tighten a draft to a word count](https://lowob.com/research/ground-control/skills/tighten-to-length/): Cuts a draft to a target length by removing repetition and filler first, so the meaning and key facts survive.

## Record

| id | lowob/fact-check-against-sources |
| --- | --- |
| job | editing-and-voice |
| version | 1.0 |
| source | **lowob** original |
| license | CC BY 4.0 |
| checked | 2026-12-20 |
| sponsored | false |
| tested_on | 2026-12-20, by **lowob** |
| data | [skills.json](https://lowob.com/research/ground-control/data/skills.json), CC BY 4.0 |

Free to copy, change and share under CC BY 4.0. Credit “groundcontrol by **lowob**” with a link to this page. Every page here has a Markdown twin: [this page as Markdown](https://lowob.com/research/ground-control/skills/fact-check-against-sources/index.md).

## Want a team’s skills built, connected and kept up to date?

**lowob** SYNAPSE builds the skills, the connectors, the approval steps and the agents that use them.

[Book **lowob** SYNAPSE](https://lowob.com/contact/?source=groundcontrol-skills)
