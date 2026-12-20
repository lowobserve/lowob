# How to write a newsletter from your notes with AI

Source: https://lowob.com/research/agents/write-the-newsletter/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Distribution

> Summary: Copy a skill that drafts your newsletter from rough notes: subject lines, a lead item, short items and one call to action. A person approves and sends.

<section id="answer">

**To write a newsletter from rough notes, have AI draft three subject lines, a preview line, a lead item, three to five short items and one call to action, then read it, check the links and send it yourself. It does the drafting below and stops there. It never sends, and it ends with a checklist of what a person must confirm first.**

</section>

**IN SHORT:** Your notes already hold the issue. The skill sorts them into a lead and a few short items, writes honest subject lines, and flags anything it had to infer, so your job is to read, click and send.

## Key facts

| Fact | Detail |
|---|---|
| What a skill is | A folder holding a `SKILL.md` file, plus optional folders for scripts and references ([Agent Skills spec](https://agentskills.io/specification)) |
| How to install this one | claude.ai: ZIP the folder and upload it under Customize > Skills ([Claude help](https://support.claude.com/en/articles/12512180)). Claude Code: `.claude/skills/<name>/SKILL.md` or `~/.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)). ChatGPT describes skills as reusable workflows ([OpenAI Academy](https://openai.com/academy/skills)); which plans include them is not confirmed as of December 20, 2026 |
| Gmail bulk-sender rules | For senders of more than 5,000 messages a day to Gmail: SPF, DKIM and DMARC set up, one-click unsubscribe on marketing mail, and a spam rate under 0.30%. In force since February 1, 2024 ([Google Workspace help](https://support.google.com/a/answer/81126)) |
| CAN-SPAM | No deceptive subject lines, a postal address in the message, and a clear opt-out honored within 10 business days. Penalties run up to $53,088 per violating email, a figure the FTC adjusts for inflation ([FTC guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)) |
| Telling readers how it was made | Google suggests telling readers how content was created, and asks for a byline where readers would expect one ([Google: AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content), [Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| Scaled content | Google's spam policy targets many pages made mainly to manipulate rankings. A weekly newsletter isn't that ([Google: spam policies](https://developers.google.com/search/docs/essentials/spam-policies)) |
| Prices (groundcontrol) | Claude: $20 a month, or $17 on annual billing ($200). ChatGPT: $8 a month ([Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)). beehiiv: from $49 a month on yearly billing ([beehiiv](https://lowob.com/synapse/tools/beehiiv/)). Kit: from $39 a month at 1,000 subscribers, or $390 a year ([Kit](https://lowob.com/synapse/tools/kit/)). Mailchimp: from $13 a month for 500 contacts ([Mailchimp](https://lowob.com/synapse/tools/mailchimp/)). Substack: pay as you go ([groundcontrol directory](https://lowob.com/research/ground-control/directory/)) |
| Cost to run | A chat plan covers drafting. Email platforms charge by subscriber count |

## Want this? Copy this skill

Want your weekly newsletter drafted from rough notes and links? Copy this skill. It returns three subject lines, a preview line, a lead item, three to five short items with a why-it-matters line, and one call to action. It never sends. It's groundcontrol skill 08, with a "Before it goes out" check added at the end for sender rules.

````markdown
---
name: newsletter-from-notes
description: "Drafts an email newsletter issue from rough notes and links: three subject line options, a preview line, a lead item, three to five short items with why-it-matters lines, and one call to action. Never sends; a person approves before any send or scheduling. Use for weekly roundups, customer updates, community digests and founder letters."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
  source: https://lowob.com/research/ground-control/skills/newsletter-from-notes/
---
# Write a newsletter from rough notes

## Step 1: Sort the notes
Group the notes into: one lead item (the thing readers most need), three to five short items, and anything to drop. Say what you dropped and why.

## Step 2: Draft
- **Subject lines:** three options under 50 characters. One plain, one curious, one with a number if the notes have one.
- **Preview line:** under 90 characters, adds to the subject instead of repeating it.
- **Lead:** 80 to 150 words. What happened, why it matters to this reader, what to do.
- **Short items:** 30 to 60 words each. Bold the first few words. End each with "Why it matters:" in one line.
- **One call to action** at the end. Just one.
- Keep links exactly as given. If a note has no link and needs one, put `[link needed]`.
- Use only facts in the notes. Mark anything you inferred with `[check]`.

## Step 3: Approval
End with a checklist for the human sender: links clicked, `[check]` items confirmed, audience segment chosen, send time chosen. Do not send, schedule or load the issue into an email tool unless the user approves that specific action in this conversation.
## Before it goes out
Remind the person to check: the sender is authenticated, marketing mail has a working one-click unsubscribe, the subject line matches the content, and a postal address is in the footer. A person sends.
````

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `newsletter-from-notes`, ZIP the folder, and upload it at Customize > Skills > + > "Upload a skill". This needs code execution turned on. Menu names move, so check Claude's current help article.
- **Claude Code:** save it to `.claude/skills/newsletter-from-notes/SKILL.md` in a project, or `~/.claude/skills/newsletter-from-notes/SKILL.md` for every project. Then type `/newsletter-from-notes`.
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** Paste your notes and links, then: "Draft this week's issue for [audience]."

## What you should see

Tested by **lowob** on December 20, 2026, by following the skill text exactly on the sample below. The notes are made up, for a booking app, so the dates and features aren't real. Your output will differ in wording.

*Input / before:*
> - booking app update: waitlists now auto-fill when someone cancels. shipped tuesday. link: example.com/waitlists
> - reminder: price change for annual plans jan 15, current customers locked in until renewal
> - blog: 5 ways to cut no-shows (example.com/no-shows)
> - we're hiring a support person, remote
> - office closed dec 24-26

*Output / after:*
> Subject options
> 1. Waitlists now fill themselves
> 2. The cancellation you'll never notice
> 3. 5 ways to cut no-shows, plus a new feature
>
> Preview line: Plus: what the January price change means for you.
>
> LEAD: Waitlists now fill themselves
> When a member cancels a class, the next person on the waitlist now gets the spot automatically. No texts, no manual shuffling at the front desk. It went live on Tuesday, so it's already working in your account. Here's how it works: example.com/waitlists
>
> **Annual plan pricing changes January 15.** If you're a current customer, your price stays the same until your renewal date.
> Why it matters: nothing changes for you this year; new annual plans after January 15 use the new price.
>
> **5 ways to cut no-shows.** Our latest guide covers simple fixes you can try this week. example.com/no-shows
> Why it matters: every no-show is a spot someone on the waitlist could have taken.
>
> **We're hiring.** We're looking for a remote support person. [link needed]
> Why it matters: know someone great at helping gym owners? Send them our way.
>
> **Holiday hours.** Our office is closed December 24 to 26.
> Why it matters: plan any account changes before or after those dates.
>
> See how waitlists work: example.com/waitlists
>
> Dropped: nothing.
>
> Before sending
> - Click both links.
> - [link needed] for the job post.
> - Confirm support coverage on December 24 to 26 (the notes say the office is closed; they don't say whether support is).
> - Pick the segment and send time.

Two details to copy. It left a visible [link needed] instead of inventing a job-post URL, and it flagged that the notes say the office is closed but not whether support is.

Visual: From rough notes to a draft issue

1. Before (Notes): Raw notes: three bullet points and two links.
2. After (Draft issue): Three subject lines, a preview line, a lead item, short items with why-it-matters and one call to action.
3. Change: Turned notes into items
4. Change: Added a why-it-matters line
5. Change: Added one call to action

## Make it yours

1. Add your fixed sections (a sign-off, a footer line, a 'from the team' note) to Step 2.
2. Set your subject-line length to match your email tool's preview width.
3. If you use Klaviyo, beehiiv or HubSpot, keep the skill on drafting and paste the result in yourself; the approval step stays with you.
4. The `description`: add the trigger words your team actually types, so the skill loads when it should.

## When it goes wrong

The usual failure is clickbait subject lines. The one-line fix is to add: "Subject lines describe the lead honestly." A second failure is invented details about a feature. Ask for each sentence's source note and delete anything without one.

## What goes in each issue?

Six blocks, each with one job.

| Block | Job | Length |
|---|---|---|
| Subject line | Say what's inside | Under 50 characters, three options |
| Preview line | Add to the subject, not repeat it | Under 90 characters |
| Lead | What happened, why it matters, what to do | 80 to 150 words |
| Short items | The rest, each with a "Why it matters" line | 30 to 60 words each, three to five |
| Call to action | One next step | One |
| Footer | Unsubscribe and address | Required |

The lengths are the skill's rules of thumb, not platform rules.

Visual: The skill drafts the issue; you check and send

1. Input: Notes and links
2. Agent step: Draft subject lines and preview
3. Agent step: Draft lead and short items
4. Agent step: Add one call to action
5. Person approves: You read, check links, send
6. Output: Newsletter sent

## How do you write subject lines that aren't clickbait?

Ask for three options: one plain, one curious, one with a number if the notes have one. Then pick the plain one more often than feels exciting. CAN-SPAM bars deceptive subject lines, and the skill's own rule is to match the subject to the content. In the sample, "Waitlists now fill themselves" described the lead exactly.

## How do you turn rough notes into items?

Sort first. One note becomes the lead, three to five become short items, and the rest get dropped, with a reason. In the sample, five notes became a lead and four items, and nothing was dropped. Each item starts with a bold lead-in and ends with a "Why it matters" line, which forces a point.

## How do you keep the facts straight?

Only facts in your notes go in. Links stay exactly as given, a missing link becomes [link needed], and anything it inferred gets a [check] tag. At Quillmoor, **lowob**'s made-up 12-person company, the marketing lead drops Friday notes and links into the skill and sends a customer update on Monday, after reading it.

Visual: The five parts of this agent

1. Model, used. A chat model drafts.
2. Instructions, used. Audience and tone.
3. Skills, used. newsletter-from-notes
4. Tools, not used
5. Memory, used. Last issue's text, for continuity (optional).

## What must you check before sending?

This is the part most automation recipes skip. Two sets of rules apply, and the skill's last block reminds you of both. General information, not legal advice.

| Rule | Source says | Your check |
|---|---|---|
| Authentication | Gmail's bulk-sender rules ask for SPF, DKIM and DMARC at over 5,000 messages a day | Sender is authenticated |
| Unsubscribe | One-click unsubscribe on marketing mail | Link works in one click |
| Subject line | CAN-SPAM: no deceptive subject lines | Subject matches the content |
| Address and opt-out | CAN-SPAM: postal address; opt-outs honored within 10 business days | Address is in the footer |
| Spam rate | Gmail: under 0.30% | Watch it after each send |

Penalties under CAN-SPAM run up to $53,088 per violating email, according to the FTC. Read the primary pages linked above, and ask a lawyer for anything specific to you.

## Which platform should you use?

Drafts work for any of them, and you paste the result into your platform. **lowob** hasn't tested the platforms against each other, so no best one is named. Prices for beehiiv, Kit, Mailchimp and Substack are in the table above, and the comparison lives on the [email lifecycle and newsletters stack](https://lowob.com/synapse/stack/email-lifecycle-and-newsletters/). For benchmarks, see [newsletter benchmarks 2026](https://lowob.com/research/newsletter-benchmarks-2026/) and [owned channels and email content](https://lowob.com/research/owned-channels-email-content/).

## How do you measure an issue?

Pick one number per issue before you send, such as clicks on the call to action, and compare issues over a month. **lowob** hasn't gathered four weeks of its own results for this piece, so **lowob** makes no claim about time saved.

## Where does a person step in?

A person reads the issue, clicks every link and sends it. The skill never sends or schedules. Pair it with the sibling piece on [turning one article into five posts](https://lowob.com/research/agents/repurpose-one-article-into-five-posts/).

Visual: The skill drafts; a person sends

1. Runs alone: Draft the issue: Drafts only
2. Needs a person: Send or schedule: Account owner
3. Needs a person: Check links: Editor
4. Never: Send on its own: Reaches subscribers
5. Rule: No send without a person.

## What we'd do

1. Keep one running notes file through the week: ideas, links, dates.
2. On send day, paste it in and run the skill.
3. Click every link and clear every [check] and [link needed] tag.
4. Run the "Before it goes out" list: authentication, one-click unsubscribe, subject matches content, address in footer.
5. Choose the segment and the send time, and send it yourself.

If you'd like a weekly newsletter routine your team can run, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### Can AI send my newsletter?

It can with automation, but this skill stops at the draft. A person approves and sends.

### What are Gmail's bulk-sender rules?

For senders of more than 5,000 messages a day to Gmail: SPF, DKIM and DMARC, one-click unsubscribe on marketing mail, and a spam rate under 0.30%.

### What does CAN-SPAM require?

No deceptive subject lines, a postal address, and a clear opt-out honored within 10 business days. This is general information, not legal advice.

### Which tool?

See the newsletter stack page for current prices.

## Sources

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: upload a skill](https://support.claude.com/en/articles/12512180)
- [Claude Code docs: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- [Google Workspace help: email sender guidelines](https://support.google.com/a/answer/81126)
- [FTC: CAN-SPAM compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)
- [Google: using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- [Google: creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [lowob: Claude](https://lowob.com/synapse/tools/claude/)
- [lowob: ChatGPT](https://lowob.com/cortex/tools/chatgpt/)
- [lowob: beehiiv](https://lowob.com/synapse/tools/beehiiv/)
- [lowob: Kit](https://lowob.com/synapse/tools/kit/)
- [lowob: Mailchimp](https://lowob.com/synapse/tools/mailchimp/)
- [lowob: groundcontrol directory](https://lowob.com/research/ground-control/directory/)
- [lowob: email lifecycle and newsletters stack](https://lowob.com/synapse/stack/email-lifecycle-and-newsletters/)
- [lowob: newsletter benchmarks 2026](https://lowob.com/research/newsletter-benchmarks-2026/)
- [lowob: owned channels and email content](https://lowob.com/research/owned-channels-email-content/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [The Channels Nobody Can Take Away From You Are the Ones You Keep Neglecting.](https://lowob.com/research/owned-channels-email-content/)
- [Newsletter Benchmarks for 2027 Planning: Open Rates, Click Rates, Paid Conversion and Sponsor Prices](https://lowob.com/research/newsletter-benchmarks-2026/)
- [The Best Email Marketing and Newsletter Platforms for 2027](https://lowob.com/synapse/stack/email-lifecycle-and-newsletters/)
- [beehiiv Review (2027)](https://lowob.com/synapse/tools/beehiiv/)
- [Kit Review (2027)](https://lowob.com/synapse/tools/kit/)
- [Mailchimp Review (2027)](https://lowob.com/synapse/tools/mailchimp/)
