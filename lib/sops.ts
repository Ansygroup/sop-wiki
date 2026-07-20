export type Step = {
  title: string;
  detail: string;
};

export type Sop = {
  slug: string;
  title: string;
  category: string;
  owner: string;
  cadence: string;
  summary: string;
  steps: Step[];
  kpis?: string[];
};

export type Category = {
  slug: string;
  title: string;
  blurb: string;
};

export const categories: Category[] = [
  {
    slug: "client-intake",
    title: "Client Intake",
    blurb: "From first inquiry to signed contract — how every lead is captured, qualified, and closed.",
  },
  {
    slug: "onboarding",
    title: "Onboarding",
    blurb: "How a new client is set up, scoped, and handed to delivery without dropped balls.",
  },
  {
    slug: "delivery",
    title: "Delivery",
    blurb: "The repeatable engine that turns scope into shipped work, on time, on spec.",
  },
  {
    slug: "client-comms",
    title: "Client Comms",
    blurb: "Templates, tone, and cadence for status updates, escalations, and reviews.",
  },
  {
    slug: "qa",
    title: "Quality & QA",
    blurb: "The gate every deliverable passes through before it reaches the client.",
  },
  {
    slug: "security-access",
    title: "Security & Access",
    blurb: "Who gets into what, when access is revoked, and how we keep client data boringly safe.",
  },
];

