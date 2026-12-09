import assert from "node:assert/strict";
import {additions,preview,publish} from "./local-publish.mjs";
import {mkdtemp,mkdir,writeFile,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import {resolve} from "node:path";
import {execFileSync} from "node:child_process";
const a={id:"a",text:{ja:"既存",en:"Existing"}},b={id:"b",text:{ja:"新規",en:"New"}},q={state:{day:"",count:0},entries:[]},entry={post:b,releaseAt:"2026-12-10T00:00:00Z"};
assert.deepEqual(additions({posts:[a]},{posts:[b,a]},q,q).posts,[b]);
assert.throws(()=>additions({posts:[a]},{posts:[]},q,q));
assert.throws(()=>additions({posts:[a]},{posts:[{...a,text:b.text}]},q,q));
assert.deepEqual(additions({posts:[a]},{posts:[a]},q,{...q,entries:[entry]}).reservations,[entry]);
assert.throws(()=>additions({posts:[a]},{posts:[a]}, {...q,entries:[entry]},q));
assert.throws(()=>additions({posts:[a]},{posts:[a]},q,{...q,state:{day:"x",count:1}}));
console.log("Local publication delta guards PASS");

const dir=await mkdtemp(resolve(tmpdir(),"angel-git-test-"));
const git=(...args)=>execFileSync("git",args,{cwd:dir,stdio:"pipe",encoding:"utf8"}).trim();
const feedPath=resolve(dir,"angel-channel/posts.json"),queuePath=resolve(dir,"angel-engine/approved-queue.json");
const p={id:"a",author:"haruka",kind:"character",category:"talk",published:"2026-12-09T00:00:00Z",text:{ja:"既存",en:"Existing"}},n={...p,id:"b",text:{ja:"新規",en:"New"}};
const write=x=>writeFile(feedPath,JSON.stringify({version:1,posts:x}));
try{
 await mkdir(resolve(dir,"angel-channel"));await mkdir(resolve(dir,"angel-engine"));
 await write([p]);await writeFile(queuePath,JSON.stringify({version:1,...q}));
 await writeFile(resolve(dir,"angel-channel/rss-ja.xml"),"old");await writeFile(resolve(dir,"angel-channel/rss-en.xml"),"old");
 git("init","-b","main");git("config","user.name","Angel QA");git("config","user.email","qa@example.invalid");git("add",".");git("commit","-m","fixture");git("remote","add","origin","https://github.com/funtasiaaudio/funtasiaaudio.github.io.git");git("update-ref","refs/remotes/origin/main",git("rev-parse","HEAD"));
 await assert.rejects(preview(dir),/No new/);
 await write([n,p]);const report=await preview(dir);assert.deepEqual(report.posts,[n]);
 await assert.rejects(publish(dir,"0".repeat(64)),/contents changed/); // rejects before network
 await writeFile(resolve(dir,"unrelated.txt"),"guard");await assert.rejects(preview(dir),/Unrelated/);await rm(resolve(dir,"unrelated.txt"));
 git("add","angel-channel/posts.json");await assert.rejects(preview(dir),/staged/);git("reset","--","angel-channel/posts.json");
 await write([n]);await assert.rejects(preview(dir),/modified or removed/);
 await write([n,p]);git("remote","set-url","--push","origin","https://example.invalid/other");await assert.rejects(preview(dir),/origin URL/);
 console.log("Local publication real Git preflight PASS (no network or push)");
}finally{await rm(dir,{recursive:true,force:true})}
