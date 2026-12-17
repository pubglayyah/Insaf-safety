
const sb=supabase.createClient(SB_URL,SB_KEY);
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fd=d=>d?new Date(d).toLocaleString():'';
if(localStorage.getItem('theme')==='dark')document.body.classList.add('dark');
let lang=localStorage.getItem('lang')||'en',me=null,cases=[],page='',q='',filt='All',sel=null,wf='All',step=0,signup=false,idle;
const isS=()=>me&&me.role!=='citizen',isA=()=>me&&me.role==='admin';

const LOGO=`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3 41 9v13c0 10.7-6.8 18.4-17 23C13.8 40.4 7 32.7 7 22V9L24 3Z" fill="currentColor"/><path d="m15.5 23.5 5.5 5.3 11.8-12" fill="none" stroke="#E9BD5A" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function toggleDark(){document.body.classList.toggle('dark');localStorage.setItem('theme',document.body.classList.contains('dark')?'dark':'light')}
const D={top1:['A citizen-focused digital complaint and FIR assistance portal','شہری مرکوز ڈیجیٹل شکایت اور ایف آئی آر معاونت پورٹل'],top2:['Trust • Protection • Justice','اعتماد • تحفظ • انصاف'],eye:['Safe • Private • Bilingual','محفوظ • نجی • دو لسانی'],h1a:['Report safely.','محفوظ رپورٹ کریں۔'],h1b:['Track with trust.','اعتماد کے ساتھ ٹریک کریں۔'],lead:['File a complaint, follow your FIR and get guidance — private, secure and available in English and Urdu.','شکایت درج کریں، اپنی ایف آئی آر کو فالو کریں اور رہنمائی لیں — نجی، محفوظ، اردو اور انگریزی میں۔'],t1:['✓ Secure login','✓ محفوظ لاگ ان'],t2:['✓ Women & Child priority','✓ خواتین و بچوں کو ترجیح'],t3:['✓ Track every step','✓ ہر مرحلے کی ٹریکنگ'],ha:['Justice, made accessible','انصاف، سب کی رسائی میں'],hb:['One portal for citizens, police and admin.','شہریوں، پولیس اور ایڈمن کے لیے ایک پورٹل۔'],signin:['Secure Sign In','محفوظ سائن اِن'],signsub:['Use your email and password. Your role is detected automatically.','اپنا ای میل اور پاسورڈ استعمال کریں۔ آپ کا کردار خود بخود پہچانا جاتا ہے۔'],email:['Email ID','ای میل آئی ڈی'],pass:['Password','پاسورڈ'],name:['Full name','پورا نام'],login:['Login','لاگ ان'],create:['Create account','اکاؤنٹ بنائیں'],
 newc:['New citizen? Create account','نیا شہری؟ اکاؤنٹ بنائیں'],have:['Already registered? Login','پہلے سے رجسٹرڈ ہیں؟ لاگ ان کریں'],sub:['Intelligent & Secure FIR System','ذہین اور محفوظ ایف آئی آر نظام'],
 contact:['Contact us','ہم سے رابطہ کریں'],cmsg:['Message','پیغام'],send:['Send','بھیجیں'],srch:['Search FIR No, Complaint ID, CNIC, Name, Mobile, Email','ایف آئی آر نمبر، شکایت آئی ڈی، شناختی کارڈ، نام، موبائل، ای میل سے تلاش کریں'],
 askh:['Ask INSAF Help','انصاف مدد'],askp:['Type your question','اپنا سوال لکھیں'],ask:['✦ Ask','✦ پوچھیں'],hello:['Hello! I can guide you on using this portal: login, applications, FIR, tracking, women & child cases, printing. Please do not type your CNIC, phone or personal details here.','السلام علیکم! میں اس پورٹل کے استعمال میں رہنمائی کر سکتا ہوں: لاگ ان، درخواست، ایف آئی آر، ٹریکنگ، خواتین و بچوں کے کیسز، پرنٹ۔ براہ کرم یہاں شناختی کارڈ، فون یا ذاتی معلومات نہ لکھیں۔'],
 nomatch:['I could not find that. Try words like: password, application, status, FIR, women, print. You can also send a message from Help & Support.','مجھے جواب نہیں ملا۔ پاسورڈ، درخواست، اسٹیٹس، ایف آئی آر، خواتین، پرنٹ جیسے الفاظ لکھیں۔ آپ مدد و معاونت سے پیغام بھی بھیج سکتے ہیں۔'],sent:['Message sent. Thank you.','پیغام بھیج دیا گیا۔ شکریہ۔']};
const NT={ur:{'Overview':'جائزہ','Applications':'درخواستیں','Investigation':'تفتیش','Women & Child Protection':'خواتین و بچوں کا تحفظ','Crime Reports':'جرائم کی رپورٹس','Profile & Security':'پروفائل و سکیورٹی','Help & Support':'مدد و معاونت','Logout':'لاگ آؤٹ','New Application':'نئی درخواست','My Applications':'میری درخواستیں'}};
const t=k=>D[k][lang==='ur'?1:0],nl=n=>lang==='ur'?(NT.ur[n]||n):n;
function applyLang(){document.documentElement.dir=lang==='ur'?'rtl':'ltr';document.documentElement.lang=lang;
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 [['em',0],['pw',0]];$('#srch').placeholder=t('srch');$('#askp .hd').textContent=t('askh');$('#aski').placeholder=t('askp');$('#askb').textContent=t('ask');
 document.querySelectorAll('.lang').forEach(b=>b.textContent=lang==='ur'?'English':'اردو');
 $('#lbtn').textContent=signup?t('create'):t('login');$('#swt').textContent=signup?t('have'):t('newc')}
function setLang(l){lang=l||(lang==='ur'?'en':'ur');localStorage.setItem('lang',lang);$('#askm').innerHTML='';hist=[];applyLang();if(me){go(page)}}
function toggleContact(){const b=$('#cbox');b.style.display=b.style.display==='block'?'none':'block'}
async function sendContact(){const n=$('#c_n').value.trim(),e=$('#c_e').value.trim(),m=$('#c_m').value.trim();if(!n||!e||!m){$('#lmsg').textContent='Fill name, email and message.';return}
 const {error}=await sb.from('contact_messages').insert({name:n,email:e,message:m});$('#lmsg').style.color=error?'':'#1b6e2f';$('#lmsg').textContent=error?error.message:t('sent');if(!error){$('#c_m').value=''}}
function toast(m){const t=$('#toast');t.textContent=trStr(m);t.style.display='block';setTimeout(()=>t.style.display='none',3500)}
function modal(h){$('#mc').innerHTML=h;trUI($('#mc'));$('#modal').style.display='block'}
const closeM=()=>$('#modal').style.display='none';

/* ---------- AUTH ---------- */
function swAuth(){signup=!signup;$('#sgf').style.display=signup?'block':'none';applyLang();$('#lmsg').textContent=''}
async function doAuth(){
 const email=$('#em').value.trim().toLowerCase(),pw=$('#pw').value,msg=$('#lmsg');msg.style.color='';msg.textContent='';
 if(!email||!pw){msg.textContent=lang==='ur'?'ای میل اور پاسورڈ درج کریں۔':'Enter email and password.';return}
 if(signup){
  const name=$('#nm').value.trim();if(!name||pw.length<8){msg.textContent=lang==='ur'?'نام لازمی ہے اور پاسورڈ کم از کم 8 حروف کا ہو۔':'Name required; password min 8 characters.';return}
  const {error}=await sb.auth.signUp({email,password:pw,options:{data:{name}}});
  if(error){msg.textContent=/registered|exists/i.test(error.message)?(lang==='ur'?'یہ ای میل پہلے سے رجسٹرڈ ہے۔ براہ کرم لاگ ان کریں۔':'This email is already registered. Please login.'):error.message;return}toast('Account created. Logging in...')}
 const {data,error}=await sb.auth.signInWithPassword({email,password:pw});
 if(error){msg.textContent=/invalid/i.test(error.message)?(lang==='ur'?'ای میل یا پاسورڈ غلط ہے۔ اگر آپ کا اکاؤنٹ نہیں ہے تو "اکاؤنٹ بنائیں" پر کلک کریں۔':'Incorrect email or password. If you do not have an account, click "Create account".'):error.message;return}
 await boot(data.user)}
async function boot(u){
 const {data:p}=await sb.from('profiles').select('*').eq('id',u.id).single();
 if(!p||p.blocked){await sb.auth.signOut();$('#lmsg').textContent=p?'This account is blocked. Contact Admin.':'Profile not found.';return}
 me=p;await sb.from('login_history').insert({user_id:p.id,email:p.email});
 $('#login').style.display='none';$('#app').style.display='block';
 await loadCases();go(isS()?'Overview':'New Application');resetIdle()}
async function logout(){if(!confirm(trStr('Do you want to log out?')))return;await sb.auth.signOut();location.reload()}
function resetIdle(){clearTimeout(idle);if(me)idle=setTimeout(async()=>{await sb.auth.signOut();alert('Logged out after 15 minutes of inactivity.');location.reload()},900000)}
['click','keydown','touchstart','mousemove'].forEach(e=>addEventListener(e,resetIdle));
sb.auth.onAuthStateChange(async(ev)=>{if(ev==='PASSWORD_RECOVERY'){const p=prompt('Enter your new password (min 8 characters):');if(p&&p.length>=8){const {error}=await sb.auth.updateUser({password:p});alert(error?error.message:'Password changed. Please login.');await sb.auth.signOut();location.hash='';location.reload()}}});

/* ---------- DATA ---------- */
async function loadCases(){const {data}=await sb.from('cases').select('*').order('created_at',{ascending:false});cases=data||[]}
async function upd(id,patch,ev){const c=cases.find(x=>x.id===id);patch.tl=[...(c.tl||[]),{t:new Date().toISOString(),e:ev}];
 const {data,error}=await sb.from('cases').update(patch).eq('id',id).select().single();
 if(error){toast(error.message);return null}cases[cases.indexOf(c)]=data;return data}
const high=c=>c.tag!=='Normal',nm=c=>c.hide_name&&me.role==='police'?'Name hidden (privacy)':c.name;
const tagH=c=>(high(c)?'<span class="tag red">HIGH PRIORITY</span> ':'')+(c.tag==='Women-Child'?'<span class="tag pink">Women-Child</span> ':'');
const tlH=c=>'<div class="tl">'+(c.tl||[]).map(x=>`<div><b>${esc(x.e)}</b><br><small>${fd(x.t)}</small></div>`).join('')+'</div>';
function txt(c){const T=k=>lang==='ur'?(UR[k]||k):k,tl=x=>fd(x.t)+' – '+trStr(x.e);
 return `${T('INSAF POLICE – APPLICATION RECORD')}\n${T('Complaint ID')}: ${c.complaint_id}\n${T('FIR No')}: ${c.fir_no||T('FIR Not Created Yet')}\n${T('Status')}: ${T(c.status)}   ${T('Tag')}: ${T(c.tag)}\n${T('Name')}: ${T(nm(c))}\n${T('CNIC')}: ${c.cnic}\n${T('Mobile')}: ${c.mobile}\n${T('Email')}: ${c.email}\n${T('Address')}: ${c.address}\n${T('Area')}: ${c.area||''}\n${T('Category')}: ${T(c.category)}\n${T('Problem')}: ${c.details}\n`+(c.officer?`${T('Officer')}: ${c.officer}\n`:'')+((c.diary||[]).length?'\n'+T('DAILY DIARY')+'\n'+c.diary.map(d=>`${d.d}: ${d.done} (${T('Met')}: ${d.met||'-'})`).join('\n')+'\n':'')+(c.final_report?'\n'+T('FINAL REPORT')+'\n'+c.final_report+'\n':'')+'\n'+T('TIMELINE')+'\n'+(c.tl||[]).map(tl).join('\n')}
function printT(t,title='INSAF Police'){$('#pa').innerHTML='<h2>'+esc(title)+'</h2><pre>'+esc(t)+'</pre>';print()}
const pr=id=>printT(txt(cases.find(c=>c.id===id)));
async function cp(t){try{await navigator.clipboard.writeText(t);toast('Copied')}catch(e){toast('Copy not allowed by browser')}}
const cpc=id=>cp(txt(cases.find(c=>c.id===id)));

/* ---------- NAV ---------- */
const NAVS=['Overview','Applications','Investigation','Women & Child Protection','Crime Reports','Profile & Security','Help & Support','Logout'],NAVC=['New Application','My Applications','Help & Support','Logout'];
function go(p){if(p==='Logout')return logout();page=p;sel=null;$('#nav').innerHTML=`<div class="br"><span class="brandmark">${LOGO}</span><span>INSAF<small>${esc(me.name)} · ${me.role.toUpperCase()}</small></span></div>`+(isS()?NAVS:NAVC).map(n=>`<a class="${n===p?'on':''}" onclick="go('${n.replace(/'/g,"\\'")}')">${nl(n)}</a>`).join('')+`<div class="sfoot"><button class="iconbtn" onclick="toggleDark()">🌓</button><button class="lang" onclick="setLang()">${lang==='ur'?'English':'اردو'}</button></div>`;render();scrollTo(0,0)}
function doSearch(){q=$('#srch').value.trim().toLowerCase();filt='All';go(isS()?'Applications':'My Applications')}
async function render(){const m={'Overview':vOver,'Applications':vApps,'My Applications':vApps,'New Application':vForm,'Investigation':vInv,'Women & Child Protection':vWC,'Crime Reports':vCrime,'Profile & Security':vProf,'Help & Support':vHelp};
 if(['Overview','Applications','My Applications','Investigation','Women & Child Protection','Crime Reports'].includes(page))await loadCases();$('#pg').innerHTML=await m[page]();trUI($('#pg'))}

