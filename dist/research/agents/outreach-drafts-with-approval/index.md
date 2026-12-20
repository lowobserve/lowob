# How to write outreach emails with an agent while a person approves each one

Source: https://lowob.com/research/agents/outreach-drafts-with-approval/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Write cold-email drafts from a sourced brief and keep a person in charge of who gets them. US and UK rules as a checklist. Free skill.

<section id="answer">

**To write outreach with an agent, give it a sourced prospect brief and one proof point, have it write three short variants with an opt-out checklist, and let a person edit, approve and send each email themselves. The agent never sends and never loads anyone into a sequence. The person who sends is the person who's accountable, and that's the design.**

</section>

**IN SHORT:** The agent's job is a first draft that's tied to a real, sourced fact about the prospect. Yours is deciding who gets an email and whether this draft is true. Every draft ends with "Drafts only. Review, edit and send yourself," and carries a short compliance checklist.

## Want this? Copy this skill

This skill writes three short cold-email variants from a prospect brief, each tied to a sourced fact, with an opt-out reminder and the line "Drafts only." It never sends and never loads anything into a sequencing tool. A person approves every email. It's the groundcontrol cold-email skill with four added rules.

```markdown
---
name: cold-email-first-draft
description: "Writes first-touch outbound sales emails under 90 words from a prospect brief: a specific reason for reaching out tied to a sourced fact, one relevant outcome, one low-effort ask, and three subject lines; three variants with different angles. No fake personalization or false claims. Drafts only; a person approves and sends. Use for outbound prospecting, partnership outreach and warm-intro requests."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.1"
  source: https://lowob.com/research/ground-control/skills/cold-email-first-draft/
---
# Write a cold email worth replying to

## Inputs
A prospect brief (see the prospect research skill) or the facts the user gives, what you offer, one proof point you can back up, and the sender's name and role.

## Write three variants
Each under 90 words:
1. **Reason:** the first line ties to a specific, sourced fact about them (a hire, a launch, a stated priority). Never invent one.
2. **Relevance:** one sentence on the outcome you help with, linked to that fact.
3. **Proof:** one real proof point, if given. Skip it rather than invent it.
4. **Ask:** one low-effort question ("Worth a 15-minute look?" or "Who owns this?").
Give each variant a different angle and three subject lines (under 45 characters, lowercase is fine, no clickbait).

## Rules
- No fake familiarity ("Loved your recent post!") unless the user confirms it's true.
- No false "Re:" or "Fwd:" subjects.
- Commercial email law (such as CAN-SPAM in the US) needs a working opt-out and the sender's postal address; remind the user if their tool doesn't add them.
- End with: "Drafts only. Review, edit and send yourself." A person approves every email before it is sent. Don't send or load into a sequence tool.

## Added rules for this piece
- Add a one-line checklist under each draft: accurate sender and subject, a postal address, a working opt-out, and "honor opt-outs within 10 business days" (US CAN-SPAM).
- If the recipient is a person at a UK company, say whether you are emailing a company or a sole trader; sole traders need consent or a soft opt-in (UK PECR).
- If the sender sends more than 5,000 messages a day to Gmail addresses, remind the person that Google requires SPF, DKIM, DMARC and one-click unsubscribe.
- Never add a recipient, load a sequence or send. If asked to, refuse and say a person does it.
```

## Try it in 5 minutes

