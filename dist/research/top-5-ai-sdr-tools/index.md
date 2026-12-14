# Top 5 AI SDR Tools in 2027, Ranked by What They Actually Send

Source: https://lowob.com/research/top-5-ai-sdr-tools/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-13
Function: Revenue

> Summary: Five AI SDR tools ranked on approval gates, deliverability controls and pricing, from vendor docs as of November 2026. With a scoring rubric and red flags.

<section id="answer">

**The best AI SDR tools in 2027 are the ones that let you hold every message for approval, cap daily sends and check addresses before sending.** On vendor documentation, HubSpot's prospecting agent ranks first, then Artisan, Reply.io's Jason AI, AiSDR and Salesforce Agentforce SDR. Most of the gap between them is in controls. Writing quality is close.

</section>

**IN SHORT:** An AI SDR (software that researches prospects, writes outreach and handles replies) is only as good as the email that leaves your domain. This review is based on vendor documentation and public pricing as of November 2026. The tools were not tested hands-on.

## Key facts

| | |
|---|---|
| Tools ranked | 5 (plus 3 considered and left out) |
| Basis | Vendor pricing and help pages, checked November 28, 2026 |
| Tools with a documented "approve before send" mode | 4 of 5 (HubSpot, Artisan, Reply.io, AiSDR for replies) |
| Cheapest public price per contact | Reply.io Jason AI, $500 a month for 1,000 active contacts (about $0.50 each); HubSpot prospecting agent, 100 credits per lead (about $1.00) |
| AiSDR pay-as-you-go price | $1.50 per person prospected, no monthly fee |
| Google spam-rate guidance | Below 0.10%, never 0.30% or higher |
| Bulk sender threshold (Gmail, Outlook.com) | More than 5,000 messages a day |
| CAN-SPAM opt-out deadline | 10 business days, B2B email included |

