import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>fs.readFileSync(p,'utf8'),host='https://funtasiaaudio.github.io';
const data=JSON.parse(read('research/data/validation-records.json'));
const plain=s=>s.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&mdash;/g,'—').trim();
const rows=[...read('guides/en/validation-records.html').matchAll(/<tr><th scope="row"><a href="([^"]+)">([\s\S]*?)<\/a><\/th>([\s\S]*?)<\/tr>/g)].map(m=>{
 const c=[...m[3].matchAll(/<td>([\s\S]*?)<\/td>/g)].map(x=>x[1]);
 assert.equal(c.length,5);
 return {product:plain(m[2]),product_url:host+m[1],published_utc:plain(c[0])==='—'?null:plain(c[0]),pluginval:plain(c[1]),vst3_validator:plain(c[2]),windows_testing:plain(c[3]),release_url:c[4].match(/href="([^"]+)"/)[1]};
});
assert.deepEqual(data.records,rows,'Research snapshot differs from published records: review and refresh both formats');
assert.ok(rows.length>0);const fields=Object.keys(rows[0]),csv=s=>'"'+String(s??'').replace(/"/g,'""')+'"';
assert.equal(read('research/data/validation-records.csv'),fields.join(',')+'\r\n'+rows.map(r=>fields.map(k=>csv(r[k])).join(',')).join('\r\n')+'\r\n');
const sitemap=read('sitemap.xml'),llms=read('llms.txt');
for(const l of ['ja','en']){
 const other=l==='ja'?'en':'ja';
 for(const p of ['index.html','measurement-methods.html']){
  const tail=p==='index.html'?'':p,url=host+'/research/'+l+'/'+tail,h=read('research/'+l+'/'+p);
  assert.ok(h.includes('<link rel="canonical" href="'+url+'">'));
  assert.ok(h.includes('hreflang="'+other+'" href="'+host+'/research/'+other+'/'+tail+'"'));
  assert.equal(sitemap.split('<loc>'+url+'</loc>').length,2);
  const j=JSON.parse(h.split('<script type="application/ld+json">')[1].split('</script>')[0]);assert.equal(j.url,url);
  if(l==='en')assert.ok(llms.includes(url));
 }
 for(const p of ['quality/'+l+'/index.html','guides/'+l+'/index.html','guides/'+l+'/validation-records.html'])assert.ok(read(p).includes('href="/research/'+l+'/"'));
}
console.log('Research Lab: 4 pages, JSON/CSV parity and '+rows.length+' source records verified');
