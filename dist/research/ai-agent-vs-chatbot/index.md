# AI Agent vs Chatbot: The Difference That Matters to a Buyer

Source: https://lowob.com/research/ai-agent-vs-chatbot/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-22
Updated: 2026-12-23
Function: Strategy

> Summary: A chatbot answers in a conversation. An AI agent works toward a goal and acts in your systems. For a buyer, the difference is liability, controls and price.

A chatbot is a conversational interface that answers a person's questions, from a script or a language model. An AI agent is given a goal and works toward it, choosing its next step and acting through tools such as a CRM, a billing system or email. For a buyer, the useful question is what the system is allowed to change, because that sets the risk, the controls and the price.

## What the two terms mean

A chatbot holds a conversation. Older ones follow decision trees, and newer ones put a language model behind the window, often with retrieval over help articles. Either way, what you get out of it is a reply.

An agent holds a goal. OpenAI defines agents as "systems that independently accomplish tasks on your behalf": a model manages the workflow and makes decisions, and it has tools that reach external systems. The same guide places simple chatbots, single-turn model calls and sentiment classifiers outside the definition.

The line isn't the interface, since many agents are reached through a chat window. What separates them is whether the system can change something outside the conversation, like issuing a refund, updating a record or sending an email.

Say a customer asks for a refund on a late order. A chatbot can explain the refund policy and pass them to a person, so the thing to worry about is a wrong answer, which is what caught out Air Canada in the case below. An agent can look up the order, check it against the policy and issue the refund, or line it up for approval if it's over a limit you set. That saves someone the work, but a mistake now costs you money before anybody has read the chat.

|  | Chatbot | AI agent |
| --- | --- | --- |
| Starts from | A message | A goal, from a person or a trigger |
| Output | A reply | A completed task, or a task handed back |
| Touches other systems | Reads, if at all | Reads and writes through tools |
| Who decides the next step | The person in the chat | The agent, within set limits |
| Autonomy dial | 0 answer | 1 draft up to 4 act alone |
| Typical failure | A confident wrong answer | A wrong action taken with real permissions |
| Evidence needed | Conversation transcript | Trace of each decision, tool call and approval |

## Why the difference matters to a buyer

**Liability does not move to the software.** In Moffatt v. Air Canada (2024 BCCRT 149), the airline's chatbot wrongly told a customer he could claim a bereavement fare after travel, and the tribunal found negligent misrepresentation. It wrote that Air Canada "is responsible for all the information on its website", whether it "comes from a static page or a chatbot." The award was about CA$812, but the principle matters more than the sum. It's a small-claims ruling that doesn't bind other courts, though it's wise to assume you'll answer for what your agent does too.

