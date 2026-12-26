# What Is Permission-Aware Retrieval?

Source: https://lowob.com/research/what-is-permission-aware-retrieval/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-23
Function: Strategy

> Summary: Permission-aware retrieval means AI search returns only what the asker could already open. How it works, why it inherits bad permissions, how to test it.

Permission-aware retrieval is search for AI systems that returns only the documents and records the requesting person could already open in the source system. It's the standard design for enterprise assistants and the right one, but it also inherits every bad permission your company has, so a pricing file shared with the whole firm, which was harmless while nobody could find it, becomes visible once an assistant can. Before you connect commercial content, audit its permissions, and test with a restricted user.

## What permission-aware retrieval means

An assistant that answers from company content retrieves the relevant material first and then writes from it, which is [retrieval-augmented generation](https://lowob.com/research/what-is-retrieval-augmented-generation/). Permission-aware retrieval adds one rule to that first step, which is that nothing comes back that the person asking couldn't open themselves.

To do that, the system needs three things for every item, which are the content, a list of who may see it, and a reliable map of who each person is and which groups they belong to. Microsoft's synced connectors ingest each item with "an access control list (ACL) that enforces permissions". Glean's indexing SDK takes a list of allowed users and groups for each document, and warns against flattening groups into user lists, because flattened lists go stale as memberships change.

There are four common approaches, and they're often combined.

| Approach | How it works | Strength | Weakness |
| --- | --- | --- | --- |
| Stored ACL filter | Permissions copied into the index; results filtered at query time | Fast at scale | Only as current as the last sync |
| Live source check | Each candidate result is checked with the source system before use | Reflects current access | Slower; costly across large result sets |
| Two-stage | Filter on stored ACLs, then verify the shortlist with the source | Speed with a current check | More moving parts |
| Partitioning | Separate stores or indexes per team, client or region | Hard boundary, simple to explain | Duplication; cross-team search is harder |

AWS's October 2026 post describes the two-stage design. The first stage applies ACLs stored in the index, because "real-time API calls for every document in the index would be too costly at scale". The second checks candidates against the source using the user's own token and drops any the user cannot open.

## Why it inherits bad permissions

The trouble is that permission-aware retrieval does exactly what it promises. Microsoft's own guidance says it is "important that you're using the permission models available in Microsoft 365 services, such as SharePoint, to help ensure the right users or groups have the right access". Before assistants, an overshared folder was protected by obscurity, because you had to know it existed to find it, and retrieval takes that protection away.

Timing is a second gap. AWS notes that pull-based syncs leave permissions out of date between runs, that some sources don't announce group changes, and that changes to a source's sharing model can expose content until connectors are updated. So someone who's been removed from a deal team may still be able to retrieve its files until the next sync.

## Why it matters for a commercial team

Commercial content gets exposed in its own way. Rate cards, discount reasons and client renewal threads get created quickly, in shared folders, by people who are moving fast, and while each one is mild on its own, together they're sensitive.

There's also a gap that user permissions can't close. A senior seller may legitimately open files for two competing clients, but an agent drafting for one of them still shouldn't retrieve the other's terms. Permission-aware retrieval answers "may this person see this?" It doesn't answer "should this task use this?" So for agents, scope retrieval to the account in hand as well as to the user. OWASP's guidance on cross-context leaks in shared stores points the same way.

Agents need their own identity too. If an agent retrieves on a shared service account, it sees what that account sees, which can be far more than the person asking is allowed to see. See [What Is Agent Identity?](https://lowob.com/research/what-is-agent-identity/).

## How to start

1. **Find the broad shares.** List commercial sites and folders shared with everyone in the company, or with anyone holding the link.
2. **Fix before connecting.** Narrow those shares first, and then connect.
3. **Test negatively.** Pick three documents a junior seller shouldn't see and search for them as that seller. Glean's documentation gives the same advice, and says to trust what the search returns over the upload response.
4. **Measure lag.** Remove someone's access to a test file and time how long the assistant keeps returning it.
5. **Log retrievals.** Keep a record of what was retrieved for whom, as OWASP recommends.

## What lowob would do

- **It returns only what the person could open.** That is the right design.
- **It inherits every overshare.** Retrieval removes the obscurity that used to protect them.
- **Permissions lag.** Indexes hold a snapshot from the last sync.
- **Scope agents by task too.** User permission doesn't stop an agent mixing one client's material into another's.

## Common questions

### What does permission-aware mean in AI search?

It means results are filtered so each user only gets content they already have permission to open in the original system, such as SharePoint, Google Drive or a CRM.

### Can Microsoft Copilot see files I don't have access to?

Microsoft says no, because Copilot only surfaces organizational data you have at least view permission for. The risk is files you do have access to but were never meant to see, because of broad sharing.

### How do you test permission-aware retrieval?

Search as a restricted user for documents that user shouldn't see, and confirm they never appear. Then revoke access to a test file and time how long it can still be retrieved.

## In the news

- October 7, 2026 · AWS Machine Learning Blog [AWS on access control for retrieval with Amazon Quick and Bedrock](https://lowob.com/news/#2026-10-07-aws-on-access-control-for-retrieval-with-amazon-quick-and-b) Vendor-written, but a useful pattern: the retriever should only see what the person asking is allowed to see.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources and notes

- [Microsoft Learn, Data, privacy and security for Microsoft 365 Copilot](https://learn.microsoft.com/en-us/deployoffice/privacy/microsoft-365-copilot), accessed November 2026. Vendor documentation.
- [Microsoft Learn, Copilot connectors overview](https://learn.microsoft.com/en-us/microsoftsearch/connectors-overview), accessed November 2026. Vendor documentation.
- [AWS Machine Learning Blog, Rethinking access control for RAG with Amazon Quick and Amazon Bedrock](https://aws.amazon.com/blogs/machine-learning/rethinking-access-control-for-rag-with-amazon-quick-and-amazon-bedrock/), October 7, 2026. Vendor-authored; describes AWS's own design.
- [Glean Developer Platform, Indexing SDK permissions](https://developers.glean.com/libraries/indexing-sdk/permissions), accessed November 2026. Vendor documentation.
- [OWASP GenAI Security Project, LLM08:2025 Vector and Embedding Weaknesses](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/), 2025. Community security reference.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Permission-Aware Retrieval?. **lowob**. Published November 16, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-permission-aware-retrieval/](https://lowob.com/research/what-is-permission-aware-retrieval/)

BibTeX

```
@online{lowob2026whatispermissionawareret,
  author  = {{lowob RESEARCH}},
  title   = {What Is Permission-Aware Retrieval?},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/what-is-permission-aware-retrieval/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the update date, because this page already cited sources newer than the old one.
- Nov 16, 2026: First published.

## Next move

Ask a junior member of your commercial team to search the assistant for "discount", "rate card" and "renewal". Anything they shouldn't have seen marks the first folder to fix.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
