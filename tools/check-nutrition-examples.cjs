// Numerical checks against the SVG labels. Node only, no runtime dependencies.
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const env={document:{createElement:()=>({getContext:()=>({measureText:t=>({width:8*t.length})})})}};
env.window=env;
for(const f of ['data/nutrition-stories.js','js/nutrition-plates.js']){
  vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'..',f),'utf8'),env);
}
const stories=env.nutritionStories;
const render=(id,v)=>env.nutritionPlates.diagram(stories[id],3,v);
assert.equal(Object.keys(stories).length,97);
for(const s of Object.values(stories)){
  for(const v of [0,1]){
    if(['energy','square'].includes(s.art))continue;
    assert.doesNotMatch(render(s.id,v),/NaN|Infinity|="undefined"/);
  }
}
for(let t=6;t<=38;t++){
  const svg=render('u3-t07',t);
  if(t<8||t>36){assert.match(svg,/No mixture/);continue;}
  const parts=[...svg.matchAll(/>(\d+) parts<\/text>/g)].map(m=>Number(m[1]));
  const [low,high]=parts;
  assert.equal(low+high,28);
  assert.equal((8*low+36*high)/(low+high),t);
  assert.ok(svg.includes('= '+t+'%'));
}
for(let h=0;h<=35;h++){
  const svg=render('u1-t14',h);
  const levels=[...svg.matchAll(/>(\d+)<\/text>/g)].map(m=>Number(m[1]));
  assert.deepEqual(levels,[100,100-25,100-25-10,100-25-10-h]);
}
const tare=render('p1-t05',1);
const dm=(45-30)/(80-30)*100;
assert.ok(tare.includes(dm+'% dry')&&tare.includes((100-dm)+'% loss')&&tare.includes(45/80*100+'% (wrong)'));
function check(id,expected){
  const scene=stories[id];
  const observed=[...scene.art.split(' ').slice(1),scene.change.mark].map(Number);
  assert.deepEqual(observed,expected,id);
}
check('u1-t04',[10,10*.3,10*.6,10*.2]);
check('u1-t16',[100,100-20,100-20-20,100-20-40]);
check('u1-t17',[10,5,2.5,20].map(d=>50/d));
check('u2-t01',[12,10,8,8*1.5]);
check('u2-t03',[40,40-10,40-10-18,40-10-35]);
check('u2-t09',[10,10-2,6,6-2]);
check('u3-t01',[100,200,400,800].map(kg=>Number((kg**0.75).toFixed(1))));
check('u3-t04',[3,4,5,6].map(fat=>.4*10+15*(10*fat/100)));
check('p1-t06',[5,.5,.1,.1*2]);
check('p1-t09',[2,.4,.1,.1*2]);
const rest=100-10-20-5-5;
check('p1-t10',[rest,rest-10,rest-10-5,rest]);
check('p1-t12',[1,3,2,4].map(n=>n/10));
check('p1-t13',[60,60-20,40-30,40-25]);
check('p2-t02',[12,8,6,16].map(d=>48/d));
check('p2-t03',[30,20,30-20-5,0]);
check('p3-t01',[40,12,40+12,40+12+6]);
check('p3-t02',[12,20*.4,12-8,14-8]);
check('p3-t04',[60,60-15,45/3,45/2]);
check('p4-t01',[80,100,120,150].map(g=>g*.20));
for(const [id,expected] of Object.entries({
 'p1-t03':.4*.9*100,'p1-t07':2*6.25,'p1-t08':.12/2*100,'p1-t11':5.2-.2,
 'p2-t01':15+40+4*2.25,'p4-t04':1/10*100,'p4-t05':(300-30)/150,'p4-t07':800-200
})){
 assert.ok(JSON.stringify(stories[id].cases).includes(String(+expected.toFixed(3)))||stories[id].apply.includes(String(+expected.toFixed(3))),id);
}
console.log('Worked examples, all Pearson targets and all heat-increment settings passed.');
