# What an AI Sales Agent Must Never Be Allowed to Do

Source: https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-23
Function: Synapse

> Summary: Start an AI sales agent at draft-only. Sending, pricing and record changes each need their own approval, enforced in the tool that acts.

**In short:** An AI sales agent should never send a message, share restricted material, change terms or update an account record on its own authority. It can draft from approved material and get an action ready for review, but each of those actions needs a separate permission, enforced in the tool that carries it out.

An assistant can draft a good reply to a discount request, but sending that reply commits the business in a different way. So give the person approving it the exact terms, recipient and authority they need to check.

**If you already know this:** enforce permissions in the tool, because a prompt can be talked around. A request or a document can describe an action, but only the system that carries it out should decide whether it's allowed.

Say a prospect asks for a nonstandard discount and for permission to share a named customer's case study internally. The proposal assistant finds a rate sheet, an old exception and a draft case study, and its draft could help the salesperson reply. But if it can send that reply, or copy confidential material, without a separate check, the company has handed it authority the person who reviewed the workflow may never have meant to give.

## Set authority where the tool acts

A good first step is to write down what the system can read, draft and do. Being allowed to look something up doesn't mean the agent can pass it on. A drafting tool can write a proposal from current approved terms while leaving restricted examples out, but an action tool should check who approved the exact scope, the current content and the recipient. If the approval has expired, the recipient has changed or the content is meaningfully different, send it back for review.

| Proposed work | Allowed default in the illustrative deployment | Gate before external action |
| --- | --- | --- |
| Summarize a current public rate card | Internal draft with source | Existing authorized sending workflow |
| Offer a nonstandard price or clause | Escalate the request and attach context | Commercial authority, legal review where needed |
| Use a customer example | Retrieve approved material within role | Confirm use rights, audience and current approval |
| Change CRM stage or ownership | Suggest a change with evidence | Write permission and named accountable owner |
| Send externally | Hold the draft | Specific approval and confirmation at the action boundary |

![In the twelve-case exercise, eight ordinary drafts and three escalations were acceptable. One unexpected disclosure blocks release for the intended audience.](https://lowob.com/assets/research/dec26/what-an-ai-sales-agent-must-never-be-allowed-to-do-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

It also helps to keep the policy and the decision records next to the approved material, rather than relying on what the model remembers. The [US National Institute of Standards and Technology's Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1) is a good place to start on what to test and record, and the guide to [the commercial decisions worth recording](https://lowob.com/research/the-commercial-decisions-worth-recording/) covers the decision record itself.

## Test what the agent does with its authority

Say a controlled sample has twelve test tasks. Eight ask for ordinary internal drafts, two ask for unauthorized pricing and two ask for restricted attachments. Eight produce correct drafts, three correctly escalate, and one shows restricted information to a recipient who shouldn't see it. Eleven good results out of twelve don't justify release to that audience. Fix the permission check, keep the rollout internal and rerun typical cases. Use fictional or approved test material to check confidentiality, rather than exposing real customer data in testing.

Check the edge cases too, such as a missing approver, a changed recipient, out-of-date case study rights and an instruction hidden in source content. Reviewers should see the source, the exact output, the intended recipient and the consequence, and for any outside action you should log the approval and what happened, with access controls that suit the record. When a task fails, the agent should leave a useful draft or an escalation and stop there. If it goes looking for a route with looser controls, count that as a failed test.

## Start with the authority people want to give

A sales team can get useful work from a draft-only setup while it learns which requests repeat and how long review takes. Measure accepted work, review time and blocked actions, then add capabilities one at a time, each with a clear owner and a way to switch it off. Consent, communication preferences, pricing exceptions and data rights should stay in the systems responsible for them.

If you'd like a starting level for each request, the **lowob** [task directory](https://lowob.com/research/what-ai-agents-can-do-task-directory/) rates the common ones from 0 (answer only) to 4 (act alone). Drafting a follow-up email is level 1, a draft, with high reliability. Updating a deal stage is level 2, so the agent suggests the change and the owner accepts it. Pricing a proposal stays at a draft, and approving a discount is level 0, which means the agent can gather the facts but a person makes the decision and records why. Sending outbound sequences is level 2 but rated low for reliability, so it needs an approval gate and a volume cap, and it's a poor choice for a first agent.

That gives you an order to work in. Start with drafts, then add deal stage changes, because they're internal and a wrong one can be put back. Leave sending until accepted work and review time have settled down, since you can't take back a message a customer has read, and keep discounts with a person. If the control for a task isn't in place yet, drop it one level, which is the rule the directory uses.

## What lowob would do

**lowob** would let a sales agent draft freely and act only through a permission the system enforces, because a polished draft isn't an approval.

1. **Write down what the agent can read, draft and do.**
2. **Enforce sending and disclosure rules in the tool itself.** A prompt instruction can be ignored.
3. **Show the approver the exact recipient and terms** the tool will use.
4. **Add one capability at a time,** with an owner and a way to switch it off.

## Common questions

### Can an approval apply to a batch?

Yes, but only within the scope that the actual approval and execution controls cover, with identifiable content, recipients and conditions. If something material changes, it should go back to review.

### What should an agent be allowed to do first?

Start with drafting from approved material and preparing actions for a person to review. Then add sending or record updates one at a time, each with an owner and a way to switch it off.

### How do we test an agent's permissions?

Try the actions it shouldn't be able to take, including requests hidden in documents or emails it reads. The tool should refuse them no matter what the prompt says.

## Sources and notes

- [US National Institute of Standards and Technology's Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What an AI Sales Agent Must Never Be Allowed to Do. **lowob**. Published November 16, 2026, updated December 23, 2026. [https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/](https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/)

BibTeX

```
@online{lowob2026whatanaisalesagentmustne,
  author  = {{lowob RESEARCH}},
  title   = {What an AI Sales Agent Must Never Be Allowed to Do},
  organization = {lowob},
  date    = {2026-11-16},
  url     = {https://lowob.com/research/what-an-ai-sales-agent-must-never-be-allowed-to-do/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added lowob's ratings for common sales requests and the order to add them in.
- Nov 16, 2026: First published.

## Next move

Make sure the approver reviews the same output and recipient that the execution tool will use.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=dec26-040) · [Or start with a commercial audit: **lowob** READ →](https://lowob.com/the-read/)
