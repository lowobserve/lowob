# Banks Are Putting AI Agent Risk on Their Customers. Here's What That Means for Agent Builders

Source: https://lowob.com/news/banks-shift-ai-agent-liability-to-customers/
Publisher: lowob (https://lowob.com/)
Published: 2026-11-29
Updated: 2026-12-23

> Summary: Citi, PNC and Wells Fargo now hold customers liable for what third-party AI agents do in their accounts. What that means if you build agents.

**IN SHORT:** Citi, PNC and Wells Fargo changed their terms so customers are liable for what third-party AI agents do in their accounts, and Citizens warned its customers of the same thing.

![Steps: Make read-only access the default and sell it as a feature.; Build a clear revoke button and give users a dated record that they used it.; Keep a log of every action the agent took and for whom.; Decide in writing what you'll cover if your agent causes a loss, and put it in the sales deck.](https://lowob.com/assets/news/visuals/banks-shift-ai-agent-liability-to-customers-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## What happened

In the week of November 18, Citi updated its online user agreement so that customers who give a third-party AI agent access to their account are responsible for what it does, including what hackers do if the tool leaks the login. Citizens emailed customers a similar warning that week, and PNC changed its terms on November 18. JPMorgan and Bank of America had announced similar policies in October. Wells Fargo's updated agreement took effect November 24. American Banker reported that its customers stay liable unless they can show they turned off the agent's access. Citi's own agents are treated differently: customers can use them without taking on the extra liability.

## Why it matters

The bank has moved the loss onto the customer, who may well try to move it onto you, and Citi is also making its own agents the safer choice. So if your product logs into bank accounts, be ready for the first sales question to be about what happens when it goes wrong, ahead of what it does.

It helps to walk through one bad day. Say a customer connects your agent on Monday, disconnects it on Wednesday, and money leaves the account on Friday. Under the Wells Fargo terms as reported, the customer has to show that access was turned off. If all your app shows is a grayed-out toggle, they can't, and they'll come to you for proof.

So the record needs four things: the time access was granted, the time it was revoked, confirmation that the stored login or token was deleted, and every action in between. Send it to the customer by email when they disconnect, because they'll need it when they may no longer have an account with you.

Read-only access takes away most of the direct risk, since an agent that can't move money can't send it to the wrong place. It doesn't remove the leak problem, though, because Citi's terms also cover what a hacker does with a login your tool exposed. If you can avoid storing bank passwords at all, do that first.

## What lowob would do

1. Make read-only access the default and sell it as a feature.
2. Build a clear revoke button and give users a dated record that they used it.
3. Keep a log of every action the agent took and for whom.
4. Decide in writing what you'll cover if your agent causes a loss, and put it in the sales deck.

## If you already know this

Wells Fargo's own page couldn't be read, so its terms here come from the press report.

## Go deeper

- [Build your AI stack](https://lowob.com/synapse/builder/) with the **lowob** SYNAPSE stack builder
- [Visa and Solana Ship Agent Payment Tools in the Same Week](https://lowob.com/news/agent-payment-rails-visa-solana/)

## Sources

- [TechCrunch, Nov 18](https://techcrunch.com/2026/11/18/more-banks-says-customers-using-ai-agents-are-on-their-own-even-if-they-get-hacked/)
- [American Banker](https://www.americanbanker.com/news/wells-fargo-wants-customers-to-prove-theyve-revoked-ai-agents)

*Checked November 28, 2026. Written by **lowob** NEWSDESK.*
