// All geometry uses a 360-unit page. Inline colours also work in standalone exports.
window.nutritionPlates = (() => {
  const ink='#142f47', muted='#405d70', teal='#006b60', blue='#1658a0', rust='#a14518',
    gold='#f2bf62', mint='#a3deca', sky='#b9ddfa', paper='#f4f9f9', white='#fff';
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const path=(d,fill='none',stroke=ink,w=1.6)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const oval=(x,y,rx,ry,fill,stroke=fill)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
  const txt=(x,y,s,c=ink,size=16,anchor='middle',bold=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${c}" font-size="${size}" font-weight="${bold}">${esc(s)}</text>`;
  const g=(x,y,s,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${s}</g>`;
  const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const ruler=document.createElement('canvas').getContext('2d');
  function wrap(s,width,size,bold=600){
    ruler.font=bold+' '+size+'px Arial';
    const lines=[''];
    for(const word of s.split(' ')){
      const next=(lines.at(-1)+' '+word).trim();
      if(ruler.measureText(next).width>width) lines.push(word);
      else lines[lines.length-1]=next;
    }
    return lines;
  }
  function lines(x,y,s,w,size,c=ink,bold=600) {
    return wrap(s,w,size,bold).map((line,i)=>txt(x,y+i*(size+4),line,c,size,'start',bold)).join('');
  }
  const scoop=path('M0 6L31 9Q35 8 37 3L40 -3H4Z',gold,rust)+path('M0 6L-23 -4',rust,rust,5)+path('M4 -3Q16 -22 40 -3Z','#e8ab4d',rust)+path('M12 -6l3 -2m6 1l3 2m3 -3l3 1','none',rust);
  function energy(i,h){
    const levels=[100,75,65,65-h],loss=[25,10,h];
    let s=txt(180,19,'Illustrative energy units',muted,15)+g(22,45,scoop,.8);
    levels.forEach((v,j)=>{
      const y=33+56*j;
      if(j>i+1)return;
      const x=73+v*1.18;
      s+=trace('M73 '+(y+15.5)+'h'+v*1.18,j===3?teal:blue,31).replaceAll('linecap="round"','linecap="butt"')+txt(73+v*.59,y+22,v,white,18)
       +txt(203,y+20,['Gross · GE','Digestible · DE','Metabolisable · ME','Net · NE'][j],ink,16,'start');
      if(j<3 && j<=i){
        if(loss[j]===0){s+=txt(180,y+48,'No heat deduction',rust,15);return;}
        const cut=loss[j]*1.18;
        s+=rect(73,y+30,x-73-cut,26,mint)+path(`M${x-cut} ${y+31}h${cut}q0 6 7 6h7v13h-7q-20 0 -${cut+7} -19Z`,gold,'none')
        +txt(x+16,y+48,'−'+loss[j]+' '+['faeces','urine + gases','heat increment'][j],rust,15,'start');
      }
    });
    return s+txt(180,257,h===15?'Net energy → maintenance + production':'Heat 15 → '+h+'    •    NE 50 → '+(65-h),teal,16);
  }
  function square(i,t){
    const a=36-t,b=t-8,ok=a>=0&&b>=0;
    let s=txt(180,22,'Crude protein · dry matter basis',muted,16)+txt(62,65,'8% feed',teal,18)+txt(62,152,'36% feed',rust,18)
      +path('M105 60L255 146 M105 146L255 60','none',muted,2)+oval(180,103,39,32,white,blue)+txt(180,109,t+'%',blue,20);
    if(!ok)return s+txt(180,203,'Outside the 8–36% range',rust,19)+txt(180,233,'No mixture can meet this target.',ink);
    if(i>=1)s+=txt(301,65,a+' parts',teal)+txt(301,152,b+' parts',rust)+txt(300,85,'36 − '+t,muted,15)+txt(300,172,t+' − 8',muted,15);
    if(i>=2)s+=trace('M26 200h'+11*a,teal,21).replaceAll('linecap="round"','linecap="butt"')+trace('M'+(26+11*a)+' 200h'+11*b,rust,21).replaceAll('linecap="round"','linecap="butt"')+rep(27,k=>path('M'+(37+k*11)+' 189v21','none',white,.7))
      +txt(180,235,`(8 × ${a} + 36 × ${b}) ÷ 28 = ${t}%`,ink,18)+txt(180,258,'28 parts by dry weight · example only',muted,15);
    return s;
  }
  function tare(i,error){
    let s=txt(180,21,'Illustrative balance readings',muted,15);
    ['Empty','Fresh','Dried'].forEach((label,j)=>{
      const x=60+j*120,h=[0,32,11][j];
      s+=g(x,94,oval(0,18,46,9,'#d7e5e7')+path('M-46 -12L-38 9Q0 24 38 9L46 -12Z',sky,blue)+oval(0,-12,46,9,white,blue)
      +(j?path(`M-42 -12Q-14 ${-12-h*2} 42 -12Q0 3 -42 -12Z`,j===1?mint:gold,j===1?teal:rust):'')
      +txt(0,-50,label)+txt(0,44,[30,80,45][j]+' g',blue,19)
      +(j&&i>=1?txt(0,67,j===1?'−30 = 50':'−30 = 15',teal):''));
    });
    if(i>=2)s+=rect(20,181,96,28,teal)+rect(116,181,224,28,sky)+txt(68,201,'30% dry',white)+txt(228,201,'70% loss')
      +txt(180,233,'15 g ÷ 50 g × 100 = 30% dry matter',ink,17)
      +txt(180,256,error?'With dish · 45 ÷ 80 = 56.25% (wrong)':'Dry residue 15 g   +   loss 35 g',error?rust:teal,15);
    return s;
  }
  function calf(i,starter){
    // Calf faces left. Routes are schematic projections, not a dissection plane.
    const solid=i===2||i>=3&&starter, active=starter&&solid;
    const milkJoint='83 76',starterJoint='148 90';
    const guide=(start,target,color)=>path('M'+start+'L'+target,'none',color,1.4)
      +oval(...target.split(' ').map(Number),2,2,color);
    let s=path('M13 97L33 57Q48 27 73 41L97 58Q119 76 148 66Q201 48 254 57Q313 53 322 79L331 146L324 154L314 110L307 150L312 187H294L278 155L274 184H259L260 143Q215 161 163 150L155 186H139L137 144L124 181H109L113 131Q89 119 75 86L62 86L39 110Q14 117 13 97Z','#f6dfbd','#835f42')
    +path('M73 53Q97 32 108 44Q95 63 73 53M15 92Q23 88 39 106Q14 118 13 97Z','#ddb894','#835f42')
    +oval(48,64,3,3,ink)+oval(22,98,2,1,ink)
    +path('M168 97C167 65 223 65 242 78C277 104 234 126 205 119Q171 120 168 97Z',mint,teal,2)
    +path('M144 107C127 128 153 147 197 145Q232 144 243 127Q239 119 224 125C190 137 161 103 144 107Z',sky,blue,2)
    +txt(52,134,'Milk',blue,16)+txt(52,151,'via closed',blue,14)+txt(52,167,'groove',blue,14)
    +trace('M34 93Q57 61 '+milkJoint+'L142 98Q150 104 159 124L177 132',blue,4)+path('M170 125L181 134L168 135Z',blue,blue)
    +txt(211,105,'Rumen',ink,15)+guide('198 167','187 139',blue)+txt(205,183,'Abomasum',blue,15)
    +guide('59 117',milkJoint,blue);
    if(solid)s+=trace('M34 86Q57 52 86 68L'+starterJoint+'L185 90',rust,3)+path('M178 85L189 90L178 95Z',rust,rust)
      +txt(170,22,'Starter to rumen',rust,16)+guide('148 30',starterJoint,rust);
    const h=active?31:10;
    return s+rect(10,199,340,65,'#dcefeb',12)+txt(23,223,'Rumen papillae',teal,16,'start')
      +txt(23,246,active?'Starter · weeks later':'Milk alone',ink,15,'start')
      +g(191,247,path('M0 0H142','none',teal,7)+rep(7,k=>path(`M${k*20} 0q4 -${h} 8 -${h}t6 ${h}`,mint,teal,2)));
  }
  // Original small instrument, tissue and feed studies. Local origin at the centre.
  const rose='#fac2b5', red='#993e40';
  const stroke=(d,c=ink,w=2)=>path(d,'none',c,w);
  const grain=oval(0,0,15,24,gold,rust)+path('M-5 22Q-12 7 -3 1Q8 8 5 22Z','#fff2bb',rust)+stroke('M0 -17Q3 -12 0 -5',rust);
  const leaf=path('M0 24Q-37 0 -3 -30Q27 -8 0 24Z',mint,teal)+stroke('M0 30L-2 -19M0 10L-10 -2M0 1L8 -8',teal);
  const glass=path('M-12 -28H12L9 -25V-7L26 19Q29 26 20 26H-20Q-29 26 -26 19L-9 -7V-25Z',white,blue);
  const organ=path('M-27 -9C-28 -36 12 -27 24 -14C36 0 20 30 0 23C-22 30 -31 13 -27 -9Z',rose,red);
  const gut=stroke('M-19 -27Q-19 -18 -9 -18H14Q30 -18 21 -6Q17 -3 8 -3H-13Q-26 -3 -21 9Q-19 13 -10 13H13Q23 13 21 26',red,13)+stroke('M-19 -27Q-19 -18 -9 -18H14Q30 -18 21 -6Q17 -3 8 -3H-13Q-26 -3 -21 9Q-19 13 -10 13H13Q23 13 21 26',rose,9);
  const shell=path('M-22 6C-22 -9 -10 -30 0 -30S22 -10 22 6C22 34 -22 34 -22 6Z','#fff5dc','#996436',3);
  const drawings={
    mineral:rep(3,k=>g((k-1)*20,k===1?-8:6,oval(0,0,12,12,[sky,mint,gold][k],ink)+txt(0,4,['Mo','S','Cu'][k],ink,11))),
    energyScale:rect(-28,-25,56,15,blue,2)+rect(-28,-5,42,15,teal,2)+rect(-28,15,29,15,rust,2)+txt(0,-14,'DE',white,11)+txt(-7,6,'ME',white,11)+txt(-13,26,'NE',white,11),
    scoop:g(-7,0,scoop,1.1),
    heat:rep(3,j=>stroke('M'+(j*18-18)+' 26q-10 -11 0 -24t0 -26',rust,4)),
    stem:leaf,grain:g(-15,6,grain,.74)+g(10,-3,grain),
    dish:path('M-30 -5L-22 13Q0 24 22 13L30 -5Z',sky,blue)+oval(0,-5,30,10,white,blue)+oval(0,-4,21,5,gold,rust),
    muscle:path('M-31 21C-18 11 -21 -17 19 -18L29 -27L34 -19C18 -9 20 19 -16 18L-26 28Z',rose,red)+rep(4,k=>stroke('M-17 '+(16-k*2)+'Q-5 '+(8-k*6)+' 16 -14',red,1.2)),
    bone:path('M-25 5C-40 2 -34 -17 -22 -11L20 -11C32 -20 40 -3 28 3C39 13 25 24 17 11H-18C-25 23 -40 15 -25 5Z','#ffefcb','#855a2d')+stroke('M-12 -4H15','#c58e4e',4),
    rumen:organ+stroke('M-25 -4Q-10 8 14 -4M16 -19Q7 -11 20 -4L26 -3M-21 -17L-31 -27',red,3),
    liver:path('M-30 -9Q-26 -26 1 -20L31 -12Q32 1 12 3L-21 23Q-35 26 -30 -9Z','#bb6259',red)+stroke('M6 -18L1 10',red),
    micro:rep(5,k=>`<g transform="rotate(${k*72})">${oval(0,-18,10,5,mint,teal)+stroke('M10 -18q6 -7 12 0',teal,1)}</g>`)+oval(0,0,4,7,gold,rust),
    gut,caecum:path('M-21 -29V-9Q-29 17 -5 29Q-14 12 2 -3Q18 -10 22 -26L14 -29Q6 -8 -12 -12V-29Z',rose,red)+stroke('M-20 -6L-10 -3M-22 3L-14 6M-19 13L-12 15',red),
    fat:rep(3,k=>oval(k*16-16,-20,6,6,gold,rust)+stroke('M'+(k*16-16)+' -12l-4 9 8 9 -8 9 6 9',rust,3)),
    drop:path('M0 -30C-10 -13 -22 0 -19 12C-15 33 15 33 19 12C22 0 10 -13 0 -30Z',sky,blue)+stroke('M-11 5Q-13 16 -3 18',white,4),
    milk:path('M-9 -26H9V-14L18 -1V27H-18V-1L-9 -14Z',white,blue)+rect(-12,-30,24,7,teal,2)+path('M-17 0Q-6 -4 2 0L17 0V18H-17Z',sky,blue),
    blood:rep(3,k=>g([-12,13,0][k],[-11,0,15][k],oval(0,0,16,10,rose,red)+oval(0,0,8,4,'#fff1da',red))),
    thyroid:rect(-7,-28,14,56,sky,6)+rep(6,k=>stroke('M-7 '+(k*9-22)+'h14',blue,1))+oval(-12,0,9,20,rose,red)+oval(12,0,9,20,rose,red)+rect(-9,5,18,6,red),
    eye:path('M-32 0Q-2 -36 32 0Q-2 36 -32 0Z',white,ink)+oval(0,0,14,15,mint,teal)+oval(0,0,7,9,ink)+oval(4,-4,3,3,white),
    cell:oval(0,0,28,24,sky,blue)+oval(-9,3,10,11,'#b7b2e2','#494a90')+oval(12,-7,8,4,rose,red)+oval(10,12,5,3,mint,teal),
    straw:rep(7,k=>stroke('M'+(k*7-28)+' 22l'+(k%2?8:14)+' -'+(42+k%3*4),k%2?rust:'#c08931',4))+stroke('M-22 -1h42m-43 4h42',teal,3),
    cake:rep(3,k=>g(0,13-14*k,path('M-25 0L11 -8L26 -1V8L-9 15L-25 9Z','#c9925b','#7b4b20')+stroke('M-24 1L-9 8L25 0','#7b4b20'))),
    breath:stroke('M-30 -14H8C30 -14 18 -35 10 -24M-21 0H22Q36 0 29 -11M-30 14H8Q27 14 12 26',blue,4),
    balance:stroke('M0 -25V23M-16 25H16M-24 -15H24',ink,4)+rep(2,k=>g(k?21:-21,0,path('M-12 6L0 -14L12 6Q0 24 -12 6Z',mint,teal)+stroke('M-12 6H12',teal))),
    mill:path('M-26 -27H26L9 -1H-9Z',gold,rust)+rep(2,k=>oval(k?14:-14,12,13,13,sky,blue)+oval(k?14:-14,12,5,5,white,blue)),
    pellet:rep(7,k=>g((k%3-1)*21,Math.floor(k/3)*18-17,path('M-8 0L1 -8L9 1L-1 9Z','#cc9348','#805824')+oval(4,-4,5,5,gold,'#805824'))),
    silo:path('M-29 -6Q-3 -33 29 -6V21H-29Z',mint,teal)+stroke('M-31 -9Q-3 -36 31 -9',ink,6)+stroke('M-30 -5V24H30V-5',muted,5)+rep(3,k=>stroke('M-21 '+(3+k*7)+'h42',teal,1)),
    sand:rep(20,k=>oval((k%5-2)*11,Math.floor(k/5)*9-12,3,2,k%3?muted:rust)),
    scale:rect(-29,-23,58,50,blue,8)+oval(0,-4,21,15,white)+stroke('M0 2L10 -11',rust,3)+rect(-14,17,28,4,sky),
    flask:glass+path('M-12 0Q0 6 12 0L23 18Q25 23 20 23H-20Q-25 23 -23 18Z',mint,teal)+stroke('M-8 -14h10M-8 -20h8',blue,1),
    book:rect(-23,-28,46,56,teal,5)+rect(-17,-24,36,47,white,2)+rep(5,k=>stroke('M-10 '+(k*8-16)+'h23',k?muted:teal,k?1:4)),
    womb:organ+oval(-4,-8,9,9,white,red)+stroke('M6 -7Q22 16 -9 11L-4 5',white,7),
    wool:rep(5,k=>stroke('M'+(k*11-22)+' -26q-7 6 0 12t0 12t0 12t0 12','#946326',3)),
    wheel:oval(0,0,26,26,white,ink)+rep(4,k=>`<g transform="rotate(${k*45})">${stroke('M0 -25V25',muted,3)}</g>`)+oval(0,0,6,6,gold,rust),
    egg:shell+oval(0,4,14,15,gold,rust),shell:shell+stroke('M-12 15Q0 26 12 15',rust,3),
    skin:rect(-29,-13,58,37,rose,3)+stroke('M-28 -16q10 -5 18 0t18 0t18 0',red,7)+rep(3,k=>stroke('M'+(k*16-10)+' 6l-8 -34',ink))
  };
  function trace(d,c,w){
    const line=stroke(d,c,w);
    return line.replace('<path ','<path opacity=".22" ')+line.replace('<path ','<path pathLength="1" class="nr-flow" stroke-dasharray="1" ');
  }
  function field(story,i,v){
    const [mode,...marks]=story.art.split(' ');
    const numeric=mode==='mass'||mode==='plot';
    const altered=i===3&&v===1;
    const limit=Number(story.change.mark);
    const peak=numeric?Math.max(...marks,limit):1;
    const floor=numeric?Math.min(0,limit):0;
    const span=250/(peak-floor);
    const zero=16-floor*span;
    if(altered)marks[2]=story.change.mark;
    const focus=i===4?-1:Math.min(i,2);
    let s='';
    if(!numeric && i<3){
      const pos=93;
      const color=[blue,teal,rust][i];
      s+=oval(180,pos,82,82,[sky,mint,'#ffdfac'][i],color)
        +g(180,pos,drawings[marks[i]],2.12);
      if(mode!=='compare')s+=trace('M60 202H300',teal,3);
      marks.forEach((m,k)=>{
        const x=60+k*120;
        s+=oval(x,202,21,21,white,k===i?color:'#bed5d7')+g(x,202,drawings[m],.53);
        const lab=story.cases[k][0];
        const short=wrap(lab,113,14,700).filter(Boolean);
        short.forEach((line,n)=>{s+=txt(x,243+n*16,line,k===i?color:muted,14);});
      });
      return s;
    }
    if(!numeric&&mode!=='compare'){
      s+=stroke('M50 46V223','#c5dcd8',4);
      if(i>=1)s+=trace('M50 46V'+(i<3?133:223),teal,4);
    }
    story.cases.forEach(([label,note],k)=>{
      const y=46+89*k;
      const color=[blue,teal,rust][k];
      const on=focus===k, waiting=i<3&&k>i;
      const changed=altered&&k===2;
      if(changed){
        s+=rect(0,y-44,360,89,'#ffedd4');
        label='Changed condition';
        note=story.change.label;
      }
      const x=numeric?16:99;
      if(numeric){
        const width=Number(marks[k])*span;
        s+=txt(x,y-22,label,color,17,'start')+rect(x,y-11,250,13,'#d7e7e9',6);
        if(!waiting){
          if(floor<0)s+=stroke('M'+zero+' '+(y-15)+'v21',ink);
          s+=trace('M'+zero+' '+(y-4.5)+'h'+width,color,on?14:10).replaceAll('linecap="round"','linecap="butt"')
            +txt(339,y+1,marks[k],color,on?20:17,'end');
          if(mode==='plot')s+=oval(zero+width,y-4.5,6,6,white,color);
        }
      }else{
        if(!drawings[marks[k]])throw Error('Unknown symbol '+marks[k]);
        s+=oval(50,y,37,37,on?[sky,mint,'#ffdfac'][k]:white,on?color:'#bfd5dc')
          +g(50,y,drawings[marks[k]],.94)
          +txt(x,y-20,label,color,17,'start');
      }
      if(!waiting&&!(on&&numeric&&i<3))s+=lines(x,numeric?y+20:y+1,note,numeric?330:253,numeric?14.5:15.5,ink,400);
    });
    return s;
  }
  // Paired axes use the actual input and output coordinates, including the altered point.
  const curves={
    'u1-t02':['Nutrient supply · example units','Response units',[4,6,8,10]],
    'u4-t02':['Nutrient supply · example units','Response units',[2,4,6,5]],
    'u3-t01':['Body weight · kg','Metabolic size · kg⁰·⁷⁵',[100,200,400,800]],
    'u3-t04':['Milk fat · % in 10 kg milk','4% fat-corrected milk · kg',[3,4,5,6]],
    'p1-t12':['Phosphorus · mg/L','Absorbance',[1,2,3,null]],
    'p4-t01':['Feed consumed · g/day','Protein · g/day at 20%',[80,100,120,150]]
  };
  function graph(story,i,v){
    const [axis,units,xs]=curves[story.id];
    const ys=story.art.split(' ').slice(1).map(Number);
    ys.push(+story.change.mark);
    if(story.id==='p1-t12')[ys[1],ys[2]]=[ys[2],ys[1]];
    const x=n=>44+278*n/Math.max(...xs);
    const y=n=>204-145*n/Math.max(...ys);
    const changed=i===3&&v===1;
    let s=txt(20,24,units,ink,17,'start')+txt(180,256,axis,muted,16)+stroke('M44 41V204H340',ink)
      +txt(31,209,'0',muted,14);
    const assay=story.id==='p1-t12';
    // Standards establish the line. The unknown is interpolated, never a third standard.
    const points=assay?(i===0?[0]:i===1?[0,2]:[0,1,2]):[0,1,2].slice(0,i+1);
    if(changed&&xs[3]!==null)points.push(3);
    points.sort((a,b)=>xs[a]-xs[b]);
    if(points.length>1)s+=trace('M'+points.filter(k=>!assay||k!==1).map(k=>x(xs[k])+' '+y(ys[k])).join('L'),teal,3);
    for(const j of points){
      const px=x(xs[j]),py=y(ys[j]);
      const active=j===(assay?[0,2,1,1][i]:changed?3:i);
      s+=stroke('M'+px+' 204V'+py,'#9bbcc2',1.5)
        +oval(px,py,active?7:5,active?7:5,active?rust:blue,white)
        +txt(px,225,xs[j],ink,15)+txt(px,py-14,ys[j],active?rust:blue,16);
    }
    if(assay&&i>=2)s+=txt(107,112,'Unknown',rust,14)+stroke('M143 114L'+x(xs[1])+' '+y(ys[1]),rust,1.3);
    if(changed&&xs[3]===null)s+=stroke('M44 59H335',rust,2)+txt(192,49,'0.40 outside standards',rust,16);
    return s;
  }
  function bunker(i,v){
    // Horizontal slices of a packed clamp, seen from the cut end.
    const leak=i>=2&&!(i===3&&v);
    const xy=(x,y,z)=>[24+220*x+85*z,216-104*y-57*z];
    const face=(points,color,edge)=>path('M'+points.map(p=>xy(...p).join(' ')).join('L')+'Z',color,edge,1.5);
    let s=face([[0,0,0],[1,0,0],[1,0,1],[0,0,1]],'#bed1d3',muted)
       +face([[1,0,0],[1,0,1],[1,1,1],[1,1,0]],'#a7baba',muted)
       +face([[0,0,0],[1,0,0],[1,1,0],[0,1,0]],'#d9e89a',teal);
    for(let k=0;k<5;k++){
      s+=stroke('M28 '+(127+18*k)+'h211','#9ca650',1.5);
      for(let j=0;j<13;j++)s+=stroke('M'+(32+j*16)+' '+(121+18*k)+'l7 '+((k+j)%2?3:-3),'#647937',2);
    }
    s+=face([[0,1,0],[1,1,0],[1,1,1],[0,1,1]],ink,ink)
      +txt(179,88,leak?'Cover breach':'Sealed cover',white,16);
    if(leak)s+=oval(84,109,21,7,gold,rust)+trace('M59 46Q83 62 84 158',rust,5)
      +path('M76 152L84 166L92 152Z',rust,rust)+txt(66,35,'Air enters',rust)
      +rect(105,142,127,38,'#ffe3bb',6)+txt(168,167,'Heating risk',rust);
    else s+=txt(186,34,'Air entry limited',teal)+rect(39,143,188,39,white,5)+txt(133,168,i?'Sugars → acids':'Packed forage',teal,17);
    return s+txt(180,249,'Silage bunker · cut end',muted,16);
  }
  function wall(i,v){
    const lignin=i===3&&v===1?15:10;
    const a=60,b=40;
    const fractions=[a-b,b-lignin,lignin];
    let s=txt(180,23,'Forage · % of dry matter',muted,16);
    s+=rect(30,66,300,58,'#d9e7eb',6)+rect(30,66,180,58,teal)+txt(270,91,'Other',ink)+txt(270,112,'40%',ink);
    if(i>=1)s+=rect(90,66,120,58,blue)+txt(60,100,'20',white,18);
    if(i>=2)s+=rect(90+fractions[1]*3,66,lignin*3,58,rust)+txt(90+fractions[1]*1.5,100,fractions[1],white,18)+txt(210-lignin*1.5,100,lignin,white,16);
    s+=stroke('M30 58V49H210V58',teal)+txt(120,44,'NDF 60',teal);
    if(i>=1)s+=stroke('M90 131V140H210V131',blue)+txt(150,159,'ADF 40',blue);
    if(i>=2)s+=rep(3,k=>rect(48,174+k*28,20,18,[teal,blue,rust][k],3)+txt(84,189+k*28,['Hemicellulose','Cellulose','Lignin · ADL'][k],ink,16,'start')+txt(310,189+k*28,fractions[k]+'%',ink,16,'end'));
    return s;
  }
  function feedMill(i,v){
    const fault=i===3&&v===1;
    const mixing=storyMix(fault);
    let s=txt(180,24,'Feed mill · material path',muted)
      +path('M24 59H123L89 106H57Z',gold,rust)+g(73,72,drawings.grain,.54)
      +rect(60,105,26,57,sky)+g(73,125,drawings.mill,.78)
      +txt(73,190,'Grinding',blue);
    if(i>0)s+=trace('M73 153V163H156V124',teal,5)+mixing;
    if(i>1)s+=trace('M215 124H277V169',teal,5)+g(277,184,drawings.pellet)+txt(277,230,'Pellets',rust);
    return s;
  }
  function storyMix(fault){
    return path('M134 67H232V126Q186 181 134 126Z',white,blue)
      +rep(4,row=>rep(7,col=>oval(145+col*12,81+row*14,4,4,(fault?col<2:(row+col)%3===0)?rust:gold)))
      +stroke('M141 100H225M159 87V113M186 87V113M210 87V113',ink,3)
      +txt(183,56,'Mixer',blue)+txt(180,190,fault?'Check lot':'Mixing',fault?rust:teal);
  }
  const models={energy,square,tare,calf};
  function diagram(story,i,value){
    if(i<4){
      if(curves[story.id])return graph(story,i,value);
      if(story.id==='u1-t21')return bunker(i,value);
      if(story.id==='p1-t13')return wall(i,value);
      if(story.id==='p4-t04')return feedMill(i,value);
    }
    return models[story.art]?.(i,value) ?? field(story,i,value);
  }
  function svg(s,h=270){
    return `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="${h}" viewBox="0 0 360 ${h}" font-family="Arial,sans-serif" role="img">${rect(0,0,360,h,paper)}${s}</svg>`;
  }
  function portrait(story){
    const {title,answer,apply,art,recall}=story;
    const value=({energy:20,square:16,calf:1,tare:1})[art]??0;
    const key={
      energy:'Total digestible nutrients include digestible fat × 2.25. Starch equivalent compares fat gain. Food units use a reference feed. Fuel values estimate energy per gram.',
      square:'At 16%, each low part lacks 8 points. Each high part adds 20. Opposite gaps give 20 low and 8 high. The deficit and surplus cancel.',
      calf:'Simplified routes. Early colostrum supplies antibodies. With drinking water, starter fermentation provides butyrate to support papilla growth over weeks.',
      tare:'Subtract the dish from each reading. Compare feeds on a dry basis. Other volatiles can escape during drying, especially from silage.'
    }[art];
    const prompt=wrap(recall,324,15,700);
    const conclusion=wrap(answer,324,16,600);
    const showQuestion=prompt.length*19+conclusion.length*20<=146;
    const start=showQuestion?Math.min(510,622-prompt.length*19-conclusion.length*20):517;
    const summary=key||apply;
    const fits=showQuestion&&start>=400+(wrap(summary,324,16,400).length-1)*20;
    const y=fits?start:517;
    return svg(txt(18,27,'ANIMAL NUTRITION     /     '+story.id.toUpperCase()+'     •     DRAFT',teal,13,'start')
      +lines(18,59,title,324,22)+g(0,100,diagram(story,4,value))
      +lines(18,394,summary,324,16,muted,400)
      +rect(0,y,360,640-y,'#103b52')
      +(fits?lines(18,y+22,recall,324,15,'#a6e9dc',700):'')
      +lines(18,y+28+(fits?prompt.length*19:0),fits?answer:answer.replace(/^(Yes|No)\. /,''),324,16,white),640);
  }
  return {svg,diagram,portrait};
})();
