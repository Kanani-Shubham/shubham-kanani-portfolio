export type Project = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  status: string;
  summary: string;
  problem: string;
  solution: string;
  contribution: string;
  stack: string[];
  steps: string[];
  features: string[];
  challenge: string;
  decision: string;
  result: string;
  lesson: string;
  next: string;
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "talentos",
    name: "TalentOS AI",
    category: "AI applications",
    tagline: "A career roadmap from your code",
    status: "Built",
    summary:
      "I built a career dashboard that reads a résumé alongside a GitHub profile and suggests what to learn next for a target role.",
    problem:
      "A student might list Python on a résumé and have three working projects on GitHub. How does that experience line up with an AI engineering internship?",
    solution:
      "TalentOS combines résumé analysis, repository activity and a target role to identify skill gaps, build a learning roadmap and suggest relevant openings.",
    contribution:
      "I implemented authentication, résumé parsing and AI analysis, then connected the results to a React dashboard backed by Supabase.",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Supabase",
      "PostgreSQL",
      "Gemini",
      "Groq",
    ],
    steps: [
      "Résumé and GitHub",
      "Profile analysis",
      "Skill gaps",
      "Career roadmap",
      "Job matches",
    ],
    features: [
      "Résumé feedback by role",
      "GitHub activity analysis",
      "Interactive learning roadmap",
      "Internship recommendations",
    ],
    challenge:
      "A résumé describes what someone says they can do. A repository shows a narrower slice of what they have built. Both can leave useful skills out.",
    decision:
      "I kept the résumé and GitHub analyses individually accessible, with a shared dashboard for the target role.",
    result:
      "A student can go from profile review to a roadmap with trackable milestones and a list of opportunities in one account.",
    lesson:
      "A skills gap is easier to act on when the dashboard also gives you a concrete next task.",
    next: "I would link each skill suggestion to the exact résumé line or repository that informed it.",
    demo: "https://the-talent-os.vercel.app/",
  },
  {
    slug: "ecosphere",
    name: "EcoSphere AI",
    category: "AI applications",
    tagline: "Carbon tracking from everyday receipts",
    status: "Hackathon entry",
    summary:
      "I built an offline-first web app that scans receipts, estimates the carbon impact of purchases and tracks changes over time.",
    problem:
      "Logging a grocery trip item by item makes it hard to keep a daily record of purchases and their environmental impact.",
    solution:
      "EcoSphere uses Gemini Vision to read a receipt and estimate its footprint. A dashboard groups entries by category and time period.",
    contribution:
      "I built the receipt analysis flow, tracking dashboard and community challenges, and added offline support with a service worker and IndexedDB.",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Gemini Vision",
      "IndexedDB",
      "PWA",
      "Tailwind CSS",
    ],
    steps: [
      "Receipt image",
      "Vision OCR",
      "Impact estimate",
      "Local history",
      "Trend charts",
    ],
    features: [
      "Receipt scanning",
      "Carbon estimates by category",
      "Offline history",
      "Community challenges",
    ],
    challenge:
      "Receipt analysis calls a remote model. People still need access to their existing entries when their connection drops.",
    decision:
      "I used a service worker for the app and IndexedDB for local data, keeping saved history available independently of a fresh scan.",
    result:
      "EcoSphere scored 96.19/100 in Hack2Skill PromptWars 2026. I ranked 161st among 37,783 participants.",
    lesson:
      "Planning for a lost connection changed how I divided the work between the browser and the model.",
    next: "I would let people correct individual receipt lines and see how each correction changes the estimate.",
    github: "https://github.com/Kanani-Shubham/ecosphere-ai",
    demo: "https://echosphere-ai.netlify.app/",
  },
  {
    slug: "gov-exam",
    name: "Gov Exam AI",
    category: "AI applications",
    tagline: "Practice tests from past papers",
    status: "Built",
    summary:
      "I built ExamAI Pro to turn previous exam papers into timed practice sessions with step-by-step solutions.",
    problem:
      "Aspirants preparing for government exams often have a folder full of past papers. Building a short practice test from those PDFs takes time.",
    solution:
      "Students upload a paper or choose a subject, set the difficulty and question count, and take a practice test with explanations.",
    contribution:
      "I built the React study interface, document extraction flow and Gemini question generation, along with timed tests and answer review.",
    stack: ["React", "Gemini", "Document processing"],
    steps: [
      "Past paper",
      "Text extraction",
      "Question generation",
      "Timed test",
      "Answer review",
    ],
    features: [
      "PDF-based tests",
      "Subject and difficulty controls",
      "Worked solutions",
      "Revision cards",
    ],
    challenge:
      "An uploaded paper can cover several subjects, while a student may have time for just ten maths questions.",
    decision:
      "I gave students controls for test length, target exam and difficulty before generating a practice set.",
    result:
      "Students can practise reasoning, maths, general knowledge, current affairs and language, then revisit the method behind each answer.",
    lesson:
      "The explanation after a wrong answer is often the most useful part of the session.",
    next: "I would attach a source page to each question drawn from an uploaded paper so students can check the original.",
    demo: "https://gov-exam-ai.netlify.app/",
  },
  {
    slug: "trademind",
    name: "TradeMind AI",
    category: "AI applications",
    tagline: "A market simulator for beginners",
    status: "Built",
    summary:
      "I built a paper trading simulator where beginners can place virtual orders, inspect brokerage fees and ask how a trade works.",
    problem:
      "A price chart leaves out much of what a beginner needs to understand, including how an order changes a cash balance and what fees cost.",
    solution:
      "TradeMind combines Indian equity and crypto price feeds with a virtual portfolio, simulated order execution and a Gemini assistant.",
    contribution:
      "I connected market data APIs to the React interface, built the order and portfolio flows, and integrated the assistant.",
    stack: ["React", "Node.js", "Gemini", "Market data APIs"],
    steps: [
      "Market feed",
      "Simulated order",
      "Fee calculation",
      "Virtual portfolio",
      "Trade history",
    ],
    features: [
      "Equity and crypto watchlists",
      "Virtual orders",
      "Brokerage simulation",
      "Trade explanations",
    ],
    challenge:
      "A portfolio total alone makes it difficult to trace which orders and charges changed the balance.",
    decision:
      "I paired the current holdings view with a transaction history and included brokerage in simulated orders.",
    result:
      "A learner can follow a practice order through to its effect on a virtual portfolio without committing real funds.",
    lesson:
      "I learned to make the numbers behind a simulation inspectable before adding an AI explanation.",
    next: "I would add a replay mode that walks through a past order one balance change at a time.",
    demo: "https://trademind-ai-pro.netlify.app/",
  },
  {
    slug: "mockmate",
    name: "MockMate AI",
    category: "AI applications",
    tagline: "Interview practice with structured feedback",
    status: "Hackathon entry",
    summary:
      "For CodeWave in Bhavnagar, I built an interview practice app that generates role-specific questions and reviews each answer.",
    problem:
      "When practising alone, it is easy to find sample questions and difficult to tell which parts of an answer need work.",
    solution:
      "MockMate uses the target job and seniority to generate questions. It evaluates responses and groups feedback into strengths and areas for improvement.",
    contribution:
      "As a full-stack developer, I built the Flask interview interface, the answer evaluation flow and the prompts for role-specific questions.",
    stack: ["Python", "Flask", "LLM integration"],
    steps: [
      "Role and level",
      "Question prompts",
      "Candidate answers",
      "Answer review",
      "Practice report",
    ],
    features: [
      "Role-specific questions",
      "Answer evaluation",
      "Practice scores",
      "Improvement tips",
    ],
    challenge:
      "A score on its own gives a candidate little guidance on what to do differently in the next interview.",
    decision:
      "I separated the interview interface from the evaluation API and presented scores alongside written feedback and specific next steps.",
    result:
      "The CodeWave project produces a practice report that candidates can use to review their answers before a second attempt.",
    lesson:
      "The most useful feedback points to a change someone can try in their very next answer.",
    next: "I would let candidates answer the same question twice and compare the two reports side by side.",
    github: "https://github.com/Kanani-Shubham/MockMate",
    demo: "https://mockmate-interview.onrender.com/",
  },
  {
    slug: "tender",
    name: "Tender RFP Generator",
    category: "AI applications",
    tagline: "From project brief to draft tender",
    status: "Built",
    summary:
      "I built a Flask tool that turns project details into a formatted tender or request for proposals ready for review.",
    problem:
      "A tender repeats project details across the scope of work, bill of quantities and eligibility criteria. Drafting and formatting these sections by hand is repetitive.",
    solution:
      "A single form captures the project requirements. A language model drafts the sections, and a PDF generator formats the document for review.",
    contribution:
      "I built the input form, connected Flask to a language model and implemented the PDF generation flow in Python.",
    stack: ["Python", "Flask", "LLM integration", "PDF automation"],
    steps: [
      "Project details",
      "Flask form",
      "Draft sections",
      "PDF rendering",
      "Human review",
    ],
    features: [
      "Structured project brief",
      "Scope of work",
      "Bill of quantities",
      "PDF export",
    ],
    challenge:
      "The length of a generated scope can vary widely while the finished document still needs consistent section order and formatting.",
    decision:
      "I separated drafting from PDF rendering so the document layout can stay consistent across different briefs.",
    result:
      "One submission produces a downloadable draft with a scope of work, eligibility criteria and a bill of quantities for someone to check.",
    lesson:
      "A well-designed input form can prevent ambiguity from spreading across several pages of generated text.",
    next: "I would add a review screen that flags missing values and lets the author approve each section before export.",
    github: "https://github.com/Kanani-Shubham/Hackthon_1",
  },
  {
    slug: "daily247",
    name: "Daily247",
    category: "AI applications",
    tagline: "A schedule you can rewrite",
    status: "Built",
    summary:
      "I built a planner that turns a plain-language description of a day or week into a schedule you can edit.",
    problem:
      "A student can describe a busy week in a few sentences. Entering the same routine into a calendar one task at a time is tedious.",
    solution:
      "Daily247 generates a draft timetable from the description, with a schedule editor and a separate view for longer-term goals.",
    contribution:
      "I connected natural-language scheduling to a daily task view, a weekly routine builder and manual editing controls.",
    stack: ["Natural language processing", "Web UI"],
    steps: [
      "Routine description",
      "Schedule generation",
      "Draft review",
      "Daily tasks",
    ],
    features: [
      "Weekly routine mode",
      "Manual task editing",
      "Goal tracking",
      "Daily progress",
    ],
    challenge:
      "A generated schedule can miss a commitment or assign too little time to a task.",
    decision:
      "I added a preview before applying the routine and kept individual tasks editable afterward.",
    result:
      "Users can describe their week once, review the proposed time blocks and adjust the plan as the week unfolds.",
    lesson:
      "Giving people a way to fix a single time slot makes a generated plan much easier to use.",
    next: "I would let users lock fixed commitments before regenerating the remaining time blocks.",
  },
  {
    slug: "jagdish",
    name: "Jagdish Cafe",
    category: "Web",
    tagline: "A café menu and order desk",
    status: "Built",
    summary:
      "I built a React café site with a menu for customers and an order desk for staff.",
    problem:
      "Customers want to see the food and prices. Staff need to find incoming orders quickly and update the menu.",
    solution:
      "The public site presents dishes and an ordering flow. A separate admin view handles menu items and order status.",
    contribution:
      "I built the customer-facing menu, cart and admin screens for managing items and orders.",
    stack: ["React", "JavaScript"],
    steps: ["Menu selection", "Cart review", "Order queue", "Status update"],
    features: [
      "Dish gallery",
      "Shopping cart",
      "Menu editor",
      "Order status controls",
    ],
    challenge:
      "Large food photographs help customers make a choice but get in the way when staff are scanning several orders.",
    decision:
      "I used image-led dish cards for the menu and a compact table with status controls for the order desk.",
    result:
      "The web app covers both sides of a café order, from browsing dishes to updating preparation status.",
    lesson:
      "The same menu item needs a different presentation depending on who is looking at it.",
    next: "I would add a sold-out switch so staff could pause an item during a busy service.",
    demo: "https://jagdish-cafe-demo.netlify.app/",
    github: "https://github.com/Kanani-Shubham/Jagdish_Cafe_Demo",
  },
  {
    slug: "phonkify",
    name: "Phonkify",
    category: "Web",
    tagline: "A writing tool for music ideas",
    status: "Built",
    summary:
      "I brought a Gemini tune description generator into a React music app with a mobile-first interface.",
    problem:
      "It can be hard to put the sound you have in mind into words when you only know the mood or genre.",
    solution:
      "Phonkify pairs a music browsing interface with an AI Studio where a listener can develop a tune idea into a written description.",
    contribution:
      "I built the React music interface and integrated Gemini to generate text descriptions of tune ideas.",
    stack: ["React", "Gemini"],
    steps: ["Tune idea", "Studio prompt", "Gemini", "Written description"],
    features: [
      "Music discovery interface",
      "AI Studio",
      "Tune description generation",
    ],
    challenge:
      "Writing about a track and browsing music require different amounts of attention on a small screen.",
    decision:
      "I gave the generator its own Studio view so the prompt and output have space alongside the rest of the music interface.",
    result:
      "The app generates a written starting point for a tune from a short musical idea.",
    lesson:
      "Naming the output clearly matters when a music app includes AI. Here the output is a description of a sound.",
    next: "I would add a way to save and compare variations of a description for the same idea.",
  },
  {
    slug: "prakriti",
    name: "Prakriti EV",
    category: "Web",
    tagline: "A showroom for smaller screens",
    status: "Redesign",
    summary:
      "I redesigned an electric vehicle website around the questions a rider asks before booking a test ride.",
    problem:
      "On a phone, a large vehicle photograph can push range, charging time and the next step several screens away.",
    solution:
      "The redesign groups performance figures, model imagery and a test-ride form into a responsive browsing flow.",
    contribution:
      "I reworked the frontend layout, type hierarchy and mobile navigation, including the model selection screen.",
    stack: ["React", "TypeScript", "Vite", "Responsive web design"],
    steps: [
      "Model overview",
      "Performance specs",
      "Model selection",
      "Test-ride form",
    ],
    features: [
      "Responsive product pages",
      "Grouped specifications",
      "Vehicle gallery",
      "Test-ride form",
    ],
    challenge:
      "The page needs to communicate what a vehicle looks like and how it fits into a daily commute.",
    decision:
      "I placed the headline performance figures together and used a visual model selector on the enquiry form.",
    result:
      "The redesigned pages guide visitors from the vehicle overview to a model-specific test-ride enquiry.",
    lesson:
      "Deciding which specifications belong together was as important as choosing the hero image.",
    next: "I would add a comparison view that keeps the same specifications aligned across models.",
    demo: "https://prakriti-ev-demo.netlify.app/",
    github: "https://github.com/Kanani-Shubham/Prakriti_EV",
  },
  {
    slug: "referee",
    name: "Referee AI",
    category: "AI applications",
    tagline: "Decisions with visible trade-offs",
    status: "Built",
    summary:
      "I built a comparison tool that asks what matters to you before recommending one of several options.",
    problem:
      "Choosing between Flutter and React Native, for example, depends on the team’s skills, timeline and UI needs. A generic list of pros and cons misses that context.",
    solution:
      "Referee gathers options, constraints and priorities, then uses Gemini to compare the choices and explain a recommendation.",
    contribution:
      "I built the guided input flow and connected it to an LLM evaluation that presents trade-offs and a written rationale.",
    stack: ["React", "TypeScript", "Gemini", "Prompt engineering"],
    steps: [
      "Decision brief",
      "Priorities",
      "Gemini comparison",
      "Recommendation",
    ],
    features: [
      "Guided decision brief",
      "Priority selection",
      "Side-by-side trade-offs",
      "Written rationale",
    ],
    challenge:
      "A recommendation can sound convincing even when the model has assumed a different budget or timeline.",
    decision:
      "I ask for constraints up front and show the strengths and risks of each choice alongside the recommendation.",
    result:
      "Users can review how the recommendation relates to their original priorities and judge whether the reasoning fits.",
    lesson:
      "The most useful part of a comparison is often the explanation of when the other option would win.",
    next: "I would let users change one priority and see which parts of the recommendation change with it.",
    github: "https://github.com/Kanani-Shubham/referee-ai-demo-final",
    demo: "https://referee-ai-demo.lovable.app/",
  },
  {
    slug: "secure-notes",
    name: "Secure Notes Pro",
    category: "Mobile",
    tagline: "Offline notes with a PIN",
    status: "Built",
    summary:
      "I built a Flutter notebook that stores entries on the device and gives users a PIN lock and portable backups.",
    problem:
      "Quick notes need to be available without a network connection. Keeping everything local also raises the question of how to move notes to another device.",
    solution:
      "Secure Notes Pro stores notes locally in Hive and supports JSON backup and restore, with favourites and colour categories for organising entries.",
    contribution:
      "I implemented the Flutter screens, Hive persistence, PIN flow, themes and JSON import and export.",
    stack: ["Flutter", "Dart", "Hive", "JSON"],
    steps: ["PIN entry", "Note editor", "Hive storage", "JSON backup"],
    features: [
      "Offline storage",
      "PIN access",
      "Mood-based colours",
      "Backup and restore",
    ],
    challenge:
      "A local notebook needs a recovery path that works without a cloud account.",
    decision:
      "I used Hive for everyday reads and writes and a separate JSON format for user-managed backups.",
    result:
      "Users can write and organise notes offline, export a copy and restore entries from a backup.",
    lesson:
      "I learned to design the restore experience alongside the editor, while the data model was still easy to change.",
    next: "I would add encrypted exports and a preview of duplicate notes before restoring a backup.",
    github: "https://github.com/Kanani-Shubham/ADF_ALA_3",
  },
  {
    slug: "veg-recipe",
    name: "Veg Recipe AI",
    category: "Mobile",
    tagline: "Vegetarian meals from pantry ingredients",
    status: "Built",
    summary:
      "I built a Flutter app for finding vegetarian recipes, generating ideas from available ingredients and planning meals for the week.",
    problem:
      "Some days you know the dish you want. On others, all you have is a list of ingredients and a few minutes to decide.",
    solution:
      "The app offers recipe search through a REST API and an AI Kitchen where Gemini proposes a dish from ingredients on hand.",
    contribution:
      "I integrated the recipe API and Gemini in Flutter and built the recipe detail, favourites and meal planner screens.",
    stack: ["Flutter", "Dart", "REST APIs", "Gemini"],
    steps: [
      "Dish or ingredients",
      "Recipe API or Gemini",
      "Recipe details",
      "Meal plan",
    ],
    features: [
      "Recipe search",
      "Ingredient-based generation",
      "Favourites",
      "Weekly meal planner",
    ],
    challenge:
      "An ingredient list and a dish name look similar in a search field, but they call for different kinds of results.",
    decision:
      "I separated catalogue search from AI Kitchen and kept ingredients and preparation steps easy to scan on a phone.",
    result:
      "Users can search for a familiar dish, generate an idea from pantry ingredients and organise recipes by day.",
    lesson:
      "Separating the two starting points made it easier to show where a recipe came from.",
    next: "I would combine the week’s recipes into a shopping list and let users mark ingredients they already have.",
    github: "https://github.com/Kanani-Shubham/ADF_ALA-2_Recipe_Finder_App",
  },
];
