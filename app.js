{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KAPS=window.KAP.slice().sort((a,b)=>a.id-b.id);
const TABS=[["grammatik","Grammatik"],["lesen","Lesen"],["hoeren","Hören"],["schreiben","Schreiben"],["sprechen","Sprechen"],["ergebnis","Ergebnis"]];
const MODS=TABS.slice(0,5);
const MU=(title,html)=>`<details class="muster"><summary>${title}</summary>${html}</details>`;
const mtxt=t=>`<div class="txt">${esc(t)}</div>`;
const ABC="abc";

/* ---------- storage ---------- */
let store={};
try{store=JSON.parse(localStorage.getItem('spB1')||'{}')}catch(e){store={}}
const save=()=>{try{localStorage.setItem('spB1',JSON.stringify(store))}catch(e){}};
const getR=(k,m)=>store['r'+k+m];
const setR=(k,m,s,mx)=>{store['r'+k+m]={s,m:mx};save()};
const draft=(id,v)=>{if(v===undefined)return store['d'+id]||'';store['d'+id]=v;save()};

/* ---------- capabilities ---------- */
let SAMPLE=null,TTS=null,DICT=null;
if(window.claude?.use){
  claude.use('sample').then(s=>{SAMPLE=s;refreshAI()}).catch(()=>{});
  claude.use('tts').then(t=>{TTS=t}).catch(()=>{});
  claude.use('dictation').then(d=>{DICT=d;refreshAI()}).catch(()=>{});
}
function refreshAI(){document.querySelectorAll('[data-needai]').forEach(e=>e.hidden=!SAMPLE);document.querySelectorAll('[data-noai]').forEach(e=>e.hidden=!!SAMPLE);document.querySelectorAll('.mic').forEach(e=>e.hidden=!DICT)}

let pruef=true;
$('#mPr').onclick=()=>{pruef=true;$('#mPr').ariaPressed='true';$('#mUe').ariaPressed='false';document.querySelectorAll('.playbtn').forEach(updPlay)};
$('#mUe').onclick=()=>{pruef=false;$('#mPr').ariaPressed='false';$('#mUe').ariaPressed='true';document.querySelectorAll('.playbtn').forEach(updPlay)};

/* ---------- routing ---------- */
function route(){
  const m=location.hash.match(/^#k(\d+)(?:-(\w+))?$/);
  const k=m&&KAPS.find(x=>x.id==m[1]);
  stopAudio();
  if(!k){$('#kap').hidden=true;$('#home').hidden=false;renderHome();return}
  $('#home').hidden=true;$('#kap').hidden=false;
  renderKap(k,TABS.some(t=>t[0]==m[2])?m[2]:'grammatik');
  window.scrollTo(0,0);
}
addEventListener('hashchange',route);

function pct(r){return r&&r.m?Math.round(r.s/r.m*100):null}
function kapPct(k){const v=MODS.map(([m])=>pct(getR(k.id,m))).filter(x=>x!=null);return v.length?{n:v.length,p:Math.round(v.reduce((a,b)=>a+b,0)/v.length)}:null}

function renderHome(){
  $('#kgrid').innerHTML=KAPS.map(k=>{const p=kapPct(k),t=THEME[k.id];return `<a class="kc" href="#k${k.id}" style="--k:${t.c};--ki:${t.ink};--kt:${t.tc||t.c}"><div class="band"><b>${k.id}</b>${icon(k.id,'ic')}</div><div class="kb"><h3>${esc(k.title)}</h3><div class="ar">${esc(t.ar)}</div><small>${esc(k.strukturen.join(' · '))}</small>${p?`<div class="bar"><i style="width:${p.p}%"></i></div><small>${p.n}/5 Teile bearbeitet · Ø ${p.p} %</small>`:''}</div></a>`}).join('');
}

/* ---------- chapter ---------- */
function renderKap(k,tab){
  const main=$('#kap');
  const t=THEME[k.id];main.style.setProperty('--k',t.c);main.style.setProperty('--ki',t.ink);main.style.setProperty('--kt',t.tc||t.c);
  main.innerHTML=`<div class="khead"><div><a href="#">← Alle Kapitel</a><h2>Kapitel ${k.id} · ${esc(k.title)}</h2><div class="ar">${esc(t.ar)}</div><p class="struk">Strukturen: ${esc(k.strukturen.join(' · '))}</p></div>${icon(k.id,'big')}</div>
  <div class="tabs" role="tablist">${TABS.map(([id,l])=>{const p=pct(getR(k.id,id));return `<button role="tab" aria-selected="${id==tab}" data-t="${id}">${l}${p!=null?`<span class="sc">${p} %</span>`:''}</button>`}).join('')}</div><div id="panel"></div>`;
  main.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{location.hash='k'+k.id+'-'+b.dataset.t});
  ({grammatik:rGram,lesen:rLesen,hoeren:rHoeren,schreiben:rSchreiben,sprechen:rSprechen,ergebnis:rErg})[tab](k,$('#panel'));
  refreshAI();
}

/* ---------- item builders ---------- */
let N=0;
const radios=(name,opts,col)=>`<div class="opts${col?' col':''}">${opts.map((o,i)=>`<label><input type="radio" name="${name}" value="${i}"> ${esc(o)}</label>`).join('')}</div>`;
const LET={};
const shuf=n=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function sradios(name,opts,col,letters){const p=shuf(opts.length);LET[name]={};p.forEach((oi,pos)=>LET[name][oi]=letters?ABC[pos]+') ':'');
  return `<div class="opts${col?' col':''}">${p.map((oi,pos)=>`<label><input type="radio" name="${name}" value="${oi}"> ${esc(LET[name][oi]+opts[oi])}</label>`).join('')}</div>`}
const lab=(name,opts,i)=>(LET[name]?.[i]||'')+opts[i];
function item(name,num,q,inner){return `<div class="it" data-it="${name}"><div class="q"><span class="n">${num}</span>${esc(q)}</div>${inner}</div>`}
const val=(form,name)=>{const c=form.querySelector(`input[name="${name}"]:checked`);return c?+c.value:null};
function fb(form,name,ok,yourTxt,rightTxt,ex,ar){
  const it=form.querySelector(`[data-it="${name}"]`);if(!it)return;
  it.querySelector('.fb')?.remove();
  const d=document.createElement('div');d.className='fb '+(ok?'ok':'bad');
  d.innerHTML=ok?`✓ Richtig${ex?` – ${esc(ex)}`:''}`:`<b>✗ ${yourTxt==null?'Keine Antwort':'Ihre Antwort: '+esc(yourTxt)}</b> · Richtig: <strong>${esc(rightTxt)}</strong>${ex?`<br>${esc(ex)}`:''}${ar?`<div class="ar">${esc(ar)}</div>`:''}`;
  it.appendChild(d);
}
function finish(form,k,mod,s,mx,extra){
  setR(k.id,mod,s,mx);
  form.classList.add('done');
  form.querySelectorAll('input,select').forEach(e=>e.disabled=true);
  const p=Math.round(s/mx*100);
  form.querySelector('.resline').innerHTML=`<span class="res ${p>=60?'pass':'fail'}">${s} / ${mx} Punkte · ${p} % · ${p>=60?'bestanden':'nicht bestanden'}</span>`;
  form.querySelector('.sub').hidden=true;form.querySelector('.again').hidden=false;
  extra&&extra();
  const t=document.querySelector(`.tabs [data-t="${mod}"]`);if(t)t.innerHTML=t.textContent.replace(/\d+ %$/,'')+`<span class="sc">${p} %</span>`;
  form.querySelector('.fb.bad')?.scrollIntoView({behavior:'smooth',block:'center'});
}
const actions=()=>`<div class="sec actions"><button class="pri sub" type="submit">Abgeben und korrigieren</button><button class="again" type="button" hidden>Noch einmal</button><span class="resline"></span></div>`;
const norm=s=>String(s).toLowerCase().replace(/[„“"'.,!?;:]/g,'').replace(/\s+/g,' ').trim();

/* ---------- Grammatik ---------- */
function rGram(k,p){
  p.innerHTML=`<form><div class="sec"><h3>Grammatik · 15 Aufgaben</h3><p class="ins">Wählen Sie die richtige Lösung oder schreiben Sie die fehlende Form. Themen: ${esc(k.strukturen.join(', '))}.</p>
  ${k.grammar.map((g,i)=>item('g'+i,i+1,g.q,g.g?`<input type="text" name="g${i}" autocomplete="off" spellcheck="false" aria-label="Antwort ${i+1}">`:sradios('g'+i,g.o))).join('')}</div>${actions()}</form>`;
  const f=p.querySelector('form');
  f.onsubmit=e=>{e.preventDefault();let s=0;
    k.grammar.forEach((g,i)=>{let ok,y;
      if(g.g){y=f.querySelector(`[name=g${i}]`).value.trim();ok=y&&g.g.some(a=>norm(a)===norm(y));fb(f,'g'+i,ok,y||null,g.g[0],g.ex,g.ar)}
      else{const v=val(f,'g'+i);ok=v===g.a;fb(f,'g'+i,ok,v==null?null:g.o[v],g.o[g.a],g.ex,g.ar)}
      if(ok)s++});
    finish(f,k,'grammatik',s,k.grammar.length)};
  f.querySelector('.again').onclick=()=>rGram(k,p);
}

/* ---------- Lesen ---------- */
function rLesen(k,p){
  const L=k.lesen;let n=0;const keys=[];
  const rf=(name,s)=>{keys.push(name);return item(name,++n,s,radios(name,['richtig','falsch']))};
  const mc=(name,q,o)=>{keys.push(name);return item(name,++n,q,sradios(name,o,true,true))};
  let h=`<form>`;
  h+=`<div class="sec"><h3>Teil 1</h3><p class="ins">${esc(L.t1.intro)} Lesen Sie den Text. Sind die Aussagen richtig oder falsch?</p><div class="txt"><h4>${esc(L.t1.title)}</h4>${esc(L.t1.text)}</div>${L.t1.items.map((x,i)=>rf('l1'+i,x.s)).join('')}</div>`;
  h+=`<div class="sec"><h3>Teil 2</h3><p class="ins">${esc(L.t2.intro)} Wählen Sie: a, b oder c.</p><div class="txt"><h4>${esc(L.t2.title)}</h4>${esc(L.t2.text)}</div>${L.t2.items.map((x,i)=>mc('l2'+i,x.q,x.o)).join('')}</div>`;
  const ks=L.t3.ads.map(a=>a.k);
  h+=`<div class="sec"><h3>Teil 3</h3><p class="ins">${esc(L.t3.intro)}</p><div class="ads">${L.t3.ads.map(a=>`<div><b>${a.k}</b>${esc(a.t)}</div>`).join('')}</div>${L.t3.situations.map((x,i)=>{keys.push('l3'+i);return item('l3'+i,++n,x.s,`<select name="l3${i}" aria-label="Anzeige"><option value="">–</option>${ks.concat('0').map(c=>`<option>${c}</option>`).join('')}</select>`)}).join('')}</div>`;
  h+=`<div class="sec"><h3>Teil 4</h3><p class="ins">${esc(L.t4.intro)} <strong>${esc(L.t4.question)}</strong> Wählen Sie: Ja oder Nein.</p>${L.t4.texts.map((x,i)=>{keys.push('l4'+i);return `<div class="it" data-it="l4${i}"><div class="op"><b>${esc(x.n)}</b>${esc(x.t)}</div><div class="q"><span class="n">${++n}</span>${esc(x.n.split(',')[0])}</div>${radios('l4'+i,['Ja','Nein'])}</div>`}).join('')}</div>`;
  h+=`<div class="sec"><h3>Teil 5</h3><p class="ins">${esc(L.t5.intro)} Wählen Sie: a, b oder c.</p><div class="txt"><h4>${esc(L.t5.title)}</h4>${esc(L.t5.text)}</div>${L.t5.items.map((x,i)=>mc('l5'+i,x.q,x.o)).join('')}</div>`;
  h+=actions()+`</form>`;
  p.innerHTML=h;const f=p.querySelector('form');
  f.onsubmit=e=>{e.preventDefault();let s=0;
    const RF=['richtig','falsch'],JN=['Ja','Nein'];
    L.t1.items.forEach((x,i)=>{const v=val(f,'l1'+i),r=x.a?0:1,ok=v===r;fb(f,'l1'+i,ok,v==null?null:RF[v],RF[r],x.ex);ok&&s++});
    L.t2.items.forEach((x,i)=>{const nm='l2'+i,v=val(f,nm),ok=v===x.a;fb(f,nm,ok,v==null?null:lab(nm,x.o,v),lab(nm,x.o,x.a),x.ex);ok&&s++});
    L.t3.situations.forEach((x,i)=>{const v=f.querySelector(`[name=l3${i}]`).value,ok=v===x.a;const ad=L.t3.ads.find(a=>a.k===x.a);fb(f,'l3'+i,ok,v||null,x.a,x.a==='0'?'Keine Anzeige passt.':'Anzeige '+x.a+': '+(ad?ad.t:''));ok&&s++});
    L.t4.texts.forEach((x,i)=>{const v=val(f,'l4'+i),r=x.a?0:1,ok=v===r;fb(f,'l4'+i,ok,v==null?null:JN[v],JN[r],x.ex);ok&&s++});
    L.t5.items.forEach((x,i)=>{const nm='l5'+i,v=val(f,nm),ok=v===x.a;fb(f,nm,ok,v==null?null:lab(nm,x.o,v),lab(nm,x.o,x.a),x.ex);ok&&s++});
    finish(f,k,'lesen',s,keys.length)};
  f.querySelector('.again').onclick=()=>rLesen(k,p);
}

/* ---------- Audio ---------- */
let playing=null;
let AUD=null,CUR=1;
function stopAudio(){try{if(AUD){AUD.pause();AUD.onended=null;AUD.onerror=null;const f=AUD._done;AUD=null;f&&f()}}catch(e){}try{TTS?.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}playing=null;document.querySelectorAll('.playbtn').forEach(updPlay)}
const VOICES={f:['airy','glassy'],m:['buttery','rounded']};
function voiceMap(lines){const m={},c={f:0,m:0};lines.forEach(l=>{if(!(l.sp in m)){m[l.sp]=VOICES[l.g||'f'][c[l.g||'f']++%2]}});return m}
function browserSpeak(lines){
  return new Promise((res,rej)=>{
    if(!('speechSynthesis' in window))return rej('none');
    speechSynthesis.cancel();
    const de=speechSynthesis.getVoices().filter(v=>/^de/i.test(v.lang));
    const vm={},c={f:0,m:0};
    lines.forEach((l,i)=>{const u=new SpeechSynthesisUtterance(l.t);u.lang='de-DE';u.rate=.95;
      if(!(l.sp in vm))vm[l.sp]={idx:c[l.g||'f']++,g:l.g||'f'};
      const o=vm[l.sp];if(de.length)u.voice=de[(o.g=='m'?1:0)+o.idx*2]||de[o.idx%de.length]||de[0];
      u.pitch=o.g=='m'?(o.idx?0.75:0.9):(o.idx?1.3:1.12);
      if(i===lines.length-1){u.onend=()=>res();u.onerror=()=>res()}
      speechSynthesis.speak(u)});
  });
}
// Hörtexte: echte deutsche Aufnahmen (MP3), unabhängig von den Stimmen des Geräts
function playFile(id){return new Promise((res,rej)=>{const a=new Audio(`audio/k${CUR}-${id}.mp3`);AUD=a;a._done=res;a.onended=()=>{AUD=null;res()};a.onerror=()=>{AUD=null;rej('load')};a.play().catch(e=>{AUD=null;rej(e)})})}
async function speakDe(t){if(!('speechSynthesis' in window))return;const v=speechSynthesis.getVoices().filter(x=>/^de/i.test(x.lang));if(!v.length)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='de-DE';u.voice=v[0];u.rate=.95;speechSynthesis.speak(u)}
async function speak(lines){
  if(TTS){const vm=voiceMap(lines);
    try{await TTS.speak(lines.map(l=>({text:l.t,voice:vm[l.sp],language:'de'})));return}
    catch(e){if(e&&e.code==='viewer_stopped')return; if(e&&(e.code==='not_granted'))TTS=null; else throw e}}
  await browserSpeak(lines);
}
function updPlay(b){
  const max=+b.dataset.max,used=+b.dataset.used;
  const left=pruef?max-used:Infinity;
  b.disabled=(left<=0)||(playing&&playing!==b);
  b.textContent=playing===b?'■ Stopp':(used?'▶ Noch einmal hören':'▶ Abspielen');
  const c=b.parentNode.querySelector('.cnt');if(c)c.textContent=pruef?`Sie hören diesen Text ${max===1?'einmal':'zweimal'} (${used}/${max}).`:`Übungsmodus: beliebig oft (${used}×).`;
  if(playing===b)b.disabled=false;
}
function player(id,max){return `<div class="play"><button type="button" class="playbtn pri" data-id="${id}" data-max="${max}" data-used="0">▶ Abspielen</button><span class="cnt"></span></div>`}
function bindPlayers(root,scripts){
  root.querySelectorAll('.playbtn').forEach(b=>{updPlay(b);b.onclick=async()=>{
    if(playing===b){stopAudio();return}
    if(pruef&&+b.dataset.used>=+b.dataset.max)return;
    b.dataset.used=+b.dataset.used+1;playing=b;document.querySelectorAll('.playbtn').forEach(updPlay);
    try{await playFile(b.dataset.id)}catch(e){const n=b.parentNode.querySelector('.cnt');if(n)n.textContent='Der Ton konnte nicht geladen werden. Bitte laden Sie die Seite neu.'}
    if(playing===b)playing=null;document.querySelectorAll('.playbtn').forEach(updPlay)}});
}
const trans=lines=>`<div class="trans"><strong>Transkript</strong>${lines.map(l=>`<p><b>${esc(l.sp)}:</b> ${esc(l.t)}</p>`).join('')}</div>`;

/* ---------- Hören ---------- */
function rHoeren(k,p){
  CUR=k.id;
  const H=k.hoeren,S={};let n=0;const keys=[];
  let h=`<form><div class="sec note">Hinweis: Lesen Sie zuerst die Aufgaben, dann hören Sie. Im Prüfungsmodus hören Sie die Texte so oft wie in der echten Prüfung (Teil 1 und 4 zweimal, Teil 2 und 3 einmal). Das Transkript erscheint nach der Abgabe.<div class="ar">اقرأ الأسئلة أولًا ثم استمع. النص المكتوب يظهر بعد التسليم.</div></div>`;
  h+=`<div class="sec"><h3>Teil 1</h3><p class="ins">Sie hören kurze Texte. Zu jedem Text lösen Sie zwei Aufgaben. Sie hören jeden Text zweimal.</p>`;
  H.t1.forEach((m,j)=>{S['h1'+j]=m.script;h+=`<div style="margin-top:10px"><strong>Text ${j+1}</strong>${player('h1'+j,2)}`;
    m.items.forEach((x,i)=>{const nm='h1'+j+'_'+i;keys.push(nm);h+=x.o?item(nm,++n,x.q,sradios(nm,x.o,true,true)):item(nm,++n,x.s,radios(nm,['richtig','falsch']))});h+=trans(m.script)+`</div>`});
  h+=`</div>`;
  S.h2=H.t2.script;h+=`<div class="sec"><h3>Teil 2</h3><p class="ins">${esc(H.t2.intro)} Sie hören den Text einmal. Wählen Sie: a, b oder c.</p>${player('h2',1)}${H.t2.items.map((x,i)=>{keys.push('h2'+i);return item('h2'+i,++n,x.q,sradios('h2'+i,x.o,true,true))}).join('')}${trans(H.t2.script)}</div>`;
  S.h3=H.t3.script;h+=`<div class="sec"><h3>Teil 3</h3><p class="ins">${esc(H.t3.intro)} Sie hören das Gespräch einmal. Sind die Aussagen richtig oder falsch?</p>${player('h3',1)}${H.t3.items.map((x,i)=>{keys.push('h3'+i);return item('h3'+i,++n,x.s,radios('h3'+i,['richtig','falsch']))}).join('')}${trans(H.t3.script)}</div>`;
  S.h4=H.t4.script;h+=`<div class="sec"><h3>Teil 4</h3><p class="ins">${esc(H.t4.intro)} Sie hören die Diskussion zweimal. Wer sagt was?</p>${player('h4',2)}${H.t4.items.map((x,i)=>{keys.push('h4'+i);return item('h4'+i,++n,x.s,radios('h4'+i,H.t4.speakers))}).join('')}${trans(H.t4.script)}</div>`;
  h+=actions()+`</form>`;
  p.innerHTML=h;const f=p.querySelector('form');bindPlayers(p,S);
  f.onsubmit=e=>{e.preventDefault();stopAudio();let s=0;const RF=['richtig','falsch'];
    H.t1.forEach((m,j)=>m.items.forEach((x,i)=>{const nm='h1'+j+'_'+i,v=val(f,nm);let ok;
      if(x.o){ok=v===x.a;fb(f,nm,ok,v==null?null:lab(nm,x.o,v),lab(nm,x.o,x.a),x.ex)}else{const r=x.a?0:1;ok=v===r;fb(f,nm,ok,v==null?null:RF[v],RF[r],x.ex)}ok&&s++}));
    H.t2.items.forEach((x,i)=>{const nm='h2'+i,v=val(f,nm),ok=v===x.a;fb(f,nm,ok,v==null?null:lab(nm,x.o,v),lab(nm,x.o,x.a),x.ex);ok&&s++});
    H.t3.items.forEach((x,i)=>{const v=val(f,'h3'+i),r=x.a?0:1,ok=v===r;fb(f,'h3'+i,ok,v==null?null:RF[v],RF[r],x.ex);ok&&s++});
    H.t4.items.forEach((x,i)=>{const v=val(f,'h4'+i),ok=v===x.a;fb(f,'h4'+i,ok,v==null?null:H.t4.speakers[v],H.t4.speakers[x.a],x.ex);ok&&s++});
    finish(f,k,'hoeren',s,keys.length,()=>{f.classList.add('showtr');f.querySelectorAll('.playbtn').forEach(b=>{b.dataset.max=99;updPlay(b)})})};
  f.querySelector('.again').onclick=()=>rHoeren(k,p);
}

/* ---------- AI helpers ---------- */
const CRIT=[['erfuellung','Erfüllung'],['kohaerenz','Kohärenz'],['wortschatz','Wortschatz'],['strukturen','Strukturen']];
function aiBlock(box,r,label){
  const sc=CRIT.map(([c])=>Math.max(0,Math.min(5,+r.punkte?.[c]||0)));
  const p=Math.round(sc.reduce((a,b)=>a+b,0)/20*100);
  box.innerHTML=`<div class="res ${p>=60?'pass':'fail'}">${esc(label)}: ${p} %</div><div class="crit">${CRIT.map(([c,l],i)=>`<div>${l}<b>${sc[i]}/5</b></div>`).join('')}</div>`;
  const add=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;e.textContent=txt;box.appendChild(e);return e};
  if(r.inhaltspunkte?.length){add('h4','', 'Inhaltspunkte');r.inhaltspunkte.forEach(x=>add('div','',(x.erfuellt?'✓ ':'✗ ')+x.punkt+(x.kommentar?' – '+x.kommentar:'')))}
  if(r.fehler?.length){add('h4','','Fehler und Korrekturen ('+r.fehler.length+')');r.fehler.forEach(x=>{const d=document.createElement('div');d.className='err';const s=document.createElement('s');s.textContent=x.original;const i=document.createElement('ins');i.textContent=x.korrektur;d.append(s,' → ',i);if(x.erklaerung){const e=document.createElement('div');e.textContent=x.erklaerung;d.append(e)}if(x.arabisch){const a=document.createElement('div');a.className='ar';a.textContent=x.arabisch;d.append(a)}box.appendChild(d)})}
  else add('p','','Keine Fehler gefunden. Sehr gut!');
  if(r.korrigierter_text){add('h4','','Korrigierte Fassung');add('div','txt',r.korrigierter_text)}
  if(r.feedback)add('p','',r.feedback);
  if(r.feedback_ar)add('div','ar',r.feedback_ar);
  return p;
}
const JSONSPEC=`Antworte NUR mit JSON in genau dieser Form:
{"punkte":{"erfuellung":0-5,"kohaerenz":0-5,"wortschatz":0-5,"strukturen":0-5},"inhaltspunkte":[{"punkt":"…","erfuellt":true,"kommentar":"kurz"}],"fehler":[{"original":"exakter fehlerhafter Ausdruck aus dem Text","korrektur":"korrekte Form","erklaerung":"kurze Regel auf Deutsch (B1-Niveau)","arabisch":"شرح قصير بالعربية"}],"korrigierter_text":"der ganze Text, korrigiert, möglichst nah am Original","feedback":"2–3 Sätze auf Deutsch: Stärken und was zu üben ist","feedback_ar":"نفس الملاحظة بالعربية باختصار"}
Bewertungsskala je Kriterium: 5 = vollständig/sehr gut (A), 4 = B, 3 = C, 2 = D, 0–1 = E/ungenügend. Liste wirklich jeden Fehler (Grammatik, Rechtschreibung, Groß-/Kleinschreibung, Wortstellung, Wortwahl, Register).`;
async function ask(prompt){return SAMPLE.json(prompt,{modelTier:'default'})}
let MIC=null,micBound=false,micOn=false;
function bindMic(){if(micBound||!DICT)return;micBound=true;
  DICT.onPartial?.(({text})=>{if(MIC)MIC.ta.value=MIC.base+text});
  DICT.onFinal?.(({text})=>{if(!MIC)return;MIC.base+=text+' ';MIC.ta.value=MIC.base;MIC.ta.dispatchEvent(new Event('input'))});
  DICT.onState?.(({state})=>{micOn=state==='listening';document.querySelectorAll('.mic').forEach(b=>{const me=MIC&&MIC.btn===b&&micOn;b.ariaPressed=String(me);b.textContent=me?'■ Aufnahme beenden':'🎤 Sprechen'});if(!micOn)MIC=null});
}
function micBtn(ta){
  const b=document.createElement('button');b.type='button';b.className='mic';b.textContent='🎤 Sprechen';b.ariaPressed='false';b.hidden=!DICT;
  b.onclick=()=>{if(!DICT)return;
    if(micOn){DICT.stop().catch(()=>{});return}
    bindMic();
    MIC={ta,btn:b,base:ta.value?ta.value.replace(/\s*$/,' '):''};
    DICT.start().catch(e=>{if(e?.code==='not_granted')document.querySelectorAll('.mic').forEach(x=>x.hidden=true)});
  };
  return b;
}


/* ---------- Schnellcheck ohne KI ---------- */
const CONN=/\b(weil|denn|deshalb|deswegen|darum|dass|wenn|obwohl|trotzdem|damit|außerdem|aber|zuerst|danach|dann|zum Schluss|einerseits|andererseits)\b/gi;
function quickCheck(kind,t,extra){
  const words=(t.match(/\S+/g)||[]).length,checks=[];
  const add=(ok,label,fix)=>checks.push({ok,label,fix});
  const target=kind==='w3'?40:kind==='sp'?250:80;
  add(words>=target*0.8,`Umfang: ${words} Wörter (Ziel ca. ${target})`,`Schreiben Sie mindestens ${Math.round(target*0.8)} Wörter.`);
  if(kind==='w1'){add(/^\s*(Liebe|Lieber|Hallo|Hi)\b/i.test(t),'Anrede (informell)','Beginnen Sie z. B. mit „Liebe Anna,“ oder „Lieber Paul,“.');
    add(/(Viele|Liebe|Herzliche) Grüße|Bis bald|Dein[e]?\s|Alles Liebe/i.test(t),'Gruß am Schluss','Enden Sie z. B. mit „Viele Grüße“ oder „Liebe Grüße, dein/deine …“.')}
  if(kind==='w3'){add(/Sehr geehrte[r]?\s/.test(t),'Formelle Anrede','Beginnen Sie mit „Sehr geehrte Frau …,“ oder „Sehr geehrter Herr …,“.');
    add(/Mit freundlichen Grüßen|Freundliche Grüße|Viele Grüße/i.test(t),'Gruß am Schluss','Enden Sie mit „Mit freundlichen Grüßen“ und Ihrem Namen.');
    add(/entschuldig|leider|tut mir (sehr )?leid/i.test(t),'Entschuldigung / Bedauern','Schreiben Sie z. B. „Leider kann ich … nicht …“ oder „Entschuldigen Sie bitte, …“.');
    add(/\bSie\b|\bIhnen\b|\bIhr(e|en|em)?\b/.test(t),'Sie-Form','Benutzen Sie in einer formellen E-Mail „Sie/Ihnen“ (groß geschrieben).')}
  if(kind==='w2'){add(/ich finde|meiner meinung nach|ich bin der meinung|ich denke|ich glaube|meines erachtens/i.test(t),'Eigene Meinung','Benutzen Sie Redemittel wie „Meiner Meinung nach …“, „Ich finde, dass …“.');
    add(/\b(weil|denn|deshalb|da)\b/i.test(t),'Begründung','Begründen Sie Ihre Meinung mit „weil …“, „denn …“ oder „deshalb …“.');
    add(extra&&new RegExp(extra,'i').test(t)||/beitrag|meinung von|schreibt|du schreibst|sie schreiben/i.test(t),'Bezug auf die Forumsmeinung','Nehmen Sie Bezug, z. B. „'+(extra||'X')+' schreibt, dass … Ich sehe das anders/genauso, weil …“.')}
  if(kind==='sp'){[['Thema und Struktur (Folie 1)',/thema|präsentation|ich möchte (ihnen|euch)|zuerst|dann/i,'„Ich möchte euch heute das Thema … vorstellen. Zuerst …, dann …“'],['Persönliche Erfahrung (Folie 2)',/ich habe|ich bin|bei mir|meine erfahrung|persönlich/i,'„Ich persönlich habe die Erfahrung gemacht, dass …“'],['Heimatland (Folie 3)',/heimatland|in meinem land|bei uns in|in ägypten|in meiner heimat/i,'„In meinem Heimatland … Zum Beispiel …“'],['Vor- und Nachteile, Meinung (Folie 4)',/vorteil|nachteil|meiner meinung|ich finde/i,'„Ein Vorteil ist …, ein Nachteil ist … Meiner Meinung nach …“'],['Abschluss und Dank (Folie 5)',/danke|bedanke|zum schluss|abschließend/i,'„Zum Schluss möchte ich sagen … Vielen Dank für Ihre Aufmerksamkeit.“']].forEach(([l,r,f])=>add(r.test(t),l,'Zum Beispiel: '+f))}
  const nc=new Set((t.match(CONN)||[]).map(x=>x.toLowerCase())).size;
  add(nc>=(kind==='w3'?1:3),`Satzverbindungen: ${nc} verschiedene Konnektoren`,'Verbinden Sie Sätze mit weil, dass, deshalb, obwohl, wenn, trotzdem …');
  const sent=t.split(/(?<=[.!?])\s+/).filter(x=>x.trim());const lower=sent.filter(x=>/^[a-zäöü]/.test(x.trim()));
  add(lower.length===0,'Großschreibung am Satzanfang',lower.length?'Diese Sätze beginnen klein: „'+lower.slice(0,2).map(x=>x.slice(0,30)).join('“, „')+'“':'');
  const ok=checks.filter(c=>c.ok).length,p=Math.round(ok/checks.length*100);
  return {p,checks};
}
function qcBlock(box,r,label){
  box.innerHTML=`<div class="res ${r.p>=60?'pass':'fail'}">${esc(label)}: ${r.p} % (automatischer Schnellcheck)</div>`;
  r.checks.forEach(c=>{const d=document.createElement('div');d.className=c.ok?'fb ok':'err';d.textContent=(c.ok?'✓ ':'✗ ')+c.label+(c.ok||!c.fix?'':' → '+c.fix);box.appendChild(d)});
  const n=document.createElement('p');n.className='note';n.textContent='Der Schnellcheck prüft Aufbau, Umfang, Redemittel und Satzverbindungen. Eine vollständige Fehlerkorrektur gibt es mit Claude (in claude.ai angemeldet).';box.appendChild(n);
  return r.p;
}
/* ---------- Schreiben ---------- */
function rSchreiben(k,p){
  const W=k.schreiben;
  const parts=[
    {n:1,w:80,min:20,head:'Teil 1 · E-Mail an einen Freund/eine Freundin (ca. 80 Wörter, 20 Minuten)',html:`<p>${esc(W.t1.task)}</p><ul class="pts">${W.t1.points.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="note">Denken Sie an Anrede, Einleitung, die Reihenfolge der Punkte und den Schluss.</p>`,task:W.t1.task+' Inhaltspunkte: '+W.t1.points.join(' | ')+'. Textsorte: informelle E-Mail (du).'},
    {n:2,w:80,min:25,head:'Teil 2 · Diskussionsbeitrag (ca. 80 Wörter, 25 Minuten)',html:`<p>${esc(W.t2.task)}</p><div class="op">${esc(W.t2.opinion)}</div><p>Schreiben Sie nun Ihre Meinung zum Thema (ca. 80 Wörter).</p>`,task:W.t2.task+' Meinung im Forum: '+W.t2.opinion+' Aufgabe: eigene Meinung zum Thema schreiben (Forumsbeitrag), ca. 80 Wörter.'},
    {n:3,w:40,min:15,head:'Teil 3 · Formelle E-Mail (ca. 40 Wörter, 15 Minuten)',html:`<p>${esc(W.t3.task)}</p><p class="note">Achten Sie auf die Anrede und den Gruß am Schluss (Sie-Form).</p>`,task:W.t3.task+' Textsorte: formelle/halbformelle E-Mail (Sie).'}
  ];
  p.innerHTML=`<div class="sec note"><span data-needai hidden>Ihr Text wird von Claude nach den vier Kriterien des Goethe-Zertifikats B1 bewertet: Erfüllung, Kohärenz, Wortschatz, Strukturen. Jeder Fehler wird markiert und korrigiert.</span><span data-noai>Ihr Text wird automatisch geprüft: Umfang, Anrede und Gruß, Redemittel, Satzverbindungen und Großschreibung – mit Korrekturhinweisen.</span><div class="ar">التصحيح بمعايير جوته الأربعة: تحقيق المهمة، الترابط، المفردات، القواعد، مع تصحيح كل خطأ وشرحه.</div></div>`+
  parts.map(x=>`<div class="sec" data-w="${x.n}"><h3>${x.head}</h3>${x.html}<textarea id="w${k.id}_${x.n}" placeholder="Schreiben Sie hier …" spellcheck="false" lang="de"></textarea><div class="actions"><span class="wc">0 Wörter</span><button class="pri" type="button">Text korrigieren</button></div><div class="ai"></div>${window.M&&M[k.id]?MU('Musterlösung anzeigen',mtxt(M[k.id]['w'+x.n])):''}</div>`).join('');
  parts.forEach(x=>{
    const sec=p.querySelector(`[data-w="${x.n}"]`),ta=sec.querySelector('textarea'),wc=sec.querySelector('.wc'),btn=sec.querySelector('button.pri'),box=sec.querySelector('.ai');
    const id=`w${k.id}_${x.n}`;ta.value=draft(id);
    const cnt=()=>{const c=(ta.value.match(/\S+/g)||[]).length;wc.textContent=`${c} Wörter (Ziel: ca. ${x.w})`};cnt();
    ta.oninput=()=>{draft(id,ta.value);cnt()};
    btn.onclick=async()=>{
      const t=ta.value.trim();if((t.match(/\S+/g)||[]).length<10){box.textContent='Bitte schreiben Sie zuerst Ihren Text (mindestens 10 Wörter).';return}
      if(!SAMPLE){const pc=qcBlock(box,quickCheck('w'+x.n,t,x.n===2?(W.t2.opinion.match(/–\s*(\S+)\s*$/)||[])[1]:null),'Teil '+x.n);saveW(k,x.n,pc);return}
      btn.disabled=true;box.textContent='Claude korrigiert Ihren Text …';
      try{
        const r=await ask(`Du bist Prüfer:in für das Goethe-Zertifikat B1, Modul Schreiben, Teil ${x.n}. Das Lehrwerk ist „Spektrum Deutsch B1+“, Kapitel ${k.id} „${k.title}“ (Strukturen: ${k.strukturen.join(', ')}).
Aufgabe für die Lernenden: ${x.task}
Zielumfang: ca. ${x.w} Wörter. Der Text hat ${(t.match(/\S+/g)||[]).length} Wörter.
Bewerte streng, aber fair nach den offiziellen Kriterien (Erfüllung: Inhaltspunkte, Textsorte, Register, Umfang; Kohärenz; Wortschatz; Strukturen). Inhaltspunkte: prüfe jeden Punkt der Aufgabe einzeln (bei Teil 2: eigene Meinung, Begründung, Bezug zur Forumsmeinung; bei Teil 3: Anrede, Entschuldigung, Grund, Gruß).
${JSONSPEC}

TEXT DER LERNENDEN:
"""${t}"""`);
        saveW(k,x.n,aiBlock(box,r,'Teil '+x.n));
      }catch(e){box.textContent=e?.code==='rate_limited'?'Zu viele Anfragen – bitte warten Sie einen Moment.':'Die Korrektur ist gerade nicht möglich. Bitte später erneut versuchen.'}
      btn.disabled=false;
    };
  });
}

/* ---------- Sprechen ---------- */
const FOLIEN=[['Thema vorstellen','Stellen Sie Ihr Thema vor. Erklären Sie Inhalt und Struktur Ihrer Präsentation.'],['Persönliche Erfahrungen','Berichten Sie von Ihrer Situation oder einem Erlebnis zum Thema.'],['Situation im Heimatland','Berichten Sie von der Situation in Ihrem Heimatland und geben Sie Beispiele.'],['Vor- und Nachteile & Meinung','Nennen Sie Vor- und Nachteile und sagen Sie Ihre Meinung. Geben Sie Beispiele.'],['Abschluss & Dank','Beenden Sie Ihre Präsentation und bedanken Sie sich bei den Zuhörern.']];
function rSprechen(k,p){
  const SP=k.sprechen;
  p.innerHTML=`<div class="sec note"><span data-needai hidden>Sprechen Sie mit dem Mikrofon 🎤 (Chrome/Edge) oder tippen Sie Ihre Beiträge. Claude spielt Ihre Gesprächspartnerin in Teil 1 und bewertet am Ende Ihre Sprache nach den Goethe-Kriterien. Die Aussprache kann hier nicht bewertet werden.</span><span data-noai>Teil 1 üben Sie mit einer Partnerin/einem Partner. Ihre Präsentation (Teil 2) wird automatisch geprüft: alle fünf Folien, Umfang, Redemittel, Satzverbindungen.</span><div class="ar">تكلم بالميكروفون أو اكتب. Claude يلعب دور الشريك في الجزء الأول ويقيّم لغتك بمعايير جوته (النطق لا يُقيَّم هنا).</div></div>
  <div class="sec" id="sp1"><h3>Teil 1 · Gemeinsam etwas planen (ca. 3 Minuten)</h3><p>${esc(SP.t1.situation)} Überlegen Sie gemeinsam, was zu tun ist. Machen Sie Vorschläge und reagieren Sie auf die Vorschläge Ihrer Partnerin.</p><ul class="pts">${SP.t1.points.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
   ${M[k.id]?MU('Musterdialog anzeigen',`<div class="txt dlg">${M[k.id].s1.map(([a,t])=>`<p><b>${a==="A"?"Person A":"Person B"}:</b> ${esc(t)}</p>`).join('')}</div>`):''}
   <div data-needai hidden><div class="chat"></div><textarea id="sp1in_${k.id}" style="min-height:80px" placeholder="Ihr Beitrag …" lang="de"></textarea><div class="actions"><button type="button" class="pri send">Senden</button><button type="button" class="start">Partnerin beginnt</button><button type="button" class="eval" disabled>Gespräch bewerten</button><button type="button" class="reset1">Neu beginnen</button><span class="note st"></span></div><div class="ai"></div></div></div>
  <div class="sec" id="sp2"><h3>Teil 2 · Ein Thema präsentieren (ca. 3 Minuten)</h3><p>Thema: <strong>${esc(SP.t2.topic)}</strong></p><div class="folien">${FOLIEN.map((x,i)=>`<div class="folie"><small>Folie ${i+1}</small><div><strong>${i==0?esc(SP.t2.topic):x[0]}</strong></div><p>${x[1]}</p></div>`).join('')}</div>
   <textarea id="sp2in_${k.id}" placeholder="Halten Sie Ihre Präsentation (Mikrofon) oder schreiben Sie sie hier …" lang="de"></textarea><div class="actions"><span class="wc"></span></div>${M[k.id]?MU('Musterpräsentation anzeigen',`<div class="txt">${esc(M[k.id].s2)}</div>`):''}
   <h3 style="margin-top:16px">Teil 3 · Über ein Thema sprechen</h3><p>Ihre Prüferin/Ihr Partner stellt Ihnen nach der Präsentation Fragen:</p>
   ${SP.t3.questions.map((q,i)=>`<p><strong>${esc(q)}</strong></p><textarea id="sp3in_${k.id}_${i}" style="min-height:80px" placeholder="Ihre Antwort …" lang="de"></textarea>`).join('')}
   ${M[k.id]?MU('Musterantworten anzeigen',`<div class="txt">${SP.t3.questions.map((q,i)=>esc(q)+'\n→ '+esc(M[k.id].s3[i])).join('\n\n')}</div>`):''}
   <div class="actions"><button type="button" class="pri eval2">Präsentation und Antworten bewerten</button></div><div class="ai"></div></div>`;
  // mic buttons
  p.querySelectorAll('textarea').forEach(ta=>{ta.value=draft(ta.id);ta.addEventListener('input',()=>draft(ta.id,ta.value));ta.insertAdjacentElement('afterend',micBtn(ta))});
  const ta2=p.querySelector('#sp2in_'+k.id),wc2=p.querySelector('#sp2 .wc');const c2=()=>wc2.textContent=`${(ta2.value.match(/\S+/g)||[]).length} Wörter (eine 3-Minuten-Präsentation hat ca. 250–350 Wörter)`;c2();ta2.addEventListener('input',c2);
  // Teil 1 chat
  const s1=p.querySelector('#sp1'),chat=s1.querySelector('.chat'),inp=s1.querySelector('#sp1in_'+k.id),st=s1.querySelector('.st'),box1=s1.querySelector('.ai');
  let hist=[];try{hist=JSON.parse(store['c'+k.id]||'[]')}catch(e){hist=[]}
  const draw=()=>{chat.innerHTML='';hist.forEach(m=>{const d=document.createElement('div');d.className='msg '+(m.w==='S'?'me':'ki');d.textContent=m.t;chat.appendChild(d)});chat.scrollTop=chat.scrollHeight;s1.querySelector('.eval').disabled=hist.filter(m=>m.w==='S').length<3;s1.querySelector('.start').hidden=hist.length>0};
  draw();
  const partner=async()=>{st.textContent='Partnerin antwortet …';
    try{const r=await SAMPLE(`Du bist die Gesprächspartnerin in der mündlichen Prüfung Goethe-Zertifikat B1, Teil 1 „Gemeinsam etwas planen“. Situation: ${SP.t1.situation} Zu besprechende Punkte: ${SP.t1.points.join('; ')}.
Sprich natürlich auf B1-Niveau, duze die Partnerin/den Partner, 1–3 kurze Sätze. Reagiere auf den letzten Beitrag (zustimmen, ablehnen mit Grund oder Gegenvorschlag) und bringe dann einen noch nicht besprochenen Punkt ein. Korrigiere keine Fehler. Wenn alle Punkte besprochen sind, fasse kurz zusammen.
Bisheriges Gespräch:
${hist.map(m=>(m.w==='S'?'Kandidat: ':'Du: ')+m.t).join('\n')||'(noch nichts – beginne mit einer Begrüßung und dem ersten Vorschlag)'}
Antworte nur mit deinem nächsten Gesprächsbeitrag.`,{modelTier:'default',cache:false});
      const t=(r.text||'').trim().replace(/^Du:\s*/,'');hist.push({w:'K',t});store['c'+k.id]=JSON.stringify(hist);save();draw();st.textContent='';
      speakDe(t);
    }catch(e){st.textContent=e?.code==='rate_limited'?'Bitte kurz warten.':'Antwort nicht möglich.'}};
  s1.querySelector('.start').onclick=partner;
  s1.querySelector('.reset1').onclick=()=>{hist=[];delete store['c'+k.id];save();box1.innerHTML='';draw()};
  s1.querySelector('.send').onclick=async()=>{const t=inp.value.trim();if(!t)return;hist.push({w:'S',t});inp.value='';draft(inp.id,'');store['c'+k.id]=JSON.stringify(hist);save();draw();await partner()};
  s1.querySelector('.eval').onclick=async()=>{box1.textContent='Claude bewertet Ihre Beiträge …';
    try{const r=await ask(`Du bist Prüfer:in für das Goethe-Zertifikat B1, Modul Sprechen, Teil 1 „Gemeinsam etwas planen“. Situation: ${SP.t1.situation} Punkte: ${SP.t1.points.join('; ')}.
Hier ist das Gespräch (als Text; Aussprache nicht bewerten). Bewerte NUR die Beiträge des Kandidaten: Erfüllung (Vorschläge machen, reagieren, Punkte besprechen, Interaktion), Kohärenz, Wortschatz, Strukturen. Inhaltspunkte = Vorschläge machen / auf Vorschläge reagieren / mehrere Planungspunkte besprechen / zu einer Einigung kommen. „korrigierter_text“ = alle Beiträge des Kandidaten korrigiert, ein Beitrag pro Zeile.
${JSONSPEC}

GESPRÄCH:
${hist.map(m=>(m.w==='S'?'KANDIDAT: ':'PARTNERIN: ')+m.t).join('\n')}`);
      store['s'+k.id+'_1']=aiBlock(box1,r,'Teil 1');saveSp(k)}catch(e){box1.textContent='Bewertung gerade nicht möglich.'}};
  // Teil 2+3
  const s2=p.querySelector('#sp2'),box2=s2.querySelector('.ai');
  s2.querySelector('.eval2').onclick=async()=>{const pres=ta2.value.trim();if((pres.match(/\S+/g)||[]).length<20){box2.textContent='Bitte halten oder schreiben Sie zuerst Ihre Präsentation.';return}
    if(!SAMPLE){store['s'+k.id+'_2']=qcBlock(box2,quickCheck('sp',pres),'Teil 2 + 3');saveSp(k);return}
    box2.textContent='Claude bewertet Ihre Präsentation …';
    const ans=SP.t3.questions.map((q,i)=>`Frage: ${q}\nAntwort: ${p.querySelector('#sp3in_'+k.id+'_'+i).value.trim()||'(keine Antwort)'}`).join('\n');
    try{const r=await ask(`Du bist Prüfer:in für das Goethe-Zertifikat B1, Modul Sprechen, Teil 2 „Ein Thema präsentieren“ und Teil 3 „Über ein Thema sprechen“. Thema: ${SP.t2.topic}. Die fünf Folien verlangen: 1) Thema und Struktur vorstellen, 2) persönliche Erfahrungen, 3) Situation im Heimatland mit Beispielen, 4) Vor- und Nachteile und eigene Meinung, 5) Abschluss und Dank. Teil 3: auf Fragen antworten.
Die Präsentation liegt als Text/Transkript vor (Aussprache nicht bewerten). Inhaltspunkte = die fünf Folien + Antworten auf die Fragen.
${JSONSPEC}

PRÄSENTATION:
"""${pres}"""

TEIL 3:
${ans}`);
      store['s'+k.id+'_2']=aiBlock(box2,r,'Teil 2 + 3');saveSp(k)}catch(e){box2.textContent='Bewertung gerade nicht möglich.'}};
}
function saveW(k,n,pc){store['w'+k.id+'_'+n]=pc;const ws={1:.4,2:.4,3:.2},done=[1,2,3].filter(n=>store['w'+k.id+'_'+n]!=null);const tw=done.reduce((a,n)=>a+ws[n],0);setR(k.id,'schreiben',Math.round(done.reduce((a,n)=>a+store['w'+k.id+'_'+n]*ws[n],0)/tw),100)}
function saveSp(k){const a=store['s'+k.id+'_1'],b=store['s'+k.id+'_2'];const v=a!=null&&b!=null?Math.round(a*.35+b*.65):(a??b);setR(k.id,'sprechen',v,100)}

/* ---------- Ergebnis ---------- */
function rErg(k,p){
  const rows=MODS.map(([m,l])=>{const r=getR(k.id,m),pc=pct(r);return `<tr><td>${l}</td><td>${r?(m=='schreiben'||m=='sprechen'?pc+' / 100':r.s+' / '+r.m):'–'}</td><td>${pc==null?'noch offen':`<span class="res ${pc>=60?'pass':'fail'}" style="font-size:17px">${pc} % · ${pc>=60?'bestanden':'nicht bestanden'}</span>`}</td></tr>`}).join('');
  const kp=kapPct(k);
  p.innerHTML=`<div class="sec"><h3>Ergebnis Kapitel ${k.id}</h3><p class="ins">Wie beim Goethe-Zertifikat B1 gilt jedes Modul ab 60 % als bestanden.</p><table class="sum"><thead><tr><th>Teil</th><th>Punkte</th><th>Ergebnis</th></tr></thead><tbody>${rows}</tbody></table>${kp?`<p class="res" style="margin-top:14px">Durchschnitt: ${kp.p} % (${kp.n} von 5 Teilen)</p>`:''}<div class="actions" style="margin-top:12px"><button type="button" class="reset">Ergebnisse dieses Kapitels löschen</button></div></div>`;
  p.querySelector('.reset').onclick=()=>{Object.keys(store).forEach(x=>{if(new RegExp('^(r'+k.id+'[a-z]|[ws]'+k.id+'_|c'+k.id+'$)').test(x))delete store[x]});save();renderKap(k,'ergebnis')};
}

route();
}
