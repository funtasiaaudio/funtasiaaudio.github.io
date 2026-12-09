import {readFile,writeFile,rename,unlink,realpath} from "node:fs/promises";
import {randomUUID,createHash} from "node:crypto";
import {resolve,dirname,relative,isAbsolute} from "node:path";
import {fileURLToPath} from "node:url";
import {topics,validateTurns,buildDraft,makePost,appendPost,templateTurns} from "./core.mjs";
import {buildMemory,selectMemory,memoryRefs,memoryPrompt} from "./memory.mjs";
const repo=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const feedPath=resolve(repo,"angel-channel/posts.json");
const hash=s=>createHash("sha256").update(s).digest("hex");
const model="gemini-3.5-flash-lite";
const cast="Haruka: witty, affectionate, mischievous adult-coded AI character, technical creative partner. Japanese calls Hʉeliang ご主人さま. Yasaharu: innocent baby angel fictional character, playful, musical, uses でちゅ and ばぶ, calls Hʉeliang ご主人ちゃま and Haruka 遥ねえたん. All content family-friendly, fictional and clearly character dialogue. Never assert actual events, release information, private facts, human actions or quotes. No URLs or contact details. Keep Japanese and English short and natural.";
async function draftPath(path){
 if(!path)throw Error("draft path required");
 const root=await realpath(repo),parent=await realpath(dirname(resolve(path))),file=resolve(parent,resolve(path).split(/[\\/]/).pop()),rel=relative(root,file);
 if(!rel||(!rel.startsWith("..")&&!isAbsolute(rel))||rel.startsWith("..")&&!rel.startsWith("../")&&!rel.startsWith("..\\")||!file.endsWith(".json"))throw Error("Draft must be a JSON file outside the public repository");
 return file;
}
async function getMemory(topic){
 const feed=JSON.parse(await readFile(feedPath,"utf8"));
 return selectMemory(buildMemory(feed,Date.now()),topics[topic].category);
}
async function gemini(topic,lead,context){
 if(process.env.ANGEL_FREE_PROJECT_CONFIRMED!=="YES"||!process.env.GEMINI_API_KEY)throw Error("Use only a dedicated no-billing/no-prepay Free project, then set ANGEL_FREE_PROJECT_CONFIRMED=YES and GEMINI_API_KEY");
 const prompt=cast+" Topic: "+topics[topic].en+". Start with "+lead+" and alternate speakers. Return only a JSON array of 2 to 4 objects with exact keys author, ja, en. Author is haruka or yasaharu. Each language max 320 characters. Do not include real-world claims."+(context?memoryPrompt(context):"");
 const res=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+model+":generateContent",{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":process.env.GEMINI_API_KEY},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{responseMimeType:"application/json",maxOutputTokens:2048,temperature:0.8}}),redirect:"error",signal:AbortSignal.timeout(30000)});
 if(!res.ok)throw Error("Gemini HTTP "+res.status+"; stopped without retry or paid fallback");
 const result=await res.json(),c=result.candidates?.[0];
 if(c?.finishReason!=="STOP")throw Error("Generation incomplete");
 const text=c.content?.parts?.filter(p=>!p.thought&&typeof p.text==="string").map(p=>p.text).join("");
 if(!text||text.length>12000)throw Error("Invalid response");
 return validateTurns(JSON.parse(text),lead);
}
async function main(){
 const [command,a,b,c,d,...extra]=process.argv.slice(2);
 if(extra.length)throw Error("Too many arguments");
 if(command==="generate"){
  const [provider,topic,lead,path]=[a,b,c,d];
  if(!Object.hasOwn(topics,topic)||!["haruka","yasaharu"].includes(lead)||!["template","gemini"].includes(provider))throw Error("Invalid provider, topic or lead");
  const file=await draftPath(path);
  // Only the operator may attest that this local feed contains public, approved material.
  const context=provider==="gemini"&&process.env.ANGEL_PUBLIC_MEMORY_CONFIRMED==="YES"?await getMemory(topic):null;
  const turns=provider==="template"?templateTurns(topic,lead):await gemini(topic,lead,context);
  const draft=buildDraft(turns,topic,lead,"angel-"+randomUUID(),new Date().toISOString(),provider);
  if(context)draft.memory={version:1,refs:memoryRefs(context)};
  await writeFile(file,JSON.stringify(draft,null,2)+"\n",{flag:"wx",mode:0o600});
  console.log("Pending draft created outside repository. Review locally; no publication.");
 }else if(command==="memory"){
  if(!Object.hasOwn(topics,a)||b||c||d)throw Error("Usage: memory <topic>");
  console.log(JSON.stringify(await getMemory(a),null,2));
 }else if(command==="review"){
  if(b||c||d)throw Error("Unexpected argument");
  const raw=await readFile(await draftPath(a),"utf8");if(raw.length>16000)throw Error("Draft too large");
  const draft=JSON.parse(raw);makePost(draft,new Date().toISOString());
  console.log(JSON.stringify(draft,null,2));console.log("Approval SHA-256: "+hash(raw));
 }else if(command==="approve"){
  if(c!=="--confirm-public"||d)throw Error("Explicit approval required");
  const raw=await readFile(await draftPath(a),"utf8");if(raw.length>16000||hash(raw)!==b)throw Error("Draft changed or hash mismatch");
  const post=makePost(JSON.parse(raw),new Date().toISOString()),old=await readFile(feedPath,"utf8"),next=appendPost(JSON.parse(old),post);
  const temp=feedPath+"."+randomUUID()+".tmp";
  try{await writeFile(temp,JSON.stringify(next,null,2)+"\n",{flag:"wx"});if(await readFile(feedPath,"utf8")!==old)throw Error("Feed changed; retry after review");await rename(temp,feedPath)}finally{await unlink(temp).catch(()=>{})}
  console.log("Approved locally. Review git diff, then commit/push manually to publish.");
 }else{throw Error("Commands: generate template|gemini music|sound|greeting|daily|imagination haruka|yasaharu <outside-repo.json>; memory <topic>; review <draft>; approve <draft> <sha256> --confirm-public")}
}
main().catch(e=>{console.error("Angel Engine stopped: "+(e instanceof SyntaxError?"Invalid JSON":e.message));process.exitCode=1});
