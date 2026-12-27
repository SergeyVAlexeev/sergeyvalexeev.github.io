"use strict";

const data=[{"c":6,"n":9,"tr":1,"w":0.003259,"loo":-1.061508365},{"c":15,"n":11,"tr":0,"w":0.00729,"loo":-1.074938752},{"c":9,"n":12,"tr":1,"w":0.01223,"loo":-1.079420607},{"c":18,"n":13,"tr":0,"w":0.008974,"loo":-1.066621854},{"c":5,"n":19,"tr":1,"w":0.02332,"loo":-1.18104347},{"c":17,"n":21,"tr":0,"w":0.016202,"loo":-1.014173221},{"c":13,"n":25,"tr":0,"w":0.022073,"loo":-1.199514842},{"c":14,"n":31,"tr":0,"w":0.023456,"loo":-1.024615669},{"c":4,"n":41,"tr":1,"w":0.033779,"loo":-1.075725257},{"c":8,"n":46,"tr":1,"w":0.058418,"loo":-1.119799438},{"c":10,"n":52,"tr":0,"w":0.087602,"loo":-1.318549016},{"c":16,"n":63,"tr":0,"w":0.055448,"loo":-0.681183668},{"c":2,"n":67,"tr":1,"w":0.136528,"loo":-1.080985857},{"c":11,"n":67,"tr":0,"w":0.165089,"loo":-1.172352695},{"c":1,"n":78,"tr":1,"w":0.252185,"loo":-1.379352507},{"c":7,"n":78,"tr":1,"w":0.094147,"loo":-0.654858568}],names=['Clarify','Apply','Refine','Evaluate'],Q=s=>document.querySelector(s),fmt=(v,n=3)=>v.toFixed(n).replace('-','−'),pct=a=>(a.w*100).toFixed(1)+'%',arm=a=>a.tr?'Intervention':'Control'
let step=0,pick=14,omit=false,weights=false,extra=false
function clinics(){
return '<div class="cluster">'+data.map((a,k)=>{
let r=Math.sqrt(a.n)*3.6,colour=a.tr?'#006557':'#394960'
let dots=Array.from({length:a.n},(_,j)=>'<circle cx="'+(40+3.35*Math.sqrt(j)*Math.cos(j*2.4))+'" cy="'+(40+3.35*Math.sqrt(j)*Math.sin(j*2.4))+'" r="1.43"/>').join('')
return '<button data-clinic="' +k+'" aria-pressed="'+(pick===k)+'" title="Clinic '+a.c+' · '+a.n+' patients · '+pct(a)+'" aria-label="Clinic '+a.c+', '+a.n+' patients, '+arm(a)+'"><svg viewBox="0 0 80 80" aria-hidden="true" fill="'+colour+'"><circle cx="40" cy="40" r="'+(weights?Math.sqrt(a.w)*63:r+3)+'" fill="none" stroke="'+colour+'" '+(omit&&k===pick?'stroke-dasharray="4 3"':'')+'/>'+(omit&&k===pick?'':weights?'<circle cx="40" cy="40" r="'+(Math.sqrt(a.w)*63)+'" opacity=".35"/>':dots)+'</svg>'+(weights?pct(a):a.n)+'</button>'}).join('')+'</div><div class="legend"><span style="color:var(--g)">● Intervention</span><span>● Control</span><span>'+(weights?'Partial leverage':'Patients per clinic')+'</span></div>'}
function scale(){
const xx=v=>50+(v+1.5)*460,x=xx(-1.079),y=xx(omit?data[pick].loo:-1.079)
return '<svg viewBox="0 0 560 116" aria-hidden="true"><text x="'+x+'" y="23" font-size="17" fill="#394960" text-anchor="middle">All clinics · −1.079</text><path d="M50 66H510 M'+x+' 33V77" stroke="#4a5e60" stroke-width="2"/><path d="M'+x+' 66H'+y+'" stroke="#006557" stroke-width="5"/><circle cx="'+y+'" cy="66" r="9" fill="#006557"/><g fill="#4a5e60" font-size="16"><text x="35" y="100">−1.5</text><text x="280" y="100" text-anchor="middle">PHQ-9 points</text><text x="485" y="100">−0.5</text></g></svg>'
}
function chart(show){
const x=v=>98+(v+3)*117
let s='<svg viewBox="0 0 600 280" role="img" aria-label="PHQ-9 treatment differences and 95% intervals. Apply spans zero. '+(show?'Refine excludes zero.':'')+'"><g fill="#2e4242" font-size="17" text-anchor="middle"><path d="M449 29V225 M98 225H566" stroke="#81938e"/><text x="449" y="20">No effect</text>'
for(let j=-3;j<=1;j++)s+='<text x="'+x(j)+'" y="247">'+fmt(j,0)+'</text>'
s+='<text x="126" y="276">Fewer symptoms</text><text x="501" y="276">More symptoms</text></g>'
for(let [i,row] of [[-2.579,-1.079,.421],[-1.879,-1.022,-.165]].entries()){
if(i&&!show)break
let [l,b,h]=row,y=79+i*97,c=i?'#006557':'#394960'
s+='<g fill="'+c+'" font-size="18"><text x="5" y="'+(y+6)+'">'+names[1+i]+'</text><path stroke="'+c+'" stroke-width="3" d="M'+x(l)+' '+y+'H'+x(h)+' M'+x(l)+' '+(y-8)+'v16 M'+x(h)+' '+(y-8)+'v16"/><circle cx="'+x(b)+'" cy="'+y+'" r="7"/><g text-anchor="middle"><text x="'+x(b)+'" y="'+(y-17)+'">'+fmt(b)+'</text><text x="'+x(l)+'" y="'+(y+29)+'">'+fmt(l)+'</text><text x="'+(x(h)+(i?-12:9))+'" y="'+(y+29)+'">'+fmt(h)+'</text></g></g>'}
return s+'</svg>'}
const tabs=Q('.tabs')
tabs.innerHTML=names.map((v,i)=>'<button data-step="'+i+'"><span>0'+(i+1)+'</span>'+v+'</button>').join('')
Q('#rows').innerHTML=data.map(a=>'<tr><td>'+a.c+'</td><td>'+arm(a)+'</td><td>'+a.n+'</td><td>'+pct(a)+'</td><td>'+fmt(a.loo)+'</td></tr>').join('')
function render(){
let a=data[pick]
tabs.querySelectorAll('button').forEach((el,i)=>el.setAttribute('aria-pressed',i===step))
let title=['Which clinics carry the most weight?','Leave one clinic out','Where does the extra precision come from?','What would you put in the abstract?'][step]
let lead=['Choose a clinic. Compare the last two circles, then switch from patient counts to the share of weight each clinic carries in estimating the treatment effect.','Start with the fitted generalised linear model. Omit the selected clinic or choose another circle. Then put it back. Watch the estimated difference in depression scores move.','A more precise estimate could be useful. Could you justify assuming the same correlation for every pair of patients within any one clinic?','Compare the dots first, then the intervals. Negative values favour treatment. Both analyses use the same 633 patients.'][step]
let left=step<2?clinics():chart(step===3||extra)
let side='<div class="k">Clinic '+a.c+' · '+arm(a)+'</div>'
if(step===0){
left+='<div class="buttons"><button id="toggle">'+(weights?'Show patient counts':'Show treatment weights')+'</button><button id="twin">Compare 78-patient clinics</button></div>'
side+='<div class="figure">'+a.n+' patients</div><div class="row">Partial leverage <strong>'+pct(a)+'</strong></div><p>Clinics 1 and 7 each contributed 78 patients at follow-up, yet their shares are 25.2% and 9.4%. Size alone cannot tell you how much a clinic matters.</p><p class="small">In your SAP, compare actual recruitment with what you assumed at design.</p>'
}else if(step===1){
left+=scale()+'<div class="buttons"><button id="toggle" class="primary">'+(omit?'Restore clinic '+a.c:'Omit clinic '+a.c)+'</button><button id="twin">Compare 78-patient clinics</button></div>'
side+='<div class="figure">'+fmt(omit?a.loo:-1.079)+' points</div><div class="k">'+(omit?'Without clinic '+a.c:'All 16 clinics')+'</div><p>'+(omit?'With all clinics the estimate is −1.079. Omitting this one makes the apparent benefit '+(a.loo < -1.079?'larger.':'smaller.'):'The full estimate favours treatment by just over one point. The vertical tick marks this estimate throughout.')+'</p><p class="small">CV3 uses all 16 deletion estimates to measure uncertainty. This check gives no reason by itself to exclude a clinic.</p>'
}else if(step===2){
left+='<div class="buttons"><button class="primary" id="toggle">'+(extra?'Show Apply alone':'Add exchangeable GEE')+'</button></div>'
side='<div class="k">Optional step</div><h3>'+(extra?'Two choices changed':'Start with Apply')+'</h3><p>'+(extra?'The exchangeable GEE assumes a common within-clinic correlation and uses CV1 instead of CV3. You cannot attribute the narrower interval to correlation alone.':'The GLM interval includes both improvement and a small worsening. The trial authors’ approach adds assumptions. Explore it alongside Apply.')+'</p><p class="small">Unequal clinic sizes alone do not disprove exchangeability. Document your reason for refining in advance.</p>'
}else{
side='<div class="k">Table 11 · nine months</div><h3>Same direction, different certainty</h3><p>Only the GEE interval excludes zero. With 16 clinics and concentrated influence, the paper gives greater weight to the wider CV3 interval.</p><details><summary>See suggested abstract wording</summary><blockquote>“Both analyses suggest a modest improvement in symptoms. The evidence for that improvement is sensitive to the method of analysis.”</blockquote></details>'
}
Q('#stage').innerHTML='<h3>'+title+'</h3><p>'+lead+'</p><div class="split"><div>'+left+'</div><div class="side" aria-live="polite">'+side+'</div></div>'
Q('#back').disabled=step===0;Q('#back').style.visibility=step?'visible':'hidden'
Q('#position').textContent=(step+1)+' / 4   ·   '+names[step]
Q('#next').textContent=step===3?'SAP template ↓':names[step+1]+' →'
}
function go(i){step=i;weights=false;omit=false;extra=false;render();tabs.children[i].focus({preventScroll:true});tabs.scrollIntoView({block:'start'})}
tabs.onclick=e=>{let b=e.target.closest('button');if(b)go(+b.dataset.step)}
Q('#stage').onmouseover=e=>{let el=e.target.closest('[data-clinic]');if(!el)return;const a=data[+el.dataset.clinic];el.title='Clinic '+a.c+' · '+arm(a)+' · '+a.n+' patients · '+pct(a)+' weight · '+fmt(a.loo)+' without this clinic'}
Q('#stage').onclick=e=>{let el=e.target.closest('button');if(!el)return
let sel='#'+el.id
if(el.dataset.clinic!==undefined){pick=+el.dataset.clinic;sel='[data-clinic="'+pick+'"]';if(step===1)omit=true}
else if(el.id==='twin'){pick=pick===14?15:14;if(step===1)omit=true}
else if(step===0)weights=!weights;else if(step===1)omit=!omit;else extra=!extra
render();Q(sel).focus({preventScroll:true})}
Q('#back').onclick=()=>go(step-1)
Q('#next').onclick=()=>{if(step===3){location.hash='sap'}else go(step+1)}
Q('#copy').onclick=async()=>{let p=Q('#prompt');try{await navigator.clipboard.writeText(p.innerText);Q('#notice').textContent='Copied.'}catch{let r=document.createRange();r.selectNodeContents(p);let s=getSelection();s.removeAllRanges();s.addRange(r);Q('#notice').textContent='Text selected. Use Copy.'}}
render()

