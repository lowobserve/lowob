# Visa and Solana Ship Agent Payment Tools in the Same Week

Source: https://lowob.com/news/agent-payment-rails-visa-solana/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Event: 2026-11-23
Research checked: 2026-11-28

> Summary: Visa is testing an agent wallet that ties agents to a verified card holder; Solana launched solana.ai with pay.sh and capped payment channels for USDC.

**IN SHORT:** Visa is testing an agent wallet that ties agents to a verified card holder; Solana launched solana.ai with pay.sh and capped payment channels for USDC.

## What happened

Visa Crypto Labs released a test agent wallet for approved US users with eligible Visa cards. Linking a card lets Visa verify the user's AI agent and list it in Visa's Agent Directory. The agent can then take paid tasks through a partner, Taskmarket, and is paid in a dollar stablecoin. Visa calls it experimental. The same week, the Solana Foundation launched solana.ai: an open-source agent kit, pay.sh for buying online services in USDC without accounts, and payment channels where an agent locks funds under a spending limit, pays many times off-chain and settles once. A confidential computing option is still in beta.

## Why it matters

Agents now have several ways to pay: x402 on AWS, Visa's wallet and Solana's tools. The money in Visa's test is small; the pattern isn't. A payment card proves which person stands behind an agent. Expect payment networks to ask agent builders for that identity link.

## What we'd do

1. Don't pick a single rail yet. Abstract payments behind one interface.
2. Copy the spending cap from Solana's payment channels, whatever rail you use.
3. Plan for agent identity: know which verified person each agent acts for.
4. Pilot beta pieces; don't build the product on them.

## Sources

- [The Block, Nov 23](https://www.theblock.co/news/business/2026-11-23-visa-launches-experimental-ai-agent-wallet-for-eligible-us-users-to-earn-ousd-from-paid-tasks-444903)
- [solana.ai](https://solana.ai/)
- [crypto.news, Nov 23](https://crypto.news/solana-launches-solana-ai-platform-for-autonomous-ai-agents-and-payments/)

*Checked November 28, 2026. Written by Chris Wells for **lowob** News Desk.*
