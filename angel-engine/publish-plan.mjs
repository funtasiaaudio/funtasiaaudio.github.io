function planPublication(queue,feed,now,digest,validateFeed){
 if(!queue||queue.version!==1||!Array.isArray(queue.entries)||queue.entries.length>100||!feed||feed.version!==1||!Array.isArray(feed.posts)||!Number.isFinite(now))throw Error("Invalid publishing input");
 const state=queue.state;if(!state||typeof state.day!=="string"||!(/^\d{4}-\d{2}-\d{2}$/.test(state.day)||state.day==="")||!Number.isInteger(state.count)||state.count<0||state.count>3||(state.day===""&&state.count!==0))throw Error("Invalid publish state");
 validateFeed(feed);
 const ids=new Set(feed.posts.map(p=>p.id)),qids=new Set();
 for(const e of queue.entries){
  if(!e||!e.post||typeof e.post.id!=="string"||qids.has(e.post.id)||ids.has(e.post.id)||!["character","human"].includes(e.post.kind)||typeof e.releaseAt!=="string"||!Number.isFinite(Date.parse(e.releaseAt))||e.post.published!==e.releaseAt||typeof e.sha256!=="string"||!(/^[a-f0-9]{64}$/.test(e.sha256))||digest(JSON.stringify(e.post))!==e.sha256)throw Error("Invalid, changed or duplicate approved entry");
  validateFeed({version:1,posts:[e.post]});qids.add(e.post.id)
 }
 const day=new Date(now+9*3600000).toISOString().slice(0,10);
 if(state.day>day)throw Error("Clock rollback");
 const count=state.day===day?state.count:0;
 if(count>=3)return {reason:"daily-limit"};
 const next=[...queue.entries].sort((a,b)=>Date.parse(a.releaseAt)-Date.parse(b.releaseAt)||a.post.id.localeCompare(b.post.id)).find(e=>Date.parse(e.releaseAt)<=now);
 if(!next)return {reason:"not-due"};
 const result={...feed,posts:[next.post,...feed.posts]};validateFeed(result);
 return {reason:"due",id:next.post.id,feed:result,queue:{version:1,state:{day,count:count+1},entries:queue.entries.filter(e=>e.post.id!==next.post.id)}};
}
export {planPublication};
