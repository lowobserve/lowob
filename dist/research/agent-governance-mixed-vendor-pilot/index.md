# Agent Governance Pilot Checklist for a Mixed-Vendor Stack

Source: https://lowob.com/research/agent-governance-mixed-vendor-pilot/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Function: Revenue
Research checked: 2026-11-29

> Summary: Test agent governance in a mixed stack: inventory, permissions, visibility and revocation in every connected system. Allowed and denied tests and what evidence to keep.

<section id="answer">

**In a mixed-vendor stack, test agent governance by proving four things in every connected system: you know the agent's identity and owner, it can reach an allowed account but not a forbidden one, actions are logged, and revoking access actually stops it everywhere, including queued jobs..**

</section>

**IN SHORT:** One vendor can show an agent as disabled while another integration still has access. Run allowed, denied and revoked tests with the real system owners, save timestamped evidence, and hold rollout until any difference is explained.

## Key facts

| | |
| --- | --- |
| Checks | Inventory, permission, visibility, revocation |
| Permission test | One allowed account, one that should be denied |
| Revocation ways | Disable account, withdraw grant, stop scheduled task |
| Also check | Queued jobs, storage and retained outputs |
| Framework | NIST AI RMF: govern, map, measure, manage |


![Key facts: Checks: Inventory, permission, visibility, revocation; Permission test: One allowed account, one that should be denied; Revocation ways: Disable account, withdraw grant, stop scheduled task](https://lowob.com/assets/research/batch-3/agent-governance-mixed-vendor-pilot.svg)

## How do you test AI agent governance across vendors?

A sales tool can say an agent has been disabled while an integration still has access to the source. We'd make that the first governance test. Draw the systems involved and identify who can see the agent, who supplies permissions and who can turn it off. Run the test with the administrators who actually own those systems.

Suppose the agent drafts an internal account brief from CRM and call notes. Use a limited test workspace and record the service identity, source grants, output location and reviewer. First verify that the agent can read one allowed account and cannot access a second account it shouldn't see. Then revoke access and try the same approved test again.

| Check | Evidence to save |
|---|---|
| Inventory | Identity, business owner and the two systems it can reach |
| Permission | One expected allowed case and one expected denied case |
| Visibility | Timestamped record of the test and who can review it |
| Revocation | Evidence that access stopped in each connected system |

NIST's AI Risk Management Framework is useful background for organizing risk work. The acceptance evidence still comes from the controls that apply to the actual deployment. Include the behavior of queued jobs and retained outputs when access is withdrawn. A vendor screenshot can document a setting. The drill shows whether that setting protects the workflow you plan to run.

## What to check before you commit

**Test two independent ways to lose access.** NIST's AI RMF puts governance alongside mapping, measurement and management. In a mixed stack we'd map each system that grants permissions and give its owner a separate test. Disabling an application account, withdrawing a source grant and stopping a scheduled task are different actions. Record which one your team can perform and how it verifies that access stopped. Include storage and any approved outputs that may persist after access is withdrawn.

Use a held-back account for the negative test and a known accessible account for the baseline. Record timestamps and approval evidence without exporting customer content. If Vendor A reports "disabled" but Vendor B still shows a live connection, hold the rollout until you can explain the difference. The test should be repeatable by an operator who didn't build the pilot. Add a rerun after material vendor or permission changes.

## What we'd do

1. Map every system the agent touches and who owns permissions in each.
2. Record the agent's identity, business owner, grants and output location.
3. Test one allowed account and one that should be denied.
4. Revoke access each possible way and confirm it stops in every system, including queued jobs.
5. Save timestamped evidence and rerun after any vendor or permission change.

## Common questions

**What is AI agent governance?**
The controls that determine what an agent can access and do, who is accountable, how actions are logged and how access is removed.

**How do I test that an agent can be turned off?**
Revoke access, then retry an approved action in every connected system and check scheduled jobs and stored outputs.

**Is a vendor setting enough evidence?**
It documents a setting. A drill shows whether it protects your workflow.

**Who should run the test?**
The administrators who own each system, with an operator who didn't build the pilot able to repeat it.

## Next move

Pick one agent you run today and try to revoke its access in every system it touches. Time how long it takes and note anything that keeps running.

Related: [The commercial operating rhythm](https://lowob.com/research/the-commercial-operating-rhythm/)

## Sources

- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [NIST AI Risk Management Framework](https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.100-1.pdf)

*Written by Chris Wells, **lowob**.*
