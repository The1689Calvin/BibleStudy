'use strict';
const $ = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const page = $('.page');
const words = $('.words');
const verseLabel = $('#verseLabel');
const iconPaths = {
  "audible": "<path d=\"M2 9h4l5-4.5v15L6 15H2zM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14\"/>",
  "mute": "<path d=\"M3 9h4l5-4.5v15L7 15H3zM16 10l5 5m0-5-5 5\"/>",
  "book": "<path d=\"M12 6C9 3.9 5 3.6 2 4.5v15c3-1 7-1 10 1 3-2 7-2 10-1v-15c-3-.9-7-.6-10 1.5v14\"/>",
  "feather": "<path d=\"M4.8 18.8C4 12.2 6.7 7.1 13 4c2.5-1.2 6.8-2 8.5-1.7 0 3.4-1 7.1-2.8 10L14 14l3.1.2c-3.2 3.6-7.2 5-12.3 4.6ZM2 22 15.5 8.3M9 15v-3\"/>",
  "hands": "<path d=\"m1 18 4.2-4.1 2-5.7 2.4-3 .9-3c.4-1.2 1.5-.7 1.5.8v10c0 3-1.6 4.6-4 6l-3 3M7 14l2-4c.7-1.8 2.5-1 1.9.8l-1 3.3M23 18l-4.2-4.1-2-5.7-2.4-3-.9-3C13.1 1 12 1.5 12 3m0 10c0 3 1.6 4.6 4 6l3 3m-2-8-2-4c-.7-1.8-2.5-1-1.9.8l1 3.3M2.8 16.2l4.6 4M21.2 16.2l-4.6 4\"/>"
};
const actions = {
  scripture:[['Reflect','feather','reflect'], ['Pray','hands','pray']],
  reflect:[['Pray','hands','pray'], ['Scripture','book','scripture']],
  pray:[['Scripture','book','scripture'], ['Reflect','feather','reflect']]
};
let index=0, mode='scripture';

// Every study gets the same passage viewer. Resolve assets beside this script
// so the study's folder depth and the GitHub Pages base path do not matter.
function linkCommentary(content){
  const range = readings[index].range;
  window.ScriptureLinks?.linkify(content, range.includes(':') ? range.split(':')[0] : undefined);
}
function installScripture(){
  const base = document.currentScript.src;
  const css = new URL('scripture.css?v=1', base);
  if(!all('link[rel="stylesheet"]').some(link => new URL(link.href).pathname === css.pathname)){
    const style = document.createElement('link');
    style.rel = 'stylesheet';
    style.href = css.href;
    document.head.append(style);
  }

  // The reader stays usable during loading. Catch up with the current
  // selection even if someone already moved on or opened a note.
  function ready(){
    window.ScriptureLinks.reading(verseLabel, words, readings[index].range);
    const note = $('#commentary .note-content');
    if(note) linkCommentary(note);
  }
  if(window.ScriptureLinks) return ready();
  const script = document.createElement('script');
  script.src = new URL('scripture.js?v=2', base).href;
  script.onload = ready;
  document.head.append(script);
}
installScripture();

