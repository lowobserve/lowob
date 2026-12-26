# Visa and Solana Ship Agent Payment Tools in the Same Week

Source: https://lowob.com/news/agent-payment-rails-visa-solana/
Publisher: lowob (https://lowob.com/)
Published: 2026-11-29
Updated: 2026-12-23

> Summary: Visa is testing an agent wallet that ties agents to a verified card holder; Solana launched solana.ai with pay.sh and capped payment channels for USDC.

**IN SHORT:** As reported on November 23, 2026, Visa is testing an agent wallet that ties agents to a verified card holder, and Solana has launched solana.ai with pay.sh and capped payment channels for USDC.

![Steps: Don't pick a single rail yet.; Copy the spending cap from Solana's payment channels, whatever rail you use.; Plan for agent identity: know which verified person each agent acts for.; Pilot beta pieces; don't build the product on them.](https://lowob.com/assets/news/visuals/agent-payment-rails-visa-solana-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## What happened

Visa Crypto Labs released a test agent wallet for approved US users with eligible Visa cards. When you link a card, Visa can verify your AI agent and list it in Visa's Agent Directory, and the agent can then take paid tasks through a partner, Taskmarket, and get paid in a dollar stablecoin. Visa calls it experimental. The same week, the Solana Foundation launched solana.ai, which includes an open-source agent kit, pay.sh for buying online services in USDC without accounts, and payment channels where an agent locks funds under a spending limit, pays many times off-chain and settles once. A confidential computing option is still in beta.

## Why it matters

Agents now have several ways to pay, including x402 on AWS, Visa's wallet and Solana's tools. Visa's test is experimental and limited to approved US users, but the pattern matters because a linked card shows which person stands behind an agent. Expect payment networks to ask agent builders for that identity link.

Side by side, the three differ most in who vouches for the agent and what caps the spending:

| Route | Who stands behind the agent | What limits spending | How money moves |
| --- | --- | --- | --- |
| Visa's test wallet | An approved US user with a linked Visa card | It's a test, so check Visa's current terms | The agent earns a dollar stablecoin for paid tasks |
| Solana's payment channels | Not stated, and pay.sh works without an account | Funds locked under a set limit | USDC, paid many times off-chain and settled once |
| [x402 on AWS Marketplace](https://lowob.com/news/aws-marketplace-agents-x402/) | The AWS customer whose bill it lands on | A spending limit the owner sets | US dollars on the monthly AWS bill |

If your agent buys software for a company, the AWS route is the easiest place to start, because the limit, the log and the invoice already exist. If it makes a lot of tiny payments, look at the channel model first. Visa's test, as described, is about agents earning money, so don't plan purchases around it yet.

## What lowob would do

1. Don't pick a single rail yet. Keep payments behind one interface.
2. Copy the spending cap from Solana's payment channels, whatever rail you use.
3. Plan for agent identity: know which verified person each agent acts for.
4. Pilot beta pieces, but don't build the product on them.

## Go deeper

- [Agent Payment Protocols: x402, AP2 and Others](https://lowob.com/research/what-are-agent-payment-protocols/)
- [AWS Lets AI Agents Buy From Its Marketplace and Pay on the AWS Bill](https://lowob.com/news/aws-marketplace-agents-x402/)

## Sources

- [The Block, Nov 23](https://www.theblock.co/news/business/2026-11-23-visa-launches-experimental-ai-agent-wallet-for-eligible-us-users-to-earn-ousd-from-paid-tasks-444903)
- [solana.ai](https://solana.ai/)
- [crypto.news, Nov 23](https://crypto.news/solana-launches-solana-ai-platform-for-autonomous-ai-agents-and-payments/)

*Checked November 28, 2026. Written by **lowob** NEWSDESK.*
