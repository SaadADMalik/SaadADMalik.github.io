export const person = {
  name: "Saad W.",
  short: "Saad W.",
  years: "4+ years",
  photo: "/images/portrait-cutout.webp",
  city: "Lahore",
  country: "Pakistan",
  email: "saadadmalik04@gmail.com",
  phone: "+92 306 4009748",
  phoneHref: "tel:+923064009748",
  github: "https://github.com/SaadADMalik",
  linkedin: "https://www.linkedin.com/in/saadwaleedmalik",
  resume: "/resume/Saad_Waleed_Resume.pdf",
  summary: "I’m an AI engineer based in Lahore. I lead an engineering team and take projects from requirements through release. I still write code. On a voice receptionist for clinics, I cut the median reply time from about 2 seconds to 1.3–1.5 seconds when the language model answered.",
};

export const skillGroups = [
  {
    name: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "SQL", "Node.js"],
  },
  {
    name: "AI / Agents",
    items: [
      "LangGraph",
      "OpenClaw",
      "MCP",
      "Claude / OpenAI APIs",
      "RAG",
      "Embeddings",
      "FAISS",
      "Pinecone",
      "Qdrant",
      "SentenceTransformers",
      "A2A",
      "XGBoost",
      "PyTorch",
    ],
  },
  {
    name: "Voice AI",
    items: ["LiveKit Agents", "WebRTC", "Deepgram", "Cartesia", "Silero VAD"],
  },
  {
    name: "Evaluation & testing",
    items: ["Golden-set evaluation", "LLM judges", "Regression testing", "Mutation testing", "Playwright", "Latency tracking"],
  },
  {
    name: "Backend",
    items: ["FastAPI", "Flask", ".NET", "REST APIs", "Webhooks", "Background workers"],
  },
  {
    name: "Data",
    items: ["PostgreSQL", "pgvector", "Redis", "SQLite", "SQL Server"],
  },
  {
    name: "Frontend",
    items: ["React", "Next.js", "Streamlit", "Dash"],
  },
  {
    name: "Infrastructure",
    items: ["Docker", "Docker Compose", "GitHub Actions", "AWS", "ECS Fargate", "CloudWatch", "CI/CD"],
  },
];

export const stack = skillGroups.flatMap((group) => group.items);

export type Project = {
  slug: string;
  num: string;
  eyebrow: string;
  title: string;
  claim: string;
  lede: string;
  plate: string;
  demo?: string;
  href: string;
  live?: string;
  github?: string;
  evaluation?: string;
  stack: string[];
  focus: string;
  scenario: string;
  steps: { title: string; body: string }[];
  sections: { heading: string; paragraphs: string[] }[];
};

