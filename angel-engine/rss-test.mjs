import assert from "node:assert/strict";
import {rss,xml} from "./rss.mjs";
const p={id:"p1",author:"haruka",category:"talk",kind:"character",published:"2026-12-09T18:22:00+09:00",text:{ja:"遥 & <テスト>",en:"Haruka & <test>"},replies:[{author:"yasaharu",text:{ja:"ばぶ",en:"Babu"}}]},feed={version:1,posts:[p]};
const ja=rss(feed,"ja"),en=rss(feed,"en");
assert.ok(ja.includes("<language>ja</language>"));assert.ok(en.includes("<language>en</language>"));
assert.ok(en.includes("&amp;lt;test&amp;gt;"));assert.ok(en.includes("Yasaharu: Babu"));
assert.ok(ja.includes("?lang=ja#post-p1"));assert.ok(en.includes("Wed, 09 Dec 2026 09:22:00 GMT"));
assert.throws(()=>rss({version:1,posts:[p,p]},"ja"));assert.throws(()=>rss(feed,"de"));assert.throws(()=>xml("\u0000"));assert.equal(xml("𐀀"),"𐀀");assert.equal(rss(feed,"ja"),ja);
console.log("RSS fixture checks passed");
