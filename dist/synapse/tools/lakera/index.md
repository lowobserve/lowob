# Lakera Review (2027)

Source: https://lowob.com/synapse/tools/lakera/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: Lakera's Community plan is free up to 10,000 requests a month and Enterprise is on quote. It's now part of Check Point. What to ask before you sign.

Lakera is free for up to 10,000 requests a month on its Community plan, and Enterprise is priced on request, checked December 23, 2026. It screens AI apps at runtime for prompt injection, jailbreaks and data leakage, and it's now part of Check Point.

**Verdict:** Buy Lakera if your agents read untrusted text such as email, web pages or tickets. Skip it if you need a published price above the free plan, because Enterprise is on quote. It's **lowob**'s top pick for prompt-injection defense.

**lowob take:** Think of a guardrail as your second line and not your first. Lakera catches a share of injection attempts and leaks, and limiting what the agent is allowed to do contains much of what gets through. Check Point owns it now, so before you sign a multi-year term, ask how Lakera Guard will be sold and supported on its own.

## Key facts

| Category | Prompt-injection defense for agents |
| --- | --- |
| **lowob** verdict | Top pick for prompt-injection defense |
| Best for | Agents that read untrusted text such as emails, web pages and tickets. |
| Pricing | Community is free, up to 10,000 requests a month; Enterprise on quote. Checked Dec 23, 2026. |
| What sets the bill | API requests screened |
| Watch out for | Detection reduces risk. Limiting what an agent can do still matters most. |
| Owner | Check Point |
| Notes | Changed hands; free tier |
| Website | [www.lakera.ai](https://www.lakera.ai) |
| Last reviewed | Dec 14, 2026 |

## Lakera pricing in 2027

Prices come from [Lakera's pricing page](https://platform.lakera.ai/pricing), checked December 23, 2026. It lists Community at $0 a month and asks you to get in touch for Enterprise.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Community | $0 per month | Free | 10,000 requests a month, 8,000-token limit, hosted by Lakera, community support, EU data residency |
| Enterprise | Custom | Not published | Flexible volume, hosted or self-hosted, SSO, role-based access, EU or US data residency |

**Free option:** Community is $0 for up to 10,000 requests a month.

**What sets the bill:** You're paying by requests screened. If you screen both the input and the output of a turn, that counts twice.

**Worked cost:** You can't price Enterprise from the page, but you can size it. An agent handling 200 conversations a day at 5 turns each, screened on input and output, makes about 60,000 screening calls a month, which is six times the free allowance. At that volume, expect an Enterprise quote.

**Before you ask for that quote:** Try a free library on the same traffic. NeMo Guardrails and Guardrails AI are both open source under Apache 2.0, so there's no monthly request limit to run past, but you pay for the computing and any model calls, and you need someone who can run Python. NeMo Guardrails is the closer match to Lakera, because it detects jailbreaks and prompt injection and can check what goes into and comes out of the tools your agent calls. If injection attempts still get through on your own tasks, that's a good reason to pay for Lakera. **lowob**'s [guardrails comparison](https://lowob.com/research/llm-guardrails-tools/) has the test to run.

**Who it fits:** It's for teams adding prompt-injection and data-leak guardrails to LLM apps. If your team wants self-hosting, you have to buy Enterprise.

Before signing, get the price per 1,000 requests, the data region and the self-hosting terms in writing, and ask what changes under Check Point. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=synapse-pricing)

## Watch-outs in Lakera's terms

- Enterprise prices and volume limits aren't published, so get both in the quote.
- Self-hosting, SSO and role-based access are listed on Enterprise only.
- Community comes with EU data residency, and Enterprise offers the EU or the US, so check which you need if you have residency requirements.

**Ownership:** Lakera is now part of Check Point, and **lowob**'s [top 100 agent infrastructure tools](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/) lists it as sold under the name Check Point AI Guardrails. Lakera's own platform still showed the free plan on December 23, 2026, so ask whether Lakera Guard stays available as a standalone product and on what renewal terms.

## What Lakera is

Lakera provides runtime protection for AI applications, detecting prompt injection, jailbreaks and data leakage in inputs and outputs. It's now part of Check Point.

You'll find it in **lowob**'s stack map under [AI security, identity and governance](https://lowob.com/synapse/stack/ai-security-identity-and-governance/), in the governance layer. That's where prompt-injection defense, agent identity, compliance and the EU AI Act sit.

## Where it sits in lowob's picks

It's the top pick for prompt-injection defense in [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/). The reason is that it screens inputs and outputs for prompt injection and leaks at runtime, which every agent that reads untrusted text needs.

## Alternatives to Lakera

- [**Vanta**](https://lowob.com/synapse/tools/vanta/): not a replacement for Lakera, since it does a different job. It's **lowob**'s top pick for SOC 2 and ISO evidence, for companies facing enterprise security reviews.

For the same job, the free options are NeMo Guardrails and Guardrails AI. Credo AI, Holistic AI, Prisma AIRS, Prompt Security and Noma Security are also in this category, though **lowob** hasn't reviewed any of them yet. You can find each one listed in [AI security, identity and governance](https://lowob.com/synapse/stack/ai-security-identity-and-governance/).

## Where lowob RESEARCH covers Lakera

- [LLM Guardrails Tools Compared](https://lowob.com/research/llm-guardrails-tools/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)

## Common questions

**What does Lakera cost?** Lakera's Community plan is free for up to 10,000 requests a month, and Enterprise is on quote. Checked December 23, 2026.

**What does Lakera protect against?** Prompt injection, jailbreaks and data leakage, in both inputs and outputs. It suits agents that read untrusted text such as emails, web pages and tickets.

**Is Lakera enough to secure an agent?** No. Detection reduces risk, but limiting what an agent can do still matters most.

**Who owns Lakera?** Check Point, which [announced the deal on September 16, 2025](https://www.checkpoint.com/press-releases/check-point-acquires-lakera-to-deliver-end-to-end-ai-security-for-enterprises/).

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-lakera-synapse), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Lakera).

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want Lakera wired into the rest of the stack? A **lowob** SYNAPSE audit starts from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-lakera)

## Sources

- [Lakera: pricing](https://platform.lakera.ai/pricing), checked December 23, 2026
- [Lakera official site](https://www.lakera.ai)
- [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