export const projects: Project[] = [
  {
    slug: "psx-desk",
    num: "01",
    eyebrow: "Multi-agent market research",
    title: "PSX Desk",
    claim: "Eight AI agents research a stock, debate both sides and verify the numbers. You decide whether to approve a simulated trade.",
    lede: "I built PSX Desk, a production-grade multi-agent system for the Pakistan Stock Exchange. Eight AI agents research the stocks on your watchlist, debate the case for and against each one and propose simulated trades. You decide which orders go through.",
    plate: "/images/work/psx-desk.webp",
    demo: "/videos/psx-desk-demo.mp4",
    href: "/work/psx-desk",
    stack: [
      "Python",
      "LangGraph",
      "FastAPI",
      "A2A",
      "MCP",
      "PostgreSQL",
      "Next.js",
      "TypeScript"
    ],
    focus: "I cut the load time of one slow page from 6–9 seconds to about 0.1 seconds. The build runs 225 Python tests alongside browser and security checks.",
    scenario: "Would you buy after a price jump?",
    steps: [
      {
        title: "Spot the move",
        body: "A stock on your watchlist closes higher. Open the day’s brief to see what changed in its price, valuation and company announcements.",
      },
      {
        title: "Read both cases",
        body: "One analyst sees stronger earnings. Another sees pressure on margins. Read their reasoning side by side and follow the figures back to the evidence.",
      },
      {
        title: "Challenge the brief",
        body: "Ask the advisor where the earnings figure came from. Check the company disclosure and decide whether the argument still holds.",
      },
      {
        title: "Test the decision",
        body: "Approve or decline the proposed order. If you approve, the simulator deducts fees and shows how your account performs against the index.",
      },
    ],
    sections: [
      {
        heading: "Why split the research across agents?",
        paragraphs: [
          "A price increase is an observation. Whether the stock is now expensive is a judgment. I used LangGraph to give those jobs to different agents. After the close, agents examine price action, valuation and company disclosures for the symbols on the watchlist. Each analyst can refer back to the evidence behind a finding.",
          "Two more agents take opposing positions on that research. The final brief preserves the strongest objections alongside the conclusion. An investor can see exactly where the arguments diverge, even when both agents agree on the figures.",
        ],
      },
      {
        heading: "What happens to an unsupported number?",
        paragraphs: [
          "Suppose the brief says earnings rose 18%. The direction might be right and the percentage wrong. A verifier checks the figure against the cited evidence and rejects it if the two disagree. The application calculates scores and applies the decision rules in code.",
          "This gives the system two distinct checks. The opposing arguments test the interpretation. The evidence check tests the numbers. Both analysts could repeat the same incorrect percentage, so agreement alone would be a weak test.",
        ],
      },
      {
        heading: "How can a reader challenge the result?",
        paragraphs: [
          "The Next.js interface puts the brief and advisor conversation in the same research flow. A reader can narrow a broad question about a stock to a specific disclosure, then check the answer against exchange, regulator or company material.",
          "For example, a reader might ask whether a rise in profit came from recurring operations or a one-off gain. That question changes how much weight to put on the earnings argument, even if the original percentage is accurate.",
        ],
      },
      {
        heading: "How does a run recover after a failure?",
        paragraphs: [
          "An overnight research run can stop halfway through a watchlist. I saved progress in PostgreSQL so the workflow can resume from a checkpoint. There’s a second problem if a step finishes just before the worker stops. A retry could repeat an action that already succeeded.",
          "I gave repeatable operations a unique identifier, called an idempotency key, so the system can recognize a retry. Signed service tokens identify the caller. Each audit entry links to the previous one, which makes changes to the recorded sequence detectable.",
        ],
      },
      {
        heading: "Where does the agent’s authority end?",
        paragraphs: [
          "A proposed order waits for the user’s decision. Only an approved proposal can reach the simulator. The demo account starts with Rs 1,000,000.",
          "The ledger records the proposal, the user’s decision and any simulated fill. Keeping those events separate lets a reader distinguish what the system suggested from what they actually chose. Fees and the KSE-100 comparison give the result context when the entire market rises.",
        ],
      },
    ],
  },
  {
    slug: "otie",
    num: "02",
    eyebrow: "Family scheduling",
    title: "Otie",
    claim: "When a school pickup clashes with a meeting, Otie finds someone who can help.",
    lede: "Otie coordinates family plans through private WhatsApp chats. When a meeting overlaps with school pickup, it asks another family member to help and waits for a reply before changing who is responsible.",
    plate: "/images/work/otie.webp",
    demo: "/videos/otie-demo.mp4",
    href: "/work/otie",
    live: "https://heyotie.com/",
    stack: [
      "WhatsApp",
      "AI agents",
      "Calendar"
    ],
    focus: "A family can agree on who will collect a child without sharing the contents of anyone’s private calendar.",
    scenario: "Who’s doing the pickup on Thursday?",
    steps: [
      {
        title: "Add the pickup",
        body: "One parent is due to collect a child at 5:30. A new client call overlaps with the trip.",
      },
      {
        title: "Check availability",
        body: "Otie compares the pickup with the schedules family members have chosen to share.",
      },
      {
        title: "Ask for a hand",
        body: "Another adult gets a private WhatsApp request. They can accept the pickup in that same chat.",
      },
      {
        title: "Close the loop",
        body: "Once they agree, Otie updates the family plan and tells the people involved who is coming.",
      },
    ],
    sections: [
      {
        heading: "What belongs on the shared schedule?",
        paragraphs: [
          "A family needs a common answer to “Who’s collecting me?” The details of a parent’s client call can stay private. Otie separates the shared commitment from the conversation that prompted the change.",
          "Each person talks to Otie in an individual WhatsApp thread. The assistant uses the calendar information each person allows it to see. The person taking the pickup needs a time and place. The child needs to know who is coming. Those are different messages about the same event.",
        ],
      },
      {
        heading: "Why ask someone who looks free?",
        paragraphs: [
          "A gap in a calendar says very little about whether someone can get across town in time. Otie treats that gap as a reason to ask. The handoff depends on an explicit reply from the person being asked.",
          "That distinction matters while the request is pending. A parent who sees a proposed replacement still needs to know whether anyone has accepted responsibility. The confirmation is the point at which the revised plan can be communicated.",
        ],
      },
      {
        heading: "What changes when a class moves?",
        paragraphs: [
          "Consider a tuition class that moves from Wednesday to Friday. Otie needs to consider the student’s new slot and any pickup that depends on it. A single broadcast to the whole family would leave each person to work out which part concerns them.",
          "Otie sends the student the revised class details and coordinates the ride with the relevant adult. The same principle applies to booking an appointment. Finding an available time produces a suggestion. Booking it requires approval.",
        ],
      },
    ],
  },
  {
    slug: "rift",
    num: "03",
    eyebrow: "AI operations",
    title: "Rift AI",
    claim: "Rift handles email and meetings over WhatsApp. Summarizing long threads helped it complete 87 of 100 test tasks, up from 78.",
    lede: "Rift AI gives small-business owners one WhatsApp number for email, calendars and operational questions. An owner can pick an urgent thread, draft a reply and approve a meeting while the company’s accounts stay in its own workspace.",
    plate: "/images/work/rift.webp",
    demo: "/videos/rift-demo.mp4",
    href: "/work/rift",
    stack: [
      "WhatsApp",
      "OpenClaw",
      "Docker",
      "MCP",
      "Gmail",
      "Calendar",
      "Node.js",
    ],
    focus: "In a 100-query evaluation, Rift completed 87 tasks after I added summaries for long emails, up from 78 in the original run.",
    scenario: "Can you reschedule that client call?",
    steps: [
      {
        title: "Find the thread",
        body: "An owner asks Rift to check a client’s email and find a meeting time later in the week.",
      },
      {
        title: "Open the workspace",
        body: "Rift identifies the sender and starts the company’s agent if it has gone idle.",
      },
      {
        title: "Review the proposal",
        body: "The agent reads the email, checks the calendar and returns a proposed invitation in WhatsApp.",
      },
      {
        title: "Give approval",
        body: "The owner checks the recipient and time. Only after confirmation does Rift create the invitation.",
      },
    ],
    sections: [
      {
        heading: "What can the shared number access?",
        paragraphs: [
          "I built a Node.js gateway that maps an incoming phone number to a company. Its job is to route the message to the right OpenClaw instance. Gmail credentials and calendar connections stay in that company’s workspace.",
          "Each company has a dedicated Docker container, a workspace directory and a list of permitted senders. This keeps two companies’ conversations in separate processes even when they arrive at the same WhatsApp number seconds apart.",
        ],
      },
      {
        heading: "What stays running between messages?",
        paragraphs: [
          "An owner might send five requests before breakfast and go quiet for the rest of the day. Keeping a full agent running for every idle company would tie up compute between requests.",
          "The router starts the relevant container on demand. When the agent goes idle, its process stops and its workspace persists on disk. The tradeoff is a startup delay on the next message in exchange for releasing idle compute.",
        ],
      },
      {
        heading: "Did summarizing long emails help?",
        paragraphs: [
          "A long email chain can bury a short request. I changed how Rift handles these threads by summarizing the email before the agent works on the task. I measured whether the agent completed the request across a set of 100 queries.",
          "Successful completions rose from 78 to 87. That is nine more completed tasks on this evaluation set. I also set up end-to-end tests, evaluations and secret scanning on pull requests, with CloudWatch monitoring after deployment.",
        ],
      },
      {
        heading: "Who can act on an email?",
        paragraphs: [
          "Each business connects its own model subscription and tools. The Model Context Protocol (MCP) gives the agent a way to call Gmail, Calendar and other integrations within that workspace.",
          "Reading an email and sending a reply have different consequences. Rift can retrieve a thread and prepare a draft immediately. The owner gets a chance to catch a wrong recipient or time before a separate tool call sends the message or creates a meeting.",
        ],
      },
    ],
  },
  {
    slug: "ib-extractor",
    num: "04",
    eyebrow: "Document intelligence",
    title: "IB Extractor",
    claim: "One voice note can start two property records, each with its own review.",
    lede: "One Inbox, the review app behind IB Extractor, turns voice notes, photos and messages in English, Urdu and Roman Urdu into drafts for six property departments. Staff can check the original words behind each field and file one request while another waits for details.",
    plate: "/images/work/ib-extractor.webp",
    demo: "/videos/ib-extractor-demo.mp4",
    href: "/work/ib-extractor",
    github: "https://github.com/SaadADMalik/IB-Extractor",
    evaluation: "https://github.com/SaadADMalik/IB-Extractor/blob/main/eval/reports/current.md",
    stack: [
      "TypeScript",
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Gemini",
      "Zod"
    ],
    focus: "On the 101-case main evaluation, 94 cases reached the expected departments after retries. 82 passed the full record checks.",
    scenario: "One message, two open requests",
    steps: [
      {
        title: "Read the message",
        body: "A resident reports a broken streetlight and disputes a late fee in the same voice note.",
      },
      {
        title: "Split the work",
        body: "Customer Service gets a repair draft. Finance gets a dispute. Each shows the words that support it.",
      },
      {
        title: "File the repair",
        body: "The reviewer checks the location and files the complaint. Finance still needs a payment reference.",
      },
      {
        title: "Follow up",
        body: "The resident sends the reference. Finance can now check the revised draft without reopening the repair.",
      },
    ],
    sections: [
      {
        heading: "How much should the model decide?",
        paragraphs: [
          "Gemini proposes record types and extracts fields with supporting quotes. The NestJS service maps those types to departments, checks the evidence and verifies details such as plot and payment references. A department can only review the work it has permission to see.",
          "A request with an unclear destination goes to general review. A reviewer can choose a department and record type, then run the checks again. Filing stays blocked until the request has a destination. A known destination with missing information triggers a follow-up with the sender.",
        ],
      },
      {
        heading: "What if two reviewers file at once?",
        paragraphs: [
          "A disabled button only protects one browser. A slow response can lead to a retry, and two people can have different versions of the same draft open. Version checks keep an older review from overwriting a newer edit.",
          "PostgreSQL enforces unique filing identifiers, one booking per plot and unique payment references. Those constraints protect the register even when requests arrive together. Filing a refund request records the request. It gives the model no authority to move money.",
        ],
      },
      {
        heading: "What did the evaluation catch?",
        paragraphs: [
          "The main suite measured 101 cases against expected results defined before the run. On the first attempt, 84 matched the expected departments and task counts. Only 73 passed the full checks. With retries, those counts rose to 94 and 82 respectively.",
          "That leaves 12 cases where routing succeeded but the full checks still failed after retries. The stricter test also checks details such as record types, field values, evidence, holds and follow-up questions. A team looking only at routing accuracy would miss those errors.",
        ],
      },
    ],
  },
  {
    slug: "peak-qa",
    num: "05",
    eyebrow: "QA engineering",
    title: "Peak QA",
    claim: "Give an AI tester a URL and get a bug report with screenshots and steps to reproduce it.",
    lede: "Peak QA uses AI agents to test a website in a browser and report defects with screenshots and steps to reproduce them. QA teams can watch the run, review the evidence and send verified issues to Slack or Linear.",
    plate: "/images/work/peak.webp",
    demo: "/videos/peak-demo.mp4",
    href: "/work/peak-qa",
    stack: [
      "LangGraph",
      "Playwright",
      "FastAPI",
      "PostgreSQL",
      "Next.js",
      "Docker",
    ],
    focus: "A tester can see what the agent clicked, what the page showed and why a suspected defect made it into the report.",
    scenario: "A visitor can’t submit an enquiry",
    steps: [
      {
        title: "Start a run",
        body: "A team submits its site. Peak QA maps the public pages and groups related ones, including the contact form.",
      },
      {
        title: "Try the form",
        body: "A browser worker fills in the fields and clicks submit. It captures what the browser displays after the click.",
      },
      {
        title: "Check the finding",
        body: "A separate validation step examines the screenshot and page structure for a missed field or a genuine failure.",
      },
      {
        title: "Hand it to engineering",
        body: "A verified issue includes the page, actions and evidence so an engineer can repeat the failure.",
      },
    ],
    sections: [
      {
        heading: "How do you divide up a whole site?",
        paragraphs: [
          "I built Peak QA as a service that runs outside the application under test. A breadth-first crawl discovers linked pages and groups them into modules such as pricing, contact and sign-in. This gives workers a defined area to explore and lets the team follow progress by feature.",
          "The Next.js console talks to a FastAPI backend. The API queues runs by organization and scopes credentials and quotas to that team. A live browser feed and timeline let a tester inspect an ongoing run before the final report arrives.",
        ],
      },
      {
        heading: "When is a failed action a bug?",
        paragraphs: [
          "A form that stays on screen could be broken, or the agent might have skipped a required field. A LangGraph agent uses page context and its action history to choose the next Playwright interaction. It can flag a possible defect as it goes.",
          "A second AI agent, the Critic, checks the first agent’s report against the screenshot and the browser’s underlying page structure before filing it. That separation gives the reviewer evidence for the observed behavior and a sequence of actions to repeat. A product owner still decides whether an unusual flow makes sense for a customer.",
        ],
      },
      {
        heading: "What if a worker disappears?",
        paragraphs: [
          "Parallel workers claim modules for a limited time and send regular signals while they run. If a worker stops reporting, its claim expires and another worker can pick up the unfinished module. Completed modules keep their results.",
          "Step, time and cost limits bound each worker’s exploration. An action that could change important data waits for a person to approve it. These controls let a team run a large crawl without giving each agent an unlimited budget or unrestricted authority.",
        ],
      },
    ],
  },
  {
    slug: "casino-rag",
    num: "06",
    eyebrow: "Retrieval",
    title: "Casino Knowledge Base",
    claim: "Ask a question in plain English and follow the answer back to the source document.",
    lede: "Casino staff can ask policy questions in plain English and check the source behind an answer. The search system follows each person’s department permissions across HR, finance and operations as the document collection grows.",
    plate: "/images/work/casino.webp",
    demo: "/videos/casino-demo.mp4",
    href: "/work/casino-rag",
    stack: ["RAG", "BM25", "Embeddings", "AWS EC2", "Python", "RBAC"],
    focus: "A staff member’s role determines which passages the system can use to answer a question, even when several departments use the same terminology.",
    scenario: "Which approval policy applies?",
    steps: [
      {
        title: "Ask in plain English",
        body: "An operations employee wants to know who can approve an expense. They have no filename or policy number.",
      },
      {
        title: "Limit the search",
        body: "The system restricts retrieval to documents available to that employee’s role.",
      },
      {
        title: "Find the passage",
        body: "Search combines the employee’s exact words with related terms such as spending authorization.",
      },
      {
        title: "Check the answer",
        body: "The employee follows the citation to see the approval rule in its original context.",
      },
    ],
    sections: [
      {
        heading: "How do permissions shape an answer?",
        paragraphs: [
          "I built a retrieval-augmented generation system, or RAG. It searches the organization’s documents first, then gives a language model relevant passages to answer the question. That makes the choice of passages a permissions decision.",
          "Access rules apply during retrieval. If an HR document matches an operations employee’s question but falls outside their role, its text stays out of the material used to produce the answer. Hiding the citation after generating a response would leave the content exposed.",
        ],
      },
      {
        heading: "Why use two search methods?",
        paragraphs: [
          "An exact policy code is a strong clue. An employee asking about “time off” may also need a document that calls it “annual leave.” BM25 scores matching words, while vector search finds passages with similar meanings. Query rewriting helps bridge differences in phrasing.",
          "A cross-encoder then reads the question together with each candidate passage and ranks the matches again. This extra pass costs compute, so it runs on the shortlist. The answer includes citations so staff can inspect the selected source.",
        ],
      },
      {
        heading: "What happens as the archive grows?",
        paragraphs: [
          "Scheduled ingestion splits incoming documents into searchable passages and updates the index. The original files stay on site. The system uses numerical representations of passages, called embeddings, for the remote search component on AWS EC2.",
          "Passage size affects both cost and usefulness. A very short passage can separate a policy from its exceptions. A very long one takes up space in every answer. I tuned the chunks, cached metadata and kept the fixed instructions short to limit repeated work.",
        ],
      },
    ],
  },
  {
    slug: "autoinsight",
    num: "07",
    eyebrow: "Digitizing workshops",
    title: "AutoInsight",
    claim: "Mechanics update jobs by voice in Urdu and Hinglish. Across 15+ workshops, the app handles 200+ service transactions a month.",
    lede: "AutoInsight lets mechanics open jobs and update a workshop board by voice in Urdu and Hinglish. The same work order gives the service desk a promised completion time and the owner a record of labor across the week.",
    plate: "/images/work/autoinsight.webp",
    demo: "/videos/autoinsight-demo.mp4",
    href: "/work/autoinsight",
    stack: ["Flutter", ".NET", "OpenAI API", "JSON contracts", "CI/CD"],
    focus: "15+ active workshops use AutoInsight for 200+ service transactions a month. Voice intent classification reached 84% accuracy.",
    scenario: "From the service bay to the weekly report",
    steps: [
      {
        title: "Open a job",
        body: "The service desk links a customer and vehicle to a work order. A mechanic can use voice or a short form.",
      },
      {
        title: "Update by voice",
        body: "A mechanic reports progress in Urdu or Hinglish while working on the vehicle.",
      },
      {
        title: "Check the queue",
        body: "The service desk sees the job’s status and can spot work approaching its promised deadline.",
      },
      {
        title: "Review the week",
        body: "The owner can compare recorded labor time and job volume across the workshop.",
      },
    ],
    sections: [
      {
        heading: "Why start with the mechanic?",
        paragraphs: [
          "Job cards, intake details and labor hours were spread between paper notebooks and group chats. A manager could ask for a weekly report, but someone still had to reconstruct which vehicle each update belonged to.",
          "I worked across the Flutter mobile app and .NET backend. The main design constraint was how to capture useful information while a mechanic was busy in the bay. Voice and a short form both feed the same work order, so staff can choose the input that suits the task.",
        ],
      },
      {
        heading: "What did 84% measure?",
        paragraphs: [
          "A spoken request can mix Urdu grammar with English workshop terms. I iterated on the prompts that classify the requested action, such as opening a work order or changing its status. Intent classification reached 84% accuracy.",
          "That figure measures whether the system selected the right kind of action. It says nothing about whether every customer name or vehicle detail was captured correctly. The distinction matters because choosing the right operation is only one part of updating the right record.",
        ],
      },
      {
        heading: "Who can change a job card?",
        paragraphs: [
          "The language model returns structured JSON for the proposed action. Each action has a defined set of fields. The .NET application owns the permissions and the database write, so a voice command goes through the application’s rules.",
          "The same underlying job record connects scheduling, service deadlines and labor analytics. A mechanic’s update can therefore inform the front desk during the shift and contribute to the owner’s weekly view without a second round of data entry.",
        ],
      },
    ],
  },
];