/* ---------- OVERVIEW ---------- */
const nbox=(l,n)=>`<div class="card"><div class="num">${n}</div>${l}</div>`;
function vOver(){const t=new Date().toDateString(),hp=cases.filter(c=>high(c)&&c.inv_status!=='Completed').slice(0,5);
 return `<h2>Overview</h2><div class="grid">${nbox('Today new applications',cases.filter(c=>new Date(c.created_at).toDateString()===t).length)}${nbox('Cases in investigation',cases.filter(c=>c.fir_no&&c.inv_status!=='Completed').length)}${nbox('Completed cases',cases.filter(c=>c.inv_status==='Completed').length)}${nbox('Pending Women & Child cases',cases.filter(c=>c.tag==='Women-Child'&&c.safety!=='Safe'&&c.safety!=='Rescued'&&c.inv_status!=='Completed').length)}</div>
 <div class="card"><h3 style="margin-top:0">Latest 5 High Priority cases</h3>${hp.map(c=>`<div class="row" style="cursor:pointer" onclick="${c.fir_no?`go('Investigation');openInv('${c.id}')`:`go('Applications');view('${c.id}')`}"><div>${tagH(c)}<b>${c.complaint_id}</b> · ${c.fir_no||'FIR Not Created Yet'}<br>${esc(nm(c))} · ${esc(c.category)}</div><span class="tag">${c.status}</span></div>`).join('')||'No high priority cases.'}</div>`}

