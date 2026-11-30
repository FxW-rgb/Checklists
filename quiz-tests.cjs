const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const ctx={window:{}};for(const file of ['data.js','quiz-data.js'])vm.runInNewContext(fs.readFileSync(file,'utf8'),ctx);
const D=ctx.window.AUDIMAX_DATA,Q=ctx.window.AUDIMAX_QUIZ;
const tasks=new Map();function index(nodes){for(const n of nodes){tasks.set(n.id,n);index(n.children||[]);}}D.checklists.forEach(l=>index(l.tasks));
test('five quiz questions resolve to real photos, existing tasks and valid marker regions',()=>{
 assert.equal(Q.length,5);const ids=new Set();
 for(const q of Q){assert.ok(q.question.endsWith('?'));assert.ok(!ids.has(q.id));ids.add(q.id);assert.ok(q.scenes.length>=2);
  for(const scene of q.scenes){assert.ok(D.photos.some(p=>p.id===scene.photo&&p.src),scene.photo);const elements=new Set();
   for(const e of scene.elements){assert.ok(tasks.has(e.task),e.task);assert.ok(!elements.has(e.id));elements.add(e.id);assert.ok(e.areas.length);
    for(const [x,y,w,h]of e.areas){assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=100&&y+h<=100,e.id);}
   }
  }
 }
});
test('quiz is the default route with checklists and only the three requested guides preserved',()=>{
 const html=fs.readFileSync('index.html','utf8'),app=fs.readFileSync('app.js','utf8');
 assert.equal((html.match(/data-page=/g)||[]).length,3);for(const view of ['quiz','checklists','guides'])assert.ok(html.includes('data-page="'+view+'"'));
 assert.ok(app.includes("searchParams.get('view')||'quiz'"));assert.equal(D.checklists.length,7);assert.equal(D.guides.map(g=>g.id).sort().join(','),'cookies,pretzels,wardrobe');
});
test('new images fill relevant controls, lighting, storage and staff-view references',()=>{
 const photo=id=>D.photos.find(p=>p.id===id);for(const id of ['coffee-controls-pending','alea-registers-staff-pending','counter-fridge-controls','showcase-light-plug','fridge3-setup','black-elements-gallery-stored'])assert.ok(photo(id).src.startsWith('assets/nov30/'));
 assert.ok(D.photos.filter(p=>p.id.startsWith('n30-')).length>=31);
});
