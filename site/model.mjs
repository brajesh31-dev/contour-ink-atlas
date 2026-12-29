const freeze=a=>Object.freeze(a.map(r=>Object.freeze(r)));
export const FIELDS=Object.freeze({
  basin:freeze([[0,1,2,1,0],[1,3,5,3,1],[2,5,8,5,2],[1,3,5,3,1],[0,1,2,1,0]]),
  saddle:freeze([[8,6,4,2,0],[6,5,4,3,2],[4,4,4,4,4],[2,3,4,5,6],[0,2,4,6,8]]),
  ridge:freeze([[1,2,6,7,4],[0,3,7,8,3],[1,4,8,6,2],[2,5,6,3,1],[3,4,3,2,0]]),
  islands:freeze([[0,2,0,1,0],[2,8,2,7,1],[0,2,0,2,0],[1,7,2,8,2],[0,1,0,2,0]])
});
export const DEFAULT=Object.freeze({field:"basin",step:3});
export function normalize(s){
  const field=Object.hasOwn(FIELDS,s.field)?s.field:DEFAULT.field;
  const n=Number(s.step);
  return {field,step:Number.isFinite(n)?Math.max(0,Math.min(7,Math.round(n))):3};
}
export function split(grid){
  const tris=[];
  for(let y=0;y<grid.length-1;y++)for(let x=0;x<grid[y].length-1;x++){
    const a={x,y,v:grid[y][x]},b={x:x+1,y,v:grid[y][x+1]};
    const c={x:x+1,y:y+1,v:grid[y+1][x+1]},d={x,y:y+1,v:grid[y+1][x]};
    tris.push([a,b,c],[a,c,d]);
  }
  return tris;
}
export function contour(grid,level){
  const segments=[];
  for(const [triangle,vertices] of split(grid).entries()){
    const hits=[];
    for(let i=0;i<3;i++){
      const a=vertices[i],b=vertices[(i+1)%3];
      if((a.v<level)===(b.v<level))continue;
      const t=(level-a.v)/(b.v-a.v);
      hits.push({x:a.x+t*(b.x-a.x),y:a.y+t*(b.y-a.y)});
    }
    if(hits.length===2){
      const [a,b]=hits;
      segments.push({triangle,a,b,length:Math.hypot(a.x-b.x,a.y-b.y)});
    }
  }
  return segments;
}
export function layout(state){
  const s=normalize(state),grid=FIELDS[s.field],level=s.step+.5;
  const segments=contour(grid,level);
  return {state:s,grid,level,segments,total:segments.reduce((a,b)=>a+b.length,0)};
}
export function createHistory(initial=DEFAULT){
  let current=normalize(initial),past=[];
  return{
    get current(){return {...current};},
    get canUndo(){return past.length>0;},
    apply(s){
      const next=normalize(s);
      if(next.field===current.field&&next.step===current.step)return false;
      past=[...past,current].slice(-30);current=next;return true;
    },
    undo(){if(!past.length)return false;current=past.pop();return true;},
    reset(){past=[];current=normalize(DEFAULT);}
  };
}
