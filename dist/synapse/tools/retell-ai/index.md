# Retell AI Review (2027)

Source: https://lowob.com/synapse/tools/retell-ai/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: Retell AI review for 2027: $0.055 a minute infrastructure plus model, voice and phone line, 20 free concurrent calls, $10 trial credit and a 1,000-minute cost.

Retell AI costs $0.055 a minute for voice infrastructure, plus a model, a voice and a phone line, which comes to about $0.12 a minute on its own stack, checked December 14, 2026. It's a platform for low-latency phone agents, and it publishes a price for every part of the minute.

**Verdict:** Retell AI suits developers who want low-latency phone agents with every cost published and a hard budget cap. If your team would rather have one rate for all the AI parts, look at Bland, which bills the phone line separately, and if you want the most natural voice, look at ElevenLabs Agents.

**lowob take:** Of the voice platforms **lowob** has reviewed, Retell has the most complete per-minute price list. It includes 20 concurrent calls free and lets you set a hard monthly budget. On Retell's own recommended stack a minute costs about $0.12, so 1,000 minutes run about $120 before add-ons.

## Key facts

| Category | [Phone and web voice agents](https://lowob.com/synapse/stack/voice-agents/) |
| --- | --- |
| **lowob** verdict | Not a 2027 pick: Vapi keeps the top spot for model and provider choice |
| Best for | Developers and small teams building low-latency phone agents who want every per-minute cost published. |
| Pricing | $0.055 a minute voice infrastructure, plus model, voice and telephony; about $0.12 a minute on Retell's own stack. $10 trial credit. Checked Dec 14, 2026. |
| What sets the bill | Minutes, summed across platform, model, voice and telephony components |
| Watch out for | Per-minute add-ons (denoising, guardrails, PII removal, QA) stack on top of the base rate. |
| Notes | Free trial credit, 20 free concurrent calls |
| Website | [retellai.com](https://www.retellai.com) |
| Last reviewed | Dec 14, 2026 |

## Retell AI pricing in 2027

Prices below come from [Retell AI's pricing page](https://www.retellai.com/pricing) and its [billing docs](https://docs.retellai.com/accounts/billing), checked December 14, 2026. Prices exclude tax unless noted.

| Component | Price | Billing | Notes |
| --- | --- | --- | --- |
| Retell voice infrastructure | $0.055 per minute | Usage | Stable Server adds $0.02 a minute (Enterprise only) |
| Model: Tell-1 | $0.035 per minute | Usage | Retell's recommended model |
| Model: OpenAI, Claude, Gemini | From $0.0016, $0.0032 and $0.0080 per minute | Usage | Varies by model |
| Speech-to-speech | From $0.05 to $0.135 per minute | Usage | GPT-Live 1 is $0.05 plus the backend model; GPT Realtime from $0.070; Grok Voice 3.0 $0.135 |
| Voice (text to speech) | $0.015 per minute | Usage | Retell, Minimax, Fish, Cartesia, OpenAI and Inworld voices; ElevenLabs from $0.040 |
| Telephony | $0.015 per minute | Usage | Retell's US Twilio or Telnyx lines; US toll-free $0.06; your own SIP trunk no charge |
| Phone number | $2 per month | Monthly | Toll-free $5; verified number $10 |
| Extra concurrency | $8 per concurrent call per month | Monthly | 20 concurrent calls included |
| Enterprise | Custom | Contract | Volume discounts; concurrency from 50 calls |

**Free option:** $10 of trial credit for new accounts, once per email address. Every account includes 20 concurrent calls and 10 knowledge bases at no charge.

**What 1,000 minutes cost:** On Retell's own stack, $0.055 + $0.035 (Tell-1) + $0.015 (voice) + $0.015 (telephony) = $0.12 a minute, so 1,000 minutes cost $120, plus $2 for a number. With an ElevenLabs voice instead, $0.055 + $0.035 + $0.040 + $0.015 = $0.145, or $145. The cheapest published mix, an OpenAI model from $0.0016 on your own SIP trunk, is $0.055 + $0.0016 + $0.015 = $0.0716, or about $71.60.

**Minimum:** None published. Usage draws down prepaid credit; auto-recharge and a monthly budget cap are optional.

**Costs to watch:** Advanced denoising and safety guardrails are $0.005 a minute each, PII removal is $0.01 and AI quality assurance is $0.10 a minute, which takes a $0.12 call to $0.22, so run it on a sample of calls instead of all of them if you can. Knowledge base use adds $0.005 a minute, batch calls $0.005 a dial, branded caller ID $0.10 per outbound call and SMS $0.01 a message, while post-call analysis is charged at the analysis model's rate. US toll-free calls are four times the standard line rate.

**Who it fits:** It's built for the developer who wants low-latency phone agents with every cost published and a hard budget cap. Bland is easier to add up, but its $0.14 a minute doesn't include the phone line, so Retell's own stack at $0.12 with the line included is cheaper as well. Teams that want the most natural voice may prefer ElevenLabs Agents.

**Before signing, ask** for a renewal cap, volume rates and the concurrency price, in writing.

## What Retell AI is

Retell AI is a platform for building voice agents that answer and place phone calls or run on the web. You choose the model, voice and phone line, and Retell runs the real-time voice layer. Its price list covers knowledge bases, batch outbound calls, SMS, contact memory and post-call analysis, and it connects to your own telephony over SIP.

Billing runs on prepaid credit that never expires, with optional auto-recharge and a monthly budget from $10 to $100,000. At 100% of the budget, calls and API requests pause, which makes it one of the easier voice platforms to cap.

## Where it sits in lowob's picks

Retell AI is reviewed but is not one of the **lowob** picks for voice agents. The picks are [Vapi](https://lowob.com/synapse/tools/vapi/) (top pick) for full developer control and [ElevenLabs Agents](https://lowob.com/synapse/tools/elevenlabs-agents/) (top pick for voice quality). Retell is the strongest of the rest on the cost you can cap: published component prices, 20 free concurrent calls and a hard budget stop. Vapi keeps the top spot for model and provider choice.

## Alternatives to Retell AI

- [**Vapi**](https://lowob.com/synapse/tools/vapi/): top pick for voice agents. Developers who want any model and voice, with providers passed through at cost.
- [**ElevenLabs Agents**](https://lowob.com/synapse/tools/elevenlabs-agents/): top pick for voice quality. Plans bundle minutes from $6 a month.
- [**Bland**](https://lowob.com/synapse/tools/bland/): Best for teams that want one AI rate per minute, from $0.14, with phone billed separately.
- Synthflow: Best for contact centers, BPOs and multi-location brands automating calls.
- LiveKit: Best for real-time voice and video infrastructure for agents. Open source.
- Pipecat: Best for building voice agent pipelines in open source.

Comparing the main options? Read [Vapi vs Retell AI vs Bland](https://lowob.com/synapse/compare/vapi-vs-retell-vs-bland/). See every option in [voice agents](https://lowob.com/synapse/stack/voice-agents/).

## Where lowob RESEARCH covers Retell AI

- [How 20 AI Companies Price Their Agents Going Into 2027 (Teardown)](https://lowob.com/research/ai-agent-pricing-teardown-2026/)
- [**lowob** Top Picks for 2027: AI Customer Support Agents, Help Desks and Voice Agents](https://lowob.com/research/lowob-top-picks-2027-customer-support/)
- [The Top 100 AI GTM Tools for 2027: Sales, Marketing, CS and RevOps](https://lowob.com/research/top-100-ai-gtm-tools-2027/)

## Common questions

**How much does Retell AI cost per minute?** Voice infrastructure is $0.055 a minute. Add a model (Retell's Tell-1 at $0.035, or OpenAI, Claude or Gemini models from $0.0016 a minute), a voice ($0.015 a minute for most, ElevenLabs from $0.040) and telephony ($0.015 a minute on Retell's US Twilio or Telnyx lines, nothing on your own SIP trunk). Checked December 14, 2026.

**What do 1,000 minutes cost on Retell?** About $120 on Retell's own stack: $0.055 + $0.035 (Tell-1) + $0.015 (voice) + $0.015 (telephony) = $0.12 a minute, × 1,000 = $120, plus $2 a month for a phone number. The cheapest published mix, with an OpenAI model from $0.0016 and your own SIP trunk, is about $71.60.

**Does Retell have a free plan?** There's no monthly fee. New accounts get $10 of trial credit once per email address, every account includes 20 concurrent calls, and the first 10 knowledge bases are free.

**How many concurrent calls does Retell include?** 20 on every account. More capacity is $8 per concurrent call a month, and Enterprise starts from 50 concurrent calls.

**Can you cap Retell spend?** Yes. Its billing settings let you set a monthly budget from $10 to $100,000, with alerts at 80% and 100%. At 100%, calls and API requests pause.

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Retell AI also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/). [Suggest a tool for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Retell%20AI). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

Want Retell AI connected to the rest of the stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-retell-ai) Starting from $1,000, set by scope on a free one-hour consultation.

## Sources

- [Retell AI: pricing](https://www.retellai.com/pricing), checked December 14, 2026
- [Retell AI docs: billing](https://docs.retellai.com/accounts/billing), checked December 14, 2026
- [**lowob** SYNAPSE: The Best AI Voice Agent Platforms for 2027](https://lowob.com/synapse/stack/voice-agents/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/stack/)
