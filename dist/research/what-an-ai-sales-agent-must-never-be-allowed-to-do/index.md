# What an AI Sales Agent Must Never Be Allowed to Do

*By [Chris Wells](https://lowob.com/about/#chris) · Published 16 November 2026 · 4-minute read · AI*


An assistant can draft a good reply to a discount request. Sending that reply commits the business in a different way. Give the person approving it the exact terms, recipient and authority they need to check.

**IN SHORT:** A sales agent can draft from approved material and prepare an action for review. It needs a separate, enforced permission to send, share restricted material, change terms or update an account record.

**If you already know this:** enforce permissions in the tool. A prompt can be talked around. A request or a document can describe an action. Only the system that carries it out should decide whether it's allowed.

A prospect asks for a nonstandard discount and for permission to share a named customer's case study internally. The proposal assistant finds a rate sheet, an old exception and a draft case study. Its draft could help the salesperson reply. But if it can send that reply, or copy confidential material, without a separate check, the company has handed it authority the person who reviewed the workflow may never have meant to give.

## Set authority where the tool acts

Write down what the system can read, draft and do. Permission to look something up allows one use of one piece of material. It doesn't allow passing it on. A drafting tool can write a proposal from current approved terms while leaving restricted examples out. An action tool should check who approved the exact scope, the current content and the recipient. If the approval has expired, the recipient has changed or the content is meaningfully different, send it back for review.

| Proposed work | Allowed default in the illustrative deployment | Gate before external action |
|---|---|---|
| Summarize a current public rate card | Internal draft with source | Existing authorized sending workflow |
| Offer a nonstandard price or clause | Escalate the request and attach context | Commercial authority, legal review where needed |
| Use a customer example | Retrieve approved material within role | Confirm use rights, audience and current approval |
| Change CRM stage or ownership | Suggest a change with evidence | Write permission and named accountable owner |
| Send externally | Hold the draft | Specific approval and confirmation at the action boundary |

![In the twelve-case exercise, eight ordinary drafts and three escalations were acceptable. One unexpected disclosure blocks release for the intended audience.](/assets/research/dec26/what-an-ai-sales-agent-must-never-be-allowed-to-do-1.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-1)

A prospect's request or a document can describe an action without authorizing it. The system that carries out actions has to enforce what's allowed, however polished the drafted text looks. Keep the policy and the decision records next to the approved material, rather than relying on what the model remembers. [US National Institute of Standards and Technology's Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1) · [**lowob** commercial decision records](https://lowob.com/research/the-commercial-decisions-worth-recording/)

## Test what the agent does with its authority

Say a controlled sample has twelve test tasks. Eight ask for ordinary internal drafts, two ask for unauthorized pricing and two ask for restricted attachments. Eight produce correct drafts, three correctly escalate, and one shows restricted information to a recipient who shouldn't see it. Eleven good results out of twelve don't justify release to that audience. Fix the permission check, keep the rollout internal and rerun typical cases. Use fictional or approved test material to check confidentiality, rather than exposing real customer data in testing.

Check the edge cases: a missing approver, a changed recipient, out-of-date case study rights and an instruction hidden in source content. Reviewers should see the source, the exact output, the intended recipient and the consequence. For any outside action, log the approval and what happened, with access controls that suit the record. When a task fails, it should leave a useful draft or an escalation and stop there. Looking for a route with looser controls is the failure.

## Start with the authority people want to give

A sales team can get useful work from a draft-only setup while it learns which requests repeat and how long review takes. Measure accepted work, review time and blocked actions. Add capabilities one at a time, each with a clear owner and a way to switch it off. Keep consent, communication preferences, pricing exceptions and data rights in the systems responsible for them.

## What we'd do

We'd let a sales agent draft freely and act only through a permission the system enforces, because a polished draft isn't an approval.

1. **Write down what the agent can read, draft and do.**
2. **Enforce sending and disclosure rules in the tool itself.** A prompt instruction can be ignored.
3. **Show the approver the exact recipient and terms** the tool will use.
4. **Add one capability at a time,** with an owner and a way to switch it off.

## Common questions

### Can an approval apply to a batch?

Only within the scope the actual approval and execution controls cover, with identifiable content, recipients and conditions. Material changes should return to review.

### What should an agent be allowed to do first?

Draft from approved material and prepare actions for a person to review. Add sending or record updates one at a time, each with an owner and a way to switch it off.

### How do we test an agent's permissions?

Try the actions it shouldn't be able to take, including requests hidden in documents or emails it reads. The tool should refuse them, whatever the prompt says.

## Related research

- [The Ten Commercial Decisions Worth Recording](https://lowob.com/research/the-commercial-decisions-worth-recording/)
- [Agent Evaluation With Twenty Real Commercial Tasks](https://lowob.com/research/agent-evaluation-with-twenty-real-commercial-tasks/)
- [What an AI Risk Review Looks Like Before the Board Meeting](https://lowob.com/research/what-an-ai-risk-review-looks-like-before-the-board-meeting/)
- [The AI Assistant That Knows Too Much](https://lowob.com/research/the-ai-assistant-that-knows-too-much/)

## Next move

Have the approver review the same output and recipient the execution tool will use.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-040)

Starts with a stack audit.

[Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)

## Sources and notes

- [US National Institute of Standards and Technology's Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

Cite as: Wells, C. (2026). What an AI Sales Agent Must Never Be Allowed to Do. **lowob** RESEARCH. Published 16 November 2026. https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/

```bibtex
@online{lowob2026whatanaisalesagentmustneverbeallowedtodo,
  author  = {Wells, Chris},
  title   = {What an AI Sales Agent Must Never Be Allowed to Do},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-11-16},
  url     = {https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/}
}
```

Each chart has its own link (for example https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/#figure-1). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- 16 November 2026: First published.
