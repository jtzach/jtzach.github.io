"use strict";
(() => {
  const q = s => document.querySelector(s);
  const node = (tag, cls, value) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (value !== undefined) el.textContent = value;
    return el;
  };
  const anchor = (label, href, cls) => {
    const a = node("a", cls, label); a.href = href;
    if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  };
  const stamp = sec => String(Math.floor(sec/60)).padStart(2,"0")+":"+String(sec%60).padStart(2,"0");
  const chapters = window.INTERVIEW_CHAPTERS;
  const archive = window.INTERVIEW_RESEARCH;
  const roles = window.INTERVIEW_ROLE.map((row,i)=>({...row,id:row.id||"r"+String(i+1).padStart(2,"0")}));
  const byRole = new Map(roles.map(row=>[row.id,row]));
  const roleHash = id => "#role-"+id;
  const chapterFor = role => chapters.find(c=>c.id===role.chapter);
  const labButton = (id, label) => {
    const a=anchor(label,"?demo="+id+"#demos","demo-link");
    a.addEventListener("click", e => {
      if (typeof window.openInterviewLab !== "function" || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); if(location.href!==a.href)history.pushState(null,"",a.href); window.openInterviewLab(id);
      q("#demos").scrollIntoView(); q("#demos-title").setAttribute("tabindex","-1"); q("#demos-title").focus({preventScroll:true});
    });
    return a;
  };

  const dimensions={
    "acl-san-diego.jpg":[800,450],"bmw-group.jpg":[741,989],"bmw-supervision.jpg":[800,450],
    "bmw-visit-portrait-a.jpg":[556,989],"bmw-visit-portrait-b.jpg":[556,989],"bmw-visit.jpg":[1756,989],
    "dimva.jpg":[1152,1536],"huawei-seminar.jpg":[800,600],"imc-first-prize.jpg":[298,424],
    "rebrain.jpg":[768,1024],"shenzhen.jpg":[800,450],"sixt-portrait.jpg":[556,989],
    "sixt-stage.jpg":[556,989],"sixt-team.jpg":[1597,816],"warehouse.jpg":[762,482]
  };
  const nav=q("#chapter-nav"), story=q("#chapter");
  let active=0, elapsed=0, began=0, tick=0;
  const entries=[], tiles=[];
  function figureFor(photos){
    const figure=node("figure","story-figure"), open=anchor("","#","photo-open");
    const large=node("img","story-image");large.loading="lazy";large.decoding="async";open.append(large);
    open.target="_blank";open.rel="noopener";
    const caption=node("figcaption");figure.append(open,caption);
    const buttons=[];
    function display(i){
      const p=photos[i], [w,h]=dimensions[p.file];
      figure.style.setProperty("--photo-ratio",String(w/h));
      figure.style.setProperty("--photo-width",w+"px");
      figure.className="story-figure "+(p.file==="imc-first-prize.jpg"?"document":h>w?"portrait":"landscape");
      large.width=w;large.height=h;large.alt=p.alt;large.src="assets/"+p.file;
      open.href=large.src;open.setAttribute("aria-label","Open full image: "+p.alt);
      caption.textContent=p.caption;
      buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
    }
    if(photos.length>1){
      const strip=node("div","photo-strip");strip.setAttribute("role","group");strip.setAttribute("aria-label","Choose a photograph");
      photos.forEach((p,i)=>{
        const b=node("button","photo-choice");b.type="button";b.setAttribute("aria-label","Show "+p.label);
        const thumb=node("img");thumb.src="assets/thumbs/"+p.file;thumb.alt="";thumb.loading="lazy";
        b.append(thumb,node("span","",p.label));b.addEventListener("click",()=>display(i));buttons.push(b);strip.append(b);
      });figure.append(strip);
    }
    display(0);return figure;
  }
  function employmentReference(ref){
    const figure=node("figure","employment-reference"), heading=node("h4","","Employment reference");
    figure.id="huawei-reference";heading.id=figure.id+"-title";figure.tabIndex=-1;
    figure.setAttribute("aria-labelledby",heading.id);
    const quote=node("blockquote");quote.append(node("p","",ref.quote));
    const caption=node("figcaption");
    caption.append(node("cite","",[ref.issuer,ref.date].filter(Boolean).join(" · ")));
    if(ref.detail)caption.append(node("p","",ref.detail));
    if(ref.signers)caption.append(node("p","",Array.isArray(ref.signers)?ref.signers.join(" · "):ref.signers));
    figure.append(heading,quote,caption);return figure;
  }
  chapters.forEach((c,i)=>{
    const target="c-"+c.id, tile=anchor("","#"+target,"chapter-tile");tile.dataset.index=i;
    const thumb=node("img","slide-thumb");thumb.src="assets/slides/"+String(i+1).padStart(2,"0")+".jpg";thumb.alt="";thumb.width=520;thumb.height=293;
    tile.append(thumb,node("span","tile-time",stamp(c.start)),node("strong","",c.nav));tiles.push(tile);nav.append(tile);
    tile.addEventListener("click",()=>select(i,true));
    const article=node("article","story-entry"+(c.layout==="portrait"||c.id==="bmw-robotics"?" portrait-layout":""));
    article.id=target;article.setAttribute("aria-labelledby",target+"-title");entries.push(article);
    const head=node("header","story-heading"),title=node("h3","",c.title);title.id=target+"-title";
    head.append(node("span","chapter-time",stamp(c.start)+" – "+stamp(c.end)),title);
    if(c.requirement){
      const ask=node("p","story-ask");
      ask.append(node("span","ask-label","TITAN asks"),node("span","",c.requirement));
      head.append(ask);
    }
    article.append(head,node("p","story-lead",c.lead));
    if(c.photos)article.append(figureFor(c.photos));
    else{
      const flow=node("div","diagram");flow.setAttribute("aria-label","Proposed maintenance planning workflow");
      ["Stock records","Reorder rules","Cited alert","Planner approval"].forEach((label,i)=>{
        if(i){const arrow=node("i","","›");arrow.setAttribute("aria-hidden","true");flow.append(arrow);}
        flow.append(node("span","",label));
      });article.append(flow);
    }
    article.append(node("p","story-result",c.result));
    if(c.id==="huawei"&&c.reference?.quote)article.append(employmentReference(c.reference));
    const actions=node("div","story-actions");
    if(c.lab){const demo=labButton(c.lab,"Try the demo");actions.append(demo);}
    if(!c.lab&&c.links.length&&c.links[0][1]!=="#role")actions.append(anchor(c.links[0][0],c.links[0][1],"textlink"));
    const mapped=byRole.get(c.role)||roles.find(row=>row.chapter===c.id);
    if(mapped){
      const proof=anchor("View the role requirement",roleHash(mapped.id),"textlink role-return");
      proof.setAttribute("aria-label","View the TITAN requirement — "+mapped.title);actions.append(proof);
    }
    article.append(actions);
    const notes=node("details","notes");notes.append(node("summary","","Speaker notes and sources"));
    for(const line of window.INTERVIEW_NOTES?.[i]||[])notes.append(node("p","",line));
    const sources=node("div","source-row");c.links.forEach(([label,url])=>sources.append(anchor(label,url)));notes.append(sources);
    article.append(notes);story.append(article);
  });
  const control=q(".story-controls");
  function mark(i){
    active=i;tiles.forEach((a,j)=>{if(j===i)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});
    q("#prev").disabled=i===0;q("#next").disabled=i===chapters.length-1;
  }
  function clockface(){q("#clock").textContent=stamp(elapsed);}
  function select(index,seek){
    if(index<0||index>=entries.length)return;mark(index);
    if(seek&&tick){elapsed=chapters[index].start;began=Date.now()-elapsed*1000;clockface();}
  }
  function jump(index,seek){
    if(index<0||index>=entries.length)return;select(index,seek);
    const url=new URL(location.href);url.hash=entries[index].id;url.searchParams.delete("demo");history.replaceState(null,"",url);
    entries[index].scrollIntoView({block:"start",behavior:"instant"});
  }
  let scrollQueued=false;
  window.addEventListener("scroll",()=>{
    if(tick||scrollQueued)return;scrollQueued=true;
    requestAnimationFrame(()=>{
      scrollQueued=false;
      const line=q(".masthead").getBoundingClientRect().height+control.offsetHeight+55;
      if(story.getBoundingClientRect().top>line||story.getBoundingClientRect().bottom<=line)return;
      const pos=entries.findIndex(a=>a.getBoundingClientRect().bottom>line);
      if(pos>=0&&pos!==active)mark(pos);
    });
  },{passive:true});
  function pause(){clearInterval(tick);tick=0;q("#pace").textContent=elapsed>=900?"Start again":elapsed?"Resume":"Start timer";}
  q("#pace").addEventListener("click",()=>{
    if(tick){pause();return}
    if(elapsed>=900){elapsed=0;jump(0,false);}
    if(elapsed<chapters[active].start||elapsed>=chapters[active].end)elapsed=chapters[active].start;
    began=Date.now()-elapsed*1000;clockface();q("#pace").textContent="Pause";
    tick=setInterval(()=>{
      elapsed=Math.min(900,Math.floor((Date.now()-began)/1000));clockface();
      const index=chapters.findIndex(c=>elapsed>=c.start&&elapsed<c.end);
      if(index>=0&&index!==active){
        const bounds=story.getBoundingClientRect();
        if(bounds.top<window.innerHeight&&bounds.bottom>160)jump(index,false);else mark(index);
      }
      if(elapsed>=900)pause();
    },240);
  });
  q("#reset").addEventListener("click",()=>{elapsed=0;pause();clockface();jump(0,false);});
  q("#prev").addEventListener("click",()=>jump(active-1,true));
  q("#next").addEventListener("click",()=>jump(active+1,true));
  q("#start-talk").addEventListener("click",e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();elapsed=0;pause();jump(0,false);q("#pace").click();
  });
  mark(0);

  const corpus=x=>JSON.stringify(x).toLocaleLowerCase();
  const roleSearch=q("#role-search"),picker=q("#role-picker"),answer=q("#requirements");
  const previousRole=q("#role-prev"),nextRole=q("#role-next");
  let matches=roles,selectedRole=byRole.get("r05")||roles[0];
  function renderAnswer(){
    const row=selectedRole,position=matches.indexOf(row),hasRow=position>=0;
    const searching=!!roleSearch.value.trim();
    q("#role-clear").hidden=!searching;
    q("#role-count").textContent=searching
      ? matches.length+" of "+roles.length+" requirements match"
      : "Question "+(position+1)+" of "+roles.length;
    previousRole.disabled=position<=0;nextRole.disabled=!hasRow||position>=matches.length-1;
    picker.disabled=!hasRow;answer.replaceChildren();
    if(!hasRow){
      answer.append(node("p","empty","No matching requirements. Try a different topic."));return;
    }
    picker.value=row.id;
    document.querySelectorAll(".return-fit").forEach(a=>a.href=roleHash(row.id));
    const sheet=node("article","role-answer");sheet.id=roleHash(row.id).slice(1);
    const head=node("header","role-answer-head");
    const heading=node("h3","",row.title);heading.id=sheet.id+"-title";
    sheet.setAttribute("aria-labelledby",heading.id);
    head.append(node("p","role-category",row.group),heading);sheet.append(head);
    const copy=node("div","answer-columns");
    for(const [label,value] of [[row.recordLabel||"My experience",row.record],[row.designLabel||"What I would do at TITAN",row.design]]){
      if(!value)continue;
      const part=node("div","answer-part");part.append(node("h4","",label),node("p","",value));copy.append(part);
    }
    sheet.append(copy);
    const links=node("div","answer-links"),chapter=chapterFor(row);
    for(const source of [row.source,...(row.sources||[])]){
      if(source?.[0]&&source[1])links.append(anchor(source[0],source[1],"answer-source"));
    }
    if(chapter)links.append(anchor("Talk chapter · "+chapter.nav,"#c-"+chapter.id));
    const lab=row.lab===undefined?chapter?.lab:row.lab;
    if(lab&&window.INTERVIEW_LAB_IDS?.includes(lab))links.append(labButton(lab,"Open project demo"));
    if(links.childElementCount)sheet.append(links);answer.append(sheet);
  }
  function filterRoles(preferred){
    const words=roleSearch.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    matches=roles.filter(r=>{
      const visible=[r.group,r.title,r.record,r.design,r.recordLabel,r.designLabel].filter(Boolean).join(" ").toLocaleLowerCase();
      return words.every(w=>visible.includes(w));
    });
    const groups=new Map();picker.replaceChildren();
    for(const row of matches){
      if(!groups.has(row.group)){const optgroup=node("optgroup");optgroup.label=row.group;groups.set(row.group,optgroup);picker.append(optgroup);}
      const option=node("option","",row.title);option.value=row.id;groups.get(row.group).append(option);
    }
    selectedRole=matches.includes(preferred)?preferred:matches[0];
    renderAnswer();
  }
  function writeRoleUrl(){
    const url=new URL(location.href);url.searchParams.delete("demo");url.hash=selectedRole?roleHash(selectedRole.id):"role";
    history.replaceState(null,"",url);
  }
  function chooseRole(row){
    if(!row)return;
    selectedRole=row;renderAnswer();writeRoleUrl();
  }
  roleSearch.addEventListener("input",()=>{filterRoles(selectedRole);writeRoleUrl();});
  q("#role-clear").addEventListener("click",()=>{
    roleSearch.value="";filterRoles(selectedRole||byRole.get("r05"));writeRoleUrl();roleSearch.focus();
  });
  picker.addEventListener("change",()=>chooseRole(byRole.get(picker.value)));
  previousRole.addEventListener("click",()=>chooseRole(matches[matches.indexOf(selectedRole)-1]));
  nextRole.addEventListener("click",()=>chooseRole(matches[matches.indexOf(selectedRole)+1]));
  filterRoles(selectedRole);
  function openDestination(){
    const id=location.hash.slice(1),selected=id.startsWith("role-")&&byRole.get(id.slice(5));
    if(selected){
      roleSearch.value="";filterRoles(selected);
      q("#role").scrollIntoView({block:"start",behavior:"instant"});
      q("#role-title").focus({preventScroll:true});return;
    }
    if((id==="role"||id==="role-fold")&&roleSearch.value){
      roleSearch.value="";filterRoles(selectedRole);
    }
    const target=document.getElementById(id);
    if(target&&id==="huawei-reference"){
      const chapter=target.closest(".story-entry");
      select(entries.indexOf(chapter),false);target.scrollIntoView({block:"start",behavior:"instant"});
      target.focus({preventScroll:true});return;
    }
    const fold=id==="research"?q("#research-fold"):target?.closest("details");
    if(fold)fold.open=true;
    const index=entries.findIndex(a=>a.id===id);if(index>=0)select(index,true);
  }
  openDestination();window.addEventListener("hashchange",openDestination);

  const travel=q("#travel-list");archive.travel.forEach(r=>{
    const el=node("div","travel-item");el.append(node("h3","",r.place),node("p","",r.detail),anchor("Record",r.url,"textlink"));travel.append(el);
  });

  function activityLink(value, sourceLabel) {
    const url=typeof value==="string"?value:value?.url;
    if(!url)return null;
    if(url==="#huawei-reference"&&document.getElementById("huawei-reference")){
      return {url,isPost:false,label:(typeof value==="object"&&value.title)||sourceLabel||"Huawei employment reference"};
    }
    let remote;
    try {remote=new URL(url);} catch {return null;}
    if(!["https:","http:"].includes(remote.protocol))return null;
    const host=remote.hostname.toLowerCase();
    const linkedin=host==="linkedin.com"||host.endsWith(".linkedin.com");
    const path=remote.pathname.toLowerCase();
    const isPost=linkedin&&/^\/(?:posts|feed\/update)\/[^/]+/.test(path);
    let label=(typeof value==="object"&&value.title)||sourceLabel;
    if(!label){
      if(isPost)label="LinkedIn post";
      else if(linkedin&&path.startsWith("/pulse/"))label="LinkedIn article";
      else if(linkedin&&/^\/in\/[^/]+\/recent-activity(?:\/|$)/.test(path))label="LinkedIn activity";
      else if(linkedin&&path.startsWith("/in/"))label="LinkedIn profile";
      else if(linkedin)label="LinkedIn page";
      else if(host==="lnkd.in")label="Shortened link";
      else if(host==="github.com")label="GitHub project";
      else if(host==="arxiv.org"||host==="doi.org")label="Research paper";
      else if(host==="jtzach.github.io")label="Project record";
      else label="Event source";
    }
    return {url:remote.href,isPost,label};
  }
  const activities=archive.events.map(record=>{
    const primary=activityLink(record.url,record.sourceLabel),post=activityLink(record.post);
    const links=[post,primary].filter((link,i,all)=>link&&all.findIndex(other=>other?.url===link.url)===i);
    return {record,links,hasPost:links.some(link=>link.isPost)};
  });
  const searchActivities=q("#event-search"), sourceFilter=q("#event-filter"),
    activityList=q("#event-list"), activityCount=q("#event-count");
  function renderActivities(){
    const words=searchActivities.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    const filter=sourceFilter.value;
    const selected=activities.filter(({record,hasPost})=>
      (filter!=="linkedin"||hasPost)&&(filter!=="role"||byRole.has(record.role))&&words.every(word=>corpus(record).includes(word)));
    const allCount=activities.length,linkedCount=activities.filter(a=>a.hasPost).length;
    activityCount.textContent=words.length||filter
      ? selected.length+" of "+allCount+" activities"
      : allCount+" activities · "+linkedCount+" with a LinkedIn post";
    const fragment=document.createDocumentFragment();
    selected.forEach(({record,links})=>{
      const row=node("article","record activity-record"),body=node("div","activity-body");
      const when=node("div","activity-when");
      when.append(node("span","k",record.date));
      if(record.photo){
        const view=node("a","activity-photo");view.href="assets/"+record.photo;
        view.target="_blank";view.rel="noopener";view.setAttribute("aria-label","Open full photo — "+record.title);
        const picture=node("img");picture.src="assets/thumbs/"+record.photo;
        picture.alt=record.photoAlt||record.title;picture.loading="lazy";
        view.append(picture);when.append(view);row.classList.add("illustrated");
      }
      row.append(when);
      const heading=node("h3","",record.title);
      body.append(heading,node("p","activity-place",record.place),node("p","activity-detail",record.detail));
      const refs=node("div","itemlinks");
      const matchedRole=byRole.get(record.role);
      if(matchedRole){
        const fit=anchor("Role fit",roleHash(matchedRole.id),"activity-fit");
        fit.setAttribute("aria-label","Role fit — "+matchedRole.title);refs.append(fit);
      }
      links.forEach(({label,url})=>{
        const link=anchor(label,url);link.setAttribute("aria-label",label+" — "+record.title);refs.append(link);
      });
      row.append(body,refs);fragment.append(row);
    });
    if(!selected.length)fragment.append(node("p","empty","No matching activities. Try a different keyword or source."));
    activityList.replaceChildren(fragment);
  }
  searchActivities.addEventListener("input",renderActivities);sourceFilter.addEventListener("change",renderActivities);
  renderActivities();

  const labels=[[/NOEM/i,"noem"],[/Securing the Control/i,"arcadi"],[/Aristotelian/,"virtue"],[/Erdős Problem|Certified Geometry|Open Problems Solved/,"math"],[/Greek Rhyme/,"rhyme"],[/Retrofit Prediction/,"retrofit"],[/SIXT/,"sixt"],[/MATSim/,"matsim"],[/Air Passengers/,"air"],[/GBFSBench/,"bikeshare"],[/Multi-Agent Path/,"mapf"],[/LLM-PDM|Guided Persona/,"mobility"],[/CondRoute/,"condroute"],[/Management Analysis/,"management"]];
  const category=q("#work-filter");
  [...new Set(archive.works.map(r=>r.category))].forEach(s=>{const o=node("option","",s);o.value=s;category.append(o)});
  function listWorks(){
    const filter=q("#work-search"), list=q("#works-list"), more=q("#work-more"), count=q("#work-count");
    let limit=5;
    function render(){
      const term=filter.value.toLocaleLowerCase().trim(), area=category.value;
      const matches=archive.works.filter(r=>(!area||r.category===area)&&term.split(/\s+/).every(t=>corpus(r).includes(t)));
      count.textContent=matches.length+" works and projects";
      list.replaceChildren();if(!matches.length)list.append(node("p","empty","No matches. Try another keyword."));
      matches.slice(0,limit).forEach(r=>{
        const row=node("article","record"), detail=node("div");
        row.append(node("span","k",r.meta));
        detail.append(node("h4","",r.title),node("p","",r.detail));row.append(detail);
        const links=node("div","itemlinks");
        links.append(anchor(/linkedin\.com/i.test(r.url)?"LinkedIn post":"Source",r.url));
        const id=labels.find(([pattern])=>pattern.test(r.title))?.[1];
        if(id && (window.INTERVIEW_LAB_IDS||[]).includes(id))links.append(labButton(id,"Try demo"));
        if(r.demo)links.append(anchor("Project demo",r.demo));
        for(const extra of (r.links||[]))if(extra.url!==r.demo&&extra.url!==r.url)links.append(anchor(extra.title,extra.url));
        row.append(links);list.append(row);
      });
      more.hidden=limit>=matches.length;
    }
    more.addEventListener("click",()=>{limit+=8;render()});
    filter.addEventListener("input",()=>{limit=5;render()});
    category.addEventListener("change",()=>{limit=5;render()});render();
  }listWorks();
})();
