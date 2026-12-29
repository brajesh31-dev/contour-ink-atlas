import{FIELDS,DEFAULT,normalize,layout,createHistory}from "./model.mjs";
const $=id=>document.getElementById(id);
const query=new URLSearchParams(location.search).get("study");
const history=createHistory({field:Object.hasOwn(FIELDS,query)?query:DEFAULT.field,
  step:DEFAULT.step});
const field=$("field"),step=$("step"),ns="http://www.w3.org/2000/svg";
function node(tag,attrs){
  const e=document.createElementNS(ns,tag);
  for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));
  return e;
}
const coord=n=>40+80*n;
function draft(){return normalize({field:field.value,step:step.value});}
function reportDraft(){
  const d=draft(),c=history.current;
  $("draft-level").textContent=(d.step+.5).toFixed(1);
  $("draft-status").textContent=d.field===c.field&&d.step===c.step?
    "Applied settings":"Draft differs from applied settings";
}
function paint(){
  const m=layout(history.current);
  const grid=$("samples"),contours=$("contours"),table=$("values");
  grid.replaceChildren();contours.replaceChildren();table.replaceChildren();
  for(let y=0;y<5;y++){
    const tr=document.createElement("tr");
    for(let x=0;x<5;x++){
      const v=m.grid[y][x],cx=coord(x),cy=coord(y);
      grid.append(node("circle",{cx,cy,r:4,"data-value":v}));
      const t=node("text",{x:cx+7,y:cy-7});t.textContent=String(v);grid.append(t);
      const td=document.createElement("td");td.textContent=String(v);tr.append(td);
    }
    table.append(tr);
  }
  for(const s of m.segments){
    contours.append(node("line",{x1:coord(s.a.x),y1:coord(s.a.y),
      x2:coord(s.b.x),y2:coord(s.b.y),"data-triangle":s.triangle}));
  }
  $("applied").textContent=m.state.field+" / "+m.level.toFixed(1);
  $("count").textContent=String(m.segments.length);
  $("length").textContent=m.total.toFixed(4);
  const first=m.segments[0];
  $("first").textContent=first?
    [first.a.x,first.a.y,first.b.x,first.b.y].map(v=>v.toFixed(3)).join(" / "):"None";
  $("undo").disabled=!history.canUndo;
}
function sync(){
  const s=history.current;field.value=s.field;step.value=String(s.step);
  reportDraft();paint();
}
field.addEventListener("change",reportDraft);step.addEventListener("input",reportDraft);
$("apply").addEventListener("click",()=>{history.apply(draft());sync();});
$("undo").addEventListener("click",()=>{history.undo();sync();});
$("reset").addEventListener("click",()=>{history.reset();sync();});
sync();