![Four levels of AI SDR autonomy, from drafts only, to approving the first touch, to approving every message, to full auto-send. lowob recommends starting at 'approve every message' and moving down only when edit rates are low.](https://lowob.com/research/top-5-ai-sdr-tools/lowob-sdr-approval-ladder.svg)

## How were they scored?

The scoring covers what each vendor documents about what leaves your mailbox, because that's where AI SDRs go wrong. Each tool gets a **lowob** score out of 5, from five weighted criteria:

| Criterion | Weight | What earns a high score |
|---|---|---|
| Approval gates | 30% | Every message can be held for a person; you can approve the first touch only, or all steps; bulk approve and edit |
| Deliverability controls | 25% | Daily caps, bounce checks before send, separate sending domains or mailboxes, warmup, send windows |
| Pricing transparency | 15% | A public price per contact or action you can budget against |
| Reply handling | 15% | Clear rules for objections, opt-outs and handing off to a person |
| Auditability | 15% | You can see scheduled messages, cancel them, and review logs of what the agent did |

If a feature isn't in the vendor's own docs, it scored as absent. That's deliberately harsh: if you can't read how it works before you buy, you'll find out after.

To score your own shortlist on the same five criteria and weights, download the free [AI SDR scoring rubric](https://lowob.com/research/ai-sdr-scoring-rubric/) ([CSV](https://lowob.com/data/kits/ai-sdr-scoring-rubric.csv)), which also carries the two-week trial below.

## Which AI SDR tools made the top 5?

### 1. HubSpot prospecting agent: lowob score 4.3 / 5

**Best for:** teams already on HubSpot who want an agent inside the CRM they trust.

HubSpot documents two clear modes. In "Review emails," you approve each message before it sends. In "Send without review," the agent sends on its own within your outreach settings. You steer it with plays (a target segment, persona, signals and outreach rules), and each play has a daily limit on new contact suggestions. In adaptive mode you also set a maximum number of emails and a minimum number of days between them, and HubSpot says the agent follows these whatever your custom instructions say. You can also set a send window and business-days-only sending.

Pricing is the most transparent here. The agent uses 100 HubSpot Credits per lead, and a 1,000-credit pack costs $10, so about $1.00 per lead. Professional suites include 5,000 credits and Enterprise 10,000.

**Watch out for:** credits are charged per lead written for, so a loose play burns credits on people you'd never have chosen.

### 2. Artisan (Ava): lowob score 4.0 / 5

**Best for:** a standalone outbound team that wants tight sending controls and doesn't live in HubSpot.

Artisan's help docs describe a "Require approval before sending" switch per campaign. When it's on, drafts wait in an "Outbound to approve" queue where you can approve or regenerate them with instructions. When it's off, Ava writes, schedules and sends, and you can still see upcoming messages under Scheduled and cancel any of them.

Deliverability controls are the strongest of the standalone tools: a maximum number of new prospects per day, a bounce test before sending that skips risky addresses (at a small credit cost per address), and a choice between primary mailboxes on your company domain and secondary mailboxes on a separate domain. Channels are email, LinkedIn, paid ads and a dialer.

**Watch out for:** no public price; every plan says "Talk to sales."

### 3. Reply.io (Jason AI): lowob score 3.8 / 5

**Best for:** teams that want approval on the first touch and automated follow-ups.

Reply.io's approval mode is the most granular of the group. Jason AI puts each message on a Pending approvals page, and nothing sends until you approve it. You choose whether approval covers all steps or only first steps, so the opener gets a human and follow-ups send on schedule. You can approve in bulk, edit, regenerate or delete.

On deliverability, paid plans include email warmup through mailtoaster.ai at no charge, with more mailboxes per user on higher tiers (1 on Starter, 5 on Professional, 15 on Ultimate).

**Watch out for:** Jason AI is priced by active contacts a month: $500 for 1,000 on monthly billing and $400 on annual billing (checked December 13, 2026). The pricing page also shows a second, unexplained set of prices, so get the quote in writing.

### 4. AiSDR: lowob score 3.6 / 5

**Best for:** small teams that want to pay per contact with no subscription.

AiSDR has the clearest entry price: $1.50 per person prospected, no monthly fee, charged daily, stop anytime. Team plans for 1,000+ contacts a month are priced on a call. Add-ons include a warmed-up mailbox at $33 and a fully managed service at USD 2,500 a month.

Deliverability features on the pricing page include mailbox and domain setup, background warmup on connected inboxes, bounce checks (including catch-all addresses) before sending, domain health tracking and inbox rotation.

**Watch out for:** weaker approval on first touches. You review the audience and sample messages before launch, and replies can run in co-pilot mode. Per-message approval of openers is documented only for the managed service.

### 5. Salesforce Agentforce SDR: lowob score 3.3 / 5

**Best for:** Salesforce-first organizations that want the agent on the same data and governance as the rest of the CRM.

The Agentforce SDR agent runs on three topics: Send Outreach, Respond to Prospect and Manage Opt-Out. Trailhead shows you can preview generated drafts, edit the prompt template, and turn on enhanced event logs to review what the agent did.

Pricing is public but indirect. Flex Credits cost $0.005 each, and Salesforce's examples show 20 credits per action, which works out to about $0.10 per action. The Agentforce Sales add-on is $150 per user per month (checked December 13, 2026). Unused Flex Credits don't roll over.

**Watch out for:** Trailhead doesn't describe an approval queue before sends, and cost per prospect depends on how many actions each takes. Ask for both before you sign.

## How do the five compare?

| Tool | Pricing model (public) | Channels | Approval gate | Deliverability controls | lowob score |
|---|---|---|---|---|---|
| HubSpot prospecting agent | Credits: 100 per lead, about $1.00; needs a HubSpot plan | Email; multichannel sequences | Yes: review every email, or send without review | Daily suggestion limit per play, max emails, min days between, send window, business days only | 4.3 |
| Artisan (Ava) | Not public ("Talk to sales") | Email, LinkedIn, ads, dialer | Yes: per-campaign switch; cancel scheduled sends | Max new prospects per day, bounce test, primary vs secondary mailboxes | 4.0 |
| Reply.io (Jason AI) | Jason AI from $500/mo for 1,000 contacts ($400 annual) | Email, LinkedIn, calls | Yes: all steps or first steps only; bulk approve | Free warmup, mailboxes per user by tier | 3.8 |
| AiSDR | $1.50 per person (pay as you go); team plans on a call | Email, LinkedIn, voice notes, video, calls | Partial: pre-launch review; co-pilot for replies | Warmup, bounce and catch-all checks, inbox rotation, domain health | 3.6 |
| Agentforce SDR | Flex Credits, about $0.10 per action; or $150/user/mo add-on | Email | Not documented; draft preview in testing | Opt-out topic; event logs | 3.3 |

## Which tools were left out, and why?

- **11x (Alice):** wide channel list (email, social, voice, SMS, WhatsApp), and no documented approval queue. 11x now publishes a price: the Alice Growth plan starts at $36,000 a year, billed annually, for up to 5 end users and 2,000 new prospects a month (checked December 13, 2026). TechCrunch reported in March 2025 that some logos on its site were companies that said they weren't customers; 11x called remaining mentions human error.
- **Regie.ai:** credit-based, with a free plan and Pro from $41 a month billed annually, with address verification and throttling. No documented approval step.
- **Apollo:** its pricing page mentions agents but doesn't explain how they send or whether you approve them.

## What do good and bad AI SDR emails look like?

Illustrative examples written for this page, separate from any tool's output.

**Bad (illustrative):**

> Hi Dana, I saw that Acme is growing fast and doing amazing things in the fintech space. I'd love to show you how we help companies like yours unlock growth. Do you have 15 minutes this week?

Nothing is specific and the ask is generic. If trial drafts look like this, it's mail merge with a model on top.

**Good (illustrative):**

> Hi Dana, your team posted three payments operations roles in the last month, all mentioning reconciliation. When teams hire for that, the backlog usually sits in manual matching. We cut that work for a lender your size. Worth a 15-minute look, or should I talk to someone else?

It names a checkable signal, makes one claim and offers an easy way out. Test every draft: could a person verify the opener in a minute?

## What are the red flags in an AI SDR demo?

- **No approval mode, or approval only "during onboarding."** You want it as a permanent per-campaign setting.
- **"We handle deliverability" with no numbers.** Ask for daily caps per mailbox, warmup length and bounce checks.
- **Sending from your main domain by default.** Google tells senders above 5,000 messages a day to keep spam complaints under 0.10% and never reach 0.30%. Yahoo sets the same 0.3% ceiling and wants unsubscribes honored within 2 days, and since May 5, 2025 Outlook.com rejects mail from high-volume domains that fail SPF, DKIM or DMARC. A cold campaign that breaks those rules can drag down your invoices and support email too.
- **Opt-outs that don't sync back to your CRM.** CAN-SPAM requires honoring opt-outs within 10 business days and makes no exception for B2B email. Penalties run up to $53,088 per email.
- **Logos you can't verify.** Call two customers your size.

## How to test one

Run a two-week trial on one segment of 200 contacts, with approval on for every message.

1. **Edit rate:** the share of drafts a person changed. Under 20% by week two is a good sign.
2. **Factual errors:** any wrong fact about a prospect in a sample of 50 blocks auto-send.
3. **Deliverability:** spam complaint rate in Postmaster Tools and bounce rate per mailbox.
4. **Replies:** positive, negative and unsubscribe, against your human-written sequence.
5. **Cost per contact:** total spend, including mailboxes and seats, divided by contacts reached.

**Worked example (illustrative):** 500 new contacts a month. HubSpot: 50,000 credits, about $500, before included credits. AiSDR pay as you go: $750, plus mailboxes. Agentforce: if each prospect took three actions (an assumption), 1,500 actions is about $150, plus licenses.

## What **lowob** would do

1. Check SPF, DKIM and DMARC on a separate outbound domain, and your spam rate in Postmaster Tools.
2. Pick by CRM: HubSpot's agent on HubSpot, Agentforce on Salesforce, Artisan or Reply.io standalone.
3. Write one play: one segment, one signal, one offer. Not five.
4. Turn approval on for every message and name the person who approves.
5. Cap new contacts at 25 to 50 a day per mailbox for the first two weeks.
6. Track edit rate, errors, complaints and replies weekly. Loosen approval only when edits are rare.

## Common questions

### What is the best AI SDR tool in 2027?

On vendor documentation, HubSpot's prospecting agent scores highest for teams already on HubSpot, because it has a documented review mode, per-play send caps and a public price per lead. Artisan is the strongest standalone option on approval and bounce controls. The right pick depends on your CRM.

### Can AI SDR tools send emails without approval?

Yes. HubSpot, Artisan and Reply.io all document both an approval mode and an auto-send mode. Keep approval on for every new campaign until you've seen a few hundred messages and your edit rate has dropped.

### How much does an AI SDR cost?

Where prices are public: HubSpot's prospecting agent uses 100 credits per lead, about $1.00, on top of seats. AiSDR charges $1.50 per person prospected on pay as you go. Reply.io's Jason AI is $500 a month for 1,000 active contacts ($400 on annual billing), and 11x's Alice Growth plan starts at $36,000 a year. Artisan doesn't publish a price. Prices checked December 13, 2026.

### Is an AI SDR worth it for a small team?

Only if you already have a list worth contacting, a clean sending setup and someone with an hour a day to review drafts. Without those, the tool sends more of the wrong email faster.

### Will an AI SDR hurt my email deliverability?

It can. Google wants spam complaint rates under 0.10% and never at 0.30%, and an agent sending from your main domain puts all of your company's email at risk. Use a separate sending domain and cap new contacts per day.

### What should I check before buying an AI SDR?

Five things: whether every message can be held for approval, daily caps per mailbox, bounce checks before sending, how opt-outs sync to your CRM, and a real price per contact. Then call two current customers your size.

### Do AI SDRs replace human SDRs?

Not on the evidence in the vendor docs. Every tool here routes complex replies to a person, and the useful setups keep a person approving first touches. Treat it as research and drafting help with a send button you control.

### How did lowob score these tools?

From each vendor's own pricing and help pages as of November 2026. The tools were not tested hands-on. Approval gates are weighted 30%, deliverability controls 25%, pricing transparency 15%, reply handling 15% and auditability 15%.

In the **groundcontrol** directory

[11x](https://lowob.com/research/ground-control/directory/#11x), [Salesforce Agentforce](https://lowob.com/research/ground-control/directory/#salesforce-agentforce)

## Next move

Before any demo, read [email deliverability explained](https://lowob.com/research/email-deliverability-explained/) and fix your sending domain. Then set your approval rule using [nothing sends without a person](https://lowob.com/research/nothing-sends-without-a-person/), and build your first play from [signal-based outbound](https://lowob.com/research/signal-based-outbound/). New to the category? Start with [what is an AI SDR](https://lowob.com/research/what-is-an-ai-sdr/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

LISTED HERE, OR SHOULD BE?

## Tell **lowob** what is new.

Building a product or service that belongs here? Running a raise, a program or a deadline founders should know about? Changed your pricing, terms or dates? Send a brief and it will be reviewed for the next update. Every claim is checked at the source, and listings are never paid for.

## Sources

- [HubSpot Knowledge Base: use the prospecting agent](https://knowledge.hubspot.com/prospecting/use-the-prospecting-agent?cid=482)
- [HubSpot Credits: rates and packs](https://www.hubspot.com/products/artificial-intelligence/credits)
- [HubSpot pricing: included credits by tier](https://www.hubspot.com/pricing/suite)
- [Artisan Help: configure campaign settings](https://support.artisan.co/configure-campaign-settings)
- [Artisan Help: what happens after you launch a campaign](https://support.artisan.co/what-happens-after-you-launch-a-campaign)
- [Artisan pricing](https://www.artisan.co/pricing)
- [Reply.io Help: Jason AI approval mode](https://support.reply.io/en/articles/12657681-approval-mode)
- [Reply.io pricing](https://reply.io/pricing/)
- [AiSDR pricing](https://aisdr.com/pricing/)
- [AiSDR product page](https://aisdr.com/)
- [Salesforce Trailhead: configure and activate your Agentforce SDR agent](https://trailhead.salesforce.com/content/learn/projects/build-an-agent-to-nurture-leads/configure-and-activate-your-agentforce-sdr-agent)
- [Salesforce: Agentforce pricing](https://www.salesforce.com/agentforce/pricing/)
- [11x product page](https://www.11x.ai/)
- [TechCrunch: 11x has been claiming customers it doesn't have, March 24, 2025](https://techcrunch.com/2025/03/24/a16z-and-benchmark-backed-11x-has-been-claiming-customers-it-doesnt-have)
- [Regie.ai pricing](https://www.regie.ai/pricing)
- [Google Workspace Admin Help: email sender guidelines](https://support.google.com/a/answer/81126?hl=en-GB)
- [Yahoo Sender Hub: best practices](https://senders.yahooinc.com/best-practices/)
- [Microsoft: Outlook requirements for high-volume senders](https://techcommunity.microsoft.com/blog/outlook/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730)
- [FTC: CAN-SPAM Act compliance guide for business](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- December 13, 2026: Answer line updated to 2027. Prices rechecked: Reply.io Jason AI from $500 a month for 1,000 contacts ($400 billed annually), now the cheapest public price per contact; 11x Alice Growth from $36,000 a year; Agentforce Sales add-on $150; Regie.ai free plan noted. Added the AI SDR scoring rubric and CSV. Method answer in JSON-LD rewritten in the third person; past calendar item removed. Scores unchanged.
- Nov 29, 2026: First published.