/* ---------- APPLICATIONS ---------- */
function match(c){if(!q)return true;return [c.fir_no,c.complaint_id,c.cnic,c.name,c.mobile,c.email].some(v=>(v||'').toLowerCase().includes(q))}
function btns(c){let b=`<button class="btn s o" onclick="view('${c.id}')">View</button>`;
 if(isS()&&c.status==='New')b+=`<button class="btn s" onclick="accept('${c.id}')">Accept</button><button class="btn s r" onclick="ret('${c.id}')">Return</button>`;
 if(isS()&&c.status==='Accepted'&&!c.fir_no)b+=`<button class="btn s" onclick="mkFir('${c.id}')">Create FIR</button>`;
 return b+`<button class="btn s o" onclick="pr('${c.id}')">Print</button><button class="btn s o" onclick="pr('${c.id}')">PDF</button><button class="btn s o" onclick="cpc('${c.id}')">Copy</button>`}
function vApps(){const F=['All','New','Accepted','Returned','High Priority'];
 const L=cases.filter(match).filter(c=>filt==='All'||(filt==='High Priority'?high(c):c.status===filt));
 return `<h2>${isS()?'Applications':'My Applications'}</h2>${q?`<p>Showing results for “${esc(q)}” <a href="#" onclick="q='';render();return false">clear</a></p>`:''}
 <div class="pills">${F.map(f=>`<button class="btn s ${f===filt?'on':''}" onclick="filt='${f}';render()">${f}</button>`).join('')}<button class="btn s" onclick="go('New Application')">+ New Application</button></div>
 <div class="card">${L.map(c=>`<div class="row"><div>${tagH(c)}<b>${c.complaint_id}</b> · ${c.fir_no?c.fir_no:'<i>FIR Not Created Yet</i>'}<br>${esc(nm(c))} · ${esc(c.category)} · <span class="tag">${c.status}</span>${c.return_reason?`<br><small>Return reason: ${esc(c.return_reason)}</small>`:''}</div><div class="btns">${btns(c)}</div></div>`).join('')||'No applications found.'}</div>`}
