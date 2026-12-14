# OCC Bulletin 2026-54: The New AI Examiner Framework for Banks

Source: https://lowob.com/news/occ-bulletin-2026-54/
Publisher: lowob (https://lowob.com)
Published: 2026-11-29 · Updated: 2026-12-08

> Summary: OCC Bulletin 2026-54 gives bank examiners a framework for AI. What it says, what examiners look at, and what vendors should prepare.

<section id="answer">

**OCC Bulletin 2026-54, issued November 4, 2026, gives national bank examiners a framework for reviewing how banks use AI, which the OCC now calls Super Intelligence (SI).** It sets no new rules for banks. It tells examiners to scale scrutiny to what a use case can break, and it spells out what they'll ask about oversight, testing and vendors.

</section>

**IN SHORT:** The OCC published a roughly 20-page examiner framework built on six pillars and sixteen components. Risk is judged by consequence and autonomy. How advanced the model is doesn't set the level. If you sell AI into US banks, this is the checklist your buyer's examiner now holds.

## Key facts

| | |
|---|---|
| Issued | November 4, 2026 (Bulletin 2026-54, News Release 2026-97) |
| Applies to | National banks, federal savings associations, federal branches and agencies; community banks, tailored |
| Status | A resource for examiners, with no new supervisory expectations for banks |
| Structure | 6 pillars: Purpose, Risk, Control, Oversight, Resilience, Assurance; 16 components |
| Illustrative tiers | 4: Tier 1 Critical, Tier 2 High, Tier 3 Moderate, Tier 4 Low |
| Terminology | "SI" replaces "AI" under Executive Order 14434 (signed September 29, 2026; published October 2, 2026) |
| Signed by | James M. Gallagher, Senior Deputy Comptroller and Chief National Bank Examiner |

![Key numbers: November 4, 2026 (Bulletin 2026-54, News Release 2026-97); National banks, federal savings associations, federal branches and agencies; community banks, tailored; A resource for examiners, with no new supervisory expectations for banks; 6 pillars: Purpose, Risk, Control, Oversight, Resilience, Assurance; 16 components](https://lowob.com/assets/news/visuals/occ-bulletin-2026-54-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## What happened

**November 4, 2026: what changed, who it affects, what to do**

- **What changed:** The OCC released a supervisory framework for bank use of SI and agentic SI. Examiners may use it to spot SI-specific issues on top of existing model risk, governance, technology, compliance and operational-risk work.
- **Who it affects:** OCC-supervised banks of every size, and the vendors whose models, agents and platforms those banks run.
- **What to do:** Map each AI use case to the framework's risk factors and gather the evidence an examiner will ask for.

Two principles run through it. First, control intensity should rise with consequences: a simple rules-based agent that can start transactions may carry more risk than a sophisticated drafting tool. Second, SI isn't a separate risk category. It adds to, amplifies or changes risks banks already manage, such as operational, compliance and credit risk.

This matters because April's revised model risk guidance, Bulletin 2026-13, put generative and agentic models outside its scope. Bulletin 2026-54 is where the OCC says how it'll look at them.

## What examiners will look at

The framework doesn't publish a question list. It describes what examiners may assess, which amounts to the same thing:

| Area | What examiners may look for |
|---|---|
| Defined purpose | Documented scope, users, data, permitted actions, escalation triggers, an inventory. Acting outside approved purpose is a control failure even if the output looks fine |
| Human oversight | Whether reviewers are competent, independent and have authority; whether reviews are real or rubber-stamps; alert fatigue; how many agents one person can credibly watch |
| Hallucinations | Limits on automated statements about fees, rates, account status or policy; human checks in higher-impact contexts |
| Testing | Repeated runs, defined samples and consistency thresholds, beyond a single passing run; validation and independence of any LLM-as-a-judge setup |
| Documentation | Enough to reconstruct a decision: inputs, outputs, sources, tool calls, approvals, overrides; version control for models, prompts and permissions |
| Resilience | Misfire detection, kill switches, fail-over, customer remediation |

The illustrative tiers make the logic concrete. Internal productivity tools and general employee Q&A sit at Low. Summarizing documents for credit memos sits at Moderate. Agent-initiated customer communications and AML alert disposition sit at High. Autonomous payment agents, real-time credit decisioning and fraud-hold release sit at Critical.

## Why it matters for vendors

Accountability stays with the bank even when a vendor builds or hosts the system, so the bank will push the evidence burden onto you. The third-party component says banks may:

1. Set authority, identity, tool-use and escalation limits for vendor agents, and monitor them.
2. Define an incident vocabulary (hallucination, misfire, drift, manipulation) with notification timelines.
3. Put liability for model errors and customer harm in the contract, including indemnities and caps.
4. Require notice of new SI features or model changes, then retest.

If your product can't show its tool calls, approvals and version history, expect a Critical (Tier 1) or High (Tier 2) use case to stall in procurement.

## What **lowob** would do

1. List every AI use case and score it on consequence, reversibility, customer impact and autonomy, using the framework's factors.
2. For anything High or Critical, write down who approves, who can stop it, and how you'd reconstruct one decision end to end.
3. Vendors: draft a one-page "examiner pack" covering permissions, logs, change notice and incident terms before the bank asks.
4. Add model and prompt changes to your change-notice process now.

## Common questions

### What is OCC Bulletin 2026-54?

A November 4, 2026 bulletin that releases a supervisory framework OCC examiners can use to review how banks use AI, which federal agencies now call Super Intelligence (SI). It's a resource for examiners. Banks get no new rule from it.

### Does Bulletin 2026-54 create new requirements for banks?

No. The OCC says banks aren't expected to use it to assess themselves, and they don't need a separate SI risk appetite. In practice, it tells you what examiners will look for.

### Why does the OCC say Super Intelligence instead of AI?

Executive Order 14434, signed September 29, 2026, tells federal agencies to use the term in their materials. The bulletin's footnote ties SI to the existing statutory definition of AI, so the scope hasn't changed.

### How does the framework rank AI use cases?

By consequence. Sophistication doesn't decide it. It scores each use case on factors such as reversibility, customer impact, autonomy and data sensitivity, and gives illustrative tiers from Low (internal productivity tools) to Critical (an autonomous payment agent).

### What does it mean for vendors selling AI to banks?

Expect banks to ask for visibility into your agents' permissions and actions, a shared incident vocabulary with notification timelines, notice before model or feature changes, and contract terms on liability for model errors.

### How does this relate to the revised model risk guidance?

Bulletin 2026-13 put generative and agentic models outside its scope. The new framework says 2026-13's principles cover non-generative, non-agentic models, and that the framework itself fits generative and agentic SI best.

### Does the framework apply to community banks?

Yes, with tailoring. The bulletin says examiners may use it for community banks and should scale reviews to each bank's size, complexity and risk profile.

### What are the framework's six pillars?

Purpose, Risk, Control, Oversight, Resilience and Assurance. Together they group sixteen components, from a documented purpose and inventory to testing, third-party controls and kill switches.

## Next move

Score your three highest-impact AI use cases against the four tiers this week. For the background, read [what model risk management is](https://lowob.com/research/what-is-model-risk-management/) and [how SR 26-2 compares with SR 11-7](https://lowob.com/research/sr-26-2-vs-sr-11-7/).

## Changelog

- 2026-11-28: Edited and fact-checked before launch: verified dates, scope, signer, pillars, tiers and vendor controls against the bulletin and framework PDF; corrected the tier examples and testing row to match the framework; fixed the model risk scope wording; clarified Tier 1 and Tier 2 labels; added two common questions; added visual direction.

## Go deeper

- [OCC Bulletin 2026-54 Explained: Pillars and Tiers](https://lowob.com/research/occ-bulletin-2026-54-explained/)
- [OCC Risk Tiers: How to Tier an AI Use Case](https://lowob.com/research/occ-ai-risk-tiers/)
- [Build your AI stack](https://lowob.com/synapse/builder/) with the **lowob** SYNAPSE stack builder

## Sources

- [OCC Bulletin 2026-54: Super Intelligence: Supervisory Framework (Nov 4, 2026)](https://occ.treas.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [OCC Supervisory Framework on Bank Use of Super Intelligence (PDF)](https://www.occ.treas.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [OCC News Release 2026-97 (Nov 4, 2026)](https://www.occ.treas.gov/news-issuances/news-releases/2026/nr-occ-2026-97.html)
- [OCC Bulletin 2026-13: Model Risk Management: Revised Guidance (Apr 17, 2026)](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html)
- [Wiley: Executive Order 14434 rebrands AI as Super Intelligence](https://www.wiley.law/alert-Executive-Order-Rebrands-AI-as-Super-Intelligence-and-Signals-Potential-Federal-Legislative-Changes)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

[All News](https://lowob.com/news/)

## Content List

1. [Key facts](#key-facts)
2. [What happened](#what-happened)
3. [What examiners will look at](#what-examiners-will-look-at)
4. [Why it matters for vendors](#why-it-matters-for-vendors)
5. [What **lowob** would do](#what-wed-do)
6. [Common questions](#common-questions)
7. [Next move](#next-move)
8. [Changelog](#changelog)
9. [Sources](#sources)
