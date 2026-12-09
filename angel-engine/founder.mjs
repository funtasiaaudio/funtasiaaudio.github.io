function founderText(value){
 if(!value||Object.keys(value).sort().join(",")!=="en,ja")throw Error("Both languages are required");
 const out={};for(const k of ["ja","en"]){const s=value[k];if(typeof s!=="string"||!s.trim()||s.length>320||/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069<>]/u.test(s)||/https?:|www\.|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(s))throw Error("Invalid founder text");out[k]=s.trim()}return out;
}

function founderDraft(x,id,created,validate){
 if(!x||!/^founder-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(id)||!Number.isFinite(Date.parse(created))||typeof x.memoryAllowed!=="boolean"||!["none","template","gemini"].includes(x.replyProvider))throw Error("Invalid founder draft");
 const text=founderText(x.text),replies=x.replies;
 if(!Array.isArray(replies)||(x.replyProvider==="none"?replies.length!==0:replies.length!==2))throw Error("Invalid replies");
 const turns=replies.length?validate(replies,"haruka"):[];
 return {version:1,status:"pending-review",kind:"founder",provider:"human",topic:"daily",id,created,text,memoryAllowed:x.memoryAllowed,replyProvider:x.replyProvider,turns};
}

function founderPost(d,published,validate){
 if(!d||d.kind!=="founder"||d.version!==1||d.status!=="pending-review"||!Number.isFinite(Date.parse(published)))throw Error("Invalid founder draft");
 const x=founderDraft({text:d.text,memoryAllowed:d.memoryAllowed,replyProvider:d.replyProvider,replies:d.turns},d.id,d.created,validate);
 return {id:x.id,author:"founder",kind:"human",category:"daily",published,text:x.text,memoryAllowed:x.memoryAllowed,replies:x.turns.map((r,i)=>({id:x.id+"-reply-"+(i+1),author:r.author,text:{ja:r.ja,en:r.en}}))};
}
export {founderText,founderDraft,founderPost};
