import fs from 'node:fs';
import assert from 'node:assert/strict';
const base='https://funtasiaaudio.github.io';
const entries=[{"id":"hurdy-gurdy","product":"orphina-hurdy-gurdy","card":"10-orphina","sources":["https://music.si.edu/object-day/hurdy-gurdy","https://nmc.emuseum.com/objects/378/hurdygurdy","https://omeka-s.grinnell.edu/s/MusicalInstruments/item/635"]},{"id":"glass-harp","product":"miore-glass-harp","card":"12-miore","sources":["https://americanhistory.si.edu/collections/object/nmah_1160836","https://source.museum.ie/en-IE/Collections-Research/Art-and-Industry-Collections/Art-Industry-Collections-List/Furniture/Four-Centuries-of-Furnishings/19th-Century-Furniture/Richard-Pockrich-and-the-Glass-Harp","https://collection.sciencemuseumgroup.org.uk/objects/co5862"]},{"id":"handpan","product":"amalie-handpan","card":"14-amalie","sources":["https://physicstoday.aip.org/quick-study/the-extraordinary-sound-of-the-hang","https://acoustics.ippt.pan.pl/index.php/aa/article/view/709","https://www.sonoresacoustics.be/portfolio/handpan"]},{"id":"bagpipes","product":"ivel-bagpipes","card":"09-ivelle","sources":["https://antiqua.music.iastate.edu/instrument/bagpipe","https://www.metmuseum.org/art/collection/search/503473","https://pipers.ie/about/instrument/"]}];
const read=p=>fs.readFileSync(p,'utf8'),map=read('sitemap.xml'),llms=read('llms.txt');
for(const d of entries)for(const l of ['en','ja']){
 const other=l==='en'?'ja':'en',p='/instruments/'+l+'/'+d.id+'.html',url=base+p,h=read(p.slice(1));
 assert.ok(h.includes('<html lang="'+l+'">'));assert.ok(h.includes('<link rel="canonical" href="'+url+'">'));
 assert.ok(h.includes('hreflang="'+other+'" href="'+base+'/instruments/'+other+'/'+d.id+'.html"'));
 assert.equal(map.split('<loc>'+url+'</loc>').length,2);if(l==='en')assert.ok(llms.includes(url));
 const product='catalog/'+l+'/'+d.product+'.html',card='world/characters/'+l+'/'+d.card+'.html';
 assert.ok(read(product).includes('href="'+p+'"'));assert.ok(h.includes('href="/'+product+'"'));assert.ok(fs.existsSync(card));assert.ok(h.includes('href="/'+card+'"'));
 assert.ok(read('guides/'+l+'/index.html').includes('href="'+p+'"'));
 assert.ok(read('catalog/'+l+'/guides/folk-world-instruments.html').includes('href="'+p+'"'));
 const j=JSON.parse(h.split('<script type="application/ld+json">')[1].split('</script>')[0]);
 assert.equal(j.mainEntityOfPage,url);assert.deepEqual(j.citation,d.sources);
 for(const source of d.sources)assert.ok(h.includes('href="'+source+'"'));
}
console.log('Instrument knowledge: 8 articles, source citations and reciprocal discovery links verified');
