/* Shared instrument-family taxonomy for both Fantasia catalog views.
 * Add new library keys here. Multi-family instruments may appear in multiple filters.
 * Unknown keys remain visible in All and Other. */
(function(){
 'use strict';
 const groups={
  "strings": "arcia-arpasauro arcia-taishogoto selene-strings selene-erhu arcia-nyckelharpa luciela-celtic-harp mireille-acoustic-bass mireille-electric-bass fiora-electric-guitar fiora-acoustic-guitar laviera-guitar-headstocks luciela-harp luciela-hammered-dulcimer luciela-gayageum ivelle-geomungo luciela-yanggeum fiora-mandolin orphina-hurdy-gurdy amalie-santoor voleria-nordic-strings neveria-haegeum lisetta-ajaeng luciela-qanun miore-psaltery ivel-zither ivel-persian-tar luciela-kantele adelina-lyre amalie-dan-tranh ivelle-sitar",
  "winds": "leonia-brass lumina-woodwinds lumina-pan-flute lumina-danso lumina-sogeum adelina-taepyeongso valeria-tungso ernesta-sacred-winds lumina-daegeum lumina-quena lumina-native-flutes lumina-ancient-flutes voleria-war-horn neveria-duduk elysia-accordion elysia-harmonica elysia-concertina ivel-bagpipes lisetta-squidpipes arcia-hun arcia-celtic-winds teresia-church-organ teresia-regal amalie-glass-bottles neveria-death-whistle teresia-saenghwang lumina-piri",
  "keyboards": "luciela-grand selene-piano neveria-phantom-piano myrie-harpsichord myrie-clavichord luciela-celesta teresia-church-organ teresia-regal elysia-accordion elysia-concertina elysia-toy-piano",
  "percussion": "valeria-dagu arcia-arpasauro noela-janggu neveria-pyeonjong noela-samulnori ernesta-pyeongyeong orphina-tabla soleria-bhangra-beats noela-orchestral-percussion soleria-latin-percussion soleria-african-percussion soleria-balafon noela-acoustic-drums luciela-hammered-dulcimer luciela-yanggeum orphina-gamelan laviera-epic-percussion rizetta-dark-percussion amalie-handpan amalie-santoor neveria-bells neveria-carillon luciela-celesta ivel-celtic-percussion fiora-cactus amalie-bamboo-xylophone amalie-tongue-drum arcia-springs ivelle-shishi-odoshi miore-suikinkutsu ivelle-washi-tubes amalie-glass-bottles laviera-ice-percussion laviera-porcelain-percussion laviera-guitar-headstocks miore-clockwork-percussion arcia-typewriter luciela-quartz-crystal",
  "voices": "ernesta-choir shaman-khoomei",
  "other": "miore-glass-harp miore-glass-armonica elysia-music-box fiora-cactus lisetta-daxophone arcia-springs ivelle-shishi-odoshi miore-suikinkutsu ivelle-washi-tubes miore-clockwork-percussion arcia-typewriter luciela-quartz-crystal miore-dry-ice-bass"
};
 const keys=Object.keys(groups);
 const labels={
  "ja": [
    "楽器の種類",
    "すべて",
    "弦楽器",
    "管楽器",
    "鍵盤楽器",
    "打楽器",
    "声・合唱",
    "その他",
    "製品名で検索",
    "表示中",
    "該当するライブラリーはありません。"
  ],
  "en": [
    "Instrument family",
    "All",
    "Strings",
    "Winds",
    "Keyboards",
    "Percussion",
    "Voices & Choir",
    "Other",
    "Search libraries",
    "Showing",
    "No matching libraries."
  ],
  "de": [
    "Instrumentengruppe",
    "Alle",
    "Saiteninstrumente",
    "Blasinstrumente",
    "Tasteninstrumente",
    "Schlaginstrumente",
    "Stimmen & Chor",
    "Sonstige",
    "Bibliotheken suchen",
    "Anzeige",
    "Keine passenden Bibliotheken."
  ],
  "fr": [
    "Famille d’instruments",
    "Tout",
    "Cordes",
    "Vents",
    "Claviers",
    "Percussions",
    "Voix et chœurs",
    "Autres",
    "Rechercher une bibliothèque",
    "Affichage",
    "Aucune bibliothèque correspondante."
  ],
  "ru": [
    "Группа инструментов",
    "Все",
    "Струнные",
    "Духовые",
    "Клавишные",
    "Ударные",
    "Голоса и хор",
    "Другие",
    "Поиск библиотек",
    "Показано",
    "Нет подходящих библиотек."
  ],
  "zh-cn": [
    "乐器分类",
    "全部",
    "弦乐器",
    "管乐器",
    "键盘乐器",
    "打击乐器",
    "人声与合唱",
    "其他",
    "搜索音色库",
    "显示",
    "没有匹配的音色库。"
  ]
};
 const t=labels[(document.documentElement.lang||'en').toLowerCase()]||labels.en;
 const sets=Object.fromEntries(keys.map(k=>[k,new Set(groups[k].split(' '))]));
 function families(key){const hits=keys.filter(k=>sets[k].has(key));return hits.length?hits:['other'];}
 function matches(key,family){return family==='all'||families(key).includes(family);}
 const api={keys,labels:t.slice(1,8),title:t[0],matches,families};
 window.FUN_LIBRARY_FAMILIES=api;
 const grid=document.querySelector('.library-hub-grid');
 if(!grid)return;
 const cards=[...grid.querySelectorAll('.library-hub-card')];
 const items=cards.map(card=>({card,key:(card.querySelector('a[href]')?.getAttribute('href')||'').split('/').pop().replace(/\.html(?:[?#].*)?$/,''),name:card.querySelector('h3')?.textContent||''}));
 const controls=document.createElement('div');controls.className='library-family-controls';
 const search=document.createElement('input');search.type='search';search.className='library-family-search';search.placeholder=t[8];search.setAttribute('aria-label',t[8]);
 const bar=document.createElement('div');bar.className='filters library-family-filters';bar.setAttribute('role','group');bar.setAttribute('aria-label',t[0]);
 const count=document.createElement('p');count.className='library-family-count';count.setAttribute('role','status');count.setAttribute('aria-live','polite');
 const empty=document.createElement('p');empty.className='library-family-empty';empty.textContent=t[10];empty.hidden=true;
 controls.append(search,bar,count);grid.before(controls);grid.after(empty);
 let active='all';
 function filter(){const q=search.value.trim().toLocaleLowerCase();let n=0;for(const item of items){const show=matches(item.key,active)&&item.name.toLocaleLowerCase().includes(q);item.card.hidden=!show;if(show)n++;}count.textContent=t[9]+' '+n+' / '+items.length;empty.hidden=n!==0;}
 for(const [i,key] of ['all',...keys].entries()){const b=document.createElement('button');b.type='button';b.className='filter-btn';b.dataset.libraryFamily=key;b.textContent=api.labels[i];b.setAttribute('aria-pressed',String(key==='all'));b.addEventListener('click',()=>{active=key;for(const button of bar.children)button.setAttribute('aria-pressed',String(button===b));filter();});bar.append(b);}
 search.addEventListener('input',filter);
 for(const el of document.querySelectorAll('[data-fantasia-library-count]'))el.textContent=String(items.length);
 filter();
})();