function view(id){const c=cases.find(x=>x.id===id);modal(`<div style="display:flex;justify-content:space-between"><h2>${c.complaint_id}</h2><button class="btn s o" onclick="closeM()">Close</button></div>${tagH(c)}<pre style="white-space:pre-wrap;font:14px system-ui">${esc(txt(c))}</pre><div class="btns">${btns(c)}</div>`)}
async function accept(id){if(await upd(id,{status:'Accepted'},'Application accepted by '+me.name)){toast('Accepted. You can now create FIR.');closeM();render()}}
async function ret(id){const r=prompt(trStr('Reason for returning this application:'));if(!r)return;if(await upd(id,{status:'Returned',return_reason:r},'Returned: '+r)){closeM();render()}}
async function mkFir(id){const {data,error}=await sb.rpc('make_fir',{cid:id});if(error||!data){toast(error?.message||'Could not create FIR');return}toast('FIR created: '+data.fir_no);closeM();await loadCases();render()}

/* ---------- NEW APPLICATION (step form, same for everyone) ---------- */
function vForm(){step=0;return `<h2>New Application</h2><div class="card"><div id="stl" style="font-weight:700;color:var(--navy2);margin-bottom:10px"></div>
 <div id="s0"><label>What do you need help with?</label><select id="f_sub" onchange="subCh()"><option value="">General complaint</option><option>Women</option><option>Child</option><option>Missing Child</option></select>
  <div id="wnote" class="women" style="display:none">Your case will be treated as High Priority. You may hide your name from officers who are not in charge.</div>
  <label>Crime type</label><select id="f_cat"><option>Theft</option><option>Fight</option><option>Fraud</option><option>Harassment</option><option>Other</option></select></div>
 <div id="s1" hidden><div class="two"><div><label>Name</label><input id="f_name" required value="${esc(me.name)}"></div><div><label>CNIC (13 digits)</label><input id="f_cnic" required pattern="[0-9]{13}" inputmode="numeric" maxlength="13"></div>
  <div><label>Mobile Number</label><input id="f_mob" required pattern="[0-9]{11}" inputmode="numeric" maxlength="11" placeholder="03001234567"></div><div><label>Email ID</label><input id="f_em" type="email" required value="${esc(me.email)}"></div>
  <div><label>Address</label><input id="f_addr" required></div><div><label>Area / Locality</label><input id="f_area" required></div></div></div>
 <div id="s2" hidden><label>Problem Description</label><textarea id="f_det" rows="5" required></textarea>
  <div id="mc2" style="display:none"><div class="two"><div><label>Child age</label><input id="f_age" type="number" min="0" max="18"></div><div><label>Clothes colour</label><input id="f_clo"></div></div><label>Last seen location</label><input id="f_ls"></div>
  <div id="hn" style="display:none"><label><input type="checkbox" id="f_hide" style="width:auto;margin:0 6px 0 0">Hide victim name (privacy)</label><br><br></div>
  <label><input type="checkbox" id="f_urg" style="width:auto;margin:0 6px 0 0">This is urgent (High Priority)</label></div>
 <div style="margin-top:14px;display:flex;gap:8px"><button class="btn o" id="bk" onclick="stp(-1)">Back</button><button class="btn" id="nx" onclick="stp(1)">Continue</button></div></div>`}