export const experience = [
  {
    role: "Agentic AI Engineer",
    org: "Evaa Pvt Ltd",
    dates: "May 2026 to Present",
    points: [
      "Autosmart Tech engaged me for this role in parallel with my work on workshop software.",
      "I lead the AI engineering team and manage delivery. I gather requirements, plan work, review code and coordinate releases with stakeholders.",
      "I built Rift AI and Peak QA. I used PostgreSQL checkpoints and worker health checks so long-running jobs can resume after a failure.",
    ],
  },
  {
    role: "AI Engineer",
    org: "Autosmart Tech",
    dates: "July 2025 to Present",
    points: [
      "I built the AI and .NET services behind a Flutter app that handles 200+ service transactions a month across 15+ workshops.",
      "I refined the prompts for mechanics’ voice commands in Urdu and Hinglish. Intent classification reached 84% accuracy.",
      "I shipped job tracking, service-level monitoring and labor-time reports, and set up code review and automated checks for mobile releases.",
    ],
  },
  {
    role: "AI / ML Engineer",
    org: "Optivex Solutions",
    dates: "February 2023 to July 2025",
    points: [
      "I built a role-based search system for a casino’s internal documents. It used Pinecone for retrieval and kept sensitive text on site.",
      "I deployed the system on AWS EC2 and added caching to reduce response times and compute costs.",
      "I built an XGBoost model to estimate the risk of hospital readmission within 30 days and delivered it through a Flask API and a Dash dashboard.",
    ],
  },
];

