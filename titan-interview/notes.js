window.INTERVIEW_NOTES=[
  [
    "Thank you for inviting me. I’m Ioannis Tzachristas, a researcher and lecturer at the Technical University of Munich. I grew up solving mathematics problems in Greece. Today I work on a version of that same question in engineering. When an AI system offers a decision, what would convince another person that it is right?",
    "I discussed this role with Niki Koutsiviti at Rebrain Greece in Munich. I’ll share the parts of my research at Huawei, BMW and SIXT that matter for an AI architect, then show how I would test an application with a TITAN maintenance team."
  ],
  [
    "I started in Ioannina, Greece. Olympiad problems taught me how to sit with an unfamiliar problem and make assumptions precise. In 2019 I won third prize in the Greek Archimedes Olympiad. At university I competed in SEEMOUS, and took gold in the Open Mathematical Olympiad in 2020 and 2021.",
    "At the 2021 International Mathematics Competition, I received a first prize. On Problem 8, the results table records a single full score. The habit I took away was to spend time on difficult cases even after the easier examples work.",
    "In 2026 I returned as TUM’s team leader in Bulgaria. That changed my job from solving a problem myself to helping other people find their own way through it. My training in electrical and computer engineering at NTUA, and later my move to Munich, gave that habit an engineering home."
  ],
  [
    "I joined Huawei’s trustworthy technology lab in Munich as an intern in July 2023. In January 2024 I began my master’s work on connecting language models to APIs, and that September I moved into a doctoral research role. From September 2026, my research and teaching role is at TUM.",
    "At Huawei, I supervised an LLM-driven vulnerability research project. The resulting paper, Perses, appeared at ACM AsiaCCS. For this interview, the important part is how we approached evaluation. We had to define the question, agree what counted as evidence, and communicate the limits of what a test could establish.",
    "The work crossed languages and disciplines. I spent time with Huawei researchers in Shenzhen and visited Hong Kong. In Munich I gave separate talks on agent access controls and on geometry. In Sopot, Poland, I co-hosted a European talent summit and moderated a panel. I learned to explain the same technical choice differently to a specialist, a student and a business audience."
  ],
  [
    "In my ARCADI work with Aifen Sui, we asked how an agent could complete a legitimate task while keeping control over tool use and data disclosure. A model can propose a plan. At runtime, the system checks the allowed actions and applies data policies at the tool and response boundaries.",
    "Demo cue, allow about twenty seconds. Open the access-control example on the site and compare a permitted response with the outcome when a restricted field is requested. Ask the panel what the maintenance planner can still see. If the site is unavailable, use the example on this slide.",
    "We compared five architectures on eleven scenarios in a deterministic microbenchmark. A strict design could block a legitimate booking. I would therefore measure successful task completion alongside violations and unnecessary blocks. Those are different questions, and a deployment owner needs to see both."
  ],
  [
    "BMW’s planners had three practical questions. Which newly registered prototypes would need a retrofit? What kind of work would they need, and how long could it take? I supervised Aina Vila Pons’s industrial master’s project from the TUM side, with a BMW co-supervisor. We had to turn the planning problem into labels and comparisons that both sides could interpret.",
    "The study linked registrations for 284,271 prototypes to 48,716 cleaned workshop visits. We compared classical methods to three ways of using a language model. Tree ensembles performed best as standalone models. On the binary task, embeddings retained useful information even on anonymized data, while direct prompting was at chance on the hashed inputs.",
    "If asked for the metric, the binary AUC was 0.982 for embedding features and 0.500 for direct prompting. These are measures of ranking in this study. They do not measure workshop savings. At TITAN I would make the same distinction between a benchmark improvement and a change to an operating decision."
  ],
  [
    "The second BMW project, with Siyuan Xiao and colleagues at TUM and BMW, asked which robot should plan first when several robots share a floor. A language model proposes a priority order, a classical algorithm computes the paths, and an independent check looks for conflicts.",
    "Demo cue, allow twenty seconds. Open the small routing example and switch the priority order. Point out a waiting step or a changed path, depending on the scenario shown. It illustrates the decision in the paper. It is a teaching grid, separate from the benchmark.",
    "In 440 larger benchmark scenarios, the classical longest-route-first rule found solutions in 399. Luna’s ordering found them in 375. Within the 359 both could solve, Luna cut movement or waiting by 8.25 steps on average. For a plant, that distinction translates to an explicit choice of acceptance criteria. How often must the operation succeed, and then how much time can we save on successful runs?"
  ],
  [
    "I co-organized the SIXT Hackathon 2026. My part was to bring forward the TUM enterprise data challenge and work with the teams. We wanted a task where the right answer depended on data engineering and business knowledge as well as an AI workflow. Each round supplied twenty-five linked tables and two hundred questions. A separate final dataset tested whether the approach generalized.",
    "Take a worked example. An order had two items at fifty dollars each, with fifteen dollars in total discounts. At the order-month exchange rate, the sale was 76.50 euros. A ten-dollar refund in a different month was worth 9.20 euros. Net revenue was therefore 67.30 euros. A model that silently applies one exchange rate to both transactions gives a plausible, wrong answer.",
    "Demo cue, allow fifteen seconds. Use the site to vary a finance or inventory input and inspect the calculation. It is the same conversation I would have with a plant planner. Which records are eligible, what business rule controls the answer, and can another team reproduce it?"
  ],
  [
    "In San Diego I presented three papers across ACL workshops. Two were about how to evaluate mathematical claims from language models. One reviewed systems that take geometry from natural language towards a checkable proof. The other examined what evidence supports claims of discovering new mathematics. The third, NOEM³A, dealt with multiple user intentions in mobile agents.",
    "I also applied that distinction to my own work. My preprint on Erdős Problem 1040 proposes a solution to a capacity-one case involving how small certain polynomial level sets can be. I used AI in developing the argument. There is a public manuscript that another mathematician can inspect, while independent verification of the full result remains open.",
    "I would carry the same discipline into an enterprise evaluation. A verified example, an automated test, a mathematical argument and an operator’s approval each answer different questions. On the site, a small mathematics example illustrates what a finite check can establish."
  ],
  [
    "Here is how I would put those lessons to work at TITAN. I would sit with one plant’s maintenance planners and choose a real upcoming shutdown. The pilot would answer a narrow question: which spare parts look likely to run short, and which records explain the alert? The first deliverable would be a decision definition that the plant, data team and purchasing team agree on.",
    "The data team would identify the approved stock movements, work orders and procedure versions. I would expose the structured inputs through a read-only SQL view or approved API. A schedule or an event could refresh the records. Permission-filtered retrieval would supply current procedures with citations. A small, versioned Python function would calculate balances and thresholds using rules the planners can inspect.",
    "A model could interpret a planner’s question, route the request and explain the result. A workflow would check tool permissions, save only the minimum session context, record the cited records and leave any purchasing action to the planner. I would begin with an inexpensive model and compare alternatives on the same held-out cases.",
    "Before discussing scale, I would ask a planner to replay a real historical shortage with us. Could they trace the recommendation to an eligible movement and the right rule? Could they spot a stale figure? Those tests determine whether we move to a shadow pilot."
  ],
  [
    "My first conversation about success would be with the people who make the decision today. A missed shortage can delay a job. Too many false alarms cause planners to ignore the assistant. We would agree on the relative costs of those errors and replay enough past cases to see the trade-off. I would record which recommendations people accept and why they override others.",
    "Technology, Cybersecurity and Governance would help set the boundaries for identity, encryption, retention and audit. Digital Solutions and the plant would own the workflow, and Data Management would own definitions and freshness. I would run the first release alongside the existing process, with a named owner and a tested way back to the prior version.",
    "I would ask FinOps to track the cost per reviewed alert as well as tokens, licenses and cloud compute. We could then compare vendors and model sizes against a fixed set of cases. At the same time I would watch retrieval quality, false alarms, latency and bias across sites and languages. If a smaller model or a simple rule performs as well, it earns the workload.",
    "My contribution would be to connect those decisions. My experience ranges from mentoring students to working with researchers and industrial partners across Europe, the US and China. I would enjoy visiting the plant teams, learning their constraints and leaving each one able to operate the service. Which operating decision would you choose for the first pilot? [Pause for the panel.]"
  ]
];
