// Run from repository root: node scripts/generate-product-pages.mjs
import fs from 'node:fs';
import path from 'node:path';
const paths=["catalog/ja/index.html","catalog/en/index.html","catalog/de/index.html","catalog/fr/index.html","catalog/ru/index.html","catalog/zh-cn/index.html","catalog/product-details.js","catalog/product-localized.js","catalog/product-dc-filter.js","catalog/product-plate.js","catalog/catalog.js","sitemap.xml","llms.txt"];
function build(src){
const L=["ja","en","de","fr","ru","zh-cn"],U="https://funtasiaaudio.github.io",lang=l=>l==="zh-cn"?"zh-CN":l,langs=["日本語","English","Deutsch","Français","Русский","简体中文"],out={},stats={};
const C={
ja:["製品詳細","概要","主な機能","ダウンロード・マニュアル","バージョン","無料","関連製品","製品カタログ","品質管理","公式製品画像（コンセプトアートを含む）","英語版の公式詳細","Fantasia専用ライブラリー。演奏にはFantasia本体が必要です。","対応環境・利用条件はリリース情報とマニュアルをご確認ください。","エフェクト","ソフトウェア音源","ユーティリティ","製品コレクション","楽器ライブラリー"],
en:["Product details","Overview","Features","Downloads & manuals","Version","Free","Related products","Product catalog","Quality assurance","Official product artwork (may be concept art)","Original English details","Dedicated library for Fantasia. Requires the Fantasia instrument.","See the release notes and manual for system requirements and license terms.","Audio effect","Virtual instrument","Utility","Product collection","Instrument library"],
de:["Produktdetails","Übersicht","Funktionen","Downloads und Handbücher","Version","Kostenlos","Verwandte Produkte","Produktkatalog","Qualitätssicherung","Offizielles Produktbild (ggf. Konzeptgrafik)","Englische Originalbeschreibung","Bibliothek für Fantasia. Fantasia wird zur Wiedergabe benötigt.","Systemanforderungen und Lizenzbedingungen stehen in den Release-Informationen und Handbüchern.","Audioeffekt","Virtuelles Instrument","Hilfsprogramm","Produktsammlung","Instrumentenbibliothek"],
fr:["Détails du produit","Présentation","Fonctionnalités","Téléchargements et manuels","Version","Gratuit","Produits associés","Catalogue","Assurance qualité","Visuel officiel (éventuellement conceptuel)","Description originale en anglais","Bibliothèque dédiée à Fantasia. Fantasia est requis.","Consultez les notes de version et les manuels pour les prérequis et licences.","Effet audio","Instrument virtuel","Utilitaire","Collection de produits","Bibliothèque d’instruments"],
ru:["Описание продукта","Обзор","Возможности","Загрузки и руководства","Версия","Бесплатно","Связанные продукты","Каталог","Контроль качества","Официальное изображение (возможно, концепт-арт)","Оригинальное описание на английском","Библиотека для Fantasia. Для воспроизведения необходим Fantasia.","Системные требования и условия лицензии указаны в описании релиза и руководстве.","Аудиоэффект","Виртуальный инструмент","Утилита","Коллекция продуктов","Библиотека инструментов"],
"zh-cn":["产品详情","概述","主要功能","下载与手册","版本","免费","相关产品","产品目录","质量管理","官方产品图（可能为概念图）","英文原版详细说明","Fantasia 专用音色库，需要 Fantasia 本体。","系统要求与许可条件请查看发布说明和手册。","音频效果器","虚拟乐器","实用工具","产品合集","乐器音色库"]};
const zh={
"fun-monofilter":"用于调整低频立体声宽度的免费 VST3 效果器。",
"fun-rack":"八个串联 VST3 效果器插槽，可调整每个插槽及整个处理链的混合比例。",
"fun-drum-pad":"四组各 16 个打击垫，共 64 个，支持 WAV、AIFF、FLAC 采样及独立音高和包络控制。",
"fun-room":"结合早期反射与 16 条延迟线反馈网络（FDN）的立体声混响，提供分频段衰减、预延迟及调制。",
"fun-preamp":"用于塑造音色、谐波与质感的前置放大器效果器，提供 MIC、LINE、INST 输入特性及变压器音色。",
"fun-clipper-limiter-pack":"包含 FUN Clipper 与 FUN Limiter 两款独立的峰值处理工具，分别用于削波及限制。",
"fun-dynamics-pack":"包含 FUN Compressor、FUN Gate / Expander、FUN Transient Shaper 与 FUN De-Esser 的动态处理合集。",
"fun-ott":"三频段向上与向下压缩，提供 Depth 模式、Knee、RMS 速度及串联／并联处理。",
"the-deep-roots":"单音低音合成器，采用基频及二、三次谐波控制，并提供包络、八度及滑音。",
"fun-clip-distortion":"提供可变软拐点、非对称削波、滤波器、过采样与干湿混合的失真效果器。",
"fun-waveshaper":"通过自由编辑传递曲线塑造饱和、削波及波形折叠，内部采用 64 位浮点处理。",
"fun-eq":"六频段参数均衡器，支持直接编辑图形节点、频率、增益及 Q。",
"fun-meq":"六频段立体声均衡器，提供 Forward / All-Pass 与 Forward / Backward 两种相位处理方式。",
"fun-kick":"采用正弦振荡器与可编辑音高、振幅 MSEG 包络的底鼓合成器，内置 Click 采样器。",
"fun-sampler":"支持 WAV、AIFF、FLAC 的采样乐器，提供 One-Shot、Gate、Loop、反向及波形编辑。",
"fun-strike":"物理建模打击乐合成器，支持两组独立共鸣体，每组可编辑 16 个模态分音。",
"basic-filter-pack":"包括独立的高通 FUN HPF、低通 FUN LPF 与带通 FUN BPF 效果器。",
"fun-dither":"支持 16 位或 24 位 PCM 量化、TPDF 抖动及可选噪声整形。",
"fun-dimension-expander":"利用短而不规则的延迟组扩展空间感，并提供尺寸、宽度、柔和度及调制控制。",
"fun-analysis-pack":"六款分析及测量工具：频谱、响度、示波器、立体声、频谱图及单音调音器。",
"fun-modulation-pack":"包含 FUN Chorus、FUN Flanger、FUN Phaser 三款独立调制效果器。",
"fun-motion-pack":"包含 FUN Tape Stop / Start 与 FUN Auto Pan，用于磁带式变速和可编辑声像运动。",
"fun-plate":"经典板式混响，提供 Decay、Bandwidth、Damping、Mix 及 1–7 声部的合唱调制。",
"fun-dc-filter":"一阶最小相位高通滤波器，用于减弱直流偏移及超低频能量。",
"funtasia-free-collection":"FUNtasia Audio 免费产品合集。各工具的具体版本与内容请参阅发布说明。",
"nyan-8bit":"面向复古游戏与芯片音乐风格的免费 VST3 合成器。",
"nyan-buildup":"通过单一强度旋钮制作渐强、上升与过渡效果。",
"fun-lo-fi-pack":"用于 Lo-Fi 音色塑造的效果器合集。",
"fun-utility-pack":"用于音频制作日常操作的实用工具合集。",
"fun-developer-pack":"面向音频插件开发及信号测试的工具合集。",
"fun-stereo-pack":"面向立体声与声像处理的效果器合集。",
"fun-volume-shaper":"用于音量变化及节奏型音量塑造的音频效果器。",
"fun-fader":"用于增益调整及音量控制的音频效果器。",
"the-hollow-winds":"以风声为主题的虚拟乐器。具体合成及演奏功能见官方说明。",
"fun-pair":"将两个兼容的外部 VST3 音频效果器串联的宿主。",
"fun-delay":"提供六种路由方式与最多七声部合唱调制的数字延迟。"
};
const decode=s=>s.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&nbsp;/g," ");
const plain=s=>decode((s||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim());
const e=s=>String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
const json=o=>JSON.stringify(o).replace(/</g,"\\u003c");
const attr=(s,k)=>decode(s.match(new RegExp("(?:^|\\s)"+k+'="([^"]*)"'))?.[1]||"");
const abs=(s,l)=>s.startsWith("https://")?s:s.startsWith("/")?U+s:s.startsWith("../")?U+"/catalog/"+s.slice(3):U+"/catalog/"+l+"/"+s;
function literal(s,i){const ws=()=>{while(i<s.length&&/\s/.test(s[i]))i++};function v(){ws();let ch=s[i];if(ch==="'"||ch==='"'){let q=ch,r="";i++;while(i<s.length){let c=s[i++];if(c===q)return r;if(c==="\\"){let t=s[i++];if(t==="u"){r+=String.fromCharCode(parseInt(s.slice(i,i+4),16));i+=4}else if(t==="x"){r+=String.fromCharCode(parseInt(s.slice(i,i+2),16));i+=2}else r+=({n:"\n",r:"\r",t:"\t",b:"\b",f:"\f"})[t]??t}else r+=c}throw Error("String");}if(ch==="{"||ch==="["){let o=ch==="{"?{}:[],end=ch==="{"?"}":"]";i++;ws();while(s[i]!==end){if(ch==="{"){ws();let k;if(s[i]==="'"||s[i]==='"')k=v();else{let m=s.slice(i).match(/^[A-Za-z_$][\w$-]*/);if(!m)throw Error("Key "+s.slice(i,i+50));k=m[0];i+=k.length}ws();if(s[i++]!==":")throw Error("Colon");o[k]=v()}else o.push(v());ws();if(s[i]===end)break;if(s[i++]!==",")throw Error("Comma");ws()}i++;return o}let m=s.slice(i).match(/^(true|false|null|-?\d+(?:\.\d+)?)/);if(!m)throw Error("Literal "+s.slice(i,i+50));i+=m[0].length;return JSON.parse(m[0])}const value=v();return {value,end:i}}
const D={},T={},set=(l,k,v)=>(T[l]??={})[k]=Array.isArray(v)?{paras:v}:typeof v==="string"?{summary:v}:v,map=(k,o)=>{for(const [l,v] of Object.entries(o))set(l,k,v)};
const d=src["catalog/product-details.js"],z=src["catalog/product-localized.js"],js=src["catalog/catalog.js"];
Object.assign(D,literal(d,d.indexOf("=")+1).value);
for(const [k,v] of Object.entries(literal(z,z.indexOf("=")+1).value)){if(["ja","en","de","fr","ru","zh-CN"].includes(k)){for(const [p,t] of Object.entries(v))set(k,p,t)}else map(k,v)}
for(const m of d.matchAll(/window\.FUN_PRODUCT_DETAILS\[['"]([^'"]+)['"]\]\s*=\s*(?=\{)/g))D[m[1]]=literal(d,m.index+m[0].length).value;
for(const m of z.matchAll(/(?:window\.FUN_PRODUCT_LOCALIZED\.([\w-]+)|\(window\.FUN_PRODUCT_LOCALIZED\[['"]([^'"]+)['"]\]\?\?=\{\}\))\[['"]([^'"]+)['"]\]\s*=\s*(?=\{)/g))set(m[1]||m[2],m[3],literal(z,m.index+m[0].length).value);
for(const m of js.matchAll(/details\[['"]([^'"]+)['"]\]\s*=\s*(?=\{)/g))D[m[1]]=literal(js,m.index+m[0].length).value;
for(const m of js.matchAll(/const\s+(\w+Translations)\s*=\s*(?=\{)/g)){const r=literal(js,m.index+m[0].length),key=js.slice(r.end,r.end+650).match(/(?:localized\[.*?\]|\(localized\[.*?\]\?\?=\{\}\))\[['"]([^'"]+)['"]\]/)?.[1];if(key)map(key,r.value)}
for(const m of js.matchAll(/Object\.entries\((?=\{"ja":)/g)){const r=literal(js,m.index+m[0].length);if(js.slice(r.end,r.end+200).includes("nyan-buildup"))map("nyan-buildup",r.value)}
const dc=src["catalog/product-dc-filter.js"],plate=src["catalog/product-plate.js"];
for(const [key,s,re,tr] of [["fun-dc-filter",dc,/window\.FUN_PRODUCT_DETAILS\['fun-dc-filter'\]\s*=\s*(?=\{)/,/const dcFilterTranslations\s*=\s*(?=\{)/],["fun-plate",plate,/window\.FUN_PRODUCT_DETAILS\[key\]\s*=\s*(?=\{)/,/const copy\s*=\s*(?=\{)/]]){const m=s.match(re),n=s.match(tr);D[key]=literal(s,m.index+m[0].length).value;if(n)map(key,literal(s,n.index+n[0].length).value)}
const cards=Object.fromEntries(L.map(l=>[l,[...src[`catalog/${l}/index.html`].matchAll(/<article\b([^>]*\bdata-product-name="[^"]+"[^>]*)>([\s\S]*?)<\/article>/g)].map(m=>{
const a=m[1],b=m[2],name=attr(a,"data-product-name"),key=attr(a,"data-product-key")||name.toLowerCase().replace(/\s+free$/i,"").trim().replace(/\s+/g,"-"),id=key==="fun-strike"?"the-resonant-forge":key,img=b.match(/<img\b[^>]*>/)?.[0]||"";
return {raw:m[0],key,id,name,title:plain(b.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1])||name,version:attr(a,"data-version"),cat:attr(a,"data-category"),price:attr(a,"data-pricing"),image:attr(img,"src"),alt:attr(img,"alt"),width:attr(img,"width"),height:attr(img,"height"),paras:[...b.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(x=>plain(x[1])).filter(Boolean),links:[...b.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map(x=>({href:attr(x[1],"href"),label:plain(x[2]),cl:attr(x[1],"class")})).filter(x=>x.href&&x.label&&x.cl.includes("mini-btn")&&!/social-share|official-product-page/.test(x.cl)&&!/twitter\.com|x\.com/.test(x.href))};
})]));
const keys=cards.en.map(p=>p.id),urls=[];
if(new Set(keys).size!==46||keys.length!==46)throw Error("Unexpected catalog count");
for(const l of L){const c=C[l],list=cards[l];if(list.length!==keys.length||list.some(x=>!keys.includes(x.id)))throw Error("Mismatch "+l);let fallback=0,translated=0;
for(const p of list){const path=`catalog/${l}/${p.id}.html`,url=U+"/"+path,eng=cards.en.find(x=>x.id===p.id),item=D[p.key]||{},t=T[lang(l)]?.[p.key],english=[...new Set([...eng.paras,...(item.paras||[])])].map(decode);
let main=[...new Set([...p.paras,...(l==="en"?item.paras||[]:t?.paras?.length?t.paras:t?.summary?[t.summary]:[])])].filter(Boolean).map(decode);
if(!main.length&&l==="zh-cn"&&zh[p.key]){main=[zh[p.key]];translated++}
const category=c[{effect:13,instrument:14,utility:15,collection:16,library:17}[p.cat]||13];
if(!main.length){fallback++;main=[`${p.name} — ${category}.`]}
if(!english.length&&!p.paras.length&&!t?.paras?.length)throw Error("No description "+p.id);
const other=l!=="en"&&english.length&&(!t?.paras?.length||main.length<2)?english.filter(x=>!main.includes(x)):[];
const name=p.title.replace(/\s+v\d[\d.]*.*$/,""),img=abs(p.image,l),desc=main[0],meta=desc.length>180?desc.slice(0,177)+"…":desc,brand={"@id":U+"/audio/about/#brand"},download=p.links.find(x=>/\/releases\/download\//.test(x.href));
const type=p.cat==="library"||p.cat==="collection"||/pack$/.test(p.id)?"Product":"SoftwareApplication",obj={"@type":type,"@id":url+"#product",name,description:desc,url,image:img};
if(type==="SoftwareApplication"){obj.publisher=brand;obj.softwareVersion=p.version.replace(/^v/,"");if(/Windows/i.test(english.join(" ")))obj.operatingSystem="Windows";if(download)obj.downloadUrl=abs(download.href,l)}else{obj.brand=brand;obj.model=p.version}
if(p.price==="free")obj.offers={"@type":"Offer",price:0,priceCurrency:"USD",url};
const graph={"@context":"https://schema.org","@graph":[obj,{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"FUNtasia Audio",item:U+"/audio/about/"+l+"/"},{"@type":"ListItem",position:2,name:c[7],item:U+"/catalog/"+l+"/"},{"@type":"ListItem",position:3,name,item:url}]}]};
const related=p.cat==="library"?list.filter(x=>x.id==="fantasia"||x.cat==="library"&&x.id!==p.id):p.id==="fantasia"?list.filter(x=>x.cat==="library"):list.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,6);
const links=p.links.map(x=>`<a class="mini-btn" href="${e(abs(x.href,l))}">${e(x.label)}</a>`).join("");
const alt=L.map(k=>`<link rel="alternate" hreflang="${lang(k)}" href="${U}/catalog/${k}/${p.id}.html">`).join("\n"),gtm=src[`catalog/${l}/index.html`].match(/<!-- Google Tag Manager -->[\s\S]*?<!-- End Google Tag Manager -->/)?.[0]||"",nos=src[`catalog/${l}/index.html`].match(/<noscript>[\s\S]*?<\/noscript>/)?.[0]||"";
out[path]=`<!doctype html>
<html lang="${lang(l)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="index,follow,max-image-preview:large"><meta name="theme-color" content="#17231f"><title>${e(name+" — "+category+" | FUNtasia Audio")}</title><meta name="description" content="${e(meta)}"><link rel="canonical" href="${url}">
${alt}
<link rel="alternate" hreflang="x-default" href="${U}/catalog/en/${p.id}.html"><meta property="og:type" content="website"><meta property="og:title" content="${e(name+" | FUNtasia Audio")}"><meta property="og:description" content="${e(meta)}"><meta property="og:image" content="${e(img)}"><meta property="og:url" content="${url}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${e(name)}"><meta name="twitter:description" content="${e(meta)}"><meta name="twitter:image" content="${e(img)}"><link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="../catalog.css"><link rel="stylesheet" href="../product-page.css"><script type="application/ld+json">${json(graph)}</script>${gtm}</head><body>${nos}
<header><div class="wrap bar"><a class="brand" href="/audio/about/${l}/">FUN<span>tasia</span> Audio</a><nav class="pp-langs" aria-label="Language">${L.map((k,i)=>`<a href="../${k}/${p.id}.html" hreflang="${lang(k)}"${k===l?' aria-current="page"':''}>${langs[i]}</a>`).join("")}</nav></div></header>
<main class="wrap pp"><nav class="pp-crumb" aria-label="Breadcrumb"><a href="./">${c[7]}</a> / ${e(name)}</nav><div class="pp-hero"><div><p class="pp-kicker">${e(category)}</p><h1>${e(name)}</h1><p class="pp-lead">${e(desc)}</p><dl class="pp-facts"><dt>${c[4]}</dt><dd>${e(p.version)}${p.id==="selene-piano"?" · Preview":""}</dd>${p.price==="free"?`<dt>${c[5]}</dt><dd>${c[5]}</dd>`:""}</dl>${p.cat==="library"?`<p>${c[11]} <a href="fantasia.html">Fantasia</a></p>`:""}<div class="pp-actions">${links}</div></div><figure><img class="pp-image" src="${e(img)}" alt="${e(p.alt||name)}"${/^\d+$/.test(p.width)&&/^\d+$/.test(p.height)?` width="${p.width}" height="${p.height}"`:""} decoding="async"><figcaption>${c[9]}</figcaption></figure></div>
${main.length>1||other.length?`<section><h2>${c[1]}</h2>${main.slice(1).map(x=>`<p>${e(x)}</p>`).join("")}${other.length?`<h3>${c[10]}</h3><div lang="en">${other.map(x=>`<p>${e(x)}</p>`).join("")}</div>`:""}</section>`:""}
${item.features?.length?`<section><h2>${c[2]}</h2><ul lang="en" class="pp-features">${item.features.map(x=>`<li>${e(decode(x))}</li>`).join("")}</ul></section>`:""}
<section><h2>${c[3]}</h2><p>${c[12]}</p><div class="pp-actions">${links}</div></section><section><h2>${c[6]}</h2><ul class="pp-related">${related.map(x=>`<li><a href="${x.id}.html">${e(x.name)}</a></li>`).join("")}</ul></section><p><a href="/quality/${l}/">${c[8]}</a> · <a href="/audio/about/${l}/">About FUNtasia Audio</a> · <a href="./">${c[7]}</a></p></main><footer class="wrap note">© 2026 FUNtasia Audio</footer></body></html>
`;
urls.push(url)}
let catalog=src[`catalog/${l}/index.html`];for(const p of list){if(p.raw.includes(`href="${p.id}.html"`))continue;let changed=p.raw.replace(/<div class="card-actions">/,`<div class="card-actions"><a class="mini-btn official-product-page" href="${p.id}.html">${c[0]}</a>`);if(changed===p.raw)throw Error("No actions "+p.id);catalog=catalog.replace(p.raw,changed)}
const url=U+`/catalog/${l}/`,itemList={"@context":"https://schema.org","@type":"ItemList","name":"FUNtasia Audio — "+c[7],itemListElement:list.map((p,i)=>({"@type":"ListItem",position:i+1,url:url+p.id+".html",name:p.name}))};
catalog=catalog.replace(/<script type="application\/ld\+json" id="catalog-itemlist">[\s\S]*?<\/script>/g,"");
if(!catalog.includes('hreflang="x-default"'))catalog=catalog.replace("</head>",`<link rel="alternate" hreflang="x-default" href="${U}/catalog/en/"></head>`);
catalog=catalog.replace("</head>",`<script type="application/ld+json" id="catalog-itemlist">${json(itemList)}</script></head>`);
out[`catalog/${l}/index.html`]=catalog;stats[l]={pages:list.length,fallback,translated,links:(catalog.match(/official-product-page/g)||[]).length};}
out["catalog/product-page.css"]=`.pp{max-width:1100px;margin:auto;padding:2rem 1.25rem 4rem}.pp-langs,.pp-actions{display:flex;flex-wrap:wrap;gap:.65rem}.pp-langs{padding:.6rem 0}.pp-langs a[aria-current=page]{font-weight:700;text-decoration:underline}.pp-crumb{margin:0 0 1.5rem}.pp-hero{display:grid;grid-template-columns:1fr minmax(0,1fr);align-items:start;gap:2rem}.pp h1{font-size:clamp(2rem,5vw,3.6rem);line-height:1.12;margin:.4rem 0}.pp-kicker{letter-spacing:.06em;font-size:.9rem}.pp-lead{font-size:1.15rem;line-height:1.75}.pp figure{margin:0}.pp-image{width:100%;height:auto;display:block;border-radius:.75rem}.pp figcaption{font-size:.85rem;margin-top:.6rem;opacity:.85}.pp-facts{display:grid;grid-template-columns:max-content 1fr;gap:.4rem 1rem}.pp-facts dd{margin:0}.pp section{border-top:1px solid #829b8d66;padding-top:1.6rem;margin-top:2.2rem}.pp section p{max-width:75ch;line-height:1.85}.pp-features,.pp-related{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:.6rem 1.3rem;padding-left:1.3rem}.pp a:focus-visible{outline:2px solid currentColor;outline-offset:4px}@media(max-width:720px){.pp-hero{grid-template-columns:1fr}.pp figure{max-width:100%}}`;
const old=src["sitemap.xml"],existing=new Set([...old.matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1])),missing=urls.filter(u=>!existing.has(u));
out["sitemap.xml"]=missing.length?old.replace("</urlset>",missing.map(u=>`  <url><loc>${u}</loc></url>`).join("\n")+"\n</urlset>"):old;
let llms=src["llms.txt"].replace(/## Official Audio product pages \(English\)\n[\s\S]*?(?=## FUNtasia Studio\n)/,"");if(!llms.includes("/audio/about/en/"))llms=llms.replace("## FUNtasia Audio\n","## FUNtasia Audio\n\n- [About FUNtasia Audio (English)]("+U+"/audio/about/en/): Brand philosophy, product ecosystem, DSP, development and quality assurance.\n- [About FUNtasia Audio (Japanese)]("+U+"/audio/about/ja/): Japanese brand overview.\n");
out["llms.txt"]=llms.replace("## FUNtasia Studio\n","## Official Audio product pages (English)\n\n"+cards.en.map(p=>`- [${p.name}](${U}/catalog/en/${p.id}.html): ${p.cat==="library"?"Fantasia instrument library; requires Fantasia.":"Official product details and downloads."}`).join("\n")+"\n\n## FUNtasia Studio\n");
return {out,stats,missing:missing.length};
}
const src=Object.fromEntries(paths.map(p=>[p,fs.readFileSync(p,'utf8')]));
const {out,stats}=build(src);
for(const [p,c] of Object.entries(out)){fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,c);}
console.log(JSON.stringify(stats,null,2));