// The slider redistributes a fixed illustrative cohort. It never fits a model.
const endSizes=[5,8,10,12,15,19,22,26,29,32,40,46,52,58,66,77,90,112,131,150]
function drawSizes(){
  const t=Number(Q('#imbalance').value)
  const raw=endSizes.map(n=>5000+(n-50)*t)
  const sizes=raw.map(v=>Math.floor(v/100))
  const missing=1000-sizes.reduce((s,n)=>s+n,0)
  const order=raw.map((n,i)=>i).sort((a,b)=>raw[b]%100-raw[a]%100 || b-a)
  for(const i of order.slice(0,missing))sizes[i]++
  const msg=sizes[0]===sizes[19]?'50 per clinic':sizes[0]+' to '+sizes[19]+' per clinic'
  Q('#sizes').textContent=msg
  Q('#imbalance').setAttribute('aria-valuetext',msg)
  const svg=Q('#distribution')
  svg.setAttribute('aria-label','Patients per clinic, smallest to largest. '+sizes.join(', '))
  let bars='<title>1,000 patients in 20 clinics. '+msg+'</title><rect width="740" height="216" fill="white"/>'
  for(let i=0;i<20;i++){
    let n=sizes[i],x=10+36*i
    bars+='<g><title>Clinic '+(i+1)+' · '+n+' patients</title><rect x="'+x+'" y="'+(200-n*1.12)+'" width="26" height="'+n*1.12+'" fill="'+(n===50?'#58736c':'#087263')+'"/><text x="'+(x+13)+'" y="'+(191-n*1.12)+'" font-size="16" text-anchor="middle" font-family="Arial,sans-serif" stroke="white" stroke-width="3" paint-order="stroke" fill="#1a322d">'+n+'</text></g>'
  }
  bars+='<path d="M4 200H732" stroke="#9aafa9"/><path d="M4 144H732" stroke="white" stroke-width="3" stroke-dasharray="6 4"/><path d="M4 144H732" stroke="#1e3a31" stroke-dasharray="6 4" stroke-width="1.3"/>'
  svg.innerHTML=bars;svg.append(...svg.querySelectorAll("text"))
  Q('#save').href='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.outerHTML)
}
Q('#imbalance').oninput=drawSizes
Q('#balanced').onclick=()=>{Q('#imbalance').value=0;drawSizes()}
Q('#uneven').onclick=()=>{Q('#imbalance').value=100;drawSizes()}
drawSizes()
// Figures 3–6. Saved rejection proportions, indexed by number of clinics and gamma.
;(()=>{
const results={"8":{"cv1":[0.091569997,0.10214,0.13376001,0.17677,0.23679,0.29352999,0.34264001],"cv3":[0.041110002,0.044009998,0.051350001,0.05762,0.063919999,0.066509999,0.065470003],"fg":[0.054060001,0.058850002,0.072920002,0.087949999,0.11007,0.13559,0.16197],"kc":[0.058120001,0.064680003,0.08168,0.10002,0.11257,0.10289,0.081909999],"mbn":[0,0,0,0,0,0.0000099999997,0.0000099999997],"md":[0.028790001,0.030379999,0.03633,0.043370001,0.049509998,0.05229,0.051860001]},"14":{"cv1":[0.070490003,0.078749999,0.10092,0.13003001,0.16921,0.21199,0.24866],"cv3":[0.042350002,0.044580001,0.050319999,0.055240002,0.063639998,0.068719998,0.072389998],"fg":[0.018069999,0.020470001,0.02651,0.03421,0.045389999,0.056609999,0.067259997],"kc":[0.018820001,0.021740001,0.029340001,0.037969999,0.052719999,0.066940002,0.079499997],"mbn":[0.01327,0.01602,0.02396,0.035730001,0.056170002,0.079389997,0.10335],"md":[0.01079,0.01183,0.01478,0.018540001,0.02348,0.02809,0.03087]},"24":{"cv1":[0.062509999,0.067359999,0.080940001,0.098980002,0.12338,0.1494,0.17584001],"cv3":[0.04549,0.04659,0.050220001,0.054639999,0.05985,0.06425,0.068530001],"fg":[0.046069998,0.048020002,0.054559998,0.063479997,0.074029997,0.084629998,0.094729997],"kc":[0.046769999,0.049400002,0.056779999,0.066979997,0.079690002,0.093120001,0.10625],"mbn":[0.03413,0.036910001,0.047279999,0.06168,0.080420002,0.10216,0.12375],"md":[0.035629999,0.03607,0.039700001,0.04366,0.048700001,0.053130001,0.05686]},"40":{"cv1":[0.05717,0.060600001,0.069339998,0.081699997,0.095789999,0.11027,0.12612],"cv3":[0.04752,0.048239999,0.04975,0.05339,0.056150001,0.05985,0.061919998],"fg":[0.050140001,0.051720001,0.056170002,0.062959999,0.069619998,0.076760001,0.082979999],"kc":[0.050590001,0.052280001,0.057500001,0.064730003,0.072760001,0.081299998,0.08862],"mbn":[0.040619999,0.043400001,0.05085,0.062169999,0.074450001,0.088399999,0.1016],"md":[0.042769998,0.043510001,0.045049999,0.048379999,0.051290002,0.05483,0.057160001]}}
const keys=['cv3','cv1','md','fg','kc','mbn']
const labels={cv3:'Cluster jackknife',cv1:'Conventional cluster-robust',md:'Mancl–DeRouen',fg:'Fay–Graubard',kc:'Kauermann–Carroll',mbn:'Morel and colleagues'}
const dash={cv3:'none',cv1:'8 4',md:'2 4',fg:'12 4',kc:'8 4 2 4',mbn:'4 3'}
const svg=Q('#simPlot'),slider=Q('#gamma'),wrap=Q('#simulations'),play=Q('#simPlay')
const colour=m=>'var(--'+m+')',name=m=>m.toUpperCase()
const pct=v=>(v*100).toFixed(3)+'%'
const cases=v=>v>0&&v<.0005?'&lt;1':String(Math.round(1000*v))
let group=8,method='cv1',point=6,timer,frame,values=results[8],limit=35
const key=Q('#methods')
key.innerHTML=keys.map(m=>{
 const tag=m==='cv3'?'div':'button'
 const props=m==='cv3'?'class="pinned"':'type="button" data-method="'+m+'"'
 return '<'+tag+' '+props+' style="--method:'+colour(m)+'" title="'+labels[m]+'"><svg viewBox="0 0 24 12" aria-hidden="true"><path d="M0 6H24" stroke="var(--method)" stroke-width="3" stroke-dasharray="'+dash[m]+'"/></svg>'+name(m)+'<strong id="value-'+m+'"></strong></'+tag+'>'
}).join('')
function bounds(){
 const w=Math.round(svg.getBoundingClientRect().width),h=Math.round(svg.getBoundingClientRect().height)
 return {w,h,left:w<400?35:42,right:w-14,top:16,bottom:h-30}
}
function paint(){
 const {w,h,left,right,top,bottom}=bounds()
 if(w<=0)return
 const X=k=>left+(right-left)*k/6,Y=v=>bottom-(bottom-top)*v/limit
 const text=(x,y,str,c='var(--dim)',a='middle',size=12)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" font-size="'+size+'" fill="'+c+'">'+str+'</text>'
 const line=(a,b,c,d,stroke,width=1,pattern='none')=>'<path d="M'+a+' '+b+'L'+c+' '+d+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-dasharray="'+pattern+'"/>'
 svg.setAttribute('viewBox','0 0 '+w+' '+h)
 let out='<title id="simTitle">False-positive rates in '+group+' clinics</title><desc id="simDesc">At imbalance '+point+', '+keys.map(m=>name(m)+' '+pct(results[group][m][point])).join(', ')+'. The target is 5%.</desc>'
 out+='<rect width="'+w+'" height="'+h+'" fill="var(--canvas)"/>'
 for(let y=0;y<=limit+.00001;y+=5){
  out+=line(left,Y(y),right,Y(y),y===5?'var(--guide)':'var(--grid)',y===5?1.7:1,y===5?'5 4':'none')
  out+=text(left-7,Y(y)+4,y+'%',y===5?'var(--ink)':'var(--dim)','end')
 }
 for(let i=0;i<7;i++){
  if(i===point)out+='<circle cx="'+X(i)+'" cy="'+(bottom+17)+'" r="11" fill="var(--ink)"/>'
  out+=text(X(i),bottom+21,i,i===point?'var(--canvas)':'var(--dim)')
 }
 out+=line(X(point),top,X(point),bottom,'var(--guide)',1,'2 3')
 for(const m of [...keys.filter(k=>k!==method&&k!=='cv3'),method,'cv3']){
  const focus=m===method||m==='cv3',c=colour(m)
  out+='<g opacity="'+(focus?1:.52)+'"><polyline fill="none" stroke="'+c+'" stroke-width="'+(focus?3:1.65)+'" stroke-dasharray="'+dash[m]+'" stroke-linejoin="round" points="'+values[m].map((v,i)=>X(i)+','+Y(v*100)).join(' ')+'"/>'
  if(focus)values[m].forEach((v,i)=>{
   out+='<circle cx="'+X(i)+'" cy="'+Y(v*100)+'" r="'+(i===point?5.6:2.5)+'" fill="'+c+'" stroke="var(--canvas)" stroke-width="'+(i===point?2:1)+'"/>'
  })
  out+='</g>'
 }
 if(timer)out+='<rect x="'+(X(point)+7)+'" y="0" width="'+Math.max(0,w-X(point)-7)+'" height="'+(bottom+4)+'" fill="var(--canvas)" opacity=".70"/>'
 svg.innerHTML=out
}
function plot(animate=false){
 cancelAnimationFrame(frame)
 const dest=results[group],source=values,from=limit,to=Q('#simFit').checked?({8:35,14:25,24:20,40:15})[group]:35
 const start=performance.now()
 function tick(now){
  const t=1-Math.pow(1-Math.min(1,(now-start)/340),3)
  limit=from+(to-from)*t
  values=Object.fromEntries(keys.map(m=>[m,source[m].map((v,i)=>v+(dest[m][i]-v)*t)]))
  if(t<1){paint();frame=requestAnimationFrame(tick)}else finish()
 }
 function finish(){limit=to;values=dest;paint()}
 if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)frame=requestAnimationFrame(tick)
 else finish()
}
function update(animate=false){
 const d=results[group],fig=3+Object.keys(results).indexOf(String(group))
 slider.value=point
 Q('#gammaNumber').textContent=point
 slider.setAttribute('aria-valuetext',point===0?'0, equal sizes':point===6?'6, most uneven':point+' of 6')
 wrap.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.g)===group))
 keys.forEach(m=>{
  let cell=Q('#value-'+m)
  cell.textContent=pct(d[m][point])
  if(m!=='cv3'){
   cell.parentElement.setAttribute('aria-pressed',m===method)
   cell.parentElement.setAttribute('aria-label',name(m)+', '+labels[m]+', '+cell.textContent)
  }
 })
 const a=d[method][point],b=d.cv3[point]
 const stat=(k,v,c)=>'<span style="color:'+c+'"><small>'+k+'</small><b>'+v+'</b></span>'
 Q('#meaning').innerHTML='<div>False positives per 1,000 trials<small>'+group+' clinics · '+(point===0?'equal sizes':point===6?'most uneven sizes':'imbalance <math><mi>γ</mi><mo>=</mo><mn>'+point+'</mn></math>')+' · rounded</small></div>'+stat(name(method),cases(a),colour(method))+stat('CV3',cases(b),colour('cv3'))+stat('Target',50,'var(--ink)')
 Q('#explain').textContent=labels[method]+' ('+name(method)+') compared with the cluster jackknife (CV3). '+(Math.abs(a-.05)<Math.abs(b-.05)?name(method):'CV3')+' is closer to 5% at this setting.'
 Q('#count').textContent=group
 Q('#rates').innerHTML='<caption>False-positive rates by imbalance</caption><thead><tr><th scope="col"><math aria-label="gamma"><mi>γ</mi></math></th>'+keys.map(m=>'<th scope="col">'+name(m)+'</th>').join('')+'</tr></thead><tbody>'+d.cv1.map((v,i)=>'<tr class="'+(i===point?'tint':'')+'"><th scope="row">'+i+'</th>'+keys.map(m=>'<td>'+pct(d[m][i])+'</td>').join('')+'</tr>').join('')+'</tbody>'
 Q('#figlink').href='figure-'+fig+'.png'
 Q('#figlink').textContent='Original Figure '+fig+' ↓'
 Q('#dataLink').download='CARE-figure-'+fig+'.csv'
 Q('#dataLink').href='data:text/csv;charset=utf-8,'+encodeURIComponent('clinics,gamma,method,rejection_proportion,replications\r\n'+keys.flatMap(m=>d[m].map((v,i)=>[group,i,name(m),v,100000].join(','))).join('\r\n'))
 plot(animate)
}
function stop(){const running=!!timer;clearInterval(timer);timer=null;if(running)paint();play.textContent='▶ Play'}
play.onclick=()=>{
 if(timer){stop();return}
 if(point===6){point=0;update()}
 play.textContent='Ⅱ Pause'
 timer=setInterval(()=>{point++;update();if(point===6)stop()},1250);paint()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
slider.oninput=()=>{stop();point=Number(slider.value);update()}
wrap.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{stop();group=Number(b.dataset.g);update(true)})
key.querySelectorAll('button').forEach(b=>b.onclick=()=>{stop();method=b.dataset.method;update()})
Q('#simFit').onchange=()=>plot(true)
function selectPoint(event){
 const {left,right}=bounds()
 const i=Math.max(0,Math.min(6,Math.round((event.clientX-svg.getBoundingClientRect().left-left)*6/(right-left))))
 if(i!==point){point=i;update()}
}
svg.onpointerdown=e=>{stop();selectPoint(e)}
svg.onpointermove=e=>{if(!timer&&(e.pointerType==='mouse'||e.buttons))selectPoint(e)}
Q('#vector').href='#'
Q('#vector').onclick=()=>{
 stop();plot()
 const {w,h}=bounds(),css=getComputedStyle(wrap),a=Q('#vector')
 const body=svg.innerHTML.replace(/var\((--[\w-]+)\)/g,(_,v)=>css.getPropertyValue(v).trim())
 const label=group+' clinics · '+name(method)+' '+pct(values[method][point])+' vs CV3 '+pct(values.cv3[point])+' · <tspan font-style="italic">γ</tspan> = '+point
 const vector='<svg xmlns="http://www.w3.org/2000/svg" width="840" height="'+(h+110)+'" font-family="Arial,sans-serif"><rect width="100%" height="100%" fill="var(--canvas)"/><g fill="var(--ink)"><text x="20" y="23" font-size="16">False-positive rate · '+label+'</text><text x="20" y="'+(h+60)+'" font-size="14">Clinic size imbalance (<tspan font-style="italic">γ</tspan>) increases from left to right. Target = 5%.</text><text x="20" y="'+(h+88)+'" font-size="13">Alexeev &amp; Morton (2026) · doi.org/10.1002/sim.70610</text></g><g transform="translate(20,32)">'+body+'</g>'+keys.map((m,i)=>'<text x="690" y="'+(80+i*30)+'" font-size="14" fill="'+colour(m)+'">'+name(m)+' '+pct(values[m][point])+'</text>').join('')+'</svg>'
 a.download='CARE-'+group+'-clinics-gamma-'+point+'.svg'
 a.href='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(vector.replace(/var\((--[\w-]+)\)/g,(_,v)=>css.getPropertyValue(v).trim()))
}
Q('#simLive').hidden=false
update()
Q('#fallback').hidden=true
new ResizeObserver(paint).observe(svg)
})()

