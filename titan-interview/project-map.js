(() => {
  "use strict";

  const mount = document.getElementById("project-map");
  if (!mount || !window.PORTFOLIO) return;
  const {clusters, projects} = window.PORTFOLIO;
  const byId = new Map(projects.map(project => [project.id, project]));
  const byCluster = new Map(clusters.map(cluster => [cluster.id, cluster]));
  const partners = [...new Set(projects.flatMap(project => project.partners))].sort((a, b) => a.localeCompare(b));
  const milestones = window.PROJECT_MILESTONES || {};
  const svgNS = "http://www.w3.org/2000/svg";
  let view = location.hash === "#timeline" || (location.hash.startsWith("#project-") && history.state?.projectView === "timeline") ? "timeline" : "map";

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function thumbnail(project) {
    const frame = element("span", "pm-thumb");
    const image = element("img");
    image.alt = project.alt || "";
    image.src = project.image;
    image.loading = "lazy";
    image.decoding = "async";
    frame.append(image);
    return frame;
  }

  function selectField(id, labelText, first, options) {
    const label = element("label", "pm-field");
    const select = element("select");
    const caption = element("span", "pm-label", labelText);
    caption.id = id + "-label";
    select.id = id;
    select.setAttribute("aria-labelledby", caption.id);
    select.add(new Option(first, ""));
    for (const [value, name] of options) select.add(new Option(name, value));
    label.append(caption, select);
    return {label, select};
  }

  const form = element("form", "pm-filters");
  form.setAttribute("role", "search");
  form.setAttribute("aria-label", "Find projects");
  form.addEventListener("submit", event => event.preventDefault());
  const searchField = element("label", "pm-field pm-search");
  const search = element("input");
  search.type = "search";
  search.placeholder = "Try “BMW tabular data”";
  searchField.append(element("span", "pm-label", "Search projects"), search);
  const category = selectField("pm-area", "Research area", "All areas", clusters.map(c => [c.id, c.label]));
  const partner = selectField("pm-partner", "Collaborator", "All collaborators", partners.map(name => [name, name]));
  form.append(searchField, category.label, partner.label);

  const statusBar = element("div", "pm-status");
  const count = element("p", "pm-count");
  count.setAttribute("role", "status");
  count.setAttribute("aria-live", "polite");
  const reset = element("button", "pm-reset", "Clear filters");
  reset.type = "button";
  statusBar.append(count, reset);
  const field = element("div", "pm-map");
  field.id = "project-map-results";
  for (const control of [search, category.select, partner.select]) control.setAttribute("aria-controls", field.id);
  const navigation = element("nav", "pm-views");
  navigation.id = "timeline";
  navigation.setAttribute("aria-label", "Project views");
  const viewLinks = new Map([["map", "Map"], ["timeline", "Timeline"]].map(([key, label]) => {
    const link = element("a", "pm-view", label);
    link.href = key === "timeline" ? "#timeline" : "#projects";
    link.setAttribute("aria-controls", field.id);
    navigation.append(link);
    return [key, link];
  }));
  const order = selectField("pm-timeline-order", "Order", "Newest first", [["oldest","Oldest first"]]);
  order.label.classList.add("pm-order");
  order.select.setAttribute("aria-controls", field.id);
  statusBar.append(order.label);
  mount.append(navigation, form, statusBar, field);

  function normalize(value) {
    return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }
  const stop = new Set("a about all an and any are build built can case cases coauthored could create created develop developed did do does find for from give has have his i in include including ioannis is list made me my of on or please project projects published related research see show some studies study tell than that the their there these this those to tzachristas use used uses using what where which with work worked working works would you your".split(" "));
  const synonymGroups = [
    ["robot", "robots", "robotic", "robotics", "mapf", "pathfinding"],
    ["tabular", "tables", "tabularization"],
    ["math", "maths", "mathematics", "mathematical"],
    ["olympiad", "olympiads", "olympiadic"],
    ["security", "cybersecurity", "safeguards", "guardrails"],
    ["verify", "verification", "verifying"],
    ["evaluation", "evaluating", "evaluate", "benchmark", "benchmarking"],
    ["ethical", "ethics", "moral"],
    ["multilingual", "languages", "linguistic"],
    ["transportation", "transport", "mobility"],
    ["llm", "llms"],
    ["dataset", "datasets"],
    ["agent", "agents", "agentic"]
  ];
  const synonym = new Map();
  for (const group of synonymGroups) for (const term of group) synonym.set(term, group[0]);
  function words(value) {
    return (normalize(value).match(/[\p{L}\p{N}]+/gu) || [])
      .filter(word => !stop.has(word))
      .map(word => synonym.get(word) || word);
  }
  const indexed = new Map(projects.map(project => {
    const milestone = milestones[project.id];
    const text = [project.title, project.fullTitle, project.short, byCluster.get(project.cluster)?.label, milestone?.date, milestone?.label, ...project.tags,
      ...project.partners, ...project.links.map(([label]) => label), ...(project.aliases || [])].join(" ");
    return [project.id, new Set(words(text))];
  }));
  function matches(project, query) {
    if (category.select.value && category.select.value !== project.cluster) return false;
    if (partner.select.value && !project.partners.includes(partner.select.value)) return false;
    const tokens = indexed.get(project.id);
    return query.every(term => [...tokens].some(token => token === term || (term.length > 2 && token.startsWith(term))));
  }

  function projectLink(project, inDialog = false) {
    const link = element("a", inDialog ? "pm-related-node" : "pm-node");
    link.href = "#project-" + project.id;
    link.dataset.project = project.id;
    link.setAttribute("aria-haspopup", "dialog");
    link.setAttribute("aria-label", "Explore " + project.title);
    link.title = project.title;
    if (inDialog) {
      link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        history.replaceState(history.state, "", link.hash);
        showProject(project);
      });
    } else {
      link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        opener = link;
        history.pushState({...history.state, projectView:view}, "", link.hash);
        showProject(project);
      });
    }
    return link;
  }

  // Draw only the edges belonging to a cluster. Geometry follows the rendered grid
  // so branches stay attached when zoom, the viewport, or a filter changes.
  function drawGroup(group) {
    const svg = group.querySelector("svg");
    const bounds = group.getBoundingClientRect();
    const hub = group.querySelector(".pm-hub").getBoundingClientRect();
    if (!bounds.width || !hub.width) return;
    const x = hub.left - bounds.left + hub.width / 2;
    const y = hub.top - bounds.top + hub.height / 2;
    const rows = new Map();
    for (const node of group.querySelectorAll(".pm-node")) {
      const box = node.getBoundingClientRect();
      const top = Math.round(box.top - bounds.top);
      if (!rows.has(top)) rows.set(top, []);
      rows.get(top).push(Math.round(box.left - bounds.left + box.width / 2));
    }
    const commands = [];
    for (const [top, centers] of rows) {
      const fork = top - 7;
      commands.push("M" + x + " " + fork + "H" + Math.max(...centers));
      for (const cx of centers) commands.push("M" + cx + " " + fork + "V" + top);
    }
    if (rows.size) commands.push("M" + x + " " + y + "V" + (Math.max(...rows.keys()) - 7));
    svg.firstElementChild.setAttribute("d", commands.join(" "));
  }
  const observer = new ResizeObserver(entries => entries.forEach(({target}) => drawGroup(target)));

  function makeGroup(cluster, list) {
    const group = element("section", "pm-group");
    group.dataset.cluster = cluster.id;
    group.style.setProperty("--pm-tone", tones.get(cluster.id));
    const heading = element("h3", "pm-group-heading");
    heading.id = "pm-cluster-" + cluster.id;
    group.setAttribute("aria-labelledby", heading.id);
    const hub = element("span", "pm-hub");
    hub.setAttribute("aria-hidden", "true");
    const clusterName = element("button", "pm-group-button", cluster.label);
    clusterName.type = "button";
    clusterName.title = "Filter to " + cluster.label;
    clusterName.setAttribute("aria-label", "Show projects in " + cluster.label);
    clusterName.addEventListener("click", () => {
      category.select.value = cluster.id;
      renderMap();
      category.select.focus({preventScroll:true});
      form.scrollIntoView({block:"start"});
    });
    heading.append(hub, clusterName, element("span", "pm-group-count", String(list.length)));
    const nodes = element("div", "pm-nodes");
    for (const project of list) {
      const node = projectLink(project);
      node.append(thumbnail(project), element("span", "pm-node-title", project.title));
      nodes.append(node);
    }
    const lines = document.createElementNS(svgNS, "svg");
    lines.setAttribute("aria-hidden", "true");
    lines.append(document.createElementNS(svgNS, "path"));
    group.append(lines, heading, nodes);
    return group;
  }
  const palette = ["#236958", "#a14b31", "#466a93", "#735574", "#83682e", "#526947"];
  const tones = new Map(clusters.map((c, i) => [c.id, palette[i % palette.length]]));
  const fullDate = new Intl.DateTimeFormat("en-GB", {day:"numeric", month:"short", year:"numeric", timeZone:"UTC"});
  const monthDate = new Intl.DateTimeFormat("en-GB", {month:"long", year:"numeric", timeZone:"UTC"});
  function displayDate(date) {
    if (!date) return "";
    if (date.length === 4) return date;
    if (date.length === 7) return monthDate.format(new Date(date + "-01T00:00:00Z"));
    return fullDate.format(new Date(date + "T00:00:00Z"));
  }
  function compareMilestones(a, b) {
    const aParts = milestones[a.id]?.date?.split("-") || [];
    const bParts = milestones[b.id]?.date?.split("-") || [];
    const direction = order.select.value === "oldest" ? 1 : -1;
    for (let i=0; i<3; i++) {
      if (aParts[i] === bParts[i]) continue;
      // Partial dates come after more precise dates in the same known period.
      if (!aParts[i]) return 1;
      if (!bParts[i]) return -1;
      return direction * aParts[i].localeCompare(bParts[i]);
    }
    return a.title.localeCompare(b.title);
  }
  function timelineRow(project) {
    const record = milestones[project.id];
    const row = element("li","pm-milestone");
    row.style.setProperty("--pm-tone", tones.get(project.cluster));
    const node = projectLink(project);
    node.classList.add("pm-time-node");
    const name = element("span","pm-time-name");
    name.append(element("strong", "", project.title), element("span", "", byCluster.get(project.cluster).label));
    node.append(thumbnail(project), name);
    const info = element("div", "pm-time-record");
    if (record?.date) {
      const time = element("time", "", displayDate(record.date));
      time.dateTime = record.date;
      info.append(time);
    }
    if (record?.url) {
      const source = element("a", "pm-date-source", record.label || "Milestone source");
      source.href = record.url;
      source.target = "_blank"; source.rel = "noopener";
      source.setAttribute("aria-label", (record.label || "Milestone source") + " · " + project.title);
      info.append(source);
    } else if (record?.label) info.append(element("span", "", record.label));
    row.append(node, info);
    return row;
  }
  function timelineYears(list) {
    const years = new Map();
    for (const project of list.slice().sort(compareMilestones)) {
      const year = milestones[project.id]?.date?.slice(0,4) || "Date unconfirmed";
      if (!years.has(year)) {
        const group = element("section", "pm-year"), heading = element("h3", "pm-year-heading", year);
        heading.id = "pm-year-" + (year === "Date unconfirmed" ? "undated" : year);
        group.setAttribute("aria-labelledby", heading.id);
        const entries = element("ol","pm-time-list");
        group.append(heading, entries);
        years.set(year, {group, entries});
      }
      years.get(year).entries.append(timelineRow(project));
    }
    return [...years.values()].map(({group}) => group);
  }
  function renderMap() {
    const query = words(search.value);
    const filtered = projects.filter(project => matches(project, query));
    observer.disconnect();
    const byYear = view === "timeline";
    const groups = byYear ? timelineYears(filtered) : [];
    if (!byYear) {
      for (const cluster of clusters) {
        const list = filtered.filter(p => p.cluster === cluster.id);
        if (list.length) groups.push(makeGroup(cluster, list));
      }
    }
    for (const [key,link] of viewLinks) {
      if (key === view) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    order.label.hidden = !byYear;
    field.className = byYear ? "pm-timeline" : "pm-map";
    field.classList.toggle("pm-map-single", !byYear && groups.length === 1);
    field.replaceChildren(...groups);
    if (!byYear) for (const group of groups) observer.observe(group);
    if (!groups.length) field.append(element("p", "pm-empty", "No projects match these filters."));
    reset.hidden = !search.value && !category.select.value && !partner.select.value;
    const areas = new Set(filtered.map(p => p.cluster)).size;
    count.textContent = filtered.length + (filtered.length === 1 ? " project" : " projects") + (areas ? " in " + areas + (areas === 1 ? " area" : " areas") : "");
  }
  order.select.addEventListener("change", renderMap);
  search.addEventListener("input", renderMap);
  category.select.addEventListener("change", renderMap);
  partner.select.addEventListener("change", renderMap);
  reset.addEventListener("click", () => {form.reset(); renderMap(); search.focus();});

  const dialog = element("dialog", "pm-dialog");
  dialog.setAttribute("aria-labelledby", "pm-detail-title");
  const closeButton = element("button", "pm-close", "Close");
  closeButton.type = "button";
  const detail = element("div", "pm-detail");
  dialog.append(closeButton, detail);
  mount.append(dialog);
  let opener = null;
  let current = null;

  function relationships(project) {
    const curated = new Set(project.related || []);
    const generic = new Set(["ai", "llm", "llms", "machine learning", "artificial intelligence", "research"]);
    const entries = [];
    for (const other of projects) {
      if (other.id === project.id) continue;
      const named = curated.has(other.id) || (other.related || []).includes(project.id);
      const partners = other.partners.filter(name => project.partners.includes(name));
      const shared = other.tags.filter(tag => project.tags.some(t => normalize(t) === normalize(tag)) && !generic.has(normalize(tag)));
      const sameArea = other.cluster === project.cluster;
      if (!named && !partners.length && !shared.length && !sameArea) continue;
      const score = (named ? 30 : 0) + Math.min(shared.length,4)*2 + Math.min(partners.length,2)*4 + Number(sameArea);
      const partner = partners.find(name => !/^(?:TUM|NTUA|Technical University of Munich)$/i.test(name));
      const why = partner ? "With " + partner : shared.length ? "Shared topic · " + shared[0]
        : partners.length ? "With " + partners[0] : sameArea ? byCluster.get(other.cluster).label : "Related research";
      entries.push({other, why, score});
    }
    return entries.sort((a,b) => b.score - a.score).slice(0,3);
  }
  function showProject(project) {
    current = project;
    const cluster = byCluster.get(project.cluster);
    dialog.style.setProperty("--pm-tone", tones.get(project.cluster));
    const content = element("div", "pm-detail-body");
    const context = element("p", "pm-detail-area", cluster.label);
    const title = element("h3", "pm-detail-title", project.fullTitle || project.title);
    title.id = "pm-detail-title";
    title.tabIndex = -1;
    const statement = element("p", "pm-description", project.short);
    const sources = element("div", "pm-sources");
    for (const [label, url] of project.links) {
      const link = element("a", "pm-source", label);
      link.href = url;
      if (/^https?:/i.test(url)) {link.target = "_blank"; link.rel = "noopener";}
      sources.append(link);
    }
    content.append(context, title, statement, sources);
    const cover = element("div", "pm-detail-cover");
    cover.append(thumbnail(project));
    const lead = element("div", "pm-detail-lead");
    lead.append(cover, content);
    detail.replaceChildren(lead);
    const related = relationships(project);
    if (related.length) {
      const relations = element("section", "pm-relations");
      relations.setAttribute("aria-labelledby", "pm-related-heading");
      const heading = element("h4", "", "Connected projects");
      heading.id = "pm-related-heading";
      const list = element("div", "pm-related-list");
      for (const {other, why} of related) {
        const node = projectLink(other, true);
        const text = element("span", "pm-related-copy");
        text.append(element("strong", "", other.title),element("span", "", why));
        node.append(thumbnail(other), text);
        list.append(node);
      }
      relations.append(heading,list);
      detail.append(relations);
    }
    if (!dialog.open) dialog.showModal();
    title.focus({preventScroll:true});
    dialog.scrollTop = 0;
  }
  function handleFragment() {
    const key = location.hash.startsWith("#project-") ? location.hash.slice(9) : "";
    const project = byId.get(key);
    const requestedView = location.hash === "#timeline" ? "timeline" : location.hash === "#projects" ? "map" :
      project && history.state?.projectView;
    if (requestedView && view !== requestedView) {
      view = requestedView;
      renderMap();
    }
    if (project) showProject(project);
    else if (dialog.open) dialog.close();
  }
  function dismiss() {
    if (!dialog.open) return;
    const target = opener?.isConnected ? opener : [...field.querySelectorAll(".pm-node")].find(node => node.dataset.project === current?.id);
    history.replaceState(history.state, "", view === "timeline" ? "#timeline" : "#projects");
    dialog.close();
    (target || search).focus();
    opener = null;
  }
  dialog.addEventListener("cancel", event => {event.preventDefault(); dismiss();});
  closeButton.addEventListener("click", dismiss);
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dismiss();
  });
  window.addEventListener("hashchange", handleFragment);
  renderMap();
  handleFragment();
})();