export const sops: Sop[] = [
  {
    slug: "lead-capture",
    title: "Lead Capture & Qualification",
    category: "client-intake",
    owner: "BizDev",
    cadence: "Every inquiry",
    summary:
      "Capture every inbound lead in one place, score it against the ICP, and route qualified leads to a discovery call within 24h.",
    steps: [
      {
        title: "Log the lead",
        detail:
          "Within 1 hour of any inbound (DM, form, email, referral), create a record in the CRM with source, timestamp, and raw message.",
      },
      {
        title: "Qualify against ICP",
        detail:
          "Score on: budget floor ($500/mo), decision-maker contact, timeline (<90 days), and fit with our 3 service lines. Mark as A/B/C.",
      },
      {
        title: "Route C→A leads",
        detail:
          "A/B leads get a discovery-call booking link within 24h. C leads get the automated nurture sequence, no manual outreach.",
      },
      {
        title: "Discovery call",
        detail:
          "Use the discovery template. Capture: goals, constraints, success metrics, decision process. Log notes in CRM before end of day.",
      },
    ],
    kpis: ["<24h first response", "100% leads logged", "discovery show-rate >60%"],
  },
  {
    slug: "proposal-contract",
    title: "Proposal & Contract",
    category: "client-intake",
    owner: "BizDev",
    cadence: "Per deal",
    summary:
      "Turn a qualified discovery into a scoped proposal and a signed contract with zero ambiguity on deliverables or payment.",
    steps: [
      {
        title: "Draft proposal",
        detail:
          "Use the standard proposal template. Scope must state: what's included, what's explicitly excluded, timeline, and revision rounds.",
      },
      {
        title: "Pricing & terms",
        detail:
          "Monthly retainer OR fixed-scope. Net-15 payment. Late fee 1.5%/week after day 15. Never start work before deposit clears.",
      },
      {
        title: "Send for e-sign",
        detail:
          "Contract via e-sign tool. Trigger only after verbal yes. Set automated reminder at day 3 if unsigned.",
      },
      {
        title: "Handoff to onboarding",
        detail:
          "On signature, move deal to 'Won' and notify the delivery lead + ops in the #new-client channel with the scope doc attached.",
      },
    ],
    kpis: ["proposal→sign <5 days", "0 scope ambiguity disputes", "100% deposit before start"],
  },
  {
    slug: "kickoff-setup",
    title: "Client Kickoff & Setup",
    category: "onboarding",
    owner: "Ops",
    cadence: "Per new client",
    summary:
      "A 72-hour onboarding that stands up every system, sets expectations, and books the first delivery cycle.",
    steps: [
      {
        title: "Provision access",
        detail:
          "Create shared drive folder, project board, and comms channel. Grant least-privilege access to the assigned team only.",
      },
      {
        title: "Send welcome kit",
        detail:
          "Welcome email + Loom walkthrough of the board and how to request work. Set response-SLA expectations in writing.",
      },
      {
        title: "Kickoff call",
        detail:
          "30-min call: confirm goals, assign point-of-contact on both sides, align on the first 2-week sprint backlog.",
      },
      {
        title: "First sprint locked",
        detail:
          "Board populated with sprint 1 tickets, owners, and due dates. Client sees it before the call ends.",
      },
    ],
    kpis: ["setup <72h", "100% welcome kit sent", "sprint 1 visible before kickoff ends"],
  },
  {
    slug: "scope-change",
    title: "Scope Change Protocol",
    category: "onboarding",
    owner: "Delivery Lead",
    cadence: "As needed",
    summary:
      "Every out-of-scope request is captured, priced, and approved before a single hour is spent — no silent scope creep.",
    steps: [
      {
        title: "Capture the request",
        detail:
          "Log the change request in the board as a separate ticket, tagged 'change'. Note who asked and when.",
      },
      {
        title: "Assess impact",
        detail:
          "Estimate hours + any cost. If it displaces committed sprint work, flag the trade-off to the client.",
      },
      {
        title: "Get written approval",
        detail:
          "Send a change-order note (template). Work starts only after explicit 'approved' reply. No verbal OKs.",
      },
      {
        title: "Update baseline",
        detail:
          "Once approved, attach the change to the contract scope and update the board + invoice forecast.",
      },
    ],
    kpis: ["0 unapproved change work", "100% change orders logged", "scope-creep <10% of hours"],
  },
  {
    slug: "delivery-cycle",
    title: "The Delivery Cycle",
    category: "delivery",
    owner: "Delivery Lead",
    cadence: "Bi-weekly sprint",
    summary:
      "Our standard 2-week sprint: plan → build → internal review → client review → ship. Same shape every time.",
    steps: [
      {
        title: "Sprint planning",
        detail:
          "Monday: pull top backlog items, assign owners, set due dates. Capacity capped at 80% to absorb change requests.",
      },
      {
        title: "Build & daily async",
        detail:
          "Team works async. Daily 1-line standup in the channel: yesterday / today / blockers. No meetings unless blocked.",
      },
      {
        title: "Internal review",
        detail:
          "Thursday: lead reviews all deliverables against the Definition of Done. Nothing client-facing leaves without this pass.",
      },
      {
        title: "Client review & ship",
        detail:
          "Friday: client review call or Loom + board update. Approved items marked shipped; feedback logged as tickets.",
      },
    ],
    kpis: ["sprint commitment >85%", "0 items skip internal review", "avg cycle time <10 days"],
  },
  {
    slug: "tooling-stack",
    title: "Tooling & Environment",
    category: "delivery",
    owner: "Ops",
    cadence: "Quarterly audit",
    summary:
      "The sanctioned stack every project runs on — so handoffs, backups, and security stay boring and predictable.",
    steps: [
      {
        title: "Sanctioned stack",
        detail:
          "Project board (Linear/Trello), drive (Google Drive), comms (Slack/email), design (Figma), docs (Notion). No shadow tools.",
      },
      {
        title: "Access hygiene",
        detail:
          "Least-privilege by default. Revoke access within 24h of any team member rolling off a client.",
      },
      {
        title: "Backups",
        detail:
          "Drive auto-syncs. Weekly export of board + client docs to the archive folder. Verify restore quarterly.",
      },
      {
        title: "Quarterly audit",
        detail:
          "Ops reviews every client's access list, tool spend, and unused licenses. Report savings to finance.",
      },
    ],
    kpis: ["0 stale access >24h", "100% weekly backup", "license waste <5%"],
  },
  {
    slug: "status-updates",
    title: "Status Updates",
    category: "client-comms",
    owner: "Account Manager",
    cadence: "Weekly",
    summary:
      "A predictable weekly heartbeat so the client never has to ask 'where's my stuff?' — build trust through consistency.",
    steps: [
      {
        title: "Monday plan note",
        detail:
          "Send a 3-line note: what we're shipping this week, any dependencies on the client, and the review date.",
      },
      {
        title: "Mid-week nudge",
        detail:
          "If we're blocked on client input, one polite nudge Wednesday. Escalate to the sponsor only if still blocked Friday.",
      },
      {
        title: "Friday recap",
        detail:
          "Short Loom + board link: shipped, in-progress, next week. Keep it under 3 minutes / 150 words.",
      },
      {
        title: "Log in CRM",
        detail:
          "Paste the recap into the client's CRM activity log so the whole team has history.",
      },
    ],
    kpis: ["100% weekly recaps sent", "avg response to client <4h", "0 'where is it' tickets"],
  },
  {
    slug: "escalation",
    title: "Escalation & Incident",
    category: "client-comms",
    owner: "Delivery Lead",
    cadence: "As needed",
    summary:
      "When something breaks, the client hears it from us first — with a fix plan, not an excuse.",
    steps: [
      {
        title: "Detect & own",
        detail:
          "Whoever spots the issue declares it in #incidents within 15 min. Assign a single owner. No blame, just ownership.",
      },
      {
        title: "Notify the client",
        detail:
          "Within 1 hour: acknowledge, state impact, give ETA. Even 'investigating, update in 2h' beats silence.",
      },
      {
        title: "Resolve & postmortem",
        detail:
          "Fix, verify, notify 'resolved'. Within 48h: 1-page postmortem — root cause, fix, prevention. Share with client if customer-facing.",
      },
    ],
    kpis: ["client notified <1h", "100% postmortems", "repeat incidents <5%"],
  },
  {
    slug: "definition-of-done",
    title: "Definition of Done",
    category: "qa",
    owner: "QA",
    cadence: "Every deliverable",
    summary:
      "The non-negotiable checklist every piece of work clears before it's allowed near a client.",
    steps: [
      {
        title: "Spec match",
        detail:
          "Every requirement in the ticket is met. If a requirement changed, the change order is approved and attached.",
      },
      {
        title: "Self-review",
        detail:
          "Author re-reads against the brief. Spelling, links, assets, and formatting all verified. No placeholder text remains.",
      },
      {
        title: "Peer review",
        detail:
          "A second set of eyes signs off. Reviewer checks correctness, not just presence. Comment thread resolved, not just closed.",
      },
      {
        title: "Client-ready packaging",
        detail:
          "Deliverable is named, organized, and accompanied by a 1-line context note. Only then does it hit the client review.",
      },
    ],
    kpis: ["0 DoD skips", "rework rate <8%", "first-client-review pass >80%"],
  },
  {
    slug: "iam-access",
    title: "Access Provisioning (IAM)",
    category: "security-access",
    owner: "Ops",
    cadence: "Per access grant",
    summary:
      "Least-privilege access granted on a need-to-know basis, documented, and time-boxed — so client data is only reachable by the people actively working it.",
    steps: [
      {
        title: "Raise the request",
        detail:
          "Any access need goes in the #access-request channel with: system, reason, duration, and approver. No informal DM grants.",
      },
      {
        title: "Approve & scope",
        detail:
          "The client lead (or ops owner) approves. Grant minimum role — viewer over editor, single-client over org-wide. Set an expiry if temporary.",
      },
      {
        title: "Provision & log",
        detail:
          "Ops provisions within 4h of approval. Every grant is logged in the access register with who, what, when, and expiry.",
      },
      {
        title: "Review monthly",
        detail:
          "Ops audits the access register monthly. Expired or stale grants are revoked without asking. Report anomalies to the lead.",
      },
    ],
    kpis: ["0 unlogged grants", "100% least-privilege", "stale access = 0 at month end"],
  },
  {
    slug: "offboarding",
    title: "Team Offboarding",
    category: "security-access",
    owner: "Ops",
    cadence: "Per departure",
    summary:
      "The moment someone leaves — planned or not — every key, login, and client conversation is recovered and revoked within 24 hours.",
    steps: [
      {
        title: "Trigger within 1h",
        detail:
          "On notice or immediate exit, ops opens an offboarding ticket listing every system the person touched. No delays.",
      },
      {
        title: "Revoke access",
        detail:
          "Disable SSO, revoke app logins, remove from client channels and boards. Verify each revocation, don't assume.",
      },
      {
        title: "Recover owned work",
        detail:
          "Transfer owned tickets, drives, and in-flight deliverables to the backup owner. Confirm the client sees continuity, not a gap.",
      },
      {
        title: "Close out & notify",
        detail:
          "Update the access register, archive their 1:1s, and notify the client lead if they were client-facing. Log completion.",
      },
    ],
    kpis: ["100% access revoked <24h", "0 orphaned deliverables", "client continuity maintained"],
  },
  {
    slug: "weekly-ops-review",
    title: "Weekly Ops Review",
    category: "security-access",
    owner: "Ops Lead",
    cadence: "Weekly (Mon 09:00)",
    summary:
      "A 30-minute weekly pulse that keeps the whole operation honest: what shipped, what's at risk, and what we're fixing next.",
    steps: [
      {
        title: "Pull the numbers",
        detail:
          "Before the meeting: sprint completion %, open escalations, access-register drift, and client NPS/feedback from last week.",
      },
      {
        title: "Run the 30-min review",
        detail:
          "Agenda: wins, blockers, at-risk clients, process breakdowns. Each item leaves with an owner and a date. No parking lot.",
      },
      {
        title: "Log decisions",
        detail:
          "Write the 5-line summary to the ops log: decisions, owners, dates. Share in #ops so async folks stay in sync.",
      },
      {
        title: "Trigger improvements",
        detail:
          "Any repeated friction becomes a new or updated SOP. The wiki is a living doc — this review is where it earns its keep.",
      },
    ],
    kpis: ["review held every week", "100% decisions logged", ">=1 SOP improved/month"],
  },
];

export function getSop(slug: string): Sop | undefined {
  return sops.find((s) => s.slug === slug);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function sopsByCategory(): Record<string, Sop[]> {
  const map: Record<string, Sop[]> = {};
  for (const c of categories) map[c.slug] = [];
  for (const s of sops) (map[s.category] ||= []).push(s);
  return map;
}
