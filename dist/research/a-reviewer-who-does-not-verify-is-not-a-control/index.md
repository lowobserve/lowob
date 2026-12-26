# An Approval Without Checking Is Only a Signature

Source: https://lowob.com/research/a-reviewer-who-does-not-verify-is-not-a-control/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-21
Updated: 2026-12-23
Function: Strategy

> Summary: Human-in-the-loop is a design pattern. On its own it's no defense. Courts, regulators and clients now look for evidence that the human actually checked.

Courts, regulators and clients are now asking for evidence that the person in the loop actually checked the work, so here's how to build review that holds up.

Human-in-the-loop is a design pattern, and on its own it's no defense. Courts have sanctioned filings nobody checked, so be ready to show that someone did, which a review box on a process diagram won't do. By late July 2026 one tracked database held 1,240 reported US court filings with AI-fabricated content, hundreds of them signed by lawyers. Design the review gate so that proof of verification is a by-product, with sources one click away, a log of what the reviewer opened, edit classes, blind second looks and seeded errors.

## Review happened on paper

US courts are the clearest public record of what nominal review looks like. Damien Charlotin's AI Hallucination Cases database, as summarized by the Maryland State Bar Association in July 2026, counted 11 reported US instances in 2023, 37 in 2024, 524 in 2025 and 668 in 2026 up to July 27. In 2025, 208 of the 524 involved lawyers rather than self-represented litigants, 97 led to monetary sanctions and 59 to disciplinary referrals. Lawyers accounted for another 256 in 2026 to that date. The MSBA describes courts responding with "less patience, fewer warnings" and referrals to disciplinary bodies.

In the lawyer cases, by the MSBA's account, the made-up content went in under an attorney's signature. So a person was in the loop, but the loop didn't include verification.

A similar problem has reached advisory work. In October 2025 Deloitte agreed to repay the final installment of an AU$440,000 contract with Australia's Department of Employment and Workplace Relations, after a published report was found to contain phantom footnotes, citations to reports that didn't exist and a fabricated quote attributed to a judge. The firm had used a GPT-4o tool licensed by the department.

Using a chatbot doesn't move the liability onto the chatbot, at least in the one tribunal decision most often cited. In Moffatt v Air Canada (2024 BCCRT 149), British Columbia's Civil Resolution Tribunal, which handles small claims, held the airline liable for negligent misrepresentation by its website chatbot. It rejected the argument that the airline couldn't be responsible for information given by its agents, including a chatbot. The explainer on [AI hallucination](https://lowob.com/research/what-is-ai-hallucination/) covers why fluent, wrong output is a structural feature of these systems rather than a passing bug.

That doesn't make review useless, but a review step on a process diagram isn't evidence that anyone did the review.

## Why people in the loop stop checking

The most useful map of the problem is still Raja Parasuraman and Dietrich Manzey's 2010 review in Human Factors. They treat complacency and automation bias as overlapping effects with attention at their center. Complacency shows up under multiple-task load, when manual work competes with automated work for attention, and it persists with practice. Automation bias produces two kinds of error when an aid is imperfect. Omissions are where the person misses a problem the aid didn't flag, and commissions are where the person follows the aid's wrong advice. The finding that matters most if you run a review process is that automation bias wasn't prevented by training or instructions.

That rules out the usual fix, since telling reviewers to be careful doesn't work reliably. You have to design the gate so that checking is the path of least resistance and skipping it is visible.

Standards bodies now describe the risk the same way. NIST's generative AI profile (AI 600-1, July 2024) lists confabulation, "the production of confidently stated but erroneous or false content", as one risk. It lists human-AI configuration as another, covering automation bias and over-reliance. The second framing is the useful one: the risk includes the model erring and also the arrangement of people and system letting errors through.

