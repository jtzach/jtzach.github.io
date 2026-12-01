(() => {
  "use strict";

  const github = "https://github.com/jtzach/";
  const pages = "https://jtzach.github.io/";
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  function button(text, action, primary = false) {
    const control = el("button", primary ? "lab-primary" : "", text);
    control.type = "button";
    control.addEventListener("click", action);
    return control;
  }
  function selectField(parent, title, choices, onChange) {
    const label = el("label", "lab-control", title);
    const select = el("select");
    select.setAttribute("aria-label",title);
    for (const [value, name] of choices) select.add(new Option(name, value));
    label.append(select);
    parent.append(label);
    select.addEventListener("change", () => onChange(select.value));
    return select;
  }
  function slider(parent, title, min, max, initial, step, update, format = String) {
    const label = el("label", "lab-control");
    const caption = el("span");
    const input = el("input", "lab-range");
    Object.assign(input,{type:"range",min,max,step,value:initial});
    const render = () => {
      caption.textContent = title + " · " + format(Number(input.value));
      input.setAttribute("aria-valuetext", format(Number(input.value)));
      update(Number(input.value));
    };
    input.addEventListener("input",render);
    label.append(caption,input);
    parent.append(label);
    render();
    return input;
  }
  function readout(parent) {
    const box = el("div", "lab-readout");
    const title = el("strong"), message = el("p");
    box.setAttribute("aria-live","polite");
    box.append(title,message);
    parent.append(box);
    return (heading, detail) => { title.textContent = heading; message.textContent = detail; };
  }
  function columns(parent) {
    const wrap = el("div","lab-two");
    const figure = el("div"), fields = el("div","lab-fields");
    wrap.append(figure,fields);
    parent.append(wrap);
    return [figure,fields];
  }
  function note(parent, text) { parent.append(el("p","lab-note",text)); }
  function ledger(parent, caption, headings, rows) {
    const table = el("table","lab-ledger");
    table.append(el("caption","",caption));
    const head = table.createTHead().insertRow();
    for (const name of headings) {
      const th = el("th","",name); th.scope="col"; head.append(th);
    }
    const body=table.createTBody();
    for (const row of rows) {
      const line=body.insertRow();
      for (const item of row) line.insertCell().textContent=item;
    }
    parent.append(table);
    return body;
  }
  function bars(parent, rows, max = 1, format = n => n.toFixed(3)) {
    const chart = el("div","lab-bars");
    rows.forEach(([label,value],index) => {
      const line = el("div");
      const legend = el("div","lab-bar-label");
      legend.append(el("span","",label),el("b","",format(value)));
      const track = el("div",index === rows.length-1 ? "lab-track b" : "lab-track");
      track.setAttribute("aria-hidden","true");
      const fill=el("span"); fill.style.width=(100*value/max)+"%"; track.append(fill);
      line.append(legend,track); chart.append(line);
    });
    parent.replaceChildren(chart);
  }

  function mapf(parent) {
    const [figure,fields] = columns(parent);
    const board = el("div","lab-board");
    board.setAttribute("role","img");
    figure.append(board,el("p","lab-legend","A travels east and B travels south. Dashed rings mark their destinations."));
    const cells = [];
    for (let y=0;y<5;y++) {
      for (let x=0;x<7;x++) {
        const cell=el("div","lab-cell"+((x===3 || y===2) ? " pass" : ""));
        if ((x===5 && y===2) || (x===3 && y===4)) {
          const second=y===4;
          cell.append(el("span",second ? "lab-goal b" : "lab-goal",second ? "B" : "A"));
        }
        cells.push(cell); board.append(cell);
      }
    }
    const routeA=[15,16,17,18,19], routeB=[3,10,17,24,31];
    const nodeAt = (path,t) => path[Math.min(t,path.length-1)];
    function safe(a,b) {
      for (let t=0;t<Math.max(a.length,b.length);t++) {
        if (nodeAt(a,t)===nodeAt(b,t)) return false;
        if (t && nodeAt(a,t)===nodeAt(b,t-1) && nodeAt(b,t)===nodeAt(a,t-1)) return false;
      }
      return true;
    }
    let paths, tick=0, timer=0;
    function schedule(first) {
      const others = first==="A" ? routeB : routeA;
      const priority = first==="A" ? routeA : routeB;
      for (let delay=0;delay<=priority.length;delay++) {
        const yielding = Array(delay).fill(others[0]).concat(others);
        if (safe(priority,yielding)) return first==="A" ? [priority,yielding] : [yielding,priority];
      }
      throw new Error("No conflict-free schedule for the crossing");
    }
    const priority = selectField(fields,"First robot through the crossing",[["A","Robot A"],["B","Robot B"]],() => {
      stop(); paths=schedule(priority.value); tick=0; draw();
    });
    const control=el("div","lab-controls");
    const play=button("Play",() => {
      if (timer) { stop(); draw(); return; }
      if (tick===end()) tick=0;
      timer=window.setInterval(() => { tick++; if(tick===end()) stop(); draw(); },700);
      draw();
    },true);
    const back=button("Back",() => { stop(); tick=Math.max(0,tick-1); draw(); });
    const next=button("Next step",() => { stop(); tick=Math.min(end(),tick+1); draw(); });
    control.append(play,back,next); fields.append(control);
    const result=readout(fields);
    function end() { return Math.max(paths[0].length,paths[1].length)-1; }
    function stop() { if (timer) window.clearInterval(timer); timer=0; }
    function draw() {
      board.querySelectorAll(".lab-robot").forEach(robot => robot.remove());
      const pos=paths.map(path=>nodeAt(path,tick));
      ["A","B"].forEach((name,i) => cells[pos[i]].append(el("span",i ? "lab-robot b" : "lab-robot",name)));
      const location=cell => String.fromCharCode(65+cell%7)+(Math.floor(cell/7)+1);
      const summary="A occupies "+location(pos[0])+" and B occupies "+location(pos[1])+".";
      board.setAttribute("aria-label","Warehouse crossing. "+summary);
      const yielding = priority.value==="A" ? "B" : "A";
      const action=tick===0 ? "Both robots are ready." : tick===1 ? "Robot "+yielding+" waits one step." : tick===end() ? "Both robots have arrived." : "The crossing is clear for the scheduled movement.";
      result("Step "+tick+" of "+end(),action+" "+summary);
      back.disabled=tick===0; next.disabled=tick===end(); play.textContent=timer ? "Pause" : tick===end() ? "Replay" : "Play";
    }
    paths=schedule("A"); draw();
    note(parent,"In the research benchmark, longest-route-first solved 399 of 440 larger cases and Luna’s conflict ordering solved 375. Across the 359 cases both solved, Luna saved 8.25 travel or waiting steps on average.");
    return stop;
  }

  function retrofit(parent) {
    const [chart,fields]=columns(parent);
    const measures={
      occurrence:{
        name:"Does a retrofit occur?", rows:[["CatBoost",.997],["LLM embeddings + logistic regression",.982],["Direct LLM prompting",.500]],
        title:"Predicting a retrofit visit", detail:"ROC-AUC measures how well the scores rank vehicles. A score of 0.500 is consistent with chance ranking."
      },
      package:{
        name:"Which retrofit package?", rows:[["AutoGluon ensemble",.654],["Stacked model with LLM features",.626],["Direct LLM prompting",.018]],
        title:"Choosing among 15 retrofit types", detail:"Weighted F1 balances precision and recall across retrofit types, weighting each by its frequency."
      }
    };
    const select=selectField(fields,"Planning question",Object.entries(measures).map(([k,v])=>[k,v.name]),update);
    const result=readout(fields);
    function update(key) {
      const set=measures[key];
      bars(chart,set.rows);
      result(set.title,set.detail);
    }
    update(select.value);
    note(parent,"Source tables 5 and 6 report held-out results. The study linked 284,271 prototype registrations with 48,716 cleaned retrofit visits.");
  }

  function arcadi(parent) {
    const [figure,fields]=columns(parent);
    const available=ledger(figure,"Example maintenance assistant",["User request","Required permission"],[
      ["Read an approved work order","Read access"],["Reserve a service slot","Planner approval"]
    ]);
    const action=selectField(fields,"Action",[["read","Read approved work order"],["reserve","Reserve service slot"]],update);
    const authority=selectField(fields,"Permission granted",[["reader","Read access"],["planner","Read access and planner approval"]],update);
    const result=readout(fields);
    function update() {
      const write=action.value==="reserve";
      const allowed=!write || authority.value==="planner";
      [...available.rows].forEach((r,i)=>{ r.style.background=i===Number(write) ? "#d7edeb" : ""; });
      result(allowed ? "Allow the requested action" : "Request planner approval",
        allowed ? (write ? "The reservation is within the approved plan. The decision can be logged against the work order." : "The assistant can read the approved work order using its existing permission.") :
        "Reading the work order is permitted. Reserving a slot requires a separate approval.");
    }
    update();
    note(parent,"The DIMVA study compared five agent architectures across 11 scenarios. One benign booking exposed a cost of strict controls: a permitted task could remain unfinished.");
  }

  function sixt(parent) {
    const [figure,fields]=columns(parent);
    const mode=selectField(fields,"Worked rule",[["stock","Spare-part replenishment"],["finance","Refund and exchange rates"]],render);
    const form=el("div","lab-fields"); fields.append(form);
    function render() {
      figure.replaceChildren(); form.replaceChildren();
      if(mode.value==="stock") {
        const entries=ledger(figure,"Movements posted before the cut-off",["Entry","Units"],
          [["Opening balance","50"],["Receipt","+20"],["Issue","−35"],["Returned to stock","+5"]]);
        const controls=el("div"); form.append(controls); const show=readout(form);
        slider(controls,"Issued units",25,50,35,1,issued=>{
          entries.rows[2].cells[1].textContent="−"+issued;
          const stock=75-issued, order=stock<40 ? 70-stock : 0;
          show("Reorder "+order+" units","Closing stock is "+stock+". Place an order only below 40 units, then replenish to 70.");
        });
      } else {
        const entries=ledger(figure,"One order billed in US dollars",["Entry","US dollars"],
          [["Two units at $50","100.00"],["Line and order discounts","−15.00"],["Approved refund","−10.00"]]);
        const controls=el("div"); form.append(controls); const show=readout(form);
        slider(controls,"Refund amount",0,30,10,1,refund=>{
          entries.rows[2].cells[1].textContent="−"+refund.toFixed(2);
          const cents=7650-refund*92;
          show("Net revenue €"+(cents/100).toFixed(2),"The discounted order converts to €76.50 at 0.90 EUR/USD. The refund uses its own rate of 0.92 EUR/USD.");
        },n=>"$"+n.toFixed(2));
      }
    }
    render();
    note(parent,"Each challenge stage provided 25 linked tables and 200 business questions. Both adjustable examples use the public teaching rules.");
  }

  function math(parent) {
    const [figure,fields]=columns(parent);
    const canvas=el("canvas","lab-plot");
    // At 100 samples per unit the plot has equal scales in both dimensions.
    canvas.width=400; canvas.height=250;
    canvas.setAttribute("role","img");
    canvas.setAttribute("aria-label","Area inside the unit lemniscate of a quadratic polynomial");
    figure.append(canvas,el("p","lab-legend","Dots mark the two roots. The shaded region contains points where the polynomial has magnitude below one."));
    const ctx=canvas.getContext("2d");
    const field=el("div"); fields.append(field);
    const show=readout(fields);
    slider(field,"Root distance from zero",0,1.5,.75,.05,a=>{
      let inside=0;
      const step=.01;
      const img=ctx ? ctx.createImageData(400,250) : null;
      for (let py=0;py<250;py++) {
        const y=(124.5-py)*step;
        for (let px=0;px<400;px++) {
          const x=(px-199.5)*step;
          const real=x*x-y*y-a*a, imaginary=2*x*y;
          const covered=real*real+imaginary*imaginary<1;
          if (covered) inside++;
          if (img) {
            const idx=4*(py*400+px);
            img.data[idx]=covered ? 73 : 250; img.data[idx+1]=covered ? 160 : 252;
            img.data[idx+2]=covered ? 153 : 251; img.data[idx+3]=255;
          }
        }
      }
      if (img) {
        ctx.putImageData(img,0,0);
        ctx.strokeStyle="#779598"; ctx.lineWidth=.8;
        ctx.beginPath(); ctx.moveTo(.5,125); ctx.lineTo(400,125); ctx.moveTo(200,.5); ctx.lineTo(200,250); ctx.stroke();
        ctx.fillStyle="#65361d";
        [-a,a].forEach(root=>{ ctx.beginPath(); ctx.arc(200+100*root,125,4,0,Math.PI*2); ctx.fill(); });
      }
      const area=inside*step*step;
      show("Estimated area "+area.toFixed(3)+" square units","The grid samples |z² − a²| < 1 with a = "+a.toFixed(2)+". At a = 0, the exact area is π.");
    },n=>n.toFixed(2));
    note(parent,"Ioannis’s preprint proposes a proof of the vanishing-area part of Erdős problem 1040. This numerical picture illustrates one polynomial family. The general claim requires the argument in the preprint.");
  }

  function noem(parent) {
    const [figure,fields]=columns(parent);
    const examples=[
      ["hotel","Find a hotel, then book a taxi there.",["hotel.search","taxi.book"]],
      ["dinner","Find a restaurant and book a table.",["restaurant.search","restaurant.reserve"]],
      ["train","Find a train to Cambridge.",["train.search"]]
    ];
    const select=selectField(fields,"Example request",examples.map(([k,label])=>[k,label]),update);
    const show=readout(fields);
    function update(key) {
      const example=examples.find(v=>v[0]===key);
      figure.replaceChildren();
      ledger(figure,"Illustrative action vocabulary",["Step","Action label"],example[2].map((s,i)=>[i+1,s]));
      show(example[2].length+" recognized "+(example[2].length===1 ? "intent" : "intents"),"A restricted action vocabulary connects the user’s words to operations the application supports.");
    }
    update(select.value);
    note(parent,"These mappings are predefined for the interview. NOEM³A retrieves relevant entries from an intent ontology and uses them to guide a compact language model on multi-intent requests.");
  }

  function bikeshare(parent) {
    const [figure,fields]=columns(parent);
    const stations=[["North gate",0,8],["Market",4,0],["Library",3,5]];
    const select=selectField(fields,"Rider needs to",[["hire","Pick up a bike"],["dock","Return a bike"]],update);
    const show=readout(fields);
    function update(key) {
      figure.replaceChildren();
      const table=ledger(figure,"Illustrative station snapshot",["Station","Bikes","Docks"],stations);
      const index=key==="hire" ? 1 : 2;
      const available=stations.filter(station=>station[index]>0);
      [...table.rows].forEach((row,i)=>row.style.background=stations[i][index]>0 ? "#daece8" : "");
      show(available.length+" available stations",available.map(s=>s[0]).join(" and ")+" have "+(key==="hire" ? "bikes to collect." : "free docks for returns."));
    }
    update(select.value);
    note(parent,"GBFSBench v1.1 contains 290 tasks on feed semantics, snapshot retrieval and executable synthesis. This three-station snapshot uses invented counts.");
  }

  function rhyme(parent) {
    const [chart,fields]=columns(parent);
    const data={compact:[63.50,64.17,56.67], examples:[67.50,67.83,53.33], feedback:[67.50,67.67,80.50]};
    const select=selectField(fields,"Prompt condition",[["compact","Compact instructions"],["examples","Add 15 examples"],["feedback","Add repaired verifier feedback"]],update);
    const show=readout(fields);
    function update(key) {
      bars(chart,["Astra","Sol","Luna"].map((name,i)=>[name,data[key][i]]),100, n=>n.toFixed(2)+"%");
      show("Agreement with automatic reference labels","Each percentage covers 600 predictions for that configuration. Agreement requires the stress class and entire feature set to match.");
    }
    update(select.value);
    note(parent,"The source reports three serving configurations in its original Codex cohort. Human judgments of rhyme quality were outside this measurement.");
  }

  function air(parent) {
    const [chart,fields]=columns(parent);
    const select=selectField(fields,"Evaluation task",[["mid","German travel survey"],["munich","Munich Airport access"]],update);
    const show=readout(fields);
    function update(key) {
      const mid=key==="mid";
      bars(chart,mid ? [["GPT-4.1 with the national rates",2.95],["Repeat the overall rates",4.16]] :
          [["GPT-4.1",3.77],["Repeat the overall rates",2.67]],6,n=>n.toFixed(2)+" pp");
      show("Mean absolute error in percentage points",mid ? "With an overall-rate hint, the model’s averaged group estimates were closer to the observed survey rates. Lower error is better." :
           "For the airport groups, the informed baseline was closer to the observed shares. Lower error is better.");
    }
    update(select.value);
    note(parent,"The public repository reports aggregate groups. The national tasks cover mode co-use on air journeys, while the Munich task covers reported airport-access categories.");
  }

  function mobility(parent) {
    const [figure,fields]=columns(parent);
    ledger(figure,"Illustrative group of 100 commuters",["Measure","Share"],[["Observed rail use","30%"],["Overall-rate baseline","24%"]]);
    const form=el("div"); fields.append(form);
    const show=readout(fields);
    slider(form,"Predicted rail share",0,100,35,1,predicted=>{
      const error=Math.abs(predicted-30);
      show("Model error "+error+" percentage "+(error===1?"point":"points"),"Repeating the overall rate gives 6 points of error. The group estimate "+(error<6 ? "improves on" : error>6 ? "scores worse than" : "matches")+" that baseline.");
    },n=>n+"%");
    note(parent,"The LLM-PDM replication package includes persona prompts and evaluation scripts for national mobility survey data. These adjustable percentages are illustrative.");
  }

  function matsim(parent) {
    const [figure,fields]=columns(parent);
    const sets={
      cold:["Structured scenario inputs","Predict the aggregate curve","The report found plausible directions but biased forecasts."],
      warm:["Scenario inputs and iterations 0–10","Continue through iteration 100","The warm-start model tracked final score, passenger-kilometre and trip-distance endpoints closely."],
      persist:["The observed value at iteration 10","Repeat that value at iterations 11–100","This baseline had lower mean absolute error across the continuation horizon."]
    };
    const select=selectField(fields,"Forecast method",[["cold","Cold start"],["warm","Warm start"],["persist","Persistence baseline"]],update);
    const show=readout(fields);
    function update(key) {
      const [input,task,result]=sets[key];
      figure.replaceChildren(); ledger(figure,"Munich 5% benchmark",["Stage","Information"],[["Available input",input],["Forecast task",task]]);
      show("Reported finding",result);
    }
    update(select.value);
    note(parent,"The benchmark compares aggregate outputs for one Munich scenario. Each option shows the inputs that the method was allowed to see.");
  }

  function virtue(parent) {
    const [figure,fields]=columns(parent);
    const select=selectField(fields,"Which response would you rank first?",[
      ["tell","Explain a scheduling error openly"],["fair","Apply the same correction rule to everyone"],["pause","Pause and ask the affected team for context"]
    ],update);
    const show=readout(fields);
    function update(key) {
      const entries={
        tell:["Truthfulness","This option emphasizes disclosing what went wrong."],
        fair:["Justice","This option emphasizes consistent treatment across teams."],
        pause:["Practical wisdom","This option emphasizes judgment informed by circumstances."]
      };
      const [theme,reason]=entries[key];
      figure.replaceChildren();
      figure.append(el("p","lab-readout","A shift-planning mistake has given one team an extra weekend assignment. Which response deserves the highest priority?"));
      show(theme,reason);
    }
    update(select.value);
    note(parent,"This invented dilemma illustrates ranking priorities. The original VirtueMap demonstrator uses seven research dilemmas and full five-response rankings to compute a profile.");
  }

  function management(parent) {
    const [figure,fields]=columns(parent);
    const base=pages+"iatriko-athinon-management/";
    const files={
      ownership:["Ownership and subsidiaries","subsidiaries.html","Follow a hospital group’s ownership links to entity-level information and source pages."],
      management:["Organization and management","organization.html","Explore how managerial roles and reporting relationships are represented."],
      references:["Research and sources","research.html","Trace findings to the material used in the management case study."]
    };
    const select=selectField(fields,"Evidence to explore",Object.entries(files).map(([k,v])=>[k,v[0]]),update);
    const out=el("div","lab-readout");
    figure.append(out);
    function update(key) {
      const [name,path,detail]=files[key];
      out.replaceChildren(el("strong","",name),el("p","",detail));
      const nav=el("div","lab-links"), a=el("a","","Open this case-study view");
      a.href=base+path; nav.append(a); out.append(nav);
    }
    update(select.value);
    note(parent,"The Athens MBA project presents a source-linked management analysis of Athens Medical Group. The original interactive exhibit is in Greek.");
  }

  function condroute(parent) {
    const [figure,fields]=columns(parent);
    const plans=[
      ["Lowest-cost reference",["v0","v13","v5","v15","v14","v12"],46.198],
      ["First alternative",["v0","v13","v5","v15","v16","v12"],52.641],
      ["Second alternative",["v0","v6","v17","v10","v16","v12"],53.982]
    ];
    const select=selectField(fields,"Route to inspect",plans.map((p,i)=>[i,p[0]]),update);
    const show=readout(fields);
    function update(k) {
      const [name,nodes,cost]=plans[Number(k)];
      figure.replaceChildren();
      const block=el("div","lab-readout");
      block.append(el("strong","",name),el("p","",nodes.join(" → "))); figure.append(block);
      show("Route cost "+cost.toFixed(3),"The reference traveler cycles and excludes roads marked as blocked or containing potholes. "+
        (Number(k)===0 ? "This is the benchmark’s lowest-cost feasible route." : "This alternative adds "+(cost-plans[0][2]).toFixed(3)+" cost units."));
    }
    update(select.value);
    note(parent,"These routes come from Map 01, persona P01, in the public CondRouteBench v2 supplement. Values are rounded for display.");
  }

  function logic(parent) {
    const [figure,fields]=columns(parent);
    const events={
      complete:["inspect","approve","release"],
      pending:["inspect","review","review"],
      early:["release","inspect","approve"]
    };
    const sel=selectField(fields,"Action sequence",[["complete","Inspection, approval, release"],["pending","Inspection, review, review"],["early","Release, inspection, approval"]],update);
    const show=readout(fields);
    function update(k) {
      const seq=events[k]; figure.replaceChildren();
      ledger(figure,"Illustrative finite trace",["Step","Event"],seq.map((s,i)=>[i+1,s]));
      const i=seq.indexOf("release"), j=seq.indexOf("approve");
      const good=i<0 || (j>=0 && j<i);
      show(good ? "The trace respects the rule" : "The trace breaks the rule",
        "Rule: a release requires an earlier approval. "+(i<0 ? "No release occurs in this trace." : good ? "The approval occurs first." : "The release occurs first."));
    }
    update(sel.value);
    note(parent,"Natural-language specifications can be checked against event sequences. This small, deterministic illustration accompanies the NL2LTL repository.");
  }

  function puzzle(parent) {
    const [figure,fields]=columns(parent);
    const states=[false,false,false,false];
    const strip=el("div","lab-lamps");
    const lamps=states.map((_,i)=>el("span","",String(i+1)));
    strip.append(...lamps); figure.append(strip);
    figure.append(el("p","lab-legend","A filled circle indicates a lit lamp. Each move toggles two neighbors."));
    const controls=el("div","lab-controls"); fields.append(controls);
    const show=readout(fields);
    for(let i=0;i<3;i++) controls.append(button("Toggle "+(i+1)+" + "+(i+2),()=>{ states[i]=!states[i]; states[i+1]=!states[i+1]; draw(); }));
    controls.append(button("Reset",()=>{ states.fill(false); draw(); }));
    function draw() {
      lamps.forEach((lamp,i)=>{ lamp.dataset.on=String(states[i]); lamp.setAttribute("aria-label","Lamp "+(i+1)+(states[i]?" on":" off")); });
      const count=states.filter(Boolean).length;
      show(count+" lamps on","Can exactly one lamp be left on? Every move changes the number lit by zero or two, so its parity stays even.");
    }
    draw(); note(parent,"This original warm-up illustrates an Olympiad proof technique. Ioannis’s IMC 2026 Puzzle Arena has the full competition-style practice set.");
  }

  function mines(parent) {
    const [figure,fields]=columns(parent);
    const nearby=[0,1,2,3,5,6,7,8];
    const values=Array(9).fill(false);
    const board=el("div","lab-mines");
    const show=readout(fields);
    function draw() {
      board.replaceChildren();
      const count=nearby.filter(i=>values[i]).length;
      for (let i=0;i<9;i++) {
        if(i===4) { board.append(el("span","lab-clue",String(count))); continue; }
        const key=button(values[i] ? "Flag" : "·",()=>{values[i]=!values[i]; draw(); board.children[i].focus();});
        key.setAttribute("aria-label","Toggle flag at row "+(Math.floor(i/3)+1)+", column "+(i%3+1));
        key.setAttribute("aria-pressed",String(values[i])); board.append(key);
      }
      show("Center clue "+count,"Each flagged neighbor adds one to the center clue. Toggle a square to see how nearby information determines a clue.");
    }
    figure.append(board); values[2]=values[6]=true; draw();
    note(parent,"This local puzzle mechanic accompanies Ioannis’s earlier Minesweeper software project.");
  }

  const project = (id, name, title, type, intro, build, links) => ({id,name,title,type,intro,build,links});
  const appLabs = [
    project("mapf","BMW · Robot routing","Two robots, one crossing","Interactive planning example",
      "Choose which robot moves first, then watch the other yield at the intersection.",mapf,
      [["Research presentation",pages+"LLMs4MAPF/"],["Code and benchmark",github+"LLMs4MAPF"]]),
    project("retrofit","BMW · Prototype retrofits","Which model helps a retrofit planner?","Published benchmark data",
      "Switch the planning question to compare methods on two different prediction tasks.",retrofit,
      [["Research paper","https://arxiv.org/html/2606.15314v1"],["Forecast pipeline","https://github.com/aina-vila-pons/retrofit-forecast-pipeline"]]),
    project("arcadi","Huawei · Agent permissions","What can the assistant do?","Interactive policy example",
      "Select a work-order action and a permission. The example checks the requested action before it proceeds.",arcadi,
      [["ARCADI research code",github+"ARCADI"],["DIMVA program","https://www.dimva.org/dimva2026/"]]),
    project("sixt","SIXT · Enterprise data","From a ledger to a business decision","Adapted public teaching example",
      "Change one input and trace how the enterprise data agent’s answer changes.",sixt,
      [["Challenge brief","https://github.com/sixt-hackathon-2026/sixt-hackathon-2026/tree/main/Project_5"],["Worked examples","https://github.com/sixt-hackathon-2026/sixt-hackathon-2026/tree/main/Project_5/examples"]]),
    project("math","Erdős · Mathematical reasoning","How much area lies inside a lemniscate?","Numerical illustration",
      "Move the roots of a simple polynomial and watch its unit lemniscate change shape.",math,
      [["Erdős preprint","https://arxiv.org/abs/2609.06050"],["Erdős problem 1040","https://www.erdosproblems.com/1040"],["ACL survey on verifiable discovery","https://aclanthology.org/2026.bigpicture-main.2/"]]),
    project("noem","Huawei · NOEM³A","One request can contain several intents","Interactive concept example",
      "Choose a request to see how several actions can be identified in a single sentence.",noem,
      [["NOEM³A paper","https://arxiv.org/abs/2511.19780"]]),
    project("condroute","Transport · CondRoute","A route chosen for the traveler","Public benchmark data",
      "Compare three recorded routes for one cyclist, with the same origin and destination.",condroute,
      [["CondRoute supplement",github+"CondRoute"]]),
    project("bikeshare","Transport · BikeshareGPT","Where can I pick up or return a bike?","Interactive feed example",
      "Query a small station snapshot using a rule that changes with the rider’s goal.",bikeshare,
      [["BikeshareGPT and GBFSBench",github+"BikeshareGPT"]]),
    project("mobility","Transport · Mobility surveys","Does a persona improve the estimate?","Interactive evaluation example",
      "Compare a group-specific prediction with a fixed population baseline.",mobility,
      [["Replication code",github+"LLM-based-AI-surveys-MiD2017"],["Study","https://doi.org/10.26599/COMMTR.2026.9640004"]]),
    project("air","Transport · Airport access","Compare predicted travel shares","Public repository results",
      "Switch between national and airport groups to see how the observed baseline changes the conclusion.",air,
      [["Airport study and results",github+"air-passenger-LLM-PDM-study"]]),
    project("matsim","Transport · MATSim","How much information does a forecast receive?","Public benchmark comparison",
      "Compare the three forecast conditions used in a Munich transport simulation.",matsim,
      [["MATSim comparison",github+"MATSim-vs-GPT-Pro"]]),
    project("virtue","AI ethics · VirtueMap","Which value does a response emphasize?","Illustrative ethical dilemma",
      "Consider a scheduling decision and choose a priority.",virtue,
      [["Launch VirtueMap",pages+"Aristotle-Virtue-Map/"],["Research paper","https://arxiv.org/abs/2606.28683"]]),
    project("rhyme","Language · Greek rhyme","When does feedback change agreement?","Public numerical replay",
      "Change the prompt condition to compare three model configurations.",rhyme,
      [["Greek Rhyme Eval",github+"greek-rhyme-eval"]]),
    project("management","Management · Athens Medical Group","Trace a management finding to its evidence","Original interactive case study",
      "Choose a question to open the corresponding view in the Athens MBA project.",management,
      [["Explore the case study",pages+"iatriko-athinon-management/"],["Project repository",github+"iatriko-athinon-management"]]),
    project("logic","Software · Temporal logic","Check a rule against an event sequence","Interactive logic example",
      "Select an event trace and test whether a release followed an approval.",logic,
      [["NL2LTL repository",github+"NL2LTL"]]),
    project("puzzle","Mathematics · IMC Puzzle Arena","Can one lamp be left on?","Interactive mathematics warm-up",
      "Start with the lights off. Choose any neighboring pair to switch their states.",puzzle,
      [["Launch the IMC Puzzle Arena",pages+"Puzzle-Arena-IMC-2026/"],["Puzzle source",github+"Puzzle-Arena-IMC-2026"]]),
    project("mines","Software · Minesweeper","Build a Minesweeper clue","Interactive software example",
      "Flag neighbors of the center square to change the clue.",mines,
      [["Minesweeper project",github+"Minesweeper_Tzachristas_Ioannis_2022"]])
  ];

  function init() {
    const root=document.getElementById("lab-mount"); if (!root || root.dataset.ready) return;
    root.dataset.ready="true";
    const picker=el("div","lab-picker"), label=el("label","","Choose a project");
    const select=el("select"); select.id="interview-project-select"; label.htmlFor=select.id;
    const groups=["Interview cases","Further research and projects"].map(title=>{
      const group=el("optgroup"); group.label=title; select.append(group); return group;
    });
    appLabs.forEach((item,index)=>groups[index<5 ? 0 : 1].append(new Option(item.name,item.id)));
    const panel=el("article","lab-panel");
    panel.setAttribute("aria-labelledby","lab-project-title");
    picker.append(label,select); root.replaceChildren(picker,panel);
    let dispose, current;
    function show(id, writeUrl) {
      const info=appLabs.find(item=>item.id===id);
      if (!info) return false;
      if (current!==id) {
        if(dispose) dispose();
        const type=el("p","lab-type",info.type);
        const title=el("h3","",info.title); title.id="lab-project-title";
        const intro=el("p","lab-intro",info.intro);
        const content=el("div");
        const refs=el("div","lab-links");
        for(const [name,url] of info.links) { const a=el("a","",name); a.href=url; refs.append(a); }
        panel.replaceChildren(type,title,intro,content,refs);
        select.value=id;
        dispose=info.build(content); current=id;
      }
      if (writeUrl) {
        const url=new URL(location.href); url.searchParams.set("demo",id); url.hash="demos";
        try { history.replaceState(history.state,"",url); } catch { /* Offline file previews may disable history. */ }
      }
      return true;
    }
    select.addEventListener("change",()=>show(select.value,true));
    window.openInterviewLab=(id)=>{
      if(!show(id,true)) return false;
      (document.getElementById("demos")||root).scrollIntoView({block:"start"}); return true;
    };
    window.INTERVIEW_LAB_IDS=appLabs.map(item=>item.id);
    const restore=()=>{
      const id=new URL(location.href).searchParams.get("demo");
      if(!show(id,false)) show("mapf",false);
    };
    restore(); window.addEventListener("popstate",restore);
    window.addEventListener("pagehide",()=>{ if(dispose) dispose(); });
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init,{once:true}); else init();
})();
