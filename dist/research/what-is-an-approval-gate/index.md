# What Is an Approval Gate for AI Agents?

Source: https://lowob.com/research/what-is-an-approval-gate/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-04
Updated: 2026-12-23
Function: Distribution

> Summary: An approval gate pauses an AI agent before a chosen action so a named person can approve, edit or reject it. How frameworks build one, and where to place it.

An approval gate is a checkpoint where an AI agent pauses before a chosen action, such as sending an email or updating a price, until a named person approves, edits or rejects it. The decision and the evidence behind it are logged. It's Gateway 1 in The Build Order, which means nothing an agent produces leaves the company until a person has approved it.

## What an approval gate means

An agent works in a loop, where it reasons, calls a tool, observes the result and continues, and an approval gate interrupts that loop at a defined tool call. The agent proposes the action and its arguments, a person looks at the proposal and decides, and only then does the action run.

The idea isn't new, since a deal desk does the same for discounts and a publishing workflow does it for articles. What's new is that agent frameworks now give you the mechanism directly.

OpenAI's Agents SDK documents a `needs_approval` setting on tools. When a call needs approval, "execution pauses", and the pending items appear as interruptions. The application then calls approve or reject and resumes the run. Pending state can be stored "in a database or queue", so an approval can wait hours without the agent holding a session open.

LangChain's middleware takes the same approach, with four decision types. Approve runs the tool "with the original arguments as proposed by the agent". Edit lets the reviewer "modify the tool arguments before execution". Reject skips the call and returns feedback to the agent. The fourth, respond, returns a person's reply without running the tool, so the first three are the ones a gate needs. The documentation states that "human-in-the-loop requires checkpointing to handle interrupts".

| A gate is | A gate is not |
| --- | --- |
| A pause before a named action | A review of the agent's reasoning after the fact |
| Three outcomes: approve, edit, reject | A single "OK" button |
| A logged decision with an approver | A chat message saying "looks fine" |
| Placed by action type and risk | Applied to every step, which breeds rubber-stamping |

## Why it matters for a commercial team

Start with the security case. OWASP lists excessive agency sixth in its 2025 Top 10 for LLM applications, and its mitigations include requiring approval for high-impact actions and "complete mediation", meaning authorization should sit in the downstream system "rather than relying on an LLM to decide if an action is allowed". In plain terms, software has to enforce the gate, because a request in a prompt can be ignored.

Then there's the regulatory case. Article 14 of the EU AI Act requires that overseers of high-risk systems can "disregard, override or reverse the output", and for Annex III high-risk systems that applies from December 2, 2027. Most commercial uses aren't high-risk under the Act, but the ability to override is a sensible baseline for any agent that acts.

The commercial case is simpler, because a wrong email to a prospect, or a quote at the wrong price, usually costs more than the time to approve it. Products now put the choice in front of you, and HubSpot's prospecting agent offers "Review emails: you'll review and approve each message before it goes out" or "Send without review". Someone in your firm decides which, and that decision should itself be recorded.

One technical caution from OpenAI's documentation is that "Approval permits a tool call to execute; it does not guarantee exactly-once execution." Tools with side effects, such as sending email, need safeguards against running twice.

## Where to place gates

Place gates by action type, whichever agent is acting. The autonomy level on **lowob**'s dial (0 answer, 1 draft, 2 act with approval, 3 act and report, 4 act alone) is set per task.

| Action | Reversible? | Suggested level | Gate |
| --- | --- | --- | --- |
| Summarize an account for a seller | Yes | 0 or 1 | None; output stays internal |
| Draft a follow-up email | Yes, until sent | 2 | Approve, edit or reject before sending |
| Update CRM stage or close date | Yes, with history | 2, then 3 on evidence | Approve until error rate is known |
| Send a quote or price | Hard to reverse | 2 | Approver from the discount matrix |
| Post publicly or contact a new prospect list | No | 2 | Named owner; batch approval with spot-checks |

Three design rules keep the gate useful. Show the approver the sources the agent used, so checking doesn't mean redoing the work, and make rejecting as quick as approving. Then track edit and return rates for each task, because an approval rate on its own rises with fatigue as well as quality.

### When can a gate come off?

When a second person has been rechecking approved items for long enough to trust the error rate, and only for that one task. **lowob**'s guide to [approval for AI agents](https://lowob.com/research/nothing-sends-without-a-person/) uses a 5% spot-check in its example, so if your team approves 400 CRM updates a month, someone rechecks 20 of them.

One clean month doesn't tell you much, though. If one update in ten were wrong, you'd still have about a 12% chance of finding nothing in a sample of 20. After three clean months, or 60 checks, that chance is under 1%, which is a much better reason to move CRM updates from level 2 to level 3. Keep the gate on anything that reaches a client or carries a price, because those can't be corrected quietly afterward.

## What lowob would do

- **Enforce the gate in software.** A prompt that asks the agent to wait isn't a control.
- **Offer three outcomes.** Approve, edit and reject, each logged with the approver.
- **Gate by action, whichever agent acts.** External, irreversible and priced actions come first.
- **Record the setting itself.** Choosing "send without review" is a decision with an owner.

## Common questions

### What is an approval gate in AI?

A checkpoint where an AI agent pauses before a specified action until a person approves, edits or rejects it, with the decision logged.

### How do you add human approval to an AI agent?

Most agent frameworks let you mark specific tools as needing approval, so the run pauses at that tool call, stores its state, and resumes once a person decides.

### Which AI agent actions need human approval?

Actions that leave the company, are hard to reverse or carry a price: client emails, quotes, public posts and changes to contracts or payments.

### Does an approval gate slow agents down?

It adds review time, but only to the gated actions. Internal drafts and summaries usually need no gate, so a lot of the work can run without one.

## Sources and notes

- [OWASP Gen AI Security Project, LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/), 2025. Community security standard.
- [OpenAI Agents SDK (Python), Human-in-the-loop](https://openai.github.io/openai-agents-python/human_in_the_loop), undated. Vendor developer documentation.
- [LangChain, Human-in-the-loop](https://docs.langchain.com/oss/python/langchain/human-in-the-loop/index.html), undated. Vendor developer documentation for an open-source framework.
- [HubSpot Knowledge Base, Use the prospecting agent](https://knowledge.hubspot.com/prospecting/use-the-prospecting-agent?cid=482), undated. Vendor product documentation.
- [European Commission AI Act Service Desk, Article 14: Human oversight](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14). Official text; applies to high-risk systems only.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an Approval Gate for AI Agents? **lowob**. Published November 4, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-an-approval-gate/](https://lowob.com/research/what-is-an-approval-gate/)

BibTeX

```
@online{lowob2026whatisanapprovalgate,
  author  = {{lowob RESEARCH}},
  title   = {What Is an Approval Gate for AI Agents?},
  organization = {lowob},
  date    = {2026-11-04},
  urldate = {2026-11-04},
  url     = {https://lowob.com/research/what-is-an-approval-gate/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example for deciding when an approval gate can come off.
- Nov 4, 2026: First published.

## Next move

List every action your AI tools can take that reaches a client or changes a price, and write down for each one whether a person approves it first and whether that approval is logged.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