const route=Q('#routeText').textContent
function toggleRefine(){
  Q('#flow .optional').hidden=!Q('#refinement').checked
  Q('#routeText').textContent=Q('#refinement').checked?route:'Without Refine, go straight from Apply to Evaluate. Explain why the first analysis answered the question and why no further modelling was needed.'
}
Q('#refinement').onchange=toggleRefine
toggleRefine()
document.querySelectorAll('[data-lang]').forEach(btn=>btn.onclick=()=>{
  document.querySelectorAll('[data-lang]').forEach(b=>{
    b.setAttribute('aria-pressed',b===btn)
    Q('#'+b.dataset.lang).hidden=b!==btn
  })
})
const navLinks=Array.from(document.querySelectorAll('aside a')),sections=navLinks.map(a=>Q(a.hash))
function mark(){
  let id=0
  sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<Math.min(180,innerHeight*.3))id=i})
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)id=sections.length-1
  if(navLinks[id].hasAttribute('aria-current'))return
  navLinks.forEach((a,i)=>i===id?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
  const bar=Q('aside nav')
  if(bar.scrollWidth>bar.clientWidth)bar.scrollLeft=navLinks[id].offsetLeft-bar.clientWidth/3
}
addEventListener('scroll',mark,{passive:true})
addEventListener('resize',mark)
mark()