const stops=all('.stop'), views=all('.view');
// Every scene starts with its own embedded image. Keep it in place until
// the browser has both fetched and decoded the detailed illustration.
const loading = new WeakSet();
async function sharpen(scene){
  if(!scene.dataset.detail || loading.has(scene)) return;
  loading.add(scene);
  const picture = new Image();
  picture.alt = '';
  const url = scene.dataset.detail;
  try {
    if(typeof picture.decode === 'function'){
      picture.src = url;
      await picture.decode();
    } else {
      await new Promise((resolve,reject)=>{
        picture.onload = resolve;
        picture.onerror = reject;
        picture.src = url;
      });
    }
    if(picture.naturalWidth && picture.naturalHeight){
      scene.replaceChildren(picture);
      delete scene.dataset.detail;
    }
  } catch {
    // A missing large file never replaces the embedded artwork.
  } finally {loading.delete(scene)}
}
views.forEach(sharpen);
window.addEventListener('online',()=>views.forEach(sharpen));
window.addEventListener('pageshow',event=>{if(event.persisted) views.forEach(sharpen)});
function show(target, newMode='scripture'){
  const next=(target+readings.length)%readings.length;
  if(next===index && newMode===mode) return;
  index=next; mode=newMode;
  const r=readings[index];
  sharpen(views[index]);
  page.dataset.station=index;
  page.dataset.mode=mode;
  $('meta[name="theme-color"]').content=r.theme || (index===1?'#051d2e':'#fff2d9');
  stops.forEach((button,i)=>{
    if(i===index) button.setAttribute('aria-current','step');
    else button.removeAttribute('aria-current');
    views[i].classList.toggle('current',i===index);
  });
  verseLabel.textContent=mode==='scripture'?r.ref:(mode==='reflect'?'Reflect':'Pray')+' · '+(r.range.includes(':')?r.range:'Verses '+r.range);
  $('#credit').hidden=mode!=='scripture';
  if(mode==='scripture') words.innerHTML=r.passage;
  else if(mode==='reflect'){
    const title=document.createElement('h2'), thought=document.createElement('p'), question=document.createElement('p');
    title.textContent=r.title; thought.textContent=r.reflection;
    question.className='question'; question.textContent=r.question;
    words.replaceChildren(title,thought,question);
  }else{
    const prayer=document.createElement('p'); prayer.className='prayer'; prayer.textContent=r.prayer;
    words.replaceChildren(prayer);
  }
  window.ScriptureLinks?.reading(verseLabel, words, r.range);
  ['#first','#second'].forEach((button,i)=>{
    const [label,symbol]=actions[mode][i];
    $(button+' span').textContent=label;
    $(button+' svg').innerHTML=iconPaths[symbol];
  });
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    words.animate([{opacity:.1,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:440,easing:'ease-out'});
  }
  if(window.scrollY>0) window.scrollTo({top:0,behavior:'instant'});
}
$('#first').onclick=()=>show(index,actions[mode][0][2]);
$('#second').onclick=()=>show(index,actions[mode][1][2]);
stops.forEach((button,i)=>button.onclick=()=>show(i));
$('#previous').onclick=()=>show(index-1);
$('#next').onclick=()=>show(index+1);
document.addEventListener('keydown',event=>{
  if($('dialog[open]')||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey) return;
  if(event.key==='ArrowRight')show(index+1);
  if(event.key==='ArrowLeft')show(index-1);
  if(event.key==='Escape')show(index);
});
let swipe;
page.addEventListener('touchstart',e=>{swipe=e.touches.length===1&&!e.target.closest('button,a')?e.touches[0]:null;},{passive:true});
page.addEventListener('touchend',e=>{
  if(!swipe||e.touches.length) return;
  const dx=e.changedTouches[0].clientX-swipe.clientX,dy=e.changedTouches[0].clientY-swipe.clientY;
  if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*2&&window.getSelection().isCollapsed)show(index+(dx<0?1:-1));
  swipe=null;
},{passive:true});
$('#lsb').onclick=()=>$('#source').showModal();

