const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site");
const prefix="/contour-ink-atlas/";
const files=fs.readdirSync(root,{recursive:true});
const known=new Set(files.filter(f=>fs.statSync(path.join(root,f)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  const ok=known.has(file);
  if(!ok) file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});
async function fit(page,width,motion) {
  const f=await page.evaluate(()=>{
    const offenders=[...document.querySelectorAll("body *")].filter(e=>{
      const r=e.getBoundingClientRect();
      return r.width>0&&r.height>0&&r.right>innerWidth+.5;
    }).slice(0,10).map(e=>({tag:e.tagName,id:e.id,
      right:Math.round(e.getBoundingClientRect().right)}));
    return {ok:document.documentElement.scrollWidth<=innerWidth,
      viewport:innerWidth,scroll:document.documentElement.scrollWidth,offenders};
  });
  assert.equal(f.ok,true,"Viewport "+width+" "+motion+" "+JSON.stringify(f));
}
async function journey(browser,url,width,motion) {
  const ctx=await browser.newContext({
    viewport:{width,height:850},hasTouch:width<=390,reducedMotion:motion
  });
  const page=await ctx.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  for(const route of ["","work.html","method.html","studio.html","privacy.html"]) {
    assert.equal((await page.goto(url+route)).status(),200);
    assert.equal(await page.locator("main h1").count(),1);
    await fit(page,width,motion);
    for(const img of await page.locator("main img").all()){
      await img.waitFor({state:"visible"});
      assert.ok(await img.evaluate(x=>x.complete&&x.naturalWidth>0));
    }
  }
  assert.equal((await page.goto(url+"bench.html")).status(),200);
  const l=id=>page.locator("#"+id);
  const text=async(id,x)=>assert.equal(await l(id).textContent(),String(x));
  const first=async(expected)=>{
    const e=l("contours").locator("line").first();
    const actual=await e.evaluate(node=>({
      points:["x1","y1","x2","y2"].map(k=>Number(node.getAttribute(k))),
      length:node.getTotalLength(),stroke:getComputedStyle(node).stroke,
      width:Number.parseFloat(getComputedStyle(node).strokeWidth),
      visibility:getComputedStyle(node).visibility,opacity:getComputedStyle(node).opacity
    }));
    for(let i=0;i<4;i++)assert.ok(Math.abs(actual.points[i]-expected[i])<1e-8);
    assert.ok(actual.length>0&&actual.stroke!=="none"&&actual.width>0);
    assert.equal(actual.visibility,"visible");assert.ok(Number(actual.opacity)>0);
    assert.ok(await e.locator("xpath=../..").isVisible());
  };
  await text("applied","basin / 3.5");await text("count",18);
  await text("length","8.7362");await first([200,80,170,90]);
  assert.equal(await l("contours").locator("line").count(),18);
  assert.equal(await l("samples").locator("circle").count(),25);
  assert.equal(await l("values").locator("td").count(),25);
  assert.equal(await l("values").locator("td").nth(12).textContent(),"8");
  await l("step").focus();await page.keyboard.press("End");
  await text("draft-level","7.5");await text("applied","basin / 3.5");
  if(width<=390)await l("apply").tap();else await l("apply").click();
  await text("applied","basin / 7.5");await text("count",6);await text("length","0.9521");
  await first([200,40+80*(11/6),192,192]);
  await l("undo").click();await text("applied","basin / 3.5");await first([200,80,170,90]);
  await l("field").selectOption("saddle");await l("step").focus();
  await page.keyboard.press("Home");await l("apply").click();
  await text("applied","saddle / 0.5");await text("count",2);await text("length","0.7071");
  await first([340,40,360,60]);
  await l("reset").click();await text("applied","basin / 3.5");
  assert.equal(await l("undo").isDisabled(),true);await fit(page,width,motion);
  assert.equal((await page.goto(url+"work.html")).status(),200);
  await page.locator('a[href="bench.html?study=islands"]').click();
  await text("applied","islands / 3.5");await text("count",24);
  await text("length","16.7975");await first([120,60,75,75]);
  await fit(page,width,motion);
  assert.equal((await page.goto(url+"missing")).status(),404);
  assert.equal(await page.locator("main h1").count(),1);
  await fit(page,width,motion);assert.deepEqual(errors,[]);
  await ctx.close();
}
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    headless:true,args:["--no-sandbox"]});
  try{
    const url="http://127.0.0.1:"+server.address().port+prefix;
    for(const width of [320,390,768,1440])
      for(const motion of ["reduce","no-preference"])await journey(browser,url,width,motion);
    console.log("Eight hosted contour journeys passed.");
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
