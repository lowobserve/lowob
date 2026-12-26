# Ireland's Data Regulator Says Training AI on Private Messages Breaks GDPR

Source: https://lowob.com/news/ireland-dpc-ai-training-private-messages/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-07
Updated: 2026-12-23

> Summary: Ireland's data regulator said training AI on private messages is a serious intrusion that breaks GDPR, and that several firms dropped such plans.

**IN SHORT:** On December 4, 2026, Ireland's Data Protection Commission called training AI on private communications a serious intrusion that doesn't comply with GDPR, and says several unnamed tech firms dropped plans to do it.

![Steps: Write down what your product trains on and what it never trains on.; Describe how you handle messages from third parties who never signed up.](https://lowob.com/assets/news/visuals/ireland-dpc-ai-training-private-messages-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## What happened

Ireland's Data Protection Commission (DPC) oversees most big US tech firms for the whole EU under GDPR (Europe's privacy law). On December 4 it said training AI models on private communications is a "serious intrusion" and isn't GDPR-compliant. It says several companies that planned to train on private messages have committed not to, and several have committed not to train on sensitive data such as health information. It didn't name them. It also warned that connecting AI agents to email and direct messages gives them access to people who never agreed to it.

## Why it matters

If your agent or notetaker reads inboxes or chats, expect European buyers to ask what you train on and how you treat messages from people who aren't your customer.

## What lowob would do

1. Write down what your product trains on and what it never trains on.
2. Describe how you handle messages from third parties who never signed up.

When you write this down, keep training and storage apart, because buyers mix them up and the DPC's statement is about training. A promise not to train on messages says nothing about how long you or your model provider keep them. OpenAI's API, for example, keeps abuse monitoring logs for up to 30 days by default, which is covered in **lowob**'s guide to [zero data retention](https://lowob.com/research/what-is-zero-data-retention/).

A one-page answer can cover four things:

- **Training:** what customer data is used to train any model, yours or a vendor's, and what never is.
- **Storage:** what's kept after the agent reads a message, where, and for how long.
- **Other people:** what happens to messages from someone who wrote to your customer and never agreed to an AI reading them.
- **Off switch:** how a customer disconnects a mailbox, and what's deleted when they do.

If you can't fill in the third one, sort that out first, as it's the point the DPC raised about agents connected to email and direct messages.

## If you already know this

The statement sets no deadline and no fine. Read it as a preview of where the DPC and its EU peers are heading on enforcement.

## Read next

- [What Is Zero Data Retention (ZDR)? Vendor Policies Compared and How to Verify a Claim](https://lowob.com/research/what-is-zero-data-retention/)

## Go deeper

- [Build your AI stack](https://lowob.com/synapse/builder/) with the **lowob** SYNAPSE stack builder

## Sources

- [Data Protection Commission statement, Dec 4](https://www.dataprotection.ie/en/dpc-statement-ai-agents-other-personalised-intelligence-tools-and-ai-model-training)

*Checked December 7, 2026. Written by **lowob** NEWSDESK.*
