# Selling in 2027: AI SDRs, Signals and the End of Spray

Source: https://lowob.com/research/outbound-sales-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-23
Function: Growth

> Summary: Average cold email reply rates run from 0.45% to 3.43%, and 67% of B2B buyers prefer no rep. What works in outbound sales for 2027, with sender rules.

*Updated December 23, 2026 · Next review: March 2027*

**IN SHORT:** Outbound still works in 2027 if you send fewer messages and each one has a real reason behind it, and volume is the losing bet. Average cold email reply rates run from 0.45% to 3.43% depending on whose data you trust, 67% of B2B buyers say they'd rather buy without a rep, and Gmail tells bulk senders to keep spam complaints under 0.1%. Use AI for research and first drafts, contact accounts when something has changed, and keep a person on replies and calls.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| 67% of B2B buyers prefer a rep-free buying experience, up from 61% a year earlier | Mar 2026 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience) |
| 73% of B2B buyers actively avoid suppliers that send irrelevant outreach | Jun 2025 | [Gartner](https://gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience) |
| Gmail asks bulk senders to keep spam rates under 0.1% and never reach 0.3%, with one-click unsubscribe honored within 48 hours | Nov 2025 | [Google](https://support.google.com/a/answer/14229414) |
| Average cold email reply rate was 3.43% in Instantly's 2025 data; top 10% of senders reached 10.7% or more | Jan 2026 | [Instantly](https://instantly.ai/cold-email-benchmark-report-2026) |
| Belkins measured a 0.45% reply rate across 7.5 million cold emails sent in 2025 | Jun 2026 | [Belkins](https://belkins.io/blog/cold-email-response-rates.md) |
| 60% of SDRs hit quota, the lowest in the Bridge Group study's history; median SDR on-target earnings $80K | Feb 2025 | [Bridge Group](https://www.bridgegroupinc.com/research/2025-sdr-models-metrics-report-the-bridge-group) |
| Gartner predicts AI agents will outnumber sellers 10 to 1 by 2028, yet fewer than 40% of sellers will say agents improved their productivity | Sep 2026 | [destinationCRM on Gartner](https://www.destinationcrm.com/Articles/CRM-Insights/Insight/AI-Agents-Will-Outnumber-Sellers-10-to-1-by-2028%C2%A0-176641.aspx) |
| Only 18.8% of sales professionals using AI for lead generation have confirmed positive ROI; 44.8% haven't measured it | Jul 2026 | [Belkins](https://belkins.io/blog/ai-for-lead-generation-study) |

A note on terms. An **SDR** (sales development representative) is the junior seller who books first meetings, usually through cold email, calls and LinkedIn. An **AI SDR** is software that does some or all of that job: finding prospects, writing messages, sending sequences and replying. **Signal-based outbound** means contacting accounts when something suggests they might buy (a new hire, a funding round, a visit to your pricing page), instead of working through a static list.

## 1. Why did spray-and-pray stop working?

Two things happened at once. Buyers got better at ignoring sellers, and inbox providers started enforcing rules that punish volume.

On the buyer side, Gartner's survey of 646 B2B buyers (fielded August to September 2025) found 67% prefer a rep-free buying experience, up from 61% in the previous year's survey of 632 buyers ([Gartner, Mar 2026](https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience); [Gartner, Jun 2025](https://gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience)). The earlier survey also found 73% actively avoid suppliers that send irrelevant outreach, so sending it can cost you the account.

*Chart: **lowob** RESEARCH. Source: Gartner buyer surveys (632 and 646 buyers), press releases Jun 2025 and Mar 2026.*

![Bar chart: 61% of B2B buyers preferred a rep-free experience in Gartner's 2024 survey and 67% in its 2025 survey.](https://lowob.com/assets/research/2027/outbound-sales-2027-1.svg)

Chart: **lowob** RESEARCH.

Buyers also use AI to do research before they ever reply to you, and 45% used it in a recent purchase ([Gartner, Mar 2026](https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience)). They consult about seven sources on average, and 70% say they prefer a completely digital, self-service buying experience ([Gartner, May 2026](https://www.gartner.com/en/newsroom/press-releases/2026-05-20-gartner-survey-finds-sixty-nine-percent-of-b-two-b-buyers-turn-to-sales-reps-to-validate-ai-generated-insights)). There's much more on the buyer side in [B2B buying in 2027](https://lowob.com/research/b2b-buying-2027/).

## 2. The deliverability rulebook for 2027

If your emails land in spam, nothing else in this report matters. Gmail, Yahoo and Outlook.com all publish sender rules, but read the scope first, because it changes how B2B teams should use them. Google says its guidelines don't apply to mail sent to Google Workspace accounts ([Google](https://support.google.com/a/answer/14229414)), and Microsoft's announcement covers its consumer addresses ([Microsoft](https://techcommunity.microsoft.com/blog/exchange/strengthening-email-ecosystem-outlooks-new-requirements-for-high-volume-senders/4399730)). Neither page gives a complaint limit for business inboxes, so if you email people at work, use the personal-inbox numbers below as your working limit.

| Provider | Who it applies to | Authentication | Spam rate | Unsubscribe | Source |
| --- | --- | --- | --- | --- | --- |
| Gmail | Bulk senders: about 5,000+ messages a day to personal Gmail accounts | SPF, DKIM and DMARC | Keep under 0.1%; never reach 0.3% | One-click (RFC 8058), honored within 48 hours | [Google](https://support.google.com/a/answer/14229414) |
| Yahoo | Bulk senders (threshold not stated on the page) | SPF and DKIM, plus DMARC at p=none or stricter, aligned | Keep under 0.3% | One-click recommended; process within 2 days | [Yahoo](https://senders.yahooinc.com/best-practices/) |
| Microsoft Outlook.com | 5,000+ messages a day to consumer addresses (outlook.com, hotmail.com, live.com) | SPF, DKIM and DMARC (p=none or stricter, aligned) | No limit stated | Working, visible link recommended | [Microsoft](https://techcommunity.microsoft.com/blog/exchange/strengthening-email-ecosystem-outlooks-new-requirements-for-high-volume-senders/4399730) |

If you break the technical rules, your mail can bounce. Gmail began ramping up enforcement in November 2025, with temporary and permanent rejections for non-compliant mail ([Google](https://support.google.com/a/answer/14229414)). Microsoft started rejecting non-compliant high-volume mail (error 550 5.7.515) from May 5, 2025 ([Microsoft](https://techcommunity.microsoft.com/blog/exchange/strengthening-email-ecosystem-outlooks-new-requirements-for-high-volume-senders/4399730)).

Complaints work differently. If 1,000 emails reach personal Gmail inboxes and three people hit "report spam," you're at 0.3%, and even one report puts you at 0.1%. Google doesn't say it rejects mail for crossing 0.3%. What it says is that you lose access to mitigation, its help with delivery problems, until you've spent seven days in a row below that line, and that rates above 0.1% already hurt inbox delivery ([Google](https://support.google.com/a/answer/14229414)). That's why volume breaks down, since weaker lists produce more complaints and those complaints drag down every later message.

**If you already know this:** SPF, DKIM and DMARC (the records that prove an email really came from your domain) are the entry ticket. The number to manage in 2027 is complaint rate, and you control it mostly through list quality and relevance. Subdomains don't hide volume, because Google counts everything sent from the same primary domain toward the 5,000 ([Google](https://support.google.com/a/answer/14229414)). A separate cold sending domain protects your main one, but it won't fix a bad list.

## 3. What reply rates should you expect?

It depends on whose numbers you use, and the averages in the two datasets here are more than seven times apart.

Instantly's 2026 benchmark, built on 2025 data from its own platform, puts the average reply rate at 3.43%, the top quartile at 5.5% or more and the top 10% at 10.7% or more. 58% of replies came from the first email, and Instantly recommends first messages under 80 words, bounce rates under 2% and warming new domains at 5 to 10 emails a day for four to six weeks ([Instantly](https://instantly.ai/cold-email-benchmark-report-2026)). Belkins measured 7,530,489 cold emails sent in 2025 and got a 0.45% reply rate, falling from 0.50% in the first half to 0.40% in the second. Belkins divides replies by all emails sent, and notes older studies that divided by opens aren't comparable ([Belkins](https://belkins.io/blog/cold-email-response-rates.md)).

*Chart: **lowob** RESEARCH. Source: Belkins (7.5 million emails, 2025); Instantly Cold Email Benchmark 2026.*

![Bar chart: cold email reply rates in 2025 data were 0.45% average in Belkins' sample, 3.43% average in Instantly's, 5.5% for Instantly's top quartile and 10.7% for its top 10%.](https://lowob.com/assets/research/2027/outbound-sales-2027-2.svg)

Chart: **lowob** RESEARCH.

With a gap that size, "average" is close to meaningless, and what matters is the spread. The top 10% of senders get about three times the average reply rate in Instantly's own data, and nothing in the benchmark suggests they send more. In **lowob**'s view, the likely reasons are better lists, shorter first messages and better timing.

For your 2027 pipeline math, plan on 1% to 3% replies for a decent campaign (**lowob** RESEARCH rule of thumb). On 2,000 emails that's 20 to 60 replies, including the ones that say no. If you get anything above 5%, treat it as a sign you've found a real signal.

## 4. Do AI SDRs work?

Partly. They're good at research and drafting and weaker at the conversation, and most of the teams buying them can't prove a return yet.

Belkins surveyed sales professionals using AI for lead generation in May and June 2026 (96 qualified respondents, skewed toward small companies). Fully autonomous use never went above 20% for any task, with data enrichment (20%) and list building (19%) the most automated, while cold calling (55%) and objection handling (57%) stayed human-only for most teams. Database quality improved for 74% and outreach volume for 66%, but most of those gains were "slight." As for return, 44.8% hadn't measured ROI, 32.3% said it was too early, 18.8% confirmed a positive return and 4.2% a negative one ([Belkins](https://belkins.io/blog/ai-for-lead-generation-study)).

*Chart: **lowob** RESEARCH. Source: Belkins survey of 96 B2B sales professionals, Jul 2026.*

![Horizontal bar chart: of sales teams using AI for lead gen, 44.8% have not measured ROI, 32.3% say it is too early to tell, 18.8% confirmed positive ROI and 4.2% confirmed negative ROI.](https://lowob.com/assets/research/2027/outbound-sales-2027-3.svg)

Chart: **lowob** RESEARCH.

90.6% said at least one vendor claim didn't hold up. The most common was "requires no training or setup time" (43.8%), and generic output (37.5%) was the top implementation problem ([Belkins](https://belkins.io/blog/ai-for-lead-generation-study)).

The category has a credibility problem too. In March 2025 TechCrunch reported that AI SDR startup 11x had shown logos of companies that weren't customers, and that current and former staff said many early customers used three-month break clauses to leave. 11x disputed parts of the account and said its retention rate was 79% ([TechCrunch](https://techcrunch.com/2025/03/24/a16z-and-benchmark-backed-11x-has-been-claiming-customers-it-doesnt-have)).

Gartner's forecast captures the tension. It expects AI agents to outnumber sellers 10 to 1 by 2028, yet predicts fewer than 40% of sellers will say the agents made them more productive ([destinationCRM on Gartner](https://www.destinationcrm.com/Articles/CRM-Insights/Insight/AI-Agents-Will-Outnumber-Sellers-10-to-1-by-2028%C2%A0-176641.aspx)).

So for 2027, buy AI SDR tools for the research, enrichment and first-draft work, measure them against a human control group, and don't let them send unreviewed volume from your main domain. If you want to know how to evaluate one, start with the explainer on [what an AI SDR is](https://lowob.com/research/what-is-an-ai-sdr/), and for how the products differ on approvals, sending controls and price, see the [AI SDR tools ranking](https://lowob.com/research/top-5-ai-sdr-tools/).

## 5. Signals replace lists

Since buyers ignore irrelevant outreach and inboxes punish complaints, timing becomes the main thing you can work with. Signal-based outbound means you contact an account because something changed, and you tell them what it was.

Useful signals, roughly in order of strength (**lowob** RESEARCH):

| Signal | Example | Why it works |
| --- | --- | --- |
| First-party intent | A known account visits your pricing page twice in a week | They're already looking at you |
| Product usage | A free user invites teammates | Expansion from inside |
| Job change | Your champion at a customer moves to a new company | Existing trust travels with them |
| Hiring | A company posts three roles your product supports | Budget and need are visible |
| Funding or earnings | A Series B, or a public company names your problem on its earnings call | Money and priority line up |
| Technology change | They adopt or drop a tool you integrate with | A natural opening |

Put the signal in the first line of your message. "Saw you're hiring three RevOps analysts" is relevant, while "Hope you're well" isn't. The full playbook is in [signal-based outbound](https://lowob.com/research/signal-based-outbound/).

If you already know this, the thing to watch is that signal data goes stale fast. A job change is useful for about 90 days and a pricing-page visit for about a week, so score your signals by age as well as type (**lowob** RESEARCH rule of thumb).

## 6. LinkedIn: useful, rationed and hostile to automation

LinkedIn doesn't publish its invitation limit. Its Help Center confirms there are restrictions, which typically last about a week, and says it doesn't permit third-party software that automates activity. Community estimates put the cap around 100 invitations a week on free and Premium accounts and 150 to 200 on Sales Navigator, and one vendor reports a newer daily limit of about 10 invitations on some accounts. Members can hold up to 30,000 first-degree connections ([DesignRush](https://news.designrush.com/linkedin-connection-request-limits)).

LinkedIn says it blocks hundreds of thousands of automated comment attempts daily and millions of other automation attempts, as cited in the same report ([DesignRush](https://news.designrush.com/linkedin-connection-request-limits)).

Treat LinkedIn as a scarce channel. Spend your roughly 100 weekly invitations on accounts that already show a signal, warm them up with genuine comments on their posts, and keep automation tools off any account you can't afford to lose.

## 7. What happens to SDR teams?

Fewer SDRs are hitting quota, even though each one now brings in more pipeline. Here's what the Bridge Group's 2025 report on 351 B2B companies found:

| Metric | Figure |
| --- | --- |
| SDRs at quota | 60%, the lowest in the study's history |
| Median monthly quota for first meetings held | 10, down 40% since 2018 |
| Average ramp time | 3.0 months, the lowest since 2010 |
| Average tenure | 1.9 years, the highest since the early 2010s |
| Median annual attrition | 40%, which includes people promoted out of the role |
| Median on-target earnings | $80K, unchanged since 2022 |
| Pipeline per SDR (annual) | $3.78M, up from $2.83M in 2022 |
| Respondents reporting "AI SDRs" as a separate SDR category | 1%, the first year it appeared |

All figures: [Bridge Group](https://www.bridgegroupinc.com/research/2025-sdr-models-metrics-report-the-bridge-group).

Read that table carefully. The meeting quota is lower and fewer reps reach it, yet pipeline per rep is up by a third, which Bridge Group puts down to bigger deals (average selling price of $44K in 2024 against $27K in 2022), with no rise in meetings ([Bridge Group](https://www.bridgegroupinc.com/research/2025-sdr-models-metrics-report-the-bridge-group)). In Belkins' survey about a third said they eventually plan to replace SDRs with AI. That's from 30 respondents, and the authors warn that people could pick several answers, so don't build a headcount plan on it ([Belkins](https://belkins.io/blog/ai-for-lead-generation-study)).

The 2027 SDR looks more like a researcher and a closer of first calls than someone sending sequences, with AI doing the drafts and the human picking the accounts and running the conversation. For capacity planning under that model, see [sales capacity and quota setting](https://lowob.com/research/sales-capacity-and-quota-setting/).

## 8. Buyers use AI, then check it with a person

This is the hopeful part if you're a seller. In a Gartner survey of 645 buyers, fielded August to September 2025 and published in May 2026, 69% said they prefer to check what generative AI told them with a sales rep. They're split on which one is more likely to mislead them, with 51% saying AI and 49% saying a rep ([Gartner, May 2026](https://www.gartner.com/en/newsroom/press-releases/2026-05-20-gartner-survey-finds-sixty-nine-percent-of-b-two-b-buyers-turn-to-sales-reps-to-validate-ai-generated-insights)). The earlier survey found 69% saw inconsistencies between what suppliers' websites and their sellers said ([Gartner, Jun 2025](https://gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience)).

So in 2027 the rep's job shifts from pitching to verifying, which means confirming facts, correcting what the AI got wrong and making sure the website, the AI answers and the seller all say the same thing. A buying committee will often show up with an AI summary of your company, and you should ask to see it. See [what is a buying committee](https://lowob.com/research/what-is-a-buying-committee/).

## Three scenarios for 2027

| Scenario | What happens | Signs it's happening |
| --- | --- | --- |
| **Base case (lowob view)** | Cold email volume falls at serious teams as complaint thresholds bite. Signal-based outbound becomes standard. AI handles research and drafts; humans handle calls and replies. SDR teams shrink and specialize. | More teams report lower send volumes with steady pipeline; AI SDR vendors reposition as "copilots" for human reps; SDR job postings ask for research and AI tool skills. |
| **Upside** | AI agents become good enough at qualification and reply handling to book meetings at human quality, and buyers accept them. | Independent studies (not vendor surveys) show AI-booked meetings converting at human rates; positive-ROI share well above Belkins' 18.8%. |
| **Downside** | Mailbox providers tighten again, LinkedIn cracks down harder and buyers tune out outbound almost entirely. Outbound pipeline falls and spend moves to events, partners and inbound. | Lower complaint thresholds or new sender rules; Gartner's rep-free preference rising above 70%. |

## Key dates to watch

| When | What | Why it matters |
| --- | --- | --- |
| Ongoing since Nov 2025 | Gmail's stepped-up enforcement of sender rules | Non-compliant mail gets rejected outright as well as sent to spam ([Google](https://support.google.com/a/answer/14229414)) |
| Early 2027 | Next Instantly cold email benchmark, if it follows January 2026 timing | Shows whether reply rates hold (**lowob** RESEARCH) |
| Spring 2027 | Gartner's next B2B buyer survey results, if timing repeats | Tells you whether rep-free preference keeps climbing (**lowob** RESEARCH) |
| 2028 | Gartner's forecast of 10 AI agents per seller | The benchmark for how far agent selling has come ([destinationCRM on Gartner](https://www.destinationcrm.com/Articles/CRM-Insights/Insight/AI-Agents-Will-Outnumber-Sellers-10-to-1-by-2028%C2%A0-176641.aspx)) |

## The case against this view

The strongest case against "the end of spray" is that it still works for some people. Instantly's data says reply rates are stable despite growing volume, and sending one more AI-written email costs close to nothing. If a team with good domains and a large addressable market can sustain 3% replies at scale, volume still produces meetings.

You could also argue that AI agents may improve quickly enough to make personalization at scale cheap, which would blur the line between "spray" and "signal."

Neither argument gives most teams a plan for 2027. A 3% reply rate at scale is close to the average on one platform and more than six times what Belkins measured, and Gartner found 73% of buyers actively avoid suppliers that send irrelevant outreach ([Gartner](https://gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience)). Volume can still get you meetings, but it burns the market you'll need next year.

## Glossary

- **SDR / BDR:** sales or business development representative; books first meetings.
- **AI SDR:** software that automates some or all of the SDR's prospecting and outreach.
- **Signal-based outbound:** contacting accounts when a buying signal appears, and referencing it.
- **SPF, DKIM, DMARC:** email authentication standards that prove a message really comes from your domain.
- **Spam complaint rate:** the share of recipients who mark your email as spam.
- **One-click unsubscribe (RFC 8058):** a standard header that lets recipients unsubscribe in one click.
- **Domain warm-up:** slowly increasing sends from a new domain so mailbox providers learn to trust it.
- **OTE (on-target earnings):** base salary plus commission at 100% of quota.

## The 2027 call

**The call:** by the end of 2027, most B2B teams that still run cold email will send fewer messages than in 2025, built on buying signals rather than static lists. AI will write most first drafts, but fewer than half of teams using AI SDRs will be able to show a measured positive return.

**What would prove this wrong:** an independent study showing AI-only outbound booking meetings that convert at human rates; or benchmarks showing average reply rates rising while sending volume grows.

## What lowob would do

1. **Check your complaint rate** in Google Postmaster Tools this week. If it's above 0.1%, cut volume before anything else.
2. **Rebuild your target list around three signals** you can actually detect, and drop accounts with none.
3. **Cut first emails to under 80 words**, with the signal in the first line.
4. **Run AI SDR tools against a human control group** for one quarter and compare meetings held and pipeline created, because the number of emails sent isn't a result.
5. **Write down what your website, AI answers and reps say** about pricing and fit, and make them match.

## Common questions

**What is a good cold email reply rate in 2027?** Instantly's 2025 data puts the average at 3.43%, the top quartile at 5.5% or more and the top 10% at 10.7% or more. Belkins measured 0.45% across 7.5 million emails, so averages vary widely by sample, and you're better off focusing on beating your own baseline.

**What are Gmail's rules for bulk senders?** Gmail treats senders of about 5,000 or more messages a day to personal accounts as bulk senders. They need SPF, DKIM and DMARC, must keep spam complaints under 0.1% and never reach 0.3%, and must honor one-click unsubscribes within 48 hours. The rules don't apply to mail sent to Google Workspace accounts.

**Do AI SDRs work?** They help with research, enrichment and drafting, but few teams can prove they pay off. In a 2026 Belkins survey of 96 sales professionals using AI for lead generation, only 18.8% confirmed positive ROI, and 90.6% said at least one vendor claim didn't hold up.

**Will AI replace SDRs?** Not fully in 2027. Gartner predicts AI agents will outnumber sellers 10 to 1 by 2028, but that fewer than 40% of sellers will say agents improved productivity. You can expect the SDR role to move toward research and first calls, with AI handling the drafts.

**How many LinkedIn connection requests can I send per week?**
LinkedIn doesn't publish a number. Community estimates put the cap around 100 a week on free and Premium accounts and 150 to 200 on Sales Navigator, and LinkedIn restricts accounts it suspects of automation.

**What is signal-based outbound?**
It means contacting an account because something changed (a hire, funding, a pricing-page visit, a job change) and naming that change in your first line. It replaces working through static lists.

**Do B2B buyers still want to talk to sales reps?** Fewer do. 67% of B2B buyers prefer a rep-free experience, but 69% prefer to validate what AI told them with a rep. In **lowob**'s view, that makes reps most useful for checking facts late in the process.

**What are typical SDR metrics?** The Bridge Group's 2025 report found a median monthly quota of 10 first meetings held, 3.0 months average ramp, 1.9 years average tenure, 40% annual attrition, $80K median on-target earnings and 60% of SDRs at quota.

## Next move

Pull last quarter's outbound meetings and tag each one with the reason the prospect replied. If you can't name a signal for most of them, start 2027 by building the signal list, before you buy any new tool. And if you'd like an outside read on it, [**lowob** READ](https://lowob.com/contact/?offer=read) is a two to three week audit from $2,000, after a free one-hour call.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Method and limits

This page combines Gartner buyer surveys and predictions (one via destinationCRM), mailbox provider sender rules from Google, Yahoo and Microsoft, vendor cold email benchmarks from Instantly and Belkins, a Belkins survey of AI lead-gen users (a small sample, skewed to small companies), Bridge Group SDR benchmarks (2024 to 2025 data), TechCrunch reporting on 11x, and trade reporting on LinkedIn limits. Vendor benchmarks measure their own customers and define reply rate differently. The LinkedIn limits are community estimates, since LinkedIn doesn't publish them. Where the page uses rules of thumb they're labeled **lowob** RESEARCH.

## References

1. Gartner, "Gartner Sales Survey Finds 67% of B2B Buyers Prefer a Rep-Free Experience," Mar 2026. https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience
2. Gartner, "Gartner Sales Survey Finds 61% of B2B Buyers Prefer a Rep-Free Buying Experience," Jun 2025. https://gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience
3. Gartner, "Gartner Survey Finds 69% of B2B Buyers Turn to Sales Reps to Validate AI-Generated Insights," May 2026. https://www.gartner.com/en/newsroom/press-releases/2026-05-20-gartner-survey-finds-sixty-nine-percent-of-b-two-b-buyers-turn-to-sales-reps-to-validate-ai-generated-insights
4. destinationCRM, "AI Agents Will Outnumber Sellers 10 to 1 by 2028," Sep 2026. https://www.destinationcrm.com/Articles/CRM-Insights/Insight/AI-Agents-Will-Outnumber-Sellers-10-to-1-by-2028%C2%A0-176641.aspx
5. Google, "Email sender guidelines." https://support.google.com/a/answer/14229414
6. Yahoo, "Sender best practices." https://senders.yahooinc.com/best-practices/
7. Microsoft, "Strengthening the email ecosystem: Outlook's new requirements for high-volume senders," 2025. https://techcommunity.microsoft.com/blog/exchange/strengthening-email-ecosystem-outlooks-new-requirements-for-high-volume-senders/4399730
8. Instantly, "Cold Email Benchmark Report 2026," Jan 2026. https://instantly.ai/cold-email-benchmark-report-2026
9. Belkins, "Cold email response rates," Jun 2026. https://belkins.io/blog/cold-email-response-rates.md
10. Belkins, "How B2B sales teams actually use AI for lead generation," Jul 2026. https://belkins.io/blog/ai-for-lead-generation-study
11. The Bridge Group, "2025 SDR Models and Metrics Report," Feb 2025. https://www.bridgegroupinc.com/research/2025-sdr-models-metrics-report-the-bridge-group
12. TechCrunch, "a16z- and Benchmark-backed 11x has been claiming customers it doesn't have," Mar 2025. https://techcrunch.com/2025/03/24/a16z-and-benchmark-backed-11x-has-been-claiming-customers-it-doesnt-have
13. DesignRush, "LinkedIn's automation defenses put invite limits in focus," Oct 2026. https://news.designrush.com/linkedin-connection-request-limits

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Selling in 2027: AI SDRs, Signals and the End of Spray. **lowob**. Published November 30, 2026, updated December 23, 2026. [https://lowob.com/research/outbound-sales-2027/](https://lowob.com/research/outbound-sales-2027/)

BibTeX

```
@online{lowob2026outboundsales2027,
  author  = {{lowob RESEARCH}},
  title   = {Selling in 2027: AI SDRs, Signals and the End of Spray},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-11-30},
  url     = {https://lowob.com/research/outbound-sales-2027/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/outbound-sales-2027/#figure-1](https://lowob.com/research/outbound-sales-2027/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected how Gartner's AI and self-service buyer figures are described, and added the sample size behind the plan-to-replace-SDRs figure.
- Nov 30, 2026: First published.
- **Next review, Mar 2027:** add new Instantly and Gartner data, any changes to Gmail, Yahoo or Microsoft sender rules, a newer Bridge Group report and independent AI SDR results.
