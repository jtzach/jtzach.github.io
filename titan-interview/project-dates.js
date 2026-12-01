// Each date identifies the named public milestone. Preserve the source's date precision.
(() => {
  const milestone = (date, label, url) => ({date, label, url});
  const preprint = (date, id) => milestone(date, "First arXiv submission", "https://arxiv.org/abs/" + id);
  const commit = (date, label, repository, sha) =>
    milestone(date, label, "https://github.com/" + repository + "/commit/" + sha);

  window.PROJECT_MILESTONES = {
    "math-blog": milestone("2015-11-11", "Algorithm posted on my school maths blog", "https://jtmaths.blogspot.com/2015/11/blog-post_0.html"),
    trisection: milestone("2017-03", "Greek Student Conference of Research and Science", "https://zenodo.org/records/17444603"),
    mines: commit("2022-11-26", "Java coursework uploaded", "jtzach/Minesweeper_Tzachristas_Ioannis_2022", "331073a3c93dfe6aef3dc8c2657e5ea401130295"),
    api: preprint("2024-12-17", "2412.13233"),
    "guided-surveys": preprint("2025-01-20", "2501.13955"),
    perses: milestone("2025-08-24", "AsiaCCS paper published online", "https://doi.org/10.1145/3708821.3736189"),
    noem: preprint("2025-11-24", "2511.19780"),
    sparse: preprint("2025-12-08", "2512.07647"),
    matsim: commit("2026-03-30", "Revised benchmark manuscript uploaded", "jtzach/MATSim-vs-GPT-Pro", "d79e381473600357836da13a9d2b6d9abd46d600"),
    mobility: milestone("2026-03-31", "Journal article published", "https://www.sciopen.com/article/10.26599/COMMTR.2026.9640004"),
    micom: milestone("2026-04-24", "MICOM talk in Thessaloniki", "https://hms.gr/micom2026/pdf/MICOM%202026_program_draft.pdf#page=6"),
    combinatorics: commit("2026-06-06", "Interactive exhibits added to the repository", "jtzach/Colourful-Combinatorics", "c27970325a6465be34b2beaf1413622e11f3738e"),
    puzzle: commit("2026-06-09", "Olympiad practice app added to the repository", "jtzach/Puzzle-Arena-IMC-2026", "0e2dc15a15e25e2579cec4a2abccfd6a28b40103"),
    retrofit: preprint("2026-06-13", "2606.15314"),
    condroute: commit("2026-06-23", "Routing benchmark supplement uploaded", "jtzach/CondRoute", "e4f26b1f4d3a00c7eb94fa18595a57f00c88da9a"),
    virtue: preprint("2026-06-27", "2606.28683"),
    arcadi: milestone("2026-07-02", "DIMVA poster session in Chania", "https://dimva.org/dimva2026/"),
    "certified-geometry": milestone("2026-07", "ACL workshop paper published", "https://aclanthology.org/2026.bigpicture-main.1/"),
    discovery: milestone("2026-07", "ACL workshop paper published", "https://aclanthology.org/2026.bigpicture-main.2/"),
    math: preprint("2026-09-05", "2609.06050"),
    rhyme: commit("2026-10-09", "Study code and benchmark results published", "jtzach/greek-rhyme-eval", "ef1453741b36a9c6846a2f18323b0d9d92f3e2f7"),
    sensor: milestone("2026-10-11", "HASCA workshop and SHL Challenge session", "https://hasca2026.hasc.jp/program/"),
    management: commit("2026-11-11", "Interactive management case study published", "jtzach/iatriko-athinon-management", "27277570803e2d0b817a079950f1606add25ac19"),
    sixt: commit("2026-11-11", "Hackathon challenge brief revised", "preranaprakashnaik-alt/sixt-hackathon-2026", "095e8413f44ea26e87bf25fc99844cb98485dabb"),
    bikeshare: commit("2026-11-16", "GBFSBench data and validation tools published", "jtzach/BikeshareGPT", "38a95f7efef280ac6d2a970006d4a64943d8d800"),
    probability: commit("2026-11-23", "Interactive probability lab published", "jtzach/Probability-Lab", "b66ebbed030faa2fa52e00433dd15b2d44123af7"),
    air: commit("2026-11-24", "Airport study and benchmark added to the repository", "jtzach/air-passenger-LLM-PDM-study", "fcc912a37a9b9090959a6186b6fc8910cf332ff2"),
    mapf: commit("2026-11-26", "Interactive MAPF presentation added to the repository", "jtzach/LLMs4MAPF", "2fad9b2725408692db5a2b1c9ec09ef37ace20c7"),
    optimization: commit("2026-11-30", "Interactive optimization lab published", "jtzach/FDSA-SPSA", "6517533ec806b66c952b39f138a177c716b0daf9")
  };
})();
