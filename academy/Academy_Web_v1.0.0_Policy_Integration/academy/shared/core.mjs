export const examples={cut:{name:'Cut',events:[{t:0,d:480,n:67},{t:480,d:20,n:71,orn:true},{t:500,d:500,n:67}]},tap:{name:'Tap / Strike',events:[{t:0,d:480,n:67},{t:480,d:20,n:66,orn:true},{t:500,d:500,n:67}]},slide:{name:'Slide',events:[{t:0,d:500,n:66},{t:500,d:500,n:67,from:66,glide:100}]}};
// Timings are illustrative, not prescriptive performance measurements.
const E=(t,d,n,orn=false)=>({t,d,n,orn});
Object.assign(examples,{
 doublecut:{name:'Double Cut',events:[E(0,460,67),E(460,15,71,true),E(475,25,67),E(500,15,69,true),E(515,485,67)]},
 longroll:{name:'Long Roll',events:[E(0,250,67),E(250,20,71,true),E(270,210,67),E(480,20,66,true),E(500,250,67)]},
 shortroll:{name:'Short Roll',events:[E(0,20,71,true),E(20,210,67),E(230,20,66,true),E(250,250,67)]},
 triplet:{name:'Triplet',events:[E(0,500/3,67),E(500/3,500/3,69),E(1000/3,500/3,67)]},
 vibrato:{name:'Finger Vibrato',events:[{t:0,d:1000,n:67,vibrato:true}]},
 crann:{name:'Crann',events:[E(0,230,62),E(230,20,67,true),E(250,230,62),E(480,20,66,true),E(500,230,62),E(730,20,64,true),E(750,250,62)]}
});
// Highland pipe examples use nominal written pitch, not measured concert pitch.
const S=(t,d,n,orn=false)=>({t,d,n,orn,pipe:true});
export const pipeKeys=['doubling','grip','throw','birl','tachum'];
Object.assign(examples,{
 doubling:{name:'Doubling',events:[S(0,20,79,true),S(20,210,71),S(230,20,76,true),S(250,750,71)]},
 grip:{name:'Grip',events:[S(0,450,71),S(450,20,67,true),S(470,20,74,true),S(490,20,67,true),S(510,490,71)]},
 throw:{name:'Throw',events:[S(0,20,67,true),S(20,20,74,true),S(40,20,73,true),S(60,940,74)]},
 birl:{name:'Birl',events:[S(0,450,69),S(450,20,67,true),S(470,20,69),S(490,20,67,true),S(510,490,69)]},
 tachum:{name:'Tachum',events:[S(0,500,73),S(500,20,74,true),S(520,480,69)]}
});
// Standard static fingering, Highland Bagpipe Tutor p.5, order: thumb, upper three, lower four.
export const pipeFingers={67:[1,1,1,1,1,1,1,1],69:[1,1,1,1,1,1,1,0],71:[1,1,1,1,1,1,0,0],73:[1,1,1,1,1,0,0,1],74:[1,1,1,1,0,0,0,1],76:[1,1,1,0,1,1,1,0],78:[1,1,0,0,1,1,1,0],79:[1,0,0,0,1,1,1,0],81:[0,0,0,1,1,1,1,0]};
export function duration(events){return events.at(-1).t+events.at(-1).d}
export function eventsFor(key,orn){if(orn)return examples[key].events; if(pipeKeys.includes(key)){const n={doubling:71,grip:71,throw:74,birl:69,tachum:71}[key];return key==='tachum'?[S(0,500,73),S(500,500,69)]:[S(0,1000,n)];} if(key==='slide')return [E(0,500,66),E(500,500,67)];if(['longroll','shortroll','triplet','vibrato','crann'].includes(key))return [E(0,duration(examples[key].events),key==='crann'?62:67)];return [E(0,500,67),E(500,500,67)]}
export const hz=n=>440*2**((n-69)/12);
export function staffY(n){const map={62:110,64:100,66:90,67:80,69:70,71:60};return map[n]??({73:50,74:40,76:30,78:20,79:10,81:0})[n]}
// D whistle, first register; holes top to bottom, true = closed.
export const fingers={62:[1,1,1,1,1,1],64:[1,1,1,1,1,0],69:[1,1,0,0,0,0],66:[1,1,1,1,0,0],67:[1,1,1,0,0,0],71:[1,0,0,0,0,0]};
export function drawLegacy(events,active=-1){
 if(events[0].pipe)return drawPipe(events,active);
 if(events.length!==2 && (events.length!==3 || !events.some(e=>e.orn)) || events.some(e=>e.vibrato) || duration(events)!==1000 || events[0].n===62){return drawExpanded(events,active)}
 const slide=events.some(e=>e.glide), grace=events.find(e=>e.orn), notes=events.filter(e=>!e.orn);
 const ink='#222', gold='#a36d19', green='#23483b';
 const note=(n,x,i,small=false)=>{const y=staffY(n),r=small?4:8, c=small?gold:ink;return `<g stroke="${i===active?'#e7b747':'none'}" stroke-width="3" class="${i===active?'active':''}" fill="${c}" stroke="${c}"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${small?3:5}" transform="rotate(-18 ${x} ${y})"/><path d="M${x+r-1} ${y}v-${small?20:30}" fill="none"/>${small?`<path d="M${x+3} ${y-20}q12 6 5 15M${x-4} ${y-7}l15 -12" fill="none"/>`:''}</g>`};
 const a=notes[0],b=notes[1],ai=events.indexOf(a),bi=events.indexOf(b),gi=events.indexOf(grace);
 const score=`<g stroke="#555">${[20,40,60,80,100].map(y=>`<path d="M35 ${y}H380"/>`).join('')}<path d="M380 20V100"/></g><text x="5" y="87" font-size="65" fill="${ink}">𝄞</text><text x="51" y="55" font-size="20" fill="${ink}">2</text><text x="51" y="78" font-size="20" fill="${ink}">4</text>${a.n===66?'<text x="103" y="95" font-size="18" fill="#222">♯</text>':''}${note(a.n,125,ai)}${grace?`${grace.n===66?'<text x="218" y="95" font-size="15" fill="#222">♯</text>':''}${note(grace.n,240,gi,true)}<path d="M240 ${staffY(grace.n)+8}Q255 112 275 ${staffY(b.n)+8}" fill="none" stroke="${gold}"/>`:''}${note(b.n,275,bi)}${slide?'<path d="M238 96Q255 92 267 81" fill="none" stroke="#a36d19" stroke-width="2"/><text x="215" y="115" font-size="10" fill="#a36d19">slide</text>':''}`;
 const roll=events.map((e,i)=>{const x=75+e.t*.29,y=180-(e.n-66)*8,w=e.d*.29;return e.glide?`<path d="M${x} ${180-(e.from-66)*8}L${x+e.glide*.29} ${y}H${x+w}" stroke="${green}" stroke-width="7" fill="none" stroke="${i===active?'#e7b747':'none'}" stroke-width="3" class="${i===active?'active':''}"/>`:`<rect x="${x}" y="${y-3}" width="${w}" height="7" fill="${e.orn?gold:green}" stroke="${i===active?'#e7b747':'none'}" stroke-width="3" class="${i===active?'active':''}"/>`}).join('');
 return `<svg viewBox="0 0 400 210" role="img" aria-label="2/4拍子の練習譜と時間軸">${score}<g stroke="#ccc">${[0,500,1000].map(t=>`<path d="M${75+t*.29} 130v60"/>`).join('')}</g>${roll}<text x="75" y="204" font-size="10" fill="#222">0 ms</text><text x="220" y="204" font-size="10" fill="#222">500</text><text x="350" y="204" font-size="10" fill="#222">1000</text></svg>`;
}
export function drawFingers(events,active=-1,elapsed=0){if(events[0].pipe)return drawPipeFingers(events,active);return `<svg viewBox="0 0 400 155" role="img" aria-label="Dホイッスルの第一オクターブ運指、黒丸は閉孔、白丸は開孔">${events.map((e,i)=>{const x=400*(i+.5)/events.length, transitioning=e.glide&&i===active&&elapsed-e.t<e.glide,n=transitioning?e.from:e.n;return `<g><rect x="${x-24}" y="5" width="48" height="145" rx="7" fill="${i===active?'#e9d5a9':'#eee9dc'}"/><text x="${x}" y="20" text-anchor="middle" font-size="12" fill="#222">${({62:'D4',64:'E4',66:'F♯4',67:'G4',69:'A4',71:'B4'})[n]}${e.glide?' ↗':''}</text>${fingers[n].map((closed,j)=>`<circle cx="${x}" cy="${34+j*19}" r="6" stroke="#23483b" stroke-width="2" fill="${closed?'#23483b':'#fff'}"/>`).join('')}</g>`}).join('')}</svg>`}

