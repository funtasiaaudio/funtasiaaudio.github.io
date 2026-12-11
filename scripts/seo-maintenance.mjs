import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const HOST='https://funtasiaaudio.github.io', L=['ja','en','de','fr','ru','zh-cn'];
const LABEL=['関連する技術・操作ガイド','Related technical guides and tutorials','Verwandte technische Anleitungen','Guides techniques et tutoriels associés','Связанные технические руководства','相关技术文章与操作指南'];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const attr=(s,k)=>s.match(new RegExp('\\b'+k+'="([^"]*)"'))?.[1]||'';
const tags=h=>[...h.matchAll(/<link\b[^>]*>/gi)].map(m=>m[0]);
const hrefs=h=>[...h.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)].map(m=>m[1]);
const schema=h=>[...h.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(m=>JSON.parse(m[1]));
function filePath(url){const u=new URL(url,HOST);if(u.origin!==HOST)throw Error('External URL '+url);const p=decodeURIComponent(u.pathname).replace(/^\//,'');return p.endsWith('/')||p===''?p+'index.html':p;}
export function replaceSection(doc,heading,body){
 const start=doc.indexOf(heading+'\n');
 const block=heading+'\n\n'+body.trim()+'\n';
 if(start<0){const pos=doc.indexOf('## FUNtasia Studio\n');return pos<0?doc.trimEnd()+'\n\n'+block:doc.slice(0,pos)+block+'\n'+doc.slice(pos);}
 const end=doc.indexOf('\n## ',start+heading.length);
 return doc.slice(0,start)+block+(end<0?'':'\n'+doc.slice(end+1));
}
export function preserveTutorialLinks(generated,old){
 const block=old?.match(/<p class="tutorial-links">[\s\S]*?<\/p>/)?.[0];
 if(!block||generated.includes(block))return generated;
 return generated.replace(/(<h1\b[^>]*>[\s\S]*?<\/h1>)/i,(_,h)=>h+block);
}
export function addGuideBlock(html,links,label){
 const clean=html.replace(/<!-- SEO-GUIDE-LINKS:BEGIN -->[\s\S]*?<!-- SEO-GUIDE-LINKS:END -->\n?/g,'');
 const existing=new Set(hrefs(clean));
 const unique=[...new Map(links.map(x=>[x.href,x])).values()].filter(x=>!existing.has(x.href)).sort((a,b)=>a.href.localeCompare(b.href,'en'));
 if(!unique.length)return clean;
 if(!clean.includes('</main>'))throw Error('No main end');
 const block='<!-- SEO-GUIDE-LINKS:BEGIN -->\n<section class="seo-guide-links"><h2>'+esc(label)+'</h2><ul class="pp-related">'+unique.map(x=>'<li><a href="'+esc(x.href)+'">'+esc(x.title)+'</a></li>').join('')+'</ul></section>\n<!-- SEO-GUIDE-LINKS:END -->\n';
 return clean.replace('</main>',block+'</main>');
}
export function syncLibraryCount(html,count){
 const pattern=/(<strong data-fantasia-library-count>)(\d+)(<\/strong>)/g;
 if([...html.matchAll(pattern)].length!==1)throw Error('Missing or duplicate visible library count');
 return html.replace(pattern,(_,open,_old,close)=>open+count+close);
}
export function planSeo({read,exists,checkVisibleCounts=true}){
 const errors=[],changes={},cache=new Map(),get=p=>{if(!cache.has(p))cache.set(p,read(p));return cache.get(p);};
 const assert=(ok,msg)=>{if(!ok)errors.push(msg);};
 const sitemap=[...get('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]),urlSet=new Set(sitemap),files=new Map();
 assert(sitemap.length===urlSet.size,'Duplicate sitemap URLs');
 for(const url of sitemap){try{const p=filePath(url);assert(exists(p),'Missing sitemap target '+p);if(exists(p))files.set(url,p);}catch(e){errors.push(String(e));}}
 if(exists('academy/index.html')){
  const base=HOST+'/academy/', cards=[...get('academy/index.html').matchAll(/<a\b[^>]*>/gi)].map(m=>m[0]).filter(tag=>/\sdata-lesson\s*=/i.test(tag));
  assert(urlSet.has(base),'Academy page missing from sitemap '+base);
  assert(cards.length>0,'No Academy lesson cards found');
  for(const card of cards){
   const href=card.match(/\shref\s*=\s*(["'])(.*?)\1/i)?.[2];
   try{
    const url=new URL(href??'',base);
    assert(url.origin===HOST&&/^\/academy\/lessons\/[a-z0-9-]+\/$/.test(url.pathname)&&!url.search&&!url.hash,'Invalid Academy lesson link '+href);
    assert(urlSet.has(url.href),'Academy lesson missing from sitemap '+url.href);
   }catch(e){errors.push('Invalid Academy lesson link '+href+': '+e.message);}
  }
 }
 const scope=[...files].filter(([u,p])=>/^(?:catalog\/(?:ja|en|de|fr|ru|zh-cn)\/[^/]+\.html|guides\/(?:ja|en|de|fr|ru|zh-cn)\/[^/]+\.html|audio\/about\/(?:ja|en|de|fr|ru|zh-cn)\/index\.html)$/.test(p)&&!/^catalog\/[^/]+\/index\.html$/.test(p));
 for(const [url,p] of scope){try{
  const h=get(p),links=tags(h),canon=links.filter(x=>attr(x,'rel')==='canonical');assert(canon.length===1&&attr(canon[0]||'','href')===url,'Canonical '+p);assert((h.match(/<h1\b/gi)||[]).length===1,'H1 '+p);assert(schema(h).length>0,'Missing JSON-LD '+p);
  const seen=new Set();for(const x of links.filter(x=>attr(x,'rel')==='alternate')){const lang=attr(x,'hreflang'),target=attr(x,'href');assert(!seen.has(lang),'Duplicate hreflang '+p+' '+lang);seen.add(lang);const tp=filePath(target);assert(exists(tp),'Missing alternate '+tp);if(exists(tp)&&lang!=='x-default'){const locale=p.split('/')[p.startsWith('audio/')?2:1],code=locale==='zh-cn'?'zh-CN':locale;assert(tags(get(tp)).some(y=>attr(y,'rel')==='alternate'&&attr(y,'hreflang')===code&&attr(y,'href')===url),'Nonreciprocal '+p+' -> '+tp);}}
  for(const l of [...L.map(x=>x==='zh-cn'?'zh-CN':x),'x-default'])assert(seen.has(l),'Missing hreflang '+l+' '+p);
 }catch(e){errors.push(p+': '+e.message);}}

 // Check catalog ItemList against actual product cards in every language.
 if(L.some(l=>exists('catalog/'+l+'/index.html'))){
  let reference=null;
  for(const l of L){
   const p='catalog/'+l+'/index.html';if(!exists(p)){errors.push('Missing catalog '+p);continue;}
   try{
    const h=get(p),cards=[...h.matchAll(/<article\b[^>]*data-product-name="[^"]+"[^>]*>[\s\S]*?<\/article>/g)].map(m=>m[0]);
    const ids=cards.map(c=>c.match(/<a class="mini-btn official-product-page" href="([^"]+)"/)?.[1]);
    const list=schema(h).find(x=>x['@type']==='ItemList');
    assert(ids.length>0&&ids.every(Boolean)&&new Set(ids).size===ids.length,'Invalid catalog inventory '+l);
    assert(list?.numberOfItems===ids.length&&list?.itemListElement?.length===ids.length&&list.itemListElement.every((x,i)=>x.position===i+1&&x.url===HOST+'/catalog/'+l+'/'+ids[i]),'Catalog ItemList mismatch '+l);
    assert(ids.every(id=>exists('catalog/'+l+'/'+id)),'Missing catalog detail '+l);
    const sorted=ids.slice().sort().join('|');if(reference===null)reference=sorted;else assert(reference===sorted,'Cross-language catalog inventory mismatch '+l);
   }catch(e){errors.push(p+': '+e.message);}
  }
 }

 // Keep the dedicated Fantasia hub in sync with all public catalog library cards.
 if(L.some(l=>exists('catalog/'+l+'/fantasia-libraries.html'))){
  for(const l of L){
   const p='catalog/'+l+'/fantasia-libraries.html',idx='catalog/'+l+'/index.html';
   if(!exists(p)||!exists(idx)){errors.push('Missing Fantasia library hub or catalog '+l);continue;}
   try{
    const productId=h=>h.match(/href="([^"/]+)\.html"/)?.[1];
    const inventory=[...get(idx).matchAll(/<article\b[^>]*data-category="library"[^>]*>[\s\S]*?<\/article>/g)].map(m=>productId(m[0]));
    const cards=[...get(p).matchAll(/<article class="library-hub-card">[\s\S]*?<\/article>/g)].map(m=>productId(m[0]));
    const list=schema(get(p)).flatMap(x=>x['@graph']||[x]).find(x=>x['@type']==='CollectionPage')?.mainEntity;
    assert(inventory.length>0&&inventory.every(Boolean)&&new Set(inventory).size===inventory.length,'Invalid library catalog inventory '+l);
    assert(cards.length===inventory.length&&new Set(cards).size===cards.length&&inventory.every(id=>cards.includes(id)),'Incomplete Fantasia library hub '+l);
    const synced=syncLibraryCount(get(p),cards.length);
    if(checkVisibleCounts)assert(synced===get(p),'Stale visible Fantasia library count '+l+'; run node scripts/seo-maintenance.mjs --write');
    else if(synced!==get(p))changes[p]=synced;
    const entries=list?.itemListElement||[];
    assert(list?.['@type']==='ItemList'&&list.numberOfItems===cards.length&&entries.length===cards.length&&entries.every((x,i)=>x.position===i+1&&x.url===HOST+'/catalog/'+l+'/'+cards[i]+'.html'),'Fantasia hub ItemList mismatch '+l);
   }catch(e){errors.push(p+': '+e.message);}
  }
 }
 const byProduct=new Map();
 for(const [url,p] of files){const m=p.match(/^guides\/([^/]+)\/([^/]+)\.html$/);if(!m||['index','validation-records'].includes(m[2]))continue;
  const h=get(p),title=h.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"');if(!title)continue;
  for(const href of hrefs(h)){if(!href.startsWith('/catalog/'+m[1]+'/')||!/^\/catalog\/[^/]+\/[^/]+\.html$/.test(href))continue;
   const target=HOST+href,fp=filePath(target);if(!urlSet.has(target)||!exists(fp)){errors.push('Broken guide product link '+p+' -> '+href);continue;}
   const a=byProduct.get(fp)||[];a.push({href:new URL(url).pathname,title});byProduct.set(fp,a);
  }
 }
 for(const [url,p] of scope){const m=p.match(/^catalog\/([^/]+)\/[^/]+\.html$/);if(!m)continue;const h=changes[p]??get(p),next=addGuideBlock(h,byProduct.get(p)||[],LABEL[L.indexOf(m[1])]);if(h!==next)changes[p]=next;}
 const pack=JSON.parse(get('scripts/pack-plugin-data.json')),catalog=get('catalog/en/index.html');
 for(const [id,name,repo,version,zip] of pack.packs){const release='https://github.com/funtasiaaudio/'+repo+'/releases/tag/'+version,download='https://github.com/funtasiaaudio/'+repo+'/releases/download/'+version+'/'+zip;assert(catalog.includes(release)&&catalog.includes(download),'Review changed pack release: '+id);}
 for(const [id,name,pi,ver,qa] of pack.items){const [pid,pname,repo,pver,zip]=pack.packs[pi],release='https://github.com/funtasiaaudio/'+repo+'/releases/tag/'+pver,download='https://github.com/funtasiaaudio/'+repo+'/releases/download/'+pver+'/'+zip;
  if(qa)assert(pack.qaReleasePins?.[id]===pver,'Stale QA release pin: '+id);
  for(const l of L){const p='catalog/'+l+'/'+id+'.html';if(!exists(p)){errors.push('Missing pack plugin '+p);continue;}try{const h=get(p),o=schema(h).flatMap(x=>x['@graph']||[x]).find(x=>x['@type']==='SoftwareApplication');assert(h.includes(release)&&h.includes(download),'Stale pack release links '+p);assert(o?.downloadUrl===download,'Stale structured download '+p);assert((o?.softwareVersion||'')===(ver?ver.replace(/^v/,''):''),'Stale individual version '+p);}catch(e){errors.push(p+': '+e.message);}}
 }
 for(const m of get('llms.txt').matchAll(/\]\((https:\/\/funtasiaaudio\.github\.io\/[^)\s]+)\)/g)){try{const p=filePath(m[1]);assert(exists(p),'Broken llms.txt target '+p);}catch(e){errors.push(String(e));}}
 if(errors.length)throw Error(errors.join('\n'));
 return {changes,stats:{sitemap:sitemap.length,localizedPages:scope.length,linkedProducts:byProduct.size,updatedBacklinks:Object.keys(changes).length,packPlugins:pack.items.length}};
}
export function applySeoPlan(overlay={},checkVisibleCounts=true){
 return planSeo({read:p=>Object.hasOwn(overlay,p)?overlay[p]:fs.readFileSync(p,'utf8'),exists:p=>Object.hasOwn(overlay,p)||fs.existsSync(p),checkVisibleCounts});
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 const write=process.argv.includes('--write'),result=applySeoPlan({},!write);
 if(write)for(const [p,h] of Object.entries(result.changes))fs.writeFileSync(p,h);
 console.log(JSON.stringify({...result.stats,mode:write?'write':'check'},null,2));
}
