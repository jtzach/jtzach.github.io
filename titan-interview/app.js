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
  const labButton = (id, label) => {
    const a=anchor(label,"?demo="+id+"#demos","demo-link");
    a.addEventListener("click", e => {
      if (typeof window.openInterviewLab !== "function" || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); history.replaceState(null,"",a.href); window.openInterviewLab(id);
      q("#demos").scrollIntoView(); q("#demos-title").setAttribute("tabindex","-1"); q("#demos-title").focus({preventScroll:true});
    });
    return a;
  };

  q(".hero-figure img").alt="Ioannis points to a geometry construction while colleagues follow his talk in Munich.";
  q("#hero-caption").textContent="Presenting geometric reasoning research at Huawei, Munich";
  let active=0, elapsed=0, began=0, tick=0;
  const nav=q("#chapter-nav");
  chapters.forEach((c,i) => {
    const b=node("button");b.type="button";b.append(node("span","",stamp(c.start)),document.createTextNode(c.nav));
    b.addEventListener("click",()=>select(i,true));nav.append(b);
  });
  function draw(){
    const c=chapters[active];
    [...nav.children].forEach((b,i)=>b.setAttribute("aria-current",String(i===active)));
    const wrap=q("#chapter");wrap.replaceChildren();
    const media=node("div","chapter-media");
    if(c.photo){
      const im=node("img",["imc-first-prize.jpg","warehouse.jpg","sixt-stage.jpg"].includes(c.photo)?"contain":"");
      im.src="assets/"+c.photo;im.alt=c.alt; media.append(im);
      if(c.lab==="sixt"){
        media.classList.add("photo-pair");const portrait=node("img","sixt-portrait");portrait.src="assets/sixt-portrait.jpg";portrait.alt="Ioannis at the SIXT Academy during the hackathon";media.append(portrait);
      }
    }else{
      const flow=node("div","diagram");["Stock records","Reorder rules","Cited alert","Planner approval"].forEach((s,i)=>{if(i) flow.append(node("i","","›"));flow.append(node("span","",s))});media.append(flow);
    }
    const copy=node("div","chapter-copy");
    copy.append(node("div","chapter-meta",stamp(c.start)+" – "+stamp(c.end)+(c.cap?"  /  "+c.cap:"")),node("h3","",c.title),node("p","",c.body));
    const links=node("div","source-row");if(c.lab) links.append(labButton(c.lab,"Try this demo"));
    c.links.forEach(([label,url])=>links.append(anchor(label,url)));copy.append(links);
    const notes=window.INTERVIEW_NOTES?.[active];
    if(notes?.length){
      const box=node("details","notes");box.append(node("summary","","Speaker notes"));
      for(const line of notes)box.append(node("p","",line));copy.append(box);
    }
    wrap.append(media,copy);
    q("#prev").disabled=active===0;q("#next").disabled=active===chapters.length-1;
    const current=nav.children[active];
    if(current && nav.scrollWidth>nav.clientWidth)nav.scrollLeft=Math.max(0,current.offsetLeft-nav.firstElementChild.offsetLeft-nav.clientWidth/3);
  }
  function select(index,seek){
    if(index<0||index>=chapters.length)return;
    active=index;if(seek&&tick){elapsed=chapters[index].start;began=Date.now()-elapsed*1000;clockface();}draw();
  }
  function clockface(){q("#clock").textContent=stamp(elapsed);}
  function pause(){clearInterval(tick);tick=0;q("#pace").textContent=elapsed>=900?"Start again":elapsed?"Resume":"Start timer";}
  q("#pace").addEventListener("click",()=>{
    if(tick){pause();return}
    if(elapsed>=900){elapsed=0;select(0,false)}
    if(elapsed<chapters[active].start||elapsed>=chapters[active].end)elapsed=chapters[active].start;
    began=Date.now()-elapsed*1000;clockface();q("#pace").textContent="Pause";
    tick=setInterval(()=>{elapsed=Math.min(900,Math.floor((Date.now()-began)/1000));clockface();
      const index=chapters.findIndex(c=>elapsed>=c.start&&elapsed<c.end);if(index>=0&&index!==active)select(index,false);if(elapsed>=900)pause();},240);
  });
  q("#reset").addEventListener("click",()=>{elapsed=0;pause();clockface();select(0,false);});
  q("#prev").addEventListener("click",()=>select(active-1,true));q("#next").addEventListener("click",()=>select(active+1,true));draw();
  q(".intro .primary").addEventListener("click",()=>{if(!tick){elapsed=0;select(0,false);q("#pace").click();}});

  const corpus=x=>JSON.stringify(x).toLocaleLowerCase();
  function role(){
    const root=q("#requirements");root.replaceChildren();
    const term=q("#role-search").value.toLocaleLowerCase().trim();
    const rows=window.INTERVIEW_ROLE.filter(r=>term.split(/\s+/).every(t=>corpus(r).includes(t)));
    q("#role-count").textContent=rows.length+" topics";
    if(!rows.length)root.append(node("p","empty","No matching topic. Try a tool, a qualification, or a responsibility."));
    for(const group of new Set(rows.map(r=>r.group))){
      const block=node("div","rolegroup");block.append(node("h3","",group));
      for(const row of rows.filter(r=>r.group===group)){
        const d=node("details");d.open=!!term;d.append(node("summary","",row.title));
        const content=node("div","role-content");
        for(const [h,body] of [["Experience",row.record],[row.title.includes("eligibility")?"For the interview":"At TITAN",row.design]]){
          const part=node("div");part.append(node("h4","",h),node("p","",body));
          if(h==="Experience")part.append(anchor(row.source[0],row.source[1],"textlink"));content.append(part);
        }
        d.append(content);block.append(d);
      }
      root.append(block);
    }
  }q("#role-search").addEventListener("input",role);role();

  const travel=q("#travel-list");archive.travel.forEach(r=>{
    const el=node("div","travel-item");el.append(node("h3","",r.place),node("p","",r.detail),anchor("Record",r.url,"textlink"));travel.append(el);
  });
  const labels=[[/NOEM/i,"noem"],[/Securing the Control/i,"arcadi"],[/Aristotelian/,"virtue"],[/Erdős Problem|Certified Geometry|Open Problems Solved/,"math"],[/Greek Rhyme/,"rhyme"],[/Retrofit Prediction/,"retrofit"],[/SIXT/,"sixt"],[/MATSim/,"matsim"],[/Air Passengers/,"air"],[/GBFSBench/,"bikeshare"],[/Multi-Agent Path/,"mapf"],[/LLM-PDM|Guided Persona/,"mobility"],[/CondRoute/,"condroute"],[/Management Analysis/,"management"]];
  const category=q("#work-filter");
  [...new Set(archive.works.map(r=>r.category))].forEach(s=>{const o=node("option","",s);o.value=s;category.append(o)});
  function listing(type){
    const isWork=type==="work", rows=isWork?archive.works:archive.events, filter=q("#"+type+"-search"), list=q(isWork?"#works-list":"#event-list");
    const more=q("#"+type+"-more"), count=q("#"+type+"-count");
    let limit=5;
    function render(){
      const term=filter.value.toLocaleLowerCase().trim(), area=isWork?category.value:"";
      const matches=rows.filter(r=>(!area||r.category===area)&&term.split(/\s+/).every(t=>corpus(r).includes(t)));
      count.textContent=matches.length+(isWork?" works and projects":" events and posts");
      list.replaceChildren();if(!matches.length)list.append(node("p","empty","No matches. Try another keyword."));
      matches.slice(0,limit).forEach(r=>{
        const row=node("article","record"), detail=node("div");
        row.append(node("span","k",isWork?r.meta:r.date));
        detail.append(node("h4","",r.title),node("p","",(isWork?"":r.place+" · ")+r.detail));row.append(detail);
        const links=node("div","itemlinks");
        links.append(anchor(/linkedin\.com/i.test(r.url)?"LinkedIn post":"Source",r.url));
        if(isWork){
          const id=labels.find(([pattern])=>pattern.test(r.title))?.[1];
          if(id && (window.INTERVIEW_LAB_IDS||[]).includes(id))links.append(labButton(id,"Try demo"));
          if(r.demo)links.append(anchor("Project demo",r.demo));
          for(const extra of (r.links||[]))if(extra.url!==r.demo&&extra.url!==r.url)links.append(anchor(extra.title,extra.url));
        }row.append(links);list.append(row);
      });
      more.hidden=limit>=matches.length;
    }
    more.addEventListener("click",()=>{limit+=8;render()});
    filter.addEventListener("input",()=>{limit=5;render()});
    if(isWork)category.addEventListener("change",()=>{limit=5;render()});render();
  }listing("work");listing("event");
})();
