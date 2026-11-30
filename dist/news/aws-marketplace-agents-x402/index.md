# AWS Lets AI Agents Buy From Its Marketplace and Pay on the AWS Bill

Source: https://lowob.com/news/aws-marketplace-agents-x402/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Event: 2026-11-21
Research checked: 2026-11-28

> Summary: Agents can now buy some AWS Marketplace products per request using x402, with spending limits, approvals and logs, billed on the normal AWS invoice.

**IN SHORT:** Agents can now buy some AWS Marketplace products per request using x402, with spending limits, approvals and logs, billed on the normal AWS invoice.

## What happened

AWS announced on November 19 that AI agents can find and buy some AWS Marketplace products themselves, paying per request in US dollars on the buyer's monthly AWS bill. Payments use x402, a web standard built on the HTTP 402 "payment required" code: the seller replies with a price, the agent checks it against a spending limit its owner set, then pays. Every purchase is logged. It covers fixed per-request prices for now. Sellers must list on AWS Marketplace and add AWS's x402 kit. AWS also added a checkout agent that asks a person to confirm, plus approval rules for large or unusual purchases.

## Why it matters

Selling to an agent just got much easier: no contract, no procurement review, and the spend lands on a bill the customer already pays. It also sets the buyer's expectations for any agent that spends money: a budget per task, a human sign-off above a threshold, and a record of every payment.

## What we'd do

1. If you sell an API, data feed or agent tool, price one product per request and test the listing.
2. If you build agents, copy the controls: spend caps, approval thresholds, purchase logs.
3. Watch which categories sell; they show what agents are trusted to buy unsupervised.

## If you already know this

Buyers don't need a stablecoin wallet. x402 began as a crypto payments standard; AWS made it work on an ordinary invoice.

## Sources

- [AWS Marketplace blog, Nov 19](https://aws.amazon.com/blogs/awsmarketplace/aws-marketplace-helps-humans-and-agents-buy-deploy-and-transact/)
- [AWS Machine Learning blog, Nov 19](https://aws.amazon.com/blogs/machine-learning/enable-ai-agents-to-pay-for-aws-marketplace-x402-products-with-amazon-bedrock-agentcore-payments/)

*Checked November 28, 2026. Written by Chris Wells for **lowob** News Desk.*
