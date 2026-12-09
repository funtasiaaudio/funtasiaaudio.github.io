"use strict";
const AngelNews=(()=>{
function releasePost(repo,r,now){
  if(!r||r.draft!==false||typeof r.prerelease!=="boolean"||!Number.isSafeInteger(r.id)||r.id<=0||typeof r.tag_name!=="string"||!r.tag_name.trim()||r.tag_name.length>200||typeof r.published_at!=="string"||!Number.isFinite(Date.parse(r.published_at))||Date.parse(r.published_at)>now)return null;
  const prefix="https://github.com/"+repo+"/releases/tag/";
  if(typeof r.html_url!=="string"||!r.html_url.startsWith(prefix)||r.html_url.length<=prefix.length||/[\s\\\u0000-\u001f]/.test(r.html_url)||r.html_url.slice(prefix.length).split(/[/?#]/).some(x=>x===".."||x==="."||/%2e/i.test(x)))return null;
  const title=(typeof r.name==="string"&&r.name.trim()?r.name.trim():r.tag_name.trim()).slice(0,200);
  const label=repo.split("/")[1]+" — "+title+(title===r.tag_name?"":" ("+r.tag_name+")");
  return {id:"github-release:"+repo+":"+r.id,author:"official",category:"news",kind:"announcement",published:r.published_at,source:r.html_url,text:{ja:label+"\n"+(r.prerelease?"公開プレリリースのお知らせ。":"GitHub Releasesで公開されました。"),en:label+"\n"+(r.prerelease?"Public pre-release.":"Published on GitHub Releases.")}};
}
function mergePosts(manual,news){const m=new Map();for(const p of [...manual,...news])if(!m.has(p.id))m.set(p.id,p);return [...m.values()].sort((a,b)=>Date.parse(b.published)-Date.parse(a.published)||a.id.localeCompare(b.id))}
const sources=Object.freeze(["funtasiaaudio/FUNtasia-Studio","funtasiaaudio/Fantasia","funtasiaaudio/FUN-Rack"]);
const ttl=3600000,cacheKey="funtasia-angel-release-cache-v1";
function readCache(){try{const data=JSON.parse(localStorage.getItem(cacheKey)||"{}");return data&&typeof data==="object"&&!Array.isArray(data)?data:{}}catch{return {}}}
function writeCache(data){try{localStorage.setItem(cacheKey,JSON.stringify(data))}catch{}}
function normalize(repo,rows,now){if(!Array.isArray(rows))throw Error("invalid release list");return rows.slice(0,10).map(r=>releasePost(repo,r,now)).filter(Boolean)}
async function load(){const now=Date.now(),cache=readCache();let failures=0,stale=0;const lists=await Promise.all(sources.map(async repo=>{const old=cache[repo];const valid=old&&Array.isArray(old.rows)&&Number.isFinite(old.time)&&old.time<=now;if(valid&&now-old.time<ttl)return normalize(repo,old.rows,now);try{const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),8000);let rows;try{const res=await fetch("https://api.github.com/repos/"+repo+"/releases?per_page=10",{headers:{Accept:"application/vnd.github+json"},signal:ctrl.signal,credentials:"omit",referrerPolicy:"no-referrer"});if(!res.ok)throw Error("HTTP "+res.status);rows=await res.json()}finally{clearTimeout(timer)}const posts=normalize(repo,rows,now);cache[repo]={time:now,rows:rows.slice(0,10).filter(r=>r&&typeof r==="object").map(r=>({id:r.id,draft:r.draft,prerelease:r.prerelease,tag_name:r.tag_name,name:r.name,published_at:r.published_at,html_url:r.html_url}))};return posts}catch{failures++;if(valid){stale++;return normalize(repo,old.rows,now)}return []}}));writeCache(cache);return {posts:mergePosts([],lists.flat()),failures,stale,total:sources.length}}
return Object.freeze({load,mergePosts});})();
