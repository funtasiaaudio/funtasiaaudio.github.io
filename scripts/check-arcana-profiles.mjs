import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>fs.readFileSync(p,'utf8');
const base='https://funtasiaaudio.github.io';
const chars=JSON.parse(read('world/downloads/CHARACTERS.json'));
const js=JSON.parse(read('world/characters.js').trim().replace(/^window\.ARCANA_CHARACTERS\s*=\s*/,'').replace(/;$/,''));
assert.deepEqual(chars,js);assert.equal(chars.length,22);
const maps=JSON.parse(read('world/character-library-links.json'));assert.equal(maps.length,22);
const slug=c=>c.profileSlug||String(c.id).padStart(2,'0')+'-'+c.characterEn.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const route=(c,l)=>'/world/characters/'+l+'/'+slug(c)+'.html';
const sitemap=read('sitemap.xml'),index=read('world/index.html'),llms=read('llms.txt');
for(const [i,c] of chars.entries()){assert.equal(c.id,i);assert.ok(fs.existsSync('world/'+c.visualAsset));for(const l of ['ja','en']){const p=route(c,l),other=route(c,l==='ja'?'en':'ja'),h=read(p.slice(1));assert.ok(h.includes('<html lang="'+l+'">'));assert.ok(h.includes('<link rel="canonical" href="'+base+p+'">'));assert.ok(h.includes('href="'+base+other+'"'));assert.equal((h.match(/<h1\b/g)||[]).length,1);assert.ok(h.includes('/world/'+c.visualAsset));assert.ok(h.includes('class="character-intro"'));assert.ok(h.includes('class="character-bio"'));assert.ok(c.profileJa&&c.profileEn);assert.ok(index.includes('href="'+p+'"'));assert.equal(sitemap.split('<loc>'+base+p+'</loc>').length,2);if(l==='en')assert.ok(llms.includes(base+p));const j=JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);assert.equal(j.url,base+p);for(const id of maps[i]){const target='/catalog/'+l+'/'+id+'.html';assert.ok(h.includes('href="'+target+'"'));assert.ok(fs.existsSync(target.slice(1)));}for(const m of h.matchAll(/href="(\/world\/characters\/[^"]+)"/g))assert.ok(fs.existsSync(m[1].slice(1)));}}
console.log('ARCANA REVELIA: 44 localized pages, 22 card records, reciprocal links and sitemap verified');