The EU AI Act puts the same idea into law for high-risk systems. Article 14(4)(b) requires that overseers can "remain aware of the possible tendency of automatically relying or over-relying on the output", and Article 14(4)(d) and (e) require that they can override or reverse the output and interrupt the system through a "stop" button. Under Regulation (EU) 2026/1744, which entered into force on July 27, 2026, the Annex III high-risk obligations apply from December 2, 2027. Most commercial uses aren't high-risk, but Article 14 is the clearest regulatory statement of what oversight means. The explainer on [human-in-the-loop AI](https://lowob.com/research/what-is-human-in-the-loop-ai/) sets out the wider regulatory picture.

| Failure mode | What it looks like in a review queue | Design response |
| --- | --- | --- |
| Omission error | Reviewer misses a fabricated citation the tool did not flag | Flag every number, date and citation visually |
| Commission error | Reviewer accepts a confident claim that is wrong | One-click source link for every factual claim |
| Complacency under load | Approvals in seconds late in a long session | Queue limits and time-on-item logging |
| Unmeasured gate | Nobody knows the catch rate | Seeded errors and blind second review |

## Design the gate to leave evidence

**Verification affordances.** Link every factual claim in an output to its source, so the reviewer can open each one in a click. Flag claims with numbers, dates or citations visually, because those are where the court and consultancy failures above occurred.

**Verification telemetry.** Log which sources the reviewer actually opened and how long they spent on the item. "Approved" on its own isn't evidence, but "Approved after opening four of six cited sources in three minutes" is.

**Edit classes.** When a reviewer changes something, record what kind of change it was, whether factual correction, tone, structure or scope. Factual corrections are the signal that the gate is catching real errors, and a month with none means it was either a very good month or the gate has stopped looking.

**Second looks.** Sample a small share of approved items for blind second review, and seed a few known-flawed items into queues to measure catch rates. This is established practice in other inspection work. The US Transportation Security Administration projects fictional threat images onto X-ray scans of real bags, and screeners who fall below a target identification rate are sent to remedial training. The GAO's 2016 review also carries a warning, which is that up to 14% of airports reported no such data in one year and the agency hadn't analyzed results nationally. Seeded tests only work if someone collects the results and reads them.

**Queue limits.** Cap the number of items per reviewer per session. Parasuraman and Manzey found that complacency rises under competing load, and a reviewer clearing forty items between meetings is exactly the condition the research describes.

## What the evidence is for

Three audiences will use the log, and each wants something slightly different.

| Audience | What they ask | What the gate log shows |
| --- | --- | --- |
| A court, client or counterparty in a dispute | Did anyone check before this went out? | Sources opened, time on item, the version approved |
| A regulator or auditor | Can you reconstruct the chain from input to outcome? | Who approved, on what evidence, with what edits |
| The business itself | Is the gate catching anything? | Factual-correction rate, seeded-error catch rate, second-review disagreement |