function subCh(){const v=$('#f_sub').value;$('#wnote').style.display=v?'block':'none'}
function stp(d){if(d>0){const fs=[...document.querySelectorAll(`#s${step} input,#s${step} select,#s${step} textarea`)];if(!fs.every(x=>x.reportValidity()))return}
 if(d>0&&step===2)return submitApp();step=Math.max(0,Math.min(2,step+d));
 [0,1,2].forEach(i=>$('#s'+i).hidden=i!==step);const v=$('#f_sub').value;$('#mc2').style.display=v==='Missing Child'?'block':'none';$('#hn').style.display=v?'block':'none';
 $('#bk').style.visibility=step?'visible':'hidden';$('#nx').textContent=step===2?'Submit Application':'Continue';$('#stl').textContent=['Step 1 of 3 – Type','Step 2 of 3 – Your details','Step 3 of 3 – Problem details'][step];trUI($('#pg'))}
async function submitApp(){const v=$('#f_sub').value,wc=!!v;
 const row={owner:me.id,name:$('#f_name').value.trim(),cnic:$('#f_cnic').value,mobile:$('#f_mob').value,email:$('#f_em').value,address:$('#f_addr').value,area:$('#f_area').value.trim(),details:$('#f_det').value.trim(),category:wc?v:$('#f_cat').value,
  subtype:v||null,tag:wc?'Women-Child':$('#f_urg').checked?'High Priority':'Normal',hide_name:wc&&$('#f_hide').checked,safety:wc?'At Risk':null,status:'New',
  extra:v==='Missing Child'?{age:$('#f_age').value,clothes:$('#f_clo').value,last_seen:$('#f_ls').value}:{}};
 const {data,error}=await sb.from('cases').insert(row).select().single();if(error){toast(error.message);return}
 toast('Submitted. Complaint ID: '+data.complaint_id);go(isS()?'Applications':'My Applications')}
document.addEventListener('DOMContentLoaded',()=>{});new MutationObserver(()=>{if($('#bk')&&step===0)stp(0)}).observe($('#pg'),{childList:true});

/* ---------- INVESTIGATION ---------- */
const prioSort=(a,b)=>(high(b)-high(a))||(new Date(b.created_at)-new Date(a.created_at));
function vInv(){if(sel)return invDetail(cases.find(c=>c.id===sel));
 const L=cases.filter(c=>c.fir_no).filter(match).sort(prioSort);
 return `<h2>Investigation</h2><div class="card">${L.map(c=>`<div class="row"><div>${tagH(c)}<b>${c.fir_no}</b> · ${c.complaint_id}<br>${esc(nm(c))} · <span class="tag">${c.inv_status}</span> ${c.officer?'· Officer: '+esc(c.officer):''}</div><div class="btns"><button class="btn s" onclick="openInv('${c.id}')">Open</button></div></div>`).join('')||'No FIR cases yet. Accept an application and create an FIR.'}</div>`}
function openInv(id){sel=id;render()}
function invDetail(c){return `<button class="btn s o" onclick="sel=null;render()">← Back</button><h2 style="margin-top:10px">${c.fir_no} ${tagH(c)}</h2>
 <div class="card">Complaint ID: <b>${c.complaint_id}</b> · Citizen: <b>${esc(nm(c))}</b><br><br><div class="two"><div><label>Assigned Officer</label><input id="i_off" value="${esc(c.officer||me.name)}"></div><div><label>Assigned Date</label><input id="i_dt" type="date" value="${c.officer_date||new Date().toISOString().slice(0,10)}"></div></div>
 <label>Status</label><select id="i_st">${['Start','In Progress','Waiting','Completed'].map(s=>`<option ${s===c.inv_status?'selected':''}>${s}</option>`).join('')}</select><button class="btn" onclick="saveInv('${c.id}')">Save</button></div>
 <div class="card"><h3 style="margin-top:0">Daily Diary</h3>${(c.diary||[]).map(d=>`<div class="row"><div><b>${d.d}</b> – ${esc(d.done)}<br><small>Met: ${esc(d.met||'-')} · by ${esc(d.by)}</small></div></div>`).join('')||'<p>No entries yet.</p>'}
 <label>What was done today</label><textarea id="d_done" rows="2"></textarea><label>Whom met</label><input id="d_met"><button class="btn" onclick="addDiary('${c.id}')">Add entry</button></div>
 <div class="card"><h3 style="margin-top:0">Final Report</h3><textarea id="i_fr" rows="6">${esc(c.final_report||'')}</textarea>
 <div class="btns"><button class="btn" onclick="saveFR('${c.id}')">Save Final Report</button><button class="btn o" onclick="frOut('${c.id}',1)">Print</button><button class="btn o" onclick="frOut('${c.id}',1)">Download PDF</button><button class="btn o" onclick="frOut('${c.id}',0)">Copy</button></div></div>
 <div class="card"><h3 style="margin-top:0">Case Timeline</h3>${tlH(c)}</div>`}
