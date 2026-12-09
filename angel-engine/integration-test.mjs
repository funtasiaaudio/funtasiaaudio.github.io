import assert from "node:assert/strict";
import {mkdtemp,cp,readFile,writeFile,rm,mkdir} from "node:fs/promises";
import {tmpdir} from "node:os";
import {resolve,dirname} from "node:path";
import {fileURLToPath} from "node:url";
import {spawn,execFile} from "node:child_process";
import {promisify} from "node:util";
import {createHash} from "node:crypto";
const root=resolve(dirname(fileURLToPath(import.meta.url)),".."),temp=await mkdtemp(resolve(tmpdir(),"angel-qa-")),copy=resolve(temp,"site"),work=resolve(temp,"private");
const digest=s=>createHash("sha256").update(s).digest("hex"),run=promisify(execFile);
const env={...process.env,ANGEL_FREE_PROJECT_CONFIRMED:"NO",ANGEL_PUBLIC_MEMORY_CONFIRMED:"NO",GEMINI_API_KEY:"",ANGEL_CLOUD_PUBLISH_ENABLED:"NO",ANGEL_SCHEDULER_DIR:work};
const json=x=>JSON.stringify(x,null,2)+"\n";
let child;
async function cmd(file,...args){return run(process.execPath,[resolve(copy,file),...args],{cwd:copy,env,timeout:30000,maxBuffer:65536})}
const read=async path=>JSON.parse(await readFile(resolve(copy,path),"utf8"));
try{
 await mkdir(copy);await mkdir(work);
 await cp(resolve(root,"angel-engine"),resolve(copy,"angel-engine"),{recursive:true});
 await cp(resolve(root,"angel-channel"),resolve(copy,"angel-channel"),{recursive:true});
 // Fixture data only; never modify the checked-out source feed.
 const postsPath=resolve(copy,"angel-channel/posts.json"),queuePath=resolve(copy,"angel-engine/approved-queue.json");
 await writeFile(postsPath,json({version:1,posts:[]}));await writeFile(queuePath,json({version:1,state:{day:"",count:0},entries:[]}));
 await cmd("angel-engine/build-rss.mjs");
 const file=resolve(work,"cli-draft.json");
 await cmd("angel-engine/cli.mjs","generate","template","music","haruka",file);
 const raw=await readFile(file,"utf8"),hash=digest(raw);
 assert.ok((await cmd("angel-engine/cli.mjs","review",file)).stdout.includes(hash));
 await assert.rejects(cmd("angel-engine/cli.mjs","approve",file,"0".repeat(64),"--confirm-public"));
 assert.equal((await read("angel-channel/posts.json")).posts.length,0);
 await cmd("angel-engine/cli.mjs","approve",file,hash,"--confirm-public");
 assert.equal((await read("angel-channel/posts.json")).posts.length,1);
 await assert.rejects(cmd("angel-engine/cli.mjs","approve",file,hash,"--confirm-public"));
 await cmd("angel-engine/build-rss.mjs");await cmd("angel-engine/build-rss.mjs","--check");
 const reserve=resolve(work,"reserve.json");
 await cmd("angel-engine/cli.mjs","generate","template","sound","yasaharu",reserve);
 const reserveRaw=await readFile(reserve,"utf8");
 await cmd("angel-engine/publish.mjs","stage",reserve,digest(reserveRaw),new Date(Date.now()+3600000).toISOString(),"--confirm-public-queue");
 const q=await read("angel-engine/approved-queue.json");assert.equal(q.entries.length,1);
 await cmd("angel-engine/publish.mjs","run");assert.equal((await read("angel-channel/posts.json")).posts.length,1);
 // Make a due-time fixture, then exercise the complete publisher in the isolated checkout.
 q.entries[0].releaseAt=new Date(Date.now()-1000).toISOString();q.entries[0].post.published=q.entries[0].releaseAt;q.entries[0].sha256=digest(JSON.stringify(q.entries[0].post));
 await writeFile(queuePath,json(q));
 await run(process.execPath,[resolve(copy,"angel-engine/publish.mjs"),"run"],{cwd:copy,env:{...env,ANGEL_CLOUD_PUBLISH_ENABLED:"YES"},timeout:30000});
 assert.equal((await read("angel-channel/posts.json")).posts.length,2);assert.equal((await read("angel-engine/approved-queue.json")).entries.length,0);await cmd("angel-engine/build-rss.mjs","--check");
 // Actual loopback HTTP control server, including request authentication and founder approval.
 child=spawn(process.execPath,[resolve(copy,"angel-engine/control/server.mjs")],{cwd:copy,env,stdio:["ignore","pipe","pipe"]});
 let out="",errors="";
 child.stderr.on("data",d=>{errors+=d.toString()});
 const url=await new Promise((ok,fail)=>{
  const timer=setTimeout(()=>fail(Error("Control server startup timeout: "+errors)),10000);
  child.once("error",e=>{clearTimeout(timer);fail(e)});child.once("exit",code=>{clearTimeout(timer);fail(Error("Control server exited "+code+": "+errors))});
  child.stdout.on("data",d=>{out+=d.toString();const m=out.match(/Angel Control Center: (http:\/\/127\.0\.0\.1:\d+\/)/);if(m){clearTimeout(timer);ok(m[1])}})
 });
 const html=await (await fetch(url)).text(),token=html.match(/name="angel-token" content="([a-f0-9]{64})"/)?.[1];assert.ok(token);
 const origin=new URL(url).origin;
 async function api(path,data,auth=token,orig=origin){const headers={"x-angel-token":auth};const opts={headers};if(data!==undefined){opts.method="POST";headers["Content-Type"]="application/json";headers.origin=orig;opts.body=JSON.stringify(data)}const res=await fetch(url+"api/"+path,opts);return {status:res.status,data:await res.json()}}
 assert.equal((await api("state",undefined,"wrong")).status,403);
 assert.equal((await api("founder",{} ,token,"https://example.com")).status,403);
 let s=await api("state");assert.equal(s.status,200);assert.equal(s.data.count,2);
 const f=await api("founder",{text:{ja:"試験用の日記",en:"Test diary"},memoryAllowed:true,replyProvider:"template",confirmSend:false});assert.equal(f.status,200);assert.equal(f.data.current.draft.kind,"founder");
 assert.equal((await api("approve",{hash:f.data.current.hash,confirm:false})).status,400);
 const edit=await api("edit",{hash:f.data.current.hash,text:{ja:"編集済みの試験用日記",en:"Edited test diary"},memoryAllowed:true,turns:f.data.current.draft.turns});assert.equal(edit.status,200);
 assert.equal((await api("approve",{hash:f.data.current.hash,confirm:true})).status,400);
 const approved=await api("approve",{hash:edit.data.current.hash,confirm:true});assert.equal(approved.status,200);assert.equal(approved.data.count,3);
 s=await api("state");assert.equal(s.data.current,null);
 const memory=await api("memory",{topic:"daily"});assert.equal(memory.status,200);assert.equal(memory.data.memory.founder.length,1);
 const p=(await read("angel-channel/posts.json")).posts[0];assert.equal(p.author,"founder");assert.equal(p.replies.length,2);assert.equal(p.text.en,"Edited test diary");
 const g=await api("generate",{provider:"template",topic:"daily",lead:"yasaharu",memory:false,confirmMemory:false});assert.equal(g.status,200);
 assert.equal((await api("discard",{hash:g.data.current.hash,confirm:true})).status,200);
 const reserved=await api("generate",{provider:"template",topic:"music",lead:"haruka",memory:false,confirmMemory:false});assert.equal(reserved.status,200);
 const due=new Date(Date.now()+9*3600000+3600000).toISOString().slice(0,16)+"+09:00";
 assert.equal((await api("stage",{hash:reserved.data.current.hash,releaseAt:due,confirm:false})).status,400);
 assert.equal((await api("stage",{hash:reserved.data.current.hash,releaseAt:due,confirm:true})).status,200);
 assert.equal((await read("angel-engine/approved-queue.json")).entries.length,1);
 assert.equal((await api("state")).data.current,null);
 assert.equal((await api("publish",{confirm:false,hash:"0".repeat(64)})).status,400);
 const importPath=resolve(work,"cloud-draft.json");
 await cmd("angel-engine/cli.mjs","generate","template","greeting","yasaharu",importPath);
 const importRaw=await readFile(importPath,"utf8");
 assert.equal((await api("import-cloud",{raw:"bad"})).status,400);
 assert.equal((await api("import-cloud",{raw:"x".repeat(16001)})).status,400);
 assert.equal((await api("import-cloud",{raw:JSON.stringify({...JSON.parse(importRaw),status:"approved"})})).status,400);
 assert.equal((await api("import-cloud",{raw:JSON.stringify({...JSON.parse(importRaw),extra:"private"})})).status,400);
 assert.equal((await api("import-cloud",{raw})).status,400); // previously approved
 assert.equal((await api("import-cloud",{raw:JSON.stringify(reserved.data.current.draft)})).status,400); // reserved
 const imported=await api("import-cloud",{raw:importRaw});
 assert.equal(imported.status,200);assert.equal(imported.data.current.draft.id,JSON.parse(importRaw).id);
 assert.equal((await api("import-cloud",{raw:importRaw})).status,400); // pending draft protected
 assert.equal((await read("angel-channel/posts.json")).posts.length,3);
 assert.equal((await api("approve",{hash:imported.data.current.hash,confirm:true})).status,200);
 assert.equal((await api("import-cloud",{raw:importRaw})).status,400); // re-import rejected
 console.log("Cloud draft import HTTP guards and approval PASS");
 assert.equal((await api("scheduler")).status,200);
 await cmd("angel-engine/build-rss.mjs");await cmd("angel-engine/build-rss.mjs","--check");
 console.log("Angel Engine isolated CLI, publisher, loopback HTTP, founder, memory and RSS integration passed");
}finally{
 if(child&&child.exitCode===null){const exited=new Promise(r=>child.once("exit",r));child.kill("SIGTERM");await Promise.race([exited,new Promise(r=>setTimeout(r,3000))]);if(child.exitCode===null&&child.signalCode===null)child.kill("SIGKILL")}
 await rm(temp,{recursive:true,force:true});
}
