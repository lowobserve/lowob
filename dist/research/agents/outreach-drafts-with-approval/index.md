# How to write outreach emails with an agent while a person approves each one

Source: https://lowob.com/research/agents/outreach-drafts-with-approval/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: Write cold-email drafts from a sourced brief and keep a person in charge of who gets them. US and UK rules as a checklist. Free skill.

**To write outreach with an agent, give it a sourced prospect brief and one proof point, have it write three short variants with an opt-out checklist, and let a person edit, approve and send each email themselves. The agent never sends and never loads anyone into a sequence. The person who sends is the person who's accountable, and that's the design.**

**IN SHORT:** The agent's job is to write a first draft that's tied to a real, sourced fact about the prospect, and your job is deciding who gets an email and whether the draft is true. Every draft ends with "Drafts only. Review, edit and send yourself," and carries a short compliance checklist.

## Want this? Copy this skill

This skill takes a prospect brief and writes three short cold-email variants, each tied to a sourced fact, with an opt-out reminder and the line "Drafts only." It never sends and never loads anything into a sequencing tool, and a person approves every email. It's the groundcontrol cold-email skill with four added rules.

```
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

**Install it once.** In the Claude app, save the block as `SKILL.md` inside a folder named `cold-email-first-draft`, ZIP the folder and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that. Custom skills are available on every Claude plan, including Free, once code execution is turned on, though a Team or Enterprise owner can switch them off ([Anthropic's skills article](https://support.claude.com/en/articles/12512180)). In Claude Code, save it to `.claude/skills/cold-email-first-draft/SKILL.md` for one project or `~/.claude/skills/cold-email-first-draft/SKILL.md` for all projects, then type `/cold-email-first-draft` ([Claude Code docs](https://code.claude.com/docs/en/skills)). In ChatGPT, paste the block with your input, or ask it to build you a skill from the text ([OpenAI](https://openai.com/academy/skills)). **lowob** hasn't confirmed which ChatGPT plans include skills, so check yours.

Start a new chat and send the prompt below. It includes the facts the agent is allowed to use, plus one proof point.

```
Write cold emails to the ops lead at Brightwell Dental Group. Facts: 14 practices in Ohio and Indiana; opened three Indianapolis locations Oct 6, 2026; hiring a Patient Experience Manager to own scheduling, reminders and missed appointments. We sell scheduling and reminder software for multi-location clinics. Proof: "Customers with 10+ locations cut missed appointments by 22% in six months on average" (from our 2026 customer data). Sender: Jamie, Account Executive.
```

## What you should see

These drafts come from **lowob**'s test on December 20, 2026, where the skill was followed on the sample. Yours will be worded differently but should be laid out the same way. The run used the library version, before the four added rules. With those rules, each draft should also carry the one-line checklist underneath (accurate sender and subject, a postal address, a working opt-out, honor opt-outs within 10 business days) and a note on company versus sole trader if the recipient is in the UK.

```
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

Take a look at the notes at the bottom, where the skill flagged its own "17 practices" subject line because the facts didn't say whether 14 includes the three new locations. It missed one, though. The first email says the new hire covers "every location", and the facts never said that, so check each draft against your brief. Word counts cover the email body, including greeting and sign-off.

## Make it yours

- Add your proof bank: three to five claims you can back up, with sources.
- Set your sign-off and your rules ("never use Congratulations", "always one question").
- Set your postal address and opt-out wording once.
- Pick the three angles you want and your length limit. The skill uses 90 words.
- Pair it with your sequencing tool for follow-ups, but keep every send approved by a person.

## When it goes wrong

| What you see | What to do |
| --- | --- |
| It invents a reason ("I saw your podcast"). | Only sourced facts are allowed. Delete it. |
| Emails run long. | Hard cap: 90 words. Ask for a 50-word version. |
| Same email three times with new words. | Ask for three different angles, named first. |
| A draft uses a "Re:" subject or fake familiarity. | The library rules already ban it. Reject the draft and cite the rule. |

## Key facts

