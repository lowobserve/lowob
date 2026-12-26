# AWS Lets AI Agents Buy From Its Marketplace and Pay on the AWS Bill

Source: https://lowob.com/news/aws-marketplace-agents-x402/
Publisher: lowob (https://lowob.com/)
Published: 2026-11-29
Updated: 2026-12-23

> Summary: AI agents can buy some AWS Marketplace products per request using x402, with spending limits and logs, billed in US dollars on the normal AWS invoice.

**IN SHORT:** Since November 19, 2026, agents can buy some AWS Marketplace products per request using x402, with a spending limit set in advance and every purchase logged, billed on the normal AWS invoice.

![Steps: If you sell an API, data feed or agent tool, price one product per request and test the listing.; If you build agents, copy the controls: spend caps, approval thresholds, purchase logs.; Watch which categories sell; they show what agents are trusted to buy unsupervised.](https://lowob.com/assets/news/visuals/aws-marketplace-agents-x402-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## What happened

AWS announced on November 19 that AI agents can find and buy some AWS Marketplace products themselves, paying per request in US dollars on the buyer's monthly AWS bill. Payments use x402, a web standard built on the HTTP 402 "payment required" code: the seller replies with a price, the agent checks it against a spending limit its owner set, then pays. Every purchase is logged. It covers fixed per-request prices for now. Sellers must list on AWS Marketplace and add AWS's x402 kit. AWS also added a checkout agent that asks a person to confirm, plus approval rules for large or unusual purchases.

## Why it matters

Selling to an agent just got easier, because it can pay per request and the spend lands on a bill the customer already pays. It's also a good guide to what buyers may expect from any agent that spends money, which is a budget per task, a human sign-off above a threshold and a record of every payment.

There's one gap to ask about. AWS's Marketplace post describes spending limits and logs for x402 purchases, and it describes approval rules and a checkout that needs a person to confirm, but it doesn't say those approval rules apply to x402 purchases. So if your finance team needs a sign-off step, test that before you give an agent a budget.

It also helps to work out how fast small prices add up. As an illustration, a data lookup priced at $0.02 costs $2 for 100 calls and $200 for 10,000. A person would notice the second number, but an agent stuck in a loop wouldn't. Set the limit from the job, so if a task should need about 50 lookups, cap it near $1 and not at the monthly budget.

Per-request pricing suits something an agent can use straight away, such as a lookup, a file or a single check. If your product needs onboarding, a security review or negotiated terms, a [private offer](https://lowob.com/research/aws-marketplace-first-private-offer/) is still the better route.

## What lowob would do

1. If you sell an API, data feed or agent tool, price one product per request and test the listing.
2. If you build agents, copy the controls: spend caps, approval thresholds, purchase logs.
3. Watch which categories sell, because that will show you what agents are trusted to buy unsupervised.

## If you already know this

Buyers don't need a stablecoin wallet. x402 began as a crypto payments standard, and AWS made it work on an ordinary invoice.

## Go deeper

- [How to Close Your First AWS Marketplace Private Offer](https://lowob.com/research/aws-marketplace-first-private-offer/)
- [Visa and Solana Ship Agent Payment Tools in the Same Week](https://lowob.com/news/agent-payment-rails-visa-solana/)
- [AWS and Anthropic Let Enterprises Run Claude in Their Own Data Centers](https://lowob.com/news/aws-anthropic-claude-on-premises/)

## Sources

- [AWS Marketplace blog, Nov 19](https://aws.amazon.com/blogs/awsmarketplace/aws-marketplace-helps-humans-and-agents-buy-deploy-and-transact/)
- [AWS Machine Learning blog, Nov 19](https://aws.amazon.com/blogs/machine-learning/enable-ai-agents-to-pay-for-aws-marketplace-x402-products-with-amazon-bedrock-agentcore-payments/)

*Checked November 28, 2026. Written by **lowob** NEWSDESK.*
