import {readFile,writeFile,rename,unlink} from "node:fs/promises";
import {randomUUID} from "node:crypto";
import {resolve,dirname} from "node:path";
import {fileURLToPath} from "node:url";
import {rss} from "./rss.mjs";
const dir=resolve(dirname(fileURLToPath(import.meta.url)),"../angel-channel");
const args=process.argv.slice(2);
if(args.length>1||(args.length===1&&args[0]!=="--check"))throw Error("Usage: node angel-engine/build-rss.mjs [--check]");
const raw=await readFile(resolve(dir,"posts.json"),"utf8"),feed=JSON.parse(raw);
const output=["ja","en"].map(lang=>({path:resolve(dir,"rss-"+lang+".xml"),data:rss(feed,lang)}));
if(args[0]==="--check"){
 for(const f of output)if(await readFile(f.path,"utf8")!==f.data)throw Error("RSS out of date: "+f.path);
 console.log("RSS feeds match posts.json");
}else{
 const staged=[];
 try{
  for(const f of output){const temp=f.path+"."+randomUUID()+".tmp";staged.push({...f,temp});await writeFile(temp,f.data,{flag:"wx"})}
  if(await readFile(resolve(dir,"posts.json"),"utf8")!==raw)throw Error("Posts changed; regenerate");
  for(const f of staged)await rename(f.temp,f.path);
  console.log("RSS regenerated locally; review both files and posts.json before committing.");
 }finally{for(const f of staged)await unlink(f.temp).catch(()=>{})}
}