async function saveInv(id){const c=cases.find(x=>x.id===id),s=$('#i_st').value;if(s==='Completed'&&!(c.final_report||'').trim()){toast('Write and save the Final Report before completing.');return}
 const p={officer:$('#i_off').value,officer_date:$('#i_dt').value,inv_status:s};if(s==='Completed')p.status='Completed';
 if(await upd(id,p,s==='Completed'?'Status Completed':c.officer!==p.officer?'Assigned to officer '+p.officer:'Status: '+s)){toast('Saved');render()}}
async function addDiary(id){const c=cases.find(x=>x.id===id),done=$('#d_done').value.trim();if(!done){toast('Write what was done.');return}
 if(await upd(id,{diary:[...(c.diary||[]),{d:new Date().toISOString().slice(0,10),done,met:$('#d_met').value,by:me.name}]},'Diary entry added')){render()}}
async function saveFR(id){const t=$('#i_fr').value.trim();if(!t){toast('Report is empty');return}if(await upd(id,{final_report:t},'Final report written')){toast('Final report saved');render()}}
function frOut(id,print){const c=cases.find(x=>x.id===id),t=`FINAL REPORT\n${c.fir_no} / ${c.complaint_id}\nOfficer: ${c.officer||''}\n\n${c.final_report||'(not written)'}`;print?printT(t,'INSAF – Final Report'):cp(t)}

/* ---------- WOMEN & CHILD ---------- */
function vWC(){const F=['All','Women','Child','Missing Child'],L=cases.filter(c=>c.tag==='Women-Child'&&(wf==='All'||c.subtype===wf)).sort(prioSort);
 return `<h2>Women & Child Protection</h2><div class="pills">${F.map(f=>`<button class="btn s ${f===wf?'on':''}" onclick="wf='${f}';render()">${f}</button>`).join('')}</div>
 <div class="card">${L.map(c=>`<div class="row"><div>${tagH(c)}<span class="tag pink">${c.subtype}</span> <b>${c.complaint_id}</b> · ${c.fir_no||'FIR Not Created Yet'}<br>${esc(nm(c))} · ${esc(c.area||'')}${c.subtype==='Missing Child'?`<br><small>Age ${esc(c.extra?.age)} · Clothes ${esc(c.extra?.clothes)} · Last seen ${esc(c.extra?.last_seen)}</small>`:''}</div>
 <div class="btns"><select style="margin:0;width:auto" onchange="setSafe('${c.id}',this.value)">${['At Risk','Safe','Rescued'].map(s=>`<option ${s===c.safety?'selected':''}>${s}</option>`).join('')}</select><button class="btn s o" onclick="view('${c.id}')">View</button></div></div>`).join('')||'No cases.'}</div>`}
async function setSafe(id,v){if(await upd(id,{safety:v},'Safety status: '+v))toast('Updated to '+v)}

