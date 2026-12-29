/* Northloop concept site — content data (portfolio demonstration) */
window.NL = window.NL || {};

NL.plans = [
  { id:"starter", name:"Starter", monthly:12, blurb:"For small teams getting organised in one place.",
    features:["Up to 10 seats","Projects & tasks","Core analytics dashboards","7-day activity history","Email support"] },
  { id:"growth", name:"Growth", monthly:24, blurb:"For growing teams that need automation and deeper insight.", featured:true,
    features:["Unlimited seats","Everything in Starter","Automations & approvals","Custom reports & exports","Unlimited activity history","Priority support"] },
  { id:"scale", name:"Scale", monthly:49, blurb:"For larger operations with advanced controls.",
    features:["Everything in Growth","Advanced permissions & SSO","Audit log","Dedicated success manager","99.9% uptime SLA","Custom data retention"] }
];
/* Annual billing = 10 x monthly (two months free) */
NL.annualPerSeat = function(plan){ return plan.monthly * 10; };

NL.features = [
  {id:"dashboards",icon:"📊",cat:"Analytics",name:"Live dashboards",desc:"Build dashboards from your project, revenue and workload data — updated in real time, no spreadsheet wrangling.",detail:"Drag widgets onto a canvas, filter by team, client or date range, and share a read-only link with stakeholders. Every chart drills down to the underlying records."},
  {id:"reports",icon:"📈",cat:"Analytics",name:"Custom reports",desc:"Schedule weekly or monthly reports that land in inboxes as clean summaries, not raw exports.",detail:"Pick metrics, groupings and comparisons, then schedule delivery to any audience. Reports render as email, PDF or a live Northloop page."},
  {id:"forecast",icon:"🔮",cat:"Analytics",name:"Capacity forecasting",desc:"See upcoming workload against team capacity before deadlines start slipping.",detail:"Northloop projects scheduled work against contracted hours and flags over-allocated people and weeks up to a quarter ahead."},
  {id:"projects",icon:"🗂️",cat:"Projects",name:"Projects & tasks",desc:"Boards, lists and timelines that stay in sync — one source of truth for every piece of work.",detail:"Switch between board, list, calendar and timeline views without duplicating data. Dependencies, subtasks, custom fields and templates included."},
  {id:"timeline",icon:"🗓️",cat:"Projects",name:"Timeline planning",desc:"Plan launches and campaigns on a drag-and-drop timeline with dependency lines.",detail:"Move a milestone and dependent work re-plans automatically, with conflicts highlighted before you commit."},
  {id:"docs",icon:"📝",cat:"Projects",name:"Docs & briefs",desc:"Attach living briefs, specs and decisions directly to the work they describe.",detail:"Rich-text docs with comments and version history, linked to projects and tasks so context never gets lost in chat threads."},
  {id:"automations",icon:"⚡",cat:"Automations",name:"Workflow automations",desc:"Automate handovers, reminders and status changes with a visual rule builder.",detail:"Trigger on status changes, due dates, form submissions or external events. No code required; every run is logged and reversible."},
  {id:"approvals",icon:"✅",cat:"Automations",name:"Approvals",desc:"Route work for sign-off with clear owners, deadlines and an audit trail.",detail:"Multi-step approval chains with reminders and escalation. Approvers can decide from email without opening the app."},
  {id:"forms",icon:"🧾",cat:"Automations",name:"Intake forms",desc:"Turn requests into structured, triaged work with shareable intake forms.",detail:"Publish a form, and submissions become tasks with the right fields, owner and SLA already attached."},
  {id:"permissions",icon:"🔐",cat:"Admin",name:"Roles & permissions",desc:"Granular control over who can see, edit and export what — down to the project.",detail:"Workspace, team and project-level roles, guest access with expiry, and SSO/SAML on Scale plans."},
  {id:"audit",icon:"🧭",cat:"Admin",name:"Audit log",desc:"A complete, exportable record of changes across your workspace.",detail:"Filter by actor, action or record. Retention controls keep you compliant without manual housekeeping."},
  {id:"api",icon:"🔌",cat:"Admin",name:"API & webhooks",desc:"A documented REST API and webhooks for everything Northloop does in the UI.",detail:"Rate limits that scale with your plan, signed webhook payloads, and a sandbox workspace for safe testing."}
];

