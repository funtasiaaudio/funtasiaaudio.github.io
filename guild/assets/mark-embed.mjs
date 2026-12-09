// A static status page never contacts a third-party service.
export function embedCode(href,id,status){
 const allowed=['VALIDATED','EVIDENCE PENDING','UNDER REVIEW','CORRECTION REQUIRED'];
 if(typeof id!=='string'||!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(id)||!allowed.includes(status))return null;
 try{
 const u=new URL(href); if(u.protocol!=='https:'||u.username||u.password||!u.pathname.endsWith('/status/'+id+'.html'))return null;
 u.search='';u.hash='';const img=new URL('../marks/'+id+'.svg',u); const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 return `<a href="${esc(u.href)}" rel="noopener noreferrer"><img src="${esc(img.href)}" alt="FUNtasia Guild — check current listing status" width="340" height="76" style="max-width:100%;height:auto" referrerpolicy="no-referrer"></a>`;
 }catch{return null}
}
if(typeof document!=='undefined'){
 const section=document.querySelector('#embed');
 if(section){const code=embedCode(location.href,document.body.dataset.markId,document.body.dataset.markStatus);if(code){const field=document.querySelector('#embed-code');field.value=code;section.hidden=false;document.querySelector('#copy-code').onclick=async()=>{try{await navigator.clipboard.writeText(code);document.querySelector('#copy-result').textContent='コピーしました / Copied';}catch{field.focus();field.select();document.querySelector('#copy-result').textContent='選択したコードを手動コピー / Copy the selected code manually';}}}}
}
