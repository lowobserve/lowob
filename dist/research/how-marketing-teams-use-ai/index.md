# How Marketing Teams Actually Use AI Tools

Source: https://lowob.com/research/how-marketing-teams-use-ai/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-06-11
Updated: 2026-12-08
Function: Growth

> Summary: Past the demos, AI tools have settled into specific jobs in marketing teams. What they are used for, where they create risk, and how a small team sets them up.

<section id="answer">

AI works best in marketing when it helps people read, organize, draft and check real work. The problem starts when teams mistake more output for more customer understanding. Surveys now show near-universal use: 88% of B2B marketers in the 2026 CMI and MarketingProfs survey said their organization uses AI content tools. But 78% credited AI with speed and only 17% with quality, and 37% had no guidelines on when AI should not be used. The jobs that work are specific, repeatable and reviewed.

</section>

![Steps: Use AI on preparation and checking first.; Expect speed. Quality still needs people.; Write the "do not use" rules. Over a third of teams have none.; Keep a person on public claims. Accountability for what is published cannot be delegated to a tool.](https://lowob.com/assets/research/visuals/how-marketing-teams-use-ai-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the steps in this piece.* [Link to this chart](#figure-1)

A few years into widespread use, AI tools in marketing teams have stopped being a novelty and become a set of habits. The habits are more specific and less dramatic than the early demonstrations suggested.

The surveys agree on breadth. McKinsey's State of AI survey of 1,993 respondents, fielded in mid-2025, found 88% of organizations using AI in at least one function, with marketing and sales consistently among the most common. The Content Marketing Institute and MarketingProfs' survey of 861 B2B marketers, fielded June to August 2026, found 88% of organizations using AI content tools and AI agent use up to 59% from 28% a year earlier. Breadth is not depth. Only 39% of McKinsey's respondents attributed any EBIT impact to AI, and most of those said less than 5%.

## The jobs AI does well

**Research and synthesis.** Reading call transcripts, support tickets, reviews and competitor pages, and pulling out patterns: the words customers use, the objections that recur, the claims competitors make. This is useful because the source material already exists but teams rarely have time to read it closely. The piece on [voice-of-customer research with Claude](https://lowob.com/research/claude-voice-of-customer-research/) covers the method.

**First drafts and variants.** Turning a brief, a transcript or an approved article into a first draft, a set of headlines, a social adaptation, an email sequence or a version for a different audience. Fast, competent, and only as good as the source material.

**Structured extraction.** Converting unstructured notes into fields: objections, next steps, account details, campaign results. This reduces the administrative tax on people who talk to customers.

**Analysis assistance.** Explaining a data set, spotting anomalies in a report, drafting the query, comparing two periods. Not a replacement for someone who understands the numbers, but a faster path for them.

**Quality control.** Checking copy against a voice guide, a claims library, a compliance list or a banned-words list. Helpful for routine checks, provided the rules and source facts are current.

| Job | What AI does reliably | Where it fails | Review rule |
|---|---|---|---|
| Research and synthesis | Finds recurring, explicit themes across many documents | Interpretive judgments; invents tidy patterns | Every theme carries source excerpts |
| Drafts and variants | Adapts approved material to a format or audience | Introduces claims not in the source | Claims checked against the approved library |
| Structured extraction | Fills defined fields from notes | Fields with no clear definition | Spot-check a sample each week |
| Analysis assistance | Drafts queries, flags anomalies | Explaining why a number moved | Analyst signs off on any conclusion |
| Quality control | Checks against written rules | Rules that are out of date | Owner updates the rules monthly |

The research row deserves a caution from the evidence. Elisabeth Kirsten and colleagues tested GPT-4 against human coders on interview transcripts in 2024. On descriptive codes, the model matched the human coders' agreement (Cohen's kappa 0.97). On the most interpretive task, human agreement was 0.63 and the model reached only 0.55 to 0.58. It was a small, preliminary study with an older model, but the pattern is the one practitioners report: the more a judgment depends on context, the more a person needs to check it.

## What this looks like in practice

The deployments that report clear gains are narrow. DEPT, an agency, described AI quality-control agents in April 2025 that check brand assets for logos, colors, fonts, image relevance and template alignment. It reported that for a global online marketplace, content approval times fell by 75%, and that for a retail media platform running over 100 campaigns a month, assets were reviewed in about 20 seconds with roughly 91% accuracy. These are the agency's own figures. Nobody independent audited them.

The useful lesson is in the accuracy figure. At 91%, roughly nine assets in every hundred are judged wrongly. That is a good first pass and a poor final word. The agent removes the routine checking so a person can look at the exceptions; it does not remove the person. This is the pattern the piece [The first AI agent should be boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/) argues for: a repetitive task with clear rules, measured outputs and a human at the end.

McKinsey's data points the same way. Organizations it classed as AI high performers, about 6% of respondents, were nearly three times as likely as others to have fundamentally redesigned individual workflows. They were also more likely to have defined when model outputs need human validation. The task-by-task guide to [AI agents in marketing](https://lowob.com/research/ai-agents-in-marketing-what-they-can-do-now/) maps which jobs are ready.

## Where AI needs human judgment

AI can produce a polished argument without knowing which position a company should actually take. Original points of view still require people who understand the market, can weigh evidence and are prepared to be accountable for their conclusions. The same goes for facts and public claims: every important number, product capability and regulatory statement needs verification before it is published.

The surveys suggest many teams have not drawn these lines. In the CMI survey, 54% cited ensuring accuracy as a challenge, 54% maintaining quality control and 52% maintaining brand voice. 37% said their organization had no guidelines for when AI should not be used, and 52% had no policy on disclosing AI use. Of the contributions marketers credited to AI, speed led at 78%; quality came last at 17%.

Automated outreach and public replies create a different risk. A plausible but incorrect message can reach a customer or regulator before anyone notices. And a team that replaces real customer conversations with AI summaries may lose the direct observations that make its strategy useful. The best role for AI is to prepare and test material, not replace the decisions or relationships behind it. The piece [Nothing sends without a person](https://lowob.com/research/nothing-sends-without-a-person/) sets out the approval rule.

> Teams that use AI to produce more output at the same quality mostly become louder.

## How a small team should set it up

Start with a shared, maintained source of truth: the company's products, approved claims, customer language, competitors and editorial standards. Then choose a few recurring tasks with clear inputs and outputs, such as turning customer calls into CRM notes or reviewing copy against an approved claims library.

Package each task so it runs the same way every time. Anthropic's Skills feature is one example of the format: it describes skills as "folders of instructions, scripts, and resources that Claude loads dynamically", and on Team and Enterprise plans an organization owner can provision them for every member. Other tools have equivalents. The tool matters less than writing the procedure down once.

Set a review rule before automating publication. Routine formatting might need a light check, while public claims or sensitive material may require an owner or legal reviewer. Store approved outputs so each new task builds on what the team already learned. The piece on [building a repeatable GTM workflow in Claude](https://lowob.com/research/claude-gtm-operating-system/) gives a weekly version.

## Honest expectations

The potential gains are meaningful: a small team can prepare research, drafts and administration faster. The gains are also bounded. The work that creates value, deciding what the company believes, talking to customers and choosing where to look, still takes people. Teams that use AI to do more of that second kind of work, with the time saved on the first, get ahead. Teams that use it to produce more output at the same quality mostly become louder. The analysis [AI did not fix your marketing](https://lowob.com/research/ai-made-average-marketing-cheaper/) makes that case in full.

## What **lowob** would do

- **Use AI on preparation and checking first.** Research, drafts, extraction and QC have clear inputs and reviewable outputs.
- **Expect speed. Quality still needs people.** Marketers credit AI with speed far more than quality; plan review accordingly.
- **Write the "do not use" rules.** Over a third of teams have none.
- **Keep a person on public claims.** Accountability for what is published cannot be delegated to a tool.

## Common questions

### How are marketing teams using AI in 2026?

Mainly for research and synthesis, first drafts and variants, structured extraction from notes, analysis assistance and quality control. In the 2026 CMI survey, 88% of B2B marketers said their organization uses AI content tools.

### What are the biggest risks of AI in marketing?

Inaccurate claims, loss of quality control and brand voice, and automated messages reaching customers unchecked. Accuracy and quality control were each cited by 54% of marketers as their top AI content problems.

### Can AI analyze customer interviews accurately?

For explicit, descriptive themes, often yes. A 2024 study found GPT-4 matched human coders on descriptive codes but fell well short on interpretive ones, so every theme should carry quoted evidence a person can check.

### How should a small marketing team start with AI?

Build a maintained source of approved facts and customer language, pick two or three recurring tasks with clear inputs and outputs, and set a review rule for anything that will be published.

## Sources and notes

- [Content Marketing Institute, B2B content and marketing trends research](https://contentmarketinginstitute.com/articles/b2b-content-marketing-trends-research), November 2026. CMI and MarketingProfs survey; 861 B2B marketers, fielded June to August 2026; mostly North American, self-reported.
- [McKinsey, The state of AI in 2025: Agents, innovation, and transformation](https://www.mckinsey.com/featured-insights/artificial-intelligence/the-state-of-ai-2025), November 5, 2025. 1,993 respondents in 105 countries; self-reported; consultancy research.
- [Kirsten et al., Decoding Complexity: Exploring Human-AI Concordance in Qualitative Coding](https://arxiv.org/html/2403.06607v1), March 2024. Preliminary workshop paper; 47 German interview transcripts; GPT-3.5 and GPT-4.
- [DEPT, How AI agents are solving marketing's quality control crisis](https://www.deptagency.com/insight/how-ai-agents-are-solving-marketings-quality-control-crisis/), April 22, 2025. Agency publication; client figures are DEPT's own and not independently verified.
- [Anthropic, What are skills?](https://support.claude.com/en/articles/12512176-what-are-skills), help center article, accessed November 2026. Vendor documentation; no update date shown.
- The job table is **lowob**'s framework.

## Changelog

- Jun 11, 2026: First published.

## Related research

- [AI Agents in Marketing: What They Can Do Now, Task by Task](https://lowob.com/research/ai-agents-in-marketing-what-they-can-do-now/)
- [The First AI Agent Should Be Boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/)
- [AI Made Your Marketing Mediocrity Cheaper](https://lowob.com/research/ai-made-average-marketing-cheaper/)
- [Run Your GTM Workflows Through Claude](https://lowob.com/research/claude-gtm-operating-system/)
- [Agency Types Explained: Full-Service to Specialist](https://lowob.com/research/agency-types-field-guide/)

## Next move

List every AI task your team ran last week. For each, write who reviewed the output before it was used. Any task with no named reviewer either gets one this week or stops.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
