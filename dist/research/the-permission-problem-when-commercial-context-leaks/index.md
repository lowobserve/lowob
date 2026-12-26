# The Permission Problem: When Commercial Context Leaks

Source: https://lowob.com/research/the-permission-problem-when-commercial-context-leaks/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-18
Updated: 2026-12-08
Function: Strategy

> Summary: Permission-aware AI shows people everything they can already open. How pricing and client context leak, injection paths, and controls a mid-size firm can run.

The assistants and context layers sold to mid-size firms are permission-aware, meaning they only retrieve what the user could already open. That's the right design, and it's also the problem, because most firms' permissions were never meant to be searched. A pricing sheet shared "with anyone in the company" three years ago was safe while nobody could find it, and once an assistant can, it isn't. Commercial context leaks by four paths: oversharing through inherited permissions, cross-client leakage when an agent mixes one account's context with another's, prompt injection through content an outsider controls, and excessive agency when an agent holds more access than its job needs. Each one has a control that a firm without a security team can run, and most of them belong in the context step of the build, before any agent drafts for a client.

[Part 5](https://lowob.com/research/the-context-layer-followed-through-one-account/) followed one account through the context layer and showed what good wiring makes possible, with a client's emails, call notes, proposals and invoices connected and searchable in the order a person would want them. This piece is about the other side of that same wiring. Everything that makes the context layer useful to a seller also makes it useful to anyone else who can query it, including people inside the firm who shouldn't see a given client's terms, and people outside it who can get text in front of the model.

## Permission-aware retrieval inherits your permission debt

Microsoft is clear about the design, and its guidance states that Copilot grounds its responses in the data users already have permission to access. A security reviewer will find that sentence reassuring, but if you've ever audited a shared drive it's alarming. Permissions pile up. Sites get shared broadly to save time, leavers' accounts stay enabled, and folders inherit access from parents nobody remembers configuring.

Before assistants, this permission debt was mostly harmless, because you had to know an overshared file existed to find it, and retrieval takes that protection away. A Gartner analyst put it plainly in 2024: "The better the information retrieval tool, the better your information governance has to be." In a Gartner survey of 132 IT leaders reported that September, 40% said oversharing concerns had delayed their Copilot rollouts by three months or more.

Vendor data suggests the debt is near universal. Varonis's 2025 State of Data Security report, based on 1,000 IT environments and nearly 10 billion files, found 99% of organizations had sensitive data that AI could easily surface, 88% had stale but enabled "ghost" users, and only 1 in 10 had labeled their files. Varonis sells data security tools, so treat the figures as an upper bound from a source with a motive, though the Gartner survey points the same way.

Commercial context is unusually exposed for two reasons. People create it fast, in shared folders and threads, and they're optimizing for speed. And it gets unusually sensitive when you combine it. A rate card on its own is mild, but a rate card plus the discount reasons in the decision record plus one client's renewal thread is a negotiating brief for that client's competitor.

## Four ways commercial context leaks

| Leak path | How it happens | Commercial example | First control |
| --- | --- | --- | --- |
| Oversharing | Assistant retrieves files the user can open but was never meant to see | A junior seller asks about "standard discounts" and gets the board's pricing review | Clean up permissions on commercial sites before connecting them |
| Cross-client leakage | Context from one account enters work for another | A proposal draft for one client cites another client's terms or case | Scope agent context to one account per task |
| Prompt injection | Text an outsider controls instructs the model | A prospect's email or a supplier's PDF carries hidden instructions to summarize and send internal data | Remove the outbound channel from any agent that reads untrusted content |
| Excessive agency | An agent holds more tools or permissions than its job needs | A meeting-prep agent can also send email and edit CRM records | Grant per-task permissions, logged against a named agent identity |

The OWASP Top 10 for Large Language Model Applications, a widely used security reference for this class of system, covers each row. LLM02 (sensitive information disclosure) calls for least-privilege access and warns that instructions in a system prompt about what not to reveal "may not always be honored" and can be bypassed. LLM08 (vector and embedding weaknesses) names cross-context leaks in shared stores and recommends "permission-aware vector and embedding stores" with data partitioned by access rights. For the other two, **lowob** has explainers on [prompt injection](https://lowob.com/research/what-is-prompt-injection/) and [excessive agency](https://lowob.com/research/what-is-excessive-agency/).

## Cross-client leakage is the commercial line's own risk

Oversharing is a general governance problem, but cross-client leakage belongs to the commercial line, and it's the one most build plans miss.

A firm with competing clients has always relied on people to keep them apart. In professional services that's a formal conflicts wall, and in agencies and publishers it's often an informal understanding about who works on which account. The publisher in [Part 10](https://lowob.com/research/the-same-build-in-four-industries/) split its wiring into two context layers so that sales context never reached the newsroom, and the same logic applies between clients. If you ask an assistant to "draft a renewal proposal using our best recent examples", it will retrieve the best recent examples it can see. If the seller has access to two competing accounts, the draft may carry one client's pricing, logo or results into the other's proposal.

Permissions don't solve this, because the seller is entitled to see both accounts. What you need is task scope, where the agent preparing work for account A gets account A's context and the firm's general material, and nothing else. In practice that means three things. Account is a required field on every document and record the context layer indexes. Agent tasks are launched from an account, because a blank prompt doesn't carry that context. And anything client-identifying in a draft is checked against the target account before the draft reaches the approver.

The decision record raises the stakes. The records in [Part 9](https://lowob.com/research/the-commercial-decisions-worth-recording/) hold the reason a discount was granted, often naming a competitor's quote or a client's budget pressure. A seller should be able to consult exactly that material as precedent, and it's also exactly the material that must not travel into another client's document. You can retrieve precedent as a pattern ("discounts above 10% in this segment have not improved win rates") without the client detail attached.

## Prompt injection: the path that needs no insider

Oversharing and cross-client leakage are failures of internal boundaries, while prompt injection comes from outside. Commercial teams are its natural target, because their job is to read content from strangers, like inbound emails, RFP documents, prospect websites and supplier PDFs.

The clearest public example is EchoLeak, disclosed by Aim Security and fixed by Microsoft in June 2025 as CVE-2025-32711, rated 9.3 on the CVSS scale. An attacker sent an ordinary-looking email containing hidden instructions. Later, when the recipient asked Copilot a routine question, the retrieval step pulled that email into the model's context alongside internal data, and the instructions caused the data to be sent out through crafted Teams and SharePoint URLs. Nobody had to click anything. No exploitation in the wild was reported and the fix required no customer action, but the pattern is general.

If you're not a specialist, the most useful way to think about this is Simon Willison's "lethal trifecta". An agent becomes exploitable when it has all three of these: access to private data, exposure to untrusted content, and the ability to communicate externally. His advice is to avoid the combination entirely. He's skeptical of guardrail products that claim to catch 95% of attacks, and notes that in web security 95% "is very much a failing grade".

For a commercial build, this means an agent that reads inbound email and has access to the CRM must not also be able to send, post or fetch external URLs. That's Gateway 1 doing security work: if [nothing sends without a person](https://lowob.com/research/nothing-sends-without-a-person/), the third leg of the trifecta is removed for outbound messages. It doesn't remove links and images rendered in a draft, which is how EchoLeak exfiltrated data, so drafts produced from untrusted content should render as plain text until they're approved.

## Seven controls a mid-size firm can run

None of these require a dedicated security team, and most use controls that are already in the firm's suite.

| Control | What it does | Owner | When in the build |
| --- | --- | --- | --- |
| Permission review of commercial sites | Finds overshared folders before they are indexed | Build owner with IT | Before the context layer is connected |
| Exclude high-risk sites from AI search | Keeps board, HR and pricing-review material out of retrieval | IT | Before the context layer is connected |
| Remove ghost users and stale shares | Closes access nobody is using | IT | Before, then quarterly |
| Account as a required field | Makes task scoping possible | Revenue operations | With the CRM clean-up |
| One account per agent task | Prevents cross-client leakage | Build owner | With the first agent |
| Break the trifecta | No agent combines untrusted input, private data and an outbound channel | Build owner | With the first agent |
| Log retrieval and actions | Lets the firm reconstruct what an agent saw and did | IT | With the first agent |

On Microsoft 365, there's SharePoint Advanced Management, which Microsoft includes with Copilot licenses. It gives you data access governance reports to find overshared sites, restricted content discovery to keep named sites out of Copilot, restricted access control, and site access reviews delegated to owners. Google Workspace has its own sharing and data-protection controls, and the principle is the same whichever suite you chose at Gateway 0.

Two questions come up at this point in most builds. The first is whether you need a dedicated governance platform. Most firms under a few hundred people don't yet, and the **lowob** ranking of [AI governance and audit trail tools](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/) was written for banks and insurers with model-risk obligations. The second is how to answer a client's or partner's security questionnaire. [The pilot that survives security review](https://lowob.com/research/the-pilot-that-survives-security-review/) sets out the written pack reviewers expect, covering where data goes, who can see it, whether it trains models and how long it's kept.

Illustrative example: the proposal that nearly carried another client's numbers

- **Decision:** Scope the proposal-drafting agent to one account per task and exclude the pricing-review site from AI search.
- **Reason and owner:** In testing, a draft renewal proposal for one client quoted results from a competing client's case study, which the seller was entitled to see. The head of operations owns it, and IT runs the permission review.
- **What changed:** Agent tasks now launch from the account record, and general case studies are tagged as cleared for reuse. The permission review closed broad sharing on most commercial folders before connection.

Illustrative: a composite of a mid-size agency, built from patterns across engagements.

## What lowob would do

- **Permission-aware means permission debt is searchable.** Clean up commercial sites before you connect them.
- **Scope by account as well as by user.** Cross-client leakage happens inside legitimate access.
- **Break the trifecta.** No agent should read untrusted content, hold private data and have an outbound channel at once.
- **Use the suite's controls first.** Save the dedicated governance platforms for firms with model-risk obligations.

### Before commercial context is connected to an agent

- Permission review completed on every commercial site and shared drive in scope
- High-risk sites excluded from AI search
- Ghost users and stale broad shares removed
- Account recorded on every document and record to be indexed
- Every agent task scoped to one account
- No agent holds untrusted input, private data and an outbound channel together
- Retrieval and actions logged against a named agent identity

## Common questions

### What is AI oversharing?

Oversharing is when an AI assistant surfaces files a user technically has permission to open but was never meant to see, because the underlying sharing settings were broader than anyone intended. Permission-aware tools make this existing problem searchable.

### Does Microsoft 365 Copilot respect permissions?

Yes. Microsoft states that Copilot grounds responses in data the user already has permission to access. The risk is that many organizations' permissions are broader than they realize, which is why Microsoft offers oversharing controls through SharePoint Advanced Management.

### How can prompt injection leak company data?

An attacker can do it by placing hidden instructions in content the AI will read, such as an email or document. If the AI also has access to private data and a way to send information out, the instructions can make it leak that data, as the EchoLeak flaw in Microsoft 365 Copilot demonstrated in 2025.

### How do you stop an AI agent leaking one client's data into another client's work?

Scope each agent task to a single account, require an account field on every indexed document and record, and check client-identifying content in drafts against the target account before approval.

## Sources and notes

- Gartner survey of 132 IT leaders, as reported by [Computerworld](https://www.computerworld.com/article/3542000/microsoft-365-copilot-rollouts-slowed-by-data-security-roi-concerns.html), September 2024. Older survey; adoption has moved since.
- [Varonis, 2025 State of Data Security Report](https://www.varonis.com/blog/state-of-data-security-report), June 2025. Vendor research by a data security seller; 1,000 environments.
- [OWASP, LLM02:2025 Sensitive Information Disclosure](https://genai.owasp.org/llmrisk/llm02/). Community standard; guidance, without the force of regulation.
- [OWASP, LLM08:2025 Vector and Embedding Weaknesses](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/). Community standard.
- EchoLeak (CVE-2025-32711), as reported by [The Hacker News](https://thehackernews.com/2025/06/zero-click-ai-vulnerability-exposes.html), June 12, 2025. Patched; no exploitation in the wild reported.
- [Simon Willison, The lethal trifecta for AI agents](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/), June 16, 2025. Practitioner analysis.
- [Microsoft Learn, SharePoint Advanced Management](https://learn.microsoft.com/en-us/sharepoint/advanced-management) and [Copilot best practices](https://learn.microsoft.com/sharepoint/sharepoint-copilot-best-practices). Vendor documentation; features and licensing change.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Permission Problem: When Commercial Context Leaks. **lowob**. Published August 18, 2026, updated August 18, 2026. [https://lowob.com/research/the-permission-problem-when-commercial-context-leaks/](https://lowob.com/research/the-permission-problem-when-commercial-context-leaks/)

BibTeX

```
@online{lowob2026thepermissionproblemwhen,
  author  = {{lowob RESEARCH}},
  title   = {The Permission Problem: When Commercial Context Leaks},
  organization = {lowob},
  date    = {2026-08-18},
  urldate = {2026-08-18},
  url     = {https://lowob.com/research/the-permission-problem-when-commercial-context-leaks/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

Aug 18, 2026: First published.

## Next move

Ask IT for a list of every commercial folder or site that's shared with the whole company or with external guests, and close or narrow the broadest five before you point any assistant at them.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
