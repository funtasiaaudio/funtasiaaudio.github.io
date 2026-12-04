import fs from 'node:fs';
import assert from 'node:assert/strict';
const base='https://funtasiaaudio.github.io',locales=['en','ja','de','fr','ru','zh-cn'];
const read=p=>fs.readFileSync(p,'utf8'),sitemap=read('sitemap.xml'),llms=read('llms.txt');
const categories={"folk-world-instruments":["orphina-hurdy-gurdy","ivel-bagpipes","ivel-zither","luciela-kantele","arcia-celtic-winds","lumina-pan-flute","adelina-lyre","elysia-accordion","luciela-hammered-dulcimer","amalie-handpan","orphina-gamelan","lumina-quena","amalie-dan-tranh","soleria-bhangra-beats"],"cinematic-percussion":["laviera-epic-percussion","rizetta-dark-percussion","noela-orchestral-percussion","neveria-bells","soleria-latin-percussion"]};
for(const l of locales){const catalog=read('catalog/'+l+'/index.html'),hub=read('catalog/'+l+'/fantasia-libraries.html');
 for(const [id,products] of Object.entries(categories)){const path='/catalog/'+l+'/guides/'+id+'.html',url=base+path,h=read(path.slice(1));
 assert.ok(h.includes('<link rel="canonical" href="'+url+'">'));
 for(const k of locales){const lang=k==='zh-cn'?'zh-CN':k;assert.ok(h.includes('hreflang="'+lang+'" href="'+base+'/catalog/'+k+'/guides/'+id+'.html"'));}
 assert.equal(sitemap.split('<loc>'+url+'</loc>').length,2);assert.ok(catalog.includes('href="'+path+'"'));assert.ok(hub.includes('href="'+path+'"'));if(l==='en')assert.ok(llms.includes(url));
 const list=JSON.parse(h.split('<script type="application/ld+json">')[1].split('</script>')[0])['@graph'].find(x=>x['@type']==='ItemList');
 assert.equal(list.numberOfItems,products.length);assert.deepEqual(list.itemListElement.map(x=>x.url),products.map(p=>base+'/catalog/'+l+'/'+p+'.html'));
 const html=h.split('<ul class="discovery-list">')[1].split('</ul>')[0];
 for(const p of products){const t='/catalog/'+l+'/'+p+'.html';assert.ok(html.includes('href="'+t+'"'));assert.ok(fs.existsSync(t.slice(1)));}
 }}
console.log('Discovery: '+(locales.length*Object.keys(categories).length)+' localized pages and '+(locales.length*Object.values(categories).reduce((sum, products)=>sum+products.length,0))+' product entries verified');
