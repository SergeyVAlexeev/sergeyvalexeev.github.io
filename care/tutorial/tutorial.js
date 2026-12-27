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
const readings={
 '8':[3,Q('#reading').textContent,Q('#interpret').textContent],
 '14':[4,'A low rejection rate can mislead','MD stays well below 5% for most of the range. CV3 comes closest on average. At the largest imbalance, CV1 approaches 25%.'],
 '24':[5,'Two methods almost tie','CV3 and MD are very close on average. Their mean absolute distances from the target differ by just 0.01 percentage points. CV1 still rises sharply with imbalance.'],
 '40':[6,'More clinics help, but imbalance still matters','With 40 clinics, the CV1 line starts close to 5% and climbs above 12%. MD and CV3 remain the two closest methods on average, with MD just ahead.']
}
document.querySelectorAll('[data-g]').forEach(button=>button.onclick=()=>{
  const g=button.dataset.g,[n,title,desc]=readings[g]
  document.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',b===button))
  Q('#panel').src=Q('#figlink').href=Q('#zoom').href='figure-'+n+'.png'
  Q('#panel').alt=g+' clinics. '+desc
  Q('#ftitle').textContent='Figure '+n+' · '+g+' clinics'
  Q('#reading').textContent=title
  Q('#interpret').textContent=desc
  Q('#figlink').textContent='Download Figure '+n+' ↓'
})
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
