"use strict";
const interviewSources = {
  role:"https://careers-gcc-titanmaterials.icims.com/jobs/26586/ai-architect/job?mobile=true&needsRedirect=false",
  cv:"https://jtzach.github.io/", imc:"https://www.imc-math.org.uk/?act=results&by=p8&year=2021",
  arcadi:"https://github.com/jtzach/ARCADI", perses:"https://doi.org/10.1145/3708821.3736189",
  retrofit:"https://arxiv.org/abs/2606.15314", mapf:"https://jtzach.github.io/LLMs4MAPF/",
  sixt:"https://github.com/sixt-hackathon-2026/sixt-hackathon-2026/tree/main/Project_5",
  acl:"https://aclanthology.org/people/ioannis-tzachristas/", erdos:"https://arxiv.org/abs/2609.06050",
  status:"https://www.erdosproblems.com/1040", agents:"https://arxiv.org/abs/2412.13233",
  noem:"https://arxiv.org/abs/2511.19780", virtue:"https://arxiv.org/abs/2606.28683",
  virtueApp:"https://jtzach.github.io/Aristotle-Virtue-Map/", virtueSubmission:"https://github.com/jtzach/Aristotle-Virtue-Map/blob/main/index.html#L1237-L1305",
  transport:"https://doi.org/10.26599/COMMTR.2026.9640004", linkedin:"https://www.linkedin.com/in/ioannis-tzachristas-83a00522a/"
};
const S=interviewSources;
const shot = (file, label, caption, alt) => ({file,label,caption,alt});
window.INTERVIEW_CHAPTERS = [
  {id:"opening",start:0,end:45,nav:"Group architecture",title:"An AI platform that plant teams can operate",layout:"portrait",
   requirement:"Group architecture and hands-on delivery",role:"r01",
   lead:"TITAN needs a global AI architect who can design the shared platform and build the first working application.",
   result:"I would start with a spare-parts decision at one plant and show exactly which records justify the recommendation.",
   photos:[shot("rebrain.jpg","TITAN in Munich","With the TITAN team at Rebrain Greece in Munich.","Ioannis and the TITAN team at the event booth")],links:[["The role",S.role]]},
  {id:"olympiads",start:45,end:120,nav:"Coaching",title:"From Olympiad first prize to team leader",layout:"portrait",
   requirement:"Mentoring and knowledge sharing",role:"q06",
   lead:"At the 2021 IMC, I won first prize and earned the only full score on Problem 8.",
   result:"In 2026 I returned as TUM’s team leader in Bulgaria. That experience shapes how I would coach engineers through a design review.",
   photos:[shot("imc-first-prize.jpg","IMC first prize","My certificate from the 2021 International Mathematics Competition.","Ioannis’s IMC first-prize certificate")],links:[["Official results",S.imc],["International work","#events"]]},
  {id:"huawei",start:120,end:210,nav:"Engineering at Huawei",title:"Huawei taught me to test what agents can do",
   requirement:"AI engineering, APIs and technical leadership",role:"t05",
   lead:"I moved from trustworthy-technology intern to doctoral researcher at Huawei, connected language models to APIs, and supervised the security project behind Perses at AsiaCCS.",
   result:"Huawei’s employment reference confirms the progression and records that I actively promoted teamwork within my group.",
   photos:[shot("huawei-seminar.jpg","Research seminar","Discussing geometric reasoning with colleagues in Munich.","Ioannis at the front of a Huawei research seminar"),
           shot("shenzhen.jpg","Shenzhen visit","A mobility prototype during my research visit to Shenzhen.","Ioannis beside an air mobility prototype in Shenzhen")],links:[["AsiaCCS paper",S.perses],["Career record",S.cv]],
   reference:{quote:"We value him as an excellent employee whom we would happily recommend at any time.",issuer:"Huawei Technologies Duesseldorf GmbH, Heisenberg Research Center",date:"31 August 2026",detail:"Huawei confirms my progression from intern to master’s student to doctoral researcher between 15 July 2023 and 31 August 2026. My doctoral work covered AI-agent security, privilege management and formal verification.",signers:"Hu Zheng, Lab Director, and Anjana Anil Tharakan, HR Business Partner."}},
  {id:"agent-security",start:210,end:285,nav:"Agent governance",title:"ARCADI tests an agent’s permissions",layout:"portrait",
   requirement:"Agent governance, tool access and audit",role:"r14",
   lead:"In ARCADI we tested five access-control designs against eleven scenarios, recording whether each agent respected data policy and completed an authorized task.",
   result:"Huawei embedded guardrails from this DIMVA work in its ecosystem, as I can confirm from my own work. For a TITAN maintenance assistant, I would apply the same distinction to work-order access.",
   photos:[shot("dimva.jpg","DIMVA poster","Presenting ARCADI at DIMVA in Chania.","Ioannis discussing the agent-security poster at DIMVA")],lab:"arcadi",links:[["Benchmark",S.arcadi]]},
  {id:"bmw-retrofits",start:285,end:375,nav:"Model selection",title:"BMW model selection on industrial records",
   requirement:"Industrial data, model evaluation and cost",role:"r05",
   lead:"I supervised a TUM–BMW project linking 284,271 prototype registrations with 48,716 cleaned workshop visits.",
   result:"Tree ensembles were the strongest standalone models. The study capped embedding training at 5,000 rows because of API cost.",
   photos:[shot("bmw-visit.jpg","BMW visit","At the BMW Group welcome wall.","Ioannis beside BMW Group’s welcome sign"),
           shot("bmw-visit-portrait-a.jpg","Visit portrait 1","During the BMW Group visit.","Ioannis and a colleague beside the BMW welcome sign"),
           shot("bmw-visit-portrait-b.jpg","Visit portrait 2","During the BMW Group visit.","Another two-person portrait at the BMW welcome wall"),
           shot("bmw-supervision.jpg","Thesis presentation","The TUM–BMW project presentation in Garching.","Team attending the industrial retrofit thesis presentation")],lab:"retrofit",links:[["Retrofit study",S.retrofit]]},
  {id:"bmw-robotics",start:375,end:465,nav:"Agent orchestration",title:"At BMW, AI proposed the planning order",
   requirement:"Multi-agent orchestration and validated prototypes",role:"r08",
   lead:"I supervised the second TUM–BMW project and shipped the public MAPF Lab. It lets users change a map, compare algorithms and inspect routes.",
   result:"Across 440 scenarios the baseline solved 399 and Luna solved 375. On 359 shared successes, Luna saved 8.25 movement or waiting steps on average.",
   photos:[shot("bmw-group.jpg","BMW visit","A group photograph from the BMW visit.","Four visitors beside a vehicle display during the BMW visit"),
           shot("warehouse.jpg","Warehouse simulator","The related simulator shows routes and right-of-way rules.","Overhead view of the warehouse simulator with access zones and robot paths")],lab:"mapf",links:[["Project presentation",S.mapf]]},
  {id:"sixt",start:465,end:555,nav:"Business rules",title:"At SIXT, I turned business rules into tests",
   requirement:"Enterprise data integration and team enablement",role:"r03",
   lead:"I co-organized the 2026 SIXT Hackathon, designed TUM’s enterprise data challenge and coached the teams.",
   result:"Each round tested 200 questions across 25 linked tables. Reconciling one refund required two exchange rates and a reproducible calculation.",
   photos:[shot("sixt-team.jpg","Hackathon team","Participants and organizers at SIXT Academy in Pullach.","The SIXT hackathon team on stage"),
           shot("sixt-portrait.jpg","SIXT Academy","At SIXT Academy during the hackathon.","Ioannis at the SIXT display with a TUM cap on the table")],lab:"sixt",links:[["Challenge brief",S.sixt]]},
  {id:"mathematics",start:555,end:645,nav:"AI evaluation",title:"I test the evidence behind an AI answer",
   requirement:"Retrieval, model evaluation and transparency",role:"t03",
   lead:"At three ACL workshop presentations in San Diego, I discussed proof verification, mathematical discovery and NOEM³A, which retrieves part of an intent ontology to constrain a compact model.",
   result:"My AI-assisted preprint proposes a proof for the capacity-one case of Erdős #1040. Independent verification remains open.",
   photos:[shot("acl-san-diego.jpg","ACL workshop","A research discussion at ACL in San Diego.","Participants in a poster discussion at ACL")],lab:"math",links:[["ACL papers",S.acl],["Preprint",S.erdos],["Problem tracker",S.status]]},
  {id:"plant-pilot",start:645,end:765,nav:"Plant pilot",title:"My proposal for a plant maintenance assistant",
   requirement:"Reusable architecture, RAG and enterprise integration",role:"r02",
   lead:"I would start with one plant’s shutdown planners and one decision: which spare parts could run short?",
   result:"Read-only data and retrieved procedures would support a versioned Python calculation. A named planner would retain purchasing authority.",diagram:true,links:[["Architecture and integration","#role"]]},
  {id:"adoption",start:765,end:900,nav:"FinOps and rollout",title:"When should TITAN expand the pilot?",layout:"portrait",
   requirement:"Service operations, FinOps and Group adoption",role:"r15",
   lead:"I would run the assistant alongside today’s process, with a named site owner, a rollback path and agreed targets.",
   result:"I would take missed shortages, false alerts, latency and cost per reviewed alert to the plant, Digital Solutions and FinOps before approving a second site.",
   photos:[shot("sixt-stage.jpg","SIXT Academy","At the SIXT hackathon in Pullach.","Ioannis in front of the SIXT hackathon welcome display")],links:[["Operating plan","#role"],["Research record","#research"]]}
];
/* Questions follow the three sections and order of TITAN’s job posting. */
window.INTERVIEW_ROLE = [
  {
    id: "r01", group: "Responsibilities",
    title: "How would you design a Group-wide AI platform?",
    record: "My NTUA thesis examined how an AI agent chooses and calls APIs. At BMW, we separated model advice from route calculation and validation.",
    design: "I would agree on one blueprint with Technology, Cybersecurity, Governance, Data Management and Digital Solutions. Plants would reuse its identity checks, tool interfaces and evaluation tests while keeping their own operating rules.",
    source: ["NTUA agent thesis", S.agents],
    chapter: "plant-pilot", lab: null, tags: "group platform blueprint architecture global IT digital stack orchestration"
  },
  {
    id: "r02", group: "Responsibilities",
    title: "How would you build and evaluate a retrieval or agent pipeline?",
    record: "In NOEM³A, our model retrieved candidate actions from an ontology and used them to interpret a request. We measured whether it selected the correct intents.",
    design: "For plant procedures, I would retrieve only documents the planner may read, show the version behind each answer and test retrieval and answer accuracy separately.",
    source: ["NOEM³A study", S.noem],
    chapter: "plant-pilot", lab: "noem", tags: "RAG retrieval augmented generation LLM orchestration agent workflows evaluation"
  },
  {
    id: "r03", group: "Responsibilities",
    title: "How would a business or regulatory rule become a technical control?",
    record: "At SIXT, a refund question required two dated exchange rates. An answer could look plausible even when it used the wrong rate.",
    design: "For a purchasing assistant, I would turn each business rule into a test with an expected result. Security and Governance would approve data access, retention and escalation before release.",
    source: ["SIXT challenge brief", S.sixt],
    chapter: "sixt", lab: "sixt", tags: "business regulatory secure scalable production technical blueprints"
  },
  {
    id: "r04", group: "Responsibilities",
    title: "What would a second plant be able to reuse?",
    record: "ARCADI packages scenarios, expected outcomes and the traces needed to inspect each run. A second team can rerun the same evaluation.",
    design: "I would publish a reference design with versioned interfaces, permission tests and rollback instructions. Each site would add its own procedures and acceptance cases.",
    source: ["ARCADI benchmark", S.arcadi],
    chapter: "adoption", lab: "arcadi", tags: "reference architecture reusable patterns engineering standards scale"
  },
  {
    id: "r05", group: "Responsibilities",
    title: "How would you choose between models or vendors?",
    record: "In the BMW retrofit study I supervised, tree ensembles were the strongest standalone models. With anonymized identifiers, a directly prompted model ranked likely retrofits at chance level (AUC 0.500).",
    design: "I would test each vendor’s model and a simple baseline on the same past plant cases, held back from development. With purchasing and IT, I would compare accuracy, latency, license terms, data residency and exit costs.",
    source: ["BMW retrofit study", S.retrofit],
    chapter: "bmw-retrofits", lab: "retrofit", tags: "vendor platform selection evaluate baseline model commercial licensing"
  },
  {
    id: "r06", group: "Responsibilities",
    title: "What Python engineering can you demonstrate?",
    record: "My Greek Rhyme benchmark runs Python unit tests and replays its numerical results in continuous integration. The checks run without model credentials.",
    design: "For a supported service, I would pin dependencies, validate inputs, test failure cases and version each release so another engineer can reproduce a result.",
    source: ["Python tests and numerical replay", "https://github.com/jtzach/greek-rhyme-eval"],
    chapter: "mathematics", lab: "rhyme", tags: "production quality Python framework ML GenAI software engineering"
  },
  {
    id: "r07", group: "Responsibilities",
    title: "How would you take a prototype or purchased tool into use?",
    record: "I shipped two browser applications. In the BMW MAPF Lab, users edit a warehouse layout and run route checks. In VirtueMap, participants get an immediate profile and can opt in to storing their questionnaire responses for research.",
    design: "An internal MVP and a vendor product would face the same tests. I would run the successful one alongside the existing process at one plant, with a support owner and tested rollback.",
    source: ["Open VirtueMap", S.virtueApp], sources: [["Open the BMW MAPF Lab", S.mapf]],
    chapter: "bmw-robotics", lab: "mapf", tags: "acquired AI solutions vendor MVP PoC integrate validate deploy"
  },
  {
    id: "r08", group: "Responsibilities",
    title: "How would you divide work among agents, tools and people?",
    record: "In the BMW robot project I supervised, the model proposed a planning order, a classical algorithm generated routes and a separate check tested for collisions.",
    design: "For TITAN, I would expose narrowly scoped tools over MCP or an internal API, expire session memory and require a planner to authorize a purchase.",
    source: ["BMW planning study", S.mapf],
    chapter: "bmw-robotics", lab: "mapf", tags: "agentic tool use multi-agent orchestration MCP memory autonomous decision workflows"
  },
  {
    id: "r09", group: "Responsibilities",
    title: "How would AI connect to existing enterprise applications?",
    record: "Our BMW study joined 284,271 prototype registrations with 48,716 workshop visits. Choosing the join and the prediction time determined which records the model could use.",
    design: "I would integrate stock, work orders and third-party data through approved APIs or views. Each integration would have an owner, a freshness check and a defined response when data is missing.",
    source: ["BMW retrofit study", S.retrofit],
    chapter: "bmw-retrofits", lab: "retrofit", tags: "enterprise applications API data platforms third-party integration"
  },
  {
    id: "r10", group: "Responsibilities",
    title: "What would you log when an agent gives a bad answer?",
    record: "ARCADI records per-scenario traces and scores both policy compliance and completion of authorized work. Those outcomes tell different stories about a failure.",
    design: "I would trace the prompt version, retrieved passages and scores, tool decisions, model response and planner feedback under one request ID, with restricted access to sensitive fields.",
    source: ["ARCADI benchmark", S.arcadi],
    chapter: "agent-security", lab: "arcadi", tags: "observability prompt monitoring model response tracking vector retrieval quality agent execution"
  },
  {
    id: "r11", group: "Responsibilities",
    title: "How would you manage model versions, drift and fairness?",
    record: "In VirtueMap, I helped compare model choices across ethical dilemmas. The results show how a model’s behavior can vary with the scenario.",
    design: "I would version models, prompts and test sets, monitor errors by plant and language, investigate drift, and require regression and fairness tests before retraining, release or rollback.",
    source: ["VirtueMap study", S.virtue],
    chapter: "mathematics", lab: "virtue", tags: "model lifecycle versioning drift detection evaluation driven development retraining pipelines bias fairness transparency"
  },
  {
    id: "r12", group: "Responsibilities",
    title: "How would you trade off inference cost, latency and throughput?",
    record: "In the BMW study, API cost limited embedding training to 5,000 rows. We could still compare predictive quality with cheaper tree models.",
    design: "I would load-test candidate models at shift-change volume. The decision would use the 95th-percentile response time, requests per second and cost per correct alert.",
    source: ["BMW retrofit study", S.retrofit],
    chapter: "adoption", lab: "retrofit", tags: "inference optimization scale throughput latency cost p95"
  },
  {
    id: "r13", group: "Responsibilities",
    title: "How would you enforce AI governance and make it auditable?",
    record: "In ARCADI, I tested whether an agent could respect policy and still complete authorized work. The research I presented at DIMVA led to guardrails embedded in Huawei’s ecosystem.",
    design: "I would name a model-risk owner, restrict each data source by purpose, document retention, and give reviewers a trace from every recommendation to its evidence and approval.",
    source: ["ARCADI benchmark", S.arcadi],
    chapter: "agent-security", lab: "arcadi", tags: "enforce governance frameworks auditability privacy model risk management"
  },
  {
    id: "r14", group: "Responsibilities",
    title: "How would you meet enterprise security requirements?",
    record: "At Huawei I researched agent privileges. I evaluated permissions on tool calls and returned information in ARCADI. That work informed guardrails embedded in Huawei’s ecosystem.",
    design: "At TITAN I would use managed identities and least privilege, encrypt traffic and stored records, and review permission tests and exceptions with Cybersecurity before pilot access.",
    source: ["ARCADI benchmark", S.arcadi],
    sources: [["Huawei employment reference", "#huawei-reference"]], chapter: "agent-security", lab: "arcadi", tags: "enterprise security IAM encryption identity regulatory compliance controls"
  },
  {
    id: "r15", group: "Responsibilities",
    title: "How would you work with FinOps on Group AI spending?",
    record: "For the Greek Rhyme evaluation, I pinned providers and set price limits in the experiment configuration. In BMW research, API costs also shaped the embedding sample.",
    design: "I would tag model, compute and license usage by plant and workflow. With FinOps I would report cost per reviewed alert alongside missed shortages, then test routing, caching or batching.",
    source: ["Provider and price settings", "https://github.com/jtzach/greek-rhyme-eval/blob/main/provenance/extension_2026-10-10/panel.json"],
    chapter: "adoption", lab: "rhyme", tags: "FinOps financial monitoring cloud compute tokens licensing cost optimization"
  },
  {
    id: "r16", group: "Responsibilities",
    title: "How would you govern several models, vendors and teams?",
    record: "In VirtueMap we compared nine models on the same ethical dilemmas. I also deployed a questionnaire so participants can compare their own choices with the models and decide whether to share their responses.",
    design: "I would give every provider the same access rules and acceptance suite. Plant, platform and governance owners would review exceptions and retest a supplier’s model when its version changes.",
    source: ["VirtueMap study", S.virtue],
    sources: [["Live questionnaire", S.virtueApp]], chapter: "adoption", lab: "virtue", tags: "responsible AI multi-team multi-vendor responsible adoption"
  },
  {
    id: "r17", group: "Responsibilities",
    title: "How would you advise a business-unit leader?",
    record: "I moderated a Huawei industry panel in Sopot about developing technical talent. In my BMW supervision, we had to explain when a simpler model performed better.",
    design: "I would bring a plant director a one-page decision brief showing the losses each option avoids, what it costs, where it could fail, and who can stop or extend the pilot.",
    source: ["Huawei’s Sopot summit", "https://www.linkedin.com/posts/we-were-delighted-to-join-the-2026-european-ugcPost-7491390335894470656-aJoD/"],
    chapter: "adoption", lab: null, tags: "trusted technical advisor senior leadership business unit stakeholders"
  },
  {
    id: "r18", group: "Responsibilities",
    title: "Whom have you mentored on AI projects?",
    record: "I supervised two TUM–BMW projects and a Huawei security project, and coached teams in the SIXT data challenge. The BMW work covered prototype retrofits and robot planning.",
    design: "At TITAN I would pair plant and platform engineers, ask each pair to defend a design decision, then have them run the evaluation and release review themselves.",
    source: ["BMW thesis supervision", "https://www.linkedin.com/posts/ioannis-tzachristas-83a00522a_happy-to-have-supervised-my-first-masters-activity-7475543927824134144-tZ_f"],
    chapter: "huawei", lab: null, tags: "mentor engineers architects engineering excellence supervision early-career coaching"
  },
  {
    id: "r19", group: "Responsibilities",
    title: "How have you made technical knowledge usable by other teams?",
    record: "At Huawei’s Munich research center I gave invited seminars on access control for AI agents and on geometric reasoning. SIXT teams could test their own approaches on our shared challenge.",
    design: "I would turn one plant pilot into a worked example with a small dataset, tests and a runbook, then ask a second site to reproduce it during a workshop.",
    source: ["My Huawei seminar account", "https://www.linkedin.com/posts/ioannis-tzachristas-83a00522a_happy-to-have-been-invited-to-provide-talks-activity-7476331107899117568-hiEF"],
    chapter: "huawei", lab: null, tags: "knowledge sharing community building internal AI enablement"
  },
  {
    id: "r20", group: "Responsibilities",
    title: "How would you decide which new AI methods to introduce?",
    record: "At ACL, I presented work on checking model-generated mathematics. In NOEM³A, we tested whether giving a compact model relevant intent labels improved its answers.",
    design: "I would trial a new technique on a recurring plant failure, compare it with the existing method and publish the result, including the cases where it makes things worse.",
    source: ["ACL papers", S.acl],
    chapter: "mathematics", lab: "math", tags: "emerging AI landscape tools frameworks patterns elevate team capability"
  },
  {
    id: "t01", group: "Technical skills",
    title: "Which patterns have you used for retrieval, prompting and model choice?",
    record: "In NOEM³A we retrieved relevant intent labels and added them to a compact model’s prompt. At BMW we compared few-shot prompts, embeddings and an ensemble.",
    design: "I would start with the simplest baseline on TITAN’s own cases. I would test retrieval-augmented generation (RAG) or fine-tuning only where a specific error justified the additional cost.",
    source: ["NOEM³A study", S.noem],
    chapter: "mathematics", lab: "noem", tags: "LLM AI architecture RAG prompt engineering fine-tuning multi-model strategies"
  },
  {
    id: "t02", group: "Technical skills",
    title: "What is your experience with the named orchestration frameworks?",
    record: "I designed agent–API workflows in my NTUA thesis. My public project record does not establish hands-on delivery with LangChain, LangGraph, LlamaIndex or Semantic Kernel.",
    design: "I would prototype one maintenance query, compare state recovery and tool approvals in LangGraph and Semantic Kernel, and measure retrieval quality with LangChain or LlamaIndex.",
    source: ["NTUA agent thesis", S.agents],
    chapter: "plant-pilot", lab: null, tags: "LangChain LangGraph LlamaIndex Semantic Kernel hands-on orchestration frameworks",
    recordLabel: "My documented experience", designLabel: "How I would evaluate the tools"
  },
  {
    id: "t03", group: "Technical skills",
    title: "How would you evaluate foundation models, embeddings and vector search?",
    record: "NOEM³A tested an approximate nearest-neighbor index for intent retrieval. In the BMW study, embedding features achieved 0.982 AUC on the binary task.",
    design: "For a plant vector database, I would label a small set of real queries and measure whether the right procedure appears in the top results. I would also test document updates and permission filters.",
    source: ["NOEM³A study", S.noem],
    chapter: "bmw-retrofits", lab: "noem", tags: "foundation model evaluation embeddings vector databases nearest neighbor"
  },
  {
    id: "t04", group: "Technical skills",
    title: "Where have you compared open and commercial models?",
    record: "In VirtueMap, I helped evaluate nine models from families including Llama, Qwen, GPT, Claude and Gemini on the same ethical dilemmas.",
    design: "At TITAN I would compare a locally hosted open-weight model with a commercial API using the same acceptance tests, data boundaries and total operating costs.",
    source: ["VirtueMap study", S.virtue],
    chapter: "adoption", lab: "virtue", tags: "open-source open-weight commercial LLM ecosystems"
  },
  {
    id: "t05", group: "Technical skills",
    title: "How have you connected an AI application to APIs and tools?",
    record: "My mobility study used the GPT-4o API to generate survey responses. ARCADI models an MCP-style tool registry in a local test fixture.",
    design: "For enterprise integration, I would define typed inputs and outputs, a per-tool identity and a timeout. I would test how the client handles an unavailable tool or a revoked permission.",
    source: ["Mobility survey software", "https://github.com/jtzach/LLM-based-AI-surveys-MiD2017"],
    chapter: "agent-security", lab: "arcadi", tags: "APIs MCP integration technologies protocols tools"
  },
  {
    id: "t06", group: "Technical skills",
    title: "What have you containerized?",
    record: "In a public-data project, I used Python to start a version-pinned Neo4j Docker container, run verification queries and export the graph for a web viewer.",
    design: "For a Group service, I would use TITAN’s supported container platform. I would test upgrades, recovery and load before proposing Kubernetes or another orchestration tool.",
    source: ["Docker and graph verification", "https://github.com/jtzach/iatriko-athinon-management/blob/main/neo4j/README.txt"],
    chapter: "plant-pilot", lab: "management", tags: "Docker containerization containers Kubernetes orchestration tools"
  },
  {
    id: "t07", group: "Technical skills",
    title: "Which AI languages and cloud tools have you used?",
    record: "I use Python for model evaluation and API integration, including automated tests in Greek Rhyme. My documented cloud experience is with model APIs. I would validate Azure deployment in a pilot.",
    design: "For an Azure pilot, I would use managed identity, private data access and a containerized inference service. A release would have to pass permission, regression and cost tests.",
    source: ["Python tests and numerical replay", "https://github.com/jtzach/greek-rhyme-eval"],
    chapter: "plant-pilot", lab: "rhyme", tags: "main AI coding languages ML GenAI Python cloud ecosystems toolkits Azure"
  },
  {
    id: "t08", group: "Technical skills",
    title: "How would AI change the Group’s data architecture?",
    record: "BMW required joins across industrial systems. At SIXT a correct refund depended on joining the right records and using the exchange rates for the relevant dates.",
    design: "I would keep balances in SQL, procedures in a permission-filtered search index and model calls behind an API. Event-driven pipelines would carry updates with timestamps and ownership.",
    source: ["SIXT challenge brief", S.sixt],
    chapter: "sixt", lab: "sixt", tags: "SQL vector database event-driven systems data pipelines APIs data architecture"
  },
  {
    id: "t09", group: "Technical skills",
    title: "How would you govern an AI agent’s actions and answers?",
    record: "In ARCADI I compared five designs on eleven scenarios, scoring unauthorized disclosure and successful completion of legitimate requests. The work led to guardrails embedded in Huawei’s ecosystem.",
    design: "I would link tool access to the caller’s identity, enforce the same policy on returned data and log each decision. Cybersecurity would review encryption and compliance controls before production.",
    source: ["ARCADI benchmark", S.arcadi],
    chapter: "agent-security", lab: "arcadi", tags: "agent governance AI GenAI IAM encryption enterprise governance compliance controls"
  },
  {
    id: "q01", group: "Experience and qualifications",
    title: "What is your relevant academic background?",
    record: "I hold an integrated master’s in Electrical and Computer Engineering from NTUA. I am a doctoral candidate at TUM and a lecturer and researcher there.",
    design: "My work connects software engineering and formal reasoning with applications in transportation and security.",
    source: ["TUM staff profile", "https://www.mos.ed.tum.de/en/vvs/mitarbeiterinnen/ioannis-tzachristas/"],
    chapter: "huawei", lab: null, tags: "STEM bachelor postgraduate master's relevant degree MSc MEng PhD education",
    recordLabel: "Qualifications", designLabel: "Relevance to the role"
  },
  {
    id: "q02", group: "Experience and qualifications",
    title: "How does your experience compare with the five-year minimum?",
    record: "Huawei confirms my employment from 15 July 2023 to 31 August 2026. Including my continuing TUM work, my documented appointments span about three years and five months as of December 2026.",
    design: "Five years is TITAN’s stated minimum. Any earlier qualifying role would need its own dates and responsibilities. My overlapping doctoral study and Huawei appointment count once.",
    source: ["Huawei employment reference", "#huawei-reference"], sources: [["Dated career record", "https://jtzach.github.io/#experience"]],
    chapter: "huawei", lab: null, tags: "five years 5 years minimum tenure dates relevant position",
    recordLabel: "Documented experience", designLabel: "The five-year requirement"
  },
  {
    id: "q03", group: "Experience and qualifications",
    title: "Which complex industrial systems have you built or operated?",
    record: "I supervised BMW MAPF and released its interactive warehouse planner. I deployed VirtueMap, which scores questionnaires in the browser and stores responses when participants opt in. My DIMVA research also led to guardrails embedded in Huawei’s ecosystem.",
    design: "I would run the first plant pilot in shadow mode using read-only OT/IT data, agree service and recovery targets with its operator, and name the support owner before handover.",
    source: ["Open the BMW MAPF Lab", S.mapf], sources: [["Live VirtueMap questionnaire", S.virtueApp],["Response submission code", S.virtueSubmission],["ARCADI benchmark", S.arcadi]],
    chapter: "bmw-robotics", lab: "mapf", tags: "implement operate production AI architectures orchestration complex environments industrial OT IT operational improvement",
    recordLabel: "What I have delivered", designLabel: "Proposed production handover"
  },
  {
    id: "q04", group: "Experience and qualifications",
    title: "Which initiatives have you managed across organizations?",
    record: "I supervised two TUM–BMW projects and co-organized the SIXT hackathon, where I led TUM’s enterprise data challenge. Research in Munich and Shenzhen gave me experience across countries.",
    design: "For a multinational rollout, I would agree on the business decision, budget owner and release criteria with each participating unit before committing the next site.",
    source: ["SIXT challenge brief", S.sixt],
    chapter: "sixt", lab: "sixt", tags: "management complex strategic initiatives multinational environments"
  },
  {
    id: "q05", group: "Experience and qualifications",
    title: "How do you explain technical decisions in English to stakeholders?",
    record: "I wrote and presented workshop papers in English at ACL in San Diego. In Sopot, I moderated an industry panel on talent and AI.",
    design: "For senior stakeholders I would open with the operational decision, demonstrate one case, and show how the error rate and cost would change the recommendation.",
    source: ["ACL papers", S.acl],
    chapter: "mathematics", lab: "math", tags: "excellent written verbal English communication senior stakeholders multinational"
  },
  {
    id: "q06", group: "Experience and qualifications",
    title: "How do you develop early-career engineers?",
    record: "I supervised Aina Vila Pons’s BMW retrofit thesis and Siyuan Xiao’s BMW robot-planning project. The students had to compare their proposed method against a conventional baseline.",
    design: "I would give junior engineers ownership of a small evaluation, review a failed case together and have them explain the release decision to a plant user.",
    source: ["BMW thesis supervision", "https://www.linkedin.com/posts/ioannis-tzachristas-83a00522a_happy-to-have-supervised-my-first-masters-activity-7475543927824134144-tZ_f"],
    chapter: "olympiads", lab: "retrofit", tags: "coaching developing early career capability building knowledge sharing mentoring"
  },
  {
    id: "q07", group: "Experience and qualifications",
    title: "How do you get partners to agree on a technical decision?",
    record: "I led TUM’s data challenge at SIXT. When a refund answer was disputed, teams could trace the dates and exchange rates together. My Huawei referees wrote, “He actively promoted teamwork within his group.”",
    design: "At a plant I would review disputed examples with operations, IT and purchasing, record the rule they agree on and turn it into a regression test.",
    source: ["SIXT challenge brief", S.sixt],
    sources: [["Huawei employment reference", "#huawei-reference"]], chapter: "sixt", lab: "sixt", tags: "stakeholder management influencing teamwork collaborative mindset"
  },
  {
    id: "q08", group: "Experience and qualifications",
    title: "How would you work with teams across TITAN’s sites?",
    record: "My work has taken me to Huawei’s Shenzhen research center, ACL in San Diego and international mathematics competitions in Bulgaria.",
    design: "I would visit operators during discovery and return for pilot review and handover. I would agree travel frequency and Athens-based availability directly with the hiring team.",
    source: ["International visits", "#travel-fold"],
    chapter: "adoption", lab: null, tags: "willingness international travel Group business units Athens headquarters",
    recordLabel: "International experience", designLabel: "Working across sites"
  },
  {
    id: "q09", group: "Experience and qualifications",
    title: "How should the military-service condition be confirmed?",
    record: "The posting requests confirmation of fulfilled military obligations where applicable.",
    design: "I would confirm applicability and status directly with TITAN’s hiring team.",
    source: ["TITAN job posting", S.role],
    chapter: null, lab: null, tags: "military obligations fulfilled where applicable eligibility",
    recordLabel: "TITAN’s condition", designLabel: "Candidate confirmation"
  }
];