// A new study can opt in by supplying a commentary entry for each reading.
function installCommentary(source) {
  const trigger = document.createElement('button');
  trigger.className = 'pill secondary commentary-button';
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', 'commentary');
  trigger.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 3h14v15H6a2 2 0 0 0 0 4h14M4 20V5a2 2 0 0 1 2-2m13 15v4M9 3v9l3-2 3 2V3"/></svg><span>Commentary</span>';
  $('.reading .actions').append(trigger);

  const panel = document.createElement('dialog');
  panel.id = 'commentary';
  panel.setAttribute('aria-labelledby', 'commentary-title commentary-ref');
  panel.innerHTML = `
    <div class="note-header">
      <div id="commentary-title">
        <svg aria-hidden="true" viewBox="0 0 24 24">${iconPaths.book}</svg>
        <span>Matthew Henry's Commentary</span>
      </div>
      <button class="close" aria-label="Close commentary" autofocus>
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></svg>
      </button>
    </div>
    <div class="note-content" aria-live="polite" aria-atomic="true">
      <h2 id="commentary-ref"></h2>
      <figure>
        <blockquote class="note-quote"></blockquote>
        <figcaption></figcaption>
      </figure>
      <h3>In context</h3>
      <p class="note-summary"></p>
      <div class="note-source">
        <a class="pdf-link" target="_blank" rel="noopener noreferrer">Open PDF
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 18 18 6M7 6h11v11"/></svg>
        </a>
        <div><a href="https://www.monergism.com/matthew-henrys-commentary-whole-bible-ebook" target="_blank" rel="noopener noreferrer">Monergism Books</a><span class="pdf-page"></span></div>
      </div>
    </div>
    <div class="note-controls">
      <button data-step="-1" aria-label="Previous commentary"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg>Previous</button>
      <span class="note-count"></span>
      <button data-step="1" aria-label="Next commentary">Next<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></button>
    </div>`;
  document.body.append(panel);
  const pdf = 'https://www.monergism.com/thethreshold/sdg/henry/Matthew_Henry_Commentary_Volume_' + source.volume + '_Print.pdf';
  const volume = ['','I','II','III','IV','V','VI'][source.volume];
  function renderNote() {
    const note = source.entries[readings[index].range];
    panel.querySelector('#commentary-ref').textContent = note.ref;
    panel.querySelector('blockquote').textContent = '"' + note.quote + '"';
    panel.querySelector('figcaption').textContent = source.author + '  ·  Vol. ' + volume + ', p. ' + note.page;
    panel.querySelector('.note-summary').textContent = note.summary;
    linkCommentary(panel.querySelector('.note-content'));
    panel.querySelector('.note-count').textContent = (index + 1) + ' of ' + readings.length;
    const link = panel.querySelector('.pdf-link');
    link.href = pdf + '#page=' + note.pdfPage;
    link.setAttribute('aria-label', 'Open PDF for ' + note.ref + ', page ' + note.pdfPage + ' in a new tab');
    panel.querySelector('.pdf-page').textContent = 'PDF page ' + note.pdfPage;
    panel.scrollTop = 0;
  }
  function moveNote(step) {
    show(index + step, mode);
    renderNote();
  }
  trigger.onclick = () => {
    renderNote();
    panel.showModal();
  };
  for(const button of panel.querySelectorAll('[data-step]')){
    button.onclick = () => moveNote(Number(button.dataset.step));
  }
  panel.addEventListener('keydown', event => {
    if(event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if(event.key === 'ArrowRight' || event.key === 'ArrowLeft'){
      event.preventDefault();
      moveNote(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
}
if(typeof commentary !== 'undefined' && readings.every(r => commentary.entries[r.range])) {
  installCommentary(commentary);
}
all('dialog').forEach(dialog=>{
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    const rect=dialog.getBoundingClientRect();
    if(e.target===dialog&&(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom))dialog.close();
  });
});
let alertTimeout;
function notify(message){
  clearTimeout(alertTimeout);
  $('#message').textContent=message;$('#message').hidden=false;
  alertTimeout=setTimeout(()=>$('#message').hidden=true,3500);
}
const sound=$('#sound'),brook=$('#brook');
function audioState(){
 const on=!brook.paused;
 sound.setAttribute('aria-pressed',on.toString());
 sound.querySelector('svg').innerHTML=on?iconPaths.audible:iconPaths.mute;
 sound.title=on?'Mute nature sounds':'Play nature sounds';
}
brook.onplay=brook.onpause=audioState;
sound.onclick=async()=>{
  if(!brook.paused){brook.pause();return}
  try {await brook.play()} catch(err){audioState();if(err.name!=='AbortError')notify('The nature sounds could not play. Tap to try again.')}
};
const timer=$('#timer'),quiet=$('#quiet'),start=$('#start'),stopTimer=$('#end'),timerChip=$('#timer span');
let duration=1,state='ready',deadline=0,remaining=0,interval;
const hint=$('#timerText').textContent;
function refresh(){
  if(state==='running') remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));
  if(state==='running' && remaining===0){
    resetTimer();notify('Your quiet time is complete.');return;
  }
  const formatted=Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');
  timerChip.textContent=$('#timeLeft').textContent=formatted;
  const ready=state==='ready';
  timerChip.hidden=ready;
  timer.setAttribute('aria-label',ready?'Quiet timer':'Quiet timer, '+state+', '+formatted);
  if(timerChip.hidden)timerChip.textContent='';
  if(quiet.open){
    $('.times').hidden=!ready;
    $('#timeLeft').hidden=ready;stopTimer.hidden=ready;
    $('#timerText').textContent=ready?hint:state==='paused'?'Your quiet timer is paused.':'Close this window to keep reading while the timer runs.';
    start.textContent=ready?'Start timer':state==='paused'?'Resume':'Pause';
  }
}
function resetTimer(){clearInterval(interval);state='ready';remaining=0;refresh()}
timer.onclick=()=>{quiet.showModal();refresh()};
all('[data-min]').forEach(button=>button.onclick=()=>{
  duration=Number(button.dataset.min);
  all('[data-min]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
});
start.onclick=()=>{
  if(state==='running'){refresh();if(state==='ready')return;state='paused';clearInterval(interval);refresh();return}
  if(state==='ready')remaining=duration*60;
  deadline=Date.now()+remaining*1000;state='running';refresh();
  interval=setInterval(refresh,500);quiet.close();
};
stopTimer.onclick=()=>{resetTimer();quiet.close()};
document.addEventListener('visibilitychange',()=>{if(state==='running')refresh()});
