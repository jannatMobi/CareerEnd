
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
let DB;try{DB=JSON.parse(localStorage.getItem('cbai')||'null')}catch(e){}DB=DB||{users:{},ses:null};
const hs=s=>{let h=5381;for(const c of s)h=(h*33)^c.charCodeAt(0);return String(h>>>0)};
const save=()=>{try{localStorage.setItem('cbai',JSON.stringify(DB))}catch(e){}};
const U=()=>DB.users[DB.ses];const toast=t=>{const x=$('toast');x.textContent=t;x.classList.remove('hidden');clearTimeout(toast.t);toast.t=setTimeout(()=>x.classList.add('hidden'),2300)};
DB.users['admin@careerbridge.demo']=DB.users['admin@careerbridge.demo']||{role:'admin',name:'Admin',hash:hs('admin123')};
/* ---------- Data ---------- */
const CAR={
F:{n:'Frontend Developer',i:'💻',d:'Builds the visual, interactive part of websites and web apps.',resp:'Turn designs into responsive pages, connect to APIs, fix UI bugs.',opp:'Web agencies, startups, product companies, freelancing.',grow:'Senior Frontend, Full-stack, Engineering Manager.',res:'MDN Web Docs, freeCodeCamp, React docs',sk:{
HTML:[['Which element is the semantic choice for the main navigation links?','<nav>','<div>','<span>'],['Best element for an action that submits a form?','<button type="submit">','<div onclick>','<span>'],['Why add alt text to images?','Describes the image for screen readers','Makes it load faster','Adds a tooltip']],
CSS:[['What makes a layout adapt to phone screens?','Media queries','Fixed pixel widths','Inline tables'],['Centre items on both axes with flexbox?','justify-content:center; align-items:center','text-align:middle','float:center'],['A banner hides your button. Which property controls stacking?','z-index','order','clear']],
JavaScript:[['What does typeof null return?','"object"','"null"','"undefined"'],['Which method returns a new array of transformed items?','map','forEach','push'],['A fetch call fails on the network. Best handling?','try/catch and show a message','Ignore it','Reload forever']],
React:[['What triggers a component re-render?','State or props changing','Editing a CSS file','Window resizing only'],['Which hook stores component state?','useState','useFetch','useClass'],['Why give list items a key prop?','Helps React track items','Styles them','Sorts them']]}},
D:{n:'Data Analyst',i:'📊',d:'Uses data to find patterns and support better decisions.',resp:'Clean data, write queries, build reports and dashboards, explain findings.',opp:'Banks, telecom, e-commerce, consulting, NGOs.',grow:'Senior Analyst, Data Scientist, Analytics Manager.',res:'Kaggle Learn, Mode SQL Tutorial, Khan Academy Statistics',sk:{
Excel:[['Look up a value from another table?','XLOOKUP / VLOOKUP','SUMIF','CONCAT'],['Summarise a large table by category quickly?','Pivot table','Merge cells','Freeze panes'],['Duplicates in a customer list. First step?','Check key columns, then remove duplicates','Delete random rows','Ignore them']],
SQL:[['Which clause filters rows after grouping?','HAVING','WHERE','ORDER BY'],['Combine customers with their orders?','JOIN','LIMIT','DISTINCT only'],['Count orders per customer?','SELECT customer_id, COUNT(*) … GROUP BY customer_id','SELECT * FROM orders','ORDER BY COUNT']],
Statistics:[['Median beats mean when…','Data has extreme outliers','Data is symmetric','There are few columns'],['Correlation of 0.9 means…','Strong relationship, not proof of causation','A causes B','No relationship'],['Standard deviation measures…','Spread of values','The largest value','Row count']],
'Data Visualization':[['Best chart for a trend over time?','Line chart','Pie chart','Scatter of IDs'],['Compare sales of 5 categories?','Bar chart','3D pie','Radar chart'],['A manager cannot read your dashboard. First fix?','Cut clutter, add clear titles and labels','Add more colours','Add more charts']]}},
U:{n:'UI/UX Designer',i:'🎨',d:'Researches users and designs clear, helpful digital experiences.',resp:'Run interviews, sketch flows, build prototypes, test and iterate.',opp:'Product companies, agencies, fintech, freelance design.',grow:'Senior Designer, Product Designer, Design Lead.',res:'Figma Learn, Nielsen Norman Group, Google UX Design materials',sk:{
'User Research':[['Best way to learn why users abandon checkout?','Interviews and usability tests','Guess','Change colours'],['A persona is…','A fictional profile built from research','A customer database','A logo'],['Which is a leading question to avoid?','“Don’t you love this feature?”','“How do you do this today?”','“What happened next?”']],
'Design Principles':[['Colour contrast matters mainly for…','Readability and accessibility','Load speed','SEO only'],['Consistent button styles support…','Learnability','Animation','Backend speed'],['Visual hierarchy guides…','Where users look first','Server routing','Colour count']],
Wireframing:[['Low-fidelity wireframes are used to…','Test structure early','Choose final colours','Ship production code'],['First step on a new screen?','Define the user goal and key content','Pick fonts','Add shadows'],['A user flow shows…','Steps to complete a task','Database tables','Brand colours']],
'Figma Prototyping':[['Reusable UI elements in Figma are…','Components','Frames only','Exports'],['Auto layout helps with…','Resizable, responsive layouts','Exporting code','Tracking users'],['To demo a clickable flow you…','Connect frames in Prototype mode','Add comments','Use variants only']]}},
C:{n:'Cybersecurity Analyst',i:'🛡️',d:'Helps protect systems, networks and information from threats.',resp:'Monitor alerts, investigate incidents, harden systems, report risks.',opp:'Banks, telecom, SOC teams, government, consulting.',grow:'Security Engineer, Pentester, SOC Lead, CISO track.',res:'TryHackMe, OWASP, Cisco Networking Academy',sk:{
Networking:[['Default port for HTTPS?','443','80','21'],['DNS does what?','Translates names to IP addresses','Encrypts traffic','Assigns MAC addresses'],['A firewall…','Filters traffic by rules','Speeds up internet','Stores passwords']],
Linux:[['Show files with permissions?','ls -l','cd ..','pwd'],['chmod 600 file means…','Only the owner can read/write','Everyone can run it','It deletes the file'],['Search a log for “failed”?','grep failed auth.log','mkdir failed','touch failed']],
'Security Basics':[['Phishing is…','Deceptive messages that steal credentials','A network cable','A disk format'],['Least privilege means…','Users get only the access they need','Everyone is admin','Share passwords'],['Strongest multi-factor option?','Password plus authenticator app','Two passwords','A shorter password']],
'Incident Response':[['First step on a suspected compromise?','Contain and preserve evidence','Delete logs','Ignore it'],['Many failed logins from one IP suggest…','Possible brute force: investigate or block','Normal traffic','Reboot the router'],['After an incident you should…','Document it and review lessons learned','Hide it','Do nothing']]}}};
const DQ=[['What would you happily do on a free weekend?','Build a small website or app|F3U1','Dig through a dataset for hidden patterns|D3','Redesign an app screen so it feels nicer|U3F1','Work out how a system could be broken into|C3'],
['Which school subject did you enjoy most?','Statistics and maths|D3','Computer science and logic|F2C2','Art, design or psychology|U3','Networks and systems|C3D0'],
['Which strength describes you best?','Spotting patterns in numbers|D3','Building things step by step|F3','Empathy and creativity|U3','Careful, sceptical thinking|C3'],
['How do you like to work?','Deep focus with data and spreadsheets|D3','Making things people can see and click|F2U1','Talking to people and iterating on feedback|U3','Watching for problems and reacting fast|C3'],
['A system stops working. You first…','Break it into steps and write a fix|F3C1','Check the numbers to find the root cause|D3','Ask users where they struggled|U3','Trace how it could have been attacked|C3'],
['What would motivate you most?','Seeing my work live in the browser|F3','Evidence changing a real decision|D3','People finding something easy to use|U3','Protecting people and systems|C3']];
const JOBS=[[1,'Junior Frontend Developer','F',['HTML','CSS','JavaScript','React'],'0–1 yrs','Dhaka','Full-time'],[2,'Web UI Intern','F',['HTML','CSS','JavaScript'],'None','Remote','Internship'],[3,'React Developer (Entry)','F',['JavaScript','React','CSS'],'0–2 yrs','Chattogram','Full-time'],[4,'Junior Data Analyst','D',['Excel','SQL','Statistics'],'0–1 yrs','Dhaka','Full-time'],[5,'BI Reporting Intern','D',['Excel','Data Visualization','SQL'],'None','Remote','Internship'],[6,'Junior UX Designer','U',['User Research','Wireframing','Figma Prototyping'],'0–1 yrs','Dhaka','Full-time'],[7,'Product Design Intern','U',['Design Principles','Figma Prototyping','Wireframing'],'None','Remote','Internship'],[8,'SOC Analyst Trainee','C',['Networking','Security Basics','Incident Response'],'None','Dhaka','Full-time'],[9,'Junior Security Associate','C',['Linux','Security Basics','Networking'],'0–1 yrs','Sylhet','Full-time']].map((j,i)=>({id:j[0],t:j[1],k:j[2],sk:j[3],exp:j[4],loc:j[5],type:j[6],co:'Sample Company '+String.fromCharCode(65+i)}));
const ST=['Saved','Applied','Assessment','Interview','Offer Received','Rejected'];
const NAV=[['dash','▦ Dashboard'],['profile','◉ Profile'],['disc','✧ Career Discovery'],['recs','✦ Recommendations & Compare'],['goal','◎ Career Goal'],['test','☷ Skill Assessment'],['res','✓ Assessment Results'],['gap','⌁ Skill Gap'],['plan','↗ Learning Roadmap'],['prog','▤ Progress'],['jobs','⌕ Jobs'],['apps','▣ Saved & Applications']];
/* ---------- Auth ---------- */
let am=0;function mode(m){am=m;t0.classList.toggle('on',m==0);t1.classList.toggle('on',m==1);nf.classList.toggle('hidden',m!=1);pf.classList.toggle('hidden',m==3&&0);at.textContent=['Welcome back','Create your account','Reset password'][m];ad.textContent=['Sign in to continue.','Start exploring suitable career paths.','Enter your email and a new password.'][m];ab.textContent=['Sign In','Create Account','Set New Password'][m];pl.textContent=m==2?'New password':'Password'}
function newUser(name,email,pw){return{role:'student',name,email,hash:hs(pw),prof:{uni:'',dept:'',year:'',edu:'',skills:''},discoveryForm:{academicField:'',educationLevel:'',academicBackground:'',interests:[],skills:[],answers:[]},discoveryStep:0,discoveryQuestionIndex:0,discoveryResult:null,discoverySaving:false,ans:[],dq:0,rank:null,goal:null,scores:{},att:[],seen:[],learn:{},apps:{},cmp:[],test:null,page:'dash'}}
function submitAuth(){const email=em.value.trim().toLowerCase(),p=pw.value,n=nm.value.trim();
if(!/^\S+@\S+\.\S+$/.test(email))return toast('Enter a valid email');if(p.length<6)return toast('Password needs at least 6 characters');
if(am==1){if(n.length<2)return toast('Enter your full name');if(DB.users[email])return toast('Account already exists');DB.users[email]=newUser(n,email,p);DB.ses=email;save();enter()}
else if(am==2){if(!DB.users[email])return toast('No account with that email');DB.users[email].hash=hs(p);save();toast('Password reset (local demo, no email sent). Sign in now.');mode(0)}
else{const u=DB.users[email];if(!u){mode(1);return toast('No account found for this email in this browser. Please sign up first.')}if(u.hash!==hs(p))return toast('Wrong password. Use “Forgot password?” to set a new one.');DB.ses=email;save();enter()}}
function demo(){const e='demo@student.test';DB.users[e]=DB.users[e]||newUser('Demo Student',e,'demo123');DB.ses=e;save();enter()}
function enter(){const u=U(),ad=u.role=='admin';auth.classList.add('hidden');app.classList.remove('hidden');who.textContent=sn.textContent=u.name;role.textContent=ad?'Admin account':'Student account';
stu.classList.toggle('hidden',ad);admb.classList.toggle('hidden',!ad);nav.innerHTML=NAV.map(n=>`<button data-p="${n[0]}" onclick="go('${n[0]}')">${n[1]}</button>`).join('');go(ad?'admin':u.page||'dash');if(!ad)loadLatestDiscovery()}
function logout(){DB.ses=null;save();side.classList.remove('open');app.classList.add('hidden');auth.classList.remove('hidden');pw.value='';mode(0)}
/* ---------- Career Discovery: simple frontend functions ---------- */
const DISCOVERY_DATA = window.DISCOVERY_DATA;