export const additionalProjects = [
  {
    name: "VoicingReceptions",
    category: "Voice AI",
    description: "Patients call from a browser and confirm a clinic visit by voice or tap. I split listening, reasoning and speech into separate stages so the system can check a reply against the booking database before saying it aloud.",
    result: "Median reply time when the language model answered fell from about 2 seconds to 1.3–1.5 seconds. I checked the system with 248 agent tests, 136 API tests and 15 scenarios using a live model.",
    detail: "I used PostgreSQL access policies to keep clinics separate. The agent can only confirm a visit once the database records it. Request keys and database constraints guard against duplicate bookings.",
    tools: ["LiveKit Agents", "WebRTC", "Deepgram", "FastAPI", "PostgreSQL", "AWS ECS Fargate"],
  },
  {
    name: "TrainerSource",
    category: "Partner commerce",
    description: "Trainers give clients a code that unlocks a private storefront. I connected BigCommerce orders to a partner portal so trainers can track what they earn on first purchases and repeat orders.",
    result: "An order notification creates the commission record. The portal uses each person’s role to decide which records they can see.",
    detail: "I connected the portal to Telegram so partners can ask product questions in chat. The assistant can look up details in the product knowledge base before replying.",
    tools: ["Next.js", "Supabase", "BigCommerce", "Telegram Mini Apps", "Gemini"],
  },
];

