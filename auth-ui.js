(() => {
 const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n};
 const overlay=make('div','auth-overlay');overlay.hidden=true;
 const form=make('form','auth-card');form.setAttribute('aria-label','تسجيل الدخول');
 const heading=make('h1','','تسجيل الدخول');
 const desc=make('p','','مساحة إدارة الصيدلية');
 const user=make('input');user.name='username';user.autocomplete='username';user.required=true;user.maxLength=80;
 const pass=make('input');pass.name='password';pass.type='password';pass.autocomplete='current-password';pass.required=true;pass.maxLength=256;
 const label=(text,input)=>{const l=make('label','',text);l.append(input);return l};
 const submit=make('button','primary','دخول');submit.type='submit';
 const status=make('p','auth-status');status.setAttribute('role','status');
 const hint=make('p','auth-hint');hint.hidden=true;
 form.append(heading,desc,label('اسم المستخدم',user),label('كلمة المرور',pass),submit,status,hint);
 overlay.append(form);document.body.append(overlay);
 const logout=make('button','auth-logout','تسجيل الخروج');logout.type='button';logout.hidden=true;
 document.querySelector('.topmeta')?.append(logout);
 let demoAccounts=false;
 function lock(message=''){
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  window.pharmacySession={enabled:true,user:null};
  state={};cart.clear();heldCarts=[];
  overlay.hidden=false;status.textContent=message;pass.value='';
  hint.hidden=!demoAccounts;
  if(demoAccounts)hint.textContent='للتجربة فقط: demo-manager / DemoManager!2026 أو demo-cashier / DemoCashier!2026';
  document.querySelector('.app').inert=true;user.focus();
 }
 async function activate(session){
  window.pharmacySession=session;overlay.hidden=true;document.querySelector('.app').inert=false;
  logout.hidden=!session.enabled;pass.value='';
  if(session.enabled)heldCarts=[];
  if(session.user.role==='cashier'){
   document.querySelectorAll('.nav').forEach(n=>n.hidden=n.dataset.target!=='pos');
   document.querySelectorAll('.nav-group,.side-bottom,.cmdk-trigger').forEach(n=>n.hidden=true);
   document.getElementById('branchSelect').hidden=true;
   document.querySelectorAll('[onclick="holdCurrentCart()"]').forEach(n=>n.hidden=true);
   goPage('pos');
  }
  await load();
  if(session.user.role==='manager'){
   fetch('/api/ai-status',{cache:'no-store'}).then(r=>r.json()).then(s=>{const n=document.getElementById('modelStatus');if(n)n.textContent=s.online?'النموذج المحلي متصل':s.configured?'النموذج المحلي غير متصل · الوظائف التشغيلية متاحة':'المساعد التشغيلي يعمل · النموذج المحلي غير مهيأ'}).catch(()=>{});
  }
 }
 form.addEventListener('submit',async e=>{
  e.preventDefault();submit.disabled=true;status.textContent='جارٍ تسجيل الدخول…';
  try{
   const r=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:user.value,password:pass.value})});
   const data=await r.json();if(!r.ok)throw Error(data.error||'تعذر تسجيل الدخول');
   await activate({enabled:true,user:data.user});
  }catch(e){status.textContent=e.message}finally{submit.disabled=false}
 });
 logout.addEventListener('click',async()=>{
  try{const r=await fetch('/api/logout',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});if(!r.ok)throw Error('تعذر تسجيل الخروج');location.reload()}catch(e){if(typeof msg==='function')msg(e.message,'error')}
 });
 window.addEventListener('pharmacy-session-expired',()=>{if(overlay.hidden)lock('انتهت الجلسة. سجّل الدخول مجددًا.')});
 fetch('/api/session',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(s=>{
  demoAccounts=!!s.demoAccounts;
  if(s.user)return activate(s);
  lock();
 }).catch(()=>lock('تعذر الاتصال بالخادم. حدّث الصفحة للمحاولة مجددًا.'));
})();
