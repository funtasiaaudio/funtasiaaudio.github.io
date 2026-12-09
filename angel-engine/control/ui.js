"use strict";
const $=id=>document.getElementById(id),token=document.querySelector('meta[name="angel-token"]').content;
let active=null,dirty=false,busy=false,ready=false,geminiReady=false,publicPreview=null;
const controls=["generate","inspect","save","approve","discard","reload","provider","topic","lead","memory","founder-ja","founder-en","founder-reply","founder-memory","founder-create","stage","release-at","public-preview","publish","cloud-file","cloud-import"];
async function api(path,data){
 const options={headers:{"x-angel-token":token},cache:"no-store"};
 if(data!==undefined){options.method="POST";options.headers["Content-Type"]="application/json";options.body=JSON.stringify(data)}
 const r=await fetch("/api/"+path,options),x=await r.json();if(!r.ok)throw Error(x.error||"Request failed");return x;
}
function status(s){$("status").textContent=s}
function buttons(){
 for(const id of controls)$(id).disabled=busy||!ready;
 $("reload").disabled=busy;
 $("generate").disabled=busy||!ready||!!active||($("provider").value==="gemini"&&!geminiReady);
 $("memory").disabled=busy||!ready||$("provider").value!=="gemini"||!geminiReady;
 $("save").disabled=busy||!active||!dirty;$("approve").disabled=busy||!active||dirty;$("discard").disabled=busy||!active;
 $("founder-create").disabled=busy||!ready||!!active||($("founder-reply").value==="gemini"&&!geminiReady);
 $("cloud-file").disabled=busy||!ready||!!active;$("cloud-import").disabled=busy||!ready||!!active||!$("cloud-file").files.length;
 $("stage").disabled=busy||!active||dirty;$("publish").disabled=busy||!publicPreview;
 $("editor").querySelectorAll("textarea,input").forEach(x=>x.disabled=busy);
}
function invalidatePreview(){publicPreview=null;$("publication-view").textContent="";$("publish").disabled=true}
function renderDraft(next){
 invalidatePreview();
 active=next;dirty=false;$("editor").replaceChildren();$("draft-info").textContent=next?next.draft.provider+" · "+next.draft.topic+" · "+next.draft.created:"候補なし";
 if(next?.draft.kind==="founder"){
  const box=document.createElement("div");box.className="turn founder-edit";const title=document.createElement("h3");title.textContent="Hʉeliang 👶 · 本人投稿";box.append(title);
  const fields=document.createElement("div");fields.className="langs";
  for(const lang of ["ja","en"]){const label=document.createElement("label");label.textContent=lang==="ja"?"日本語":"English";const input=document.createElement("textarea");input.maxLength=320;input.value=next.draft.text[lang];input.id="edit-founder-"+lang;input.addEventListener("input",()=>{dirty=true;buttons()});label.append(input);fields.append(label)}box.append(fields);
  const label=document.createElement("label");label.className="check";const check=document.createElement("input");check.type="checkbox";check.id="edit-founder-memory";check.checked=next.draft.memoryAllowed;check.addEventListener("change",()=>{dirty=true;buttons()});label.append(check,document.createTextNode(" 今後の公開用記憶に含める"));box.append(label);
  const note=document.createElement("p");note.className="note";note.textContent="返信方式: "+next.draft.replyProvider+"。本文を編集した場合は返信との整合性も確認してください。";box.append(note);$("editor").append(box);
 }
 if(next)for(const t of next.draft.turns){
  const row=document.createElement("div");row.className="turn angel-turn";const title=document.createElement("h3");title.textContent=t.author==="haruka"?"遥 👼👿":"優春 👼🍼";row.append(title);
  const fields=document.createElement("div");fields.className="langs";
  for(const lang of ["ja","en"]){const label=document.createElement("label");label.textContent=lang==="ja"?"日本語":"English";const box=document.createElement("textarea");box.maxLength=320;box.value=t[lang];box.dataset.lang=lang;box.dataset.author=t.author;box.addEventListener("input",()=>{dirty=true;buttons()});label.append(box);fields.append(label)}
  row.append(fields);$("editor").append(row)
 }
 buttons()
}
function edited(){return [...$("editor").querySelectorAll(".angel-turn")].map(row=>{const ja=row.querySelector('[data-lang="ja"]'),en=row.querySelector('[data-lang="en"]');return {author:ja.dataset.author,ja:ja.value,en:en.value}})}
async function task(fn){if(busy)return;busy=true;buttons();status("処理中…");try{await fn()}catch(e){status("エラー: "+e.message)}finally{busy=false;buttons()}}
async function load(){const x=await api("state");geminiReady=x.geminiReady;const old=$("topic").value;$("topic").replaceChildren();for(const [key,t] of Object.entries(x.topics)){const option=document.createElement("option");option.value=key;option.textContent=t.ja;$("topic").append(option)}if(Object.hasOwn(x.topics,old))$("topic").value=old;
 $("provider-status").textContent=geminiReady?"Gemini設定あり（無料契約は管理者確認済みの前提）":"Gemini未設定。TEMPLATEはすぐ使えます。";$("count").textContent="ローカル投稿数："+x.count;ready=true;renderDraft(x.current);status("準備完了")}