function drawExpanded(events,active){const total=duration(events), x=t=>65+310*t/total;return `<svg viewBox="0 0 400 220" role="img" aria-label="音高模式図と時間軸"><text x="12" y="14" font-size="11" fill="#222">音高模式図（音価の正式記譜ではない）</text><g stroke="#777">${[20,40,60,80,100].map(y=>`<path d="M35 ${y}H385"/>`).join('')}</g><text x="5" y="87" font-size="65" fill="#222">𝄞</text>${events.map((e,i)=>{const xx=65+310*(i+.5)/events.length,y=staffY(e.n);return `<g stroke="${i===active?'#e7b747':'none'}" stroke-width="3" class="${i===active?'active':''}" fill="${e.orn?'#a36d19':'#222'}">${e.n===66?`<text x="${xx-15}" y="${y+5}" font-size="13">♯</text>`:''}<ellipse cx="${xx}" cy="${y}" rx="${e.orn?4:7}" ry="4"/>${e.vibrato?`<text x="${xx}" y="${y-15}">~</text>`:''}</g>`}).join('')}${events.map((e,i)=>`<rect x="${x(e.t)}" y="${180-(e.n-62)*5}" width="${310*e.d/total}" height="7" fill="${e.orn?'#a36d19':'#23483b'}" stroke="${i===active?'#e7b747':'none'}" stroke-width="3" class="${i===active?'active':''}"/>`).join('')}<text x="65" y="210" font-size="11" fill="#222">0 ms</text><text x="340" y="210" font-size="11" fill="#222">${Math.round(total)} ms</text></svg>`}

function drawPipe(events,active){const total=duration(events);return `<svg viewBox="0 0 400 240" role="img" aria-label="Highland pipe nominal pitch timeline"><text x="12" y="15" font-size="11" fill="#222">Highland pipe — nominal pitch / schematic</text><g stroke="#777">${[35,55,75,95,115].map(y=>`<path d="M35 ${y}H385"/>`).join('')}</g><text x="5" y="102" font-size="65" fill="#222">𝄞</text>${events.map((e,i)=>{const x=65+310*(i+.5)/events.length,y=staffY(e.n)+15;return `<g fill="${e.orn?'#a36d19':'#222'}" stroke="${i===active?'#e7b747':'none'}" stroke-width="3" class="${i===active?'active':''}">${e.n===73||e.n===78?`<text x="${x-16}" y="${y+4}" font-size="13">♯</text>`:''}<ellipse cx="${x}" cy="${y}" rx="${e.orn?4:7}" ry="4"/></g>`}).join('')}${events.map((e,i)=>`<rect x="${65+310*e.t/total}" y="${220-(e.n-67)*5}" width="${310*e.d/total}" height="7" fill="${e.orn?'#a36d19':'#23483b'}" stroke="${i===active?'#e7b747':'none'}" stroke-width="3" class="${i===active?'active':''}"/>`).join('')}<text x="65" y="237" font-size="10">0 ms</text><text x="340" y="237" font-size="10">${total} ms</text></svg>`}
function drawPipeFingers(events,active){return `<svg viewBox="0 0 400 205" role="img" aria-label="Highland pipe standard static eight-hole fingering">${events.map((e,i)=>{const x=400*(i+.5)/events.length;return `<g><rect x="${x-22}" y="4" width="44" height="196" rx="6" fill="${i===active?'#e9d5a9':'#eee9dc'}"/><text x="${x}" y="17" text-anchor="middle" font-size="11">${({67:'low G',69:'low A',71:'B',73:'C♯',74:'D',76:'E',78:'F♯',79:'high G',81:'high A'})[e.n]}</text>${pipeFingers[e.n].map((c,j)=>`<circle cx="${x}" cy="${32+j*22}" r="6" stroke="#23483b" fill="${c?'#23483b':'white'}"/>${j===0?`<text x="${x+10}" y="36" font-size="9">T</text>`:''}`).join('')}</g>`}).join('')}</svg>`}