// Make sure older demo accounts also have the new discovery fields.
function getDiscoveryForm(user) {
  if (!user.discoveryForm) {
    user.discoveryForm = {
      academicField: '', educationLevel: '', academicBackground: '',
      interests: [], skills: [], answers: []
    };
  }
  return user.discoveryForm;
}

function changeDiscoveryField(value) {
  const form = getDiscoveryForm(U());
  form.academicField = value;
  form.interests = [];
  form.skills = [];
  form.answers = [];
  U().discoveryQuestionIndex = 0;
  save();
  go('disc');
}

function updateDiscoveryField(key, value) {
  getDiscoveryForm(U())[key] = value;
  save();
}

function toggleDiscoveryItem(key, value, checked) {
  const form = getDiscoveryForm(U());
  const list = form[key] || [];
  if (checked && !list.includes(value)) list.push(value);
  if (!checked) form[key] = list.filter(item => item !== value);
  else form[key] = list;
  save();
}

function beginDiscoveryQuestions() {
  const form = getDiscoveryForm(U());
  if (!form.academicField) return toast('Please select an academic field.');
  if (!form.educationLevel) return toast('Please select your education level.');
  if (!form.academicBackground.trim()) return toast('Please enter your academic background.');
  if (!form.interests.length) return toast('Please select at least one interest.');
  if (!form.skills.length) return toast('Please select at least one skill.');
  form.answers = [];
  U().discoveryQuestionIndex = 0;
  U().discoveryStep = 1;
  save();
  go('disc');
}

