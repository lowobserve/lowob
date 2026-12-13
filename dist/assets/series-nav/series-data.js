/* lowob series data. One entry per page. Edit titles here; the nav reads everything from this file.
   essays: standalone articles related to a series. They keep their own page and are never chained into the chapters. */
window.LOWOB_SERIES = {
  "company-brain": {
    name: "Build Your Company Brain in 2027",
    short: "Company Brain",
    hub: "/research/company-brain/",
    // standalone articles: their own pages, never chained into the chapters. preface: the plain-English way in
    essays: [
      { slug: "/research/build-your-company-brain/", title: "Company Brain", min: 8, preface: true }
    ],
    offer: { label: "Book lowob SYNAPSE", href: "/contact/?offer=synapse&source=brain-nav" },
    other: { label: "The personal side", series: "personal-os" },
    parts: [
      { n: "I", title: "Foundations" },
      { n: "II", title: "The audit" },
      { n: "III", title: "Record and wiring" },
      { n: "IV", title: "Actions and agents" },
      { n: "V", title: "Governance" },
      { n: "VI", title: "Running it" }
    ],
    chapters: [
      ["I","01-what-a-company-brain-is","What a company brain is",17,"Your company's knowledge, kept where you own it."],
      ["I","02-the-four-layers","The four layers",15,"The four things any assistant needs to know about your company."],
      ["I","03-keep-buy-configure-build","Keep, buy, configure or build",15,"Which tools to buy, which to set up, and what to build."],
      ["I","04-stage-1-to-stage-2","Start small, then scale",15,"Begin with what you have, and know when you've outgrown it."],
      ["II","05-tool-inventory","Find every tool",15,"One list of every tool, seat and hidden AI feature."],
      ["II","06-owners-and-permissions","Owners and permissions",14,"Name an owner for each tool and decide who sees its data."],
      ["II","07-trace-one-handoff","Find where work gets lost",13,"A two-day audit of where work is retyped, delayed or lost."],
      ["II","08-ownership-and-exit","Can you leave?",14,"Check who owns each vendor and whether you can take your data."],
      ["II","09-tool-scorecard","Ten questions for every tool",16,"A yes-or-no scorecard for any tool near your company's memory."],
      ["III","10-the-record-layer","One record of what happened",13,"Email, meetings, the CRM and billing in one searchable history."],
      ["III","11-shared-definitions","One meaning for every number",14,"Why three people give three numbers, and how to fix it."],
      ["III","12-clean-data","Clean data that stays clean",12,"Match before you create, and a 15-minute weekly routine."],
      ["III","13-capturing-reasoning","Write down why",13,"Five fields, same day, so the reasons don't leave with people."],
      ["III","14-connections","Who knows whom",12,"Who on your team knows someone at each company, and how well."],
      ["IV","15-the-actions-layer","What agents may do alone",12,"Search and draft alone; send and spend only with approval."],
      ["IV","16-relationship-intelligence","Knowing when to reach out",13,"Spot the right moment and brief the right person."],
      ["IV","17-meeting-notes-to-crm","Meeting notes into the CRM",12,"Every call on the right deal, with a drafted follow-up."],
      ["IV","18-community-queue","The community and support queue",12,"Answer every message on Discord, Telegram, DMs and reviews."],
      ["IV","19-outside-signals","Signals from outside",12,"New leaders, job moves and funding at accounts you care about."],
      ["V","20-human-gates","Where a person must approve",13,"Four checkpoints, designed so people keep reading."],
      ["V","21-scored-tasks","Test before you trust",12,"20 to 30 real tasks that turn a hunch into a score."],
      ["V","22-model-gateway-and-mcp","Switch models without rebuilding",12,"One gateway for every model call, and tools on open standards."],
      ["V","23-failure-modes","Nine ways it breaks",12,"Nine predictable failures, each with a cheap fix."],
      ["VI","24-running-it","Keeping it running",12,"One owner, a weekly check and a monthly review."],
      ["VI","25-cost-and-90-day-plan","Costs and your 90-day plan",12,"Price the build and the running costs, then the first 90 days."]
    ]
  },
  "personal-os": {
    name: "Build Your Personal OS in 2027",
    short: "Personal OS",
    hub: "/research/personal-os/",
    // standalone articles: their own pages, never chained into the chapters
    essays: [
      { slug: "/research/your-life-is-a-fingerprint/", title: "Personal OS", min: 10, preface: true },
      { slug: "/research/how-to-build-your-own-ai-personal-assistant/", title: "How to build your own AI personal assistant: the whole method on one page", min: 24 }
    ],
    offer: { label: "Book lowob CORTEX", href: "/contact/?offer=cortex&source=pos-nav" },
    other: { label: "The company side", series: "company-brain" },
    parts: [
      { n: "I", title: "The case" },
      { n: "II", title: "The life audit" },
      { n: "III", title: "The core and the gateways" },
      { n: "IV", title: "Life, domain by domain" },
      { n: "V", title: "Guardrails and running it" },
      { n: "VI", title: "Destination" }
    ],
    chapters: [
      ["I","01-your-life-is-a-fingerprint","What a personal OS is",13,"A few notes and files about your life that any assistant can read."],
      ["I","02-the-four-layers","The four layers",12,"The four things any assistant needs to know about you."],
      ["I","03-own-the-core","Build your own assistant",13,"Keep what's really you in your own files; swap assistants freely."],
      ["I","04-the-firewall","Keep work and personal apart",12,"Why your own AI and your work AI should never mix."],
      ["II","05-the-life-audit","The life audit",14,"Fourteen areas of life, and the three to start with."],
      ["II","06-accounts-and-digital-trail","Every account and subscription",11,"Find what you pay for, then cancel, close or claim back."],
      ["II","07-devices-and-sensors","What your devices know",11,"Your car, watch and doorbell collect data. Decide what stays."],
      ["II","08-permissions-and-scorecard","Ten questions before you connect",12,"A scorecard before any app reads your email, calendar or money."],
      ["III","09-the-record","One home for life admin",11,"One inbox, one calendar, one place for documents."],
      ["III","10-profile-rules-voice","Profile, rules and voice",11,"Three short files that make an assistant sound like you."],
      ["III","11-decision-journal","The decision journal",9,"Five fields per decision, so your assistant learns how you think."],
      ["III","12-connectors-and-mcp","Connecting your life",11,"Built-in connectors, MCP servers and hubs, read-only first."],
      ["III","13-build-your-own-connectors","Build your own connectors",11,"Six ways to connect the apps that will never ship a connector."],
      ["IV","14-email-and-messages","Email and messages",11,"Triage, drafts that wait for you, and a daily brief."],
      ["IV","15-time-travel-errands","Calendar, travel and errands",10,"One calendar of record, trips end to end, errands remembered."],
      ["IV","16-people","A personal CRM",10,"The people who matter, and a nudge before you lose touch."],
      ["IV","17-bills-and-spending","Everyday money",10,"Bills, renewals and spending, without letting AI move money."],
      ["IV","18-goals-and-tax-season","Long-term money",11,"Where you stand, a few goals, and taxes without the hunt."],
      ["IV","19-kids-and-family","Kids and family",11,"School emails, activities and group chats, with one firm boundary."],
      ["IV","20-pets","Pets",10,"Vaccines, refills, supplies, claims and the sitter's handoff."],
      ["IV","21-health-and-body","Health data",10,"One timeline of your health records, without diagnosis."],
      ["IV","22-home-and-car","Home and car",10,"Maintenance, warranties, the smart home and the car."],
      ["V","23-guardrails","Guardrails",10,"What your assistant may do, and what it must never touch."],
      ["V","24-running-it","Keeping it useful",10,"A weekly review, the costs, and a 30-day build plan."],
      ["VI","25-destination-digital-twin","Your digital twin",11,"What an AI that knows you can really do in 2027."]
    ]
  }
};
