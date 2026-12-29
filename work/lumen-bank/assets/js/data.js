/* Lumen Bank demo data — concept portfolio project. All figures are illustrative demo data. */
window.LUMEN = {
  accounts: [
    { id:"everyday", name:"Everyday Account", cat:"personal", icon:"◈", tag:"Most popular",
      blurb:"Your daily money, beautifully organised — instant payments, smart categories and zero monthly fee.",
      fee:0, rate:"0.40% AER", perks:["No monthly fee","Instant transfers","Spending insights","Virtual card included"] },
    { id:"plus", name:"Lumen Plus", cat:"personal", icon:"✦", tag:"Premium",
      blurb:"Everything in Everyday, plus travel insurance-style perks, priority support and higher savings rates.",
      fee:9.99, rate:"2.10% AER", perks:["Priority support","Airport lounge passes (demo)","Higher savings rate","Fee-free FX up to £3,000/mo"] },
    { id:"savings", name:"Vault Savings", cat:"savings", icon:"⬡", tag:"Save",
      blurb:"Round-ups, goals and pots that grow quietly in the background while you get on with life.",
      fee:0, rate:"4.25% AER", perks:["Goal pots","Auto round-ups","Withdraw anytime","Interest paid monthly"] },
    { id:"isa", name:"Cash ISA (demo)", cat:"savings", icon:"⬢", tag:"Tax-free wrapper",
      blurb:"A tax-efficient home for savings, illustrated here with demo rates and allowances.",
      fee:0, rate:"4.60% AER", perks:["Tax-free interest (illustrative)","Flexible withdrawals","Transfer-in support"] },
    { id:"junior", name:"Junior Lumen", cat:"personal", icon:"◎", tag:"Ages 11–17",
      blurb:"A first account with parental controls, spending limits and money lessons built in.",
      fee:0, rate:"1.00% AER", perks:["Parental controls","Spending limits","No overdraft","Savings challenges"] },
    { id:"business", name:"Business Account", cat:"business", icon:"▣", tag:"For teams",
      blurb:"Invoicing, team cards and accounting exports for freelancers and growing companies.",
      fee:12, rate:"0.80% AER", perks:["Team cards","Invoice tools","Accounting exports","Multi-user permissions"] },
    { id:"freelancer", name:"Freelancer Account", cat:"business", icon:"▤", tag:"Solo",
      blurb:"Tax pots, payment links and receipt capture designed for independent professionals.",
      fee:5, rate:"1.20% AER", perks:["Automatic tax pot","Payment links","Receipt capture"] },
    { id:"joint", name:"Joint Account", cat:"personal", icon:"⬣", tag:"Shared",
      blurb:"Shared bills, shared goals, separate logins — household money without the spreadsheet.",
      fee:0, rate:"0.40% AER", perks:["Two cards included","Shared pots","Bill splitting"] }
  ],
  cardSkins: [
    { id:"mint", name:"Mint Glow", cls:"skin-mint", swatch:"linear-gradient(135deg,#06382c,#12a37a)" },
    { id:"onyx", name:"Onyx", cls:"skin-onyx", swatch:"linear-gradient(135deg,#0b0f16,#33465e)" },
    { id:"violet", name:"Ultraviolet", cls:"skin-violet", swatch:"linear-gradient(135deg,#241356,#7b5cff)" },
    { id:"sunset", name:"Sunset", cls:"skin-sunset", swatch:"linear-gradient(135deg,#4a1030,#ff7a59)" },
    { id:"ocean", name:"Deep Ocean", cls:"skin-ocean", swatch:"linear-gradient(135deg,#04263f,#0ea5c9)" },
    { id:"lime", name:"Lime Punch", cls:"skin-lime", swatch:"linear-gradient(135deg,#2c4205,#a3c614)" }
  ],
  /* Static illustrative demo rates vs GBP — NOT live market rates */
  rates: { GBP:1, USD:1.27, EUR:1.17, NGN:2050, KES:164, ZAR:23.4, AED:4.66, JPY:198 },
  symbols: { GBP:"£", USD:"$", EUR:"€", NGN:"₦", KES:"KSh ", ZAR:"R", AED:"د.إ ", JPY:"¥" },
  articles: [
    { slug:"budget-that-sticks", cat:"Money basics", mins:5, title:"Build a budget that actually sticks",
      excerpt:"Forget colour-coded spreadsheets. A three-bucket system you can maintain in ten minutes a month.",
      body:[
        ["Start with three buckets","Split your take-home pay into Essentials (rent, bills, groceries, transport), Future You (savings, debt payoff, investing) and Fun (everything that makes life enjoyable). A common starting point is 50/30/20, but the right split is the one that matches your real life — if rent eats 45% of your income, adjust the other buckets rather than abandoning the system."],
        ["Automate the boring parts","Budgets fail when they rely on willpower. Set standing orders for savings on payday, automate bills where possible, and let round-ups sweep spare change into a pot. When the system runs itself, your only job is a ten-minute monthly review."],
        ["Review, don't restrict","Once a month, compare what you planned with what happened. Overspent on eating out? That's data, not failure. Nudge next month's Fun bucket up and trim somewhere painless. Budgets that bend survive; budgets that break get deleted."],
        ["Give every goal a name","'Savings' is abstract. 'Lisbon in October' is motivating. Named pots with target dates consistently outperform one big anonymous balance, because you can see exactly what each pound is for."]
      ]},
    { slug:"emergency-fund", cat:"Saving", mins:4, title:"The emergency fund, explained simply",
      excerpt:"How much you really need, where to keep it, and how to build it without feeling the squeeze.",
      body:[
        ["What it's for","An emergency fund covers genuine shocks: a broken boiler, a gap between jobs, an urgent flight home. It is not for holidays or sales — that's what goal pots are for. Keeping the two separate protects both."],
        ["How much is enough?","A starter target of £1,000 handles most everyday emergencies. After that, aim for three to six months of essential spending. Freelancers and single-income households often prefer the higher end; dual-income households with stable jobs may be comfortable with less."],
        ["Where to keep it","Instant-access savings, separate from your everyday account so it isn't spent by accident, but reachable within a day when you truly need it. Chasing the absolute highest rate matters less than access and separation."],
        ["Build it painlessly","Automate a payday transfer, sweep round-ups, and redirect windfalls — tax rebates, sold items, bonuses — until you hit your target. Small, automatic and boring beats large, manual and occasional."]
      ]},
    { slug:"credit-score-myths", cat:"Credit", mins:6, title:"Five credit score myths, debunked",
      excerpt:"Checking your score doesn't hurt it. Closing old cards might. Here's what actually moves the number.",
      body:[
        ["Myth 1: Checking your score damages it","Checking your own score is a 'soft' search and has no effect. Lenders running 'hard' searches when you apply for credit can have a small, temporary impact — which is why applying for several products at once is best avoided."],
        ["Myth 2: You need debt to have a good score","You need a track record of managing credit responsibly, not a pile of debt. A credit card paid in full monthly, or even a phone contract paid on time, builds history without costing interest."],
        ["Myth 3: Closing old cards always helps","Closing your oldest card can shorten your average credit history and raise your utilisation ratio. If there's no annual fee, keeping it open with a small recurring charge often helps more."],
        ["Myth 4: Income is part of your score","Your salary isn't in the score itself, though lenders consider affordability separately. Two people on very different incomes can have identical scores."],
        ["Myth 5: There's one magic number","Different agencies and lenders calculate differently. Focus on the behaviours — pay on time, keep utilisation low, stay on the electoral roll, limit applications — and every version of the score improves."]
      ]},
    { slug:"fx-fees-travel", cat:"Travel", mins:4, title:"Stop donating money to airport exchange desks",
      excerpt:"The hidden markup in '0% commission' and how to pay abroad like a local.",
      body:[
        ["The real cost is the rate","'Zero commission' usually means the fee is baked into a poor exchange rate. A 6–10% markup on a £500 exchange quietly costs £30–50 — far more than most explicit fees."],
        ["Pay in local currency","When a card machine abroad offers to charge you in your home currency, decline. That 'helpful' conversion (dynamic currency conversion) typically carries a markup of 3–8%. Always choose the local currency and let your bank convert."],
        ["Cards beat cash for most trips","A fee-free travel card with the interbank-style rate, plus a small amount of cash for tips and markets, is the sweet spot for most destinations. Check ATM fee policies before you go — the machine's own fee is separate from your bank's."],
        ["Budget in the currency you'll spend","Set a trip pot in advance, convert your budget at a realistic rate, and track spending against it. No post-holiday statement shock."]
      ]},
    { slug:"first-investment", cat:"Investing", mins:7, title:"Your first investment, without the jargon",
      excerpt:"Index funds, risk, and time horizons — the calm beginner's guide. Educational only, not advice.",
      body:[
        ["Investing vs saving","Savings protect money you need soon. Investing grows money you won't need for at least five years, accepting ups and downs along the way. Emergency fund first, debts with high interest second, investing third."],
        ["What an index fund is","Instead of picking individual companies, an index fund buys a slice of hundreds or thousands of them at once. That diversification is why beginners often start there: low fees, broad exposure, no stock-picking required."],
        ["Risk is about time","Markets fall — sometimes sharply. Over long periods they have historically recovered and grown, which is why your time horizon matters more than timing. Money needed next year doesn't belong in the market; money for a decade away can ride out the weather."],
        ["Automate and ignore","A monthly direct debit into a diversified fund, reviewed once or twice a year, beats daily chart-watching. The most expensive investing mistakes are usually emotional ones made at 2am."],
        ["Important","This article is education, not financial advice. Capital at risk: investments can fall as well as rise. Consider regulated advice for decisions that matter."]
      ]},
    { slug:"scam-spotting", cat:"Security", mins:5, title:"Spot the scam: a 60-second checklist",
      excerpt:"Urgency, secrecy and unusual payment requests — the three tells behind almost every bank scam.",
      body:[
        ["The urgency tell","Scammers manufacture panic: 'your account will be frozen in 30 minutes.' Real banks don't pressure you to act before you can think. Urgency is the product they're selling — slow down and it falls apart."],
        ["The secrecy tell","'Don't tell the branch staff, they're under investigation.' Any request for secrecy from a supposed bank, police officer or official is a red flag. Legitimate organisations welcome verification."],
        ["The payment tell","Being asked to move money to a 'safe account', buy gift cards, or pay via crypto or wire to an individual. Banks will never ask you to move money to keep it safe."],
        ["Your 60-second routine","Stop. Hang up. Find the number on the back of your card or the official app — never the number in the message. Call and ask. That one habit defeats the overwhelming majority of impersonation scams."],
        ["If it already happened","Contact your bank immediately via the official number, change passwords from a clean device, and report it. Speed genuinely helps recovery, and there's no shame in it — these operations are professional."]
      ]}
  ],
  seedDashboard: {
    balances: { everyday: 4820.55, savings: 12450.00, plus: 1320.20 },
    transactions: [
      { id:1, icon:"💼", name:"Salary — Demo Employer Ltd", cat:"Income", date:"2026-12-28", amount:3150.00 },
      { id:2, icon:"🛒", name:"Market Grocers", cat:"Groceries", date:"2026-12-27", amount:-86.42 },
      { id:3, icon:"🚇", name:"City Transit", cat:"Transport", date:"2026-12-27", amount:-14.80 },
      { id:4, icon:"🍜", name:"Noodle House", cat:"Eating out", date:"2026-12-26", amount:-32.50 },
      { id:5, icon:"💡", name:"Energy Co (demo)", cat:"Bills", date:"2026-12-24", amount:-118.00 },
      { id:6, icon:"🎬", name:"StreamPlus", cat:"Subscriptions", date:"2026-12-23", amount:-12.99 },
      { id:7, icon:"🏋️", name:"APEX Performance Club", cat:"Health", date:"2026-12-22", amount:-69.00 },
      { id:8, icon:"✈️", name:"Lisbon flights (demo)", cat:"Travel", date:"2026-12-20", amount:-214.60 },
      { id:9, icon:"↗️", name:"Transfer to Vault Savings", cat:"Savings", date:"2026-12-19", amount:-400.00 },
      { id:10, icon:"☕", name:"Corner Coffee", cat:"Eating out", date:"2026-12-18", amount:-6.40 }
    ],
    budgets: [
      { id:1, name:"Groceries", limit:450, spent:312.40 },
      { id:2, name:"Eating out", limit:220, spent:164.90 },
      { id:3, name:"Transport", limit:160, spent:92.30 },
      { id:4, name:"Subscriptions", limit:60, spent:44.97 }
    ],
    goals: [
      { id:1, name:"Lisbon in October", target:1800, saved:1240 },
      { id:2, name:"Emergency fund", target:6000, saved:4150 },
      { id:3, name:"New laptop", target:1400, saved:980 }
    ],
    spendSeries: {
      "7":  { labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"], values:[42,68,35,91,120,154,74] },
      "30": { labels:["Wk 1","Wk 2","Wk 3","Wk 4"], values:[512,468,604,539] },
      "90": { labels:["Oct","Nov","Dec"], values:[1980,2215,2123] }
    }
  }
};