function chooseDiscoveryAnswer(questionIndex, careerId) {
  const form = getDiscoveryForm(U());
  form.answers[questionIndex] = careerId;
  save();
  go('disc');
}

function moveDiscoveryQuestion(step) {
  const user = U();
  const total = DISCOVERY_DATA.fields[getDiscoveryForm(user).academicField].questions.length;
  user.discoveryQuestionIndex = Math.max(0, Math.min(total - 1, user.discoveryQuestionIndex + step));
  save();
  go('disc');
}

function resetDiscovery() {
  const user = U();
  user.discoveryStep = 0;
  user.discoveryQuestionIndex = 0;
  user.discoveryResult = null;
  getDiscoveryForm(user).answers = [];
  save();
  go('disc');
}

// Send the answers to the REST API. The server calculates and saves the result.
async function submitDiscovery() {
  const user = U();
  const form = getDiscoveryForm(user);
  const questions = DISCOVERY_DATA.fields[form.academicField].questions;
  if (form.answers.length !== questions.length || form.answers.some(answer => !answer)) {
    return toast('Please answer all questions.');
  }

  user.discoverySaving = true;
  save();
  go('disc');

  try {
    const response = await fetch('/api/career-discovery', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentName: user.name,
        studentEmail: user.email,
        academicField: form.academicField,
        educationLevel: form.educationLevel,
        academicBackground: form.academicBackground,
        interests: form.interests,
        skills: form.skills,
        answers: form.answers
      })
    });
    const data = await response.json();
    if (!response.ok || !data.success) throw new Error(data.message || 'Could not save your answers.');

    user.discoveryResult = data.result;
    user.careerRecommendations = null;
    user.recommendationsLoading = false;
    user.recommendationsFailed = false;
    user.discoveryStep = 2;
    user.discoverySaving = false;
    save();
    toast('Career Discovery completed and saved.');
    go('disc');
  } catch (error) {
    user.discoverySaving = false;
    save();
    go('disc');
    toast(error.message || 'Server connection failed. Please check the server and MySQL.');
  }
}

// Load the latest saved result when the student signs in again.
async function loadLatestDiscovery() {
  const user = U();
  if (!user || !user.email || user.discoveryResult) return;
  try {
    const response = await fetch('/api/career-discovery/latest?email=' + encodeURIComponent(user.email));
    const data = await response.json();
    if (response.ok && data.success && data.result) {
      user.discoveryResult = data.result;
      user.discoveryStep = 2;
      save();
      if (user.page === 'disc') go('disc');
    }
  } catch (error) {
    // Keep the prototype usable if the API is not running.
  }
}

function findDiscoveryCareer(careerId) {
  for (const fieldName of Object.keys(DISCOVERY_DATA.fields)) {
    const career = DISCOVERY_DATA.fields[fieldName].careers.find(item => item.id === careerId);
    if (career) return career;
  }
  return null;
}