[Regulators Want the Chain of Decisions](https://lowob.com/research/regulators-want-the-chain-not-the-model/) argued that supervisors inspect the sequence of evidence, approval and outcome rather than model internals. A verification log is the human link in that chain, and the explainer on the [AI audit trail](https://lowob.com/research/what-is-an-ai-audit-trail/) covers how to store it.

None of this needs to slow good reviewers down, and logging what they opened costs them nothing because the system can record it for them. The point is that you now have to be able to prove "a human approved it", and that proof is cheap to collect at the time and very hard to put back together afterwards. [Gateway 1: Nothing sends without a person](https://lowob.com/research/nothing-sends-without-a-person/) sets out the approval queue this log sits inside.

## What would prove this wrong

If organizations with nominal review and no verification evidence had no more incidents, sanctions or disputes than those with evidenced review, over a meaningful period, then the evidence would be overhead. The court record so far points the other way, but it records failures and leaves out the firms that avoided them, so it can't settle the question alone.

## What lowob would do

- **A signature is not a check.** Lawyers were involved in 464 of the US instances of AI-fabricated content counted from the start of 2025 to July 27, 2026.
- **Instructions don't fix automation bias.** The research says to design the gate, since a memo won't change behavior.
- **Log what the reviewer opened.** Sources opened and time on item turn "approved" into evidence.
- **Measure the gate itself.** Edit classes, blind second review and seeded errors show you whether it catches anything.

## Common questions

### Is having a human review AI output enough to count as a control?

No. A review step on a process diagram isn't evidence that review happened. Courts, regulators and clients are now looking for evidence that the person actually checked, such as which sources they opened and what they corrected.

### How do you prove a human actually verified AI-generated content?

Link every claim to its source, log which sources the reviewer opened and how long they spent, and record the class of each edit. "Approved after opening four of six cited sources in three minutes" is evidence; "approved" is not.

### How many AI hallucinated citations have appeared in US court filings?

Damien Charlotin's database recorded 1,240 reported US instances by July 27, 2026: 11 in 2023, 37 in 2024, 524 in 2025 and 668 in 2026 to that date, according to the Maryland State Bar Association.

### What is automation bias in AI review?

It's the tendency to rely on an automated aid's output, so you miss problems it didn't flag or follow its wrong advice. Parasuraman and Manzey's research found training and instructions don't prevent it, so the review process has to be designed around it.

## Sources and notes

- [Maryland State Bar Association, Confronting the hard numbers behind lawyers, AI and phantom precedents](https://msba.org/site/content/News-and-Publications/News/General-News/Confronting_the_Hard%20Numbers_Behind_Lawyers_AI_and_Phantom_Precedents.aspx), Pamela Langham, July 27, 2026. Bar association summary of Damien Charlotin's database; counts reported instances only, so true numbers are likely higher.
- [Parasuraman and Manzey, Complacency and Bias in Human Use of Automation: An Attentional Integration](https://trid.trb.org/View/1085175), *Human Factors* 52(3), June 2010. Peer-reviewed review of laboratory and field studies; predates generative AI.
- [NIST, AI 600-1: Artificial Intelligence Risk Management Framework, Generative AI Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf), July 2024. US standards body guidance; voluntary.
- [Regulation (EU) 2024/1689 (AI Act), Article 14: Human oversight](https://www.springlex.eu/en/packages/ai-act/ai-act-regulation/article-14/), Official Journal text via SpringLex. Applies to high-risk systems only.
- [National Law Review, EU Digital Omnibus on AI enters into force](https://natlawreview.com/article/eu-digital-omnibus-ai-enters-force), July 31, 2026. Law firm summary of Regulation (EU) 2026/1744 and the revised high-risk timeline.
- [The Register, Deloitte refunds Aussie gov after AI fabrications slip into $440K welfare report](https://www.theregister.com/2025/10/06/deloitte_ai_report_australia/), October 6, 2025. Trade press; Deloitte did not comment, and a reported internal review blamed human error.
- [McCarthy Tétrault, TechLex blog on Moffatt v. Air Canada](https://www.mccarthy.ca/en/insights/blogs/techlex/moffatt-v-air-canada-misrepresentation-ai-chatbot), February 2024. Law firm commentary on a small-claims tribunal decision.
- [US GAO, GAO-16-704: TSA should ensure testing data are complete and fully used](https://www.gao.gov/assets/gao-16-704.pdf), September 2016. Government audit of airport screening tests; a different domain used here for the seeded-test method.
- The failure-mode and audience tables are **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). An Approval Without Checking Is Only a Signature. **lowob**. Published September 21, 2026, updated December 23, 2026. [https://lowob.com/research/a-reviewer-who-does-not-verify-is-not-a-control/](https://lowob.com/research/a-reviewer-who-does-not-verify-is-not-a-control/)

BibTeX

```
@online{lowob2026areviewerwhodoesnotverif,
  author  = {{lowob RESEARCH}},
  title   = {An Approval Without Checking Is Only a Signature},
  organization = {lowob},
  date    = {2026-09-21},
  urldate = {2026-09-21},
  url     = {https://lowob.com/research/a-reviewer-who-does-not-verify-is-not-a-control/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the 2026 count of cases involving lawyers, and removed a line about Deloitte's internal review that had no source.
- Sep 21, 2026: First published.

## Next move

Pick one AI-assisted output that leaves your firm and add two fields to its approval, one for which sources the reviewer opened and one for the class of any edit. Then read the factual-correction rate after a month.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
