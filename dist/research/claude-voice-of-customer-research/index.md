# Your Customers Already Wrote Your Messaging. Claude Can Help You Find It.

Source: https://lowob.com/research/claude-voice-of-customer-research/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-29
Updated: 2026-12-23
Function: Strategy

> Summary: A method for voice-of-customer research with Claude: extract before summarizing, quote every finding, cluster by buying situation, compare with your copy.

To use Claude for voice-of-customer research, have it pull fixed fields with quoted excerpts from your calls, tickets, reviews and lost-deal notes before it summarizes anything. Then cluster what you find by buying situation and compare the customers' language with your own. A small 2024 study found GPT-4 matched human coders on explicit themes but fell short on interpretive ones, so every finding needs its quote.

![Steps: Extract before summarizing. Ten fields per conversation, each with a quote and a source.; Trust explicit, check interpretive. In a 2024 study, GPT-4 matched people on what was said.; Cluster by situation. Triggers often explain buying speed better than firmographics.; Run the disagreement report monthly. Your copy against their words, with both sides quoted.](https://lowob.com/assets/research/visuals/claude-voice-of-customer-research-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

The usual way goes from the inside out. The product team describes what was built, the founder explains the vision, and marketing turns those descriptions into benefits. Then sales finds out that buyers use completely different language for the problem.

You rarely come up with your strongest messaging in a workshop, because your customers already have the words for it. They can tell you what was happening before they searched for a solution, what made it urgent, what else they tried, what made them skeptical and what outcome finally mattered. The hard part is that this evidence is scattered across call transcripts, emails, support tickets, community channels, reviews, CRM notes and private conversations.

Claude is particularly useful for working through all of that as a qualitative research layer, provided your team uses a disciplined method and doesn't just ask for a generic summary. The **lowob** piece on [positioning vs messaging vs branding](https://lowob.com/research/positioning-vs-messaging-vs-branding/) covers which of the three this work fixes.

## Build the evidence set

A good place to start is with material that records what customers actually said:

- discovery and sales-call transcripts
- onboarding and implementation notes
- churn interviews and lost-deal explanations
- support requests and community questions
- product reviews, your own and competitors'
- successful customer emails and public forum discussions.

Remove information the model shouldn't receive, follow your company's data policies, and keep current customers, prospects, churned users and non-buyers separate, since those groups may describe the same product very differently. If the material comes through connectors, note that Anthropic's documentation says Claude "inherits each person's permissions from the connected service", and that connected services process data under their own terms. The researcher's access sets the boundary of the evidence set, so check it covers what the study needs and nothing it shouldn't.

A Claude Project is a practical place to keep all this, with the evidence set in its knowledge base and the extraction schema in its instructions, so every analyst works from the same material and rules. To collect lost-deal explanations properly, see the **lowob** explainer on [win-loss analysis](https://lowob.com/research/what-is-win-loss-analysis/).

## Do not ask for "key themes" yet

If you ask for a general theme summary first, the evidence gets compressed too early. Start with structured extraction, and have Claude record ten fields for every conversation.

| Field | What to capture |
| --- | --- |
| Situation before | What was happening before they looked for a solution |
| Trigger | The event that created urgency |
| Job | What they were trying to get done |
| Cost of inaction | What leaving the problem unresolved would cost |
| Alternatives | What they considered or tried |
| Objections and risks | Fears, doubts, perceived risks |
| Problem in their words | The exact phrases used |
| Desired outcome | What success looks like to them |
| Proof required | What they needed to believe it would work |
| Stakeholders | Who else was involved in the decision |

Require short supporting excerpts and source labels for every field, so a human reviewer can tell a repeated pattern from a polished inference.

Here's a prompt to start with. Give Claude one conversation at a time:

"Read this conversation and fill in ten fields: situation before, trigger, job, cost of inaction, alternatives, objections and risks, problem in their words, desired outcome, proof required, stakeholders. For each field, give a short exact quote, who said it and the file name. If the conversation doesn't cover a field, write 'not said'. If you're inferring something the person didn't say outright, mark it 'inferred'. Don't summarize or name themes yet."

Keep the "not said" and "inferred" labels, because an empty field tells you what to ask on the next call, and anything marked inferred should go to a person first. If you only have a handful of interviews on one subject and want themes with counts, the free [customer interview skill](https://lowob.com/research/ground-control/skills/customer-interview-synthesis/) is a quicker way in.

There's some evidence for why this matters. In 2024, Elisabeth Kirsten and colleagues compared GPT-3.5 and GPT-4 with human coders, using material from 47 interviews. On the most descriptive of three coding tasks, the two human coders agreed at a Cohen's kappa of 0.97 and GPT-4 reached 0.94 to 0.97. On the most interpretive task, the humans agreed at 0.63 and GPT-4 reached 0.55 to 0.58. On the task in between, GPT-3.5 came up with as many as 47 codes that weren't in the codebook, while GPT-4 produced two. The study was small and the models are now older, but it fits the method here, where explicit statements extract well and inferred meaning needs a person.

Anthropic's own prompting guidance points the same way, and for long documents it advises asking Claude "to quote relevant parts of the documents first before carrying out its task". Teams building on the API can go further with its Citations feature, which returns the exact passages behind each claim, and the documentation says citations "are guaranteed to contain valid pointers to the provided documents". You still have to read what a pointer leads to, because it only shows where a claim came from, and whether the claim is a fair reading is a separate check.

## Cluster by buying situation. Demographics tell you less.

Teams often segment evidence by company size or industry, since those fields are already in the CRM. Those attributes can matter, but they don't necessarily explain how people behave, and the more useful clusters often come from the buying situation:

| Buying situation | What it usually changes |
| --- | --- |
| A new executive has been hired | Appetite for change; a short window to act |
| A product is approaching launch | A fixed deadline and low tolerance for risk |
| An incumbent vendor failed | Skepticism; proof matters more than vision |
| New regulation changed the risk calculation | Compliance and legal join the buying group |
| A partnership created unexpected demand | Capacity is the constraint, more than budget |
| A team is overwhelmed by manual work | Time saved is the outcome that sells |
| Revenue pressure created a deadline | Speed to value outranks features |

These triggers help explain why two otherwise similar companies move at different speeds. Ask Claude to assign each conversation to a situation, quote the evidence and flag any that fit none, since the unassigned pile is where new situations show up first.

## Convert the findings into a message architecture

Once someone has reviewed the evidence, turn it into five layers.

**Problem.** Use the customer's clearest description of what is not working.

**Consequence.** State the operational, financial, reputational or long-term cost.

**Change.** Explain what becomes possible after the problem is resolved.

**Mechanism.** Describe how the product creates that change without drowning the buyer in features.

**Proof.** Match evidence to the buyer's perceived risk.

Take "AI-powered community intelligence", which describes a capability. "See emerging customer complaints across Discord, Reddit and Telegram before they become a launch problem" describes a situation, consequence and outcome a buyer can recognize. The **lowob** piece on [positioning for complex markets](https://lowob.com/research/positioning-for-complex-markets/) covers how these layers sit under a positioning statement.

## Create a disagreement report

One of the most valuable things you can do with Claude is compare your internal messaging with what people outside the company say. Give it the website, the main deck and the extraction output, and ask it to find:

1. phrases the company uses that customers never use
2. problems customers repeat that the website barely mentions
3. benefits marketing emphasizes that do not influence decisions
4. objections sales encounters that content never addresses
5. segments whose language differs enough to need separate messaging.

Each item should cite both sides, meaning your company's sentence and the customers' quotes. That doesn't mean copying every customer phrase literally. Customers understand their pain better than they understand how the solution is built, and your company still needs judgment, but the messaging should start from a market reality people can recognize.

## Make voice-of-customer research continuous

Don't run this once and call the positioning done. Set up a monthly workflow that classifies new calls and community conversations with the same schema, compares them with the previous period and reviews them for new language. Track which phrases show up in successful deals, which objections are growing and which promised outcomes correlate with retention. If you package the schema and steps as a Claude Skill, the method stays identical month to month, which is what makes the comparison valid. The **lowob** piece [Claude is not your intern](https://lowob.com/research/claude-gtm-operating-system/) shows where this fits in a weekly GTM system.

This pays off more when the findings update sales enablement, landing pages, product education, content priorities and the questions you ask on future calls. Claude lets you get through far more of what customers say, but you still have to decide what belongs in your messaging, so keep talking to them directly.

## What lowob would do

- **Extract before summarizing.** Ten fields per conversation, each with a quote and a source.
- **Trust explicit, check interpretive.** In the 2024 study, GPT-4 matched human coders on what was said but fell short on what it meant, so have a person review anything inferred.
- **Cluster by situation.** Triggers often explain buying speed better than firmographics do.
- **Run the disagreement report monthly.** Your copy against their words, with both sides quoted.

## Common questions

### How do you use AI for voice-of-customer research?

Gather transcripts, tickets, reviews and lost-deal notes, then have the model extract fixed fields per conversation with quoted excerpts and source labels. Only cluster and summarize after that, with a person reviewing each theme against its quotes.

### Can Claude analyze customer interview transcripts accurately?

On what people said outright, yes, going by one small 2024 study in which GPT-4 matched human coders on explicit, descriptive coding. The same study found it fell short on interpretive judgments, so require quotes and have a person review any inferred theme. It tested GPT-4 and not Claude, so check a sample of your own transcripts by hand first.

### What should a voice-of-customer analysis extract?

The situation before, the trigger, the job, the cost of inaction, alternatives, objections, the problem in the customer's words, the desired outcome, the proof required and the stakeholders.

### How often should voice-of-customer research be updated?

**lowob** suggests monthly for most B2B teams. You classify new conversations with the same schema, compare with the previous period, and update messaging, enablement and content wherever the language has shifted.

## Sources and notes

- [Kirsten et al., Decoding Complexity: Exploring Human-AI Concordance in Qualitative Coding](https://arxiv.org/html/2403.06607v1), March 2024. Preliminary workshop paper; 47 German interview transcripts; GPT-3.5 and GPT-4.
- [Anthropic, Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct), accessed November 2026. Vendor documentation.
- [Anthropic, Citations](https://platform.claude.com/docs/en/build-with-claude/citations), accessed November 2026. Vendor API documentation; the guarantee covers pointers to source text. The accuracy of the claim is yours to check.
- [Anthropic, About connectors](https://support.claude.com/en/articles/11176164), help center article, accessed November 2026. Vendor documentation.
- [Anthropic, What are projects?](https://support.claude.com/en/articles/9517075), help center article, accessed November 2026. Vendor documentation.
- The extraction schema, situation clusters, message architecture and disagreement report are **lowob**'s method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Your Customers Already Wrote Your Messaging. Claude Can Help You Find It. **lowob**. Published July 29, 2026, updated December 23, 2026. [https://lowob.com/research/claude-voice-of-customer-research/](https://lowob.com/research/claude-voice-of-customer-research/)

BibTeX

```
@online{lowob2026claudevoiceofcustomerres,
  author  = {{lowob RESEARCH}},
  title   = {Your Customers Already Wrote Your Messaging. Claude Can Help You Find It.},
  organization = {lowob},
  date    = {2026-07-29},
  urldate = {2026-07-29},
  url     = {https://lowob.com/research/claude-voice-of-customer-research/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a copyable extraction prompt built from the ten fields.
- December 23, 2026: Added the human agreement scores from the 2024 study, and made clear it was one study and tested GPT-4, not Claude.
- Jul 29, 2026: First published.

## Next move

Pull ten recent discovery-call transcripts and run the ten-field extraction on each, with quotes required. Then put the "problem in their words" column next to your homepage headline and count how many customers used any of its words.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
