"use strict";
// Shared six-language Fantasia catalog classification. Stable keys use product slugs.
const fantasiaGroups = {
  "strings": {
    "bowed": "selene-strings selene-erhu arcia-nyckelharpa orphina-hurdy-gurdy voleria-nordic-strings neveria-haegeum lisetta-ajaeng",
    "struck": "luciela-hammered-dulcimer luciela-yanggeum"
  },
  "keyboards": {
    "piano": "selene-piano luciela-grand",
    "organ": "teresia-regal teresia-church-organ",
    "harpsichord": "myrie-harpsichord",
    "free_reed": "elysia-accordion elysia-concertina",
    "celesta": "luciela-celesta"
  },
  "woodwinds": {
    "flute": "lumina-danso valeria-tungso lumina-sogeum lumina-quena lumina-native-flutes arcia-hun lumina-daegeum lumina-pan-flute",
    "reed": "adelina-taepyeongso ivel-bagpipes neveria-duduk",
    "free_reed": "elysia-harmonica",
    "mixed_winds": "arcia-celtic-winds lumina-woodwinds ernesta-sacred-winds"
  },
  "brass": {
    "mixed_brass": "leonia-brass",
    "horn": "voleria-war-horn"
  },
  "percussion": {
    "bells": "neveria-bells",
    "pitched": "ernesta-pyeongyeong orphina-gamelan soleria-balafon amalie-handpan elysia-music-box",
    "glass": "miore-glass-harp miore-glass-armonica",
    "drums": "orphina-tabla noela-acoustic-drums",
    "mixed_percussion": "laviera-epic-percussion rizetta-dark-percussion ivel-celtic-percussion soleria-bhangra-beats noela-orchestral-percussion soleria-latin-percussion soleria-african-percussion"
  },
  "plucked": {
    "guitar": "fiora-mandolin fiora-electric-guitar fiora-acoustic-guitar ivel-persian-tar",
    "bass": "mireille-acoustic-bass mireille-electric-bass",
    "harp": "luciela-harp luciela-celtic-harp adelina-lyre",
    "zither": "amalie-dan-tranh ivel-zither luciela-kantele luciela-gayageum ivelle-geomungo miore-psaltery"
  },
  "voice": {
    "choir": "ernesta-choir"
  },
  "synth": {},
  "sound": {},
  "ensembles": {},
  "other": {},
  "uncategorized": {}
};
const fantasiaLabels = {
  "ja": [
    "すべての楽器",
    "弦楽器",
    "鍵盤楽器",
    "木管楽器",
    "金管楽器",
    "打楽器",
    "撥弦楽器",
    "声・合唱",
    "シンセサイザー",
    "効果音",
    "合奏",
    "その他",
    "未分類",
    "すべての種類",
    "楽器を検索",
    "カテゴリー",
    "種類",
    "並び順",
    "掲載順",
    "名前 A–Z",
    "名前 Z–A",
    "カテゴリー順",
    "リセット",
    "表示件数",
    "該当する楽器がありません",
    "グリッド",
    "リスト"
  ],
  "en": [
    "All instruments",
    "Strings",
    "Keyboards",
    "Woodwinds",
    "Brass",
    "Percussion",
    "Plucked strings",
    "Voice & choir",
    "Synthesizers",
    "Sound design",
    "Ensembles",
    "Other",
    "Uncategorized",
    "All types",
    "Search instruments",
    "Category",
    "Type",
    "Sort by",
    "Catalog order",
    "Name A–Z",
    "Name Z–A",
    "Category",
    "Reset",
    "Showing",
    "No instruments found",
    "Grid",
    "List"
  ],
  "de": [
    "Alle Instrumente",
    "Streicher",
    "Tasteninstrumente",
    "Holzbläser",
    "Blechbläser",
    "Schlagwerk",
    "Zupfinstrumente",
    "Stimme & Chor",
    "Synthesizer",
    "Sounddesign",
    "Ensembles",
    "Sonstige",
    "Nicht kategorisiert",
    "Alle Typen",
    "Instrumente suchen",
    "Kategorie",
    "Typ",
    "Sortieren nach",
    "Katalogreihenfolge",
    "Name A–Z",
    "Name Z–A",
    "Kategorie",
    "Zurücksetzen",
    "Anzeige",
    "Keine Instrumente gefunden",
    "Raster",
    "Liste"
  ],
  "fr": [
    "Tous les instruments",
    "Cordes",
    "Claviers",
    "Bois",
    "Cuivres",
    "Percussions",
    "Cordes pincées",
    "Voix et chœurs",
    "Synthétiseurs",
    "Design sonore",
    "Ensembles",
    "Autres",
    "Non classés",
    "Tous les types",
    "Rechercher un instrument",
    "Catégorie",
    "Type",
    "Trier par",
    "Ordre du catalogue",
    "Nom A–Z",
    "Nom Z–A",
    "Catégorie",
    "Réinitialiser",
    "Affichage",
    "Aucun instrument trouvé",
    "Grille",
    "Liste"
  ],
  "ru": [
    "Все инструменты",
    "Струнные",
    "Клавишные",
    "Деревянные духовые",
    "Медные духовые",
    "Ударные",
    "Щипковые струнные",
    "Голос и хор",
    "Синтезаторы",
    "Звуковой дизайн",
    "Ансамбли",
    "Другие",
    "Без категории",
    "Все типы",
    "Поиск инструментов",
    "Категория",
    "Тип",
    "Сортировка",
    "Порядок каталога",
    "Название A–Z",
    "Название Z–A",
    "Категория",
    "Сбросить",
    "Показано",
    "Инструменты не найдены",
    "Сетка",
    "Список"
  ],
  "zh-cn": [
    "全部乐器",
    "弦乐器",
    "键盘乐器",
    "木管乐器",
    "铜管乐器",
    "打击乐器",
    "拨弦乐器",
    "人声与合唱",
    "合成器",
    "声音设计",
    "合奏",
    "其他",
    "未分类",
    "全部类型",
    "搜索乐器",
    "类别",
    "类型",
    "排序",
    "目录顺序",
    "名称 A–Z",
    "名称 Z–A",
    "类别",
    "重置",
    "显示",
    "没有找到乐器",
    "网格",
    "列表"
  ]
};
const fantasiaSubLabels = {
  "ja": [
    "擦弦",
    "打弦",
    "ピアノ",
    "オルガン",
    "チェンバロ",
    "自由簧",
    "チェレスタ",
    "フルート・笛",
    "リード楽器",
    "管楽器セット",
    "金管セット",
    "ホルン",
    "ベル",
    "音程打楽器",
    "ガラス楽器",
    "ドラム",
    "打楽器セット",
    "ギター・リュート",
    "ベース",
    "ハープ・リラ",
    "ツィター",
    "合唱"
  ],
  "en": [
    "Bowed",
    "Struck strings",
    "Piano",
    "Organ",
    "Harpsichord",
    "Free reed",
    "Celesta",
    "Flutes",
    "Reeds",
    "Wind collections",
    "Brass collections",
    "Horns",
    "Bells",
    "Pitched percussion",
    "Glass instruments",
    "Drums",
    "Percussion collections",
    "Guitars & lutes",
    "Bass",
    "Harps & lyres",
    "Zithers",
    "Choir"
  ],
  "de": [
    "Gestrichen",
    "Geschlagene Saiten",
    "Klavier",
    "Orgel",
    "Cembalo",
    "Durchschlagzunge",
    "Celesta",
    "Flöten",
    "Rohrblattinstrumente",
    "Bläsersammlungen",
    "Blechbläsersammlungen",
    "Hörner",
    "Glocken",
    "Melodisches Schlagwerk",
    "Glasinstrumente",
    "Trommeln",
    "Schlagwerksammlungen",
    "Gitarren & Lauten",
    "Bass",
    "Harfen & Leiern",
    "Zithern",
    "Chor"
  ],
  "fr": [
    "Frottées",
    "Cordes frappées",
    "Piano",
    "Orgue",
    "Clavecin",
    "Anche libre",
    "Célesta",
    "Flûtes",
    "Anches",
    "Collections de vents",
    "Collections de cuivres",
    "Cors",
    "Cloches",
    "Percussions mélodiques",
    "Instruments en verre",
    "Tambours",
    "Collections de percussions",
    "Guitares et luths",
    "Basse",
    "Harpes et lyres",
    "Cithares",
    "Chœur"
  ],
  "ru": [
    "Смычковые",
    "Ударные струнные",
    "Фортепиано",
    "Орган",
    "Клавесин",
    "Свободный язычок",
    "Челеста",
    "Флейты",
    "Язычковые",
    "Коллекции духовых",
    "Коллекции медных духовых",
    "Рога",
    "Колокола",
    "Мелодические ударные",
    "Стеклянные инструменты",
    "Барабаны",
    "Коллекции ударных",
    "Гитары и лютни",
    "Бас",
    "Арфы и лиры",
    "Цитры",
    "Хор"
  ],
  "zh-cn": [
    "拉弦",
    "击弦",
    "钢琴",
    "管风琴",
    "羽管键琴",
    "自由簧",
    "钢片琴",
    "笛类",
    "簧管",
    "管乐合集",
    "铜管合集",
    "号角",
    "钟铃",
    "有音高打击乐",
    "玻璃乐器",
    "鼓类",
    "打击乐合集",
    "吉他与鲁特琴",
    "贝斯",
    "竖琴与里拉琴",
    "齐特琴",
    "合唱"
  ]
};
const fantasiaCategories = ["strings","keyboards","woodwinds","brass","percussion","plucked","voice","synth","sound","ensembles","other","uncategorized"];
const fantasiaSubkeys = ["bowed","struck","piano","organ","harpsichord","free_reed","celesta","flute","reed","mixed_winds","mixed_brass","horn","bells","pitched","glass","drums","mixed_percussion","guitar","bass","harp","zither","choir"];
const fantasiaMap = {
  "selene-strings": [
    "strings",
    "bowed"
  ],
  "selene-erhu": [
    "strings",
    "bowed"
  ],
  "arcia-nyckelharpa": [
    "strings",
    "bowed"
  ],
  "orphina-hurdy-gurdy": [
    "strings",
    "bowed"
  ],
  "voleria-nordic-strings": [
    "strings",
    "bowed"
  ],
  "neveria-haegeum": [
    "strings",
    "bowed"
  ],
  "lisetta-ajaeng": [
    "strings",
    "bowed"
  ],
  "luciela-hammered-dulcimer": [
    "strings",
    "struck"
  ],
  "luciela-yanggeum": [
    "strings",
    "struck"
  ],
  "selene-piano": [
    "keyboards",
    "piano"
  ],
  "luciela-grand": [
    "keyboards",
    "piano"
  ],
  "teresia-regal": [
    "keyboards",
    "organ"
  ],
  "teresia-church-organ": [
    "keyboards",
    "organ"
  ],
  "myrie-harpsichord": [
    "keyboards",
    "harpsichord"
  ],
  "elysia-accordion": [
    "keyboards",
    "free_reed"
  ],
  "elysia-concertina": [
    "keyboards",
    "free_reed"
  ],
  "luciela-celesta": [
    "keyboards",
    "celesta"
  ],
  "lumina-danso": [
    "woodwinds",
    "flute"
  ],
  "valeria-tungso": [
    "woodwinds",
    "flute"
  ],
  "lumina-sogeum": [
    "woodwinds",
    "flute"
  ],
  "lumina-quena": [
    "woodwinds",
    "flute"
  ],
  "lumina-native-flutes": [
    "woodwinds",
    "flute"
  ],
  "arcia-hun": [
    "woodwinds",
    "flute"
  ],
  "lumina-daegeum": [
    "woodwinds",
    "flute"
  ],
  "lumina-pan-flute": [
    "woodwinds",
    "flute"
  ],
  "adelina-taepyeongso": [
    "woodwinds",
    "reed"
  ],
  "ivel-bagpipes": [
    "woodwinds",
    "reed"
  ],
  "neveria-duduk": [
    "woodwinds",
    "reed"
  ],
  "elysia-harmonica": [
    "woodwinds",
    "free_reed"
  ],
  "arcia-celtic-winds": [
    "woodwinds",
    "mixed_winds"
  ],
  "lumina-woodwinds": [
    "woodwinds",
    "mixed_winds"
  ],
  "ernesta-sacred-winds": [
    "woodwinds",
    "mixed_winds"
  ],
  "leonia-brass": [
    "brass",
    "mixed_brass"
  ],
  "voleria-war-horn": [
    "brass",
    "horn"
  ],
  "neveria-bells": [
    "percussion",
    "bells"
  ],
  "ernesta-pyeongyeong": [
    "percussion",
    "pitched"
  ],
  "orphina-gamelan": [
    "percussion",
    "pitched"
  ],
  "soleria-balafon": [
    "percussion",
    "pitched"
  ],
  "amalie-handpan": [
    "percussion",
    "pitched"
  ],
  "elysia-music-box": [
    "percussion",
    "pitched"
  ],
  "miore-glass-harp": [
    "percussion",
    "glass"
  ],
  "miore-glass-armonica": [
    "percussion",
    "glass"
  ],
  "orphina-tabla": [
    "percussion",
    "drums"
  ],
  "noela-acoustic-drums": [
    "percussion",
    "drums"
  ],
  "laviera-epic-percussion": [
    "percussion",
    "mixed_percussion"
  ],
  "rizetta-dark-percussion": [
    "percussion",
    "mixed_percussion"
  ],
  "ivel-celtic-percussion": [
    "percussion",
    "mixed_percussion"
  ],
  "soleria-bhangra-beats": [
    "percussion",
    "mixed_percussion"
  ],
  "noela-orchestral-percussion": [
    "percussion",
    "mixed_percussion"
  ],
  "soleria-latin-percussion": [
    "percussion",
    "mixed_percussion"
  ],
  "soleria-african-percussion": [
    "percussion",
    "mixed_percussion"
  ],
  "fiora-mandolin": [
    "plucked",
    "guitar"
  ],
  "fiora-electric-guitar": [
    "plucked",
    "guitar"
  ],
  "fiora-acoustic-guitar": [
    "plucked",
    "guitar"
  ],
  "ivel-persian-tar": [
    "plucked",
    "guitar"
  ],
  "mireille-acoustic-bass": [
    "plucked",
    "bass"
  ],
  "mireille-electric-bass": [
    "plucked",
    "bass"
  ],
  "luciela-harp": [
    "plucked",
    "harp"
  ],
  "luciela-celtic-harp": [
    "plucked",
    "harp"
  ],
  "adelina-lyre": [
    "plucked",
    "harp"
  ],
  "amalie-dan-tranh": [
    "plucked",
    "zither"
  ],
  "ivel-zither": [
    "plucked",
    "zither"
  ],
  "luciela-kantele": [
    "plucked",
    "zither"
  ],
  "luciela-gayageum": [
    "plucked",
    "zither"
  ],
  "ivelle-geomungo": [
    "plucked",
    "zither"
  ],
  "miore-psaltery": [
    "plucked",
    "zither"
  ],
  "ernesta-choir": [
    "voice",
    "choir"
  ]
};
function catalogLogic(rows,category,sub,query,order,locale,categories){
 const norm=s=>String(s).normalize("NFKD").replace(/\p{M}/gu,"").toLocaleLowerCase(locale).trim();
 const terms=norm(query).split(/\s+/).filter(Boolean);
 const collator=new Intl.Collator(locale,{numeric:true,sensitivity:"base"});
 const result=rows.filter(r=>(category==="all"||r.category===category)&&(sub==="all"||r.sub===sub)&&terms.every(t=>norm(r.search).includes(t)));
 result.sort((a,b)=>{const n=collator.compare(a.name,b.name);return (order==="name"?n:order==="reverse"?-n:order==="category"?categories.indexOf(a.category)-categories.indexOf(b.category)||n:0)||a.index-b.index;});
 return result;
}
function initCatalog(groups,labels,subs,categories,subkeys,map,catalogLogic){
 const grid=document.querySelector(".library-hub-grid");if(!grid||grid.dataset.catalogFilterReady)return;
 const locale=(document.documentElement.lang||"en").toLowerCase(), L=labels[locale]||labels.en,S=subs[locale]||subs.en;
 const catLabel=c=>c==="all"?L[0]:L[categories.indexOf(c)+1], subLabel=s=>S[subkeys.indexOf(s)]||s;
 const cards=Array.from(grid.querySelectorAll(":scope > .library-hub-card"));if(!cards.length)return;
 const rows=cards.map((el,index)=>{const a=el.querySelector("a[href]"),slug=a?new URL(a.getAttribute("href"),document.baseURI).pathname.split("/").pop().replace(/\.html$/i,""):"", m=Object.hasOwn(map,slug)?map[slug]:["uncategorized",""],name=el.querySelector("h3")?.textContent.trim()||slug;return {el,index,name,category:m[0],sub:m[1],search:[name,slug.replace(/-/g," "),el.textContent,catLabel(m[0]),subLabel(m[1]),m[0],m[1].replace(/_/g," "),labels.en[categories.indexOf(m[0])+1],subs.en[subkeys.indexOf(m[1])]||""].join(" ")};});
 const bar=document.createElement("div");bar.className="fantasia-filter";
 const controls=document.createElement("div");controls.className="fantasia-filter-controls";bar.append(controls);
 function field(label,el){const wrap=document.createElement("label");wrap.textContent=label;wrap.append(el);controls.append(wrap);return el;}
 function options(el,items,selected){el.replaceChildren(...items.map(([value,label])=>{const o=document.createElement("option");o.value=value;o.textContent=label;return o;}));el.value=selected;}
 const search=field(L[14],document.createElement("input"));search.type="search";search.placeholder=L[14];search.autocomplete="off";
 const category=field(L[15],document.createElement("select")),sub=field(L[16],document.createElement("select")),sort=field(L[17],document.createElement("select")),view=field(L[25]+" / "+L[26],document.createElement("select"));
 options(category,[["all",L[0]+" ("+rows.length+")"],...categories.map(c=>[c,catLabel(c)+" ("+rows.filter(r=>r.category===c).length+")"])],"all");
 options(sort,[["original",L[18]],["name",L[19]],["reverse",L[20]],["category",L[21]]],"original");
 options(view,[["grid",L[25]],["list",L[26]]],"grid");
 const reset=document.createElement("button");reset.type="button";reset.textContent=L[22];controls.append(reset);
 const status=document.createElement("p");status.className="fantasia-filter-status";status.setAttribute("role","status");status.setAttribute("aria-live","polite");bar.append(status);
 function refreshSub(){const c=category.value,available=subkeys.filter(k=>rows.some(r=>r.sub===k&&(c==="all"||r.category===c)));options(sub,[["all",L[13]],...available.map(k=>[k,subLabel(k)])],"all");sub.disabled=!available.length;}
 function update(){const visible=catalogLogic(rows,category.value,sub.value,search.value,sort.value,locale,categories),set=new Set(visible);for(const r of rows)r.el.hidden=!set.has(r);const ordered=[...visible,...rows.filter(r=>!set.has(r))];if(ordered.some((r,i)=>grid.children[i]!==r.el)){const frag=document.createDocumentFragment();for(const r of ordered)frag.append(r.el);grid.append(frag);}grid.classList.toggle("fantasia-list",view.value==="list");status.textContent=L[23]+" "+visible.length+" / "+rows.length+(visible.length?"":" — "+L[24]);}
 search.addEventListener("input",update);category.addEventListener("change",()=>{refreshSub();update();});sub.addEventListener("change",update);sort.addEventListener("change",update);view.addEventListener("change",update);
 reset.addEventListener("click",()=>{search.value="";category.value="all";sort.value="original";view.value="grid";refreshSub();update();});
 grid.before(bar);grid.dataset.catalogFilterReady="true";refreshSub();update();
}
initCatalog(fantasiaGroups,fantasiaLabels,fantasiaSubLabels,fantasiaCategories,fantasiaSubkeys,fantasiaMap,catalogLogic);
