# AI SDR Scoring Rubric: Free Scorecard and Two-Week Trial Sheet

Source: https://lowob.com/research/ai-sdr-scoring-rubric/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-13
Updated: 2026-12-23
Function: Revenue

> Summary: Score up to three AI SDR tools on approval gates, deliverability, pricing, replies and audit logs, then run a two-week trial with pass marks. Free CSV kit.

**This kit turns the rubric from the [top 5 AI SDR tools review](https://lowob.com/research/top-5-ai-sdr-tools/) into one CSV. You can score up to three tools on five weighted criteria: approval gates (30%), deliverability controls (25%), pricing transparency (15%), reply handling (15%) and auditability (15%). Each criterion gets 0 to 5, and the sheet works out a weighted total out of 5. After that it walks you through checks before buying, demo red flags and a two-week trial with pass marks.**

**[Download the CSV](https://lowob.com/data/kits/ai-sdr-scoring-rubric.csv)**. It opens in Google Sheets, Excel or Numbers, and the totals calculate on their own.

## What is in the sheet?

| Block | What it holds |
| --- | --- |
| Rubric (R1 to R6) | R1 to R5 are the five criteria with their weights and what earns a high score, and R6 is the weighted total per tool |
| Before buying (C1 to C6) | Six yes-or-no checks, from approval as a permanent setting to calling two customers of a similar size |
| Demo red flags (F1 to F5) | Five warning signs to mark if a vendor shows them |
| Two-week trial (S1 to M6) | Five setup steps (S1 to S5) and six metrics (M1 to M6), ending with cost per contact |
| Decision (D1) | When to loosen approval |

Opt-out sync is on the list for a legal reason: the FTC says CAN-SPAM requires honoring an opt-out within 10 business days and makes no exception for business-to-business email.

## How should each criterion be scored?

Score from the vendor's own pricing and help pages, and give a feature that's missing from the docs a 0. The review applies the same rule because a buyer who can't read how something works before signing finds out after. The review publishes the weights and a total out of 5. The 0 to 5 scale for each criterion is this kit's convention, chosen so the weighted total lands on that same scale.

Here's how the weights play out, with made-up scores. Say a tool gets 5 on approval gates, 3 on deliverability, 0 on pricing because nothing is published, 4 on replies and 2 on audit logs. That's 1.50 + 0.75 + 0 + 0.60 + 0.30, so 3.15 out of 5, which the sheet rounds to one decimal place.

It's worth knowing what a single zero can cost. A tool with no approval gate can't score above 3.5, however good the rest is, while one that hides its price can still reach 4.25. So read the approval and deliverability rows before the total, because together they're 55% of the score and they cover what can go wrong once emails start going out. If two tools finish close together, pick the one with the higher approval score.

For reference, these are the review's published scores, from vendor pages checked November 28, 2026: HubSpot prospecting agent 4.3, Artisan 4.0, Reply.io (Jason AI) 3.8, AiSDR 3.6 and Salesforce Agentforce SDR 3.3. The review only publishes the totals, so the sheet leaves the per-criterion scores blank.

## How does the two-week trial work?

Run one segment of 200 contacts for two weeks with approval on for every message, from a separate outbound domain with SPF, DKIM and DMARC checked, and cap new contacts at 25 to 50 a day per mailbox. Keep it to one play (one segment, one signal, one offer) and name the person who approves. Then record:

- **Edit rate.** The share of drafts a person changed. Under 20% by week two is a good sign.
- **Factual errors.** Any wrong fact about a prospect in a sample of 50 drafts blocks auto-send.
- **Spam complaints.** Google's sender guidelines say to keep the rate in Postmaster Tools below 0.10% and never reach 0.30%.
- **Bounces and replies.** Track the bounce rate per mailbox, and compare positive, negative and unsubscribe replies with your team's own sequence.
- **Cost per contact.** Total spend, including mailboxes and seats, divided by contacts reached. The sheet does the division.

Keep approval on until a few hundred messages have gone out and the edit rate has dropped.

## Next move

Fix the sending domain before any demo, then score your shortlist with this sheet. If you'd like the scores and the trial read against your team's pipeline, [book **lowob** READ](https://lowob.com/the-read/).

## Sources

- [**lowob** RESEARCH: Top 5 AI SDR Tools in 2027, Ranked by What They Actually Send](https://lowob.com/research/top-5-ai-sdr-tools/) (published November 29, 2026; read December 13, 2026)
- [Google Workspace Admin Help: email sender guidelines](https://support.google.com/a/answer/81126) (read December 13, 2026)
- [FTC: CAN-SPAM Act compliance guide for business](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) (opt-outs honored within 10 business days, no exception for B2B email; read December 13, 2026)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). AI SDR Scoring Rubric: Free Scorecard and Two-Week Trial Sheet. **lowob**. Published December 13, 2026, updated December 23, 2026. [https://lowob.com/research/ai-sdr-scoring-rubric/](https://lowob.com/research/ai-sdr-scoring-rubric/)

BibTeX

```
@online{lowob2026aisdrscoringrubric,
  author  = {{lowob RESEARCH}},
  title   = {AI SDR Scoring Rubric: Free Scorecard and Two-Week Trial Sheet},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/ai-sdr-scoring-rubric/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the count of trial metrics to six and added a worked scoring example.
- **December 13, 2026.** Kit published from the rubric, red flags and trial plan on the top 5 AI SDR tools review.
