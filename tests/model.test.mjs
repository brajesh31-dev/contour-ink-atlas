import assert from "node:assert/strict";
import{test}from "node:test";
import{FIELDS,layout,contour,normalize,createHistory,DEFAULT}from "../site/model.mjs";
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,a+" differs from "+b);
// Independent oracle: compute triangle plane coefficients; intersect u/v/diagonal lines.
function oracle(g,L){
  const out=[];
  for(let y=0;y<g.length-1;y++)for(let x=0;x<g[y].length-1;x++){
    const a=g[y][x],b=g[y][x+1],c=g[y+1][x+1],d=g[y+1][x];
    for(let i=0;i<2;i++){
      const A=i?c-d:b-a,B=i?d-a:c-b,q=L-a,pts=[];
      function add(u,v){
        if(u>=0&&u<=1&&v>=0&&v<=1)pts.push({x:x+u,y:y+v});
      }
      if(A!==0&&i===0)add(q/A,0);
      if(B!==0&&i===0)add(1,(q-A)/B);
      if(A+B!==0)add(q/(A+B),q/(A+B));
      if(A!==0&&i===1)add((q-B)/A,1);
      if(B!==0&&i===1)add(0,q/B);
      if(pts.length) {
        assert.equal(pts.length,2);
        out.push({triangle:2*(y*(g[y].length-1)+x)+i,pts});
      }
    }
  }
  return out;
}
function verify(g,L){
  const actual=contour(g,L),exp=oracle(g,L);
  assert.equal(actual.length,exp.length);
  for(let i=0;i<exp.length;i++){
    const a=actual[i],b=exp[i];
    assert.equal(a.triangle,b.triangle);
    const sorted=pts=>pts.slice().sort((p,q)=>p.x-q.x||p.y-q.y);
    const p=sorted([a.a,a.b]),q=sorted(b.pts);
    for(let j=0;j<2;j++){close(p[j].x,q[j].x);close(p[j].y,q[j].y);}
    close(a.length,Math.sqrt((q[0].x-q[1].x)**2+(q[0].y-q[1].y)**2));
  }
}
test("all curated levels and all 2x2 integer fields",()=>{
  for(const g of Object.values(FIELDS))for(let i=0;i<8;i++)verify(g,i+.5);
  for(let mask=0;mask<3**4;mask++){
    const v=Array.from({length:4},(_,i)=>Math.floor(mask/3**i)%3);
    for(const level of [.5,1.5])verify([v.slice(0,2),v.slice(2)],level);
  }
});
test("bounds and reversible history",()=>{
  assert.deepEqual(normalize({field:"bad",step:100}),{field:"basin",step:7});
  const h=createHistory();assert.deepEqual(h.current,DEFAULT);
  assert.equal(h.apply(DEFAULT),false);
  assert.equal(h.apply({field:"saddle",step:7}),true);
  assert.equal(h.undo(),true);assert.deepEqual(h.current,DEFAULT);
  h.apply({field:"ridge",step:2});h.reset();assert.equal(h.canUndo,false);
  assert.equal(layout(DEFAULT).level,3.5);
});
