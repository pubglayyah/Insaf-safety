/* INSAF visual layer: only adds effects, never changes data */
(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* interactive background network */
const c=document.createElement('canvas');c.id='fxc';document.body.prepend(c);
const x=c.getContext('2d');let W,H,P=[],m={x:-999,y:-999};
const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight;P=Array.from({length:Math.min(90,W*H/14000|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:Math.random()*.5-.25,vy:Math.random()*.5-.25}))};
const line=(a,b,d,max)=>{if(d<max){x.globalAlpha=(1-d/max)*.45;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}};
function draw(){x.clearRect(0,0,W,H);x.strokeStyle=x.fillStyle=document.body.classList.contains('dark')?'#5CC9B2':'#1F806F';
 P.forEach((p,i)=>{if(!still){p.x=(p.x+p.vx+W)%W;p.y=(p.y+p.vy+H)%H}
  x.globalAlpha=.5;x.beginPath();x.arc(p.x,p.y,2,0,7);x.fill();
  for(let j=i+1;j<P.length;j++)line(p,P[j],Math.hypot(p.x-P[j].x,p.y-P[j].y),110);
  line(p,m,Math.hypot(p.x-m.x,p.y-m.y),170)});
 if(!still)requestAnimationFrame(draw)}
addEventListener('resize',()=>{size();if(still)draw()});size();draw();

/* mouse tilt */
const TILT='.hero-art,.grid .card';let last;
addEventListener('pointermove',e=>{m={x:e.clientX,y:e.clientY};if(still||e.pointerType!=='mouse')return;
 const el=e.target.closest(TILT);if(last&&last!==el)last.style.transform='';last=el;if(!el)return;
 const r=el.getBoundingClientRect(),a=(e.clientX-r.left)/r.width-.5,b=(e.clientY-r.top)/r.height-.5;
 el.classList.add('tilt');el.style.transform=`perspective(700px) rotateX(${-b*9}deg) rotateY(${a*9}deg) scale(1.03)`});

/* logo: spin and go home */
addEventListener('click',e=>{const l=e.target.closest('.brand,aside .br');if(!l)return;
 const k=l.querySelector('.brandmark');k.classList.remove('spin');void k.offsetWidth;k.classList.add('spin');
 if(me)setTimeout(()=>go(isS()?'Overview':'New Application'),400);else scrollTo({top:0,behavior:'smooth'})});

/* inside the app: role banner, charts, counting numbers */
const pg=document.getElementById('pg');
function decorate(){
 if(!me||pg.querySelector('.banner'))return;
 const u=lang==='ur',T=(en,ur)=>u?ur:en,btn=(p,l)=>`<button class="btn s" onclick="go('${p}')">${l}</button>`;
 const home=isS()?page==='Overview':['New Application','My Applications'].includes(page);
 if(home){
  const sub=isA()?T('Manage police accounts and watch every case.','پولیس اکاؤنٹس سنبھالیں اور ہر کیس پر نظر رکھیں۔'):isS()?T('Review new applications and move cases forward.','نئی درخواستیں دیکھیں اور کیس آگے بڑھائیں۔'):T('File a complaint or track it with your Complaint ID.','شکایت درج کریں یا شکایت آئی ڈی سے ٹریک کریں۔');
  const acts=isS()?btn('Applications',T('Review applications','درخواستیں دیکھیں'))+btn('Women & Child Protection',T('Women & Child','خواتین و بچے'))+(isA()?btn('Profile & Security',T('Police accounts','پولیس اکاؤنٹس')):''):btn('New Application',T('File a complaint','شکایت درج کریں'))+btn('My Applications',T('My applications','میری درخواستیں'))+`<button class="btn s" onclick="document.getElementById('srch').focus()">${T('Track by ID','آئی ڈی سے ٹریک کریں')}</button>`;
  pg.insertAdjacentHTML('afterbegin',`<div class="banner"><h3>${T('Welcome','خوش آمدید')}, ${esc(me.name)}</h3><p>${sub}</p><div class="btns">${acts}</div></div>`)}
 if(page==='Overview'){
  const days=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return{d,n:cases.filter(k=>new Date(k.created_at).toDateString()===d.toDateString()).length}}),top=Math.max(1,...days.map(d=>d.n));
  pg.querySelector('.grid')?.insertAdjacentHTML('afterend',`<div class="card"><h3 style="margin-top:0">${T('Applications in the last 7 days','پچھلے 7 دن کی درخواستیں')}</h3><div class="chart">${days.map(d=>`<div><b>${d.n}</b><i style="height:${d.n/top*70+3}%"></i>${d.d.toLocaleDateString(u?'ur':'en',{weekday:'short'})}</div>`).join('')}</div></div>`);
  if(!still)pg.querySelectorAll('.num').forEach(e=>{const n=+e.textContent,s=performance.now();const f=t=>{const k=Math.max(0,Math.min(1,(t-s)/900));e.textContent=Math.round(n*k);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}
 if(page==='Crime Reports')pg.querySelectorAll('table').forEach(tb=>{const cells=[...tb.querySelectorAll('td b')],top=Math.max(1,...cells.map(b=>+b.textContent));
  cells.forEach(b=>b.insertAdjacentHTML('afterend',`<span class="meter" style="width:${+b.textContent/top*100}%"></span>`))});
}
new MutationObserver(decorate).observe(pg,{childList:true});decorate();
})();
