(() => {
  'use strict';
  const root=document.getElementById('impact-dashboard');
  const data=window.FSC_IMPACT_DATA;
  if(!root || !data || data.schema_version!==1 || !Array.isArray(data.records)) return;
  const ja=document.documentElement.lang==='ja',lang=ja?'ja':'en';
  const period=root.querySelector('#impact-period'),category=root.querySelector('#impact-category');
  const list=root.querySelector('#impact-records'),count=root.querySelector('#impact-count');
  const node=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n;};
  function render(){
    const rows=data.records.filter(r=>(period.value==='all'||r.end.startsWith(period.value))&&(category.value==='all'||r.categories.includes(category.value)));
    const unknown=ja?'未集計':'Not collected';
    const value=n=>data.records.length?String(n):unknown;
    count.textContent=(ja?'登録活動：':'Registered activities: ')+value(new Set(rows.map(r=>r.id)).size);
    root.querySelectorAll('[data-metric]').forEach(el=>{const ids=new Set();rows.forEach(r=>r.metrics.forEach(m=>{if(m.type===el.dataset.metric)ids.add(m.item_id);}));el.textContent=value(ids.size);});
    list.replaceChildren();
    if(!rows.length)list.append(node('p',data.records.length?(ja?'該当する公開記録なし（全活動がゼロとは限りません）。':'No matching public records; this does not establish zero actual activities.'):(ja?'公開承認済み記録は未集計です。':'No approved records have been collected.')));
    rows.forEach(r=>{const article=document.createElement('article');article.className='impact-record';article.append(node('h3',r.public.name[lang]),node('p',r.end+' · '+r.stage),node('p',r.public.description[lang]));if(r.public.outcome[lang])article.append(node('p',r.public.outcome[lang]));list.append(article);});
  }
  const now=new Date(),year=String(now.getFullYear()),month=year+'-'+String(now.getMonth()+1).padStart(2,'0');
  for(const [v,label] of [[year,ja?'今年':'This year'],[month,ja?'今月':'This month']]){const existing=Array.from(period.options).find(o=>o.value===v);if(existing)existing.textContent=label+' ('+v+')';else{const o=node('option',label+' ('+v+')');o.value=v;period.append(o);}}
  period.addEventListener('change',render);category.addEventListener('change',render);root.querySelector('.impact-filters').hidden=false;render();
})();
