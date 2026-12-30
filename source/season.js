let engine,seasonChoice='auto',season='',redrawOrb=null,navTimer
const festivals={
 auto:['อัตโนมัติ','Automatic','#e8c285'],classic:['ธีมปกติ','Classic','#afa99a'],
 year:['ปีใหม่','New Year','#ffce79'],lunar:['ตรุษจีน','Lunar New Year','#ff6756'],
 love:['วาเลนไทน์','Valentine’s Day','#f9a2bb'],water:['สงกรานต์','Songkran','#7eddf5'],
 spooky:['ฮาโลวีน','Halloween','#ffa358'],snow:['คริสต์มาส','Christmas','#bee5d9']
}
function calendar(date){
 const parts=(calendar)=>Object.fromEntries(new Intl.DateTimeFormat('en-US',{calendar,year:'numeric',timeZone:'Asia/Bangkok',month:'numeric',day:'numeric'}).formatToParts(date).map(p=>[p.type,p.value]))
 let d=parts('gregory'),mmdd=100*Number(d.month)+Number(d.day)
 if(mmdd>=1227||mmdd<=105)return 'year'
 if(mmdd>=1212&&mmdd<=1226)return 'snow'
 if(mmdd>=410&&mmdd<=416)return 'water'
 if(mmdd>=1025&&mmdd<=1031)return 'spooky'
 if(mmdd===214)return 'love'
 // 2027 New Year follows HKO calendar. Some ICU builds are one day late.
 if(+d.year===2027&&mmdd>=206&&mmdd<=210)return 'lunar'
 if(+d.year!==2027&&mmdd<=228){
 try{let l=parts('chinese');if(+l.month===1&&+l.day<=5)return 'lunar'}catch{}
 }
 if(mmdd>=211&&mmdd<=213)return 'love'
 return 'classic'
}
function activate(){
 season=seasonChoice==='auto'?calendar(new Date()):seasonChoice
 const color=festivals[season][2]
 document.documentElement.style.setProperty('--season',color)
 document.documentElement.dataset.season=season
 $('#seasonName').textContent=season==='classic'?t('เทศกาล','Festival'):festivals[season][+en]
 $('#festival').title='Festival Mode · '+festivals[seasonChoice][+en]
 $('#seasonState').textContent=festivals[seasonChoice][+en]+(seasonChoice==='auto'?' · '+t('เวลาไทย','Bangkok time'):'')
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===seasonChoice)))
 decorate();if(redrawOrb)redrawOrb()
}
setInterval(()=>{if(seasonChoice==='auto'&&season!==calendar(new Date()))activate()},30000)
function closeFly(returnFocus=false){
 clearTimeout(navTimer)
 const active=$('.trigger[aria-expanded="true"]')
 if(active){active.dataset.hover='no';active.setAttribute('aria-expanded','false');if(returnFocus)active.focus()}
}
function navigation(){
 const entries={solutions:services.map((s,i)=>['solutions/'+i,s]),work:names.map((n,i)=>[ids[i],n]),ventures:products.map((n,i)=>[routes[i],n])}
 const menu=$('nav')
 menu.setAttribute('data-lenis-prevent','');menu.id='navlinks';$('#menu').setAttribute('aria-controls',menu.id)
 menu.innerHTML=nav.map(([url,name])=>!entries[url]?'<a href="#'+url+'">'+name+'</a>':
 '<div class="group"><button class="trigger" aria-expanded="false" aria-controls="fly-'+url+'">'+name+' <i></i></button><div data-lenis-prevent class="fly" id="fly-'+url+'"><a href="#'+url+'">'+t('ดูทั้งหมด','Explore all')+' · '+name+' ↗</a>'+entries[url].map(([u,n],i)=>'<a href="#'+u+'"><small>0'+(i+1)+'</small>'+n+'</a>').join('')+'</div></div>').join('')
 $('.tools').insertAdjacentHTML('afterbegin','<div class="group seasons"><button class="trigger" id="festival" aria-label="Festival Mode" aria-expanded="false" aria-controls="modes"><span class="spark">✦</span><span id="seasonName"></span><i></i></button><div class="fly" id="modes" data-lenis-prevent><small>Festival Mode</small><div id="seasonState"></div>'+Object.entries(festivals).map(([k,v])=>'<button data-mode="'+k+'"><b style="background:'+v[2]+'"></b>'+v[+en]+'</button>').join('')+'</div></div>')
 document.querySelectorAll('.group').forEach(group=>{
 group.querySelectorAll('.fly a,.fly button').forEach((item,i)=>item.style.setProperty('--delay',(40+i*31)+'ms'))
 bindPanel(group);const b=group.querySelector('.trigger')
 function open(){closeFly();b.setAttribute('aria-expanded','true');if(b.id==='festival'){menu.classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}}
 b.onclick=e=>{if(b.getAttribute('aria-expanded')==='true'&&b.dataset.hover!=='yes')closeFly();else open();b.dataset.hover='no'}
 b.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();open();group.querySelector('.fly a,.fly button').focus()}}
 group.onpointerenter=e=>{if(e.pointerType==='mouse'&&innerWidth>980&&b.id!=='festival'){clearTimeout(navTimer);if(b.getAttribute('aria-expanded')!=='true')navTimer=setTimeout(()=>{open();b.dataset.hover='yes'},82)}}
 group.onpointerleave=e=>{if(e.pointerType==='mouse'&&innerWidth>980){clearTimeout(navTimer);navTimer=setTimeout(()=>{if(!group.matches(':focus-within')||!group.querySelector(':focus-visible'))closeFly()},220)}}
 })
 $('#menu').onclick=e=>{closeFly();e.target.setAttribute('aria-expanded',menu.classList.toggle('open'))}
 document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{seasonChoice=b.dataset.mode;activate();closeFly(true)})
 activate()
}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.group'))closeFly();if(!e.target.closest('header')){$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}})
document.addEventListener('focusin',e=>{if(!e.target.closest('.group')?.querySelector('[aria-expanded=true]'))closeFly()})
function setupScroll(){
 engine?.destroy();engine=null
 if(!quiet&&window.Lenis)engine=new Lenis({autoRaf:true,lerp:.105,smoothWheel:true,syncTouch:false,wheelMultiplier:.96})
}
function glide(y){
 if(engine){engine.resize();engine.scrollTo(y,{duration:1.1,lerp:0,easing:x=>1-Math.pow(1-x,4)})}
 else scrollTo({top:y,behavior:quiet?'instant':'smooth'})
}
function effects(g,t){
 if(season==='classic')return
 const tau=Math.PI*2,{sin,cos}=Math
 g.save()
 let tint=festivals[season][2]
 g.strokeStyle=g.fillStyle=tint
 if(season==='year'){
 for(let n=0;n<4;n++){
 let u=(t*.55+n*.25)%1,r=125*(1-(1-u)**3),x=[212,736,760,142][n],y=[204,664,160,545][n]
 g.beginPath()
 for(let j=0;j<48;j++){
 let a=j*tau/48,l=r*(.6+.4*sin(j*26)**2),v=l*(.78+u*.2)
 g.moveTo(x+cos(a)*v,y+sin(a)*v+u*u*62)
 g.lineTo(x+cos(a)*l,y+sin(a)*l+u*u*62)
 }
 g.globalAlpha=(1-u)**1.5;g.lineWidth=2.4;g.stroke()
 }
 }else for(let i=0;i<52;i++){
 let a=i*2.4+t*.23,r=318+100*sin(i*9)**2
 let x=475+r*cos(a),y=475+r*sin(a)*.9
 g.save();g.globalAlpha=.4+.45*cos(i+t)**2
 if(season==='snow'){x=65+(i*173)%810+20*sin(i+t);y=(i*129+t*92)%884+33}
 g.translate(x,y);g.rotate(.38*cos(i+t));g.scale(.6+.4*cos(i),.6+.4*cos(i))
 g.lineWidth=2;g.beginPath()
 if(season==='water'){g.arc(0,0,4+7*cos(i)**2,0,tau);g.stroke();g.fillRect(-3,-4,3,3)}
 if(season==='snow'){for(let j=0;j<3;j++){g.rotate(tau/6);g.moveTo(0,-8);g.lineTo(0,8)}g.stroke()}
 if(season==='love'){g.moveTo(0,8);g.bezierCurveTo(-23,-6,-6,-14,0,-6);g.bezierCurveTo(6,-14,23,-6,0,8);g.fill()}
 if(season==='lunar'){g.ellipse(0,0,9,12,0,0,tau);g.fill();g.fillStyle='#ffda91';g.fillRect(-5,-13,10,3);g.fillRect(-1,11,2,9)}
 if(season==='spooky'){g.scale(1,.75+.22*sin(7*t+i));g.moveTo(0,5);g.lineTo(-18,-8);g.lineTo(-7,-7);g.lineTo(0,-1);g.lineTo(7,-7);g.lineTo(18,-8);g.fill()}
 g.restore()
 }
 g.restore()
}
function polish(route,type){
 document.querySelectorAll('details').forEach((el,i)=>{
 const s=el.querySelector('summary')
 if(route==='solutions'&&String(i)===type)el.open=true
 s.onclick=e=>{
 if(quiet)return
 e.preventDefault()
 if(el.getAnimations().length)return
 let from=el.offsetHeight,open=el.open
 el.open=true
 let to=open?s.offsetHeight:el.offsetHeight
 el.style.overflow='hidden'
 let anim=el.animate([{height:from+'px'},{height:to+'px'}],{duration:410,easing:'cubic-bezier(.2,.8,.2,1)'})
 anim.onfinish=()=>{el.open=!open;el.style.overflow=''}
 }
 })
 document.querySelectorAll('.tile,.mock').forEach(card=>card.onpointermove=e=>{
 if(quiet||e.pointerType!=='mouse')return
 let r=card.getBoundingClientRect()
 card.style.setProperty('--x',e.clientX-r.left+'px');card.style.setProperty('--y',e.clientY-r.top+'px')
 })
}
function detailCards(){
 return '<div class="grid venture-grid">'+products.map((n,i)=>'<a href="#'+routes[i]+'" class="tile"><span class="sigil" aria-hidden="true">'+Array.from({length:12},(_,j)=>'<i style="--j:'+j+'"></i>').join('')+'</span><small>0'+(i+1)+' / '+['Virtual Office','AI Avatar','Restaurant Tech','Games'][i]+'</small><h3>'+n+' ↗</h3></a>').join('')+'</div>'
}