NL.integrations = [
  {id:"slack",name:"Slack",cat:"Communication",color:"#4a154b",desc:"Post updates, approvals and reminders into channels; create tasks from messages."},
  {id:"teams",name:"Microsoft Teams",cat:"Communication",color:"#464eb8",desc:"Northloop notifications and daily digests inside Teams channels."},
  {id:"gmail",name:"Gmail",cat:"Communication",color:"#c5221f",desc:"Turn emails into tasks and track replies against projects."},
  {id:"gdrive",name:"Google Drive",cat:"Files",color:"#1a73e8",desc:"Attach Drive files to tasks with live previews and permission sync."},
  {id:"dropbox",name:"Dropbox",cat:"Files",color:"#0061ff",desc:"Link Dropbox folders to projects; new files surface automatically."},
  {id:"github",name:"GitHub",cat:"Development",color:"#24292e",desc:"Link pull requests and issues to tasks; status syncs both ways."},
  {id:"gitlab",name:"GitLab",cat:"Development",color:"#e24329",desc:"Merge-request tracking and pipeline status on engineering tasks."},
  {id:"stripe",name:"Stripe",cat:"Finance",color:"#635bff",desc:"Revenue and subscription metrics flowing into Northloop dashboards."},
  {id:"xero",name:"Xero",cat:"Finance",color:"#13b5ea",desc:"Invoice status and cash-flow summaries beside your project data."},
  {id:"hubspot",name:"HubSpot",cat:"CRM",color:"#ff7a59",desc:"Sync deals and contacts; see delivery work next to pipeline."},
  {id:"salesforce",name:"Salesforce",cat:"CRM",color:"#00a1e0",desc:"Accounts, opportunities and handover tasks kept in step."},
  {id:"zapier",name:"Zapier",cat:"Automation",color:"#ff4f00",desc:"Connect Northloop to thousands of other tools with no-code zaps."},
  {id:"calendar",name:"Google Calendar",cat:"Productivity",color:"#188038",desc:"Deadlines and milestones on calendars; two-way event sync."},
  {id:"zoom",name:"Zoom",cat:"Productivity",color:"#2d8cff",desc:"Schedule reviews from tasks and attach recordings to projects."}
];

NL.useCases = [
  {id:"ops",team:"Operations",industry:"Agencies",icon:"🏢",title:"Agency delivery, without the status meetings",
   desc:"A generic scenario: an agency runs client projects, retainers and approvals in one workspace instead of five tools.",
   points:["Client projects with shared read-only dashboards","Approval chains for creative sign-off","Capacity forecast across account teams"],
   detail:"In this scenario, account leads check one dashboard each morning: work in flight, approvals waiting, and capacity for the next two weeks. Clients get a live link instead of a weekly PDF, and status meetings shrink to exceptions only."},
  {id:"product",team:"Product",industry:"SaaS",icon:"🚀",title:"Product launches that stay on the rails",
   desc:"A generic scenario: a product team plans a launch across engineering, marketing and support.",
   points:["Timeline with dependencies across teams","Launch checklist automations","Readiness dashboard for leadership"],
   detail:"The launch plan lives on one timeline. When engineering moves a milestone, dependent marketing work re-plans automatically and owners are notified — no one discovers the slip in a Friday stand-up."},
  {id:"finance",team:"Finance",industry:"Professional services",icon:"💼",title:"Month-end close, tracked like a project",
   desc:"A generic scenario: a finance team runs recurring close tasks with owners and evidence attached.",
   points:["Recurring task templates with due-date rules","Document attachments per task","Audit log for every change"],
   detail:"Each close cycle spawns the same structured checklist. Evidence files attach to the task they support, approvals are recorded, and the audit log answers 'who changed this?' in seconds."},
  {id:"marketing",team:"Marketing",industry:"E-commerce",icon:"📣",title:"Campaigns from brief to report",
   desc:"A generic scenario: a marketing team briefs, produces and reports on campaigns in one flow.",
   points:["Intake forms for campaign requests","Content calendar with approval steps","Scheduled performance reports"],
   detail:"Requests arrive through a form with budget and audience fields already structured. Production moves through approval stages, and a scheduled report summarises results for stakeholders every Monday."},
  {id:"support",team:"Support",industry:"SaaS",icon:"🎧",title:"Escalations with full context",
   desc:"A generic scenario: support escalates complex cases to engineering with history attached.",
   points:["Escalation form creates a tracked task","Customer context synced from CRM","SLA reminders via automations"],
   detail:"When a case needs engineering, one click creates a task carrying the conversation, account data and priority. Automations chase ageing escalations before they breach SLA."},
  {id:"people",team:"People & HR",industry:"Remote teams",icon:"🌍",title:"Onboarding across time zones",
   desc:"A generic scenario: a remote company onboards new joiners with a consistent, visible process.",
   points:["Onboarding template per role","Buddy and manager checklists","Progress visible to People team"],
   detail:"Every new joiner gets the same structured first month: equipment, access, training and check-ins, each with an owner. The People team sees progress across all starters on one board."}
];