| Fact | Detail |
| --- | --- |
| US (CAN-SPAM) | Accurate headers and subject lines, identify the message as an ad, a physical postal address, a clear opt-out honored within 10 business days; you stay responsible for others who send for you; up to $53,088 per violating email ([FTC](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)) |
| UK (PECR) | Companies, LLPs and Scottish partnerships can be emailed for marketing without consent if you don't hide who you are and you give an opt-out; sole traders and other partnerships in England, Wales and Northern Ireland need consent or soft opt-in; a named person's email is personal data under UK GDPR ([ICO](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/)) |
| Gmail bulk senders | Senders above 5,000 messages a day to Gmail need SPF, DKIM and DMARC and one-click unsubscribe for marketing mail, and should keep the spam rate below 0.10% and never reach 0.30% ([Google](https://support.google.com/a/answer/81126)) |
| Keeping the agent to drafts | In the Claude Agent SDK, pair `allowed_tools` with `permission_mode="dontAsk"`; n8n can pause before a chosen tool until a person approves ([Claude docs](https://code.claude.com/docs/en/agent-sdk/permissions), [n8n docs](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)) |
| Sequencing tools | Instantly $47 a month ($37.60 on yearly billing); Smartlead $39 a month; lemlist $69 a month ($55 yearly); Outreach and Salesloft not published; 11x from $36,000 a year, billed annually ([groundcontrol](https://lowob.com/research/ground-control/tools/)) |

## Why should the agent draft but never send?

Because the person who presses send owns the consequences. If an agent sends 200 emails with an invented detail in each, that's 200 problems, but if it drafts them and you read each one, you catch the invented detail at draft number one. Under CAN-SPAM you also stay responsible when someone else sends for you, and **lowob** would assume the same for software. So in this design a person sends, and the agent doesn't add any recipient to a sequence. Don't give it a send tool at all.

## Why write from a brief, not from nothing?

A draft with nothing to stand on turns into flattery. The skill needs a prospect brief, or the facts you supply, along with what you offer and one proof point you can back up. Its first line ties to a sourced fact, such as a hire, a launch or a stated priority. If you don't have a proof point, it leaves the proof out rather than inventing one. The brief comes from [the prospect research skill](https://lowob.com/research/agents/ai-prospect-research/), and [lead scoring](https://lowob.com/research/agents/lead-scoring-and-routing/) decides who gets an email at all.

![The agent drafts three variants; a person edits and sends one. Steps: Sourced prospect brief; Write three variants; Add the compliance checklist; A person edits and approves; Email sent by the person.](https://lowob.com/assets/agents/outreach-drafts-with-approval-1.svg)

Brief in, drafts out, person sends.

Text version of this visual

1. Input: Sourced prospect brief
2. Agent step: Write three variants
3. Agent step: Add the compliance checklist
4. Person approves: A person edits and approves
5. Output: Email sent by the person

## What are three variants with three angles?

Each variant takes a different angle and comes with its own three subject lines, under 45 characters. In the sample the angles were the hire (a role that owns missed appointments), the expansion (three new locations) and the owner question (who looks after this while the role is open). The ask is always one low-effort question, such as "Worth a 15-minute look?" or "Who owns this?" The sample drafts ran 61, 54 and 42 words, well under the 90-word cap.

## What does the compliance checklist cover?

It covers US CAN-SPAM, UK PECR and Gmail's bulk sender rules. The one-line checklist the skill puts under each draft is shorter than this table and leaves out the ad disclosure, so check that one yourself.

| Rule set | What the draft needs | Source, read December 20, 2026 |
| --- | --- | --- |
| US CAN-SPAM | Accurate sender and subject, ad disclosure, postal address, working opt-out honored within 10 business days | [FTC](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) |
| UK PECR | Say whether it's a company or a sole trader; companies get identification plus an opt-out; sole traders and partnerships that aren't LLPs or Scottish need consent or soft opt-in | [ICO](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/) |
| Gmail bulk (over 5,000 a day) | SPF, DKIM, DMARC and one-click unsubscribe for marketing mail; spam rate below 0.10%, never 0.30% | [Google](https://support.google.com/a/answer/81126) |

This is general information, not legal advice. It covers the US and UK only, not the EU or other countries, and email law changes.

## Where does a sequencing tool fit?

It comes in after approval and never before. A sequencing tool sends emails on a schedule, and the agent shouldn't be the one loading it. These prices are from groundcontrol on December 20, 2026: Instantly $47 a month ($37.60 on yearly billing), Smartlead $39 a month, lemlist $69 a month ($55 on yearly billing), and 11x from $36,000 a year, billed annually. Outreach and Salesloft don't publish prices. The real cost is the reviewer's time, so count it. See [outreach and sequencing](https://lowob.com/synapse/stack/outreach-and-sequencing/), [Instantly](https://lowob.com/synapse/tools/instantly/) and [lemlist](https://lowob.com/synapse/tools/lemlist/).

![The outreach agent drafts; it has no send tool. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/outreach-drafts-with-approval-2.svg)

The outreach agent drafts; it has no send tool

Text version of this visual

1. Model, used. Claude drafts.
2. Instructions, used. Library skill plus 4 added rules.
3. Skills, used. cold-email-first-draft v1.1.
4. Tools, used. None needed; no send tool.
5. Memory, used. The prospect brief.

## How do you measure replies, not drafts?

Count what happens after a person sends. For replies, divide the number of people who answered by the number of emails sent, and keep a separate count for each of the three angles so you can see which one gets answers. The drafts need their own test, which is five real briefs, counting how many drafts a person would send unchanged. **lowob** hasn't run either one for this page, so don't claim the agent saves time until you have your own numbers. At Quillmoor, a made-up 12-person firm, each of the three salespeople approves their own drafts, and the sales lead spot-checks five a week. At **lowob**, agents draft and a person sends, and there's no automated outreach.

## What goes wrong with AI cold email?

The usual problems are fake familiarity (a line like "Loved your recent post"), invented personal details and false "Re:" subjects. The skill bans all three, and the approval step is there as a backstop. See [what an AI sales agent must never be allowed to do](https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/).

![Drafts are automatic; sending and recipients are a person. What runs alone, what needs a person, and what is never done.](https://lowob.com/assets/agents/outreach-drafts-with-approval-4.svg)

Drafting is automatic, and a person sends.

Text version of this visual

1. Runs alone: Write variants: Text only
2. Runs alone: Add the checklist: Text
3. Needs a person: Edit and approve: Salesperson
4. Needs a person: Send: Salesperson
5. Needs a person: Choose recipients: Sales lead
6. Never: Send or load a sequence: Rule
7. Never: Invent a personal detail: Fake familiarity
8. Rule: Drafts only. Review, edit and send yourself.

## What lowob would do

1. Write your postal address and opt-out wording once, and save them with the skill.
2. Build a proof bank of three to five claims you can back with a source.
3. Run the skill on one real brief and edit all three drafts by hand.
4. Check that no tool in the setup can send. Remove it if there is one.
5. Count after a month how many drafts you sent unchanged.

## Common questions

### Is cold email legal?

In the US, CAN-SPAM allows it with accurate headers, an ad disclosure, a postal address and an opt-out honored within 10 business days (FTC). This is general information, not advice.

### What about the UK?

Companies can be emailed without consent if you identify yourself and offer an opt-out. Sole traders, and partnerships in England, Wales and Northern Ireland that aren't LLPs, need consent or a soft opt-in. The soft opt-in only covers people whose details you got during a sale or a sale negotiation, so it won't help with a cold list, and if you can't tell which kind of business it is, the ICO says to treat it as an individual (ICO). This is general information, not advice.

### Can the agent send the emails?

Not in this design. A person does the sending, so a person is accountable for it.

In this series · **lowob** AGENTS · Module 5: Commercial agents

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to triage your inbox with an agent that drafts but never sends](https://lowob.com/research/agents/inbox-triage/) Commercial agents
- [How to score and route inbound leads with an agent](https://lowob.com/research/agents/lead-scoring-and-routing/) Commercial agents
- [How to research a prospect with an agent](https://lowob.com/research/agents/ai-prospect-research/) Commercial agents
- [How to get a meeting prep brief before every call](https://lowob.com/research/agents/meeting-prep-brief/) Commercial agents
- [How to turn call notes into CRM updates without typing them in](https://lowob.com/research/agents/call-notes-to-crm-updates/) Commercial agents
- [How to keep CRM data clean with an agent](https://lowob.com/research/agents/crm-hygiene-agent/) Commercial agents
- [How to watch competitor pricing pages with an agent](https://lowob.com/research/agents/competitor-pricing-watch/) Commercial agents
- [How to get a weekly ad performance summary from an agent](https://lowob.com/research/agents/ad-performance-summary/) Commercial agents
- [How to turn a campaign brief into ad variants that fit each platform](https://lowob.com/research/agents/campaign-brief-to-ad-variants/) Commercial agents
- [How to triage support tickets and draft replies with an agent](https://lowob.com/research/agents/support-triage-and-reply-drafts/) Commercial agents
- [How to moderate a community and keep an FAQ current with an agent](https://lowob.com/research/agents/community-moderation-and-faq/) Commercial agents
- [How to prepare a QBR and a renewal with an agent](https://lowob.com/research/agents/qbr-and-renewal-prep/) Commercial agents

## Next move

Check that nothing in your outreach setup can send an email without a person, then run the skill on one real prospect and edit the three drafts by hand. If you wouldn't send any of them, bring the brief and the drafts to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-outreach-drafts-with-approval) Starts with a free one-hour consultation.

## Sources

- [FTC, CAN-SPAM compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)
- [ICO, business-to-business marketing](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/)
- [Google, email sender guidelines](https://support.google.com/a/answer/81126)
- [Claude Agent SDK, permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [n8n, human-in-the-loop tools](https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/)
- [groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- Related on **lowob**: [outreach and sequencing](https://lowob.com/synapse/stack/outreach-and-sequencing/), [Instantly](https://lowob.com/synapse/tools/instantly/), [lemlist](https://lowob.com/synapse/tools/lemlist/), [what an AI sales agent must never be allowed to do](https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/), [AI agents in sales](https://lowob.com/research/ai-agents-in-sales-what-they-can-do-now/)

Want an outreach process your team can defend? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

Checked December 20, 2026, with Anthropic's skills article rechecked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to write outreach emails with an agent while a person approves each one. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/outreach-drafts-with-approval/](https://lowob.com/research/agents/outreach-drafts-with-approval/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Named which UK partnerships need consent, explained why the soft opt-in doesn't cover a cold list, and pointed out that the skill's checklist leaves out the ad disclosure.
- December 23, 2026: Added that some UK partnerships also need consent, gave Google's lower 0.10% spam rate target, explained how to count replies, and updated the steps for adding the skill to Claude.
- December 20, 2026: First published.
