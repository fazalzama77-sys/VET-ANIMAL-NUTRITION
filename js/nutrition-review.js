(() => {
  const stops=[0,6,20,34,48,65,75,82];
  const stages=['The question','Starting point','How it works','Trace the result','What changes?','Use the result','Recall','Answer'];
  const settings={
    energy:['Heat increment (units)',0,35,15,20],
    square:['Target protein (% dry matter)',6,38,16,22],
    tare:['Ignore dish mass',0,1,0,1],
    calf:['Show starter over time',0,1,0,1]
  };
  const button=(a,label)=>`<button type="button" data-nr="${a}">${label}</button>`;
  const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;');
  const art=window.nutritionPlates;
  const defaults=story=>settings[story.art]||[story.change.label,0,1,0,1];
  function download(story,value,link) {
    const img=new Image();
    img.onload=()=>{
      const canvas=document.createElement('canvas');
      canvas.width=1080;canvas.height=1920;
      canvas.getContext('2d').drawImage(img,0,0,1080,1920);
      const a=document.createElement('a');
      a.download=story.id+'-nutrition.png';
      a.href=canvas.toDataURL();a.click();
    };
    img.onerror=()=>{link.textContent='Could not save. Retry';};
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(art.portrait(story,value));
  }
  function mount(slot,id) {
    const story=window.nutritionStories?.[id];
    if(!slot||!story||!art)return false;
    const {cases,question,apply,recall,answer}=story;
    const [label,min,max,initial,change]=defaults(story);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const root=document.createElement('section');
    root.className='nr';
    root.setAttribute('aria-label','Visual review');
    root.innerHTML=`<div class="nr-entry">
      <div class="nr-mini" aria-hidden="true">${art.svg(art.diagram(story,2,initial))}</div>
      <div><small>Visual review · Draft</small><strong>${escape(question)}</strong></div>
      ${button('start','▶ Start 90-second review')}</div>
      <div class="nr-player" hidden>
        <header><strong></strong><output></output></header><progress max="90" aria-label="Elapsed time"></progress>
        <div class="nr-art"></div>
        <div class="nr-copy" aria-live="polite"></div>
        <label class="nr-adjust" hidden><span>${escape(label)} <output></output></span>
          <input type="${max===1?'checkbox':'range'}" min="${min}" max="${max}" step="1"></label>
        <div class="nr-controls">${button('back','Back')}${button('play','Pause')}${button('next','Next')}</div>
        <div class="nr-actions">${button('exit','Back to lesson')}${button('more','More +')}</div>
        <div class="nr-more" hidden>
          <div>${button('explore','Try a change')}${button('finish','Finished diagram')}${button('replay','Replay')}${button('save','Save final PNG')}</div>
          <p>Changing the model pauses playback. Play resumes the guided example.</p>
          <p>${id.startsWith('p')?'Illustrative record. Follow the approved practical and safety instructions.':'Teaching examples only. Check the lesson for full tables, exceptions and standards.'}</p>
        </div>
      </div><div class="nr-original"></div>`;
    const $=q=>root.querySelector(q), btn=a=>$('[data-nr="'+a+'"]');
    const player=$('.nr-player'),entry=$('.nr-entry'),panel=$('.nr-more'),input=$('input'),picture=$('.nr-art');
    let t=0,stage=-1,frame,last,playing=false,value=initial,custom=false,origin,observer,removed;
    function status(){
      btn('play').textContent=playing?'Pause':t>=90?'Replay':'Play';
      btn('back').disabled=stage===0;
      btn('next').disabled=stage===7;
      btn('more').setAttribute('aria-expanded',String(!panel.hidden));
    }
    function run(on){
      cancelAnimationFrame(frame);
      playing=on;
      if(on){
        last=performance.now();
        frame=requestAnimationFrame(tick);
      }
      status();
    }
    function tick(now){
      if(!root.isConnected||document.hidden)return run(false);
      seek(t+Math.max(0,now-last)/1000);
      last=now;
      if(playing)frame=requestAnimationFrame(tick);
    }
    function paint(){
      const [a,b,c]=cases;
      const benchmark=!!settings[story.art];
      const step=[0,0,1,2,3,4,4,4][stage];
      const bridge={
        energy:'65 minus 15 leaves 50 units of net energy. This can support maintenance and production.',
        square:'20 parts of the 8% feed and 8 parts of the 36% feed give 448 ÷ 28 = 16%. This is one nutrient only.',
        tare:'15 ÷ 50 gives 30% dry matter. The remaining 35 g accounts for 70% of the fresh sample.',
        calf:'Starter enters the rumen. Microbes ferment it there, while suckled milk normally takes the bypass route.'
      }[story.art];
      const notes=[question,a[1],b[1],bridge||c[1],benchmark?c[1]:story.change.result,apply,recall,answer];
      const title=[story.title,a[0],b[0],bridge?story.title:c[0],benchmark?c[0]:'What changes?', 'In practice','Pause to think',story.title][stage];
      const message=custom?modelText(story,value):notes[stage];
      $('header strong').textContent=custom?'Explore':stages[stage];
      input.value=value;input.checked=!!value;
      $('.nr-adjust').hidden=stage!==4;
      $('.nr-adjust output').textContent=max===1?'':value;
      const plate=stage===7&&!custom;
      picture.classList.toggle('nr-plate',plate);
      picture.innerHTML=plate?art.portrait(story,value):art.svg(art.diagram(story,step,value));
      picture.firstChild.setAttribute('aria-label',plate?[story.title,...cases.flat(),apply,answer].join('. '):story.title+'. '+message);
      $('.nr-copy').hidden=plate;
      $('.nr-copy').innerHTML='<strong>'+escape(title)+'</strong> '+escape(message);
      status();
    }
    function seek(time,force=false){
      t=Math.max(0,Math.min(90,time));
      $('progress').value=t;
      $('header output').textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')+' / 1:30';
      const next=stops.filter(v=>v<=t).length-1;
      if(next!==stage||force){
        stage=next; custom=false;
        value=stage>=4?change:initial;
        if((!settings[story.art]||story.art==='square')&&stage>=5)value=initial;
        paint();
      }
      if(t>=90)run(false);
    }
    function reveal(){
      const bar=document.querySelector('.topbar');
      const y=player.getBoundingClientRect().top+scrollY-(bar?.offsetHeight||0)-6;
      window.scrollTo({top:y,behavior:'instant'});
    }
    function hidden(){if(document.hidden)run(false);}
    function dispose(){
      run(false);observer?.disconnect();removed?.disconnect();
      document.removeEventListener('visibilitychange',hidden);
    }
    function open(){
      origin=[scrollX,scrollY];
      player.hidden=false;entry.hidden=true;panel.hidden=true;
      seek(0,true);run(!reduced.matches);
      btn('play').focus({preventScroll:true});reveal();
      document.addEventListener('visibilitychange',hidden);
      observer=new IntersectionObserver(([e])=>{if(!e.isIntersecting||e.intersectionRatio<.18)run(false);},{threshold:[0,.18]});
      observer.observe(picture);
      removed=new MutationObserver(()=>{if(!root.isConnected)dispose();});
      removed.observe(document.body,{childList:true,subtree:true});
    }
    root.addEventListener('click',e=>{
      const act=e.target.closest('[data-nr]')?.dataset.nr;
      if(!act)return;
      if(act==='start'){open();return;}
      if(act==='exit'){
        dispose();entry.hidden=false;player.hidden=true;
        btn('start').focus({preventScroll:true});
        window.scrollTo({left:origin[0],top:origin[1],behavior:'instant'});return;
      }
      if(act==='more'){
        panel.hidden=!panel.hidden;
        if(!panel.hidden){run(false);panel.scrollIntoView({block:'nearest',behavior:'instant'});}
        status();return;
      }
      if(act==='save'){run(false);download(story,value,btn('save'));return;}
      panel.hidden=true;
      if(act==='explore'){run(false);seek(48,true);input.focus({preventScroll:true});}
      else if(act==='play'&&t<90){
        if(custom)seek(t,true);
        run(!playing);
      }else if(act==='replay'||act==='play'){seek(0,true);run(!reduced.matches);}
      else {
        run(false);
        seek(act==='finish'?90:stops[stage+(act==='next'?1:-1)],true);
      }
      reveal();
    });
    input.addEventListener('input',()=>{
      run(false);custom=true;value=max===1?Number(input.checked):input.valueAsNumber;
      stage=4;t=48;$('progress').value=t;$('header output').textContent='0:48 / 1:30';
      paint();
    });
    window.mountStudyVisual?.($('.nr-original'),id);
    slot.append(root);
    return true;
  }
  function modelText(story,v){
    if(story.art==='energy')return '65 − '+v+' = '+(65-v)+' net units. Earlier losses stay fixed.';
    if(story.art==='square')return v<8||v>36?'Choose a target from 8% to 36%.':'Use '+(36-v)+' low and '+(v-8)+' high parts by dry weight. Check the rest of the ration.';
    if(!settings[story.art])return v?story.change.result:story.cases[2][1];
    return story.cases[v?2:1][1];
  }
  window.mountNutritionReview=(slot,id)=>{
    try{return mount(slot,id);}catch(e){console.error('Review unavailable',id,e);return false;}
  };
})();