// Separate metrical skeleton from illustrative performance events.
export function draw(events,active=-1,key='cut'){
 const total=duration(events), pipe=!!events[0].pipe, plain=eventsFor(key,false), ink='#222', gold='#a36d19';
 const rhythm=key==='longroll'?[{n:67,v:1.5}]:key==='shortroll'?[{n:67,v:1}]:key==='triplet'&&events.length===3?[{n:67,v:.333},{n:69,v:.333},{n:67,v:.333}]:plain.map(e=>({n:e.n,v:e.d/500}));
 const y=n=>staffY(n)+30; const xs=rhythm.map((_,i)=>125+i*210/Math.max(1,rhythm.length));
 const note=(r,i)=>{const x=xs[i],yy=y(r.n),hollow=r.v>=2;return `<g stroke="${ink}" fill="${hollow?'#f8f4e8':ink}">${yy<=30?`<path d="M${x-12} 30h24"/>`:''}<ellipse cx="${x}" cy="${yy}" rx="8" ry="5" transform="rotate(-18 ${x} ${yy})"/><path d="M${x+7} ${yy}V${key==='triplet'&&rhythm.length===3?80:yy-30}" fill="none"/>${r.v===1.5?`<circle cx="${x+14}" cy="${yy-3}" r="2"/>`:''}${!pipe&&r.n===66?`<text x="${x-22}" y="${yy+5}" stroke="none" fill="${ink}">♯</text>`:''}</g>`};
 const meter=total===750?'3':total===500?'1':'2'; const trip=key==='triplet'&&rhythm.length===3;
 const skeleton=`<svg viewBox="0 0 400 170" role="img" aria-label="拍節骨格の五線譜"><text x="12" y="14" font-size="11">拍節骨格（装飾の実時間は下段）</text><g stroke="#555">${[50,70,90,110,130].map(v=>`<path d="M30 ${v}H385"/>`).join('')}<path d="M385 50V130"/></g><text x="8" y="117" font-size="65">𝄞</text>${pipe?'<text x="49" y="50" font-size="20">♯</text><text x="63" y="80" font-size="20">♯</text>':''}<text x="82" y="84" font-size="22">${meter}</text><text x="82" y="107" font-size="22">${total===750?'8':'4'}</text>${rhythm.map(note).join('')}${trip?`<path d="M${xs[0]+7} 80H${xs[2]+7}" stroke="#222" stroke-width="4"/><text x="${xs[1]}" y="69" font-size="13">3</text>`:''}<text x="12" y="158" font-size="10">四分音符 = 120 / 独自練習譜</text></svg>`;
 return skeleton+drawLegacy(events,active);
}

// Cut timing laboratory: return offset relative to nominal second beat.
export function cutTiming(length=20,offset=0){
 const clamp=(v,lo,hi,def)=>Number.isFinite(v)?Math.min(hi,Math.max(lo,v)):def;
 const d=clamp(length,5,100,20), end=500+clamp(offset,-80,80,0);
 return [E(0,end-d,67),E(end-d,d,71,true),E(end,1000-end,67)];
}

