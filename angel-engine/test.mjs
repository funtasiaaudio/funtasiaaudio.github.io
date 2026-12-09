import assert from "node:assert/strict";
import {topics,validateTurns,buildDraft,makePost,appendPost,templateTurns} from "./core.mjs";
for(const topic of Object.keys(topics))for(const lead of ["haruka","yasaharu"])assert.equal(validateTurns(templateTurns(topic,lead),lead).length,2);
const turns=templateTurns("music","haruka"),date="2026-12-09T00:00:00Z",id="angel-00000000-0000-4000-8000-000000000001",d=buildDraft(turns,"music","haruka",id,date,"template"),p=makePost(d,date),feed={version:1,posts:[]};
assert.equal(p.kind,"character");assert.equal(p.replies[0].author,"yasaharu");assert.equal(appendPost(feed,p).posts.length,1);assert.equal(feed.posts.length,0);assert.throws(()=>appendPost({version:1,posts:[p]},p));
for(const bad of [[turns[0]],[turns[0],turns[0]],[{...turns[0],author:"official"},turns[1]],[{...turns[0],ja:"<script>"},turns[1]],[{...turns[0],en:"https://example.com"},turns[1]],[{...turns[0],ja:""},turns[1]],[{...turns[0],ja:"a".repeat(321)},turns[1]],[{...turns[0],source:"x"},turns[1]]])assert.throws(()=>validateTurns(bad,"haruka"));
assert.throws(()=>makePost({...d,status:"published"},date));console.log("Angel Engine core checks passed");