NL.articles = [
  {slug:"ops-dashboard-guide",cat:"Guides",mins:6,title:"How to build an operations dashboard people actually open",
   excerpt:"Most dashboards die within a month. Here is the structure that keeps one alive: few metrics, clear owners, weekly rhythm.",
   body:[
     ["Start with decisions, not data","A dashboard earns its place by answering questions someone asks every week. List those questions first — Are we on track? Where is work stuck? Who is overloaded? — and only then choose metrics. If a chart does not change a decision, it is decoration."],
     ["Keep it to one screen","Five to seven widgets is the sweet spot. A headline number, a trend, a breakdown, and a list of exceptions covers most operational needs. Everything else belongs in a drill-down, one click away."],
     ["Give every metric an owner","Each number should have a named person who can explain movement and act on it. Ownerless metrics drift, then get ignored, then quietly mislead."],
     ["Review on a rhythm","Dashboards stay alive when a meeting depends on them. Put the dashboard on screen in your weekly ops review, work through exceptions, and assign actions from the same view."],
     ["The takeaway","Few metrics, clear owners, one screen, weekly rhythm. Build that before you build anything clever."]]},
  {slug:"automation-ideas",cat:"Productivity",mins:5,title:"7 workflow automations to set up in your first week",
   excerpt:"Handovers, reminders and status updates eat hours every week. These seven rules give most of them back.",
   body:[
     ["1. Auto-assign on intake","When a form submission arrives, assign it by category and set the due date from your SLA. Triage becomes reviewing, not routing."],
     ["2. Nudge before deadlines","A reminder two days before a due date — to the owner, in the tool they actually read — prevents most late work."],
     ["3. Move work on approval","When an approver signs off, advance the task to the next stage and notify the next owner automatically."],
     ["4. Escalate ageing approvals","If an approval waits more than 48 hours, remind the approver and flag it on the team dashboard."],
     ["5. Weekly digest, not daily noise","Batch low-priority updates into one Monday digest. Real-time alerts should be reserved for things that are actually urgent."],
     ["6. Close the loop","When a project completes, post a summary to your team channel and archive its docs."],
     ["7. Flag overloaded weeks","Alert team leads when forecast capacity for any person exceeds 100% in the next fortnight."]]},
  {slug:"capacity-planning",cat:"Guides",mins:7,title:"Capacity planning without the spreadsheet spiral",
   excerpt:"Spreadsheets break the moment plans change. A practical approach to seeing workload before it becomes a problem.",
   body:[
     ["Why spreadsheets fail here","Capacity plans change daily, but spreadsheet copies do not. Within a week there are four versions, none of them current, and the meeting becomes an argument about whose file is right."],
     ["Plan from the work itself","If tasks carry estimates and dates, capacity is a view of data you already have — not a separate artefact to maintain. The forecast updates when the plan does."],
     ["Look two to six weeks out","This week is already decided; next quarter is fiction. The useful window is the next two to six weeks, where you can still move work, borrow help or renegotiate dates."],
     ["Act on the flags","A forecast only helps if over-allocation triggers a conversation: reassign, defer, or hire. Review flags weekly and record the decision."]]},
  {slug:"pricing-seats",cat:"Company",mins:4,title:"How per-seat pricing should work (and when it should not)",
   excerpt:"Per-seat pricing is simple, but it can punish collaboration. How we think about seats, guests and viewers.",
   body:[
     ["The case for per-seat","It scales with value: more people planning work together, more value. It is predictable for budgeting and simple to explain."],
     ["Where it goes wrong","If viewers and occasional contributors cost full seats, teams restrict access — and the tool stops being the single source of truth. That is why read-only guests should be free."],
     ["Our approach","Full seats for people who create and manage work; free guests for stakeholders who view and comment. Annual billing saves two months, and seat counts true-up monthly so you never pay for people who left."]]},
  {slug:"remote-rituals",cat:"Productivity",mins:5,title:"Async rituals for distributed teams",
   excerpt:"Fewer meetings, clearer writing: three weekly rituals that keep remote teams aligned across time zones.",
   body:[
     ["The Monday written update","Each team posts five lines: last week's outcomes, this week's priorities, blockers. Written updates respect time zones and create a searchable record."],
     ["The midweek exception review","Thirty minutes, only for flagged items: slipped deadlines, blocked work, overloaded people. If nothing is flagged, cancel it."],
     ["The Friday demo thread","Short videos or screenshots of what shipped. Demos build shared context that status reports never do."],
     ["Make the tool do the chasing","Reminders, digests and dashboards should carry the routine coordination so humans only handle judgement calls."]]},
  {slug:"security-overview",cat:"Company",mins:4,title:"Security at Northloop: the short version",
   excerpt:"Encryption, access controls, audit logs and data residency — what is in place and what is on the roadmap.",
   body:[
     ["Encryption","Data is encrypted in transit with TLS 1.2+ and at rest with AES-256. Backups are encrypted and tested regularly."],
     ["Access control","Role-based permissions down to project level, SSO/SAML on Scale plans, and guest access that expires automatically."],
     ["Audit and retention","Every change is recorded in an exportable audit log. Retention windows are configurable per workspace."],
     ["A note on this page","Northloop is a portfolio concept created by Novelle Media. This article shows how a SaaS company might present security information; it is not a claim about a real product."]]}
];