/* ---------- CRIME REPORTS ---------- */
let df='',dt='';
function grp(L,k){const m={};L.forEach(c=>{const v=typeof k==='function'?k(c):c[k]||'Unknown';m[v]=(m[v]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1])}
const tbl=(t,e)=>`<div class="card sc"><h3 style="margin-top:0">${t}</h3><table>${e.map(([a,b])=>`<tr><td>${esc(a)}</td><td><b>${b}</b></td></tr>`).join('')||'<tr><td>No data</td></tr>'}</table></div>`;
const crimeL=()=>cases.filter(c=>(!df||c.created_at.slice(0,10)>=df)&&(!dt||c.created_at.slice(0,10)<=dt));
function vCrime(){const L=crimeL();return `<h2>Crime Reports</h2><div class="card"><div class="two"><div><label>From</label><input type="date" id="df" value="${df}"></div><div><label>To</label><input type="date" id="dt" value="${dt}"></div></div><div class="btns"><button class="btn" onclick="df=$('#df').value;dt=$('#dt').value;render()">Apply</button><button class="btn o" onclick="monthly()">Monthly Report PDF</button></div></div>
 ${tbl('Daily Report',grp(L,c=>c.created_at.slice(0,10)))}${tbl('Area-wise Report',grp(L,'area'))}${tbl('Type-wise Report (Theft / Fight / Fraud …)',grp(L,'category'))}`}
function monthly(){const L=crimeL(),f=e=>e.map(([a,b])=>`  ${a}: ${b}`).join('\n');printT(`Period: ${df||'start'} to ${dt||'today'}\nTotal reports: ${L.length}\n\nBY DAY\n${f(grp(L,c=>c.created_at.slice(0,10)))}\n\nBY AREA\n${f(grp(L,'area'))}\n\nBY TYPE\n${f(grp(L,'category'))}`,'INSAF – Monthly Crime Report')}

/* ---------- PROFILE ---------- */
async function vProf(){const {data:h}=await sb.from('login_history').select('*').eq('user_id',me.id).order('at',{ascending:false}).limit(10);
 const mine=cases.filter(c=>c.officer&&c.officer.toLowerCase()===me.name.toLowerCase()&&c.inv_status!=='Completed');
 let h2=`<h2>Profile & Security</h2><div class="card"><table>${[['Name',me.name],['Rank',me.rank],['Police Station',me.station],['ID Number',me.badge],['Email ID',me.email],['Mobile',me.mobile]].map(([a,b])=>`<tr><td>${a}</td><td><b>${esc(b||'-')}</b></td></tr>`).join('')}</table></div>
 <div class="card"><h3 style="margin-top:0">Change Password</h3><input id="np" type="password" placeholder="New password (min 8 characters)"><button class="btn" onclick="chPw()">Change Password</button></div>`;
 if(isS())h2+=`<div class="card"><h3 style="margin-top:0">My Assigned Cases</h3>${mine.map(c=>`<div class="row"><div>${c.fir_no} · ${esc(nm(c))}</div><button class="btn s" onclick="go('Investigation');openInv('${c.id}')">Open</button></div>`).join('')||'None'}</div>`;
 h2+=`<div class="card sc"><h3 style="margin-top:0">Login History</h3><table>${(h||[]).map(x=>`<tr><td>${fd(x.at)}</td></tr>`).join('')}</table></div>`;
 if(isA())h2+=await staffPanel();return h2}
async function chPw(){const p=$('#np').value;if(p.length<8){toast('Min 8 characters');return}const {error}=await sb.auth.updateUser({password:p});toast(error?error.message:'Password changed')}
async function staffPanel(){const {data}=await sb.from('profiles').select('*').neq('role','citizen').order('created_at');
 return `<div class="card"><h3 style="margin-top:0">Admin: Police Accounts</h3>${(data||[]).map(p=>`<div class="row"><div><b>${esc(p.name)}</b> ${p.blocked?'<span class="tag red">BLOCKED</span>':''}<br><small>${esc(p.email)} · ${esc(p.rank||'')} · ${p.role}</small></div>${p.id!==me.id?`<div class="btns"><button class="btn s o" onclick="resetPw('${esc(p.email)}')">Reset password</button><button class="btn s ${p.blocked?'':'r'}" onclick="blk('${p.id}',${!p.blocked})">${p.blocked?'Unblock':'Block'}</button></div>`:''}</div>`).join('')}
 <h4>Create new police account</h4><div class="two"><div><label>Name</label><input id="n_nm"></div><div><label>Email ID</label><input id="n_em" type="email" placeholder="ali.police@thana.com"></div><div><label>Rank</label><input id="n_rk"></div><div><label>Police Station</label><input id="n_ps"></div><div><label>ID Number</label><input id="n_id"></div><div><label>Mobile</label><input id="n_mb"></div></div>
 <label>Temporary password (give it to the officer; they can change it)</label><input id="n_pw" type="text"><button class="btn" onclick="mkPolice()">Create Police Account</button></div>`}
async function mkPolice(){const g=i=>$('#'+i).value.trim(),email=g('n_em').toLowerCase(),pw=g('n_pw');if(!g('n_nm')||!email||pw.length<8){toast('Name, email and 8+ char password required');return}
 const {error:e1}=await sb.from('staff_invites').upsert({email,name:g('n_nm'),role:'police',rank:g('n_rk'),station:g('n_ps'),badge:g('n_id'),mobile:g('n_mb')});if(e1){toast(e1.message);return}
 const tmp=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
 const {error}=await tmp.auth.signUp({email,password:pw,options:{data:{name:g('n_nm')}}});toast(error?error.message:'Police account created');render()}
async function blk(id,v){const {error}=await sb.from('profiles').update({blocked:v}).eq('id',id);toast(error?error.message:v?'User blocked':'User unblocked');render()}
async function resetPw(email){const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});toast(error?error.message:'Password reset email sent to '+email)}