**Regulated firms have duties a chatbot can break.** The [CFPB's June 2023 issue spotlight](https://www.consumerfinance.gov/about-us/newsroom/cfpb-issue-spotlight-analyzes-artificial-intelligence-chatbots-in-banking) found that all ten of the largest US commercial banks use chatbots. It warned they can give inaccurate information, miss when a consumer is invoking federal rights, and trap customers in loops with no route to a person. The spotlight is about chatbots and doesn't cover agents, but it says new technology should comply with existing consumer law, so the safer assumption is that an agent acting on an account has to meet the same duties.

**The controls differ in kind.** A chatbot needs content controls, which means scope limits, grounding in approved sources and a handoff to a human. An agent needs those plus action controls. OpenAI recommends rating each tool's risk and names two triggers for human intervention, which are exceeding failure thresholds and high-risk actions such as canceling orders or authorizing large refunds.

**The price depends on what the system does.** Agents are mostly sold as a fee plus metered usage today. In **lowob**'s [teardown of 20 agent pricing pages](https://lowob.com/research/ai-agent-pricing-teardown-2026/), read in November 2026, 14 paired a recurring fee with a usage allowance and only Fin charged purely per outcome, at $0.99. Zendesk and Gorgias also charge per resolution, on top of a helpdesk plan. Paying per resolution only works if someone defines a resolution and checks it.

## How to test a vendor's claim

Vendors use "agent" loosely, a pattern covered in [What is agent washing?](https://lowob.com/research/what-is-agent-washing/). You can settle most claims in one demo with five questions.

| Question to ask | Chatbot answer | Agent answer |
| --- | --- | --- |
| Which systems can it write to, with whose credentials? | None | A named list, with scoped service accounts |
| Does the path change for a different case? | No, same flow every time | Yes, steps vary with the input |
| What happens when a step fails? | Hands off to a person | Retries within a limit, then hands off |
| Which actions need approval first? | Not applicable | A named list, set by you |
| What record does each run leave? | Transcript | Decisions, tool calls, approvals and outcome |

## The lowob view

**lowob** treats both as parts of one loop: store (your data), wiring (the connections to it), record, reasoning and learning. A chatbot sits on the reasoning step and draws on the store through retrieval, and it rarely writes anything back. An agent touches every step, since it reads through the wiring and acts. It should then leave a record of what it decided, on what evidence, who approved it and what was expected, and the outcome flows back so the next run learns.

So when you're buying, the decision is about permissions, and labels tell you little. A system that only answers can start at dial level 0, with a clear handoff to a person. Anything that writes to a customer record, a price or an outbound message starts at level 1 or 2, with a person approving before it sends. Then move up one notch at a time, on evidence from the record.

## What lowob would do

- **Ask what it can change first.** If a system only replies, treat it as a chatbot, whatever the label says.
- **Assume you're liable for what it says and does.** A tribunal has already held a company responsible for its chatbot's answers.
- **Set action controls before you give an agent write access.** That means scoped credentials, approval lists and failure limits, on top of content controls.
- **Buy the record with the agent.** Each run should leave decisions, tool calls, approvals and the outcome.

## Common questions

### What is the difference between a chatbot and an AI agent?

A chatbot replies to messages in a conversation. An AI agent is given a goal and works toward it, choosing steps and acting in other systems through tools, within set limits.

### Is a company liable for what its chatbot says?

In Moffatt v. Air Canada (2024), a Canadian tribunal held the airline responsible for its chatbot's inaccurate answer. Rules vary by jurisdiction, but if you're the buyer you should assume the liability stays with you.

### Should a customer service team replace its chatbot with an AI agent?

Only for tasks where actions can be scoped, checked and approved. Keep the answering layer, add actions one at a time, and keep a person approving refunds, credits and anything irreversible.

## Sources and notes

- [OpenAI, A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf), 2025. Vendor guide; definitions and guardrail patterns.
- [Civil Resolution Tribunal of British Columbia, Moffatt v. Air Canada, 2024 BCCRT 149](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do), February 14, 2024. Primary small-claims decision; not binding outside its tribunal.
- [Consumer Financial Protection Bureau, Issue spotlight analyzes "artificial intelligence" chatbots in banking](https://www.consumerfinance.gov/about-us/newsroom/cfpb-issue-spotlight-analyzes-artificial-intelligence-chatbots-in-banking), June 6, 2023. US regulator report, since archived.
- The autonomy dial and the five vendor questions are **lowob**'s framework.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). AI Agent vs Chatbot: The Difference That Matters to a Buyer. **lowob**. Published October 22, 2026, updated December 23, 2026. [https://lowob.com/research/ai-agent-vs-chatbot/](https://lowob.com/research/ai-agent-vs-chatbot/)

BibTeX

```
@online{lowob2026aiagentvschatbot,
  author  = {{lowob RESEARCH}},
  title   = {AI Agent vs Chatbot: The Difference That Matters to a Buyer},
  organization = {lowob},
  date    = {2026-10-22},
  urldate = {2026-10-22},
  url     = {https://lowob.com/research/ai-agent-vs-chatbot/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added an example of how a chatbot and an agent would each handle a refund request.
- December 23, 2026: Corrected how agents are priced, using lowob's teardown of 20 pricing pages, and made clear the CFPB report covers chatbots and not agents.
- Oct 22, 2026: First published.

## Next move

Start by listing every chatbot or agent your customers or staff can reach, and note the systems each one can write to. Anything with write access and no named approver is the first thing to fix.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
