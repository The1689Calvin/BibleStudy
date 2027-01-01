'use strict';
(()=>{
const $=s=>document.querySelector(s), main=$('main'), menu=$('#settings');
const key='BibleStudy.2027.v1', dates=plan.days.map((_,i)=>new Date(2027,0,i+1,12));
const format=(i,opt={month:'long',day:'numeric'})=>dates[i].toLocaleDateString('en-US',opt);
const now=new Date(), today=dates.findIndex(d=>d.toDateString()===now.toDateString());
const initial=today<0?0:today;
function validate(a){
 if(!Array.isArray(a)||a.length!==365||!a.every(x=>Number.isInteger(x)&&x>=0&&x<=31))throw Error();
 return a;
}
let checks=dates.map(()=>0),saved=true;
try{checks=validate(JSON.parse(localStorage.getItem(key)||JSON.stringify(checks)))}catch{saved=false}
function save(){
 try{localStorage.setItem(key,JSON.stringify(checks));saved=true}catch{saved=false}
}
const count=i=>checks[i].toString(2).split('1').length-1;
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const ref=s=>`<a class="scripture-ref" aria-haspopup="dialog" data-passage="${s}" href="https://read.lsbible.org/?q=${encodeURIComponent(s)}">${s}</a>`;
function art(n,monthly=false){
 const sheet=monthly?0:n<12?1:n<28?2:3,cols=sheet===2?4:3,k=monthly?n:n<12?n:n<28?n-12:n-28;
 return `<div class="art" aria-hidden="true" style="background-image:url(assets/engraving${sheet}.webp);background-size:${cols*100}% 400%;background-position:${(k%cols)*100/(cols-1)}% ${Math.floor(k/cols)*100/3}%"></div>`;
}
const step=(type,i,max)=>[i>0?`<a aria-label="Previous ${type}" href="#${type}-${i}">‹</a>`:'<span></span>',i<max?`<a aria-label="Next ${type}" href="#${type}-${i+2}">›</a>`:'<span></span>'];
function calendar(m){
 const ids=dates.map((d,i)=>i).filter(i=>dates[i].getMonth()===m),first=ids[0],arrows=step('month',m,11);
 const next=ids.find(i=>checks[i]!==31)??(ids.at(-1)+1)%365;
 const buttons=ids.map(i=>{
 const done=count(i);
 return `<a href="#day-${i+1}" class="${done===5?'done':done?'partial':''}" aria-label="${format(i)}, ${done} of 5 complete" ${i===today?'aria-current="date"':''}>${dates[i].getDate()}</a>`;
 }).join('');
 return `<div class="calendar"><section class="cover"><b>2027 READING PLAN</b><h1>M'Cheyne &amp; the 1689</h1>${art(m,true)}</section>
 <section class="month"><div class="steps">${arrows[0]}<h2><i>${format(first,{month:'long',year:'numeric'})}</i></h2>${arrows[1]}</div>
 <div class="grid">${'SMTWTFS'.split('').map(x=>'<strong>'+x+'</strong>').join('')}${'<span></span>'.repeat(dates[first].getDay())}${buttons}</div>
 <div class="legend"><span>Complete</span><span>In progress</span></div>
 <a class="continue" href="#day-${next+1}">${checks[next]===31?'Review':'Continue'} ${format(next)} →</a>
 <small>${checks.filter(x=>x===31).length} of 365 days complete · <a href="#day-${initial+1}">${today<0?'January 1':'Today'}</a></small></section></div>`;
}
function day(i){
 const [groups,mode,ch,p,q]=plan.days[i],chapter=plan.chapters[ch-1],arrows=step('day',i,364);
 const box=(bit,name)=>`<input type="checkbox" data-bit="${bit}" aria-label="Complete ${name}" ${checks[i]&(1<<bit)?'checked':''}>`;
 const row=n=>`<div class="row">${box(n,groups[n].join(', '))}<span>${groups[n].map(ref).join(', ')}</span></div>`;
 const text=chapter.paragraphs[p-1].trim(),cut=text.length>245?text.lastIndexOf(' ',235):text.length;
 const excerpt=escape(text.slice(0,cut)),rest=escape(text.slice(cut));
 const proof=chapter.proofs[p-1];
 const activity=q?`<b>Lord's Day discussion</b><p>${ref(q[0])} · ${escape(q[1]).replace('Hebrews 2:5-9',ref('Hebrews 2:5-9'))}</p><label>${box(4,'discussion')} Discussion complete</label>`:
 `<div class="row">${box(4,'confession '+ch+'.'+p)}<span>${mode==='Read'?'Read paragraph '+ch+'.'+p:mode==='Study'?'Study '+ref(proof):'Read '+ch+'.'+p+' and study '+ref(proof)}</span></div>${mode==='Read'?'<div>Companion passage · '+ref(proof)+'</div>':''}`;
 return `<div class="day"><section><div class="back"><a href="#month-${dates[i].getMonth()+1}">‹ ${format(i,{month:'long'})}</a><span id="total" role="status"></span></div>
 <progress max="5"></progress><div class="steps">${arrows[0]}<h1>${format(i,{weekday:'long',month:'long',day:'numeric'})}</h1>${arrows[1]}</div>
 ${art(ch-1)}<div class="groups"><div><b>Family</b>${row(0)+row(1)}</div><div><b>Private</b>${row(2)+row(3)}</div></div></section>
 <section class="reading"><b>1689 Confession &nbsp; / &nbsp; ${ch}.${p}</b><h2>${escape(chapter.title)}</h2>
 <p class="paragraph">${excerpt}${rest?'<span id="more" hidden>'+rest+'</span><span id="dots">...</span>':''}</p>
 ${rest?'<button id="expand" aria-expanded="false" aria-controls="more">Full paragraph ›</button>':''}
 <details><summary>Scripture proofs</summary>${chapter.support[p-1].map(ref).join(' &nbsp;·&nbsp; ')}</details>
 <div class="study">${activity}</div><small id="saved"></small>
 ${i<364?`<a class="continue" href="#day-${i+2}">Next · ${format(i+1)} →</a>`:'<a class="continue" href="#month-12">Review year →</a>'}</section></div>`;
}
function render(){
 const match=location.hash.match(/^#(day|month)-(\d+)$/);
 const daily=match?.[1]==='day',i=match?Number(match[2])-1:dates[initial].getMonth();
 if(i<0||i>(daily?364:11)){location.replace('#month-1');return}
 main.innerHTML=daily?day(i):calendar(i);
 if(daily){
 function status(){
 $('#total').textContent=count(i)+' of 5 complete';$('progress').value=count(i);
 $('#saved').textContent=saved?'✓ Saved in this browser':'Storage unavailable. Export before leaving.';
 }
 status();
 main.querySelectorAll('input').forEach(el=>el.onchange=()=>{
 const mask=1<<Number(el.dataset.bit);checks[i]=el.checked?checks[i]|mask:checks[i]&~mask;save();status();
 });
 const expand=$('#expand');
 if(expand)expand.onclick=()=>{
 const open=$('#more').hidden;$('#more').hidden=!open;$('#dots').hidden=open;
 expand.setAttribute('aria-expanded',open);expand.textContent=open?'Show less':'Full paragraph ›';
 };
 }
 window.scrollTo(0,0);main.focus({preventScroll:true});
}
$('#menu').onclick=()=>{
 menu.querySelectorAll('nav a')[1].href='#month-'+(dates[initial].getMonth()+1);
 menu.querySelectorAll('nav a')[2].href='#day-'+(initial+1);
 menu.showModal();
};
menu.querySelectorAll('nav a').forEach(a=>a.onclick=()=>menu.close());
$('#export').onclick=()=>{
 const a=document.createElement('a');a.download='BibleStudy-2027.json';
 a.href=URL.createObjectURL(new Blob([JSON.stringify({year:2027,checks})],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
};
$('#import').onclick=()=>$('#file').click();
$('#file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{
 if(file.size>20000)throw Error();
 const data=JSON.parse(await file.text());if(data.year!==2027)throw Error();
 const values=validate(data.checks);checks=checks.map((n,i)=>n|values[i]);save();render();
 $('#message').textContent=saved?'Progress merged.':'Merged for this visit only. Storage unavailable.';
 }catch{$('#message').textContent='Choose a valid BibleStudy 2027 backup.'}
 e.target.value='';
};
window.addEventListener('storage',e=>{if(e.key===key&&e.newValue){try{checks=validate(JSON.parse(e.newValue));render()}catch{}}});
window.addEventListener('hashchange',render);render();
})();
