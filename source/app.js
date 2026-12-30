const $=q=>document.querySelector(q),email='AscendGroupAsia.info@gmail.com'
let en=false,quiet=matchMedia('(prefers-reduced-motion:reduce)').matches,frame,tour,tick=0,hold=false,current=0
const t=(th,eng)=>en?eng:th
const logo='<a class="logo" href="#home"><svg width="43" height="43" viewBox="0 0 44 44" fill="#e2bf82"><path d="M0 40 22 2 44 40H35L22 17 9 40Z M14 40 22 26 30 40Z"/></svg><div>ASCEND<small>GROUP ASIA</small></div></a>'
const tag=x=>'<div class="tag">'+x+'</div>',btn=(url,text,style='btn')=>'<a class="'+style+'" href="#'+url+'">'+text+'　↗</a>',actions=(...a)=>'<div class="actions">'+a.join('')+'</div>',photo=(src,alt)=>'<div class="photo"><img loading="lazy" src="'+src+'" alt="'+alt+'"></div>',section=(content,c='')=>'<section class="'+c+'">'+content+'</section>',line=(url,label)=>'<a class="line" href="#'+url+'">'+label+'<span>↗</span></a>'
const pics=['{{eden-garden.png}}','{{v360-world.jpg}}','{{avatar-a.jpg}}'],names=['Eden Arts Studio','V360','AI Avatar'],ids=['eden','v360','avatar'],cats=['Immersive','Games','AI']
const services=['AI & Automation','Games & Interactive Media','Immersive & Virtual Worlds','Events & Exhibitions','Learning & Training']
const products=['Ascend HQ','QuantumSoul.ai','Foody AI','MysteryJars'],routes=['hq','quantumsoul','foody','mysteryjars']
const nav=[['about','About'],['solutions','Solutions'],['work','Work'],['ventures','Ventures'],['tech-yard','Tech Yard']]
const intent=()=>[t('เริ่มโครงการ','Start a project'),t('นัดสาธิต Ascend HQ','Book an HQ demo'),t('ฝึกงานหรือร่วมทีม','Internships and careers'),t('มหาวิทยาลัยและงานวิจัย','Academic partnership'),t('ร่วมสร้างธุรกิจ','Venture partnership')]
function workText(){return [
[t('สร้างโลกเสมือนที่ผู้เล่นอยากออกสำรวจ','Create a world that invites exploration.'),t('ทีมศิลป์ใช้เส้นทาง แสง และจุดสังเกตในฉากเพื่อพาผู้เล่นผ่านพื้นที่ต่าง ๆ','The art team uses paths, lighting and landmarks to guide players through the scene.'),t('ภาพตัวอย่างแสดงทางเดินในสวนและบรรยากาศของเมืองยามค่ำคืน','The scene studies show a garden path and a city at night.')],
[t('ทำให้คนที่อยู่ต่างสถานที่ได้พบกันในพื้นที่เดียว','Bring remote visitors into a shared space.'),t('ออกแบบพื้นที่เสมือนด้วยแนวคิดจากเกม แบ่งแผนที่เป็นโซนสำหรับพบปะและทำกิจกรรม','Game-inspired maps separate meeting areas from activity zones.'),t('ภาพแผนที่แสดงการจัดห้องและพื้นที่ส่วนกลางในโลกเสมือน','The map shows how individual rooms connect to communal spaces.')],
[t('ให้ลูกค้าพูดคุยกับตัวแทนดิจิทัลของแบรนด์','Give customers a digital brand representative.'),t('เชื่อมการออกแบบตัวละครกับแนวทางการสนทนาและการตอบคำถามสินค้า','Character design sits alongside dialogue and product Q&A design.'),t('ตัวอย่างคาแรกเตอร์แสดงบุคลิกที่เลือกใช้ได้ตามบริบทของแบรนด์','The character studies illustrate distinct visual identities.')]]}
function hero(){return section(`<canvas id="orb" aria-hidden="true"></canvas><div class="copy">${tag('Technology & Venture Studio')}<h1>Build Worlds.<br><em>Shape Experiences.</em></h1><p>${t('เราพัฒนาเทคโนโลยีและประสบการณ์ดิจิทัล พร้อมสร้างทีมเพื่อเปลี่ยนแนวคิดให้เป็นธุรกิจ','We build technology, design digital experiences and bring teams together to turn ideas into businesses.')}</p>${actions(btn('work',t('ดูผลงาน','View work')),btn('contact',t('ติดต่อเรา','Contact us'),'link'))}</div><div class="base"><a href="#selected">↓　Explore</a><button id="play">▷　${t('ชมเดโมอัตโนมัติ','Play tour')}</button><button id="motion"></button></div>`,'hero')}
function selected(){return section(`<div id="selected">${photo(pics[0],t('ฉากพื้นที่สวนจาก Eden Arts Studio','Garden scene by Eden Arts Studio'))}</div><div>${tag('Selected Work　/　01')}<h2>Eden Arts<br><em>Studio</em></h2><p>${workText()[0][0]} — ${workText()[0][1]}</p>${actions(btn('eden',t('ดูกรณีศึกษา','Explore case study'),'link'))}</div>`,'split paper')}
function work(){return section(tag('Portfolio')+'<h1>Our Work</h1><div class="pills">'+[t('ทั้งหมด','All'),...cats].map((n,i)=>'<button data-filter="'+i+'" class="'+(!i?'chosen':'')+'">'+n+'</button>').join('')+'</div><div class="grid">'+names.map((n,i)=>`<a class="tile" href="#${ids[i]}">${photo(pics[i],n)}<small>${cats[i]}</small><h3>${n} ↗</h3><p>${workText()[i][0]}</p></a>`).join('')+'</div>')}
function project(i){return section('<div>'+tag('Case study / '+cats[i])+'<h1>'+names[i]+'</h1><p>'+workText()[i][0]+'</p></div>'+photo(pics[i],names[i]),'split')+section(photo(['{{eden-city.jpg}}','{{v360-space.png}}','{{avatar-b.jpg}}'][i],names[i])+'<div>'+tag('Approach')+'<p>'+workText()[i][1]+'</p><br>'+tag('Project visuals')+'<p>'+workText()[i][2]+'</p>'+actions(btn('contact',intent()[0]),btn('work',t('ผลงานอื่น','More work'),'link'))+'<br><a class="link" target="_blank" rel="noopener" href="https://ascendgroup.asia/'+['edenarts-studio','v360','ai-avatars'][i]+'-thai">'+t('แหล่งที่มาของผลงาน','Project source')+' ↗</a></div>','split paper')}
function solutions(){
let info=[t('ผู้ช่วยเสมือนที่ตอบคำถามสินค้าและส่งต่อให้ทีมขาย','Virtual assistants for product questions and sales handoffs.'),t('เกมและภารกิจที่ชวนผู้ชมมีส่วนร่วมกับแบรนด์','Games and challenges that let visitors interact with a brand.'),t('ออกแบบโลกสามมิติและสถานที่พบปะสำหรับทีมระยะไกล','3D environments and shared spaces for remote teams.'),t('ออกแบบเส้นทางผู้ชมและสื่อโต้ตอบสำหรับนิทรรศการ','Visitor journeys and interactive installations for exhibitions.'),t('จำลองสถานการณ์ให้ผู้เรียนฝึกตัดสินใจและทบทวนผลลัพธ์','Simulations where learners practise decisions and review results.')]
return section('<div>'+tag('What we do')+'<h2>Solutions</h2><p>'+t('เริ่มจากสิ่งที่อยากให้ผู้ใช้ทำ แล้วเลือกเทคโนโลยีที่เหมาะกับงาน','Start with what people need to do. Then choose the technology.')+'</p></div><div>'+services.map((n,i)=>'<details><summary>'+n+'</summary><p>'+info[i]+'</p>'+btn('contact/0/'+i,t('ปรึกษาเรื่องนี้','Discuss this service'),'link')+'</details>').join('')+'</div>','split')}
function mock(){return `<div class="mock"><small>ASCEND HQ　/　${t('ข้อมูลจำลอง','Demo data')}</small><div class="pills">${['09:00','13:30','17:00'].map((x,i)=>'<button data-hour="'+i+'">'+x+'</button>').join('')}</div><h3 id="task"></h3><p id="report"></p><div class="line"><small>TEAM A</small><small id="progress"></small></div></div>`}
function hq(full){return section(`<div>${tag('Virtual Office + AI')}<h2>Ascend <em>HQ</em></h2><p>${t('เชื่อมคน งาน และรายงานของทีมไว้ในสำนักงานเสมือนแห่งเดียว ตั้งแต่เริ่มงานจนถึงสรุปท้ายวัน','Connect people, projects and reports in one virtual office, from check-in to the daily recap.')}</p>${actions(btn(full?'contact/1':'hq',full?intent()[1]:t('สำรวจ Ascend HQ','Explore HQ')),full?'':btn('contact/1',t('ขอสาธิต','Book a demo'),'link'))}</div>${mock()}`,'split studio')}
function hqPage(){return hq(true)+section(tag('A day in HQ')+'<h2>'+t('หนึ่งวันของทีม','A day together')+'</h2><p>'+t('ลองเลือกเวลาบนแผงตัวอย่างเพื่อดูการลงเวลา การติดตามภารกิจ และสรุปงานด้วย AI สำหรับทีมไฮบริด สตาร์ตอัป และทีมฝึกงาน','Select a time in the sample panel to explore attendance, tasks and AI summaries for hybrid teams, startups and internships.')+'</p><div class="grid">'+['Virtual Office 2D','People & Attendance','Projects & Tasks','Daily & Weekly Reports','AI Daily Summary','Game Hub'].map(n=>'<div class="tile">'+n+'</div>').join('')+'</div>','paper')+section(tag('FAQ')+'<details open><summary>'+t('เปิดใช้งานได้ครบทุกฟีเจอร์หรือยัง','Are all features available?')+'</summary><p>'+t('หน้านี้เป็นตัวอย่างแนวคิด ทีมผลิตภัณฑ์จะยืนยันฟีเจอร์และเงื่อนไขที่ใช้ได้ตอนนัดสาธิต','This is a concept preview. The product team can confirm current features and terms during a demo.')+'</p></details><details><summary>'+t('ต้องใช้ข้อมูลของบริษัทหรือไม่','Do I need company data?')+'</summary><p>'+t('ตัวอย่างนี้ใช้ข้อมูลจำลองทั้งหมด','This preview uses fictional data throughout.')+'</p></details>'+actions(btn('contact/1',intent()[1])))}
function ventures(){return section(tag('Product portfolio')+'<h2>Our Ventures</h2><p>'+t('สำรวจแนวคิดผลิตภัณฑ์และสอบถามทีมเกี่ยวกับสถานะล่าสุดของแต่ละโครงการ','Explore product concepts and ask the team about current availability.')+'</p>'+detailCards())}
function about(){return section('<div>'+tag('About Ascend')+'<h2>How We <em>Build</em></h2></div><p>'+t('เราเริ่มจากปัญหาของลูกค้า จับคู่ทีมเทคโนโลยีและนักออกแบบกับพันธมิตรเพื่อสร้างต้นแบบ แล้วนำไปทดสอบกับผู้ใช้จริง เป้าหมายระยะยาวคือการต่อยอดผลิตภัณฑ์ที่ตอบโจทย์ไปสู่ธุรกิจใหม่','We pair technologists and designers with partners to prototype around a customer problem. Testing with real users helps us decide which products could become independent businesses.')+'</p>','split paper')}
function yard(full){return section(tag('Learn by building')+'<h2>Tech <em>Yard</em></h2><p>'+t('พื้นที่สำหรับนักศึกษา อาจารย์ และนักวิจัยที่อยากพัฒนาต้นแบบกับทีม Ascend ตั้งแต่การสัมภาษณ์ผู้ใช้จนถึงการทดลองใช้งาน','Students, faculty and researchers can explore a prototype with Ascend, from user interviews to trials.')+'</p>'+actions(btn(full?'contact/2':'tech-yard',full?intent()[2]:t('ดูโจทย์โครงการ','Explore project tracks')),btn('contact/3',intent()[3],'link'))+(full?'<div class="grid">'+['QuantumSoul.ai','Foody AI','MysteryJars','AI Kru Muay Thai','Virtual Office','Venture Design'].map((n,i)=>'<div class="tile"><small>TRACK 0'+(i+1)+'</small><h3>'+n+'</h3><p>'+[t('ออกแบบบทสนทนาของผู้ช่วย AI','Design AI dialogues.'),t('สัมภาษณ์ร้านอาหารเพื่อหาจุดที่ AI ช่วยลดงานซ้ำ','Interview restaurants about repetitive tasks.'),t('ทดลองกลไกเกมและวัดการมีส่วนร่วม','Test game mechanics and engagement.'),t('ออกแบบสื่อการเรียนรู้มวยไทย','Design Muay Thai learning experiences.'),t('ทดสอบสำนักงานเสมือนกับทีมฝึกงาน','Test a virtual office with interns.'),t('สำรวจลูกค้าและทดสอบแนวคิดธุรกิจ','Explore customer needs and test a business idea.')][i]+'</p>'+actions(btn('contact/2/'+(i+5),t('สอบถามโอกาส','Ask about openings'),'link'))+'</div>').join('')+'</div>':''),'studio')}
function partners(){return section(tag('Collaborate')+'<h2>Partner With Us</h2>'+[0,3,4].map(i=>line('contact/'+i,intent()[i])).join(''),'paper')}
function contact(type,topic){
let subject=[...services,'QuantumSoul.ai','Foody AI','MysteryJars','AI Kru Muay Thai','Virtual Office','Venture Design'][+topic]||''
return section(`<div>${tag('Contact')}<h2>Let’s build<br><em>together.</em></h2><a href="mailto:${email}">${email}</a><br><a href="tel:+66928017355">092-801-7355</a></div><form><label>${t('หัวข้อ','Topic')}<select name="topic">${intent().map((n,i)=>'<option '+(+type===i?'selected':'')+'>'+n+'</option>').join('')}</select></label><label>${t('ชื่อ','Name')}<input name="person" required maxlength="90" autocomplete="name" pattern=".*\\S.*"></label><label>${t('อีเมล','Email')}<input name="mail" required type="email" autocomplete="email"></label><label>${t('รายละเอียด','Message')}<textarea name="message" required rows="4" maxlength="1200">${subject}</textarea></label><button class="btn">${t('เปิดร่างอีเมล','Open email draft')} ↗</button><p role="status">${t('ตรวจและส่งในแอปอีเมลของคุณ เว็บนี้ไม่บันทึกข้อมูลแบบฟอร์ม','Review and send in your mail app. This page does not store form data.')}</p></form>`,'split')
}
function hour(i){
if(!quiet)$('#report').animate([{opacity:.2,transform:'translateY(6px)'},{opacity:1,transform:'none'}],350);$('#task').textContent=['Virtual Office','Projects & Tasks','AI Daily Summary'][i]
$('#report').textContent=[t('ทีมออกแบบลงเวลาแล้ว 4 คน นัดทบทวนต้นแบบเวลา 13:30 น.','Four designers have checked in. Prototype review at 13:30.'),t('ทดสอบต้นแบบเสร็จแล้ว กำลังปรับหน้ารายงานตามข้อเสนอแนะ','Prototype tested. Updating the report screen based on feedback.'),t('วันนี้ทีมปิดงานครบ 3 รายการ พรุ่งนี้เริ่มทดสอบกับผู้ใช้กลุ่มใหม่','Three tasks complete. A new round of user testing starts tomorrow.')][i]
$('#progress').textContent=['1 / 3','2 / 3','3 / 3'][i]
document.querySelectorAll('[data-hour]').forEach((b,j)=>b.classList.toggle('chosen',j===i))
}
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add(document.documentElement.dataset.transfer?'arrived':'reveal');reveal.unobserve(e.target)}}),{threshold:.08})
function render(){
reveal.disconnect();redrawOrb=null;clearTimeout(navTimer);engine?.destroy();engine=null
cancelAnimationFrame(frame);stop()
let [r,type,topic]=location.hash.slice(1).split('/');if(!r||r==='main')r='home'
document.documentElement.lang=en?'en':'th';document.documentElement.classList.toggle('quiet',quiet)
$('header').innerHTML=logo+'<nav>'+nav.map(([u,n])=>'<a href="#'+u+'">'+n+'</a>').join('')+'</nav><div class="tools"><button id="lang" aria-label="Language">'+t('EN','TH')+'</button>'+btn('contact',t('ติดต่อเรา','Contact'),'outline')+'<button id="menu" aria-label="Menu" aria-expanded="false">☰</button></div>'
$('#menu').onclick=e=>{e.target.setAttribute('aria-expanded',$('nav').classList.toggle('open'))}
navigation();$('#lang').onclick=()=>{en=!en;render()}
let pages={home:()=>hero()+selected()+solutions()+hq(false)+ventures()+about()+yard(false)+partners(),solutions,about:()=>about()+partners(),work,ventures:()=>hq(false)+ventures(),hq:hqPage,'tech-yard':()=>yard(true),contact:()=>contact(type,topic)}
let k=routes.indexOf(r)
let content=ids.includes(r)?project(ids.indexOf(r)):k>0?section(tag('Venture / Product concept')+'<h1>'+products[k]+'</h1><p>'+[null,t('ออกแบบผู้ช่วยเสมือนสำหรับพูดคุยกับลูกค้า','Virtual representatives for customer conversations.'),t('สำรวจการใช้ AI ช่วยงานบริการและการจัดการร้านอาหาร','Exploring AI for restaurant operations and service.'),t('ใช้กลไกของเกมและรางวัลเพื่อให้ผู้เล่นกลับมาทำกิจกรรม','Game mechanics and rewards for repeat participation.')][k]+'</p>'+actions(btn('contact/4/'+(k+4),t('สอบถามสถานะโครงการ','Ask about this project')))):Object.hasOwn(pages,r)?pages[r]():pages.home()
$('main').innerHTML=content;document.querySelectorAll('main section:not(.hero)>div,main section>h2').forEach(el=>reveal.observe(el))
$('footer').innerHTML='<div class="line">'+logo+btn('contact',t('เริ่มคุยกับเรา','Get in touch'),'outline')+'</div><div class="line"><a href="mailto:'+email+'">'+email+'</a><a href="tel:+66928017355">092-801-7355</a>'+btn('hq','Ascend HQ','link')+btn('home','Home','link')+'</div><p>Ascend Group Asia　·　'+t('เว็บไซต์ตัวอย่าง ใช้ข้อมูลจำลองและภาพจากเว็บไซต์ Ascend','Concept preview with sample data and visuals from Ascend')+'</p>'
document.title='Ascend Group Asia — '+(r==='home'?'Build Worlds. Shape Experiences.':r==='ventures'?'Ventures':($('h1')||$('h2')).innerText.replaceAll('\n',' '))
scrollTo({top:0,behavior:'instant'});polish(r,type);decorate();setupScroll();if(document.documentElement.dataset.transfer)document.querySelector('.copy')?.classList.add('arrived')
if($('#orb')){orb();$('#play').onclick=play;$('.base a').onclick=e=>{e.preventDefault();glide($('main section:nth-child(2)').offsetTop-$('header').offsetHeight)}}
if($('#task'))hour(0)
if($('form'))$('form').onsubmit=e=>{
 e.preventDefault();let f=new FormData(e.target),text=f.get('message').trim()
 if(!text){$('form p').textContent=t('กรุณาระบุรายละเอียด','Please enter a message');e.target.message.focus();return}
 let url='mailto:'+email+'?subject='+encodeURIComponent(f.get('topic'))+'&body='+encodeURIComponent(f.get('person')+'\n'+f.get('mail')+'\n\n'+text)
 $('form p').textContent=t('ยังไม่ได้ส่ง หากแอปไม่เปิด กรุณาส่งข้อมูลไปที่ ','Not sent yet. If your mail app does not open, email ')+email
 location.href=url
}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button'),a=e.target.closest('a')
 if(a?.classList.contains('skip')){e.preventDefault();$('main').focus();return}if(a){closeFly();stop();$('#menu').setAttribute('aria-expanded','false');$('nav').classList.remove('open');if(a.hash===location.hash&&a.hash)scrollTo(0,0)}
 if(!b)return
 if(b.hasAttribute('data-hour'))hour(+b.dataset.hour)
 if(b.hasAttribute('data-filter')){
 let n=+b.dataset.filter;document.querySelectorAll('.tile').forEach((el,i)=>{el.hidden=n!==0&&i!==n-1;if(!el.hidden&&!quiet)el.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],400)})
 document.querySelectorAll('[data-filter]').forEach((el,i)=>el.classList.toggle('chosen',n===i))
 }
})
function orb(){
 const canvas=$('#orb'),g=canvas.getContext('2d'),N=950
 canvas.width=canvas.height=N
 const {sin,cos,PI}=Math
 let x=0,y=0,dx=0,dy=0,last=-100
 const stars=Array.from({length:420},()=>[Math.random()*950,Math.random()*950,Math.random()*5])
 $('.hero').onpointermove=e=>{dx=e.clientX/innerWidth-.5;dy=e.clientY/innerHeight-.5}
 function draw(time){
 if(!quiet)frame=requestAnimationFrame(draw)
 if(!quiet&&(time-last<20||scrollY>innerHeight+250))return
 last=time
 let t=time*.00048+(quiet?0:scrollY*.0015)
 x+=(dx-x)*.065;y+=(dy-y)*.065
 g.clearRect(0,0,N,N);g.save()
 g.fillStyle='#ffd998'
 for(let [a,b,c] of stars){g.globalAlpha=.26+.22*sin(t*3+c);g.fillRect(a+c*5*sin(t+c),b+c*4*cos(t+c),c*.52,c*.52)}
 g.translate(475+x*48,475+y*36+sin(t*2)*12)
 g.rotate(-.34+.12*sin(t)+x*.24)
 g.globalAlpha=.34;g.strokeStyle='#dbb97d'
 for(let j=0;j<3;j++){g.beginPath();g.ellipse(0,0,383+18*j,355-j*90,t*.12+j*.8,0,2*PI);g.stroke()}
 let rot=t*.6+x*.75,tilt=.55+.34*sin(t*.87)+y*.65,ct=cos(tilt),st=sin(tilt)
 for(let j=1;j<99;j++){
 let lat=PI*j/99,s=sin(lat),c=cos(lat)
 for(let i=0;i<163;i++){
 let a=2*PI*i/163+rot+.7*c,w=sin(3*a+6*lat+t*2),r=293+24*w+14*cos(a*5-3*lat-t)
 let X=s*cos(a),Z=s*sin(a),Y=c*ct-Z*st,z=Z*ct+c*st
 let lum=Math.max(0,.47+.38*z+.23*w+.2*sin(9*lat+2*a+t))
 let q=.65+lum*2.1
 g.globalAlpha=Math.min(1,.09+lum*.76);g.fillStyle=lum>.94?'#fff1cb':lum>.58?(season!=='classic'&&j%4===0?festivals[season][2]:'#f4ca82'):'#b88b50'
 g.fillRect(X*r,Y*r,q,q)
 }
 }
 g.globalAlpha=.32
 for(let j=0;j<9;j++){
 g.beginPath()
 for(let i=0;i<=240;i++){
 let a=i/240*2*PI,h=sin(a*2+t+j*.055),r=356+18*h
 g.lineTo(r*cos(a)*1.16,r*sin(a)*.32+68*h+j*4)
 }
 g.stroke()
 }
 g.restore();effects(g,t)
 }
 function sync(){
 document.documentElement.classList.toggle('quiet',quiet)
 $('#motion').textContent=quiet?t('▶ เปิดแอนิเมชัน','▶ Play motion'):t('Ⅱ พักแอนิเมชัน','Ⅱ Pause motion')
 cancelAnimationFrame(frame);last=-100;draw(performance.now())
 }
 redrawOrb=sync;$('#motion').onclick=()=>{quiet=!quiet;sync();setupScroll();requestArt()}
 sync()
}
function stop(){cancelAnimationFrame(tour);$('#player').hidden=true}
function jump(i){let list=document.querySelectorAll('main section');current=Math.min(list.length-1,Math.max(0,i));tick=performance.now();$('#step').textContent=(current+1)+' / '+list.length;glide(i<=0?0:list[current].offsetTop-$('header').offsetHeight)}
function play(){
 stop();$('#player').hidden=false;hold=false;$('#pause').textContent='Ⅱ';jump(0)
 function run(t){if(hold)tick=t;else if(t-tick>4900){if(current===7){stop();return}jump(current+1)}tour=requestAnimationFrame(run)}
 tour=requestAnimationFrame(run)
}
$('#next').onclick=()=>jump(current+1);$('#prev').onclick=()=>jump(current-1);$('#exit').onclick=stop
$('#pause').onclick=()=>{hold=!hold;$('#pause').textContent=hold?'▶':'Ⅱ'}
addEventListener('keydown',e=>{if(e.key==='Escape'){if(document.querySelector('.trigger[aria-expanded=true]')){closeFly(true);return}document.querySelector('#menu').setAttribute('aria-expanded','false');stop();$('nav').classList.remove('open')}
if($('#player').hidden)return
if(e.key==='ArrowRight')jump(current+1)
if(e.key==='ArrowLeft')jump(current-1)
if(e.code==='Space'&&(!e.target.closest('#player')||e.target.id==='pause')){e.preventDefault();$('#pause').click()}})
addEventListener('wheel',stop,{passive:true});addEventListener('touchmove',stop,{passive:true})
history.scrollRestoration='manual';addEventListener('hashchange',pageTransfer)
render()

addEventListener('scroll',()=>{document.documentElement.style.setProperty('--read',scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));if(!quiet&&$('#orb'))$('#orb').style.translate='0 '+Math.min(130,scrollY*.19)+'px'},{passive:true})


