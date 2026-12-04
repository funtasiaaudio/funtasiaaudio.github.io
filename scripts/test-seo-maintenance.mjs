import assert from 'node:assert/strict';
import {replaceSection,preserveTutorialLinks,addGuideBlock,syncLibraryCount,planSeo} from './seo-maintenance.mjs';
assert.equal(syncLibraryCount('<strong data-fantasia-library-count>48</strong>',49),'<strong data-fantasia-library-count>49</strong>');
assert.throws(()=>syncLibraryCount('<strong>48</strong>',49),/Missing or duplicate/);
const old='## A\n\nold\n\n## B\n\nkeep B\n\n## FUNtasia Studio\nkeep Studio\n';
const next=replaceSection(old,'## A','new');
assert.equal(next,'## A\n\nnew\n\n## B\n\nkeep B\n\n## FUNtasia Studio\nkeep Studio\n');
assert.equal(replaceSection(next,'## A','new'),next);
const html='<main><h1>Test</h1></main>';
const tutorial='<p class="tutorial-links"><a href="/guides/en/faq.html">FAQ</a></p>';
const kept=preserveTutorialLinks(html,tutorial);
assert.ok(kept.includes(tutorial));
assert.equal(preserveTutorialLinks(kept,tutorial),kept);
const links=[{href:'/guides/en/a.html',title:'A & B'},{href:'/guides/en/a.html',title:'A & B'},{href:'/guides/en/faq.html',title:'FAQ'}];
const rendered=addGuideBlock(kept,links,'Guides');
assert.equal((rendered.match(/href="\/guides\/en\/a.html"/g)||[]).length,1);
assert.equal((rendered.match(/href="\/guides\/en\/faq.html"/g)||[]).length,1);
assert.ok(rendered.includes('A &amp; B'));
assert.equal(addGuideBlock(rendered,links,'Guides'),rendered);
assert.equal(addGuideBlock(rendered,[],'Guides'),kept);
const fixture={'sitemap.xml':'<urlset><url><loc>https://funtasiaaudio.github.io/</loc></url></urlset>','index.html':'<html></html>','scripts/pack-plugin-data.json':'{"packs":[],"items":[]}','catalog/en/index.html':'','llms.txt':''};
// Provide a complete minimal catalog fixture for the new inventory parity guard.
for(const l of ['ja','en','de','fr','ru','zh-cn']){
 const url='https://funtasiaaudio.github.io/catalog/'+l+'/example.html';
 fixture['catalog/'+l+'/index.html']='<article data-product-name="Example"><a class="mini-btn official-product-page" href="example.html">Details</a></article><script type="application/ld+json">'+JSON.stringify({'@type':'ItemList',numberOfItems:1,itemListElement:[{'@type':'ListItem',position:1,url}]})+'</script>';
 fixture['catalog/'+l+'/example.html']='<html></html>';
}
const run=()=>planSeo({read:p=>fixture[p],exists:p=>Object.hasOwn(fixture,p)});
const good=fixture['catalog/ja/index.html'];
fixture['catalog/ja/index.html']=good.replace('"numberOfItems":1','"numberOfItems":0');
assert.throws(run,/Catalog ItemList mismatch/);
fixture['catalog/ja/index.html']=good;
assert.equal(run().stats.sitemap,1);
fixture['sitemap.xml']=fixture['sitemap.xml'].replace('</urlset>','<url><loc>https://funtasiaaudio.github.io/</loc></url></urlset>');
assert.throws(run,/Duplicate sitemap/);
console.log('SEO maintenance unit tests passed');
