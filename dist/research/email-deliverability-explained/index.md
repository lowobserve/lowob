# Email Deliverability Explained: SPF, DKIM, DMARC

Source: https://lowob.com/research/email-deliverability-explained/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-06-16
Updated: 2026-12-23
Function: Distribution

> Summary: Gmail and Yahoo make bulk senders use SPF, DKIM and DMARC and keep spam complaints below 0.3%. What each record does, and why good mail lands in spam.

Deliverability is whether your email reaches the inbox, and it rests on three layers: authentication, reputation, and content and behavior. Since February 2024, Gmail and Yahoo have required bulk senders to authenticate with SPF, DKIM and DMARC and keep spam complaints below 0.3%, and one-click unsubscribe followed in June 2024. Outlook began rejecting non-compliant bulk mail in May 2025, and Gmail ramped up enforcement from November 2025. Set up the records once, warm the domain, send only to people who asked, clean the list and monitor the reports.

![Steps: Authenticate everything that sends as you. SPF, DKIM and DMARC, including every third-party tool.; Stay well under 0.3%. Aim for Google's 0.1% guideline, and treat complaints as an early warning.; Make leaving easy. One-click unsubscribe, honored within two days.; Watch the reports. DMARC aggregates and Postmaster Tools show problems before customers do.](https://lowob.com/assets/research/visuals/email-deliverability-explained-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

An email list is the most durable channel a company owns, but it's worth nothing if the messages don't arrive. Deliverability has become more technical in the last three years, and the largest mailbox providers now enforce it with rejections rather than warnings.

## The three layers

**Authentication** proves that an email claiming to come from your domain did. Three standards do this, and all three are entries in your domain's DNS.

| Standard | What it does | Current specification |
| --- | --- | --- |
| SPF | Publishes which servers may send mail for your domain | RFC 7208 |
| DKIM | Signs each message so the receiver can verify it came from an authorized source and was not altered | RFC 6376; Google requires keys of at least 1024 bits and recommends 2048 |
| DMARC | Tells receivers what to do with mail that fails SPF and DKIM alignment, and sends you reports on who is sending as your domain | RFC 9989 (May 2026), with reporting in RFC 9990 and 9991 |

DMARC changed in 2026. The IETF published RFC 9989 in May 2026 as a Proposed Standard on the Internet Standards Track, obsoleting the 2015 specification, RFC 7489. Existing records still begin `v=DMARC1` and keep working. The practical changes are small: updated receivers ignore the `pct` tag, and a new `np` tag sets policy for non-existent subdomains. There is no migration to run.

Setting up the three records is a few hours of work that you do once. If you skip it, bulk mail can be rejected, and smaller senders still need SPF or DKIM for Gmail.

**Reputation.** Mailbox providers score sending domains and IP addresses on how recipients respond, which takes in opens, replies, deletions without reading, spam complaints, bounces from dead addresses, and whether people move messages out of spam. A new domain has no reputation and has to build one gradually, and one that sends a large blast to a cold list on day one earns a bad reputation that can take months to repair.

**Content and behavior.** Link shorteners, image-only emails, deceptive subject lines and mismatched sender names hurt. So does sending to people who didn't ask, sending to addresses that bounce, and ignoring unsubscribe requests, which also breaks the law in the US under [CAN-SPAM](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) and in many other countries.

## What the major providers now require

Google's sender guidelines took effect on February 1, 2024 and Yahoo began enforcement the same month, with one-click unsubscribe required from June 2024. Microsoft followed for Outlook.com, Hotmail and Live addresses, with rejection of non-compliant mail from May 5, 2025.

| Requirement | Gmail (over 5,000 a day) | Yahoo (bulk senders) | Outlook.com (over 5,000 a day) |
| --- | --- | --- | --- |
| SPF and DKIM | Both required | Both required | Both must pass |
| DMARC | Record required; p=none allowed; From domain must align | p=none or stricter; must pass; relaxed alignment allowed | p=none or stricter; align with SPF or DKIM |
| Spam rate | Below 0.3%; aim below 0.1% | Below 0.3% | Not specified in the announcement |
| One-click unsubscribe | Required for marketing mail, plus a visible link | Required; RFC 8058 POST method "highly recommended" | Not specified in the announcement |
| Unsubscribe processing | 48 hours recommended | Within 2 days | Not specified |
| Enforcement | Ramping up since November 2025; temporary and permanent rejections | Gradual from February 2024 | Rejection with error 550 5.7.515 since May 2025 |

All senders to Gmail, not only bulk senders, must use SPF or DKIM, valid forward and reverse DNS, TLS and a spam rate below 0.3%.

If your list is small, that ceiling is only a handful of people. On 1,000 messages to Gmail addresses, 0.3% is three complaints and Google's 0.1% target is one. On 5,000 it's 15 and 5. So if a send to 1,000 people draws three complaints, hold the next one and look at where those addresses came from, because bought lists and people who never asked to hear from you are the first places to look.

One-click unsubscribe means two headers. RFC 8058, published in January 2017, specifies a `List-Unsubscribe-Post: List-Unsubscribe=One-Click` header alongside a `List-Unsubscribe` header containing an HTTPS address. The mailbox provider sends a POST request to that address when the user clicks unsubscribe, and the message must carry a DKIM signature covering both headers. Most email platforms set this up for you, but check that yours does.

## Why legitimate email lands in spam

Usually one of six things:

1. Authentication missing or misconfigured, often a third-party tool sending as your domain without being added to SPF or DKIM.
2. A purchased or scraped list, which produces complaints and bounces.
3. Sending volume that jumped suddenly from a new domain.
4. A list that has not been cleaned, so a large share of addresses are dead.
5. Content that looks like what spammers send.
6. A shared sending service whose other customers behaved badly.

The first cause is quick to find in DMARC aggregate reports, which list every source sending as your domain.

## The practical setup

| Step | What to do | When |
| --- | --- | --- |
| Authenticate | SPF, DKIM (2048-bit where supported) and DMARC at p=none with reporting | Before any volume |
| Separate | Send marketing from a subdomain so a problem there does not affect transactional or personal mail | At setup |
| Tighten | Move DMARC to quarantine once reports show only legitimate sources | After two to four weeks of clean reports |
| Warm | Start with small volumes to engaged recipients and increase over several weeks | Every new domain or IP |
| Consent | Double opt-in, or at minimum clear consent | Every sign-up |
| Clean | Remove hard bounces immediately and unengaged addresses after a defined period | Every send and quarterly |
| Unsubscribe | One-click headers and a visible link, honored within two days | Every marketing message |
| Monitor | DMARC reports, bounce rate, complaint rate in Google Postmaster Tools, inbox placement | Weekly |

Outbound sales email isn't exempt, and a sequence tool sending from the company domain counts toward the same reputation. The piece on [signal-based outbound](https://lowob.com/research/signal-based-outbound/) argues for lower volume on relevance grounds, and the 0.3% ceiling makes the same argument on technical ones. If your sellers use a [sales engagement platform](https://lowob.com/research/what-is-a-sales-engagement-platform/), check which domain it sends from and whether it's authenticated.

## For regulated senders

Financial, health and crypto senders have more to get right. The content rules that apply to their ads generally apply to the body of a marketing email too, and these are categories that scammers like to imitate, so expect less benefit of the doubt from spam filters. No mailbox provider publishes a separate rule for them on the pages cited here. Mail that is compliant, consistent and well authenticated, from a warmed domain, has the best chance of getting through.

## Why it matters more than it seems

When the channels you rent change their rules, you still have your email list, as long as mailbox providers keep accepting your mail. If you've neglected deliverability, all you have is a list of addresses and no reliable way to reach them. The piece on [owned channels](https://lowob.com/research/owned-channels-email-content/) makes the wider case.

## What lowob would do

- **Authenticate everything that sends as you.** SPF, DKIM and DMARC, including every third-party tool.
- **Stay well under 0.3%.** Aim for Google's 0.1% guideline, and treat complaints as an early warning.
- **Make leaving easy.** One-click unsubscribe, honored within two days.
- **Watch the reports.** DMARC aggregates and Postmaster Tools show problems before customers do.

## Common questions

### Why are my legitimate emails going to spam?

Legitimate email usually goes to spam for one of six reasons: missing or misconfigured authentication, a purchased or scraped list, a sudden volume jump from a new domain, an uncleaned list, spam-like content, or a shared sending service whose other customers behaved badly.

### What are the Gmail and Yahoo bulk sender requirements?

Gmail and Yahoo both require bulk senders to use SPF and DKIM, publish a DMARC record (p=none is allowed), keep spam complaints below 0.3% and offer one-click unsubscribe on marketing mail. Gmail counts you as a bulk sender at close to 5,000 messages or more to personal Gmail accounts in 24 hours, while [Yahoo](https://senders.yahooinc.com/faqs/) says it won't specify a volume. Yahoo requires unsubscribes to be honored within two days.

### What is RFC 8058 one-click unsubscribe?

It's the standard for unsubscribing with one click from the mail client. The message carries a List-Unsubscribe header with an HTTPS address and a List-Unsubscribe-Post header, and the mailbox provider sends a POST request to unsubscribe the user.

### How do I warm up a new email sending domain?

Start with small volumes to engaged recipients and increase over several weeks while watching bounces and complaints. A large blast to a cold list on day one earns a reputation that can take months to repair.

## Sources and notes

- [Google, Email sender guidelines](https://support.google.com/mail/answer/81126?hl=en), current page consulted November 2026. Platform requirements for sending to Gmail.
- [Google, Email sender guidelines FAQ](https://support.google.com/mail/answer/14229414?hl=en-2), consulted November 2026. Source for the November 2025 enforcement ramp-up and the 48-hour unsubscribe recommendation.
- [Yahoo Sender Hub, Sender best practices](https://senders.yahooinc.com/best-practices), consulted November 2026. Platform requirements; enforcement from February 2024.
- [Microsoft, Strengthening email ecosystem: Outlook's new requirements for high-volume senders](https://techcommunity.microsoft.com/blog/outlook/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730), April 2, 2025, updated April 30, 2025. Platform announcement; covers consumer Outlook.com domains only.
- [IETF, RFC 8058: Signaling one-click functionality for list email headers](https://www.rfc-editor.org/rfc/rfc8058), January 2017. Proposed Standard.
- [RFC Editor, RFC 9989: Domain-based Message Authentication, Reporting, and Conformance (DMARC)](https://www.rfc-editor.org/info/rfc9989), May 2026. Proposed Standard; obsoletes RFC 7489 and RFC 9091.
- [Suped, DMARCbis is now published as RFC 9989, 9990 and 9991](https://www.suped.com/blog/dmarcbis-is-now-published-as-rfc-9989-9990-9991), June 1, 2026. Vendor summary of the changes; used for the tag-level detail.
- The setup table and the list of six causes are **lowob**'s framework.

[Yahoo Sender Hub, FAQs](https://senders.yahooinc.com/faqs/), read December 23, 2026. Source for Yahoo's definition of a bulk sender and the June 2024 date for one-click unsubscribe.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Email Deliverability Explained: SPF, DKIM, DMARC. **lowob**. Published June 16, 2026, updated December 23, 2026. [https://lowob.com/research/email-deliverability-explained/](https://lowob.com/research/email-deliverability-explained/)

BibTeX

```
@online{lowob2026emaildeliverabilityexpla,
  author  = {{lowob RESEARCH}},
  title   = {Email Deliverability Explained: SPF, DKIM, DMARC},
  organization = {lowob},
  date    = {2026-06-16},
  urldate = {2026-06-16},
  url     = {https://lowob.com/research/email-deliverability-explained/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added what the 0.3% complaint limit means on a small list.
- December 23, 2026: Corrected Yahoo's bulk-sender definition and the date one-click unsubscribe became required.
- Jun 16, 2026: First published.

## Next move

Look up your domain's DMARC record this week. If there is none, publish one at p=none with a reporting address, then list every tool in the first report that sends as your domain and check each is authenticated.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
