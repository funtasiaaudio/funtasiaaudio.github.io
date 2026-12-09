import {readFile,writeFile,rename,unlink,realpath} from "node:fs/promises";
import {resolve,dirname,relative,isAbsolute} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash,randomUUID} from "node:crypto";
import {makePost,validateTurns} from "./core.mjs";
import {founderPost} from "./founder.mjs";
import {rss} from "./rss.mjs";
import {planPublication} from "./publish-plan.mjs";
const root=await realpath(resolve(dirname(fileURLToPath(import.meta.url)),".."));
const files={queue:resolve(root,"angel-engine/approved-queue.json"),feed:resolve(root,"angel-channel/posts.json"),ja:resolve(root,"angel-channel/rss-ja.xml"),en:resolve(root,"angel-channel/rss-en.xml")};
const digest=s=>createHash("sha256").update(s).digest("hex"),json=x=>JSON.stringify(x,null,2)+"\n";
const validate=f=>{rss(f,"ja");rss(f,"en")};
async function replaceAll(changes,originals){
 const staged=[];
 try{
  for(const [key,data] of Object.entries(changes)){const path=files[key],temp=path+"."+randomUUID()+".tmp";staged.push({key,path,temp});await writeFile(temp,data,{flag:"wx"})}
  for(const [key,raw] of Object.entries(originals))if(await readFile(files[key],"utf8")!==raw)throw Error("Source changed; stop");
  for(const f of staged)await rename(f.temp,f.path);
 }finally{for(const f of staged)await unlink(f.temp).catch(()=>{})}
}
const old={queue:await readFile(files.queue,"utf8"),feed:await readFile(files.feed,"utf8")},queue=JSON.parse(old.queue),feed=JSON.parse(old.feed);
const [cmd,path,sha,when,confirm,...extra]=process.argv.slice(2);
if(extra.length)throw Error("Too many arguments");
if(cmd==="stage"){
 if(confirm!=="--confirm-public-queue"||!path||!/^[a-f0-9]{64}$/.test(sha||"")||!when||!Number.isFinite(Date.parse(when))||Date.parse(when)<=Date.now())throw Error("Explicit approval and future ISO publication time required");
 const file=await realpath(resolve(path)),rel=relative(root,file);
 if(!isAbsolute(rel)&&rel!==".."&&!rel.startsWith("../")&&!rel.startsWith("..\\"))throw Error("Draft must be outside public repo");
 const raw=await readFile(file,"utf8");if(raw.length>16000||digest(raw)!==sha)throw Error("Draft changed or invalid hash");
 const d=JSON.parse(raw),releaseAt=new Date(when).toISOString(),post=d.kind==="founder"?founderPost(d,releaseAt,validateTurns):makePost(d,releaseAt);
 const next={...queue,entries:[...queue.entries,{releaseAt,post,sha256:digest(JSON.stringify(post))}]};
 planPublication(next,feed,Date.now(),digest,validate);
 await replaceAll({queue:json(next)},old);
 console.log("Approved for public repository visibility, not yet in the live timeline. Review queue diff and commit manually.");
}else if(cmd==="run"||cmd==="check"){
 if(path||sha||when||confirm)throw Error("Unexpected argument");
 const plan=planPublication(queue,feed,Date.now(),digest,validate);
 if(cmd==="check"){console.log("Publication queue and feed validated");}
 else if(process.env.ANGEL_CLOUD_PUBLISH_ENABLED!=="YES"){console.log("Publishing disabled");}
 else if(plan.reason!=="due"){console.log("No publication: "+plan.reason);}
 else{
  old.ja=await readFile(files.ja,"utf8");old.en=await readFile(files.en,"utf8");
  await replaceAll({queue:json(plan.queue),feed:json(plan.feed),ja:rss(plan.feed,"ja"),en:rss(plan.feed,"en")},old);
  console.log("Prepared one approved publication and both RSS feeds. No Git push performed by this script.");
 }
}else throw Error("Use check, run, or stage <private-draft.json> <review-sha256> <future-ISO-time> --confirm-public-queue");