$("cloud-file").addEventListener("change",buttons);
$("cloud-import").addEventListener("click",()=>{const file=$("cloud-file").files[0];if(!file||active)return;task(async()=>{if(file.size>16000)throw Error("JSONファイルが大きすぎます");const x=await api("import-cloud",{raw:await file.text()});$("cloud-file").value="";renderDraft(x.current);status("クラウド投稿候補を取り込みました。内容を確認・編集してください。")})});
$("founder-reply").addEventListener("change",buttons);
$("founder-create").addEventListener("click",()=>{const replyProvider=$("founder-reply").value,confirmSend=replyProvider==="gemini";if(confirmSend&&!confirm("この公開用日記の日本語・英語をGoogle Geminiへ送信しますか？ 無料枠ではサービス改善に利用される場合があります。"))return;task(async()=>{const x=await api("founder",{text:{ja:$("founder-ja").value,en:$("founder-en").value},memoryAllowed:$("founder-memory").checked,replyProvider,confirmSend});renderDraft(x.current);$("founder-ja").value="";$("founder-en").value="";$("founder-memory").checked=false;status("本人投稿候補を作成しました。確認・編集してください。")})});
$("provider").addEventListener("change",()=>{$("memory").checked=false;buttons()});
$("generate").addEventListener("click",()=>{const memory=$("memory").checked&&!$("memory").disabled;if(memory&&!confirm("公開・外部送信承認済みの記憶だけを送信しますか？"))return;task(async()=>{const x=await api("generate",{provider:$("provider").value,topic:$("topic").value,lead:$("lead").value,memory,confirmMemory:memory});renderDraft(x.current);status("候補生成完了。確認・編集してください。")})});
$("inspect").addEventListener("click",()=>task(async()=>{const x=await api("memory",{topic:$("topic").value});$("memory-view").textContent=JSON.stringify(x.memory,null,2);$("memory-panel").hidden=false;status("ローカル記憶を表示しました。")}));
$("save").addEventListener("click",()=>task(async()=>{const payload={hash:active.hash,turns:edited()};if(active.draft.kind==="founder"){payload.text={ja:$("edit-founder-ja").value,en:$("edit-founder-en").value};payload.memoryAllowed=$("edit-founder-memory").checked}const x=await api("edit",payload);renderDraft(x.current);status("編集保存済み。再確認してください。")}));
$("approve").addEventListener("click",()=>{if(dirty||!active||!confirm("両言語を確認し、公開用ローカル投稿に追加しますか？ 実際の公開は手動です。"))return;task(async()=>{const x=await api("approve",{hash:active.hash,confirm:true});renderDraft(x.current);$("count").textContent="ローカル投稿数："+x.count;status(x.cleanup?"承認済み。下の公開内容確認へ進んでください。":"承認済み。ただし候補ファイルの削除に失敗しました。重複承認しないでください。")})});
$("stage").addEventListener("click",()=>{if(!active||dirty||!$("release-at").value)return;if(!confirm("予約内容はGitHubへ反映した時点でリポジトリ上に公開されます。機密情報は含まれていませんか？"))return;task(async()=>{const x=await api("stage",{hash:active.hash,confirm:true,releaseAt:$("release-at").value+"+09:00"});renderDraft(x.current);status(x.cleanup?"予約済み。下の公開内容確認へ進んでください。":"予約済み。候補削除に失敗しました。重複登録しないでください。")})});
$("public-preview").addEventListener("click",()=>task(async()=>{invalidatePreview();const x=await api("publication-preview",{});publicPreview=x.preview;$("publication-view").textContent=JSON.stringify({posts:publicPreview.posts,reservations:publicPreview.reservations},null,2);status("公開対象を確認してください。予約はGitHub上で先に閲覧できます。")}));
$("publish").addEventListener("click",()=>{if(!publicPreview||!confirm("表示した承認済みの投稿・予約を公式GitHubに反映しますか？"))return;const hash=publicPreview.hash;task(async()=>{invalidatePreview();const x=await api("publish",{hash,confirm:true});status(x.pushed?"GitHubへ反映済み。Pagesのデプロイ状況を確認してください。":x.message)})});
$("discard").addEventListener("click",()=>{if(!active||!confirm("候補を破棄しますか？"))return;task(async()=>{const x=await api("discard",{hash:active.hash,confirm:true});renderDraft(x.current);status("候補を破棄しました。")})});
$("reload").addEventListener("click",()=>{if(dirty&&!confirm("未保存の編集を破棄しますか？"))return;task(load)});
window.addEventListener("beforeunload",e=>{if(dirty){e.preventDefault();e.returnValue=""}});
task(load);

async function refreshScheduler(){try{const s=await api("scheduler");const labels={"not-configured":"未設定（OFF）","initializing":"初期化中","no-config":"設定ファイルなし（OFF）","disabled":"停止中","outside-slot":"活動時間外","pending-review":"未承認候補あり・再読み込み","daily-limit":"本日の上限に到達","clock-rollback":"時計の逆行を検出","generating":"候補生成中","free-project-not-configured":"無料AI未設定","memory-not-confirmed":"外部記憶送信未承認","stopped-before-generation":"生成前に停止","error":"エラー・ログ確認"};$("schedule-status").textContent="定期活動："+(labels[s.reason]||s.reason)+(Number.isInteger(s.attempts)?" · "+s.attempts+"/"+s.max+" attempts JST":"")}catch{$("schedule-status").textContent="定期活動：状態を取得できません"}}
void refreshScheduler();setInterval(refreshScheduler,10000);
