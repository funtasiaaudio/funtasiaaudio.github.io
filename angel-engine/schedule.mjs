function scheduleConfig(x,topics){
 if(!x||x.version!==1||typeof x.enabled!=="boolean"||!["template","gemini"].includes(x.provider)||!Number.isInteger(x.maxAttemptsPerDay)||x.maxAttemptsPerDay<1||x.maxAttemptsPerDay>5||!Array.isArray(x.slots)||x.slots.length<1||x.slots.length>8||!Array.isArray(x.topics)||x.topics.length<1||x.topics.length>16||x.topics.some(t=>!Object.hasOwn(topics,t))||new Set(x.topics).size!==x.topics.length||typeof x.memory!=="boolean"||(x.provider==="template"&&x.memory))throw Error("Invalid schedule config");
 if(x.slots.some(s=>typeof s!=="string"||!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s))||new Set(x.slots).size!==x.slots.length)throw Error("Invalid schedule times");
 const slots=[...x.slots].sort();const mins=slots.map(s=>Number(s.slice(0,2))*60+Number(s.slice(3)));
 if(mins.some((n,i)=>i>0&&n-mins[i-1]<15)||1440+mins[0]-mins.at(-1)<15)throw Error("Slots must be at least 15 minutes apart");
 return {version:1,enabled:x.enabled,provider:x.provider,maxAttemptsPerDay:x.maxAttemptsPerDay,slots,topics:[...x.topics],memory:x.memory};
}

function clockJst(now){
 if(!Number.isFinite(now))throw Error("Invalid clock");
 const d=new Date(now+9*3600000);if(!Number.isFinite(d.getTime()))throw Error("Invalid clock");
 return {day:d.toISOString().slice(0,10),minute:d.getUTCHours()*60+d.getUTCMinutes()};
}

function scheduleState(x){
 if(!x||x.version!==1||typeof x.day!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(x.day)||!Number.isInteger(x.attempts)||x.attempts<0||x.attempts>5||!Array.isArray(x.used)||x.used.length!==x.attempts||x.used.some(s=>typeof s!=="string"||!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s))||new Set(x.used).size!==x.used.length)throw Error("Invalid scheduler state");
 return {version:1,day:x.day,attempts:x.attempts,used:[...x.used]};
}

function planSchedule(config,state,now,pending,stopped){
 const c=clockJst(now);if(stopped||!config.enabled)return {reason:"disabled"};
 if(state&&state.day>c.day)return {reason:"clock-rollback"};
 const day=state&&state.day===c.day?scheduleState(state):{version:1,day:c.day,attempts:0,used:[]};
 if(pending)return {reason:"pending-review"};
 if(day.attempts>=config.maxAttemptsPerDay)return {reason:"daily-limit"};
 const slot=config.slots.find(s=>{const m=Number(s.slice(0,2))*60+Number(s.slice(3));return c.minute>=m&&c.minute<m+15&&!day.used.includes(s)});
 if(!slot)return {reason:"outside-slot"};
 const serial=Math.floor(Date.parse(c.day+"T00:00:00Z")/86400000)+day.attempts;
 const index=((serial%config.topics.length)+config.topics.length)%config.topics.length;
 return {reason:"due",slot,provider:config.provider,topic:config.topics[index],lead:serial%2===0?"haruka":"yasaharu",memory:config.memory,next:{version:1,day:c.day,attempts:day.attempts+1,used:[...day.used,slot]}};
}
export {scheduleConfig,clockJst,scheduleState,planSchedule};
