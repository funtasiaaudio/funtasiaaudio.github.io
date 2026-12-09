import {execFile} from "node:child_process";
import {promisify} from "node:util";
import {readFile} from "node:fs/promises";
import {resolve} from "node:path";
import {createHash} from "node:crypto";
import {rss} from "./rss.mjs";
import {planPublication} from "./publish-plan.mjs";
const run=promisify(execFile);
const files=["angel-channel/posts.json","angel-channel/rss-ja.xml","angel-channel/rss-en.xml","angel-engine/approved-queue.json"];
const official="https://github.com/funtasiaaudio/funtasiaaudio.github.io.git";
const validRemote=x=>x===official||x===official.slice(0,-4)||x==="git@github.com:funtasiaaudio/funtasiaaudio.github.io.git";
const sha=s=>createHash("sha256").update(s).digest("hex");
function safeEnv(){const env={...process.env,GIT_TERMINAL_PROMPT:"0"};delete env.GEMINI_API_KEY;return env}
async function git(repo,args){try{return (await run("git",args,{cwd:repo,env:safeEnv(),timeout:60000,maxBuffer:2*1024*1024,windowsHide:true})).stdout}catch{throw Error("Git command failed: "+args[0]+". Check Git credentials and repository status.")}}
async function preflight(repo){
 if((await git(repo,["branch","--show-current"])).trim()!=="main")throw Error("Switch to main before publishing");
 for(const args of [["remote","get-url","--all","origin"],["remote","get-url","--push","--all","origin"]]){
  const urls=(await git(repo,args)).trim().split(/\r?\n/);if(urls.length!==1||!validRemote(urls[0]))throw Error("Unexpected origin URL");
 }
 const status=(await git(repo,["status","--porcelain=v1","-z","--untracked-files=all"])).split("\0").filter(Boolean);
 for(const line of status){if(!/^ [M] /.test(line)||!files.includes(line.slice(3)))throw Error("Unrelated, untracked or staged changes exist; resolve them manually first")}
 const head=(await git(repo,["rev-parse","HEAD"])).trim();
 const remote=(await git(repo,["rev-parse","refs/remotes/origin/main"])).trim();
 if(head!==remote)throw Error("Local main has pending commits or is out of sync; inspect git status");
 return head;
}
function additions(oldFeed,newFeed,oldQueue,newQueue){
 const byId=new Map(newFeed.posts.map(p=>[p.id,p]));
 for(const p of oldFeed.posts)if(JSON.stringify(byId.get(p.id))!==JSON.stringify(p))throw Error("Existing published post modified or removed");
 if(JSON.stringify(oldQueue.state)!==JSON.stringify(newQueue.state))throw Error("Existing queue state changed");
 const queueIds=new Map(newQueue.entries.map(e=>[e.post.id,e]));
 for(const e of oldQueue.entries)if(JSON.stringify(queueIds.get(e.post.id))!==JSON.stringify(e))throw Error("Existing reservation modified or removed");
 return {posts:newFeed.posts.filter(p=>!oldFeed.posts.some(o=>o.id===p.id)),reservations:newQueue.entries.filter(e=>!oldQueue.entries.some(o=>o.post.id===e.post.id))};
}
async function preview(repo){
 const head=await preflight(repo),raw=await readFile(resolve(repo,files[0]),"utf8"),qr=await readFile(resolve(repo,files[3]),"utf8"),feed=JSON.parse(raw),queue=JSON.parse(qr);
 const oldFeed=JSON.parse(await git(repo,["show","HEAD:"+files[0]])),oldQueue=JSON.parse(await git(repo,["show","HEAD:"+files[3]]));
 const check=f=>{rss(f,"ja");rss(f,"en")};
 planPublication(queue,feed,Date.now(),sha,check);
 const delta=additions(oldFeed,feed,oldQueue,queue);
 if(delta.posts.length+delta.reservations.length===0)throw Error("No new approved posts or reservations");
 return {head,hash:sha(JSON.stringify([head,raw,qr])),...delta};
}
async function publish(repo,expected){
 let p=await preview(repo);
 if(expected!==p.hash)throw Error("Publication contents changed; review again");
 await git(repo,["fetch","--no-tags","origin","main"]);
 p=await preview(repo);if(expected!==p.hash)throw Error("Remote or contents changed; review again");
 const env=safeEnv();
 for(const args of [["angel-engine/build-rss.mjs"],["angel-engine/build-rss.mjs","--check"],["angel-engine/publish.mjs","check"]]){
  await run(process.execPath,args,{cwd:repo,env,timeout:30000,maxBuffer:65536,windowsHide:true});
 }
 p=await preview(repo);if(expected!==p.hash)throw Error("Publication contents changed; review again");
 await git(repo,["add","--",...files]);
 await git(repo,["commit","-m","Publish approved Angel Channel posts","--",...files]);
 const commit=(await git(repo,["rev-parse","HEAD"])).trim();
 try{await git(repo,["push","origin","HEAD:refs/heads/main"])}catch{return {committed:true,pushed:false,commit,message:"Local commit preserved. Check git status and remote; do not generate duplicate posts."}}
 return {committed:true,pushed:true,commit};
}
export {additions,preview,publish};
