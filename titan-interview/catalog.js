/* Original papers, conference records, public software and teaching projects. */
(() => {
  const arxiv = id => ["arXiv · " + id, "https://arxiv.org/abs/" + id];
  const repo = name => ["GitHub repository", "https://github.com/jtzach/" + name];
  const app = (label, name) => [label, "https://jtzach.github.io/" + name + "/"];
  const doi = (label, id) => [label, "https://doi.org/" + id];
  const video = (label, id) => [label, "https://www.youtube.com/watch?v=" + id];
  const acl = n => ["ACL Anthology", "https://aclanthology.org/2026.bigpicture-main." + n + "/"];
  const clusters = [
    {id:"industry", label:"Industrial AI"}, {id:"agents", label:"AI agents & security"},
    {id:"mobility", label:"Transport & mobility"}, {id:"reasoning", label:"Mathematical reasoning"},
    {id:"evaluation", label:"Language & evaluation"}, {id:"learning", label:"Teaching & software"}
  ];
  function project(id, title, cluster, details) {
    return {id, title, cluster, image:"assets/projects/" + id + ".webp", aliases:[], related:[], ...details};
  }
  const projects = [
    project("mapf", "BMW MAPF Lab", "industry", {
      fullTitle:"Can Large Language Models Help Solve Multi-Agent Path Finding?",
      short:"I supervised the TUM–BMW study of model-proposed robot priorities. A classical planner generates routes, which an independent check tests for conflicts.",
      tags:["Robotics","Planning","Supervision"], partners:["BMW","TUM"],
      aliases:["warehouse routing", "multi-agent pathfinding", "multi agent path finding", "robots"],
      image:"assets/watch/mapf-lab.jpg", alt:"The original MAPF Lab warehouse grid and routing controls",
      links:[["Open MAPF Lab","https://jtzach.github.io/LLMs4MAPF/#chapter-5"],["My architecture case study","#mapf"],repo("LLMs4MAPF")], related:["retrofit","condroute"]
    }),
    project("retrofit", "LLMs on Tabular Data", "industry", {
      fullTitle:"LLMs on Tabular Data with Limited Semantics: Evidence from Industrial Car Retrofit Prediction",
      short:"I supervised Aina Vila Pons’s BMW study comparing tree models, embeddings and prompting on prototype retrofit records.",
      tags:["Tabular data","Model evaluation","Supervision"], partners:["BMW","TUM"],
      aliases:["car retrofit prediction","structured data","forecasting","arXiv 2606.15314","industrial data"],
      alt:"The tabular-data paper’s diagram of its industrial prediction pipeline",
      links:[arxiv("2606.15314"),video("Watch the thesis defense","ERQTxU3a7ac")], related:["mapf","sixt"]
    }),
    project("sixt", "SIXT Data Agent Challenge", "industry", {
      fullTitle:"SIXT–TUM Enterprise Data Agent Challenge",
      short:"I co-organized the 2026 hackathon. My original challenge brief asked teams to answer 200 business questions from 25 linked tables.",
      tags:["Tabular data","SQL","Teaching"], partners:["SIXT","TUM"],
      image:"assets/sixt-team.jpg", alt:"Participants and organizers on stage at SIXT Academy",
      links:[["Original challenge brief","https://github.com/preranaprakashnaik-alt/sixt-hackathon-2026/blob/095e8413f44ea26e87bf25fc99844cb98485dabb/Project_5/README.md"]], related:["retrofit","bikeshare"]
    }),
    project("management", "Athens Medical Group case study", "industry", {
      fullTitle:"Management Analysis of Athens Medical Group Using Large Language Models",
      short:"An Athens MBA case study connects management findings to public evidence through interactive graphs.",
      tags:["Knowledge graphs","Management"], partners:["Athens MBA"],
      alt:"Governance and oversight diagram from the Athens MBA case study",
      links:[app("Explore the case study","iatriko-athinon-management"),repo("iatriko-athinon-management")], related:["sixt"]
    }),
    project("arcadi", "ARCADI", "agents", {
      fullTitle:"Securing the Control & Data Flows of LLM Agents via Dual-LLM & Taint-Tracking",
      short:"Aifen Sui and I compared five designs for controlling agent permissions across eleven scenarios. I presented the results at DIMVA. This work led to guardrails embedded in Huawei’s ecosystem.",
      tags:["Agent governance","Access control","Benchmarks"], partners:["Huawei"],
      image:"assets/dimva.jpg", alt:"Ioannis presenting the ARCADI poster at DIMVA",
      aliases:["provenance","taint tracking","plan confinement","tool permissions","policy enforcement","Aifen Sui"],
      links:[["Poster paper","https://jtzach.github.io/assets/documents/dimva-2026-agent-security.pdf"],["Architecture case study","#arcadi"],["Benchmark repository","https://github.com/jtzach/ARCADI#readme"]], related:["perses","api"]
    }),
    project("perses", "Perses at AsiaCCS", "agents", {
      fullTitle:"Perses: Unlocking Privilege Escalation for Small LLMs via Extensible Heterogeneity",
      short:"I supervised the Huawei student project and co-authored its ACM AsiaCCS paper on security evaluation with compact models.",
      tags:["Security evaluation","Supervision"], partners:["Huawei"],
      image:"assets/huawei-talk.jpg", alt:"Ioannis giving a research talk at Huawei in Munich",
      links:[doi("ACM AsiaCCS paper","10.1145/3708821.3736189"),["Accepted-paper record","https://asiaccs2025.hust.edu.vn/cycle-2-papers/"]], related:["arcadi"]
    }),
    project("api", "LLM agents with APIs", "agents", {
      fullTitle:"Creating an LLM-based AI-agent: A high-level methodology towards enhancing LLMs with APIs",
      short:"My NTUA diploma thesis develops a method for selecting an API and turning a user request into a tool call.",
      tags:["Tool use","APIs","Retrieval"], partners:["NTUA","Huawei"],
      alt:"Agent architecture figure from Ioannis’s NTUA diploma thesis",
      links:[doi("NTUA thesis","10.26240/heal.ntua.28317"),arxiv("2412.13233")], related:["noem","arcadi"]
    }),
    project("noem", "NOEM³A", "agents", {
      fullTitle:"NOEM³A: a Neuro-symbolic Ontology-Enhanced Method for Multi-intent understanding in Mobile Agents",
      short:"A compact language model retrieves candidate actions from an ontology to interpret requests with several intents.",
      tags:["Retrieval","Ontologies","Language models"], partners:["Huawei"],
      aliases:["NOEM3A","NOEMMMA","mobile agents","RAG"], alt:"The NOEM³A paper’s ontology and intent-routing diagram",
      links:[arxiv("2511.19780"),["SELVA workshop","https://selva-workshop.github.io/"]], related:["api","certified-geometry"]
    }),
    project("mobility", "LLM-PDM", "mobility", {
      fullTitle:"LLM-PDM: An LLM Persona-Driven Method for replicating personal mobility preferences at scale",
      short:"We compared persona-based model responses with observed mobility preferences in Germany’s MiD travel survey.",
      tags:["Travel surveys","Model evaluation","Open data"], partners:["TUM"],
      alt:"Original research figure comparing model-based and traditional travel surveys",
      links:[["Read the article","https://jtzach.github.io/assets/documents/llm-pdm-2026.pdf"],doi("Publisher DOI","10.26599/COMMTR.2026.9640004"),doi("Published replication data","10.26599/ETSD.2025.9190065"),repo("LLM-based-AI-surveys-MiD2017"),video("Watch the presentation","SD6aj5t5nuY")], related:["guided-surveys","air"]
    }),
    project("guided-surveys", "Guided persona surveys", "mobility", {
      fullTitle:"Guided Persona-based AI Surveys: Can we replicate personal mobility preferences at scale using LLMs?",
      short:"The hEART study tests how age-specific personas change model-generated responses about personal travel.",
      tags:["Travel surveys","Personas"], partners:["TUM"],
      alt:"Original age-group comparison from the guided travel survey paper",
      links:[arxiv("2501.13955"),["hEART short paper","https://transp-or.epfl.ch/heart/2025/abstracts/hEART_2025_shortpaper_327.pdf"]], related:["mobility","virtue"]
    }),
    project("air", "Airport ground access", "mobility", {
      fullTitle:"Can AI Predict How Groups of Air Passengers Travel on the Ground?",
      short:"Our public research manuscript tests group-level forecasts against German travel data and Munich Airport access statistics.",
      tags:["Travel surveys","Airports","Model evaluation"], partners:["TUM"],
      alt:"Study diagram showing the air-passenger project’s two evaluation datasets",
      links:[["Research manuscript","https://raw.githubusercontent.com/jtzach/air-passenger-LLM-PDM-study/main/manuscript/main.pdf"],repo("air-passenger-LLM-PDM-study")], related:["mobility","matsim"]
    }),
    project("matsim", "MATSim vs GPT-Pro", "mobility", {
      fullTitle:"MATSim vs GPT-Pro: Toward LLM-Enhanced Transport Simulation and Surrogate Estimation",
      short:"A Munich benchmark tests how closely language-model estimates reproduce aggregate results from a transport simulation.",
      tags:["Simulation","Benchmarks"], partners:["TUM"],
      alt:"Published summary plots from the MATSim and GPT-Pro comparison",
      links:[["Research manuscript","https://raw.githubusercontent.com/jtzach/MATSim-vs-GPT-Pro/main/rendered/heart2026_short_paper_reframed.pdf"],repo("MATSim-vs-GPT-Pro")], related:["air","optimization"]
    }),
    project("bikeshare", "BikeshareGPT & GBFSBench", "mobility", {
      short:"A benchmark tests whether language models can answer questions about bike and dock availability from bikeshare feeds.",
      tags:["Open data","Benchmarks","Tabular data"], partners:[],
      alt:"Station map and availability distribution from the bikeshare benchmark",
      links:[repo("BikeshareGPT")], related:["sixt","condroute"]
    }),
    project("condroute", "CondRoute", "mobility", {
      short:"A public routing benchmark pairs maps and travel conditions with routes for different traveler profiles.",
      tags:["Routing","Benchmarks","Planning"], partners:[],
      alt:"Original CondRoute benchmark network map",
      links:[repo("CondRoute")], related:["mapf","bikeshare"]
    }),
    project("sensor", "Sensor-based travel modes", "mobility", {
      fullTitle:"Self-prompted fusion of frozen foundation model experts for sensor-based locomotion and transportation mode detection",
      short:"Our HASCA workshop paper combines frozen models to recognize modes of movement from sensor signals.",
      tags:["Sensor fusion","Foundation models"], partners:["TUM"],
      alt:"SHL 2026 challenge paper’s sensor-fusion framework",
      links:[["HASCA workshop program","https://hasca2026.hasc.jp/program/"]], related:["mobility"]
    }),
    project("math", "Erdős Problem #1040", "reasoning", {
      fullTitle:"A solution to the Erdős Problem #1040",
      short:"My AI-assisted preprint proposes a proof for the capacity-one case of the polynomial lemniscate problem.",
      tags:["Proofs","Mathematical discovery"], partners:[],
      aliases:["Erdos","1040","lemniscates"], alt:"Title and authorship of the original Erdős 1040 preprint",
      links:[arxiv("2609.06050"),["Problem tracker","https://www.erdosproblems.com/1040"]], related:["discovery"]
    }),
    project("certified-geometry", "Certified geometry proofs", "reasoning", {
      fullTitle:"From Natural Language to Certified Geometry Proofs: A Survey of LLM-Augmented Verification and Neuro-Symbolic Theorem Proving",
      short:"Our ACL workshop survey follows a geometry problem from a natural-language statement to a machine-checkable proof.",
      tags:["Geometry","Proof verification","Language models"], partners:[],
      alt:"Trisection illustration and verification flow reproduced from the ACL survey",
      links:[acl(1)], related:["micom","discovery","noem"]
    }),
    project("discovery", "Verifiable mathematical discovery", "reasoning", {
      fullTitle:"Open Problems Solved by LLMs? A Survey of Verifiable Mathematical Discovery",
      short:"Our ACL workshop survey ranks evidence for claims that a language model has solved a mathematical problem.",
      tags:["Proof verification","Mathematical discovery"], partners:[],
      alt:"Evidence ladder from the ACL paper on verifiable mathematical discovery",
      links:[acl(2)], related:["math","certified-geometry"]
    }),
    project("micom", "Geometry with GeoGebra and LLMs", "reasoning", {
      fullTitle:"Proofing Techniques in Geometry using LLMs & GeoGebra: A case study of the Triangle-side Trisection Theorem",
      short:"At MICOM I presented how model-assisted proof methods apply to my triangle-side trisection theorem.",
      tags:["Geometry","Formal reasoning","Teaching"], partners:[],
      image:"assets/watch/Xp275fKjzlQ.jpg", alt:"Thumbnail from the original MICOM geometry presentation",
      links:[video("Watch the MICOM talk","Xp275fKjzlQ"),video("Watch the GeoGebra proof","ogT3DE1qE5M"),["Conference program","https://hms.gr/micom2026/pdf/MICOM%202026_program_draft.pdf#page=6"]], related:["trisection","certified-geometry"]
    }),
    project("trisection", "Triangle-side trisection", "reasoning", {
      fullTitle:"Triangle-side Trisection & generalization",
      short:"My school research develops and generalizes a geometric result about dividing the sides of a triangle.",
      tags:["Geometry","Proofs"], partners:[],
      alt:"Triangle construction from the original archived geometry paper",
      links:[doi("Original work on Zenodo","10.5281/zenodo.17444603")], related:["micom","math-blog"]
    }),
    project("sparse", "Top-k sparse attention", "reasoning", {
      fullTitle:"A Mathematical Theory of Top-k Sparse Attention via Total Variation Distance",
      short:"With Huawei’s Shenzhen Theory Lab, I studied how closely selected attention weights approximate full attention.",
      tags:["Model theory","Mathematical analysis"], partners:["Huawei"],
      alt:"Empirical check of the Gaussian prediction from the sparse attention paper",
      links:[doi("IEEE ISIT paper","10.1109/ISIT62367.2026.11653946"),arxiv("2512.07647")], related:["noem"]
    }),
    project("virtue", "VirtueMap", "evaluation", {
      fullTitle:"Aristotelian Virtue Profiling of LLMs through Ethical Dilemmas",
      short:"We compared nine language models across five Aristotelian virtues. Our questionnaire lets participants compare and optionally share their choices.",
      tags:["AI ethics","Questionnaires","Model evaluation"], partners:["AUEB","ATRIUM"],
      alt:"Profile comparison from the original VirtueMap application",
      links:[app("Original questionnaire","Aristotle-Virtue-Map"),arxiv("2606.28683"),repo("Aristotle-Virtue-Map"),app("Research annotation survey","virtuemap")], related:["rhyme","guided-surveys"]
    }),
    project("rhyme", "Greek Rhyme Eval", "evaluation", {
      short:"A reproducible benchmark tests how examples, rules and symbolic feedback affect Greek rhyme classification.",
      tags:["Greek language","Benchmarks","Model evaluation"], partners:[],
      alt:"Original chart comparing rhyme classification across prompt conditions",
      links:[repo("greek-rhyme-eval")], related:["virtue","certified-geometry"]
    }),
    project("puzzle", "IMC Puzzle Arena", "learning", {
      short:"My Olympiad practice app draws a three-problem round from a bank of 100 puzzles.",
      tags:["Olympiads","Teaching","Combinatorics"], partners:[],
      alt:"Original Puzzle Arena interface for drawing an Olympiad practice round",
      links:[app("Open Puzzle Arena","Puzzle-Arena-IMC-2026"),repo("Puzzle-Arena-IMC-2026")], related:["combinatorics","math-blog"]
    }),
    project("optimization", "FDSA & SPSA Optimization Lab", "learning", {
      short:"My TUM lecture companion lets students test two stochastic optimization methods used in transport-model calibration.",
      tags:["Optimization","Teaching","Simulation"], partners:["TUM"],
      alt:"Interactive experiments in the original FDSA and SPSA Optimization Lab",
      links:[app("Open the teaching lab","FDSA-SPSA"),repo("FDSA-SPSA")], related:["matsim","probability"]
    }),
    project("probability", "Probability Lab", "learning", {
      short:"Interactive experiments connect probability models to real-world examples, including transport.",
      tags:["Probability","Teaching","Simulation"], partners:["TUM"],
      alt:"An experiment from the original Probability Lab teaching site",
      links:[app("Open Probability Lab","Probability-Lab"),repo("Probability-Lab")], related:["optimization","combinatorics"]
    }),
    project("combinatorics", "Colourful Combinatorics", "learning", {
      short:"Three interactive exhibits let learners explore combinatorial problems in Greek.",
      tags:["Combinatorics","Teaching","Greek language"], partners:[],
      alt:"Original diagrams from the Greek-language Colourful Combinatorics site",
      links:[app("Open the exhibits","Colourful-Combinatorics"),repo("Colourful-Combinatorics")], related:["puzzle","probability"]
    }),
    project("math-blog", "Original geometry problems", "learning", {
      fullTitle:"Original Geometric Propositions and Mathematical Problems",
      short:"My school mathematics blogs collect original geometry constructions, exercises and proofs.",
      tags:["Geometry","Teaching","Greek language"], partners:[],
      alt:"GeoGebra construction from Ioannis’s school mathematics blog",
      links:[["Geometry portfolio","https://mathjt.blogspot.com/2018/06/blog-post_27.html"],["GeoGebra constructions","https://mathjt.blogspot.com/2018/06/blog-post.html"],["Earlier geometry blog","https://jtmaths.blogspot.com/"]], related:["trisection","puzzle"]
    }),
    project("mines", "Minesweeper in Java", "learning", {
      short:"A desktop implementation of Minesweeper for my NTUA multimedia technology coursework.",
      tags:["Java","Software engineering"], partners:["NTUA"],
      alt:"Mine icon from the original Java coursework game",
      links:[repo("Minesweeper_Tzachristas_Ioannis_2022")], related:["puzzle"]
    })
  ];
  window.PORTFOLIO = {clusters, projects};
})();
