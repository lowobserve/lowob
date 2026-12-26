# GitHub Copilot pricing 2027: plans and AI Credits at $0.01

Source: https://lowob.com/research/github-copilot-pricing-2027/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-14

> Summary: GitHub Copilot pricing for 2027: Pro $10, Pro+ $39, Max $100, AI Credits at $0.01, how the flex allotment works, and a worked bill for a heavy user at $150.

**GitHub Copilot Pro costs $10 a month and includes $15 of AI Credits ($10 base plus $5 flex); Pro+ is $39 with $70, and Max $100 with $200.** Copilot Business is $19 a seat with 1,900 pooled credits and Copilot Enterprise $39 with 3,900. Extra usage is $0.01 per credit, and unused credits are forfeited each month.

**IN SHORT:** A credit is a cent, so the plan price buys the same amount of base credit, and the variable flex allotment is what makes higher plans cheaper for heavy users. A developer using $150 of credit pays $145 on Pro, $119 on Pro+ and $100 on Max. GitHub says flex may change.

**What this means for 2027:** Copilot is now a usage product with a seat attached. Pick the plan by how many dollars of credit each developer burns, not by features, and set a dollar budget on day one.

## Key facts

| Plan                                  | Price a month                                                               | Base credits                   | Flex allotment | Total included                      | Checked      |
|---------------------------------------|-----------------------------------------------------------------------------|--------------------------------|----------------|-------------------------------------|--------------|
| Free                                  | $0                                                                         | Limited chat and agent usage   | None           | No extra usage                      | Dec 14, 2026 |
| Pro                                   | $10                                                                        | $10                           | $5            | $15                                | Dec 14, 2026 |
| Pro+                                  | $39                                                                        | $39                           | $31           | $70                                | Dec 14, 2026 |
| Max                                   | $100                                                                       | $100                          | $100          | $200                               | Dec 14, 2026 |
| Business                              | $19 per granted seat                                                       | 1,900 credits per user, pooled | Not published  | $19 per seat, shared org-wide      | Dec 14, 2026 |
| Enterprise                            | $39 per granted seat                                                       | 3,900 credits per user, pooled | Not published  | $39 per seat, shared org-wide      | Dec 14, 2026 |
| Copilot access (eligible enterprises) | $0 for licensed GitHub Enterprise Cloud users, or $10 per user standalone | None                           | None           | Usage billed from the first request | Dec 14, 2026 |

One GitHub AI Credit is one cent. Extra usage is $0.01 per credit, so a $10 budget buys 1,000 credits. A 20-person team pays $380 a month on Business (20 × $19) for a shared pool of 38,000 credits, or $780 on Enterprise for 78,000.

## How do dollar-denominated credits work?

Agent mode, code review, the coding agent, Copilot CLI and Copilot Chat all draw on AI Credits, and how fast depends on the model and the task. Code completions and next-edit suggestions don't use credits at all, so a developer who mostly accepts inline suggestions may never touch the allowance.

