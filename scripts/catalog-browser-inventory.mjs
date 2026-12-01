// Use the published static inventory as the expectation for browser behavior.
// The independent SEO validator checks the inventory against the ItemList and other locales.
import fs from 'node:fs';
export function catalogInventory(locale='zh-cn'){
 const html=fs.readFileSync('catalog/'+locale+'/index.html','utf8');
 const cards=[...html.matchAll(/<article\b[^>]*data-product-name="[^"]+"[^>]*>[\s\S]*?<\/article>/g)].map(m=>m[0]);
 const libraryCount=cards.filter(c=>c.includes('data-category="library"')).length;
 const zipLinks=cards.flatMap(c=>[...c.matchAll(/<a\b[^>]*class="mini-btn"[^>]*href="[^"]*\/releases\/download\/[^"]*\.zip"[^>]*>([\s\S]*?)<\/a>/g)].map(m=>m[1].trim()));
 return {total:cards.length,libraryCount,defaultCount:cards.length-libraryCount,zipCount:zipLinks.length,downloadCount:zipLinks.filter(x=>x==='下载').length,manualCount:zipLinks.filter(x=>x==='PDF 手册（包含在 ZIP 中）').length};
}
