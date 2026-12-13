# What an AI Agent Should Hand Off When a CRM Record Is Wrong

Source: https://lowob.com/research/agent-account-record-exception-handoff/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Function: Revenue
Research checked: 2026-11-29

> Summary: When an agent finds a CRM field that contradicts a signed document, it should flag, not fix. The handoff fields to include, permissions and how to close the loop.

<section id="answer">

**When an AI agent finds a CRM record that contradicts a source document, it should flag the conflict, not fix it.** A good handoff shows both values with their sources and times, the decision affected, the owner who must verify, and the response expected. A human updates the system of record.

</section>

**IN SHORT:** "Data may be inaccurate" creates more work; silently replacing a value can corrupt a forecast. A structured exception gets the right person to the right document quickly, and the next brief should show the confirmed value and why.

## Key facts

| | |
| --- | --- |
| Example conflict | CRM renewal June 30 vs amendment July 31 |
| Handoff fields | Account and field, evidence, decision affected, owner, response |
| Agent permission | Read and draft exceptions, not modify |
| Measure | Valid fixes, time to resolve, repeat problems |
| Close the loop | Next brief shows the confirmed value and source |


![Key facts: Example conflict: CRM renewal June 30 vs amendment July 31; Handoff fields: Account and field, evidence, decision affected, owner, response; Agent permission: Read and draft exceptions, not modify](https://lowob.com/assets/research/batch-3/agent-account-record-exception-handoff.svg)

## How should an agent report bad data in the CRM?

A CRM field and a signed document disagree. The useful thing an agent can do is shorten the time between noticing it and someone resolving it. An alert that says "data may be inaccurate" creates a second research task. An alert that replaces the value can send the wrong information into a forecast. There's a better handoff between the two.

Say a draft brief finds a June 30 renewal date in the CRM and July 31 on the amendment attached to the account. Show both dates, their source references and times, and why the difference matters. Flag any downstream decision that depends on the date. Route it to the person who owns the field, with a practical deadline if there's an upcoming review.

| Handoff field | Example |
|---|---|
| Account and field | Acme Supply · renewal date |
| Conflicting evidence | CRM: June 30 · uploaded amendment: July 31 |
| Decision affected | July forecast and timing of procurement outreach |
| Owner | Account owner verifies the operative document and updates the system |
| Expected response | Confirmed date, source reference and correction timestamp |

Set the handoff boundary before launch. Keep ambiguous, expired or inaccessible evidence visibly unresolved. Separate an agent's ability to read a record from permission to modify it. During a pilot, we'd let the agent create a draft exception and require a human to decide what the CRM should say. Then measure how many exceptions led to legitimate fixes, how long they took and how often the same problem reappeared.

Close the loop in the next brief. It should show the corrected value and the reference used to confirm it. If a reviewer dismissed the alert, they should be able to say why. Otherwise the workflow will recreate the same uncertainty every week with a more polished explanation.

## Give the operator a reproducible exception

A June-to-July renewal disagreement is only useful if the owner knows which two records differ and which decision depends on them. Require the person who resolves the conflict to record the accepted evidence and effective date.

Test that the assistant flags the dispute without changing the system of record. Confirm the next brief reflects the approved value and preserves the reason for the change.

## What we'd do

1. Separate the agent's permission to read records from permission to change them.
2. Define the exception format: field, both values with sources, decision affected, owner, deadline.
3. Route each exception to the field's owner, not a general queue.
4. Require the resolver to record the accepted evidence and effective date.
5. Track how many exceptions led to real fixes and how often the same problem returns.

## Common questions

**Should AI agents update CRM records automatically?**
Not during a pilot. Let them flag conflicts and require a person to decide what the record should say.

**What makes a useful data-quality alert?**
Both conflicting values, where each came from, why it matters and who should resolve it.

**What if the reviewer dismisses the alert?**
They should record why, so the same exception isn't raised again next week.

**How do you measure exception handling?**
Share of alerts that led to legitimate fixes, time to resolve, and how often the same issue reappears.

## Next move

Find one field in your CRM that sales and finance often disagree on. Write the exception format for it before any agent touches it.

Related: [The commercial operating rhythm](https://lowob.com/research/the-commercial-operating-rhythm/)

## Sources

- [NIST Generative AI Risk Management Profile](https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf)

*Written by Chris Wells, **lowob**.*
