import assert from "node:assert/strict";
import {createServer} from "node:http";
import {once} from "node:events";
import {readFile,mkdtemp,mkdir,cp,rm} from "node:fs/promises";
import {resolve,dirname,extname} from "node:path";
import {tmpdir} from "node:os";
import {fileURLToPath} from "node:url";
import {spawn} from "node:child_process";
import {chromium} from "playwright";
const root=resolve(dirname(fileURLToPath(import.meta.url)),".."),temp=await mkdtemp(resolve(tmpdir(),"angel-browser-")),copy=resolve(temp,"site"),work=resolve(temp,"private");
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json",".xml":"application/xml"};
const server=createServer(async(req,res)=>{try{const p=new URL(req.url,"http://localhost").pathname;const file=resolve(root,"."+p+(p.endsWith("/")?"index.html":""));if(!file.startsWith(root+"/angel-channel/")){res.writeHead(404);res.end();return}res.writeHead(200,{"Content-Type":types[extname(file)]||"application/octet-stream"});res.end(await readFile(file))}catch{res.end()}});
let browser,child;
try{
 server.listen(0,"127.0.0.1");await once(server,"listening");const origin="http://127.0.0.1:"+server.address().port;
 browser=await chromium.launch({headless:true});
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const context=await browser.newContext({viewport,locale:"ja-JP"}),page=await context.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  await context.route("https://api.github.com/**",route=>route.fulfill({status:200,contentType:"application/json",body:"[]"}));
  await page.goto(origin+"/angel-channel/?lang=ja#post-welcome-haruka");
  await page.locator("#post-welcome-haruka").waitFor();assert.equal(await page.locator("html").getAttribute("lang"),"ja");
  assert.ok((await page.locator("#post-welcome-haruka").innerText()).includes("ここは私たち"));
  await page.locator('[data-lang="en"]').click();assert.equal(await page.locator("html").getAttribute("lang"),"en");
  assert.ok((await page.locator("#post-welcome-haruka").innerText()).includes("Welcome to our little angel hangout"));
  await page.locator('[data-category="daily"]').click();assert.equal(await page.locator("article.post").count(),0);
  assert.ok((await page.locator("#status").innerText()).includes("No posts"));
  await page.locator('[data-category="all"]').click();assert.equal(await page.locator("article.post").count(),1);
  assert.equal(await page.locator('link[type="application/rss+xml"]').count(),2);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
  assert.deepEqual(errors,[]);await context.close();console.log("Public timeline browser PASS "+viewport.width);
 }
 await mkdir(copy);await mkdir(work);await cp(resolve(root,"angel-engine"),resolve(copy,"angel-engine"),{recursive:true});await cp(resolve(root,"angel-channel"),resolve(copy,"angel-channel"),{recursive:true});
 child=spawn(process.execPath,[resolve(copy,"angel-engine/control/server.mjs")],{cwd:copy,env:{...process.env,GEMINI_API_KEY:"",ANGEL_FREE_PROJECT_CONFIRMED:"NO",ANGEL_PUBLIC_MEMORY_CONFIRMED:"NO",ANGEL_SCHEDULER_DIR:work},stdio:["ignore","pipe","pipe"]});
 let out="",err="";child.stderr.on("data",d=>err+=d.toString());
 const url=await new Promise((ok,fail)=>{const timer=setTimeout(()=>fail(Error("Control startup timeout "+err)),10000);child.once("error",e=>{clearTimeout(timer);fail(e)});child.once("exit",c=>{clearTimeout(timer);fail(Error("Control exited "+c+" "+err))});child.stdout.on("data",d=>{out+=d.toString();const m=out.match(/Angel Control Center: (http:\/\/127\.0\.0\.1:\d+\/)/);if(m){clearTimeout(timer);ok(m[1])}})});
 const page=await browser.newPage({viewport:{width:1280,height:900}}),errors=[];page.on("pageerror",e=>errors.push(e.message));page.on("dialog",d=>d.accept());
 await page.goto(url);await page.locator("#generate:enabled").waitFor();await page.locator("#generate").click();await page.locator(".angel-turn textarea").first().waitFor();
 await page.locator(".angel-turn textarea").first().fill("ブラウザー試験用");assert.equal(await page.locator("#approve").isDisabled(),true);
 await page.locator("#save").click();await page.locator("#approve:enabled").waitFor();await page.locator("#discard").click();await page.locator("#founder-create:enabled").waitFor();
 await page.locator("#founder-ja").fill("試験用の日記");await page.locator("#founder-en").fill("Test diary");await page.locator("#founder-reply").selectOption("template");await page.locator("#founder-create").click();
 await page.locator("#edit-founder-ja").waitFor();assert.equal(await page.locator(".angel-turn").count(),2);
 await page.locator("#edit-founder-memory").check();await page.locator("#save").click();await page.locator("#approve:enabled").waitFor();await page.locator("#approve").click();await page.locator("#founder-create:enabled").waitFor();
 const feed=JSON.parse(await readFile(resolve(copy,"angel-channel/posts.json"),"utf8"));assert.equal(feed.posts[0].author,"founder");assert.equal(feed.posts[0].memoryAllowed,true);assert.equal(feed.posts[0].replies.length,2);
 await page.locator("#inspect").click();await page.locator("#memory-panel").waitFor();assert.ok((await page.locator("#memory-view").innerText()).includes("Test diary"));
 assert.deepEqual(errors,[]);await page.close();console.log("Control Center browser generate/edit/discard/founder/approve/memory PASS");
}finally{if(browser)await browser.close();if(child&&child.exitCode===null){const done=once(child,"exit");child.kill("SIGTERM");await Promise.race([done,new Promise(r=>setTimeout(r,3000))]);if(child.exitCode===null&&child.signalCode===null)child.kill("SIGKILL")}server.close();await rm(temp,{recursive:true,force:true})}