/* ---------- Logic ---------- */
const skillsOf=k=>Object.keys(CAR[k].sk);
function rank(u){const sc={F:0,D:0,U:0,C:0},why={F:[],D:[],U:[],C:[]};
u.ans.forEach((a,i)=>{const [t,w]=DQ[i][1+a].split('|');for(const m of w.matchAll(/([FDUC])(\d)/g)){sc[m[1]]+=+m[2];if(+m[2]>=2)why[m[1]].push(t)}});
const ps=(u.prof.skills||'').toLowerCase();
return Object.keys(CAR).map(k=>{const b=skillsOf(k).filter(s=>ps.includes(s.toLowerCase())).length;return{k,pct:Math.min(99,Math.round((sc[k]+b)/18*100)),why:why[k],b}}).sort((x,y)=>y.pct-x.pct)}
const avg=u=>{if(!u.goal)return null;const v=skillsOf(u.goal).map(s=>u.scores[s]).filter(x=>x!=null);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):null};
const acts=s=>[`Read: core ${s} concepts`,`Practise: 5 exercises on ${s}`,`Mini project: apply ${s} in a small task`];
function planPct(u){if(!u.goal)return 0;let t=0,d=0;skillsOf(u.goal).forEach(s=>acts(s).forEach((_,j)=>{t++;if(u.learn[s+'|'+j])d++}));return Math.round(d/t*100)}
const ready=u=>{const a=avg(u);return a==null?0:Math.round(a*.7+planPct(u)*.3)};
function jobMatch(u,j){const lv=j.sk.map(s=>u.scores[s]??((u.prof.skills||'').toLowerCase().includes(s.toLowerCase())?30:0));const m=Math.round(lv.reduce((a,b)=>a+b,0)/lv.length);
const good=j.sk.filter((s,i)=>lv[i]>=70),gap=j.sk.filter((s,i)=>lv[i]<70);return{m,why:(good.length?'Strong in '+good.join(', ')+'. ':'')+(gap.length?'Needs work: '+gap.join(', ')+'.':'Meets all listed skills.')}}
const sh=a=>[...a].sort(()=>Math.random()-.5);
function startTest(){const u=U(),qs=[];skillsOf(u.goal).forEach(s=>{const need=u.scores[s]==null||u.scores[s]<60?3:2;const pool=CAR[u.goal].sk[s];
const ord=[...pool.filter(q=>!u.seen.includes(q[0])),...pool.filter(q=>u.seen.includes(q[0]))];sh(ord.slice(0,need)).forEach(q=>qs.push({s,q:q[0],o:sh(q.slice(1)),a:q[1]}))});
u.test={qs:sh(qs),i:0,ans:[],sel:null};save();go('test')}
function finishTest(){const u=U(),T=u.test,by={};T.qs.forEach((q,i)=>{by[q.s]=by[q.s]||[0,0];by[q.s][1]++;if(T.ans[i]===q.a)by[q.s][0]++;u.seen.push(q.q)});
const sk={};let c=0;Object.keys(by).forEach(s=>{sk[s]=Math.round(by[s][0]/by[s][1]*100);c+=by[s][0]});
u.att.push({t:Date.now(),goal:u.goal,total:Math.round(c/T.qs.length*100),c,n:T.qs.length,sk,rev:T.qs.map((q,i)=>({s:q.s,q:q.q,a:q.a,y:T.ans[i]}))});u.scores={...u.scores,...sk};u.test=null;save();toast('Assessment saved');go('res')}
/* ---------- UI ---------- */
const bar=(v)=>`<div class="bar"><i style="width:${v||0}%"></i></div>`;
const head=(k,t,d,a='')=>`<div class="row" style="align-items:flex-start;margin-bottom:12px"><div><div class="eb">${k}</div><h1 class="h">${t}</h1><p class="mut" style="margin:0">${d}</p></div>${a}</div>`;
const badge=r=>`<span class="pill ${r?'ok':'wn'}">${r?'Sample data only':'Rule-based'}</span>`;
function go(p){
  const u=U();
  if(u.role=='admin')p='admin';
  else{if(p=='admin')p='dash';u.page=p;save()}
  document.querySelectorAll('[data-p]').forEach(b=>b.classList.toggle('on',b.dataset.p==p));
  side.classList.remove('open');
  $('c').innerHTML=(PG[p]||PG.dash)(u);
  scrollTo(0,0);

  // Load real recommendations when the student opens this page.
  if(p==='recs' && u.discoveryResult && !u.careerRecommendations && !u.recommendationsLoading && !u.recommendationsFailed){
    loadCareerRecommendations();
  }
}

async function loadCareerRecommendations(){
  const user = U();
  if(!user || !user.discoveryResult || user.recommendationsLoading) return;

  user.recommendationsLoading = true;
  user.recommendationsFailed = false;
  save();
  if(user.page === 'recs') go('recs');

  try{
    const response = await fetch('/api/career-recommendation', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({studentEmail:user.email})
    });

    const data = await response.json();
    if(!response.ok || !data.success){
      throw new Error(data.message || 'Could not load career recommendations.');
    }

    user.careerRecommendations = data.result;
    user.recommendationsFailed = false;
    user.recommendationsError = '';
    save();

  }catch(error){
    user.recommendationsFailed = true;
    user.recommendationsError = error.message;
    save();

  }finally{
    user.recommendationsLoading = false;
    save();
    if(user.page === 'recs') go('recs');
  }
}

function retryCareerRecommendations(){
  const user = U();
  user.recommendationsFailed = false;
  user.recommendationsError = '';
  save();
  go('recs');
}