/* Seed demo workspace (clearly labelled demo data in the UI) */
NL.seedTasks = [
  {id:"t1",title:"Finalise Q3 launch timeline",project:"Product Launch",owner:"Amara O.",status:"In progress",priority:"High",due:"2026-01-09"},
  {id:"t2",title:"Review onboarding email sequence",project:"Growth",owner:"Daniel K.",status:"To do",priority:"Medium",due:"2026-01-12"},
  {id:"t3",title:"Approve homepage hero copy",project:"Website Refresh",owner:"Priya S.",status:"In progress",priority:"High",due:"2026-01-08"},
  {id:"t4",title:"Migrate legacy reports to Northloop",project:"Operations",owner:"Tom H.",status:"To do",priority:"Low",due:"2026-01-20"},
  {id:"t5",title:"Prepare board metrics pack",project:"Operations",owner:"Amara O.",status:"Done",priority:"High",due:"2026-01-05"},
  {id:"t6",title:"Interview two support candidates",project:"Hiring",owner:"Lena M.",status:"To do",priority:"Medium",due:"2026-01-15"},
  {id:"t7",title:"Ship integrations directory update",project:"Product Launch",owner:"Daniel K.",status:"Done",priority:"Medium",due:"2026-01-06"},
  {id:"t8",title:"Draft pricing page FAQ",project:"Website Refresh",owner:"Priya S.",status:"To do",priority:"Medium",due:"2026-01-14"}
];
NL.seedTeam = [
  {name:"Amara O.",role:"Operations Lead",load:82},
  {name:"Daniel K.",role:"Product Manager",load:64},
  {name:"Priya S.",role:"Marketing Lead",load:91},
  {name:"Tom H.",role:"Data Analyst",load:47},
  {name:"Lena M.",role:"People Partner",load:58}
];
NL.chartData = {
  "7d":{labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],revenue:[42,48,45,57,63,38,34],tasks:[18,22,20,26,29,9,7]},
  "30d":{labels:["Week 1","Week 2","Week 3","Week 4"],revenue:[268,312,295,358],tasks:[104,121,112,138]},
  "90d":{labels:["Oct","Nov","Dec"],revenue:[1040,1185,1330],tasks:[402,455,512]}
};
