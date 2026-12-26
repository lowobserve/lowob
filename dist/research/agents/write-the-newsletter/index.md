# How to write a newsletter from your notes with AI

Source: https://lowob.com/research/agents/write-the-newsletter/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Distribution

> Summary: Copy a skill that drafts your newsletter from rough notes: subject lines, a lead item, short items and one call to action. A person approves and sends.

**To write a newsletter from rough notes, have AI draft three subject lines, a preview line, a lead item, three to five short items and one call to action, then read it, check the links and send it yourself. The skill below does the drafting and stops there. It won't send anything unless you approve that step, and it ends with a checklist of what a person must confirm first.**

**IN SHORT:** Your notes already hold the issue. The skill sorts them into a lead and a few short items, writes honest subject lines and is told to flag anything it had to infer, which leaves you to read, click and send.

## Key facts

| Fact | Detail |
| --- | --- |
| What a skill is | A folder holding a `SKILL.md` file, plus optional folders for scripts and references ([Agent Skills spec](https://agentskills.io/specification)) |
| How to install this one | claude.ai: ZIP the folder and upload it under Plugins, or Customize > Skills on the older menu ([Claude help](https://support.claude.com/en/articles/12512180)). Claude Code: `.claude/skills/<name>/SKILL.md` or `~/.claude/skills/<name>/SKILL.md` ([Claude Code docs](https://code.claude.com/docs/en/skills)). ChatGPT describes skills as reusable workflows ([OpenAI Academy](https://openai.com/academy/skills)); which plans include them is not confirmed as of December 20, 2026 |
| Gmail bulk-sender rules | For senders of more than 5,000 messages a day to Gmail: SPF, DKIM and DMARC set up, one-click unsubscribe on marketing mail, and a spam rate under 0.30%. In force since February 1, 2024 ([Google Workspace help](https://support.google.com/a/answer/81126)) |
| CAN-SPAM | No deceptive subject lines, a postal address in the message, and a clear opt-out honored within 10 business days. Penalties run up to $53,088 per violating email, a figure the FTC adjusts for inflation ([FTC guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)) |
| Telling readers how it was made | Google suggests telling readers how content was created, and asks for a byline where readers would expect one ([Google: AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content), [Google Search Central](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)) |
| Scaled content | Google's spam policy targets many pages made mainly to manipulate rankings. A weekly newsletter isn't that ([Google: spam policies](https://developers.google.com/search/docs/essentials/spam-policies)) |
| Prices (groundcontrol) | Claude: $20 a month, or $17 on annual billing ($200). ChatGPT Go: $8 a month ([Claude](https://lowob.com/synapse/tools/claude/), [ChatGPT](https://lowob.com/cortex/tools/chatgpt/)). beehiiv: free up to 2,500 subscribers, then from $49 a month on yearly billing ([beehiiv](https://lowob.com/synapse/tools/beehiiv/)). Kit: free up to 10,000 subscribers; Creator from $39 a month at 1,000 subscribers, or $390 a year ([Kit](https://lowob.com/synapse/tools/kit/)). Mailchimp: from $13 a month for 500 contacts ([Mailchimp](https://lowob.com/synapse/tools/mailchimp/)). Substack: free to start, then 10% of what you earn from paid subscriptions, plus Stripe's card fees ([Substack](https://substack.com/going-paid), as of November 29, 2026; [groundcontrol tools](https://lowob.com/research/ground-control/tools/)) |
| Cost to run | A chat plan covers drafting. beehiiv, Kit and Mailchimp charge by the size of your list, and Substack takes a share of paid subscriptions |

## Want this? Copy this skill

Your rough notes and links are all this skill needs to draft the weekly newsletter. You get back three subject lines, a preview line, a lead item, three to five short items with a why-it-matters line, and one call to action, and it won't send unless you approve it. It's the [newsletter skill](https://lowob.com/research/ground-control/skills/newsletter-from-notes/) from the **lowob** library, with a "Before it goes out" check added at the end for sender rules.

```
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
```

## Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `newsletter-from-notes`, ZIP the folder, and upload it under Plugins (Add, then "Upload plugin"), or at Customize > Skills > + > Create skill > "Upload a skill" if your sidebar still shows that. This needs code execution turned on. Menu names move, so check Claude's current help article.
- **Claude Code:** save it to `.claude/skills/newsletter-from-notes/SKILL.md` in a project, or `~/.claude/skills/newsletter-from-notes/SKILL.md` for every project. Then type `/newsletter-from-notes`.
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered. **lowob** hasn't confirmed which ChatGPT plans include skills as of December 20, 2026, so check OpenAI's [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) article.
- **First message:** Paste your notes and links, then: "Draft this week's issue for [audience]."

## What you should see

The sample below uses made-up notes for a booking app, so the dates and features aren't real. **lowob** ran the skill text exactly as written on December 20, 2026. The lead came out at about 43 words when the skill asks for at least 80, and two of the short items came in under 30, so check lengths. Expect your own output to differ in wording.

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

There are two details here to copy. It left a visible [link needed] instead of inventing a job-post URL, and it flagged that the notes don't say whether support is closed. It also added gym details and "nothing changes for you this year", which the notes don't say, without a [check] tag, so that's something to read for.

![A real before and after for this skill.](https://lowob.com/assets/agents/write-the-newsletter-3.svg)

From rough notes to a draft issue

Text version of this visual

1. Before (Notes): Raw notes: five bullet points and two links.
2. After (Draft issue): Three subject lines, a preview line, a lead item, short items with why-it-matters and one call to action.
3. Change: Turned notes into items
4. Change: Added a why-it-matters line
5. Change: Added one call to action

## Make it yours

1. Add your fixed sections (a sign-off, a footer line, a 'from the team' note) to Step 2.
2. Set your subject-line length to match your email tool's preview width.
3. If you use Klaviyo, beehiiv or HubSpot, keep the skill on drafting and paste the result in yourself, so the approval step stays with you.
4. The `description`: add the trigger words your team actually types, so the skill loads when it should.

## When it goes wrong

The usual failure is clickbait subject lines, and you can fix that with one added line: "Subject lines describe the lead honestly." Another is invented details about a feature. Ask for the source note behind each sentence, and delete any sentence that doesn't have one.

## What goes in each issue?

Each issue has six blocks, and every block has its own job.

| Block | Job | Length |
| --- | --- | --- |
| Subject line | Say what's inside | Under 50 characters, three options |
| Preview line | Add to the subject, not repeat it | Under 90 characters |
| Lead | What happened, why it matters, what to do | 80 to 150 words |
| Short items | The rest, each with a "Why it matters" line | 30 to 60 words each, three to five |
| Call to action | One next step | One |
| Footer | Unsubscribe and address | Required |

The lengths are the skill's rules of thumb, not platform rules.

![The skill drafts the issue; you check and send](https://lowob.com/assets/agents/write-the-newsletter-1.svg)

The skill drafts the issue; you check and send

Text version of this visual

1. Input: Notes and links
2. Agent step: Draft subject lines and preview
3. Agent step: Draft lead and short items
4. Agent step: Add one call to action
5. Person approves: You read, check links, send
6. Output: Newsletter sent

## How do you write subject lines that aren't clickbait?

Ask for three options: one plain, one curious, and one with a number if the notes have one. Then go with the plain one more often, even when it doesn't feel as exciting. CAN-SPAM bars deceptive subject lines, and the skill's own rule is to match the subject to the content. In the sample, "Waitlists now fill themselves" described the lead exactly.

## How do you turn rough notes into items?

You start by sorting them. One note becomes the lead, three to five become short items, and the rest get dropped, with a reason. In the sample, five notes became a lead and four items, and nothing was dropped. Each item starts with a bold lead-in and ends with a "Why it matters" line, which forces it to make a point.

## How do you keep the facts straight?

The skill is told to use only the facts in your notes. Links stay exactly as given, a missing link becomes [link needed], and anything it inferred should get a [check] tag, though the sample shows it can miss some. At Quillmoor, **lowob**'s made-up 12-person company, the marketing lead drops Friday notes and links into the skill and sends a customer update on Monday, after reading it.

![The five parts of this agent and which ones it uses.](https://lowob.com/assets/agents/write-the-newsletter-2.svg)

The five parts of this agent

Text version of this visual

1. Model, used. A chat model drafts.
2. Instructions, used. Audience and tone.
3. Skills, used. newsletter-from-notes
4. Tools, not used
5. Memory, used. Last issue's text, for continuity (optional).

## What must you check before sending?

There are two sets of rules to check, Gmail's and CAN-SPAM, and the skill's last block reminds you of both. This is general information and not legal advice.

| Rule | Source says | Your check |
| --- | --- | --- |
| Authentication | Gmail's bulk-sender rules ask for SPF, DKIM and DMARC at over 5,000 messages a day | Sender is authenticated |
| Unsubscribe | One-click unsubscribe on marketing mail | Your email platform supports one-click, and the footer link works |
| Subject line | CAN-SPAM: no deceptive subject lines | Subject matches the content |
| Address and opt-out | CAN-SPAM: postal address; opt-outs honored within 10 business days | Address is in the footer |
| Spam rate | Gmail: under 0.30% | Watch it after each send |

Penalties under CAN-SPAM run up to $53,088 per violating email, according to the FTC. Read the primary pages linked above, and ask a lawyer for anything specific to you.

## Which platform should you use?

If the newsletter is the product, start with beehiiv, which is **lowob**'s pick for newsletters because growth tools and an ad network come built in. If you mostly want a long free start, Kit is free up to 10,000 subscribers, though that plan leaves out visual automations. **lowob** hasn't tested the platforms against each other, and the drafts work for any of them because you paste the result in yourself.

If you plan to charge readers, compare the fees before you pick. Substack takes 10% of paid subscriptions, while beehiiv takes 0% but needs a paid plan, from $49 a month on yearly billing. So at beehiiv's starting price the two cost the same when you bring in $490 a month, which is 98 readers paying $5. Below that Substack is cheaper, and above it beehiiv is. A bigger list moves the line: at 10,000 subscribers beehiiv Lite is $119 a month, so you'd need $1,190 a month in subscriptions to break even. Card fees come on top with either one.

The full comparison is on the [email lifecycle and newsletters stack](https://lowob.com/synapse/stack/email-lifecycle-and-newsletters/). For benchmarks, see [newsletter benchmarks 2026](https://lowob.com/research/newsletter-benchmarks-2026/) and [owned channels and email content](https://lowob.com/research/owned-channels-email-content/).

## How do you measure an issue?

Pick one number per issue before you send, such as clicks on the call to action, and compare issues over a month. **lowob** hasn't gathered four weeks of its own results for this piece, so it makes no claim about time saved.

## Where does a person step in?

A person reads the issue, clicks every link and sends it. The skill won't send or schedule unless you approve that exact step in the chat, and **lowob** would keep that step for yourself. Pair it with the sibling piece on [turning one article into five posts](https://lowob.com/research/agents/repurpose-one-article-into-five-posts/).

![What the agent does alone, what a person approves, and what it never does.](https://lowob.com/assets/agents/write-the-newsletter-4.svg)

The skill drafts; a person sends

Text version of this visual

1. Runs alone: Draft the issue: Drafts only
2. Needs a person: Send or schedule: Account owner
3. Needs a person: Check links: Editor
4. Never: Send on its own: Reaches subscribers
5. Rule: No send without a person.

## What lowob would do

1. Keep one running notes file through the week: ideas, links, dates.
2. On send day, paste it in and run the skill.
3. Click every link and clear every [check] and [link needed] tag.
4. Run the "Before it goes out" list: authentication, one-click unsubscribe, subject matches content, address in footer.
5. Choose the segment and the send time, and send it yourself.

If you'd like a weekly newsletter routine your team can run, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### Can AI send my newsletter?

It can with automation, but this skill stops at the draft unless you approve a send, and **lowob** would leave the sending to a person.

### What are Gmail's bulk-sender rules?

For senders of more than 5,000 messages a day to Gmail: SPF, DKIM and DMARC, one-click unsubscribe on marketing mail, and a spam rate under 0.30% (Google advises under 0.10%). There are also technical rules on DNS, TLS, message format and the From address.

### What does CAN-SPAM require?

No deceptive subject lines, a postal address, and a clear opt-out honored within 10 business days. This is general information, not legal advice.

### Which tool?

beehiiv is **lowob**'s pick if the newsletter is your product, and it's free up to 2,500 subscribers. Kit is free up to 10,000, so it's the longer free start. **lowob** hasn't tested them against each other. The [newsletter stack page](https://lowob.com/synapse/stack/email-lifecycle-and-newsletters/) covers both.

In this series · **lowob** AGENTS · Module 2: Content skills

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to humanize AI drafts without changing the facts](https://lowob.com/research/agents/humanize-ai-drafts/) Content skills
- [How to make AI write in your brand voice (voice card + skill)](https://lowob.com/research/agents/write-in-your-brand-voice/) Content skills
- [How to research with AI and get citations you can check](https://lowob.com/research/agents/research-with-citations/) Content skills
- [How to write a content brief with AI (copy this skill)](https://lowob.com/research/agents/write-a-content-brief/) Content skills
- [How to outline an article from search data (copy this skill)](https://lowob.com/research/agents/outline-from-search-data/) Content skills
- [How to draft long-form content with AI, one section at a time](https://lowob.com/research/agents/draft-long-form-in-sections/) Content skills
- [How to tighten a draft with AI (and keep every fact)](https://lowob.com/research/agents/edit-and-tighten-a-draft/) Content skills
- [How to fact-check an AI draft against your sources](https://lowob.com/research/agents/fact-check-a-draft-against-sources/) Content skills
- [How to turn one article into five social posts with AI](https://lowob.com/research/agents/repurpose-one-article-into-five-posts/) Content skills
- [How to write video and podcast scripts from your articles with AI](https://lowob.com/research/agents/write-video-and-podcast-scripts/) Content skills
- [How to make charts from a draft with AI (without inventing data)](https://lowob.com/research/agents/make-charts-and-visuals-from-a-draft/) Content skills

## Next move

Keep one notes file open all week and drop in links, dates and ideas as they come up, then run the skill on it the day you send. If you haven't picked a platform yet, bring your subscriber count to a call, since that's a big part of what you'd pay.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-write-the-newsletter) Starts with a free one-hour consultation.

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
- [**lowob**: Claude](https://lowob.com/synapse/tools/claude/)
- [**lowob**: ChatGPT](https://lowob.com/cortex/tools/chatgpt/)
- [**lowob**: beehiiv](https://lowob.com/synapse/tools/beehiiv/)
- [**lowob**: Kit](https://lowob.com/synapse/tools/kit/)
- [**lowob**: Mailchimp](https://lowob.com/synapse/tools/mailchimp/)
- [**lowob**: groundcontrol tools](https://lowob.com/research/ground-control/tools/)
- [**lowob**: email lifecycle and newsletters stack](https://lowob.com/synapse/stack/email-lifecycle-and-newsletters/)
- [**lowob**: newsletter benchmarks 2026](https://lowob.com/research/newsletter-benchmarks-2026/)
- [**lowob**: owned channels and email content](https://lowob.com/research/owned-channels-email-content/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to write a newsletter from your notes with AI. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/write-the-newsletter/](https://lowob.com/research/agents/write-the-newsletter/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added Substack's 10% fee, lowob's platform pick, and the point where beehiiv costs less than Substack.
- December 23, 2026: Corrected when the skill can send, added beehiiv's free plan, and updated where Claude's skill upload sits.
- December 20, 2026: First published.
