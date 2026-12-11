const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dk=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const addD=(k,n)=>{const d=new Date(k+'T00:00');d.setDate(d.getDate()+n);return dk(d);};
const ru=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const OR='#ff6a2b',GR='#34d399',SL='#6b7a8d',PC={Chakri:'#ff6a2b',Hanish:'#60a5fa',Counter:'#94a3b8'},XC=['#a78bfa','#f472b6','#fbbf24','#2dd4bf'];
const S={days:[],exps:[],cnt:null,fromCache:false},CH={};let RG='today',CF='',CT='',auth,db,unsubs=[],cunsub=null,LF=null,LT=null,onData=()=>{},READS=0;
try{RG=sessionStorage.getItem('hzrg')||'today';CF=sessionStorage.getItem('hzcf')||'';CT=sessionStorage.getItem('hzct')||'';}catch(e){}
function rng(){const t=dk();if(RG==='today')return[t,t];if(RG==='7d')return[addD(t,-6),t];if(RG==='30d')return[addD(t,-29),t];
  let f=CF||t,e=CT||f;if(e<f)[f,e]=[e,f];if(addD(f,365)<e)f=addD(e,-365);return[f,e];}
function keys(){const[f,t]=rng(),o=[];for(let k=f;k<=t;k=addD(k,1))o.push(k);return o;}
const Z=()=>({s:0,c:0,u:0,p:0,n:0,x:0,ex:[],it:[],hr:Array(24).fill(0)});
function agg(){const[f,t]=rng(),D={},g=k=>D[k]||(D[k]=Z());
  S.days.filter(d=>d.date>=f&&d.date<=t).forEach(d=>Object.assign(g(d.date),{s:d.sales||0,c:d.cash||0,u:d.upi||0,p:d.personal||0,n:d.orders||0,it:d.items||[],hr:d.hours||Array(24).fill(0)}));
  S.exps.filter(e=>e.date>=f&&e.date<=t).forEach(e=>{const x=g(e.date);x.x+=e.amount;x.ex.push(e);});return D;}
function markRg(){document.querySelectorAll('#rg button').forEach(b=>b.classList.toggle('on',b.dataset.r===RG));}
function listen(){unsubs.forEach(f=>f());unsubs=[];const[f,t]=rng();LF=f;LT=t;
  const q=c=>db.collection(c).where('date','>=',f).where('date','<=',t),rd=s=>{READS+=s.docChanges().length;S.fromCache=s.metadata.fromCache;};
  unsubs.push(q('days').onSnapshot(s=>{rd(s);S.days=s.docs.map(d=>d.data());onData();}));
  unsubs.push(q('expenses').onSnapshot(s=>{rd(s);S.exps=s.docs.map(d=>({id:d.id,...d.data()}));onData();}));}
function ensure(){const[f,t]=rng();if(!LF||f<LF||t>LT)listen();else onData();}
function save(){try{sessionStorage.setItem('hzrg',RG);sessionStorage.setItem('hzcf',CF);sessionStorage.setItem('hzct',CT);}catch(e){}}
function setRange(r){RG=r;save();markRg();ensure();}
function setCal(f,t){RG='cal';CF=f;CT=t||f;save();markRg();ensure();}
const toEmail=u=>u.includes('@')?u:u+'@'+(window.USER_DOMAIN||'hz.app');
function boot(cb){onData=cb;
  if(!window.FIREBASE_CONFIG||FIREBASE_CONFIG.apiKey==='PASTE'){$('setup').hidden=false;return;}
  firebase.initializeApp(FIREBASE_CONFIG);auth=firebase.auth();db=firebase.firestore();
  try{db.enablePersistence({synchronizeTabs:true}).catch(()=>{});}catch(e){}
  auth.onAuthStateChanged(u=>{unsubs.forEach(f=>f());unsubs=[];if(cunsub)cunsub();cunsub=null;LF=null;
    const ok=!!u&&ADMIN_EMAILS.map(e=>e.toLowerCase()).includes((u.email||'').toLowerCase());
    $('login').hidden=!!u;$('app').hidden=!ok;$('deny').hidden=!(u&&!ok);if(!ok)return;$('who').textContent=(u.email||'').split('@')[0];
    cunsub=db.collection('counter').doc('now').onSnapshot(s=>{READS++;S.cnt=s.exists?s.data():null;onData();});ensure();});
  $('rg').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.r==='cal')openCal();else setRange(b.dataset.r);};markRg();
  addEventListener('online',onData);addEventListener('offline',onData);
  if('serviceWorker' in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});}
function login(){$('err').textContent='';auth.signInWithEmailAndPassword(toEmail($('em').value.trim().toLowerCase()),$('pw').value.trim().toLowerCase()).catch(()=>$('err').textContent='Wrong username or password');}
const AX={grid:{color:'rgba(255,255,255,.05)',drawTicks:false},border:{display:false}},NG={grid:{display:false},border:{display:false}};
const Y=f=>({...AX,beginAtZero:true,ticks:{maxTicksLimit:5,callback:f||(v=>'₹'+v)}}),TT={callbacks:{label:c=>' '+(c.dataset.label?c.dataset.label+': ':'')+ru(c.raw)}};
if(window.Chart){try{const d=Chart.defaults;d.font.family='Inter,system-ui,sans-serif';d.font.size=11;d.color='#8b919b';
  Object.assign(d.plugins.tooltip,{backgroundColor:'#0c0d0f',borderColor:'#2b2f35',borderWidth:1,padding:10,cornerRadius:8,titleColor:'#e8eaed',bodyColor:'#c4c9d1',usePointStyle:true,boxPadding:4});
  Object.assign(d.plugins.legend.labels,{usePointStyle:true,boxWidth:7,boxHeight:7});}catch(e){}}
function chart(id,type,data,opt){if(!window.Chart)return;if(CH[id])CH[id].destroy();CH[id]=new Chart($(id),{type,data,options:Object.assign({maintainAspectRatio:false,interaction:{mode:'index',intersect:false}},opt)});}
const pcol=n=>PC[n]||XC[[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%XC.length];
const dl=k=>new Date(k+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'}),dlong=k=>new Date(k+'T00:00').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});