// Original teaching phrases, not transcriptions or regional performance claims.
export const rhythms={
 crannstudy:{meter:'2/4',bpm:60,unit:8,notes:[62,64,62],weights:[1.5,1,1.5]},
 reel:{meter:'4/4',bpm:112,unit:8,notes:[67,67,69,71,69,67,66,64],weights:[1,1,1,1,1,1,1,1]},
 jig:{meter:'6/8',bpm:100,unit:8,compound:true,notes:[67,67,71,69,66,64],weights:[1,1,1,1,1,1]},
 slip:{meter:'9/8',bpm:92,unit:8,compound:true,notes:[67,67,71,69,66,64,66,69,67],weights:[1,1,1,1,1,1,1,1,1]},
 hornpipe:{meter:'4/4',bpm:88,unit:8,notes:[67,67,69,71,69,67,66,64],weights:[1.5,.5,1.5,.5,1.5,.5,1.5,.5]},
 polka:{meter:'2/4',bpm:112,unit:8,notes:[67,67,69,66],weights:[1,1,1,1]},
 air:{meter:'自由拍',bpm:60,unit:8,notes:[67,67,71,69,64],weights:[2,3,2,1.5,3.5]},
 march:{meter:'2/4',bpm:84,unit:8,pipe:true,notes:[69,69,71,74],weights:[1.5,.5,1,1]},
 strathspey:{meter:'4/4',bpm:100,unit:8,pipe:true,notes:[69,69,71,74,76,74,71,69],weights:[.5,1.5,1.5,.5,.5,1.5,1.5,.5]}
};
// Illustrative style rules, not a transcription of regional practice.
const styleRules={reel:[4,6],jig:[3],slip:[3,6],hornpipe:[4,6],polka:[2],air:[2,4],march:[2],strathspey:[2,4,6]};
// Explicit educational choices, not authenticated regional transcriptions.
const plans={crannstudy:{0:'crann',2:'crann'},reel:{4:'shortroll',6:'tap'},jig:{3:'tap'},slip:{3:'tap',6:'cut'},hornpipe:{4:'longroll',6:'tap'},polka:{2:'tap'},air:{2:'longroll',4:'tap'},march:{2:'doubling'},strathspey:{2:'doubling',4:'grip',6:'doubling'}};
export function ornamentParts(n,d,kind,pipe){
 const upper=pipe?79:71, lower=({64:62,66:64,67:66,69:67,71:69})[n];
 const cut=Math.min(20,d*.1), main=(v)=>[n,v,false], grace=(pitch)=>[pitch,cut,true];
 if(kind==='tap'&&lower!==undefined)return [grace(lower),main(d-cut)];
 if(kind==='longroll'&&lower!==undefined&&upper>n)return [main((d-2*cut)/3),grace(upper),main((d-2*cut)/3),grace(lower),main((d-2*cut)/3)];
 if(kind==='shortroll'&&lower!==undefined&&upper>n)return [grace(upper),main((d-2*cut)/2),grace(lower),main((d-2*cut)/2)];
 if(kind==='crann'&&n===62&&!pipe)return [main((d-3*cut)/4),grace(67),main((d-3*cut)/4),grace(66),main((d-3*cut)/4),grace(64),main((d-3*cut)/4)];
 if(kind==='doubling'&&pipe&&n===71)return [grace(79),main((d-2*cut)/2),grace(76),main((d-2*cut)/2)];
 if(kind==='grip'&&pipe&&n>67)return [grace(67),grace(74),grace(67),main(d-3*cut)];
 if(kind==='birl'&&pipe&&n===69)return [main((d-2*cut)/3),grace(67),main((d-2*cut)/3),grace(67),main((d-2*cut)/3)];
 if(kind!=='none'&&upper>n)return [grace(upper),main(d-cut)];
 return [main(d)];
}
export function rhythmEvents(key,style,density=50){
 const r=rhythms[key],u=60000/r.bpm/(r.compound?3:2);let t=0;const out=[];
 r.notes.forEach((n,i)=>{const d=r.weights[i]*u,repeat=i>0&&n===r.notes[i-1],traditional=style==='traditional'||style==='creative'||style==='density';
 let kind=style==='plain'?'none':repeat?'cut':'none';
 if(traditional&&plans[key][i])kind=plans[key][i];
 if(traditional&&r.pipe&&repeat&&n===69)kind='birl';
 if(style==='creative'&&kind==='none'&&i%2===1)kind=r.pipe?'cut':'tap';
 if(style==='density'){const level=Math.max(0,Math.min(100,Number.isFinite(density)?density:50)); const rank=((i*7)%r.notes.length+1)/r.notes.length; if(level<50&&rank>level/50)kind='none'; if(level>50&&kind==='none'&&rank<=(level-50)/50)kind=r.pipe?'cut':(n===62?'crann':'tap'); if(level===0)kind='none';}
 const accent=traditional?(i%(r.compound?3:2)===0?1:.82):1;let pos=t;
 const parts=ornamentParts(n,d,kind,!!r.pipe);parts.forEach(([pitch,len,orn],j)=>{const end=j===parts.length-1?t+d:pos+len;out.push({t:pos,d:end-pos,n:pitch,orn,pipe:!!r.pipe,gain:accent,slot:i,kind});pos=end;});t+=d;
 });return out;
}
function drawRhythmTimeline(key,events,active){const r=rhythms[key],total=duration(events),x=t=>30+350*t/total;let t=0;const u=60000/r.bpm/(r.compound?3:2);const marks=r.weights.map((w,i)=>{const a=t;t+=w*u;return `<path d="M${x(a)} 24V120" stroke="#bbb"/><text x="${x(a)+3}" y="17" font-size="9">${i+1}</text>`}).join('');return `<svg viewBox="0 0 400 150" role="img" aria-label="旋律時間軸"><rect width="400" height="150" fill="#f8f4e8"/>${marks}${events.map((e,i)=>`<rect x="${x(e.t)}" y="${110-(e.n-62)*4}" width="${350*e.d/total}" height="7" fill="${e.orn?'#a36d19':'#23483b'}" stroke="${i===active?'#e7b747':'none'}" stroke-width="3" class="${i===active?'active':''}"/>`).join('')}<text x="30" y="140" font-size="10">${r.meter} / ${Math.round(total)} ms / 独自練習旋律</text></svg>`;}