function careerCard(r,u){const c=CAR[r.k];return`<div class="card"><div class="row"><span style="font-size:26px">${c.i}</span><span class="pill ok">${r.pct}% match</span></div><h3>${c.n}</h3><p class="mut sm">${c.d}</p>${bar(r.pct)}
<p class="sm"><b>Why recommended:</b> ${r.why.length?'you chose “'+E(r.why.slice(0,2).join('” and “'))+'”':'little evidence yet'}${r.b?`; your profile lists ${r.b} related skill(s)`:''}.</p>
<p class="sm"><b>Responsibilities:</b> ${c.resp}<br><b>Opportunities:</b> ${c.opp}<br><b>Growth:</b> ${c.grow}</p><div>${skillsOf(r.k).map(s=>`<span class="tag">${s}</span>`).join('')}</div>
<div class="row" style="margin-top:10px"><label class="sm"><input type="checkbox" style="width:auto" ${u.cmp.includes(r.k)?'checked':''} onchange="cmp('${r.k}')"> Compare</label><button class="p" onclick="pick('${r.k}')">${u.goal==r.k?'Current goal ✓':'Choose as my goal'}</button></div></div>`}
function cmp(k){const u=U();u.cmp=u.cmp.includes(k)?u.cmp.filter(x=>x!=k):[...u.cmp,k].slice(-3);save();go('recs')}
function pick(k){const u=U();if(u.goal&&u.goal!=k){if(!confirm('Change your goal? Your skill scores for the old goal stay in history but the roadmap will switch.'))return;u.scores={};u.learn={}}u.goal=k;save();toast('Goal set: '+CAR[k].n);go('test')}
const need=(u,t)=>!u.goal?`<div class="card">${t}<br><br><button class="p" onclick="go('${u.rank?'recs':'disc'}')">${u.rank?'Choose a career goal':'Start Career Discovery'}</button></div>`:null;
const noAtt=u=>`<div class="card">Take a skill assessment first.<br><br><button class="p" onclick="go('test')">Start assessment</button></div>`;
function chart(a){if(!a.length)return'';const w=420,h=140,pts=a.map((x,i)=>[20+(a.length>1?i*(w-40)/(a.length-1):(w-40)/2),h-20-x.total*(h-40)/100]);
return`<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Assessment scores over time"><polyline fill="none" stroke="#14866c" stroke-width="3" points="${pts.map(p=>p.join(',')).join(' ')}"/>${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#14866c"/><text x="${p[0]}" y="${p[1]-9}" font-size="11" text-anchor="middle" fill="currentColor">${a[i].total}%</text>`).join('')}</svg>`}
const PG={
dash(u){const c=u.goal?CAR[u.goal]:null,a=avg(u),next=!u.discoveryResult?['Start Career Discovery','disc']:!u.goal?['Review sample career options','recs']:a==null?['Take your first skill assessment','test']:planPct(u)<100?['Continue your learning roadmap','plan']:['Browse matching jobs','jobs'];
const jobs=u.goal?JOBS.filter(j=>j.k==u.goal).map(j=>({j,...jobMatch(u,j)})).sort((x,y)=>y.m-x.m).slice(0,3):[];
return head('STUDENT DASHBOARD',`Welcome, ${E(u.name.split(' ')[0])}`,'Every step below uses your results from the previous one.',`<button class="p" onclick="go('${next[1]}')">${next[0]} →</button>`)+
`<div class="grid g4"><div class="card"><div class="big">${c?c.i+' '+c.n:'Not chosen'}</div><span class="mut sm">Career goal</span></div><div class="card"><div class="big">${a==null?'–':a+'%'}</div><span class="mut sm">Latest skill average</span></div><div class="card"><div class="big">${planPct(u)}%</div><span class="mut sm">Roadmap progress</span></div><div class="card"><div class="big">${ready(u)}%</div><span class="mut sm">Job readiness</span>${bar(ready(u))}</div></div>
<div class="grid g2"><div class="card"><h3>Journey</h3>${[['Profile completed',!!(u.prof.uni&&u.prof.dept)],['Career Discovery',!!u.discoveryResult],['Goal selected',!!u.goal],['Assessment taken',u.att.length>0],['Learning started',planPct(u)>0],['Job saved/applied',Object.keys(u.apps).length>0]].map(x=>`<div class="row" style="padding:5px 0"><span>${x[0]}</span><span class="pill ${x[1]?'ok':''}">${x[1]?'Done':'Next'}</span></div>`).join('')}</div>
<div class="card"><h3>Top job matches</h3>${jobs.length?jobs.map(x=>`<div class="row" style="padding:6px 0"><span>${x.j.t}</span><span class="pill ok">${x.m}%</span></div>`).join('')+'<button class="l" onclick="go(\'jobs\')">See all jobs</button>':'<span class="mut">Choose a goal to see matches.</span>'}</div></div>
<div class="grid g2"><div class="card"><h3>Skill gaps</h3>${a==null?'<span class="mut">Take an assessment to see gaps.</span>':skillsOf(u.goal).filter(s=>(u.scores[s]??0)<70).map(s=>`<span class="tag">${s} ${u.scores[s]??0}%</span>`).join('')||'No major gaps 🎉'}</div><div class="card"><h3>Applications</h3>${Object.keys(u.apps).length?ST.map(s=>[s,Object.values(u.apps).filter(x=>x==s).length]).filter(x=>x[1]).map(x=>`<span class="pill">${x[0]}: ${x[1]}</span> `).join(''):'<span class="mut">None yet.</span>'}</div></div>`},
profile(u){const p=u.prof;return head('PROFILE','Student profile','Your skills here also nudge career matching.')+`<div class="card" style="max-width:640px"><div class="f"><label>Full name</label><input id="pn" value="${E(u.name)}"></div><div class="f"><label>Email</label><input value="${E(u.email)}" disabled></div><div class="f"><label>University</label><input id="pu" value="${E(p.uni)}"></div><div class="f"><label>Department</label><input id="pd" value="${E(p.dept)}"></div><div class="f"><label>Academic year</label><select id="py">${['','1st','2nd','3rd','4th','Graduate'].map(y=>`<option ${p.year==y?'selected':''}>${y}</option>`).join('')}</select></div><div class="f"><label>Education / notes</label><input id="pe" value="${E(p.edu)}"></div><div class="f"><label>Existing skills (comma separated)</label><input id="ps" placeholder="e.g. HTML, Excel, Figma Prototyping" value="${E(p.skills)}"></div><button class="p" onclick="saveProf()">Save profile</button></div>`},
disc(u){
  const form = getDiscoveryForm(u);
  const field = DISCOVERY_DATA.fields[form.academicField];

  // Show the saved Career Discovery result.
  if (u.discoveryStep === 2 && u.discoveryResult) {
    const result = u.discoveryResult;
    const top = result.scores[0];
    const topCareer = top ? findDiscoveryCareer(top.careerId) : null;
    return head('CAREER DISCOVERY','Your career interest result','Your answers have been checked and saved.') +
      `<div class="note"><b>Selected field:</b> ${E(result.academicField)}<br><b>Top career interest:</b> ${E(result.topCareer)}</div>` +
      `<div class="card"><div class="eb">CAREER INTEREST SUMMARY</div><h2>${E(result.topCareer)}</h2><p class="mut">${E(result.summary)}</p><span class="pill ok">Top score: ${top ? top.matchScore : 0}%</span></div>` +
      (topCareer ? `<div class="card" style="margin-top:15px"><h3>About this career</h3><p class="mut">${E(topCareer.description)}</p><p><b>Education:</b> ${E(topCareer.education || 'See the relevant university requirements.')}</p><p><b>Main responsibilities:</b> ${E(topCareer.responsibilities || '')}</p><p><b>Required skills:</b> ${E((topCareer.requiredSkills || []).join(', '))}</p><p><b>Career opportunities:</b> ${E(topCareer.opportunities || '')}</p></div>` : '') +
      `<div class="card" style="margin-top:15px"><h3>Career interest scores (5 equal questions)</h3>${result.scores.map(item => `<div style="margin:14px 0"><div class="row"><b>${E(item.careerName)}</b><b>${item.matchScore}%</b></div>${bar(item.matchScore)}</div>`).join('')}</div>` +
      `<div class="row" style="margin-top:15px"><button class="l" onclick="resetDiscovery()">Try again</button><button class="p" onclick="go('recs')">View Career Recommendations →</button></div>`;
  }

  // Step 2: show the questions for the selected academic field.
  if (u.discoveryStep === 1 && field) {
    const index = u.discoveryQuestionIndex || 0;
    const question = field.questions[index];
    return head('CAREER DISCOVERY','Career interest questions','Choose the answer that is closest to your interest.') +
      `<div class="card" style="max-width:720px"><div class="row"><span class="pill">Question ${index + 2} of 6</span><span class="pill">${E(question.category || 'Career Interest')}</span></div>${bar((index + 2) / 6 * 100)}<h2 style="margin-top:18px">${E(question.question)}</h2>` +
      question.options.map(option => `<button class="ch ${form.answers[index] === option.careerId ? 'sel' : ''}" onclick="chooseDiscoveryAnswer(${index},'${option.careerId}')">${E(option.text)}</button>`).join('') +
      `<div class="row" style="margin-top:15px"><button class="l" onclick="${index === 0 ? "U().discoveryStep=0;save();go('disc')" : 'moveDiscoveryQuestion(-1)'}">Back</button>` +
      (index < field.questions.length - 1
        ? `<button class="p" ${form.answers[index] ? '' : 'disabled'} onclick="moveDiscoveryQuestion(1)">Next</button>`
        : `<button class="p" ${form.answers[index] ? '' : 'disabled'} onclick="submitDiscovery()">${u.discoverySaving ? 'Saving...' : 'See my result'}</button>`) +
      `</div></div>`;
  }

  // Step 1: collect the student's academic background, interests and skills.
  const selectedField = form.academicField;
  const options = selectedField ? DISCOVERY_DATA.fields[selectedField] : null;
  const checkList = (title, key, values) => `<div class="f"><b>${title}</b><div class="grid g2" style="margin:0">${values.map(value => `<label class="card" style="display:flex;gap:9px;align-items:center;padding:10px"><input type="checkbox" style="width:auto" value="${E(value)}" ${form[key].includes(value) ? 'checked' : ''} onchange="toggleDiscoveryItem('${key}',this.value,this.checked)"><span>${E(value)}</span></label>`).join('')}</div></div>`;
  return head('CAREER DISCOVERY','Let’s explore your interests','First, tell us about your study background and skills.') +
    `<div class="card" style="max-width:850px"><div class="row"><span class="pill">Step 1 of 6</span><span class="mut sm">Choose your academic field, then answer five career questions.</span></div>${bar(1 / 6 * 100)}<div class="f"><label>Academic Field</label><select onchange="changeDiscoveryField(this.value)"><option value="">Select your field</option>${Object.keys(DISCOVERY_DATA.fields).map(name => `<option value="${E(name)}" ${selectedField === name ? 'selected' : ''}>${E(name)}</option>`).join('')}</select></div>` +
    `<div class="f"><label>Education Level</label><select onchange="updateDiscoveryField('educationLevel',this.value)"><option value="">Select education level</option>${DISCOVERY_DATA.educationLevels.map(level => `<option value="${E(level)}" ${form.educationLevel === level ? 'selected' : ''}>${E(level)}</option>`).join('')}</select></div>` +
    `<div class="f"><label>Academic Background</label><input value="${E(form.academicBackground)}" placeholder="Example: HSC Science, Diploma in Civil Engineering" onchange="updateDiscoveryField('academicBackground',this.value)"></div>` +
    (options ? checkList('Personal Interests','interests',options.careers.flatMap(career => career.interests).filter((value,index,array) => array.indexOf(value) === index)) : '<div class="note">Select an academic field to see the interest options.</div>') +
    (options ? checkList('Current Skills','skills',options.careers.flatMap(career => career.skills).filter((value,index,array) => array.indexOf(value) === index)) : '') +
    `<div class="note">Choose at least one interest and one skill. Then answer a few simple questions.</div><button class="p" onclick="beginDiscoveryQuestions()">Continue to Questions →</button></div>`;
},
recs(u){
  const discovery = u.discoveryResult;
  if (!discovery) return `<div class="card">Complete Career Discovery first.<br><br><button class="p" onclick="go('disc')">Start Career Discovery</button></div>`;

  if (u.recommendationsLoading) {
    return head('CAREER RECOMMENDATION','Finding suitable careers','Checking your interests, skills and answers.') +
      `<div class="card">Please wait. The system is preparing your career recommendations...</div>`;
  }

  if (u.recommendationsFailed) {
    return head('CAREER RECOMMENDATION','Could not load recommendations','Please check that the server and MySQL are running.') +
      `<div class="card"><p>${E(u.recommendationsError || 'Something went wrong.')}</p><button class="p" onclick="retryCareerRecommendations()">Try Again</button></div>`;
  }

  const result = u.careerRecommendations;
  if (!result) {
    return head('CAREER RECOMMENDATION','Career options in your selected field','Recommendations will be based on your Career Discovery result.') +
      `<div class="card">Click below to find suitable careers.<br><br><button class="p" onclick="loadCareerRecommendations()">Find Career Recommendations</button></div>`;
  }

  return head('CAREER RECOMMENDATION','Recommended careers','These results are based on your interests, skills and Career Discovery answers.') +
    `<div class="note"><b>Rule-Based Matching:</b> The system compares your answers, interests and skills with careers in your selected field. Each match gives one point.</div>` +
    `<div class="card"><b>Selected Academic Field:</b> ${E(result.academicField)}<br><b>Summary:</b> ${E(result.summary)}</div>` +
    `<div class="grid g2">${result.recommendations.map((career,index) => `<div class="card">
      <div class="row"><span style="font-size:26px">${E(career.icon || '🎓')}</span><span class="pill ${index===0?'ok':''}">${career.matchScore}% match</span></div>
      <h3>${E(career.careerName)}</h3>
      <p class="sm mut">${E(career.description)}</p>
      <div class="row"><b class="sm">Matching score</b><b>${career.matchScore}%</b></div>${bar(career.matchScore)}
      <p class="sm"><b>Matching answers:</b> ${career.answerMatches} of 5</p>
      <p class="sm"><b>Matching interests:</b> ${career.matchedInterests.length ? career.matchedInterests.map(E).join(', ') : 'No direct match'}</p>
      <p class="sm"><b>Matching skills:</b> ${career.matchedSkills.length ? career.matchedSkills.map(E).join(', ') : 'No direct match'}</p>
      <p class="sm"><b>Required skills:</b> ${career.requiredSkills.map(E).join(', ')}</p>
      <p class="sm"><b>Education:</b> ${E(career.education || 'Check the education requirements for this career.')}</p>
      <p class="sm"><b>Main work:</b> ${E(career.responsibilities || '')}</p>
      <p class="sm"><b>Opportunities:</b> ${E(career.opportunities || '')}</p>
    </div>`).join('')}</div>`;
},
goal(u){return head('CAREER GOAL','My career goal','You decide. You can change it any time.')+(u.goal?`<div class="card"><span class="pill ok">Selected</span><h2>${CAR[u.goal].i} ${CAR[u.goal].n}</h2><p class="mut">${CAR[u.goal].d}</p><p><b>Required skills:</b> ${skillsOf(u.goal).join(', ')}</p></div>`:'')+`<div class="grid g4">${(u.rank||Object.keys(CAR).map(k=>({k,pct:0}))).map(r=>`<button class="l" onclick="pick('${r.k}')">${CAR[r.k].i}<br><b>${CAR[r.k].n}</b>${r.pct?`<br><span class="sm mut">${r.pct}% match</span>`:''}</button>`).join('')}</div>`},
test(u){
  const result = u.discoveryResult;
  if (!result) return `<div class="card">Complete Career Discovery first to see sample skill questions.<br><br><button class="p" onclick="go('disc')">Start Career Discovery</button></div>`;
  const career = findDiscoveryCareer(result.scores[0].careerId);
  return head('SKILL ASSESSMENT','Sample skill questions',career.name) +
    `<div class="note"><b>Sample data only:</b> This page is for the project prototype. Answers are not checked and no real score is calculated.</div>` +
    `<div class="card"><h3>${career.icon} ${E(career.name)}</h3><p class="sm mut">Example skills: ${career.requiredSkills.map(E).join(', ')}</p></div>` +
    career.sampleQuestions.map((question,index) => `<div class="card" style="margin-top:12px"><span class="pill">Sample Question ${index + 1} · ${E(question.skill)}</span><h3 style="margin-top:10px">${E(question.question)}</h3>${question.options.map(option => `<div class="ch" style="cursor:default">${E(option)}</div>`).join('')}</div>`).join('') +
    `<div class="note">The real Skill Assessment feature is not connected to a backend in this project version.</div>`;
},
res(u){
  const result = u.discoveryResult;
  if (!result) return `<div class="card">Sample results will be shown after Career Discovery.<br><br><button class="p" onclick="go('disc')">Start Career Discovery</button></div>`;
  const career = findDiscoveryCareer(result.scores[0].careerId);
  return head('ASSESSMENT RESULTS','Sample assessment result',career.name) +
    `<div class="note"><b>Sample data only:</b> These example scores are not calculated from student answers.</div>` +
    `<div class="grid g3"><div class="card"><div class="big">70%</div>Sample total score</div><div class="card"><div class="big">2</div>Sample correct answers</div><div class="card"><div class="big">1</div>Sample incorrect answer</div></div>` +
    `<div class="card"><h3>Sample skill scores</h3>${career.sampleScores.map(item => `<div style="margin:14px 0"><div class="row"><b>${E(item.skill)}</b><b>${item.score}%</b></div>${bar(item.score)}</div>`).join('')}</div>`;
},
gap(u){
  const result = u.discoveryResult;
  if (!result) return `<div class="card">Sample skill gap will be shown after Career Discovery.<br><br><button class="p" onclick="go('disc')">Start Career Discovery</button></div>`;
  const career = findDiscoveryCareer(result.scores[0].careerId);
  return head('SKILL GAP ANALYSIS','Sample skill gap report',career.name) +
    `<div class="note"><b>Sample data only:</b> This report is an example. It does not use real Skill Assessment scores.</div>` +
    `<div class="card sc"><table><tr><th>Skill</th><th>Current Level</th><th>Required Level</th><th>Status</th></tr>${career.sampleGaps.map(item => `<tr><td>${E(item.skill)}</td><td>${item.current}%</td><td>${item.required}%</td><td><span class="pill ${item.current >= item.required ? 'ok' : 'wn'}">${item.current >= item.required ? 'Good' : 'Needs improvement'}</span></td></tr>`).join('')}</table></div>` +
    `<div class="card" style="margin-top:12px"><h3>Improvement Suggestions</h3><ul>${career.sampleGaps.filter(item => item.current < item.required).map(item => `<li>Practise and improve ${E(item.skill)}.</li>`).join('')}</ul></div>`;
},
plan(u){const n=need(u,'Choose a goal first.');if(n)return n;if(!u.att.length)return noAtt(u);const ss=skillsOf(u.goal).sort((a,b)=>(u.scores[a]??0)-(u.scores[b]??0));
return head('LEARNING ROADMAP','Roadmap for '+CAR[u.goal].n,'Ordered from your weakest skill. Rule-based from your latest scores.',`<span class="pill ok">${planPct(u)}% done</span>`)+ss.map(s=>`<div class="card" style="margin:12px 0"><div class="row"><h3>${s}</h3><span class="pill ${(u.scores[s]??0)>=70?'ok':'wn'}">Now ${u.scores[s]??0}%</span></div><p class="sm mut">Resources: ${CAR[u.goal].res}</p>${acts(s).map((a,j)=>`<label style="display:flex;gap:8px;padding:4px 0"><input type="checkbox" style="width:auto" ${u.learn[s+'|'+j]?'checked':''} onchange="tog('${s}',${j})"> ${a}</label>`).join('')}</div>`).join('')+`<button class="p" onclick="go('test')">Take reassessment</button>`},
prog(u){const n=need(u,'Choose a goal first.');if(n)return n;return head('PROGRESS','Progress tracking','')+`<div class="grid g3"><div class="card"><div class="big">${ready(u)}%</div>Job readiness (70% skills + 30% roadmap)${bar(ready(u))}</div><div class="card"><div class="big">${planPct(u)}%</div>Activities completed</div><div class="card"><div class="big">${u.att.length}</div>Assessments taken</div></div>
<div class="grid g2"><div class="card"><h3>Score history</h3>${u.att.length?chart(u.att):'<span class="mut">No attempts yet.</span>'}</div><div class="card"><h3>Current skill levels</h3>${skillsOf(u.goal).map(s=>`<div style="margin:8px 0"><div class="row"><b>${s}</b><span>${u.scores[s]??'–'}${u.scores[s]!=null?'%':''}</span></div>${bar(u.scores[s])}</div>`).join('')}</div></div>
<div class="card sc"><h3>Reassessment history</h3><table><tr><th>#</th><th>Date</th><th>Goal</th><th>Score</th><th>Skills</th></tr>${u.att.map((a,i)=>`<tr><td>${i+1}</td><td>${new Date(a.t).toLocaleDateString()}</td><td>${CAR[a.goal].n}</td><td>${a.total}%</td><td>${Object.entries(a.sk).map(e=>e[0]+' '+e[1]+'%').join(' · ')}</td></tr>`).join('')||'<tr><td colspan=5 class="mut">None yet</td></tr>'}</table></div><button class="p" onclick="go('test')">Reassess</button>`},
jobs(u){const f=PG.f||(PG.f={q:'',k:'',l:'',t:''});const list=JOBS.filter(j=>(j.t+' '+j.sk.join(' ')).toLowerCase().includes(f.q.toLowerCase())&&(!f.k||j.k==f.k)&&(!f.l||j.loc==f.l)&&(!f.t||j.type==f.t)).map(j=>({j,...jobMatch(u,j)})).sort((a,b)=>(b.j.k==u.goal)-(a.j.k==u.goal)||b.m-a.m);
const opt=(a,v)=>`<option value="">All</option>`+a.map(x=>`<option value="${x[0]}" ${v==x[0]?'selected':''}>${x[1]}</option>`).join('');
return head('JOBS','Job search & recommendations','Sorted by your goal, then skill match.')+`<div class="note"><b>Sample data:</b> these are labelled sample listings for demonstration, not real vacancies, and have no live application link.</div><div class="card"><div class="grid g4" style="margin:0"><input placeholder="Search title or skill" value="${E(f.q)}" oninput="PG.f.q=this.value;jobList()"><select onchange="PG.f.k=this.value;jobList()">${opt(Object.keys(CAR).map(k=>[k,CAR[k].n]),f.k)}</select><select onchange="PG.f.l=this.value;jobList()">${opt([...new Set(JOBS.map(j=>j.loc))].map(x=>[x,x]),f.l)}</select><select onchange="PG.f.t=this.value;jobList()">${opt([...new Set(JOBS.map(j=>j.type))].map(x=>[x,x]),f.t)}</select></div></div><div class="grid g2" id="jl">${list.map(x=>jobCard(x,u)).join('')||'<div class="card">No jobs match.</div>'}</div>`},
apps(u){const l=JOBS.filter(j=>u.apps[j.id]);return head('SAVED & APPLICATIONS','Saved jobs & application tracker','Change status as you progress.')+(l.length?`<div class="card sc"><table><tr><th>Job</th><th>Match</th><th>Status</th><th></th></tr>${l.map(j=>`<tr><td><b>${j.t}</b><br><span class="sm mut">${j.co} · ${j.loc} · sample</span></td><td>${jobMatch(u,j).m}%</td><td><select onchange="setSt(${j.id},this.value)">${ST.map(s=>`<option ${u.apps[j.id]==s?'selected':''}>${s}</option>`).join('')}</select></td><td><button class="d" onclick="delApp(${j.id})">Remove</button></td></tr>`).join('')}</table></div>`:`<div class="card">Nothing saved yet.<br><br><button class="p" onclick="go('jobs')">Find jobs</button></div>`)},
admin(u){const st=Object.values(DB.users).filter(x=>x.role!='admin');return head('ADMIN','Admin dashboard','Separate role from students. Student data is shown for management.')+`<div class="grid g4"><div class="card"><div class="big">${st.length}</div>Students</div><div class="card"><div class="big">${Object.keys(CAR).length}</div>Careers</div><div class="card"><div class="big">${Object.values(CAR).reduce((a,c)=>a+Object.values(c.sk).reduce((x,y)=>x+y.length,0),0)}</div>Questions</div><div class="card"><div class="big">${JOBS.length}</div>Sample jobs</div></div>
<div class="card sc"><h3>Student accounts</h3><table><tr><th>Name</th><th>Email</th><th>Goal</th><th>Attempts</th><th></th></tr>${st.map(s=>`<tr><td>${E(s.name)}</td><td>${E(s.email)}</td><td>${s.goal?CAR[s.goal].n:'–'}</td><td>${s.att.length}</td><td><button class="d" onclick="delUser('${E(s.email)}')">Delete</button></td></tr>`).join('')||'<tr><td colspan=5 class="mut">No students</td></tr>'}</table></div>
<div class="card sc"><h3>Careers & required skills (read-only in this prototype)</h3><table>${Object.values(CAR).map(c=>`<tr><td><b>${c.n}</b></td><td>${Object.entries(c.sk).map(e=>e[0]+' ('+e[1].length+' Qs)').join(', ')}</td></tr>`).join('')}</table></div>`}};
function jobCard(x,u){const j=x.j,s=u.apps[j.id];return`<div class="card"><div class="row"><h3>${j.t}</h3><span class="pill ok">${x.m}% match</span></div><p class="sm mut">${j.co} · ${j.loc} · ${j.type} · Exp: ${j.exp} · <b>Sample listing</b></p><p class="sm">${CAR[j.k].n} role. ${x.why}</p><div>${j.sk.map(k=>`<span class="tag">${k}</span>`).join('')}</div><div class="row" style="margin-top:10px"><span class="sm mut">${s?'Status: '+s:''}</span><button class="${s?'l':'p'}" onclick="setSt(${j.id},'${s||'Saved'}',${!s})">${s?'Saved ✓':'Save job'}</button></div></div>`}
function jobList(){const u=U(),f=PG.f;const list=JOBS.filter(j=>(j.t+' '+j.sk.join(' ')).toLowerCase().includes(f.q.toLowerCase())&&(!f.k||j.k==f.k)&&(!f.l||j.loc==f.l)&&(!f.t||j.type==f.t)).map(j=>({j,...jobMatch(u,j)})).sort((a,b)=>(b.j.k==u.goal)-(a.j.k==u.goal)||b.m-a.m);$('jl').innerHTML=list.map(x=>jobCard(x,u)).join('')||'<div class="card">No jobs match.</div>'}
function nextQ(){const u=U();if(u.dq==DQ.length-1){u.dq=DQ.length;u.rank=rank(u);u.cmp=u.rank.slice(0,2).map(r=>r.k);save();go('recs')}else{u.dq++;save();go('disc')}}
function nextT(){const u=U(),T=u.test;T.ans[T.i]=T.sel;T.sel=null;if(T.i==T.qs.length-1)finishTest();else{T.i++;save();go('test')}}
function saveProf(){const u=U();u.name=pn.value.trim()||u.name;Object.assign(u.prof,{uni:pu.value,dept:pd.value,year:py.value,edu:pe.value,skills:ps.value});if(u.rank&&u.dq>=DQ.length)u.rank=rank(u);who.textContent=sn.textContent=u.name;save();toast('Profile saved')}
function tog(s,j){const u=U(),k=s+'|'+j;u.learn[k]=!u.learn[k];save();const y=scrollY;go('plan');scrollTo(0,y)}
function setSt(id,s,first){const u=U();u.apps[id]=s;save();toast(first?'Job saved':'Status: '+s);go(U().page)}
function delApp(id){delete U().apps[id];save();go('apps')}
function delUser(e){if(confirm('Delete '+e+'?')){delete DB.users[e];save();go('admin')}}
if(DB.ses&&DB.users[DB.ses])enter();
