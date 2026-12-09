function checkRequest(method,host,origin,token,expectedHost,expectedToken){
 if(host!==expectedHost)return false;
 if(method==="GET")return token===expectedToken;
 return method==="POST"&&origin==="http://"+expectedHost&&token===expectedToken;
}

function checkedOptions(x,topics){
 if(!x||!["template","gemini"].includes(x.provider)||!Object.hasOwn(topics,x.topic)||!["haruka","yasaharu"].includes(x.lead)||typeof x.memory!=="boolean"||(x.provider==="template"&&x.memory))throw Error("Invalid generation options");
 return {provider:x.provider,topic:x.topic,lead:x.lead,memory:x.memory};
}

function checkEdit(x,currentHash){
 if(!x||x.hash!==currentHash||!Array.isArray(x.turns))throw Error("Draft changed or invalid edit");
 return x.turns;
}
export {checkRequest,checkedOptions,checkEdit};