export const contributions = [
  {
    repo: "AG2 (AutoGen)",
    logo: "/images/ag2ai.png",
    url: "https://github.com/ag2ai/ag2/pull/3870",
    body: "I added a Supabase storage extension so agents can recover conversations and shared knowledge after a restart. I tested concurrent writes and kept each tenant’s data separate with PostgreSQL access rules.",
  },
  {
    repo: "Promptfoo",
    logo: "/images/promptfoo.png",
    url: "https://github.com/promptfoo/promptfoo/pull/13320",
    body: "When a grader can’t score an answer, counting it as a failure distorts the result. I added a way for JavaScript, Python and Ruby graders to skip those cases and carried that distinction through to the dashboard and exports.",
  },
  {
    repo: "OpenClaw",
    logo: "/images/openclaw-icon.png",
    url: "https://github.com/openclaw/openclaw/pull/223103",
    body: "I updated the scheduler to handle leading zeros consistently so jobs could start at different times. I tested 36 timing combinations and checked the schedule after restarting the gateway.",
  },
];

export const certifications = [
  {
    title: "Large Language Models on AWS",
    file: "/certs/llms-on-aws.pdf",
    kind: "pdf" as const,
  },
  {
    title: "MLOps Essentials: Model Deployment and Monitoring",
    file: "/certs/mlops-deployment-monitoring.pdf",
    kind: "pdf" as const,
  },
  {
    title: "MLOps Essentials: Model Development and Integration",
    file: "/certs/mlops-development-integration.pdf",
    kind: "pdf" as const,
  },
  {
    title: "Complete Guide to AWS Software Deployment",
    file: "/certs/aws-software-deployment.pdf",
    kind: "pdf" as const,
  },
  {
    title: "MLOps Tools: MLflow and Hugging Face",
    file: "/certs/mlops-mlflow-huggingface.pdf",
    kind: "pdf" as const,
  },
  {
    title: "Micro1 Certified",
    file: "/certs/micro1.webp",
    kind: "image" as const,
  },
];

export const education = {
  title: "BS Software Engineering",
  org: "Virtual University of Pakistan",
};
