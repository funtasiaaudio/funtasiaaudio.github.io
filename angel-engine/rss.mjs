function xml(value){
 const s=String(value);
 if([...s].some(c=>{const n=c.codePointAt(0);return !(n===9||n===10||n===13||n>=32&&n<=0xd7ff||n>=0xe000&&n<=0xfffd||n>=0x10000&&n<=0x10ffff)}))throw Error("Invalid XML character");
 return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;");
}

function rss(feed,lang){
 if(!["ja","en"].includes(lang)||!feed||feed.version!==1||!Array.isArray(feed.posts))throw Error("Invalid RSS input");
 const labels={ja:{haruka:"遥",yasaharu:"優春",founder:"Hʉeliang",official:"FUNtasia Official",character:"キャラクター投稿",human:"本人投稿",announcement:"公式発表",desc:"遥と優春のおしゃべり、創作の日々、FUNtasiaの公開情報。",talk:"おしゃべり",daily:"日常",dev:"開発",music:"音楽",news:"公式情報"},en:{haruka:"Haruka",yasaharu:"Yasaharu",founder:"Hʉeliang",official:"FUNtasia Official",character:"Character post",human:"Human post",announcement:"Official announcement",desc:"Angel conversations, creative days and public FUNtasia news.",talk:"Angel talk",daily:"Daily life",dev:"Development",music:"Music",news:"Official news"}}[lang];
 const angels=["haruka","yasaharu"],ids=new Set(),cats=["talk","daily","dev","music","news"];
 const validText=t=>t&&["ja","en"].every(k=>typeof t[k]==="string"&&t[k].trim()&&t[k].length<=4000);
 const safeSource=s=>typeof s==="string"&&/^https:\/\/[a-z0-9.-]+(?::[0-9]+)?(?:[/?#][^\s\\]*)?$/i.test(s);
 for(const p of feed.posts){
  if(!p||typeof p.id!=="string"||!/^[A-Za-z0-9][A-Za-z0-9:_-]{0,159}$/.test(p.id)||ids.has(p.id)||typeof p.published!=="string"||!Number.isFinite(Date.parse(p.published))||!validText(p.text)||!cats.includes(p.category)||!((p.kind==="character"&&angels.includes(p.author))||(p.kind==="human"&&p.author==="founder")||(p.kind==="announcement"&&p.author==="official"&&p.category==="news"&&safeSource(p.source))))throw Error("Invalid or duplicate post");
  ids.add(p.id);
  if(p.replies!==undefined&&(!Array.isArray(p.replies)||p.replies.some(r=>!r||!angels.includes(r.author)||!validText(r.text))))throw Error("Invalid replies");
 }
 const ordered=[...feed.posts].sort((a,b)=>Date.parse(b.published)-Date.parse(a.published)||a.id.localeCompare(b.id)).slice(0,50);
 const base="https://funtasiaaudio.github.io/angel-channel/";
 const link=base+"?lang="+lang;
 const tag=(name,v)=>"<"+name+">"+xml(v)+"</"+name+">";
 const items=ordered.map(p=>{
  const short=[...p.text[lang].replace(/\s+/g," ")].slice(0,75).join("");
  const title=labels[p.author]+" — "+short;
  // Escape as HTML first because RSS readers may interpret description as HTML.
  const body=[labels[p.kind]+" · "+labels[p.category],labels[p.author]+": "+p.text[lang],...(p.replies||[]).map(r=>labels[r.author]+": "+r.text[lang]),...(p.kind==="announcement"?[p.source]:[])].map(s=>xml(s).replace(/\r\n|\r|\n/g,"<br/>")).join("<br/><br/>");
  return "    <item>\n      "+[tag("title",title),tag("link",link+"#post-"+p.id),'<guid isPermaLink="false">'+xml(base+"#post-"+p.id)+"</guid>",tag("pubDate",new Date(p.published).toUTCString()),tag("category",labels[p.category]),tag("description",body)].join("\n      ")+"\n    </item>";
 });
 return '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n  <channel>\n    '+[tag("title","FUNtasia Angel Channel ("+lang+")"),tag("link",link),tag("description",labels.desc),tag("language",lang),'<atom:link href="'+base+'rss-'+lang+'.xml" rel="self" type="application/rss+xml"/>',...(ordered.length?[tag("lastBuildDate",new Date(ordered[0].published).toUTCString())]:[])].join("\n    ")+"\n"+(items.length?items.join("\n")+"\n":"")+"  </channel>\n</rss>\n";
}
export {xml,rss};
