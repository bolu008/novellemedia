/* LearnLoop demo data — fictional portfolio concept content.
   All courses, instructors, prices and articles are demo content created
   for this Novelle Media portfolio concept. */
(function (global) {
  "use strict";
  var U = function (id, w) {
    return "https://images.unsplash.com/" + id + "?auto=format&fit=crop&w=" + (w || 900) + "&q=80";
  };

  var COURSES = [
    {
      id: "design-foundations", title: "Design Foundations: Think Like a Designer",
      category: "Design", level: "Beginner", hours: 6.5, price: 49,
      img: U("photo-1561070791-2526d30994b5"), imgAlt: "Designer sketching interface wireframes with colour swatches on a desk",
      blurb: "Colour, type, layout and visual hierarchy — the core toolkit behind every polished screen and poster.",
      instructor: { name: "Maya Okafor", role: "Demo instructor · Brand & UI designer", img: U("photo-1573496359142-b8d87734a5a2", 400), bio: "Maya is a fictional demo instructor for this concept. In production, this block would carry a verified instructor profile." },
      outcomes: ["Build balanced layouts with grids and spacing systems", "Pair typefaces with confidence", "Use colour theory to guide attention", "Critique and iterate on your own work"],
      modules: [
        { title: "Seeing like a designer", lessons: ["What good design actually does", "Hierarchy: guiding the eye", "Grids and generous whitespace"] },
        { title: "Colour & type", lessons: ["Colour relationships that work", "Choosing and pairing typefaces", "Building a mini style guide"] },
        { title: "Your first project", lessons: ["Brief: redesign a landing page", "Feedback loops and iteration", "Presenting your design decisions"] }
      ]
    },
    {
      id: "javascript-essentials", title: "JavaScript Essentials for the Modern Web",
      category: "Code", level: "Beginner", hours: 9, price: 69,
      img: U("photo-1498050108023-c5249f4df085"), imgAlt: "Laptop screen showing JavaScript code in a dark editor",
      blurb: "Variables to DOM magic: write real, interactive web pages with clean, modern JavaScript.",
      instructor: { name: "Daniel Reyes", role: "Demo instructor · Front-end developer", img: U("photo-1472099645785-5658abf4ff4e", 400), bio: "Daniel is a fictional demo instructor for this concept. In production, this block would carry a verified instructor profile." },
      outcomes: ["Write functions, loops and conditionals fluently", "Manipulate the DOM and handle events", "Fetch and render live API data", "Debug with browser dev tools"],
      modules: [
        { title: "Language basics", lessons: ["Variables, types and operators", "Functions and scope", "Arrays and objects in practice"] },
        { title: "Making pages interactive", lessons: ["Selecting and changing DOM nodes", "Events: clicks, forms, keys", "Building a small to-do app"] },
        { title: "Data & beyond", lessons: ["Fetch and JSON, explained simply", "Async thinking without tears", "Capstone: a weather widget"] }
      ]
    },
    {
      id: "data-storytelling", title: "Data Storytelling with Charts that Persuade",
      category: "Data", level: "Intermediate", hours: 5.5, price: 59,
      img: U("photo-1551288049-bebda4e38f71"), imgAlt: "Analytics dashboard with colourful charts on a monitor",
      blurb: "Turn spreadsheets into clear, honest visuals that help teams decide faster.",
      instructor: { name: "Priya Nair", role: "Demo instructor · Data visualisation specialist", img: U("photo-1580489944761-15a19d654956", 400), bio: "Priya is a fictional demo instructor for this concept. In production, this block would carry a verified instructor profile." },
      outcomes: ["Choose the right chart for the question", "Clean messy data without fear", "Annotate charts so the point lands", "Avoid misleading visual tricks"],
      modules: [
        { title: "Foundations", lessons: ["Questions before charts", "The chart chooser framework", "Cleaning data in a spreadsheet"] },
        { title: "Craft", lessons: ["Colour and emphasis in charts", "Titles that state the takeaway", "Small multiples and comparisons"] },
        { title: "Presenting", lessons: ["Building a one-page data story", "Handling tough questions", "Portfolio review checklist"] }
      ]
    },
    {
      id: "brand-marketing", title: "Brand Marketing Playbook for Small Teams",
      category: "Marketing", level: "Intermediate", hours: 7, price: 79,
      img: U("photo-1432888622747-4eb9a8efeb07"), imgAlt: "Marketer reviewing campaign graphs on a laptop beside a notebook",
      blurb: "Positioning, messaging and campaigns you can actually run with a lean team and budget.",
      instructor: { name: "Tom Ellery", role: "Demo instructor · Brand strategist", img: U("photo-1560250097-0b93528c311a", 400), bio: "Tom is a fictional demo instructor for this concept. In production, this block would carry a verified instructor profile." },
      outcomes: ["Write a positioning statement that sticks", "Map a simple customer journey", "Plan a 90-day content calendar", "Measure what matters, ignore vanity metrics"],
      modules: [
        { title: "Positioning", lessons: ["Who you serve and why you win", "Messaging that sounds human", "Auditing your current brand"] },
        { title: "Campaigns", lessons: ["Choosing channels wisely", "Content that compounds", "Email sequences that get opened"] },
        { title: "Growth loops", lessons: ["Referrals and community", "Reading your funnel honestly", "Your 90-day plan workshop"] }
      ]
    },
    {
      id: "productivity-systems", title: "Focus Systems: Deep Work for Busy People",
      category: "Business", level: "Beginner", hours: 4, price: 39,
      img: U("photo-1488190211105-8b0e65b80b4e"), imgAlt: "Person writing a plan in a notebook next to a laptop and coffee",
      blurb: "Design your week around energy, not just time — practical systems for calmer, deeper work.",
      instructor: { name: "Lena Fischer", role: "Demo instructor · Operations consultant", img: U("photo-1438761681033-6461ffad8d80", 400), bio: "Lena is a fictional demo instructor for this concept. In production, this block would carry a verified instructor profile." },
      outcomes: ["Audit where your attention really goes", "Build a weekly planning ritual", "Run focused 90-minute work blocks", "Say no with scripts that keep goodwill"],
      modules: [
        { title: "Attention audit", lessons: ["Tracking a week honestly", "Energy mapping basics", "Removing friction and noise"] },
        { title: "The weekly system", lessons: ["Planning Friday for Monday", "Time-blocking that survives reality", "Reviews that take ten minutes"] },
        { title: "Protecting focus", lessons: ["Meetings: fewer, better", "Boundaries and scripts", "Sustaining the system"] }
      ]
    },
    {
      id: "ux-research", title: "UX Research Methods, End to End",
      category: "Design", level: "Advanced", hours: 11, price: 99,
      img: U("photo-1552664730-d307ca884978"), imgAlt: "Research team mapping sticky notes during a workshop",
      blurb: "Interviews, usability tests and synthesis — run research that changes product decisions.",
      instructor: { name: "Maya Okafor", role: "Demo instructor · Brand & UI designer", img: U("photo-1573496359142-b8d87734a5a2", 400), bio: "Maya is a fictional demo instructor for this concept. In production, this block would carry a verified instructor profile." },
      outcomes: ["Plan studies tied to real decisions", "Moderate interviews without leading", "Run and analyse usability tests", "Turn findings into a persuasive readout"],
      modules: [
        { title: "Planning", lessons: ["Research questions that matter", "Recruiting the right participants", "Choosing methods and budgets"] },
        { title: "Fieldwork", lessons: ["Interview craft", "Usability testing step by step", "Diary studies and surveys"] },
        { title: "Synthesis", lessons: ["Affinity mapping without chaos", "Insight statements that land", "Roadmap conversations"] }
      ]
    },
    {
      id: "python-data", title: "Python for Data: From CSV to Insight",
      category: "Code", level: "Intermediate", hours: 12, price: 89,
      img: U("photo-1526374965328-7f61d4dc18c5"), imgAlt: "Green code streaming down a dark screen",
      blurb: "Pandas, plotting and automation — the practical Python path for analysts and curious builders.",
      instructor: { name: "Daniel Reyes", role: "Demo instructor · Front-end developer", img: U("photo-1472099645785-5658abf4ff4e", 400), bio: "Daniel is a fictional demo instructor for this concept. In production, this block would carry a verified instructor profile." },
      outcomes: ["Load, clean and reshape data with pandas", "Summarise data with groupby logic", "Plot publication-ready charts", "Automate a weekly report"],
      modules: [
        { title: "Python warm-up", lessons: ["Notebooks and first scripts", "Lists, dicts and loops", "Reading CSV and Excel files"] },
        { title: "Pandas in practice", lessons: ["Filtering and sorting", "Groupby and pivot tables", "Joining datasets safely"] },
        { title: "Show your work", lessons: ["Charts with matplotlib", "Automating reports", "Capstone: your own dataset"] }
      ]
    },
    {
      id: "finance-basics", title: "Personal Finance Basics, Minus the Jargon",
      category: "Business", level: "Beginner", hours: 5, price: 45,
      img: U("photo-1554224155-6726b3ff858f"), imgAlt: "Calculator, pen and budget worksheet on a desk",
      blurb: "Budgets, emergency funds and investing vocabulary — explained plainly, with worksheets.",
      instructor: { name: "Amara Diallo", role: "Demo instructor · Financial educator", img: U("photo-1531123897727-8f129e1688ce", 400), bio: "Amara is a fictional demo instructor for this concept. In production, this block would carry a verified instructor profile. This course is general education, not financial advice." },
      outcomes: ["Build a budget you will actually keep", "Size an emergency fund sensibly", "Understand interest, APR and fees", "Know the core investing terms"],
      modules: [
        { title: "Money map", lessons: ["Income, outgoings, reality", "The 50/30/20 starting point", "Tracking without obsession"] },
        { title: "Safety nets", lessons: ["Emergency funds explained", "Debt payoff strategies", "Insurance vocabulary"] },
        { title: "Growing slowly", lessons: ["Saving vs investing", "Index funds in plain English", "Your one-page money plan"] }
      ]
    },
    {
      id: "public-speaking", title: "Confident Presenting & Public Speaking",
      category: "Marketing", level: "Advanced", hours: 6, price: 65,
      img: U("photo-1544531586-fde5298cdd40"), imgAlt: "Speaker presenting to an audience in a bright room",
      blurb: "Structure talks people remember, and deliver them with calm, practised confidence.",
      instructor: { name: "Tom Ellery", role: "Demo instructor · Brand strategist", img: U("photo-1560250097-0b93528c311a", 400), bio: "Tom is a fictional demo instructor for this concept. In production, this block would carry a verified instructor profile." },
      outcomes: ["Structure a talk around one big idea", "Open and close with intent", "Use slides as support, not script", "Handle Q&A without panic"],
      modules: [
        { title: "Structure", lessons: ["One idea, three supports", "Stories that carry data", "Openings that earn attention"] },
        { title: "Delivery", lessons: ["Voice, pace and pauses", "Body language basics", "Rehearsal systems that work"] },
        { title: "The room", lessons: ["Reading your audience", "Difficult questions, calmly", "Your recorded practice talk"] }
      ]
    }
  ];

  /* Quiz bank keyed by category — 5 questions each, answer = index */
  var QUIZZES = {
    Design: [
      { q: "What is visual hierarchy mainly for?", options: ["Making pages colourful", "Guiding the eye to what matters first", "Filling empty space", "Using more fonts"], answer: 1, why: "Hierarchy orders elements by importance so readers know where to look first." },
      { q: "Which pairing principle is safest for beginners?", options: ["Two decorative display fonts", "One display font + one clean text font", "Five fonts, one per section", "All caps everywhere"], answer: 1, why: "A display face for headlines plus a readable text face is a reliable pairing." },
      { q: "Whitespace in a layout is…", options: ["Wasted space", "A sign of unfinished design", "An active tool for clarity and grouping", "Only for print"], answer: 2, why: "Whitespace groups related items and reduces cognitive load." },
      { q: "A grid system helps designers to…", options: ["Make everything identical", "Align elements consistently", "Avoid using images", "Skip research"], answer: 1, why: "Grids create consistent alignment and rhythm across a layout." },
      { q: "Before redesigning, a good first step is…", options: ["Picking new colours", "Understanding the goal and audience", "Copying a competitor", "Adding animations"], answer: 1, why: "Design decisions should serve a goal and a specific audience." }
    ],
    Code: [
      { q: "In JavaScript, which keyword declares a block-scoped variable that can be reassigned?", options: ["var only", "let", "const", "static"], answer: 1, why: "let is block-scoped and reassignable; const cannot be reassigned." },
      { q: "What does document.querySelector('.card') return?", options: ["All elements with class card", "The first element matching .card", "A CSS file", "Nothing, ever"], answer: 1, why: "querySelector returns the first match; querySelectorAll returns all." },
      { q: "JSON is best described as…", options: ["A programming language", "A text format for structured data", "A database server", "A CSS framework"], answer: 1, why: "JSON is a lightweight text format for exchanging structured data." },
      { q: "An event listener is used to…", options: ["Style a page", "Respond to user actions like clicks", "Compress images", "Host a website"], answer: 1, why: "Listeners run code when events such as clicks or key presses happen." },
      { q: "Which is a good debugging first step?", options: ["Rewrite everything", "Read the error message and line number", "Delete the file", "Add more code"], answer: 1, why: "The console error and its location usually point straight at the problem." }
    ],
    Data: [
      { q: "To compare values across categories, the clearest default chart is…", options: ["Pie chart with 12 slices", "Bar chart", "3D area chart", "Word cloud"], answer: 1, why: "Bars make category comparisons easy and honest." },
      { q: "A chart title should ideally…", options: ["Repeat the axis labels", "State the main takeaway", "Be as long as possible", "Hide the conclusion"], answer: 1, why: "A takeaway title tells readers what to notice." },
      { q: "Starting a bar chart's axis above zero can…", options: ["Improve accuracy", "Exaggerate differences misleadingly", "Save ink only", "Change the data"], answer: 1, why: "Truncated axes visually inflate small differences in bar charts." },
      { q: "Before charting, messy data usually needs…", options: ["More colours", "Cleaning: types, duplicates, missing values", "A bigger screen", "Animation"], answer: 1, why: "Cleaning ensures the chart reflects reality." },
      { q: "Small multiples are useful for…", options: ["Comparing the same measure across many groups", "Hiding outliers", "Replacing tables entirely", "Decorating slides"], answer: 0, why: "Repeated small charts with shared scales enable fair comparison." }
    ],
    Marketing: [
      { q: "A positioning statement should clarify…", options: ["Your office address", "Who you serve, what you offer, why you win", "Your logo colours", "Every product feature"], answer: 1, why: "Positioning anchors audience, offer and differentiation." },
      { q: "A vanity metric is one that…", options: ["Is hard to measure", "Looks good but doesn't drive decisions", "Comes from analytics", "Is always revenue"], answer: 1, why: "Vanity metrics flatter without informing action." },
      { q: "A content calendar mainly helps you…", options: ["Post randomly", "Plan consistent, purposeful publishing", "Avoid writing", "Copy competitors"], answer: 1, why: "Calendars turn good intentions into a steady rhythm." },
      { q: "The customer journey map shows…", options: ["Delivery routes", "Steps from awareness to loyalty", "Office layout", "Pricing tiers only"], answer: 1, why: "Journey maps trace touchpoints from first contact to advocacy." },
      { q: "A strong call to action is…", options: ["Vague and polite", "Specific about the next step", "Hidden in the footer", "Written in jargon"], answer: 1, why: "Specific CTAs tell people exactly what happens next." }
    ],
    Business: [
      { q: "An emergency fund is primarily for…", options: ["Holidays", "Unexpected essential expenses", "Stock tips", "New gadgets"], answer: 1, why: "It cushions shocks like job loss or urgent repairs." },
      { q: "Time-blocking means…", options: ["Working longer hours", "Assigning tasks to specific calendar blocks", "Blocking colleagues", "Ignoring email forever"], answer: 1, why: "Blocks protect time for priorities in advance." },
      { q: "APR describes…", options: ["Annual percentage rate of borrowing cost", "A savings account type", "Monthly rent", "A tax form"], answer: 0, why: "APR expresses the yearly cost of borrowing including fees." },
      { q: "A weekly review works best when it is…", options: ["Three hours long", "Short, regular and honest", "Skipped when busy", "Only about failures"], answer: 1, why: "Brief consistent reviews keep systems alive." },
      { q: "Energy mapping helps you…", options: ["Schedule demanding work at your peak times", "Drink more coffee", "Avoid sleep", "Fill every hour"], answer: 0, why: "Matching task difficulty to energy improves output and mood." }
    ]
  };

  var ARTICLES = [
    {
      id: "learning-loops", title: "The Learning Loop: Why Small Daily Sessions Beat Weekend Marathons",
      category: "Study skills", readMins: 5, date: "Demo article",
      img: U("photo-1456513080510-7bf3a84b82f8"), imgAlt: "Student writing notes at a desk with books and a laptop",
      excerpt: "Spaced practice is unglamorous and extremely effective. Here is how to build a loop you will actually keep.",
      body: [
        ["p", "Most people learn in bursts: a free Saturday, six hours of video, a warm feeling of progress — and then, two weeks later, almost nothing retained. The research on memory is unkind to this approach. Spaced practice, revisiting material in short sessions over days, consistently outperforms cramming for long-term retention."],
        ["h", "Design the loop, not the marathon"],
        ["p", "A learning loop has three parts: a small input (one lesson), an active recall moment (a quiz, a summary from memory, teaching it back), and a scheduled return. Twenty focused minutes with recall beats two passive hours, because retrieval is what strengthens memory."],
        ["q", "You do not rise to the level of your motivation. You fall to the level of your loop."],
        ["p", "Start embarrassingly small. One lesson with your morning coffee. A five-question quiz at lunch. When the loop is automatic, lengthen it. The streak matters less than the return: missing a day is fine, missing the restart is the problem."],
        ["h", "Make it visible"],
        ["p", "Progress rings, streaks and checklists are not decoration — they are feedback. Seeing a ring close gives your brain a small, honest reward that makes tomorrow's session easier to start. That is exactly why LearnLoop shows your progress everywhere."]
      ]
    },
    {
      id: "portfolio-projects", title: "Portfolio Projects That Actually Get You Hired",
      category: "Careers", readMins: 6, date: "Demo article",
      img: U("photo-1499750310107-5fef28a66643"), imgAlt: "Laptop, notebook and coffee on a wooden desk",
      excerpt: "Recruiters skim. Here is how to choose, scope and present projects that survive the skim.",
      body: [
        ["p", "A portfolio is not a museum of everything you have made. It is an argument: here is the kind of problem I solve, and here is proof. Three strong, well-explained projects beat twelve unexplained screenshots every time."],
        ["h", "Pick problems, not tools"],
        ["p", "Choose projects that start from a real user problem — a booking flow for a local studio, a dashboard for a community group — rather than a tutorial clone. Hiring managers can spot tutorial output instantly, and it tells them nothing about your judgement."],
        ["q", "Show the decision, not just the result. The thinking is the portfolio."],
        ["p", "For each project, write three short sections: the problem, your process (including one thing that went wrong), and the outcome. Link to the live thing. If it is a concept, label it honestly as a concept — honesty reads as professionalism."],
        ["h", "Finish smaller"],
        ["p", "Scope projects you can complete in two weeks. A finished small thing demonstrates shipping; an abandoned grand thing demonstrates the opposite."]
      ]
    },
    {
      id: "design-critique", title: "How to Give (and Take) Design Critique Without Tears",
      category: "Design", readMins: 4, date: "Demo article",
      img: U("photo-1553877522-43269d4ea984"), imgAlt: "Team discussing sketches pinned to a wall",
      excerpt: "Critique is a skill with rules. Learn them and your work — and your team — gets better fast.",
      body: [
        ["p", "Good critique is about the work's goals, not the reviewer's taste. Before anyone comments, the designer states the goal, the audience and the stage: early exploration needs different feedback than final polish."],
        ["h", "Describe, then prescribe"],
        ["p", "Start with what you see and what effect it has: 'The headline competes with the image, so I read neither first.' That is actionable. 'Make it pop' is not. Prescriptions come last, and they are optional — the designer owns the solution."],
        ["q", "Critique the work against its goal, never the person against your taste."],
        ["p", "Receiving critique well is equally learnable: listen fully, ask clarifying questions, separate 'this is broken' from 'this is not my preference', and thank people. You do not have to take every note — but you do have to understand it."]
      ]
    },
    {
      id: "focus-rituals", title: "Five Focus Rituals from People Who Ship",
      category: "Productivity", readMins: 5, date: "Demo article",
      img: U("photo-1501504905252-473c47e087f8"), imgAlt: "Tidy desk with notebook, glasses and a cup of tea",
      excerpt: "Rituals beat willpower. Steal these five small ones and adapt them to your day.",
      body: [
        ["p", "Focus is rarely a personality trait; it is usually an environment plus a ritual. The people who consistently ship deep work tend to have boring, repeatable ways of starting."],
        ["h", "The shutdown note"],
        ["p", "End each session by writing the next concrete step. Tomorrow-you starts in seconds instead of reconstructing context for twenty minutes."],
        ["h", "One tab, one task"],
        ["p", "Close everything unrelated. It feels extreme for a day and obvious forever after. Pair it with a visible timer: ninety minutes on, fifteen genuinely off."],
        ["q", "You cannot manage attention you have not made visible."],
        ["p", "Finally, protect a weekly review — ten minutes, same time, looking at what actually happened versus what you planned. Rituals compound quietly."]
      ]
    },
    {
      id: "data-honesty", title: "Honest Charts: A Field Guide to Not Misleading People",
      category: "Data", readMins: 6, date: "Demo article",
      img: U("photo-1460925895917-afdab827c52f"), imgAlt: "Laptop showing line charts and analytics",
      excerpt: "Truncated axes, cherry-picked ranges, rainbow palettes — how to spot and avoid chart tricks.",
      body: [
        ["p", "Every chart is an argument, and arguments can be rigged. The most common trick is the truncated axis: starting a bar chart at 90 instead of 0 turns a 2% difference into a visual landslide."],
        ["h", "Check the range, then the labels"],
        ["p", "Cherry-picked date ranges are the second classic. A stock 'soaring' since March may simply be recovering from February. Honest charts show enough context for the reader to judge."],
        ["q", "If a chart needs a trick to be convincing, the data is not convincing."],
        ["p", "Colour is the third lever. Highlighting one series while greying the rest is legitimate emphasis; using alarming red for a competitor and calm green for yourself, with identical values, is persuasion dressed as analysis. Learn the tricks and you will see them everywhere — including, hopefully, never in your own work."]
      ]
    },
    {
      id: "teach-to-learn", title: "Teach It to Learn It: The Feynman Technique, Practised",
      category: "Study skills", readMins: 4, date: "Demo article",
      img: U("photo-1546410531-bb4caa6b424d"), imgAlt: "Teacher explaining a concept at a whiteboard",
      excerpt: "If you cannot explain it simply, you do not understand it yet. A practical guide to learning by teaching.",
      body: [
        ["p", "Physicist Richard Feynman had a simple test for understanding: explain the idea in plain language, as if to a curious twelve-year-old. Where your explanation gets vague or jargon-heavy, that is exactly where your understanding is thin."],
        ["h", "The four steps"],
        ["p", "Pick a concept. Write an explanation without jargon. Find the gaps — the places you waved your hands — and go back to the source for just those. Then simplify again, with an analogy if you can."],
        ["q", "Jargon is often a hiding place for confusion."],
        ["p", "You do not need an audience. A notebook, a voice memo, or explaining to a patient friend all work. In LearnLoop, lesson notes and quizzes play this role: writing what you learned, in your words, is where learning locks in."]
      ]
    }
  ];

  var PLANS = [
    { id: "starter", name: "Starter", monthly: 0, yearly: 0, tagline: "Dip a toe in", features: ["1 free demo course seat", "Lesson progress tracking", "Community journal access", "Quiz practice mode"] },
    { id: "plus", name: "Plus", monthly: 14, yearly: 119, tagline: "For steady learners", featured: true, features: ["All demo courses included", "Certificates on completion", "Downloadable worksheets", "Priority concept support", "New courses monthly"] },
    { id: "teams", name: "Teams", monthly: 39, yearly: 329, tagline: "For small teams", features: ["Everything in Plus", "5 learner seats included", "Instructor insights dashboard", "Team progress reports", "Custom learning paths"] }
  ];

  var api = { COURSES: COURSES, QUIZZES: QUIZZES, ARTICLES: ARTICLES, PLANS: PLANS, U: U };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.LL_DATA = api;
})(typeof window !== "undefined" ? window : globalThis);