**Install it once.** In the Claude app, save the block as `SKILL.md` inside a folder named `cold-email-first-draft`, ZIP the folder and upload it at Customize > Skills > + > "Upload a skill" (code execution needs to be on; see [Anthropic's skills article](https://support.claude.com/en/articles/12512180)). In Claude Code, save it to `.claude/skills/cold-email-first-draft/SKILL.md` for one project or `~/.claude/skills/cold-email-first-draft/SKILL.md` for all projects, then type `/cold-email-first-draft` ([Claude Code docs](https://code.claude.com/docs/en/skills)). In ChatGPT, paste the block with your input, or ask it to build you a skill from the text ([OpenAI](https://openai.com/academy/skills)). Which plans can add custom skills isn't confirmed for every app, so check yours.

Start a new chat and send the prompt below. It includes the facts the agent is allowed to use, plus one proof point.

```text
Write cold emails to the ops lead at Brightwell Dental Group. Facts: 14 practices in Ohio and Indiana; opened three Indianapolis locations Oct 6, 2026; hiring a Patient Experience Manager to own scheduling, reminders and missed appointments. We sell scheduling and reminder software for multi-location clinics. Proof: "Customers with 10+ locations cut missed appointments by 22% in six months on average" (from our 2026 customer data). Sender: Jamie, Account Executive.
```

## What you should see

Tested by **lowob** on December 20, 2026. This is what came back when the skill was followed on the sample. Your wording will differ. The shape shouldn't. The run used the library version, before the four added rules. With them, each draft should also carry the one-line checklist underneath (accurate sender and subject, a postal address, a working opt-out, honor opt-outs within 10 business days) and a note on company versus sole trader if the recipient is in the UK.

```text
Variant 1: the hire
Subjects: missed appointments at 17 practices / the patient experience role / quick question on reminders
Hi [first name],
I saw Brightwell is hiring a Patient Experience Manager to own scheduling, reminders and missed appointments across every location. We build scheduling and reminders for multi-location clinics. Customers with 10+ locations cut missed appointments by 22% in six months, on average. Would it help to see how they measure that, before the new hire starts?
Jamie, Account Executive
(61 words)

Variant 2: the expansion
Subjects: three new locations / keeping scheduling consistent / indy openings
Hi [first name],
Congratulations on the three new Indianapolis locations. Growing that fast usually means each practice books and reminds patients a little differently. We help multi-location clinics run one scheduling standard, and customers with 10+ locations cut missed appointments by 22% in six months, on average. Worth a 15-minute look?
Jamie, Account Executive
(54 words)

Variant 3: the owner question
Subjects: who owns reminders? / scheduling question / missed appointments
Hi [first name],
With the Patient Experience role still open, who's looking after scheduling and reminders across Brightwell's practices right now? We work with multi-location clinics on exactly that. Happy to send a two-minute overview to whoever owns it.
Jamie, Account Executive
(42 words)

Notes
- Subject "17 practices" assumes 14 plus 3; the brief didn't confirm whether the 14 includes the new ones. Use "your practices" if unsure.
- Add the opt-out line and postal address if your email tool doesn't.

Drafts only. Review, edit and send yourself.
```

Notice the notes at the bottom. The skill flagged its own "17 practices" subject line because the facts didn't say whether 14 includes the three new locations. Word counts cover the email body, including greeting and sign-off.

## Make it yours

- Add your proof bank: three to five claims you can back up, with sources.
- Set your sign-off and your rules ("never use Congratulations", "always one question").
- Set your postal address and opt-out wording once.
- Pick the three angles you want and your length limit. The skill uses 90 words.
- Pair it with your sequencing tool for follow-ups, but keep every send approved by a person.

## When it goes wrong

| What you see | What to do |
|---|---|
| It invents a reason ("I saw your podcast"). | Only sourced facts are allowed. Delete it. |
| Emails run long. | Hard cap: 90 words. Ask for a 50-word version. |
| Same email three times with new words. | Ask for three different angles, named first. |
| A draft uses a "Re:" subject or fake familiarity. | The library rules already ban it. Reject the draft and cite the rule. |

## Key facts

| Fact | Detail |
|---|---|
| US (CAN-SPAM) | Accurate headers and subject lines, identify the message as an ad, a physical postal address, a clear opt-out honored within 10 business days; you stay responsible for others who send for you; up to $53,088 per violating email ([FTC](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)) |
| UK (PECR) | Companies and LLPs can be emailed for marketing without consent if you identify yourself and give an opt-out; sole traders need consent or soft opt-in; a named person's email is personal data under UK GDPR ([ICO](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/)) |
| Gmail bulk senders | Senders above 5,000 messages a day to Gmail need SPF, DKIM and DMARC and one-click unsubscribe for marketing mail, and should keep the spam rate below 0.30% ([Google](https://support.google.com/a/answer/81126)) |
| Keeping the agent to drafts | In the Claude Agent SDK, pair `allowed_tools` with `permission_mode="dontAsk"`; n8n can pause before a chosen tool until a person approves ([Claude docs](https://code.claude.com/docs/en/agent-sdk/permissions), [n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |
| Sequencing tools | Instantly $47 a month ($37.60 on yearly billing); Smartlead $39 a month; lemlist $69 a month ($55 yearly); Outreach and Salesloft not published; 11x from $36,000 a year, billed annually ([groundcontrol](https://lowob.com/research/ground-control/prices/)) |

## Why should the agent draft but never send?

Because the person who presses send owns the consequences. If an agent sends 200 emails with an invented detail in each, that's 200 problems. If it drafts them and you read each one, the invented detail gets caught at draft number one. In CAN-SPAM, you also stay responsible for others who send for you, which includes software. So in this design a person sends, and no recipient is added to a sequence by the agent. Give it no send tool at all.

## Why write from a brief, not from nothing?

A draft with nothing to stand on becomes flattery. The skill needs a prospect brief, or the facts you supply, plus what you offer and one proof point you can back up. Its first line ties to a sourced fact: a hire, a launch, a stated priority. If you don't have one, it skips the proof rather than inventing it. The brief comes from [the prospect research skill](https://lowob.com/research/agents/ai-prospect-research/), and [lead scoring](https://lowob.com/research/agents/lead-scoring-and-routing/) decides who gets an email at all.

Visual: The agent drafts three variants; a person edits and sends one

1. Input: Sourced prospect brief
2. Agent step: Write three variants
3. Agent step: Add the compliance checklist
4. Person approves: A person edits and approves
5. Output: Email sent by the person

## What are three variants with three angles?

Each variant takes a different angle and carries its own three subject lines, under 45 characters. In the sample: the hire (a role that owns missed appointments), the expansion (three new locations) and the owner question (who looks after this while the role is open). The ask is always one low-effort question, such as "Worth a 15-minute look?" or "Who owns this?" The sample drafts ran 61, 54 and 42 words, well under the 90-word cap.

## What does the compliance checklist cover?

One place for the three rule sets, each dated.

| Rule set | What the draft needs | Source, read December 20, 2026 |
|---|---|---|
| US CAN-SPAM | Accurate sender and subject, ad disclosure, postal address, working opt-out honored within 10 business days | [FTC](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) |
| UK PECR | Say whether it's a company or a sole trader; companies get identification plus an opt-out; sole traders need consent or soft opt-in | [ICO](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/) |
| Gmail bulk (over 5,000 a day) | SPF, DKIM, DMARC and one-click unsubscribe for marketing mail; spam rate under 0.30% | [Google](https://support.google.com/a/answer/81126) |

This is general information, not legal advice. It covers the US and UK only, not the EU or other countries, and email law changes.

## Where does a sequencing tool fit?

After approval, and never before. A sequencing tool sends emails on a schedule. The agent shouldn't load it. Prices from groundcontrol on December 20, 2026: Instantly $47 a month ($37.60 on yearly billing), Smartlead $39 a month, lemlist $69 a month ($55 on yearly billing), and 11x from $36,000 a year, billed annually. Outreach and Salesloft don't publish prices. The real cost is the reviewer's time, so count it. See [outreach and sequencing](https://lowob.com/synapse/stack/outreach-and-sequencing/), [Instantly](https://lowob.com/synapse/tools/instantly/) and [lemlist](https://lowob.com/synapse/tools/lemlist/).

Visual: The outreach agent drafts; it has no send tool

1. Model, used. Claude drafts.
2. Instructions, used. Library skill plus 4 added rules.
3. Skills, used. cold-email-first-draft v1.1.
4. Tools, used. None needed; no send tool.
5. Memory, used. The prospect brief.

## How do you measure replies, not drafts?

Count what happens after a person sends. **lowob** hasn't tested this for the page. The test to run is five real briefs, counting how many drafts a person would send unchanged. Until you have that number, don't claim the agent saves time. At Quillmoor, a made-up 12-person firm, each of the three salespeople approves their own drafts, and the sales lead spot-checks five a week. At **lowob**, agents draft and a person sends, and there's no automated outreach.

## What goes wrong with AI cold email?

Fake familiarity (a line like "Loved your recent post"), invented personal details and false "Re:" subjects. The skill bans all three, and the approval step is the backstop. See [what an AI sales agent must never be allowed to do](https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/).

Visual: Drafts are automatic; sending and recipients are a person

1. Runs alone: Write variants: Text only
2. Runs alone: Add the checklist: Text
3. Needs a person: Edit and approve: Salesperson
4. Needs a person: Send: Salesperson
5. Needs a person: Choose recipients: Sales lead
6. Never: Send or load a sequence: Rule
7. Never: Invent a personal detail: Fake familiarity
8. Rule: Drafts only. Review, edit and send yourself.

## What we'd do

1. Write your postal address and opt-out wording once, and save them with the skill.
2. Build a proof bank of three to five claims you can back with a source.
3. Run the skill on one real brief and edit all three drafts by hand.
4. Check that no tool in the setup can send. Remove it if there is one.
5. Count after a month how many drafts you sent unchanged.

## Common questions

### Is cold email legal?

In the US, CAN-SPAM allows it with accurate headers, an ad disclosure, a postal address and an opt-out honored within 10 business days (FTC). This is general information, not advice.

### What about the UK?

Companies can be emailed without consent if you identify yourself and offer an opt-out. Sole traders need consent (ICO).

### Can the agent send the emails?

Not in this design. A person sends, so the person is accountable.

## Sources

- [FTC, CAN-SPAM compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)
- [ICO, business-to-business marketing](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/)
- [Google, email sender guidelines](https://support.google.com/a/answer/81126)
- [Claude Agent SDK, permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [n8n, human-in-the-loop tools](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/)
- Related on **lowob**: [outreach and sequencing](https://lowob.com/synapse/stack/outreach-and-sequencing/), [Instantly](https://lowob.com/synapse/tools/instantly/), [lemlist](https://lowob.com/synapse/tools/lemlist/), [what an AI sales agent must never be allowed to do](https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/), [AI agents in sales](https://lowob.com/research/ai-agents-in-sales-what-they-can-do-now/)

Want an outreach process your team can defend? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Best Sales Outreach and Sequencing Tools for 2027](https://lowob.com/synapse/stack/outreach-and-sequencing/)
- [Instantly Review (2027)](https://lowob.com/synapse/tools/instantly/)
- [lemlist Review (2027)](https://lowob.com/synapse/tools/lemlist/)
- [What an AI Sales Agent Must Never Be Allowed to Do](https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/)
- [AI Agents in Sales: What They Can Do Now, Task by Task](https://lowob.com/research/ai-agents-in-sales-what-they-can-do-now/)
