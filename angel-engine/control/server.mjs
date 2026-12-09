import {createServer} from "node:http";
import {readFile,writeFile,rename,unlink,mkdtemp,realpath} from "node:fs/promises";
import {tmpdir} from "node:os";
import {resolve,dirname,relative,isAbsolute} from "node:path";
import {fileURLToPath} from "node:url";
import {randomBytes,randomUUID,createHash} from "node:crypto";
import {execFile} from "node:child_process";
import {promisify} from "node:util";
import {topics,validateTurns,makePost} from "../core.mjs";
import {buildMemory,selectMemory} from "../memory.mjs";
import {checkRequest,checkedOptions,checkEdit} from "./guard.mjs";
const dir=dirname(fileURLToPath(import.meta.url)),repo=await realpath(resolve(dir,"../..")),feed=resolve(repo,"angel-channel/posts.json"),cli=resolve(dir,"../cli.mjs");
const scratch=await mkdtemp(resolve(await realpath(tmpdir()),"funtasia-angel-"));
const rel=relative(repo,scratch);
if(!rel||(!isAbsolute(rel)&&rel!==".."&&!rel.startsWith("../")&&!rel.startsWith("..\\")))throw Error("Temporary folder must be outside the public repo");
const draftPath=resolve(scratch,"draft.json"),token=randomBytes(32).toString("hex"),hash=s=>createHash("sha256").update(s).digest("hex"),run=promisify(execFile);
let busy=false,expectedHost="";
const pages={"/":["index.html","text/html; charset=utf-8"],"/ui.js":["ui.js","text/javascript; charset=utf-8"],"/style.css":["style.css","text/css; charset=utf-8"]};
function send(res,status,value,type="application/json; charset=utf-8"){
 res.writeHead(status,{"Content-Type":type,"Cache-Control":"no-store","X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY","Referrer-Policy":"no-referrer","Content-Security-Policy":"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"});
 res.end(type.startsWith("application/json")?JSON.stringify(value):value);
}
async function current(){
 let raw;try{raw=await readFile(draftPath,"utf8")}catch(e){if(e.code==="ENOENT")return null;throw e}
 if(raw.length>16000)throw Error("Draft too large");
 const draft=JSON.parse(raw);makePost(draft,new Date().toISOString());return {draft,hash:hash(raw)};
}
async function readFeed(){const data=JSON.parse(await readFile(feed,"utf8"));if(data.version!==1||!Array.isArray(data.posts))throw Error("Invalid feed");return data}
async function body(req){
 if(req.headers["content-type"]!=="application/json")throw Error("JSON required");
 let total=0,parts=[];for await(const chunk of req){total+=chunk.length;if(total>32768)throw Error("Request too large");parts.push(chunk)}
 return JSON.parse(Buffer.concat(parts).toString("utf8"));
}
async function execute(argv,options={}){
 const env={...process.env,ANGEL_PUBLIC_MEMORY_CONFIRMED:options.memory?"YES":"NO"};
 try{await run(process.execPath,[cli,...argv],{cwd:repo,env,timeout:45000,maxBuffer:65536,windowsHide:true})}catch(e){
  const msg=String(e.stderr||"").split("\n").find(s=>s.startsWith("Angel Engine stopped: "));
  throw Error(msg&&msg.length<300?msg:"Engine command failed or timed out");
 }
}
const server=createServer(async(req,res)=>{
 try{
  const method=req.method,host=req.headers.host,origin=req.headers.origin,path=req.url;
  if(host!==expectedHost){send(res,403,{error:"Invalid host"});return}
  if(method==="GET"&&Object.hasOwn(pages,path)){
   const [name,type]=pages[path];let data=await readFile(resolve(dir,name),"utf8");if(path==="/")data=data.replace("__ANGEL_TOKEN__",token);send(res,200,data,type);return;
  }
  if(!checkRequest(method,host,origin,req.headers["x-angel-token"],expectedHost,token)){send(res,403,{error:"Access denied"});return}
  if(method==="GET"&&path==="/api/state"){send(res,200,{topics,geminiReady:!!process.env.GEMINI_API_KEY&&process.env.ANGEL_FREE_PROJECT_CONFIRMED==="YES",current:await current(),count:(await readFeed()).posts.length});return}
  if(method!=="POST"||!["/api/generate","/api/edit","/api/approve","/api/discard","/api/memory"].includes(path)){send(res,404,{error:"Not found"});return}
  if(busy){send(res,409,{error:"Another operation is running"});return}
  busy=true;
  try{
   const x=await body(req);
   if(path==="/api/generate"){
    if(await current())throw Error("Review or discard the existing draft first");
    const opt=checkedOptions(x,topics);
    if(opt.provider==="gemini"&&(!process.env.GEMINI_API_KEY||process.env.ANGEL_FREE_PROJECT_CONFIRMED!=="YES"))throw Error("Free project not configured");
    if(opt.memory&&x.confirmMemory!==true)throw Error("Explicit public memory consent required");
    await execute(["generate",opt.provider,opt.topic,opt.lead,draftPath],opt);
    send(res,200,{current:await current()});
   }else if(path==="/api/memory"){
    if(!x||!Object.hasOwn(topics,x.topic))throw Error("Invalid topic");
    send(res,200,{memory:selectMemory(buildMemory(await readFeed(),Date.now()),topics[x.topic].category)});
   }else{
    const old=await current();if(!old||!x||x.hash!==old.hash)throw Error("Draft missing or changed; reload");
    if(path==="/api/edit"){
     const turns=validateTurns(checkEdit(x,old.hash),old.draft.lead),next={...old.draft,turns};
     makePost(next,new Date().toISOString());
     const temp=draftPath+"."+randomUUID()+".tmp";
     try{await writeFile(temp,JSON.stringify(next,null,2)+"\n",{flag:"wx",mode:0o600});if((await current())?.hash!==old.hash)throw Error("Draft changed");await rename(temp,draftPath)}finally{await unlink(temp).catch(()=>{})}
     send(res,200,{current:await current()});
    }else if(path==="/api/approve"){
     if(x.confirm!==true)throw Error("Explicit publication approval required");
     await execute(["approve",draftPath,old.hash,"--confirm-public"]);
     // Approval writes only the local checkout. No commit, push or deployment.
     let cleanup=true;try{await unlink(draftPath)}catch{cleanup=false}
     send(res,200,{approved:true,cleanup,count:(await readFeed()).posts.length,current:cleanup?null:await current()});
    }else{
     if(x.confirm!==true)throw Error("Explicit discard confirmation required");
     await unlink(draftPath);send(res,200,{current:null});
    }
   }
  }finally{busy=false}
 }catch(e){if(!res.headersSent)send(res,400,{error:e instanceof SyntaxError?"Invalid JSON":String(e.message||"Operation failed").slice(0,300)});else res.end()}
});
server.requestTimeout=60000;server.headersTimeout=10000;
server.listen(0,"127.0.0.1",()=>{expectedHost="127.0.0.1:"+server.address().port;console.log("Angel Control Center: http://"+expectedHost+"/");console.log("Local draft folder (outside repository): "+scratch);console.log("Press Ctrl+C to stop. No automatic publication.")});