Because the credit is pegged to a cent, the plan price and the base credits match: Pro's $10 buys $10 of base credit, Pro+'s $39 buys $39. The allowance resets on the first of each month, and [unused credits are forfeited](https://docs.github.com/en/copilot/concepts/billing/usage-based-billing-for-individuals). The same rule applies to the [shared pool](https://docs.github.com/en/copilot/concepts/billing/usage-based-billing-for-organizations-and-enterprises) on Business and Enterprise. Premium models such as Opus are listed on Pro+ and Max.

## What is the flex allotment?

Flex is extra usage on top of the base: $5 on Pro, $31 on Pro+ and $100 on Max. GitHub calls it "variable additional usage" and says flex allotments "may change over time". That makes flex the only part of the price that can move without a price change.

It also makes flex the main financial reason to upgrade. Without flex, every paid plan costs the same once usage passes its base: a developer burning $150 of credit pays $150 on Pro, Pro+ or Max alike (Max at $100 plus $50 extra, for example). With flex at today's levels, Pro+ beats Pro above about $44 of monthly usage, and Max beats Pro+ above about $131.

## What does a heavy user pay?

Take one developer who runs the coding agent and code review daily and uses $150 of credit a month, and a moderate user at $60:

| Monthly usage | Pro ($10) | Pro+ ($39) | Max ($100) |
|---------------|------------|-------------|-------------|
| $60          | $55       | $39        | $100       |
| $150         | $145      | $119       | $100       |

![Ranked chart of monthly Copilot bills: Pro, $60 of usage $55; Pro+, $60 of usage $39; Max, $60 of usage $100; Pro, $150 of usage $145; Pro+, $150 of usage $119; Max, $150 of usage $100. Includes flex allotments at December 2026 levels and extra usage at $0.01 a credit. Source: lowob RESEARCH from GitHub list prices.](https://lowob.com/research/github-copilot-pricing-2027/chart-copilot-heavy.svg)

For the heavy user, Max saves $45 a month against Pro, entirely because of its larger flex. If GitHub cut flex to zero, the three plans would bill the same $150 (Max's $100 base plus $50 extra) and the saving would disappear. Individual users can set a dollar budget for extra usage, and GitHub sends alerts at 75%, 90% and 100% of it.

Team plans work differently, because GitHub publishes no flex for them. The monthly bill for 20 developers, by average credit used per person:

| Average usage per developer | Business, 20 seats | Enterprise, 20 seats |
|-----------------------------|--------------------|----------------------|
| $19 or less                | $380              | $780                |
| $39                        | $780              | $780                |
| $60                        | $1,200            | $1,200              |

Enterprise costs $20 more per seat and includes exactly $20 more credit, so it never lowers the bill. Below $39 of average usage it costs more, and above that the two are level. Choose Enterprise for its [priority access to premium models](https://docs.github.com/en/copilot/get-started/plans), and choose Business if credit is the only reason. A solo developer using $60 a month does better on Pro+ at $39, but individual plans have no shared pool or admin spending controls.

## What **lowob** would do

Put everyone on Pro for a month with a budget set, read the usage report, then move only the developers above about $44 of usage to Pro+ and those above about $131 to Max. For teams, Business at $19 a seat pools 1,900 credits per user, so read the first month's pooled usage before deciding who needs more, and decide up front whether admins allow paid usage past the pool.

Two team settings need checking on day one:

- **Paid usage is on by default.** On Business and Enterprise, work continues at $0.01 a credit once the pool is empty. To stop at the pool, an admin has to [turn off the AI credits paid usage policy](https://docs.github.com/en/copilot/concepts/billing/usage-based-billing-for-organizations-and-enterprises). A $0 budget on a user is stricter: it blocks every feature that uses credits right away, including use of the included pool.
- **Code review billing moves to the organization.** From December 30, 2026, reviews by licensed members bill to the organization that owns the repository unless an admin [selects Member](https://github.blog/changelog/2026-11-25-copilot-code-review-billing-will-default-to-the-organization) first. Accounts without paid usage turned on stay on member billing.

Compare against other coding tools in the [best AI coding tools](https://lowob.com/research/best-ai-coding-tools-2026/) guide, read the [GitHub Copilot review](https://lowob.com/synapse/tools/github-copilot/), and see [Grok Build pricing](https://lowob.com/research/grok-build-pricing/); overage rules in general are covered in [how much an AI credit costs](https://lowob.com/research/ai-credits-explained/), and Copilot is tracked in the [AI Pricing Index](https://lowob.com/research/ai-pricing-index/).

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=ai-coding-spend&source=github-copilot-pricing-2027)

## Common questions

### How much is a GitHub AI Credit?

One cent. Extra usage beyond a plan's allowance costs $0.01 per credit, on individual and organization plans alike.

### What is the Copilot flex allotment?

Variable extra usage on top of the base credits: $5 a month on Pro, $31 on Pro+ and $100 on Max. GitHub says flex allotments may change over time.

### Do code completions use AI Credits?

No. Code completions and next-edit suggestions don't use credits. Agent mode, code review, the coding agent, Copilot CLI and Copilot Chat do.

### How much does Copilot Business cost?

Copilot Business is $19 per granted seat a month with 1,900 AI Credits per user, and Copilot Enterprise is $39 with 3,900. Credits go into a shared pool, and paid usage past the pool is on by default unless an admin turns it off. Checked December 14, 2026.

## Sources

- [GitHub: Copilot plans (checked December 14, 2026)](https://github.com/features/copilot/plans)
- [GitHub Docs: plans for GitHub Copilot (checked December 14, 2026)](https://docs.github.com/en/copilot/get-started/plans)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

- Dec 14, 2026: Copilot Business ($19) and Enterprise ($39) seat prices and pooled credits added; all prices rechecked.
- Dec 9, 2026: Published.
