export const statuses=['VALIDATED','EVIDENCE PENDING','UNDER REVIEW','CORRECTION REQUIRED','SUSPENDED','NON-COMPLIANT','REVOKED','ARCHIVED'];
export const visible=v=>v.published===true&&!['SUSPENDED','REVOKED','NON-COMPLIANT','ARCHIVED'].includes(v.status);
export const archived=(x,v)=>!visible(x)||(v!==undefined&&!visible(v));
export function dayKey(d=new Date()){return Math.floor((d.getTime()+9*3600000)/86400000)}
const ordered=a=>[...a].sort((x,y)=>x.id<y.id?-1:x.id>y.id?1:0);
const rotate=(a,n)=>{if(!a.length)return [];let k=((n%a.length)+a.length)%a.length;return [...a.slice(k),...a.slice(0,k)]};
export function discover(vendors,products,day=dayKey()){
 const vs=rotate(ordered(vendors.filter(visible)),day);
 const groups=vs.map(v=>rotate(ordered(products.filter(p=>visible(p)&&p.vendorId===v.id)),Math.floor(day/Math.max(vs.length,1))));
 const result=[];const count=groups.reduce((n,g)=>Math.max(n,g.length),0);for(let j=0;j<count;j++)for(const g of groups)if(g[j])result.push(g[j]);return {vendors:vs,products:result};
}
export function effectiveProductStatus(p,evidence){if(p.status!=='VALIDATED')return p.status;const es=evidence.filter(e=>e.published===true&&e.productId===p.id&&e.vendorId===p.vendorId&&e.version===p.version);return p.environments?.length&&p.environments.every(env=>(()=>{const matching=es.filter(e=>e.os===env.os&&e.format===env.format&&e.validator===env.validator&&(!env.strictness||e.strictness===env.strictness));const latest=matching.map(e=>e.date).sort().at(-1);return !!latest&&matching.filter(e=>e.date===latest).every(e=>e.status==='PASS')})())?'VALIDATED':'UNDER REVIEW'}
export function effectiveStatus(v,products,evidence){const ps=products.filter(p=>p.vendorId===v.id&&p.status!=='ARCHIVED');return v.status==='VALIDATED'&&(!ps.length||ps.some(p=>p.published!==true||(evidence?effectiveProductStatus(p,evidence):p.status)!=='VALIDATED'))?'UNDER REVIEW':v.status}
export function safeUrl(s){try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null}catch{return null}}
export const validId=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9_-]{0,63}$/.test(s);
export const localized=(x,lang)=>typeof x==='string'?x:(x?.[lang]||x?.ja||x?.en||'');
export function safeAsset(s){return typeof s==='string'&&/^media\/[a-zA-Z0-9_-]+\.(png|jpe?g|webp)$/i.test(s)?'../'+s:null}
export function safeLog(s){return safeUrl(s)||(typeof s==='string'&&/^evidence\/[a-zA-Z0-9_-]+\.(txt|log|pdf)$/i.test(s)?'../'+s:null)}
export function validateCatalog(d){
 if(d?.schemaVersion!==2)throw Error('Unsupported catalog schema');
 for(const k of ['vendors','products','evidence']){if(!Array.isArray(d[k]))throw Error('Missing '+k);const ids=new Set();for(const x of d[k]){if(!validId(x?.id)||ids.has(x.id)||x.published!==true)throw Error('Invalid public record: '+k);ids.add(x.id)}}
 const vs=new Map(d.vendors.map(v=>[v.id,v])),ps=new Map(d.products.map(p=>[p.id,p]));
 const name=x=>typeof x==='string'?!!x.trim():!!(x&&typeof x.ja==='string'&&x.ja.trim()&&typeof x.en==='string'&&x.en.trim());
 for(const v of d.vendors)if(!statuses.includes(v.status)||!name(v.name))throw Error('Invalid vendor');
 for(const p of d.products){if(!vs.has(p.vendorId)||!statuses.includes(p.status)||!name(p.name)||!name(p.version)||typeof p.version!=='string'||!Array.isArray(p.environments)||!p.environments.length)throw Error('Invalid product');const keys=new Set();for(const e of p.environments){const k=JSON.stringify([e.os,e.format]);if(!e.os||!e.format||!e.validator||keys.has(k)||(e.validator.toLowerCase()==='pluginval'&&e.strictness!==10))throw Error('Invalid environment');keys.add(k)}}
 for(const e of d.evidence){const p=ps.get(e.productId);if(!p||p.vendorId!==e.vendorId||!['PASS','FAIL','PENDING'].includes(e.status)||!['VENDOR_SUBMITTED','GUILD_INDEPENDENT','SELF_REVIEW'].includes(e.source)||typeof e.version!=='string'||!e.version||!e.os||!e.format||!e.validator||!/^\d{4}-\d{2}-\d{2}$/.test(e.date)||!Number.isFinite(Date.parse(e.date))||(e.status==='PASS'&&(!/^[a-f0-9]{64}$/.test(e.hash)||!safeLog(e.logUrl))))throw Error('Invalid evidence')}
 return {...d,products:d.products.map(p=>({...p,os:[...new Set(p.environments.map(e=>e.os))],format:[...new Set(p.environments.map(e=>e.format))]}))};
}
export function productHistory(d,p){return d.evidence.filter(e=>e.productId===p.id&&e.vendorId===p.vendorId).sort((a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id))}
export function searchText(s){return String(s??'').normalize('NFKC').toLowerCase().trim()}
export function matchesQuery(parts,q){const hay=searchText(parts.join(' '));return searchText(q).split(/\s+/).every(w=>hay.includes(w))}