/* ---------- HELP + ASK ---------- */
const FAQ=[
['forgot password reset پاسورڈ بھول','Forgot password?','Ask your Admin to use "Reset password" (police). Citizens: send a message from Help & Support.','پاسورڈ بھول گئے؟','ایڈمن سے "ری سیٹ پاسورڈ" کروائیں (پولیس کے لیے)۔ شہری مدد و معاونت سے پیغام بھیجیں۔'],
['new application complaint submit درخواست شکایت نئی','How do I submit a complaint?','Go to New Application, fill 3 short steps and submit. You get a Complaint ID like APP-2026-001.','شکایت کیسے درج کریں؟','نئی درخواست میں جائیں، 3 مختصر مراحل مکمل کر کے جمع کروائیں۔ آپ کو APP-2026-001 جیسی شکایت آئی ڈی ملے گی۔'],
['status track اسٹیٹس ٹریک حالت','How do I track my application?','Open My Applications. Status shows New, Accepted or Returned (with reason). You can search by Complaint ID or FIR number.','درخواست کی حالت کیسے دیکھوں؟','"میری درخواستیں" کھولیں۔ حالت نئی، قبول یا واپس (وجہ کے ساتھ) دکھائی جاتی ہے۔ شکایت آئی ڈی یا ایف آئی آر نمبر سے تلاش کریں۔'],
['fir ایف آئی آر','When do I get an FIR number?','Police create the FIR after accepting your application. Then FIR-2026-123 style number appears on your application.','ایف آئی آر نمبر کب ملتا ہے؟','پولیس درخواست قبول کرنے کے بعد ایف آئی آر بناتی ہے، پھر FIR-2026-123 جیسا نمبر آپ کی درخواست پر نظر آتا ہے۔'],
['women child missing خواتین بچہ بچے گمشدہ','Women & child cases','Choose Women, Child or Missing Child in step 1. These are High Priority automatically and you can hide the victim name.','خواتین و بچوں کے کیسز','پہلے مرحلے میں خواتین، بچہ یا گمشدہ بچہ منتخب کریں۔ یہ خود بخود ہائی پرائیارٹی ہوتے ہیں اور متاثرہ کا نام چھپایا جا سکتا ہے۔'],
['print pdf download copy پرنٹ ڈاؤن لوڈ کاپی','Print / PDF / Copy','Use Print, PDF and Copy buttons on any application. In the print window choose "Save as PDF".','پرنٹ / پی ڈی ایف / کاپی','کسی بھی درخواست پر پرنٹ، پی ڈی ایف یا کاپی بٹن استعمال کریں۔ پرنٹ ونڈو میں "Save as PDF" چنیں۔'],
['lock locked wrong لاک غلط','Account locked?','Accounts are never locked. If your password is wrong, try again or ask for a reset. You are logged out after 15 minutes of inactivity.','اکاؤنٹ لاک ہو گیا؟','اکاؤنٹ کبھی لاک نہیں ہوتا۔ پاسورڈ غلط ہو تو دوبارہ کوشش کریں یا ری سیٹ کروائیں۔ 15 منٹ غیر فعال رہنے پر خودکار لاگ آؤٹ ہو جاتا ہے۔'],
['block police admin ایڈمن پولیس بلاک','Who manages police accounts?','Only Admin can create, block, unblock or reset police accounts (Profile & Security).','پولیس اکاؤنٹس کون سنبھالتا ہے؟','صرف ایڈمن پولیس اکاؤنٹ بنا، بلاک، ان بلاک یا ری سیٹ کر سکتا ہے (پروفائل و سکیورٹی)۔'],
['emergency urgent sos ایمرجنسی ہنگامی','Emergency','For emergencies call 15 (Police) immediately. This portal is not for emergency response.','ہنگامی صورتحال','ہنگامی حالت میں فوراً 15 پر کال کریں۔ یہ پورٹل ہنگامی رسپانس کے لیے نہیں ہے۔']];
const U=()=>lang==='ur';
function vHelp(){return `<h2>${nl('Help & Support')}</h2><div class="card"><h3 style="margin-top:0">${U()?'مسئلہ رپورٹ کریں':'Report a problem'}</h3><label>${U()?'موضوع':'Subject'}</label><input id="h_s"><label>${t('cmsg')}</label><textarea id="h_m" rows="4"></textarea><button class="btn" onclick="sendT()">${t('send')}</button></div>
 <div class="card"><h3 style="margin-top:0">${U()?'عام سوالات':'Common Questions'}</h3>${FAQ.map(f=>`<details style="margin-bottom:8px"><summary><b>${f[U()?3:1]}</b></summary>${f[U()?4:2]}</details>`).join('')}</div>`}
async function sendT(){const s=$('#h_s').value.trim(),m=$('#h_m').value.trim();if(!s||!m){toast('Fill both fields');return}const {error}=await sb.from('tickets').insert({user_id:me.id,email:me.email,subject:s,message:m});toast(error?error.message:t('sent'));if(!error){$('#h_s').value='';$('#h_m').value=''}}
let askOn=false;function toggleAsk(){askOn=!askOn;$('#askp').style.display=askOn?'flex':'none';if(askOn&&!$('#askm').children.length)bot(t('hello'))}
const bot=x=>{$('#askm').insertAdjacentHTML('beforeend',`<p>${esc(x)}</p>`);$('#askm').scrollTop=1e5};
let hist=[];
async function ask(){const raw=$('#aski').value.trim();if(!raw)return;$('#askm').insertAdjacentHTML('beforeend',`<p class="u">${esc(raw)}</p>`);$('#aski').value='';
 hist.push({role:'user',text:raw});const ur=lang==='ur'||/[\u0600-\u06FF]/.test(raw);
 $('#askm').insertAdjacentHTML('beforeend','<p id="typing">…</p>');$('#askm').scrollTop=1e5;let reply=null;
 try{const {data,error}=await sb.functions.invoke('ask-insaf',{body:{messages:hist.slice(-10),role:me?me.role:'guest',lang:ur?'ur':lang}});
  if(error||!data||!data.reply)throw new Error(error?error.message:(data&&data.error)||'no reply');reply=data.reply}
 catch(e){console.warn('AI unavailable, using built-in answers:',e.message);let best=null,s=0;const x=raw.toLowerCase();FAQ.forEach(f=>{const n=f[0].split(' ').filter(k=>x.includes(k)).length;if(n>s){s=n;best=f}});reply=best?best[ur?4:2]:D.nomatch[ur?1:0]}
 $('#typing')?.remove();hist.push({role:'assistant',text:reply});bot(reply)}

/* ---------- START ---------- */
applyLang();(async()=>{if(SB_URL.startsWith('YOUR')){$('#lmsg').textContent='Setup needed: add Supabase URL and key in index.html.';return}
 const {data}=await sb.auth.getSession();if(data.session)boot(data.session.user)})();