/* Seasonal line drawings use a common 120 × 120 grid. */
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const radial=(n,fn)=>repeat(n,i=>'<g transform="rotate('+i*360/n+' 60 60)">'+fn(i)+'</g>')
function engraving(key){
 switch(key){
 case 'year':return radial(24,i=>'<path d="M60 46V'+(i%2?27:13)+'"/><circle cx="60" cy="'+(i%2?22:8)+'" r="1.3"/>')+radial(8,()=>'<path d="M60 55V50"/>')
 case 'lunar':return '<path d="M60 0V20 M44 22H76V28H44Z M44 86H76V92H44Z M60 92V101 M54 115L57 101H63L66 115 M60 101V118"/>'+[42,31,17].map(x=>'<ellipse cx="60" cy="57" rx="'+x+'" ry="29"/>').join('')+'<path d="M60 28V86 M18 57H102"/>'
 case 'love':return repeat(5,i=>'<path transform="translate(60 60) scale('+(1-i*.14)+')" d="M0 43 C-11 32 -52 6 -48 -18 C-43 -48 -15 -45 0 -25 C15 -45 43 -48 48 -18 C52 6 11 32 0 43Z"/>')
 case 'water':return repeat(5,i=>'<path d="M4 '+(70+7*i)+'q14 -13 28 0t28 0t28 0t28 0"/>')+'<path d="M60 10C53 25 42 34 42 44a18 18 0 0 0 36 0C78 34 67 25 60 10ZM51 41Q48 50 59 54"/><circle cx="85" cy="29" r="4"/><circle cx="25" cy="45" r="6"/>'
 case 'spooky':return '<path d="M81 15A48 48 0 1 0 104 82A43 43 0 0 1 81 15Z M55 43Q67 41 76 51L79 45L82 51L86 45L88 51Q98 41 112 43Q100 47 102 57Q91 54 83 67Q77 55 65 57Q66 48 55 43Z M94 16V32M86 24H102 M48 75V87 M42 81H54"/>'
 case 'snow':return radial(6,()=>'<path d="M60 60V6M47 15L60 28L73 15M44 25L60 41L76 25M60 41L76.45 50.5 M55 12L60 6L65 12"/>')
 default:return ''
 }
}
function motif(key){
 return '<svg aria-hidden="true" viewBox="0 0 120 120" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round">'+engraving(key)+'</svg>'
}
function decorate(){
 clearFlourish();requestArt()
 const root=document.documentElement
 document.querySelectorAll('.ornament,.crest').forEach(n=>n.remove())
 const symbol=motif(season)
 $('.spark').innerHTML=season==='classic'?'✦':symbol
 if(season==='classic')return
 document.querySelectorAll('main section:not(.hero),footer').forEach(box=>{
  const art=document.createElement('div')
  art.setAttribute('aria-hidden','true');art.className='ornament'
  art.innerHTML=repeat(3,i=>'<span>'+symbol+'</span>')
  box.append(art)
 })
 document.querySelectorAll('main .tag').forEach(el=>el.insertAdjacentHTML('afterbegin','<span aria-hidden="true" class="crest">'+symbol+'</span>'))
 root.style.setProperty('--mark','url("data:image/svg+xml,'+encodeURIComponent(symbol.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ').replace('currentColor','black'))+'")')
}
let turnNo=0,transfer,sequence=0
function pageTransfer(){
 const id=++sequence
 const root=document.documentElement
 transfer?.skipTransition()
 const update=()=>{
  if(id!==sequence)return
  render()
  $('main').focus({preventScroll:true})
 }
 if(quiet){update();return}
 turnNo=turnNo%3+1
 root.dataset.transfer=turnNo
 if(document.startViewTransition){
  transfer=document.startViewTransition(update)
  transfer.finished.finally(()=>{if(id===sequence){delete root.dataset.transfer;transfer=null}})
 }else{
  update()
  const first=[{transform:'translateY(22px)',opacity:0},{clipPath:'inset(0 100% 0 0)'},{transform:'scale(.975)',opacity:0}][turnNo-1]
  $('main').animate([first,{opacity:1,transform:'none',clipPath:'inset(0 0 0 0)'}],{duration:540,easing:'cubic-bezier(.2,.72,.2,1)'}).finished.finally(()=>{if(id===sequence)delete root.dataset.transfer})
 }
}

/* Desktop menu panels expand to their actual measured content height. */
function bindPanel(group){
 const trigger=group.querySelector('.trigger'),panel=group.querySelector('.fly')
 const items=[...panel.querySelectorAll('a,button')]
 let tween,stagger=[],expanded=false
 function update(){
  const open=trigger.getAttribute('aria-expanded')==='true'
  if(open===expanded)return
  expanded=open
  const desktop=innerWidth>980
  if(!desktop&&trigger.id!=='festival')return
  const start=tween?panel.getBoundingClientRect().height:null
  tween?.cancel()
  stagger.forEach(a=>a.cancel())
  stagger=[]
  if(quiet)return
  panel.scrollTop=0;const height=panel.getBoundingClientRect().height
  const from=start??(open?0:height)
  const duration=open?530:265
  const frames=open?[
   {height:from+'px',opacity:1,transform:'translateY(-6px)',overflow:'hidden'},
   {height:height+'px',opacity:1,transform:'translateY(0)',overflow:'hidden'}
  ]:[
   {height:from+'px',opacity:1,transform:'translateY(0)',overflow:'hidden',visibility:'visible'},
   {height:'0px',opacity:.95,transform:'translateY(-5px)',overflow:'hidden',visibility:'visible'}
  ]
  tween=panel.animate(frames,{duration,easing:open?'cubic-bezier(.25,.65,.28,1)':'cubic-bezier(.4,0,.8,.45)'})
  tween.onfinish=()=>{tween=null}
  if(open)stagger=items.map((item,j)=>item.animate([
   {opacity:0,transform:'translateY(-12px)'},{opacity:1,transform:'none'}
  ],{duration:320,delay:42+j*42,easing:'cubic-bezier(.2,.67,.19,1)',fill:'backwards'}))
 }
 new MutationObserver(update).observe(trigger,{attributes:true,attributeFilter:['aria-expanded']})
}
const accents={
 year:'<path d="M0 -5 Q1 -1 4 0 Q1 1 0 5 Q-1 1 -4 0 Q-1 -1 0 -5" fill="currentColor"/>',
 love:'<path d="M0 5C-15 -4 -4 -10 0 -4C4 -10 15 -4 0 5Z" fill="currentColor"/>',
 water:'<circle r="8" fill="none" stroke="currentColor" stroke-width="1"/>',
 snow:'<path d="M0 -8V8 M-7 -4L7 4 M-7 4L7 -4 M-3 -6L0 -3L3 -6 M-3 6L0 3L3 6" fill="none" stroke="currentColor" stroke-width="1.25"/>',
 spooky:'<path d="M-11 -4Q-5 -5 -2 0L-1 -3L0 -1L2 -3L2 0Q5 -5 11 -4Q7 -3 8 2Q3 0 0 5Q-3 0 -8 2Q-7 -3 -11 -4" fill="currentColor"/>',
 lunar:'<g stroke="currentColor" stroke-width="1" fill="none"><ellipse rx="6" ry="6.6" fill="#a83826"/><ellipse rx="3" ry="6.6"/><path d="M-3 -7H3 M0 7V11 M-3 7H3"/></g>'
}
let lastTarget=null,lastStart=-1000,lastY=0,queued=false
function clearFlourish(){
 document.querySelectorAll('.flourish').forEach(el=>el.remove())
}
function flourish(el){
 if(quiet||!accents[season]||!el.isConnected)return
 let now=performance.now()
 if((lastTarget===el&&now-lastStart<850)||now-lastStart<200)return
 lastTarget=el;lastStart=now
 clearFlourish()
 const r=el.getBoundingClientRect(),big=el.matches('.tile,.mock,.photo')
 const x=Math.min(innerWidth-28,r.right-(big?30:13)),y=Math.max(28,r.top+(big?26:5))
 const root=document.createElement('div')
 root.className='flourish';root.setAttribute('aria-hidden','true')
 root.style.left=x+'px';root.style.top=y+'px'
 document.body.append(root)
 const count={year:8,water:2,love:2,snow:3,spooky:2,lunar:1}[season]
 const animations=[]
 for(let j=0;j<count;j++){
  const object=document.createElement('span')
  object.innerHTML='<svg viewBox="-12 -12 24 24">'+accents[season]+'</svg>'
  root.append(object)
  const tr=(x,y,s=1,rot=0)=>'translate('+x+'px,'+y+'px) scale('+s+') rotate('+rot+'deg)'
  let path,duration=850,delay=j*105
  const a=2*Math.PI*j/count
  if(season==='year'){
   const c=Math.cos(a),s=Math.sin(a)
   path=[tr(0,0,.16),tr(13*c,13*s,.89,40),tr(27*c,25*s+4,.1,92)]
   delay=(j%2)*60;duration=670
  }else if(season==='water'){
   path=[tr(0,0,.22),tr(0,0,1.3),tr(0,0,2.9)]
   delay=j*175
  }else if(season==='lunar'){
   path=[tr(5,-16,.5,-30),tr(-6,0,1.38,16),tr(3,-3,1.26,-10),tr(0,-13,.8)]
   duration=1200
  }else if(season==='love'){
   path=[tr(0,1,.28),tr(j?7:-7,-10,1.07,j?12:-14),tr(j?14:-9,-31,.5,j?24:-18)]
  }else if(season==='snow'){
   path=[tr(12*j-12,-24,.3),tr(10*j-16,-8,.95,70),tr(10*j-8,14,.54,155)]
   duration=1150
  }else{
   path=[tr(0,0,.3),tr(6,-12,1,12),tr(-2,-18,.7,-18),tr(20,-32,.4,15)]
   delay=j*180
  }
  animations.push(object.animate(path.map((transform,i)=>({transform,opacity:i===0||i===path.length-1?0:.92})),{duration,delay,fill:'both',easing:'cubic-bezier(.25,.48,.32,1)'}).finished)
 }
 Promise.allSettled(animations).then(()=>root.remove())
}
const interactive='.btn,.outline,.tile,.mock,.pills button,.link,.line[href],summary,#play,nav>.group>.trigger,nav>a'
document.addEventListener('pointerover',e=>{
 if(e.pointerType!=='mouse'||document.documentElement.dataset.transfer)return
 const target=e.target.closest(interactive)
 if(!target||target.contains(e.relatedTarget))return
 flourish(target)
})
document.addEventListener('focusin',e=>{
 if(e.target.matches(':focus-visible')&&e.target.matches(interactive))flourish(e.target)
})
function scrollArt(){
 queued=false
 if(quiet||!accents[season])return
 const h=innerHeight
 const clamp=v=>Math.max(-1,Math.min(1,v))
 const nodes=[...document.querySelectorAll('.ornament')].map(el=>[el,el.getBoundingClientRect()])
 for(const [el,r] of nodes){
  if(r.bottom<0||r.top>h)continue
  const p=clamp((h-2*r.top-r.height)/(r.height+h))
  el.querySelectorAll('svg').forEach((svg,j)=>{
   const f=j===1?-1:1,k=p*f,amp=j===1?.65:1
   let transform
   switch(season){
    case 'year':transform='rotate('+k*32+'deg) scale('+(.8+.38*Math.cos(p*3.2))+')';break
    case 'lunar':transform='rotate('+Math.sin(k*7)*12+'deg)';break
    case 'love':transform='translateY('+(-k*36*amp)+'px) scale('+(1+.11*Math.sin(k*12))+')';break
    case 'water':transform='translate('+Math.sin(k*5)*31*amp+'px,'+Math.cos(k*8)*10+'px)';break
    case 'snow':transform='translate('+Math.sin(k*5)*13+'px,'+(p*65*amp)+'px) rotate('+k*94+'deg)';break
    case 'spooky':transform='translate('+k*35*amp+'px,'+(-22*Math.cos(k*5))+'px) rotate('+k*20+'deg)';break
   }
   svg.style.transform=transform
  })
 }
 const crest=document.querySelector('.spark svg')
 if(crest){
  const s=scrollY/150
  crest.style.transform=({year:'rotate('+s*22+'deg)',snow:'rotate('+s*40+'deg)',lunar:'rotate('+Math.sin(s*2)*16+'deg)',love:'scale('+(1+.13*Math.sin(s*4))+')',water:'translateY('+Math.sin(s*4)*3+'px)',spooky:'rotate('+Math.sin(s)*20+'deg)'})[season]
 }
}
function requestArt(){
 if(!queued){queued=true;requestAnimationFrame(scrollArt)}
}
addEventListener('scroll',()=>{
 if(Math.abs(scrollY-lastY)>6){clearFlourish();lastY=scrollY}
 requestArt()
},{passive:true})
addEventListener('resize',requestArt)

