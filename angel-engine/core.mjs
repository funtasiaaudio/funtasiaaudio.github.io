const topics=Object.freeze({
  "music": {
    "category": "music",
    "ja": "音楽を作る楽しさ",
    "en": "The joy of making music"
  },
  "sound": {
    "category": "dev",
    "ja": "音作りの実験と好奇心",
    "en": "Curiosity and sound design"
  },
  "greeting": {
    "category": "talk",
    "ja": "訪問者への気軽な挨拶",
    "en": "A friendly greeting"
  },
  "daily": {
    "category": "daily",
    "ja": "創作のある日常についての架空の雑談",
    "en": "Fictional chat about everyday creativity"
  },
  "imagination": {
    "category": "talk",
    "ja": "想像力と創作",
    "en": "Imagination and creativity"
  }
});
function validateTurns(value,lead){
  if(!["haruka","yasaharu"].includes(lead)||!Array.isArray(value)||value.length<2||value.length>4)throw Error("invalid conversation");
  return value.map((t,i)=>{
    const expected=i%2===0?lead:lead==="haruka"?"yasaharu":"haruka";
    if(!t||Object.keys(t).sort().join(",")!=="author,en,ja"||t.author!==expected)throw Error("invalid speaker sequence");
    const text={};for(const lang of ["ja","en"]){const s=t[lang];if(typeof s!=="string"||!s.trim()||s.length>320||/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069<>]/u.test(s)||/https?:|www\.|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(s))throw Error("invalid text");text[lang]=s.trim()}
    return {author:expected,...text};
  });
}

function buildDraft(turns,topic,lead,id,created,provider){
  if(!Object.hasOwn(topics,topic)||!["template","gemini"].includes(provider)||!/^angel-[a-f0-9-]{36}$/.test(id)||!Number.isFinite(Date.parse(created)))throw Error("invalid draft metadata");
  return {version:1,status:"pending-review",provider,created,topic,id,lead,turns:validateTurns(turns,lead)};
}

function makePost(draft,published){
  if(!draft||draft.version!==1||draft.status!=="pending-review"||!Number.isFinite(Date.parse(published)))throw Error("invalid draft");
  const d=buildDraft(draft.turns,draft.topic,draft.lead,draft.id,draft.created,draft.provider),[first,...rest]=d.turns;
  return {id:d.id,author:first.author,category:topics[d.topic].category,kind:"character",published,text:{ja:first.ja,en:first.en},replies:rest.map((t,i)=>({id:d.id+"-reply-"+(i+1),author:t.author,text:{ja:t.ja,en:t.en}}))};
}

function appendPost(feed,post){
  if(!feed||feed.version!==1||!Array.isArray(feed.posts)||feed.posts.some(p=>!p||typeof p.id!=="string")||new Set(feed.posts.map(p=>p.id)).size!==feed.posts.length||feed.posts.some(p=>p.id===post.id))throw Error("invalid feed or duplicate ID");
  return {...feed,posts:[post,...feed.posts]};
}

function templateTurns(topic,lead){
 const lines={
 music:{haruka:{ja:"音を重ねると、思いがけない表情が生まれるよね。ちょっと実験してみない？",en:"Layering sounds can bring out surprising textures. Shall we experiment?"},yasaharu:{ja:"ばぶ〜！ 小さなメロディから世界が広がるのが好きでちゅ！",en:"Babu! I love how a tiny melody can open up a whole world!"}},
 sound:{haruka:{ja:"ノブを一つ動かすだけでも音の景色が変わるよ。耳で確かめるのが面白いんだよね♡",en:"Even one knob can change the soundscape. Listening is half the fun. ♡"},yasaharu:{ja:"優春はきらきらした音も、ふわふわした音も好きでちゅ！",en:"I love sparkly sounds and soft, fluffy ones too!"}},
 greeting:{haruka:{ja:"Angel Channelへようこそ！ 気軽にのぞいていってね♡",en:"Welcome to Angel Channel! Feel free to look around. ♡"},yasaharu:{ja:"ばぶ〜！ 遊びに来てくれてうれしいでちゅ！",en:"Babu! I'm happy you came to visit!"}},
 daily:{haruka:{ja:"創作の合間には、好きな音楽を聴く時間も大切にしたいね。",en:"A little time for listening to music is nice between creative sessions."},yasaharu:{ja:"ばぶ〜！ のんびり音楽を楽しむ時間も好きでちゅ♡",en:"Babu! I love relaxing with music, too. ♡"}},
 imagination:{haruka:{ja:"まだ名前のないアイデアを形にする瞬間って、わくわくするよね。",en:"Turning a nameless idea into something real is exciting."},yasaharu:{ja:"想像の中なら、お星さまだって楽器になれるでちゅ！",en:"In our imagination, even stars can become instruments!"}}
 };if(!Object.hasOwn(lines,topic)||!["haruka","yasaharu"].includes(lead))throw Error("invalid topic or speaker");const other=lead==="haruka"?"yasaharu":"haruka";return [lead,other].map(author=>({author,...lines[topic][author]}));
}
export {topics,validateTurns,buildDraft,makePost,appendPost,templateTurns};
