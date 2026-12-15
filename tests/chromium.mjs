import {spawn} from "node:child_process";
import {mkdir,mkdtemp,readFile,rm,writeFile} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join,resolve,sep} from "node:path";
import {createServer} from "node:http";
import assert from "node:assert/strict";
const browserPath=process.env.CHROMIUM_BIN||"chromium";
const root=resolve("site"),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const dir=await mkdtemp(join(tmpdir(),"current-browser-"));
const server=createServer(async(req,res)=>{
 try{
  const pathname=new URL(req.url,"http://localhost").pathname;
  let path=resolve(root,"."+decodeURIComponent(pathname)+(pathname.endsWith("/")?"index.html":""));
  if(!path.startsWith(root+sep))return res.writeHead(403).end();
  const body=await readFile(path);
  const types={html:"text/html",css:"text/css",js:"text/javascript"};
  res.writeHead(200,{"Content-Type":types[path.split(".").pop()]||"text/plain"}).end(body);
 }catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const base="http://127.0.0.1:"+server.address().port;
const browser=spawn(browserPath,["--no-sandbox","--headless","--disable-dev-shm-usage","--user-data-dir="+dir,"--remote-debugging-port=0","about:blank"],{stdio:"ignore"});
let socket,seq=0;const slots=new Map(),errors=[];
try{
 const port=await (async()=>{for(let j=0;j<100;j++){try{return (await readFile(join(dir,"DevToolsActivePort"),"utf8")).split("\n")[0]}catch{await sleep(70)}}throw Error("Chromium did not start")})();
 const [tab]=await(await fetch("http://127.0.0.1:"+port+"/json/list")).json();
 socket=new WebSocket(tab.webSocketDebuggerUrl);
 await new Promise((ok,fail)=>{socket.addEventListener("open",ok,{once:true});socket.addEventListener("error",fail,{once:true})});
 socket.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);if(slots.has(m.id)){const [ok,fail]=slots.get(m.id);slots.delete(m.id);m.error?fail(Error(m.error.message)):ok(m.result)}});
 const cdp=(method,params={})=>new Promise((ok,fail)=>{const id=++seq;slots.set(id,[ok,fail]);socket.send(JSON.stringify({id,method,params}))});
 const expr=async expression=>{const r=await cdp("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};
 const go=async (route,tag)=>{await cdp("Page.navigate",{url:base+route});for(let j=0;j<100;j++){try{if(await expr("location.pathname==="+JSON.stringify(route)+" && !!customElements.get("+JSON.stringify(tag)+") && !!document.querySelector("+JSON.stringify(tag)+")?.shadowRoot"))return}catch{}await sleep(40)}throw Error("Route not ready: "+route)};
 const key=async(key,code=key,v=0)=>{for(const type of ["keyDown","keyUp"])await cdp("Input.dispatchKeyEvent",{type,key,code,windowsVirtualKeyCode:v,nativeVirtualKeyCode:v})};
 const inspect=(m,s)=>expr("(()=>{const e=document.querySelector('current-"+m+"');const b=e.shadowRoot.querySelector('input,button,select');return "+s+"})()");



 const evidence=process.env.LANTERN_MOTION_EVIDENCE;
 if(evidence)await mkdir(evidence,{recursive:true});
 const snapshot=async(name,tag)=>{
  if(!evidence)return;
  const clip=await expr("(()=>{const r=document.querySelector("+JSON.stringify(tag)+").getBoundingClientRect();return {x:scrollX+r.x,y:scrollY+r.y,width:r.width,height:r.height,scale:1}})()");
  const shot=await cdp("Page.captureScreenshot",{format:"png",captureBeyondViewport:true,clip});
  await writeFile(join(evidence,name+".png"),Buffer.from(shot.data,"base64"));
 };
 const modes=["beacon","wick","berth","level","hoist","crossing","signal","drift"];
 const deep=(m,s)=>expr("(async()=>{const e=document.querySelector('current-"+m+"');const rt=e.shadowRoot;const q=n=>rt.querySelector(n);"+s+"})()");
 const state=(m,s,p)=>deep(m,"return getComputedStyle(q("+JSON.stringify(s)+"))."+p);
 const opacity=async(m,s)=>Number(await state(m,s,"opacity"));
 const waitFor=async(fn,ms=1500,message="visual state timed out")=>{const at=Date.now();let v;while(Date.now()-at<ms){v=await fn();if(v)return v;await sleep(23)}throw Error(message)};
 await cdp("Runtime.enable");
 await cdp("Emulation.setDeviceMetricsOverride",{width:1280,height:960,deviceScaleFactor:1,mobile:false});
 await go("/","current-beacon");
 assert.equal(await expr("document.querySelectorAll('main>section').length"),8);
 const marker=await(await fetch(base+"/version.json")).json();
 assert.equal(marker.version,JSON.parse(await readFile("package.json","utf8")).version);
 assert.equal(marker.sha,process.env.GITHUB_SHA||null);
 await deep("beacon","window.points=[];e.addEventListener('current-value-change',ev=>points.push(ev.detail.value));q('#a').focus()");
 const press=type=>cdp("Input.dispatchKeyEvent",{type,key:" ",code:"Space",windowsVirtualKeyCode:32,nativeVirtualKeyCode:32});
 await press("keyDown");
 await waitFor(async()=>Number((await state("beacon",".tension","transform")).split(",").at(-2))>18,2300,"a held latch never built tension");
 await sleep(150);
 assert.equal(await inspect("beacon","e.value"),0);
 assert.equal(await opacity("beacon",".illum"),0);
 await snapshot("01-beacon-desktop-preload","current-beacon");
 await press("keyUp");
 assert.equal(await inspect("beacon","e.value"),1);
 assert.equal(await inspect("beacon","b.getAttribute('aria-pressed')"),"true");
 assert.equal(await opacity("beacon",".ripple"),0);
 await waitFor(async()=>await opacity("beacon",".ripple")>.66,2100,"the held gate did not produce its threshold crest");
 await snapshot("02-beacon-desktop-crest","current-beacon");
 await waitFor(async()=>await opacity("beacon",".ripple")===0);
 assert.equal(await opacity("beacon",".illum"),1);
 await snapshot("03-beacon-desktop-settled","current-beacon");
 await key(" ","Space",32);
 await waitFor(async()=>await opacity("beacon",".illum")===0);
 await key(" ","Space",32);
 let short=0;
 const slowCutoff=Date.now()+1150;
 while(Date.now()<slowCutoff){short=Math.max(short,await opacity("beacon",".ripple"));await sleep(23)}
 assert.ok(short>.25&&short<.64,"brief activation should make a softer wake: "+short);
 assert.deepEqual(await expr("points"),[1,0,1]);
 await go("/crossing/","current-crossing");
 await deep("crossing","window.points=[];e.addEventListener('current-value-change',ev=>points.push(ev.detail.value));q('#a').focus()");
 await key(" ","Space",32);
 await waitFor(async()=>await inspect("crossing","e.value")>=33,2000,"ferry did not cross");
 await snapshot("04-crossing-desktop-mid-river","current-crossing");
 await key(" ","Space",32);
 const paused=await inspect("crossing","e.value"),pose=await state("crossing",".float","transform");
 await sleep(260);
 assert.equal(await inspect("crossing","e.value"),paused);
 assert.equal(await state("crossing",".float","transform"),pose);
 await key(" ","Space",32);
 await waitFor(async()=>await inspect("crossing","e.value")===100,4200,"crossing did not settle");
 assert.equal(await opacity("crossing",".wake"),0);
 assert.deepEqual(await expr("points"),[100]);
 await deep("crossing","q('#b').focus()");await key(" ","Space",32);
 assert.deepEqual(await expr("points"),[100,0]);
 await cdp("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:2,mobile:true});
 await cdp("Emulation.setTouchEmulationEnabled",{enabled:true,maxTouchPoints:1});
 await go("/beacon/","current-beacon");
 await deep("beacon","q('#a').scrollIntoView({block:'center'})");
 const pt=await deep("beacon","const r=q('#a').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}");
 await cdp("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[pt]});await sleep(165);
 await cdp("Input.dispatchTouchEvent",{type:"touchCancel",touchPoints:[]});
 assert.equal(await inspect("beacon","e.value"),0);
 await waitFor(async()=>await state("beacon",".tension","transform")==="matrix(1, 0, 0, 1, 0, 0)");
 await cdp("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[pt]});
 await cdp("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
 assert.equal(await inspect("beacon","e.value"),1);
 await waitFor(async()=>await opacity("beacon",".ripple")>.19);
 await snapshot("05-beacon-mobile-crest","current-beacon");
 await cdp("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
 for(const m of modes){
  await go("/"+m+"/","current-"+m);
  assert.equal(await expr("document.documentElement.scrollWidth <= innerWidth"),true,m);
  assert.equal(await expr(JSON.stringify(modes)+".filter(m=>customElements.get('current-'+m)).length"),1,m);
  await deep(m,"q('#a').focus()");
  if(m==="beacon"){await key(" ","Space",32);assert.equal(await inspect(m,"e.value"),1);assert.equal(await opacity(m,".ripple"),0);assert.equal(await opacity(m,".illum"),1);await snapshot("06-beacon-mobile-reduced","current-beacon");}
  if(m==="wick"){await key("End","End",35);assert.equal(await inspect(m,"e.value"),100);assert.equal(await opacity(m,".illum"),1);}
  if(m==="berth"){await key("End","End",35);await key("Enter","Enter",13);assert.equal(await inspect(m,"e.value"),2);assert.equal(await state(m,".ferry","transitionDuration"),"0s");}
  if(m==="level"){await key("End","End",35);assert.deepEqual(await inspect(m,"e.value"),[72,72]);await deep(m,"q('#b').focus()");await key("End","End",35);assert.deepEqual(await inspect(m,"e.value"),[72,100]);}
  if(m==="hoist"){for(let i=0;i<4;i++)await key(" ","Space",32);assert.equal(await inspect(m,"e.value"),4);assert.equal(await deep(m,"return q('#a').disabled"),true);}
  if(m==="crossing"){await deep(m,"e.value=56");assert.equal(await deep(m,"return q('progress').value"),56);assert.equal(await opacity(m,".wake"),0);}
  if(m==="signal"){await key(" ","Space",32);await deep(m,"rt.querySelectorAll('input[data-bit]')[2].focus()");await key(" ","Space",32);assert.equal(await inspect(m,"e.value"),4);}
  if(m==="drift"){await key("End","End",35);assert.equal(await inspect(m,"e.value"),100);assert.equal(await opacity(m,".trail"),0);}
 }
 await go("/examples/lantern-desk/","current-wick");
 const display=()=>expr("[document.querySelector('#draft').value,document.querySelector('#accepted').value,document.querySelector('#apply').disabled,document.querySelector('#restore').disabled]");
 await waitFor(async()=> (await display())[0]==="Lamp 44% · Captions: Travel");
 assert.deepEqual(await display(),["Lamp 44% · Captions: Travel","Lamp 44% · Captions: Travel",true,true]);
 await deep("wick","q('#a').focus()");await key("End","End",35);
 await deep("signal","rt.querySelectorAll('input[data-bit]')[2].focus()");await key(" ","Space",32);
 assert.deepEqual(await display(),["Lamp 100% · Captions: Travel, Arrive","Lamp 44% · Captions: Travel",false,false]);
 const tapButton=async id=>{
  const point=await expr("(()=>{const b=document.querySelector("+JSON.stringify(id)+");b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()");
  await cdp("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[point]});
  await cdp("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
 };
 await tapButton("#apply");await waitFor(async()=> (await display())[2]);
 assert.deepEqual(await display(),["Lamp 100% · Captions: Travel, Arrive","Lamp 100% · Captions: Travel, Arrive",true,true]);
 await deep("wick","q('#a').focus()");await key("Home","Home",36);
 assert.equal((await display())[0],"Lamp 0% · Captions: Travel, Arrive");
 await tapButton("#restore");await waitFor(async()=> (await display())[3]);
 assert.deepEqual(await display(),["Lamp 100% · Captions: Travel, Arrive","Lamp 100% · Captions: Travel, Arrive",true,true]);
 assert.equal(await expr("document.documentElement.scrollWidth <= innerWidth"),true,"desk at 390 px");
 assert.deepEqual(errors,[]);
 console.log("Chromium passed: ten routes and lantern desk apply/restore, exact Pages identity, held-vs-tap beacon crest, crossing pause and reset, 390px keyboard, mobile touch cancellation, reduced motion.");
}finally{
 socket?.close();browser.kill();server.close();await sleep(200);await rm(dir,{recursive:true,force:true,maxRetries:3});
}
