'use strict';
const QUIZ=window.AUDIMAX_QUIZ;
const sceneChoices=new Map(QUIZ.map(q=>[q.id,q.scenes[0].id]));
const quizElementMap=new Map();
for(const q of QUIZ)for(const scene of q.scenes)for(const el of scene.elements)quizElementMap.set(q.id+'-'+el.id,el);
function sceneHTML(q,scene){
 const photo=D.photos.find(p=>p.id===scene.photo);
 return `<div class="quiz-scene" id="scene-${q.id}" role="tabpanel" aria-label="${esc(scene.label)}">
 <div class="scene-image"><img src="${esc(photo.src)}" alt="${esc(photo.title)}" loading="lazy" decoding="async">${scene.elements.map((el,i)=>el.areas.map(([x,y,w,h],j)=>`<button class="scene-hotspot" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%" data-quiz-element="${q.id}-${el.id}" aria-label="${esc(el.label)} – Erklärung öffnen"><span aria-hidden="true">${i+1}</span></button>`).join('')).join('')}</div>
 <p class="scene-caption">${esc(photo.title)} · Zielbild <a href="${esc(photo.src)}" target="_blank" rel="noopener noreferrer">größer ansehen</a></p>
 <p class="element-intro">Was gehört dazu?</p><ul class="scene-elements">${scene.elements.map((el,i)=>`<li><button data-quiz-element="${q.id}-${el.id}"><span class="element-index" aria-hidden="true">${i+1}</span><span>${esc(el.label)}</span><span class="element-info" aria-hidden="true">i</span></button></li>`).join('')}</ul></div>`;
}
function quizCard(q){const scene=q.scenes.find(s=>s.id===sceneChoices.get(q.id));const done=state.done(day,'quiz-'+q.id);return `<details class="quiz-card" data-quiz="${q.id}"><summary><span class="quiz-tick ${done?'is-checked':''}" aria-hidden="true">${done?'✓':'?'}</span><h2>${esc(q.question)}</h2><span class="quiz-chevron" aria-hidden="true"></span></summary><div class="quiz-body"><p class="quiz-intro">${esc(q.intro)}</p><div class="scene-tabs" role="tablist" aria-label="Bilder zu ${esc(q.question)}">${q.scenes.map(s=>`<button role="tab" id="tab-${q.id}-${s.id}" aria-selected="${s.id===scene.id}" aria-controls="scene-${q.id}" data-quiz-scene="${s.id}" data-quiz-parent="${q.id}">${esc(s.label)}</button>`).join('')}</div><div data-scene-container="${q.id}">${sceneHTML(q,scene)}</div><div class="quiz-card-footer"><button class="btn quiz-confirm ${done?'confirmed':''}" data-quiz-confirm="${q.id}" aria-pressed="${done}">${done?'Geprüft – Markierung aufheben':'Ja, geprüft'}</button><a href="?view=checklists" data-view="checklists" class="quiz-full-list">Zur vollständigen Checkliste</a></div></div></details>`;}
function quizStatus(){const done=QUIZ.filter(q=>state.done(day,'quiz-'+q.id)).length;$('#quiz-progress').textContent=`${done} von ${QUIZ.length} geprüft`;$('#quiz-progressbar').style.width=`${done/QUIZ.length*100}%`;}
function renderQuiz(){$('#quiz-cards').innerHTML=QUIZ.map(quizCard).join('');quizStatus();}
function openQuizElement(key){const el=quizElementMap.get(key);if(!el)return;const found=taskMap.get(el.task);if(!found)return;const n=found.node;
 const ownInfo=el.infoIndices?el.infoIndices.map(i=>n.info[i]).filter(Boolean):(n.info||[]);
 const related=(el.related||[]).flatMap(id=>taskMap.get(id)?.node.info||[]);
 const info=[...new Set([...(n.label!==el.label?[n.label]:[]),...(el.listNotes?found.list.notes||[]:[]),...(found.parents||[]).flatMap(p=>p.info||[]),...ownInfo,...related])];
 const photos=n.photos||(found.parents||[]).findLast(p=>p.photos)?.photos;
 openInfo({task:{...n,label:el.label,info,photos}});
 const source=document.createElement('p');source.className='quiz-source';source.textContent='Aus der Checkliste „'+found.list.title+'“';$('#info-content').prepend(source);
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.quizElement)openQuizElement(b.dataset.quizElement);
 if(b.dataset.quizScene){const q=QUIZ.find(q=>q.id===b.dataset.quizParent);const scene=q.scenes.find(s=>s.id===b.dataset.quizScene);sceneChoices.set(q.id,scene.id);document.querySelectorAll(`[data-quiz-parent="${q.id}"]`).forEach(t=>t.setAttribute('aria-selected',t.dataset.quizScene===scene.id));document.querySelector(`[data-scene-container="${q.id}"]`).innerHTML=sceneHTML(q,scene);}
 if(b.dataset.quizConfirm){const id=b.dataset.quizConfirm;const done=!state.done(day,'quiz-'+id);state.set(day,[{id:'quiz-'+id}],done);b.setAttribute('aria-pressed',done);b.classList.toggle('confirmed',done);b.textContent=done?'Geprüft – Markierung aufheben':'Ja, geprüft';const tick=document.querySelector(`[data-quiz="${id}"] .quiz-tick`);tick.classList.toggle('is-checked',done);tick.textContent=done?'✓':'?';quizStatus();status();}
});
document.addEventListener('toggle',e=>{if(e.target.matches?.('details.quiz-card')&&e.target.open&&!new URL(location.href).searchParams.has('review')){document.querySelectorAll('details.quiz-card[open]').forEach(d=>{if(d!==e.target)d.open=false;});}},true);
window.addEventListener('storage',e=>{if(e.key===state.key)renderQuiz();});
renderQuiz();

const requestedQuestion=new URL(location.href).searchParams.get('question');
if(QUIZ.some(q=>q.id===requestedQuestion))document.querySelector(`[data-quiz="${requestedQuestion}"]`).open=true;

// Die Bildauswahl lässt sich zur Abstimmung gesammelt öffnen.
if(new URL(location.href).searchParams.has('review'))document.querySelectorAll('details.quiz-card').forEach(d=>d.open=true);

document.addEventListener('keydown',e=>{const b=e.target.closest('button[data-quiz-parent]');if(!b||!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;const tabs=[...document.querySelectorAll('[data-quiz-parent="'+b.dataset.quizParent+'"]')];let index=tabs.indexOf(b);if(e.key==='Home')index=0;else if(e.key==='End')index=tabs.length-1;else index=(index+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;e.preventDefault();tabs[index].focus();tabs[index].click();});
