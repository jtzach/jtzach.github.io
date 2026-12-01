"use strict";
(() => {
  const byId = id => document.getElementById(id);
  const el = (tag, cls, copy) => {
    const item = document.createElement(tag);
    if (cls) item.className = cls;
    if (copy !== undefined) item.textContent = copy;
    return item;
  };
  function link(label, href, cls) {
    const a = el("a", cls, label);
    a.href = href;
    if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }
  const sources = {
    tabular:"https://arxiv.org/abs/2606.15314",
    sixt:"https://github.com/preranaprakashnaik-alt/sixt-hackathon-2026/blob/095e8413f44ea26e87bf25fc99844cb98485dabb/Project_5/README.md",
    mapf:"https://jtzach.github.io/LLMs4MAPF/#chapter-5",
    perses:"https://doi.org/10.1145/3708821.3736189",
    arcadi:"https://jtzach.github.io/assets/documents/dimva-2026-agent-security.pdf",
    thesis:"https://doi.org/10.26240/heal.ntua.28317",
    titanReport:"https://www.titanmaterials.com/wp-content/uploads/2026/04/Integrated-Annual-Report-2025_EN.pdf#page=189",
    virtue:"https://jtzach.github.io/Aristotle-Virtue-Map/",
    imc:"https://www.imc-math.org.uk/?act=results&by=p8&year=2021",
    acl:"https://aclanthology.org/people/ioannis-tzachristas/",
    erdos:"https://arxiv.org/abs/2609.06050",
    career:"https://jtzach.github.io/#experience"
  };
  const media = window.INTERVIEW_MEDIA;
  const lab = media.mapf;
  byId("mapf-preview").src = lab.image;
  byId("mapf-preview").alt = lab.alt;
  for (const id of ["mapf-preview-link","mapf-launch","dialog-original"]) byId(id).href = lab.url;
  byId("mapf-source").href = lab.source;
  byId("mapf-source").textContent = lab.sourceLabel;
  const modal = byId("mapf-dialog");
  if (typeof modal.showModal === "function") {
    const launch = byId("mapf-inline");
    launch.hidden = false;
    launch.addEventListener("click", () => {
      const frame = el("iframe");
      frame.title = "Original BMW MAPF Lab, interactive planning order";
      frame.src = lab.url;
      frame.allowFullscreen = true;
      byId("mapf-frame").replaceChildren(frame);
      modal.showModal();
    });
    byId("close-mapf").addEventListener("click", () => modal.close());
    modal.addEventListener("close", () => { byId("mapf-frame").replaceChildren(); launch.focus({preventScroll:true}); });
  }
  for (const item of media.videos) {
    const card = link("", item.url, "video-card"), cover = el("span","video-cover");
    const picture = el("img"); Object.assign(picture, {src:item.image, alt:item.alt, width:640, height:360, loading:"lazy"});
    const play = el("span","play-mark"); play.setAttribute("aria-hidden","true"); cover.append(picture,play);
    card.append(cover, el("h3", "", item.title), el("p", "",item.context));
    card.setAttribute("aria-label","Watch on YouTube: " + item.title);
    byId("video-cards").append(card);
  }
  const chapters = [
    {id:"opening",name:"From my thesis to TITAN",start:0,line:"My NTUA thesis explored how an agent selects and calls an API. At Rebrain Greece in Munich, I discussed the AI Architect role with Niki Koutsiviti, TITAN’s Talent Management Manager.",links:[["NTUA thesis",sources.thesis],["Rebrain Greece photograph","assets/rebrain.jpg"]]},
    {id:"olympiads",name:"Olympiads and coaching",start:45,line:"I won first prize at IMC 2021 and returned to Bulgaria in 2026 as TUM’s team leader.",links:[["Official IMC results",sources.imc]]},
    {id:"huawei",name:"My work at Huawei",start:120,line:"I progressed from intern to doctoral researcher and supervised the LLM-driven vulnerability detection project published at ACM AsiaCCS.",links:[["AsiaCCS paper",sources.perses],["Huawei reference","#huawei-reference"]]},
    {id:"agent-security",name:"ARCADI and agent permissions",start:210,line:"Aifen Sui and I tested whether an agent could keep its approved plan, protect restricted data and still finish the user’s task.",links:[["ARCADI case study","#arcadi"],["DIMVA poster paper",sources.arcadi]]},
    {id:"bmw-retrofits",name:"BMW and tabular data",start:285,line:"In Aina Vila Pons’s retrofit study, tree ensembles were the strongest standalone models on the industrial tables.",links:[["Tabular-data preprint",sources.tabular],["Thesis defense",media.videos[0].url]]},
    {id:"bmw-robotics",name:"BMW robot planning",start:375,line:"I designed a workflow for human review of model-drafted rules. In the published benchmark, we tested the model’s choice of robot planning order.",links:[["BMW case study","#mapf"],["Original MAPF Lab",sources.mapf]]},
    {id:"sixt",name:"The SIXT Hackathon",start:465,line:"I co-organized the 2026 hackathon, designed the enterprise data challenge and coached the teams.",links:[["Original SIXT challenge",sources.sixt]]},
    {id:"mathematics",name:"LLMs and mathematics",start:555,line:"I presented at ACL in San Diego. My Erdős #1040 preprint proposes a proof for the capacity-one case, which awaits independent verification.",links:[["ACL papers",sources.acl],["Erdős preprint",sources.erdos]]},
    {id:"plant-pilot",name:"A proposed TITAN pilot",start:645,line:"I would build on TITAN’s spare-parts optimizer with a read-only assistant that explains an existing recommendation and cites the underlying records.",links:[["Pilot and company sources","#titan-fit"],["TITAN’s annual report",sources.titanReport]]},
    {id:"adoption",name:"How to evaluate the pilot",start:765,line:"Plant planners would label past cases. I would test on held-back cases and measure source accuracy, permission errors, review time and cost.",links:[["Pilot evaluation","#titan-fit"]]}
  ];
  const stamp = s => String(Math.floor(s / 60)).padStart(2,"0") + ":" + String(s % 60).padStart(2,"0");
  const picker = byId("chapter-picker"), image = byId("slide-image");
  let active = 0, elapsed = 0, began = 0, timer = null;
  chapters.forEach(c => picker.add(new Option(stamp(c.start) + " · " + c.name, c.id)));
  function showChapter(index) {
    active = index;
    const c = chapters[index], number = index + 1;
    picker.value = c.id;
    byId("chapter-time").textContent = stamp(c.start) + " – " + stamp(chapters[index+1]?.start || 900);
    byId("chapter-name").textContent = c.name; byId("chapter-line").textContent = c.line;
    image.src = "assets/talk/" + String(number).padStart(2,"0") + ".webp";
    image.alt = "Presentation slide " + number + ", " + c.name;
    byId("slide-open").href = "downloads/TITAN-Interview.pdf#page=" + number;
    byId("chapter-links").replaceChildren(...c.links.map(([name,href]) => link(name,href)));
    byId("talk-back").disabled = index === 0;
    byId("talk-next").disabled = index === chapters.length-1;
  }
  function setClock(seconds) { elapsed = seconds; byId("talk-clock").textContent = stamp(elapsed); }
  function stopTimer() {
    clearInterval(timer); timer = null;
    byId("talk-play").textContent = elapsed === 900 ? "Start again" : elapsed > 0 ? "Resume" : "Start timer";
  }
  function goToChapter(index) {
    showChapter(index);
    setClock(chapters[index].start);
    if (timer !== null) began = Date.now() - elapsed * 1000;
    else stopTimer();
    const url = new URL(location.href); url.searchParams.delete("demo"); url.hash = "c-" + chapters[index].id; history.replaceState(null,"",url);
  }
  picker.addEventListener("change", () => goToChapter(picker.selectedIndex));
  byId("talk-back").addEventListener("click", () => { if (active > 0) goToChapter(active-1); });
  byId("talk-next").addEventListener("click", () => { if (active+1 < chapters.length) goToChapter(active+1); });
  byId("talk-reset").addEventListener("click", () => { stopTimer(); goToChapter(0); });
  byId("talk-play").addEventListener("click", () => {
    if (timer !== null) { stopTimer(); return; }
    if (elapsed === 900) goToChapter(0);
    began = Date.now() - elapsed * 1000;
    byId("talk-play").textContent = "Pause";
    timer = setInterval(() => {
      setClock(Math.min(900, Math.floor((Date.now() - began) / 1000)));
      const index = chapters.reduce((best,c,i) => elapsed >= c.start ? i : best, 0);
      if (index !== active) showChapter(index);
      if (elapsed === 900) stopTimer();
    },250);
  });
  showChapter(0);
  const archive = window.INTERVIEW_RESEARCH;
  const count = byId("event-status"), query = byId("event-query"), filter = byId("event-source");
  const eventLinks = event => {
    const rows = [];
    if (event.post) rows.push(typeof event.post === "string" ? ["LinkedIn",event.post] : [event.post.title,event.post.url]);
    if (event.url && !rows.some(([,url]) => url === event.url)) rows.push([event.sourceLabel || "Source",event.url]);
    return rows;
  };
  const isPost = url => /^https?:\/\/(?:[a-z]{2,3}\.)?linkedin\.com\/(?:posts|feed\/update)\//i.test(url);
  const norm = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  let limit = 6;
  function showEvents() {
    const terms = norm(query.value).split(/\s+/).filter(Boolean);
    const rows = archive.events.filter(row => {
      const text = norm([row.title,row.place,row.date,row.detail].join(" "));
      return terms.every(t => text.includes(t)) && (!filter.value || eventLinks(row).some(([,url]) => isPost(url)));
    });
    const target = byId("short-events"); target.replaceChildren();
    for (const row of rows.slice(0,limit)) {
      const item = el("article","archive-item"), info = el("div"), refs = el("div","record-links");
      info.append(el("h3","",row.title),el("p","", [row.date,row.place].filter(Boolean).join(" · ")));
      for (const [label,href] of eventLinks(row)) refs.append(link(label,href));
      item.append(info,refs); target.append(item);
    }
    count.textContent = rows.length ? Math.min(rows.length,limit) + " of " + rows.length + " activities" : "No activities match this search.";
    byId("events-more").hidden = limit >= rows.length;
  }
  function restartEvents() { limit = 6; showEvents(); }
  query.addEventListener("input",restartEvents); filter.addEventListener("change",restartEvents);
  byId("events-more").addEventListener("click", () => { limit += 12; showEvents(); });
  byId("archive-total").textContent = archive.events.length + " activities"; showEvents();
  byId("travel-total").textContent = archive.travel.length + " entries";
  for (const row of archive.travel) {
    const article = el("article","archive-item"), info = el("div"), refs = el("div","record-links");
    info.append(el("h3","",row.place),el("p","",row.detail)); refs.append(link("Source",row.url));
    article.append(info,refs); byId("travel-items").append(article);
  }
  const priorRoles = {
    q02:["Documented experience","Huawei confirms my employment from July 2023 to August 2026. My TUM appointment followed.",[["Huawei reference","#huawei-reference"],["Career record",sources.career]]],
    q03:["Project delivery","I shipped the BMW MAPF Lab and VirtueMap, whose questionnaire stores responses with consent. My DIMVA research led to guardrails embedded in Huawei’s ecosystem.",[["MAPF Lab",sources.mapf],["VirtueMap",sources.virtue],["ARCADI",sources.arcadi]]],
    t01:["Model selection","My work compares prompting, embeddings and tree ensembles on BMW industrial data.",[["BMW study",sources.tabular]]],
    r01:["AI architecture","In BMW MAPF, we separated model advice, route planning and collision checks.",[["BMW MAPF Lab",sources.mapf]]],
    q01:["Education","I hold an integrated master’s in Electrical and Computer Engineering from NTUA and am a doctoral candidate at TUM.",[["TUM profile","https://www.mos.ed.tum.de/en/vvs/mitarbeiterinnen/ioannis-tzachristas/"]]]
  };
  function scrollToSection(id) { requestAnimationFrame(() => byId(id)?.scrollIntoView({block:"start"})); }
  function route() {
    const url = new URL(location.href), id = url.hash.slice(1), oldDemo = url.searchParams.get("demo");
    if (id === "timeline") scrollToSection("projects");
    if (id === "arcadi" || id === "mapf") {
      const arcadi = id === "arcadi";
      byId("bmw-case").hidden = arcadi;
      byId("arcadi").hidden = !arcadi;
      for (const [name, selected] of [["choose-mapf", !arcadi], ["choose-arcadi", arcadi]]) {
        if (selected) byId(name).setAttribute("aria-current","true");
        else byId(name).removeAttribute("aria-current");
      }
      scrollToSection("mapf");
    }
    const oldTarget = oldDemo && (!id || id === "demos") ? (oldDemo === "tabular" ? "retrofit" : oldDemo) : null;
    let mapped;
    if (oldTarget) {
      const known = window.PORTFOLIO?.projects.some(p => p.id === oldTarget);
      mapped = oldTarget === "mapf" ? "mapf" : known ? "project-" + oldTarget : "projects";
    } else if (id === "demos") mapped = "mapf";
    else if (["research","research-fold","works","works-list"].includes(id)) mapped = "projects";
    else if (id === "role-fold") mapped = "role";
    if (mapped) {
      url.hash = mapped; url.searchParams.delete("demo"); history.replaceState(null,"",url);
      window.dispatchEvent(new HashChangeEvent("hashchange")); if (!mapped.startsWith("project-")) scrollToSection(mapped);
      return;
    }
    byId("legacy-role").hidden = true;
    if (id.startsWith("c-")) {
      const index = chapters.findIndex(c => "c-" + c.id === id);
      if (index >= 0) { showChapter(index); setClock(chapters[index].start); if (timer !== null) began = Date.now()-elapsed*1000; scrollToSection("talk"); }
    } else if (id.startsWith("role-")) {
      const record = priorRoles[id.slice(5)];
      if (record) {
        const panel = byId("legacy-role");
        panel.replaceChildren(el("strong","",record[0]),el("p","",record[1]),...record[2].map(([label,href]) => link(label,href)));
        panel.hidden = false; scrollToSection("legacy-role");
      } else scrollToSection("role");
    } else if (["huawei-reference","travel-fold","events-fold"].includes(id)) {
      byId(id).open = true; scrollToSection(id);
    }
  }
  window.addEventListener("hashchange", route);
  route();
})();