// Written rhythm is independent of performed grace-note duration.
// Notation-only fragments: retain original playback slot identity.
export function engravingFragments(key){
 const r=rhythms[key], beat=r.compound?3:2;let pos=0;const out=[];
 r.weights.forEach((w,slot)=>{let left=w,first=true;while(left>1e-8){const room=beat-pos%beat;const limit=key==='air'?left:Math.min(left,room);const part=key==='air'?limit:[4,3,2,1.5,1,.5].find(v=>v<=limit+1e-8);if(!part)throw Error('Unsupported duration');out.push({slot,n:r.notes[slot],w:part,pos,first,tie:left>part+1e-8});pos+=part;left-=part;first=false;}});return out;
}
export function drawRhythm(key,events,active=-1){
 const r=rhythms[key], ink='#222',gold='#a36d19',y=n=>staffY(n)+45,beat=r.compound?3:2;
 const notes=engravingFragments(key);let cursor=120;
 for(const a of notes){a.ids=events.map((e,j)=>({e,j})).filter(({e})=>e.slot===a.slot);a.grace=a.first?a.ids.filter(({e})=>e.orn):[];cursor+=Math.max(65,48+a.grace.length*26);a.x=cursor;cursor+=35;}
 const width=cursor+25, groups=[];let g=[];for(const a of notes){if(key==='air'||a.w>1.5||g.length&&Math.floor(g[0].pos/beat)!==Math.floor(a.pos/beat)){if(g.length)groups.push(g);g=[];}if(key!=='air'&&a.w<=1.5)g.push(a);}if(g.length)groups.push(g);
 const beamGroups=groups.filter(g=>g.length>1);for(const a of notes){a.down=y(a.n)<=105;a.stem=y(a.n)+(a.down?34:-34);}
 for(const g of beamGroups){const down=g.reduce((s,a)=>s+y(a.n),0)/g.length<=105;const slope=Math.max(-.18,Math.min(.18,(y(g.at(-1).n)-y(g[0].n))/(g.at(-1).x-g[0].x)));const base=down?Math.max(...g.map(a=>y(a.n)+34-slope*(a.x-g[0].x))):Math.min(...g.map(a=>y(a.n)-34-slope*(a.x-g[0].x)));for(const a of g){a.down=down;a.stem=base+slope*(a.x-g[0].x);a.beamed=true;}}
 const glyph=(n,x,small,on,hollow=false)=>{const yy=y(n),c=on?'#c07819':small?gold:ink;let led='';for(let v=45;v>=yy;v-=20)led+=`<path d="M${x-11} ${v}h22"/>`;for(let v=165;v<=yy;v+=20)led+=`<path d="M${x-11} ${v}h22"/>`;return `<g fill="${hollow?'#f8f4e8':c}" stroke="${c}">${led}<ellipse cx="${x}" cy="${yy}" rx="${small?4:8}" ry="${small?3:5}" transform="rotate(-18 ${x} ${yy})"/></g>`;};
 const sx=a=>a.x+(a.down?-7:7), body=notes.map((a,i)=>{const yy=y(a.n),x=a.x,on=a.ids.some(({e,j})=>!e.orn&&j===active),flags=a.w===.5?2:a.w<=1.5?1:0;let out=glyph(a.n,x,false,on,a.w===4);if(key==='air')out+=`<text x="${x}" y="${yy+22}" font-size="11" text-anchor="middle">${a.w}×♪</text>`;else{out+=`<path d="M${sx(a)} ${yy}V${a.stem}" stroke="${ink}" stroke-width="1.5"/>`;if(a.w===1.5||a.w===3)out+=`<circle cx="${x+14}" cy="${yy%20===5?yy-7:yy}" r="2" fill="${ink}"/>`;if(!a.beamed)for(let k=0;k<flags;k++){const d=a.down?-1:1;out+=`<path d="M${sx(a)} ${a.stem+k*6*d}q15 ${8*d} 7 ${18*d}" fill="none" stroke="${ink}" stroke-width="2"/>`;}}
 const grace=a.grace;if(grace.length){const gx=k=>x-38-26*(grace.length-1-k),top=Math.min(...grace.map(({e})=>y(e.n)))-25;out+=grace.map(({e,j},k)=>{const xx=gx(k),gy=y(e.n),c=j===active?'#c07819':gold;return `<g data-grace-event="${j}">${glyph(e.n,xx,true,j===active)}<path d="M${xx+3} ${gy}V${top}" stroke="${c}"/>${grace.length===1?`<path d="M${xx+3} ${top}q10 5 4 12M${xx+3} ${top+5}q10 5 4 12" fill="none" stroke="${c}"/>`:''}</g>`}).join('');if(grace.length>1)out+=`<path d="M${gx(0)+3} ${top}H${gx(grace.length-1)+3}M${gx(0)+3} ${top+5}H${gx(grace.length-1)+3}" stroke="${gold}" stroke-width="3"/>`;}
 if(a.tie){const next=notes[i+1],d=a.down?-1:1;out+=`<path data-score-tie="${a.slot}" d="M${x+8} ${yy+d*8}Q${(x+next.x)/2} ${yy+d*26} ${next.x-8} ${yy+d*8}" fill="none" stroke="${ink}" stroke-width="1.6"/>`;}
 return `<g data-score-slot="${a.slot}">${out}<rect x="${x-30-grace.length*26}" y="0" width="${60+grace.length*26}" height="190" fill="transparent" style="cursor:pointer"/></g>`;}).join('');
 const beams=beamGroups.map(g=>{let out=`<path d="M${sx(g[0])} ${g[0].stem}L${sx(g.at(-1))} ${g.at(-1).stem}" stroke="${ink}" stroke-width="4"/>`;for(let i=0;i<g.length;i++){const a=g[i];if(a.w!==.5)continue;const prev=g[i-1],next=g[i+1],d=a.down?-7:7;if(prev?.w===.5)continue;const end=next?.w===.5?next:null;out+=`<path d="M${sx(a)} ${a.stem+d}L${end?sx(end):sx(a)+(i===0?14:-14)} ${end?end.stem+d:a.stem+d}" stroke="${ink}" stroke-width="4"/>`;}return out;}).join('');
 const meter=r.meter.split('/'),barUnits=key==='air'?Infinity:Number(meter[0])*8/Number(meter[1]);const bars=notes.map((a,i)=>i<notes.length-1&&Math.abs((a.pos+a.w)/barUnits-Math.round((a.pos+a.w)/barUnits))<1e-8?`<path d="M${a.x+24} 65V145" stroke="${ink}"/>`:'').join('');
 return `<div class="score-scroll"><svg style="min-width:${width}px" viewBox="0 -30 ${width} 240" role="img" aria-label="練習旋律の五線譜"><rect y="-30" width="${width}" height="240" fill="#f8f4e8"/>${[65,85,105,125,145].map(v=>`<path d="M25 ${v}H${width-15}" stroke="#777"/>`).join('')}<text x="5" y="132" font-size="65">𝄞</text><text x="45" y="70" font-size="20">♯</text>${r.pipe?'<text x="58" y="100" font-size="20">♯</text>':''}${key==='air'?'<text x="85" y="20" font-size="12">自由拍・音価近似</text>':`<text x="80" y="99" font-size="20">${meter[0]}</text><text x="80" y="122" font-size="20">${meter[1]}</text><path d="M${width-15} 65V145" stroke="${ink}"/>`}${body}${beams}${bars}<text x="110" y="205" font-size="11">独自練習譜・装飾音は所属音価の前に集約</text></svg></div>`+`<div class="muted">分節順序：${events.map((e,j)=>`<span style="color:${j===active?'#d7ad58':e.orn?'#cda65b':'inherit'}">${e.n}${e.orn?'*':''}</span>`).join(' → ')} (* 装飾 / MIDI)</div>`+drawRhythmTimeline(key,events,active);
}

export function ornamentStats(events){const total=duration(events),graces=events.filter(e=>e.orn),slots=new Set(events.map(e=>e.slot));return {count:graces.length,occupied:graces.reduce((a,e)=>a+e.d,0),total,decorated:new Set(graces.map(e=>e.slot)).size,slots:slots.size};}

// MIDI transport preserves elapsed time with the selected quarter-note tempo.
export const midiPPQ=960;
export function midiConfig(key=null,velocity=100){const r=rhythms[key],us=r?Math.round(60000000/r.bpm/(r.compound?1.5:1)):500000;return {us,meter:r&&key!=='air'?r.meter.split('/').map(Number):null,velocity};}
export function midiRows(events,c=midiConfig()){let last=0;return events.map(e=>{const start=Math.max(last,Math.round(e.t*960000/c.us)),end=Math.max(start+1,Math.round((e.t+e.d)*960000/c.us));last=end;return {start,end,note:e.n,velocity:Math.max(1,Math.min(127,Math.round(80*(e.gain??1)*(e.orn?c.velocity/100:1)))),orn:!!e.orn};});}
export function midiFile(events,c=midiConfig()){const rows=midiRows(events,c),u=c.us,track=[0,255,81,3,(u>>16)&255,(u>>8)&255,u&255];if(c.meter)track.push(0,255,88,4,c.meter[0],Math.log2(c.meter[1]),c.meter[1]===8&&c.meter[0]%3===0?36:24,8);let last=0;const vlq=n=>{const a=[n&127];while((n>>=7)>0)a.unshift((n&127)|128);return a;};for(const r of rows){track.push(...vlq(r.start-last),144,r.note,r.velocity,...vlq(r.end-r.start),128,r.note,0);last=r.end;}track.push(0,255,47,0);const l=track.length;return new Uint8Array([77,84,104,100,0,0,0,6,0,0,0,1,3,192,77,84,114,107,(l>>>24)&255,(l>>>16)&255,(l>>>8)&255,l&255,...track]);}
export function drawMidi(events,active=-1,c=midiConfig()){const rows=midiRows(events,c),lo=Math.min(...rows.map(r=>r.note))-1,hi=Math.max(...rows.map(r=>r.note))+1,total=rows.at(-1).end,w=760,h=(hi-lo+1)*18+28,x=t=>55+690*t/total,y=n=>8+(hi-n)*18;return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="MIDI piano roll"><rect width="${w}" height="${h}" fill="#f8f4e8"/>${Array.from({length:hi-lo+1},(_,i)=>{const n=hi-i;return `<rect x="55" y="${y(n)}" width="690" height="18" fill="${[1,3,6,8,10].includes(n%12)?'#ddd8cc':'#eee9df'}"/><text x="8" y="${y(n)+13}" font-size="11">${n}</text>`}).join('')}${rows.map((r,i)=>`<rect x="${x(r.start)}" y="${y(r.note)+2}" width="${Math.max(1,x(r.end)-x(r.start))}" height="14" fill="${r.orn?'#a36d19':'#23483b'}" stroke="${i===active?'#e7b747':'none'}" stroke-width="3"><title>${r.start}–${r.end} ticks / velocity ${r.velocity}</title></rect>`).join('')}<text x="55" y="${h-4}" font-size="11">0 ticks</text><text x="745" y="${h-4}" text-anchor="end" font-size="11">${total} ticks</text></svg>`;}

// Optional expressive export: monophonic channel 1, RPN bend range ±2 semitones.
export function expressiveMidi(events,c=midiConfig(),expression=100,delay=0){
 const rows=midiRows(events,c),u=c.us,track=[0,255,81,3,(u>>16)&255,(u>>8)&255,u&255];
 if(c.meter)track.push(0,255,88,4,c.meter[0],Math.log2(c.meter[1]),c.meter[1]===8&&c.meter[0]%3===0?36:24,8);
 const vlq=n=>{const a=[n&127];while((n>>=7)>0)a.unshift((n&127)|128);return a;};
 let last=0;const emit=(t,...bytes)=>{track.push(...vlq(t-last),...bytes);last=t;};
 for(const [cc,v] of [[101,0],[100,0],[6,2],[38,0],[101,127],[100,127],[11,Math.max(0,Math.min(127,Math.round(expression)))]])emit(0,176,cc,v);
 const shift=Math.round(Math.max(0,Math.min(100,delay))*960000/u);
 const bend=(t,s)=>{const v=Math.max(0,Math.min(16383,Math.round(8192+s*4096)));emit(t,224,v&127,v>>7);};
 rows.forEach((r,i)=>{const e=events[i],a=Math.max(last,r.start-shift),b=Math.max(a+1,r.end-shift);bend(a,e.glide?e.from-e.n:0);emit(a,144,r.note,r.velocity);
 if(e.glide||e.vibrato){const span=e.glide?Math.min(e.glide,e.d):e.d;for(let ms=10;ms<span;ms+=10){const t=Math.min(b-1,a+Math.round(ms*960000/u));if(t>last)bend(t,e.glide?(e.from-e.n)*(1-ms/span):-.18*(1-Math.cos(2*Math.PI*5*ms/1000))/2);}if(e.glide){const t=Math.min(b-1,a+Math.round(span*960000/u));if(t>=last)bend(t,0);}}
 emit(b,128,r.note,0);bend(b,0);});
 track.push(0,255,47,0);const l=track.length;return new Uint8Array([77,84,104,100,0,0,0,6,0,0,0,1,3,192,77,84,114,107,(l>>>24)&255,(l>>>16)&255,(l>>>8)&255,l&255,...track]);
}
// Metrical skeleton only; no fabricated conventional ornament notation.
export function musicXml(key,events=null){
 const r=rhythms[key];if(!r||key==='air')throw Error('Metered rhythm required');
 const [beats,beatType]=r.meter.split('/').map(Number),bar=beats*8/beatType;
 const pitch=n=>{const steps=['C','C','D','D','E','F','F','G','G','A','A','B'],pc=n%12;return `<pitch><step>${steps[pc]}</step>${[1,3,6,8,10].includes(pc)?'<alter>1</alter>':''}<octave>${Math.floor(n/12)-1}</octave></pitch>`;};
 const types={0.5:'16th',1:'eighth',1.5:'eighth',2:'quarter',3:'quarter',4:'half'};
 const fragments=engravingFragments(key);let measures=[],body='',pos=0;
 for(const a of fragments){if(a.first&&events){for(const e of events.filter(e=>e.slot===a.slot&&e.orn))body+=`<note><grace/>${pitch(e.n)}<type>16th</type></note>`;}
 const stop=!a.first,start=a.tie;body+=`<note>${pitch(a.n)}<duration>${a.w*2}</duration>${stop?'<tie type="stop"/>':''}${start?'<tie type="start"/>':''}<type>${types[a.w]}</type>${a.w===1.5||a.w===3?'<dot/>':''}${stop||start?`<notations>${stop?'<tied type="stop"/>':''}${start?'<tied type="start"/>':''}</notations>`:''}</note>`;
 pos+=a.w;if(Math.abs(pos/bar-Math.round(pos/bar))<1e-8){measures.push(body);body='';}}
 if(body)measures.push(body);
 const attrs=`<attributes><divisions>4</divisions><key><fifths>${r.pipe?2:1}</fifths></key><time><beats>${beats}</beats><beat-type>${beatType}</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes><direction><sound tempo="${r.bpm*(r.compound?1.5:1)}"/></direction>`;
 return `<?xml version="1.0" encoding="UTF-8"?><score-partwise version="4.0"><part-list><score-part id="P1"><part-name>Academy ${key}</part-name></score-part></part-list><part id="P1">${measures.map((m,i)=>`<measure number="${i+1}">${i===0?attrs:''}${m}</measure>`).join('')}</part></score-partwise>`;
}

// Continuous phase educational model; times in seconds relative to playback start.
export function audioPlan(events,rate){
 const points=[]; const total=duration(events)/1000/rate;
 for(const e of events){const a=e.t/1000/rate,b=(e.t+e.d)/1000/rate,amp=.16*(e.gain??1),prev=points.at(-1);
 const f=hz(e.from??e.n); points.push({t:a,f,g:prev?prev.g:0,kind:'set'});
 const ramp=Math.min(.002,(b-a)/3); points.push({t:a+ramp,f:e.glide?hz(e.from+(e.n-e.from)*ramp*1000*rate/e.glide):f,g:amp,kind:'ramp'});
 if(e.glide){const end=Math.min(b,a+e.glide/1000/rate);if(end>a+ramp)points.push({t:end,f:hz(e.n),g:amp,kind:'ramp'});}
 if(e.vibrato){for(let ms=5;ms<e.d;ms+=5){const t=a+ms/1000/rate;if(t<=a+ramp)continue;const v=(1-Math.cos(2*Math.PI*5*ms/1000))/2;points.push({t,f:hz(e.n)*2**(-18*v/1200),g:amp*(1-.08*v),kind:'ramp'});}}
 points.push({t:b,f:points.at(-1).f,g:points.at(-1).g,kind:'ramp'});
 }
 return {total,points};
}

// Illustrative harmonic profiles, not measured instrument responses.
export const timbres={sine:[1],whistle:[1,.18,.08,.025],flute:[1,.32,.12,.06,.025],uilleann:[1,.65,.43,.27,.19,.12,.08],highland:[1,.78,.56,.4,.28,.2,.14,.1]};
export function timbreWave(ctx,key){if(key==='sine')return null;const a=timbres[key]??timbres.sine;return ctx.createPeriodicWave(new Float32Array(a.length+1),Float32Array.from([0,...a]));}

// Optional illustrative acoustic layers; zero controls retain the previous signal path.
export const acousticProfiles={sine:{attack:.005,release:.005,breath:0,reed:0,drones:[]},whistle:{attack:.012,release:.009,breath:.035,reed:0,drones:[]},flute:{attack:.025,release:.018,breath:.055,reed:0,drones:[]},uilleann:{attack:.014,release:.012,breath:0,reed:.12,drones:[38,50,62]},highland:{attack:.009,release:.008,breath:0,reed:.18,drones:[45,57,57]}};
export function acousticPlan(key,enabled,breath,reed,drone,total){const p=acousticProfiles[key]??acousticProfiles.sine,unit=v=>Math.max(0,Math.min(1,Number(v)||0));return {attack:Math.min(total/3,enabled?p.attack:.005),release:Math.min(total/3,enabled?p.release:.005),noise:enabled?p.breath*unit(breath):0,reed:enabled?p.reed*unit(reed):0,drones:enabled?p.drones.map(n=>({f:hz(n),g:.025*unit(drone)})).filter(d=>d.g>0):[]};}

// Reference-guided local spectral peak tracking, not blind F0 detection.
export function harmonicTrack(b,bin,reference,max=8000){
 if(!Number.isFinite(bin)||bin<=0||!Number.isFinite(reference)||reference<=0)return [];
 const out=[];
 for(let h=1;h<=8&&h*reference<=max;h++){
  const target=h*reference, radius=Math.max(bin*1.5,target*.035);
  let k=-1,peak=-Infinity;
  for(let i=Math.max(1,Math.ceil((target-radius)/bin));i<=Math.min(b.length-2,Math.floor((target+radius)/bin),Math.floor(max/bin));i++){
   if(Number.isFinite(b[i])&&b[i]>peak&&b[i]>=b[i-1]&&b[i]>=b[i+1]){k=i;peak=b[i];}
  }
  if(k<0||peak< -85){out.push({h,target,f:null,db:null,cents:null});continue;}
  const l=b[k-1],r=b[k+1],den=l-2*peak+r;
  const offset=Number.isFinite(den)&&den<0?Math.max(-.5,Math.min(.5,.5*(l-r)/den)):0;
  const f=(k+offset)*bin;
  out.push({h,target,f,db:peak,cents:1200*Math.log2(f/target)});
 }
 return out;
}

// Blind normalized autocorrelation, bounded lag search, earliest strong local peak.
export function independentPitch(a,sr){
 if(!Number.isFinite(sr)||sr<=0||a.length<64)return null;
 const stride=Math.max(1,Math.floor(sr/12000)), rate=sr/stride, x=[];
 for(let i=0;i+stride<=a.length;i+=stride){let v=0;for(let j=0;j<stride;j++){if(!Number.isFinite(a[i+j]))return null;v+=a[i+j];}x.push(v/stride);}
 const mean=x.reduce((s,v)=>s+v,0)/x.length;let energy=0;for(let i=0;i<x.length;i++){x[i]-=mean;energy+=x[i]*x[i];}if(energy/x.length<1e-8)return null;
 const lo=Math.max(2,Math.floor(rate/1200)),hi=Math.min(Math.ceil(rate/70),Math.floor(x.length/2)-1);if(hi<=lo)return null;
 const c=new Float64Array(hi+2);for(let lag=lo-1;lag<=hi+1;lag++){let ab=0,aa=0,bb=0;for(let i=0;i<x.length-lag;i++){const u=x[i],v=x[i+lag];ab+=u*v;aa+=u*u;bb+=v*v;}c[lag]=aa*bb>0?ab/Math.sqrt(aa*bb):0;}
 let best=0;for(let k=lo;k<=hi;k++)if(c[k]>=c[k-1]&&c[k]>=c[k+1])best=Math.max(best,c[k]);if(best<.65)return null;
 for(let k=lo;k<=hi;k++)if(c[k]>=Math.max(.65,best*.93)&&c[k]>=c[k-1]&&c[k]>=c[k+1]){const den=c[k-1]-2*c[k]+c[k+1],off=den<0?Math.max(-.5,Math.min(.5,.5*(c[k-1]-c[k+1])/den)):0;const f=rate/(k+off);return {f,confidence:Math.min(1,c[k])};}return null;
}

// Explicit educational ornament assignments; no fallback substitution.
export function composerChoices(key,i){const r=rhythms[key],n=r.notes[i];return ['none',...(r.pipe?[...(n<79?['cut']:[]),...(n===71?['doubling']:[]),...(n>67?['grip']:[]),...(n===69?['birl']:[])]:[...(n<71?['cut']:[]),...([64,66,67,69,71].includes(n)?['tap']:[]),...([64,66,67,69].includes(n)&&r.weights[i]>=2?['shortroll']:[]),...([64,66,67,69].includes(n)&&r.weights[i]>=3?['longroll']:[]),...(n===62&&r.weights[i]>=1.5?['crann']:[])])];}
export function composerEvents(key,assignments){return rhythmEvents(key,'plain').flatMap(e=>{const kind=assignments[e.slot]??'none';if(!composerChoices(key,e.slot).includes(kind))throw Error('Invalid ornament');let pos=e.t;const parts=ornamentParts(e.n,e.d,kind,e.pipe);return parts.map(([n,d,orn],i)=>{const end=i===parts.length-1?e.t+e.d:pos+d;const x={...e,t:pos,d:end-pos,n,orn,kind};pos=end;return x;});});}

// Deterministic educational sine rendering; independent of live acoustic layers.
export function educationalWav(events,rate=1,options=null){
 if(![.25,.5,.75,1].includes(rate))throw Error('Invalid speed');
 const {total,points}=audioPlan(events,rate),sr=48000,n=Math.ceil(total*sr);
 if(!Number.isFinite(n)||n<1||n>sr*300||!points.length)throw Error('Invalid duration');
 const b=new Uint8Array(44+n*2),v=new DataView(b.buffer),tag=(o,s)=>{for(let i=0;i<s.length;i++)b[o+i]=s.charCodeAt(i)};
 tag(0,'RIFF');v.setUint32(4,b.length-8,true);tag(8,'WAVE');tag(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);tag(36,'data');v.setUint32(40,n*2,true);
 let j=0,phase=0;const fade=Math.min(.005,total/3);
 const key=options?.key??'sine';if(!Object.hasOwn(timbres,key))throw Error('Invalid timbre');
 const p=acousticPlan(key,!!options?.enabled,options?.breath,options?.reed,options?.drone,total),aH=timbres[key].map((v,i)=>v*(1+p.reed*i)),norm=aH.reduce((a,b)=>a+b,0);let seed=12345,z1=0,z2=0;
 const w=2*Math.PI*2400/sr,alpha=Math.sin(w)/1.4,b0=alpha/(1+alpha),a1=-2*Math.cos(w)/(1+alpha),a2=(1-alpha)/(1+alpha);
 for(let i=0;i<n;i++){const t=i/sr;while(j+1<points.length&&points[j+1].t<=t)j++;const a=points[j],z=points[j+1]??a,u=z.kind==='ramp'&&z.t>a.t?Math.max(0,Math.min(1,(t-a.t)/(z.t-a.t))):0;const f=a.f+(z.f-a.f)*u,g=a.g+(z.g-a.g)*u;let x;if(key==='sine'){x=Math.sin(phase)*g*Math.max(0,Math.min(1,t/fade,(n-1-i)/sr/fade));}else{let tone=0;for(let h=0;h<aH.length;h++)if((h+1)*f<sr/2)tone+=aH[h]*Math.sin((h+1)*phase);let noise=0;if(p.noise){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const input=seed/2147483648-1;noise=b0*input+z1;z1=-a1*noise+z2;z2=-b0*input-a2*noise;}let drone=0;for(const d of p.drones)drone+=d.g*(2/Math.PI)*Math.asin(Math.sin(2*Math.PI*d.f*t));x=(tone/norm*g+noise*p.noise+drone)*Math.max(0,Math.min(1,t/p.attack,(n-1-i)/sr/p.release));}if(!Number.isFinite(x)||!Number.isFinite(f))throw Error('Invalid audio');v.setInt16(44+i*2,Math.round(Math.max(-1,Math.min(1,x))*32767),true);phase=(phase+2*Math.PI*f/sr)%(2*Math.PI);}
 return b;
}

// ZIP32 STORE, ASCII safe filenames, bounded package size.
export function materialZip(entries){
 const enc=new TextEncoder(),seen=new Set(),parts=[],central=[];let offset=0,cs=0;
 if(!Array.isArray(entries)||!entries.length||entries.length>32)throw Error('Invalid entries');
 const table=Uint32Array.from({length:256},(_,i)=>{for(let j=0;j<8;j++)i=(i>>>1)^((i&1)?0xedb88320:0);return i>>>0;});
 for(const [name,value] of entries){if(!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,100}$/.test(name)||seen.has(name))throw Error('Invalid filename');seen.add(name);
 const n=enc.encode(name),b=typeof value==='string'?enc.encode(value):value;if(!(b instanceof Uint8Array)||offset+b.length>64*1024*1024)throw Error('Invalid size');let crc=0xffffffff;for(const x of b)crc=(crc>>>8)^table[(crc^x)&255];crc=(crc^0xffffffff)>>>0;
 const h=new Uint8Array(30+n.length),v=new DataView(h.buffer);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(12,33,true);v.setUint32(14,crc,true);v.setUint32(18,b.length,true);v.setUint32(22,b.length,true);v.setUint16(26,n.length,true);h.set(n,30);
 const c=new Uint8Array(46+n.length),w=new DataView(c.buffer);w.setUint32(0,0x02014b50,true);w.setUint16(4,20,true);w.setUint16(6,20,true);w.setUint16(14,33,true);w.setUint32(16,crc,true);w.setUint32(20,b.length,true);w.setUint32(24,b.length,true);w.setUint16(28,n.length,true);w.setUint32(42,offset,true);c.set(n,46);parts.push(h,b);central.push(c);offset+=h.length+b.length;cs+=c.length;
 }const end=new Uint8Array(22),e=new DataView(end.buffer);e.setUint32(0,0x06054b50,true);e.setUint16(8,entries.length,true);e.setUint16(10,entries.length,true);e.setUint32(12,cs,true);e.setUint32(16,offset,true);const out=new Uint8Array(offset+cs+22);let pos=0;for(const b of [...parts,...central,end]){out.set(b,pos);pos+=b.length;}return out;
}
