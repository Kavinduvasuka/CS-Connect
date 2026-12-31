import './cs-validation109.js';
import { captchaToken } from './cs-turnstile.js?v=visible-challenge-20261216';
import { showRegistrationSuccess } from './cs-modern-ui.js';
import { mountArtwork } from './artwork72.js?v=assigned-designer-name-20261231';
import { addV51 } from './v51.js';
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.95.3/+esm';
// Remember-me authentication: sessionStorage by default, localStorage for an explicit 15-day choice.
const AUTH_STORAGE_KEY115='cs-live-auth-v1';
const AUTH_STORAGE_KEYS115=[AUTH_STORAGE_KEY115,AUTH_STORAGE_KEY115+'-code-verifier',AUTH_STORAGE_KEY115+'-user'];
const REMEMBER_KEY115='cs-remember-device-v1';
const REMEMBER_UNTIL115='cs-remember-until-v1';
const REMEMBER_DURATION115=15*24*60*60*1000;
let rememberSession115=false;
try{
 const expiry=Number(localStorage.getItem(REMEMBER_UNTIL115)||0);
 rememberSession115=localStorage.getItem(REMEMBER_KEY115)==='1'&&expiry>Date.now();
 if(!rememberSession115){
  for(const k of AUTH_STORAGE_KEYS115)localStorage.removeItem(k);
  localStorage.removeItem(REMEMBER_KEY115);
  localStorage.removeItem(REMEMBER_UNTIL115);
 }else{
  for(const k of AUTH_STORAGE_KEYS115)sessionStorage.removeItem(k);
 }
}catch(_){rememberSession115=false}
const authStorage115={
 getItem(key){return (rememberSession115?localStorage:sessionStorage).getItem(key)},
 setItem(key,value){(rememberSession115?localStorage:sessionStorage).setItem(key,value)},
 removeItem(key){(rememberSession115?localStorage:sessionStorage).removeItem(key)}
};
const db=createClient(CSConfig.url,CSConfig.key,{auth:{storageKey:AUTH_STORAGE_KEY115,storage:authStorage115}});
const IDLE113=15*60*1000,ACTIVITY113='cs-last-activity113';
let idleSigningOut113=false;
function clearAuthPersistence115(){
 rememberSession115=false;
 for(const k of AUTH_STORAGE_KEYS115){try{localStorage.removeItem(k)}catch(_){}try{sessionStorage.removeItem(k)}catch(_){}}
 try{localStorage.removeItem(REMEMBER_KEY115);localStorage.removeItem(REMEMBER_UNTIL115)}catch(_){}
 sessionStorage.removeItem(ACTIVITY113);
}
function setAuthPersistence115(remember){
 rememberSession115=Boolean(remember);
 for(const k of AUTH_STORAGE_KEYS115){try{localStorage.removeItem(k)}catch(_){}try{sessionStorage.removeItem(k)}catch(_){}}
 sessionStorage.removeItem(ACTIVITY113);
 if(rememberSession115){
  localStorage.setItem(REMEMBER_KEY115,'1');
  localStorage.setItem(REMEMBER_UNTIL115,String(Date.now()+REMEMBER_DURATION115));
 }else{
  localStorage.removeItem(REMEMBER_KEY115);
  localStorage.removeItem(REMEMBER_UNTIL115);
 }
}
function touch113(){if(rememberSession115)return;const now=Date.now(),last=Number(sessionStorage.getItem(ACTIVITY113)||0);if(last&&now-last>=IDLE113){void checkIdle113();return}if(now-last>1000)sessionStorage.setItem(ACTIVITY113,String(now))}
async function checkIdle113(){
 if(idleSigningOut113||rememberSession115)return;
 const last=Number(sessionStorage.getItem(ACTIVITY113)||0);
 if(!last||Date.now()-last<IDLE113)return;
 idleSigningOut113=true;
 try{await db.auth.signOut({scope:'local'})}catch(_){}finally{
  clearAuthPersistence115();
  go('login.html?idle=1');
 }
}
async function checkRememberExpiry115(){
 if(!rememberSession115||idleSigningOut113)return false;
 const expiry=Number(localStorage.getItem(REMEMBER_UNTIL115)||0);
 if(expiry>Date.now())return false;
 idleSigningOut113=true;
 try{await db.auth.signOut({scope:'local'})}catch(_){}finally{
  clearAuthPersistence115();
  go('login.html?expired=1');
 }
 return true;
}
async function checkSessionLimits115(){
 if(rememberSession115)return checkRememberExpiry115();
 await checkIdle113();
 return idleSigningOut113;
}
db.auth.onAuthStateChange((event,session)=>{
 if(event==='SIGNED_OUT')clearAuthPersistence115();
 else if(!rememberSession115&&session&&(event==='SIGNED_IN'||event==='INITIAL_SESSION')&&!sessionStorage.getItem(ACTIVITY113))sessionStorage.setItem(ACTIVITY113,String(Date.now()));
});
for(const name of ['pointerdown','keydown','touchstart','scroll'])window.addEventListener(name,()=>{if(!rememberSession115&&authStorage115.getItem(AUTH_STORAGE_KEY115))touch113()},{passive:true});
setInterval(()=>{if(rememberSession115)void checkRememberExpiry115();else if(authStorage115.getItem(AUTH_STORAGE_KEY115))void checkIdle113()},1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&authStorage115.getItem(AUTH_STORAGE_KEY115))void checkSessionLimits115()});
window.addEventListener('pageshow',()=>{if(authStorage115.getItem(AUTH_STORAGE_KEY115))void checkSessionLimits115()});
const root=document.querySelector('#live-root');
const TEMP_ADMIN112='custom_00000000000040008000000000000112';
const roles={'super_admin':'admin/super-admin.html','president':'portals/leadership.html','vice-president':'portals/leadership.html','secretary':'portals/secretary.html','assistant-secretary':'portals/secretary.html','treasurer':'portals/finance.html','assistant-treasurer':'portals/finance.html','marketing':'portals/marketing.html','social-media':'portals/social-media.html','designer':'portals/designer.html','event-head':'portals/event-management.html','public_page_controller':'admin/public-content.html','faculty-reviewer':'portals/lecturer.html','member':'portals/member.html'};
const mode=root.dataset.mode;
const el=(tag,text,parent=root)=>{const n=document.createElement(tag);n.textContent=text||'';parent.append(n);return n};
const btn=(text,fn,parent=root)=>{const n=el('button',text,parent);n.type='button';n.onclick=async()=>{n.disabled=true;try{await fn()}catch(e){status(e.message)}finally{n.disabled=false}};return n};
const status=(s)=>{let n=document.querySelector('#live-status');if(!n){n=document.createElement('p');n.id='live-status';n.setAttribute('role','status');root.before(n)}n.textContent=friendly55(s)};
const cleanRoutes109={'index.html':'./','login.html':'login/','register.html':'register/','forgot-password.html':'forgot-password/','admin/super-admin.html':'admin/','admin/public-content.html':'admin/public-content/','portals/leadership.html':'portal/leadership/','portals/secretary.html':'portal/secretary/','portals/finance.html':'portal/finance/','portals/marketing.html':'portal/marketing/','portals/social-media.html':'portal/social-media/','portals/designer.html':'portal/designer/','portals/event-management.html':'portal/event-management/','portals/lecturer.html':'portal/lecturer/','portals/member.html':'portal/member/'};
const go=path=>{const parts=String(path).match(/^([^?#]*)(.*)$/);location.replace(new URL((cleanRoutes109[parts[1]]||parts[1])+parts[2],document.baseURI))};
async function checked(p){const {data,error}=await p;if(error)throw new Error(error.message);return data}
async function passwordGate(){const {data,error}=await db.auth.getUser();if(error&&error.name!=='AuthSessionMissingError')throw Error('Session verification failed. Check your connection and refresh.');if(data.user?.app_metadata?.cs_temporary_admin){const valid=await checked(db.rpc('cs_temporary_access_valid112'));if(!valid){await db.auth.signOut({scope:'local'});if(mode==='login'){root.replaceChildren();login();status('Temporary Admin access has expired or been revoked.')}else go('login.html?temporary=expired');return false}}if(!data.user?.app_metadata?.cs_must_change_password)return true;root.replaceChildren();el('h2','Change your temporary password');form([['password','New password','password'],['confirm','Confirm password','password']],'Save password',async v=>{if(v.password.length<8||v.password!==v.confirm)throw Error('Use at least 8 characters and matching passwords');const x=await adminInvoke56({body:{action:'complete_password',password:v.password}});if(!x.ok)throw Error(x.error);await db.auth.signOut({scope:'local'});go('login.html')});return false}
async function profile(){const {data,error}=await db.auth.getUser();if(error||!data.user)return null;return await checked(db.from('profiles').select('id,full_name,role,status,university_id').eq('id',data.user.id).single())}
function form(fields,label,fn){const f=el('form','');for(const [name,title,type] of fields){const l=el('label',title,f);const i=el('input','',l);i.name=name;i.type=type||'text';i.required=true;if(type==='password' && mode==='register')i.minLength=8;}const b=el('button',label,f);b.type='submit';f.onsubmit=async e=>{e.preventDefault();b.disabled=true;try{await fn(Object.fromEntries(new FormData(f)))}catch(e){status(e.message)}finally{b.disabled=false}};return f}

// Shared, accessible CS-CONNECT loading screen. No artificial minimum wait.
let csLoadingDepth=0,csLoadingNode=null;
function csLoadingStart(message='Loading your workspace…'){
 csLoadingDepth++;
 if(csLoadingNode){csLoadingNode.querySelector('[data-cs-loading-message]').textContent=message;return}
 if(!document.getElementById('cs-loading-style')){
 const style=document.createElement('style');style.id='cs-loading-style';
 style.textContent=`
 #cs-loading-screen{position:fixed;inset:0;z-index:2147483646;display:grid;place-items:center;background:#050b17;color:#e8f5ff;overflow:hidden;opacity:1;transition:opacity .28s ease;isolation:isolate;font-family:system-ui,sans-serif}
 #cs-loading-screen::before{content:"";position:absolute;inset:-35%;z-index:-2;background:radial-gradient(ellipse at 50% 45%,#163b5c 0,transparent 42%),radial-gradient(ellipse at 25% 70%,#0d425444,transparent 36%);animation:csLoadAura 5s ease-in-out infinite alternate}
 #cs-loading-screen::after{content:"";position:absolute;inset:0;z-index:-1;background-image:linear-gradient(#60c8ff0c 1px,transparent 1px),linear-gradient(90deg,#60c8ff0c 1px,transparent 1px);background-size:44px 44px;mask-image:radial-gradient(ellipse,#000 0,transparent 75%)}
 #cs-loading-screen .cs-load-core{display:flex;flex-direction:column;align-items:center;text-align:center;box-sizing:border-box;padding:28px;width:min(94vw,680px)}
 #cs-loading-screen .cs-load-orbit{width:clamp(135px,18vw,180px);height:clamp(135px,18vw,180px);display:grid;place-items:center;position:relative;margin-bottom:36px}
 #cs-loading-screen .cs-load-orbit::before,#cs-loading-screen .cs-load-orbit::after{content:"";position:absolute;inset:0;border-radius:50%;border:1px solid #62d5ff35;border-top:2px solid #79e6ff;border-right:2px solid #3c8dff;animation:csLoadSpin 1.7s linear infinite;box-shadow:0 0 20px #39c9ff26}
 #cs-loading-screen .cs-load-orbit::after{inset:8px;border-top-color:transparent;border-right-color:#77a9ff99;border-bottom-color:#55e9f8;animation:csLoadSpin 2.5s linear infinite reverse}
 #cs-loading-screen img{width:clamp(80px,11vw,110px);height:clamp(80px,11vw,110px);object-fit:contain;filter:drop-shadow(0 0 18px #47bfff55)}
 #cs-loading-screen .cs-load-brand{font-size:clamp(38px,8vw,76px);font-weight:800;letter-spacing:.04em;color:#f1f8ff;line-height:1.2}
 #cs-loading-screen .cs-load-sub{font-size:clamp(12px,2.3vw,17px);letter-spacing:.18em;text-transform:uppercase;color:#9fbad2;margin:14px 0 32px}
 #cs-loading-screen .cs-load-track{height:5px;background:#9ecbff21;width:min(350px,72vw);overflow:hidden;border-radius:4px}
 #cs-loading-screen .cs-load-track span{display:block;height:100%;width:42%;border-radius:4px;background:linear-gradient(90deg,transparent,#55dfff,#8cb9ff,transparent);animation:csLoadSlide 1.5s ease-in-out infinite}
 #cs-loading-screen .cs-load-message{font-size:clamp(14px,2.5vw,18px);color:#a9bed2;margin-top:20px}
 #cs-loading-screen.cs-load-out{opacity:0;pointer-events:none}
 @keyframes csLoadSpin{to{transform:rotate(360deg)}}@keyframes csLoadSlide{from{transform:translateX(-110%)}to{transform:translateX(250%)}}@keyframes csLoadAura{to{transform:scale(1.12) rotate(8deg)}}
 @media(prefers-reduced-motion:reduce){#cs-loading-screen,#cs-loading-screen * ,#cs-loading-screen::before,#cs-loading-screen .cs-load-orbit::before,#cs-loading-screen .cs-load-orbit::after{animation:none!important;transition:none!important}#cs-loading-screen .cs-load-track span{width:100%}}
 `;document.head.append(style);
 }
 const node=document.createElement('div');node.id='cs-loading-screen';node.setAttribute('role','status');node.setAttribute('aria-live','polite');
 const core=el('div','',node);core.className='cs-load-core';const orbit=el('div','',core);orbit.className='cs-load-orbit';orbit.setAttribute('aria-hidden','true');const image=el('img','',orbit);image.src=new URL('assets/branding/logo-icon.webp',document.baseURI).href;image.alt='';image.onerror=()=>{image.remove();el('strong','CS',orbit)};
 el('div','CS-CONNECT',core).className='cs-load-brand';el('div','Computing Society of ICBT',core).className='cs-load-sub';const track=el('div','',core);track.className='cs-load-track';track.setAttribute('aria-hidden','true');el('span','',track);const msg=el('div',message,core);msg.className='cs-load-message';msg.dataset.csLoadingMessage='';
 document.body.append(node);csLoadingNode=node;root.setAttribute('aria-busy','true');
}
function csLoadingEnd(){
 csLoadingDepth=Math.max(0,csLoadingDepth-1);if(csLoadingDepth||!csLoadingNode)return;
 const node=csLoadingNode;csLoadingNode=null;node.style.pointerEvents='none';node.classList.add('cs-load-out');root.removeAttribute('aria-busy');setTimeout(()=>node.remove(),300);
}
async function csWithLoading(message,fn){csLoadingStart(message);try{return await fn()}finally{csLoadingEnd()}}

async function login(){
 el('h1','Sign in');
 const params=new URLSearchParams(location.search);
 if(params.get('idle')==='1')el('p','Your session ended after 15 minutes of inactivity. Please sign in again.');
 else if(params.get('expired')==='1')el('p','Your 15-day sign-in period has ended. Please sign in again.');
 const loginForm=form([['email','Email','email'],['password','Password','password']],'Sign in',async v=>{
  const token=await captchaToken();
  setAuthPersistence115(loginForm.querySelector('[name="remember_me"]').checked);
  try{
   await csWithLoading('Signing in securely…',async()=>{
    await checked(db.auth.signInWithPassword({email:v.email,password:v.password,options:{captchaToken:token}}));
    await route();
   });
  }catch(error){clearAuthPersistence115();throw error}
 });
 const keepLabel=document.createElement('label');
 keepLabel.style.cssText='display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:flex-start!important;gap:10px!important;width:max-content;max-width:100%;margin:4px 0 8px;padding:8px 2px;color:inherit;font-size:14px;line-height:1.4;cursor:pointer;text-align:left';
 const keepInput=document.createElement('input');
 keepInput.type='checkbox';keepInput.name='remember_me';keepInput.value='yes';keepInput.checked=rememberSession115;
 keepInput.style.cssText='display:block!important;flex:0 0 18px!important;width:18px;height:18px;min-width:18px;margin:0;accent-color:#55c8ff;cursor:pointer'
 const keepText=document.createElement('span');keepText.textContent='Keep me signed in for 15 days';keepText.style.cssText='display:inline-block!important;flex:1 1 auto;white-space:nowrap;text-align:left';
 keepLabel.append(keepInput,keepText);
 loginForm.insertBefore(keepLabel,loginForm.querySelector('button[type="submit"]'));
 const a=el('a','Register as a general member');a.href='register/';
}
async function route(){if(!await passwordGate())return;const p=await profile();if(!p){status('Sign in first.');return}if(p.status!=='active'){status('Account status: '+p.status+'. Contact the Secretary.');await db.auth.signOut();return}await loadDynamicRoles();if(!roles[p.role]||!roleActive85(p.role))throw Error('No active assigned portal');go(roles[p.role])}
function registration(){el('h1','Request membership');form([['full_name','Full name'],['university_id','University ID'],['email','Email','email'],['password','Password (at least 8 characters)','password']],'Register',async v=>{if(!v.full_name.trim()||!v.university_id.trim())throw Error('Enter a name and University ID');const websiteSettings=await checked(db.from('cs_website_settings114').select('base_url').eq('id',1).single());const signup=await checked(db.auth.signUp({email:v.email,password:v.password,options:{captchaToken:await captchaToken(),data:{full_name:v.full_name.trim(),university_id:v.university_id.trim()},emailRedirectTo:new URL('login/',websiteSettings.base_url).href}}));let receipt='';if(signup.session){try{const x=await adminInvoke56({body:{action:'registration_received'}});receipt=x.registration_email==='sent'?'Registration received email sent.':x.registration_email==='already_requested'?'Registration email already requested.':'Registration saved. Email delivery not confirmed.';}catch(e){receipt='Registration saved. Email delivery not confirmed.';}}else receipt='Registration saved. Check your email if confirmation is required.';await db.auth.signOut({scope:'local'});showRegistrationSuccess(root);if(receipt)el('p',receipt,root);});}
function panel(title){const s=el('section','');el('h2',title,s);return s}
async function list(table,columns,section){try{const rows=await checked(db.from(table).select(columns).limit(100));if(!rows.length)el('p','No accessible records yet.',section);for(const r of rows){const card=el('article','',section);for(const [k,v] of Object.entries(r))if(v!==null)el('div',k.replaceAll('_',' ')+': '+String(v),card)}}catch(e){el('p',e.message,section)}}
function accountSearch107(host,placeholder='Search by name or University ID'){
 const wrap=el('div','',host);wrap.style.cssText='display:flex;align-items:end;gap:10px;flex-wrap:wrap;margin:12px 0';
 const label=el('label','Search accounts',wrap);label.style.cssText='flex:1;min-width:160px;margin:0';const input=el('input','',label);input.type='search';input.placeholder=placeholder;input.autocomplete='off';
 const count=el('small','',wrap);count.setAttribute('aria-live','polite');const match=r=>[r.full_name,r.university_id,roleName(r.role)].filter(Boolean).join(' ').toLowerCase().includes(input.value.trim().toLowerCase());
 return {input,count,match};
}
function bindAccountCards107(search,cards){
 const draw=()=>{let n=0;for(const [r,c] of cards){const visible=search.match(r);c.hidden=!visible;c.style.setProperty('display',visible?'':'none',visible?'':'important');if(visible)n++}search.count.textContent=n+' / '+cards.length+' accounts'+(n===0?' • No matching accounts':'')};
 search.input.oninput=draw;draw();
}
async function members(p,group=null){const s=panel('Account management');const search=accountSearch107(s),cards=[];const rows=[];for(let offset=0;;offset+=500){const page=await checked(db.from('profiles').select('id,full_name,university_id,role,status').order('full_name').order('id').range(offset,offset+499));rows.push(...page);if(page.length<500)break}for(const r of rows.filter(r=>!group||(r.role!=='super_admin'&&(group==='member'?r.role==='member':r.role!=='member')))){const a=el('article','',s);cards.push([r,a]);el('h3',r.full_name,a);el('p',[r.university_id,r.role,r.status].filter(Boolean).join(' | '),a);if(['super_admin',TEMP_ADMIN112].includes(r.role))continue;if(p.role==='super_admin'){const sel=el('select','',a);for(const k of Object.keys(roles).filter(k=>k!=='super_admin'&&k!==TEMP_ADMIN112&&(roleActive85(k)||k===r.role))){const o=el('option',roleName(k)+(roleActive85(k)?'':' (Inactive)'),sel);o.value=k;o.selected=k===r.role}const st=el('select','',a);for(const k of ['pending','active','rejected','suspended']){const o=el('option',k,st);o.value=k;o.selected=k===r.status}btn('Save account',async()=>{if(r.role==='member'&&r.status==='pending'&&sel.value==='member'&&['active','rejected'].includes(st.value)){const x=await adminInvoke56({body:{action:'member_decision',id:r.id,decision:st.value}});if(!x.ok)throw Error(x.error);alert('Membership decision saved. '+(x.decision_email==='sent'?'Decision email sent.':'Email delivery not confirmed.'))}else await checked(db.from('profiles').update({role:sel.value,status:st.value}).eq('id',r.id).select('id').single());await refreshCurrentWorkspace()},a)}else if(r.role==='member'&&r.status==='pending'){for(const st of ['active','rejected'])btn(st==='active'?'Approve':'Reject',async()=>{const x=await adminInvoke56({body:{action:'member_decision',id:r.id,decision:st}});if(!x.ok)throw Error(x.error||'Membership decision failed');alert((st==='active'?'Membership approved.':'Membership rejected.')+' '+(x.decision_email==='sent'?'Decision email sent.':x.decision_email==='not_configured'?'Email not sent: SMTP secrets missing.':'Email delivery not confirmed. Decision has been saved.'));await refreshCurrentWorkspace()},a)}}bindAccountCards107(search,cards)}
async function dashboard(){const identity=await profile();const requested=new URLSearchParams(location.search).get('as');const acting=identity?.role==='super_admin'&&requested&&requested!=='super_admin'&&roles[requested]===mode;const p=acting?{...identity,role:requested,adminView:true}:identity;if(!p||p.status!=='active'){go('login.html');return}const expected=roles[p.role];if(!expected||mode!==expected){go(expected||'login.html');return}el('h1',p.role.replaceAll('-',' ').replaceAll('_',' ').toUpperCase());el('p','Welcome, '+p.full_name);const logoutBar=el('div','');logoutBar.id='cs-v52-logout';logoutBar.style.cssText='position:sticky;top:0;z-index:100;display:flex;justify-content:flex-end;padding:10px;background:#0b1423;border-radius:10px;margin:10px 0';const logoutButton=btn('Log out',async()=>{if(!confirm('Log out of CS-CONNECT?'))return;await checked(db.auth.signOut({scope:'local'}));go('login.html')},logoutBar);logoutButton.style.cssText='background:#b91c1c;color:white;border:0;border-radius:8px;padding:10px 18px;font-weight:600;cursor:pointer';if(identity.role==='super_admin'){if(acting){el('p','SUPER ADMIN WORKSPACE | '+requested+' | Actions use your own account');await checked(db.rpc('cs_log_admin_view',{p_role:requested}));btn('Return to Super Admin',()=>go(roles.super_admin));}else{await admin52(identity);}}el('p','CS-CONNECT V5.2 | Live workspace');if(['super_admin','secretary','assistant-secretary'].includes(p.role)&&!acting)await members(p);if(['super_admin','president','vice-president','event-head','marketing','member'].includes(p.role))await list('events','title,starts_at,category',panel('Events'));if(['super_admin','president','treasurer','assistant-treasurer','member'].includes(p.role)){const s=panel('Society balance');const rows=await checked(db.from('finance_settings').select('visible,approved_balance'));if(!rows.length)el('p','Balance not published.',s);else{let shown=p.role!=='member';const t=el('p',shown?'LKR '+rows[0].approved_balance:'Hidden',s);if(p.role==='member')btn('Show / hide balance',()=>{shown=!shown;t.textContent=shown?'LKR '+rows[0].approved_balance:'Hidden'},s);else btn(rows[0].visible?'Hide from members':'Publish to members',async()=>{await checked(db.from('finance_settings').update({visible:!rows[0].visible}).eq('id',1).select('id').single());await refreshCurrentWorkspace()},s)}}await list('notices','title,body,created_at',panel('Notices'));await list('notifications','title,body,created_at',panel('Notifications'));if(p.role==='super_admin'){await list('audit_logs','action,target,created_at',panel('Audit logs'));await list('website_inquiries','name,email,phone,message,status',panel('Website inquiries'))}await v5Dashboard(p);try{await addV51(db,p,root)}catch(e){status(e.message)}}

async function admin52(identity,group=null){
 const s=panel('Super Admin control center');
 if(!group){const select=el('select','',s);select.setAttribute('aria-label','Select role workspace');
 for(const k of Object.keys(roles).filter(k=>k!=='super_admin'&&k!==TEMP_ADMIN112)){const o=el('option',roleName(k),select);o.value=k}
 btn('Enter selected role dashboard',()=>go(roles[select.value]+'?as='+encodeURIComponent(select.value)),s);
 el('p','Your Super Admin account stays signed in. Independent approvals require the actual reviewer.',s);}
 const a=el('article','',s);el('h3',group==='member'?'Add general member':group==='executive'?'Add executive member':'Add executive or general member',a);
 const f=el('form','',a);const input=(n,label,type='text',required=true)=>{const l=el('label',label,f);const i=el('input','',l);i.name=n;i.type=type;i.required=required;return i};
 input('full_name','Full name');input('university_id','University ID','text',false);input('email','Verified email','email');const pw=input('password','Initial password (8 characters minimum)','password');pw.minLength=8;pw.maxLength=128;pw.autocomplete='new-password';
 const label=el('label','Role',f);const rs=el('select','',label);rs.name='role';for(const k of Object.keys(roles).filter(k=>roleActive85(k)&&k!=='super_admin'&&k!==TEMP_ADMIN112&&(!group||(group==='member'?k==='member':k!=='member')))){const o=el('option',roleName(k),rs);o.value=k}rs.value=group==='executive'?'president':'member';const staffId=f.querySelector('[name="university_id"]');const syncLecturerId=()=>{const lecturer=rs.value==='faculty-reviewer';staffId.disabled=lecturer;staffId.parentElement.hidden=lecturer;if(lecturer)staffId.value='';};rs.addEventListener('change',syncLecturerId);syncLecturerId();const verify=el('label','I verified ownership of this email and am authorized to create this account.',f);const agree=el('input','',verify);agree.type='checkbox';agree.required=true;
 const submit=el('button','Create active account',f);submit.type='submit';f.onsubmit=async e=>{e.preventDefault();submit.disabled=true;try{const x=await adminInvoke56({body:{action:'create',...Object.fromEntries(new FormData(f))}});if(x.error)throw Error(x.error);f.reset();status('Account created. '+(x.audit_logged?'Audit recorded.':'Audit write not confirmed.'));alert('Account created. '+(x.welcome_email==='sent'?'Welcome email sent.':x.welcome_email==='not_applicable'?'':'Welcome email delivery not confirmed. Do not create the account again.'));await refreshCurrentWorkspace()}catch(e){status(e.message)}finally{pw.value='';submit.disabled=false}};
 const m=el('article','',s);el('h3','Manage member details and passwords',m);const rows=[];for(let offset=0;;offset+=500){const page=await checked(db.from('profiles').select('id,full_name,university_id,role,status').order('full_name').order('id').range(offset,offset+499));rows.push(...page);if(page.length<500)break}const lookup=accountSearch107(m);const targets=el('select','',m);targets.setAttribute('aria-label','Select matching account');const eligible=rows.filter(r=>r.role!=='super_admin'&&r.role!==TEMP_ADMIN112&&(!group||(group==='member'?r.role==='member':r.role!=='member')));function drawTargets(){const prior=targets.value;targets.replaceChildren();el('option','Select an account',targets).value='';const matches=eligible.filter(lookup.match);for(const r of matches){const o=el('option',r.full_name+' | '+r.role+' | '+r.status,targets);o.value=r.id}targets.value=matches.some(r=>r.id===prior)?prior:'';lookup.count.textContent=matches.length+' / '+eligible.length+' accounts'+(!matches.length?' • No matching accounts':'')}lookup.input.oninput=drawTargets;drawTargets();
 btn('Edit member details',async()=>{const r=rows.find(r=>r.id===targets.value);if(!r)throw Error('Select a member');const name=prompt('Full name',r.full_name);if(name===null)return;const uid=r.role==='faculty-reviewer'?'':prompt('University ID',r.university_id||'');if(uid===null)return;await checked(db.from('profiles').update({full_name:name.trim(),...(r.role==='faculty-reviewer'?{}:{university_id:uid.trim().toUpperCase()||null})}).eq('id',r.id).select('id').single());await refreshCurrentWorkspace()},m);
 const l=el('label','New member password',m);const reset=el('input','',l);reset.type='password';reset.autocomplete='new-password';reset.minLength=8;reset.maxLength=128;
 btn('Reset selected member password',async()=>{if(!targets.value||reset.value.length<8)throw Error('Select a member and enter at least 8 characters');if(!confirm('Reset this member password?'))return;try{const x=await adminInvoke56({body:{action:'reset',id:targets.value,password:reset.value}});if(x.error)throw Error(x.error);status('Password reset. '+(x.audit_logged?'Audit recorded.':'Audit write not confirmed.'))}finally{reset.value=''}},m);
 btn('Delete selected account',async()=>{if(!targets.value||!confirm('Permanently delete selected account?'))return;const x=await adminInvoke56({body:{action:'delete',id:targets.value}});if(!x.ok)throw Error(x.error);await refreshCurrentWorkspace()},m);
 if(group){await members(identity,group)}else el('p','Super Admin is protected. Suspension preserves records.',s);
}


// V5 modules: server RLS is the authorization boundary; UI permissions are convenience only.
const L=['president','vice-president'], F=['treasurer','assistant-treasurer'], S=['secretary','assistant-secretary'], M=['marketing'], E=['event-head'], P=['social-media'], D=['designer'], R=[];
const B=[...L,...F,...S,...M,...E,...P,...D];
const has=(p,r)=>p.role==='super_admin'||r.includes(p.role);
const field=(n,type='text',required=false,opts=null)=>({n,type,required,opts});
const textf=(n,req=false)=>field(n,'text',req),longf=n=>field(n,'textarea'),num=n=>field(n,'number'),date=n=>field(n,'date'),dt=n=>field(n,'datetime-local'),flag=n=>field(n,'checkbox'),sel=(n,opts)=>field(n,'select',true,opts),fk=(n,table)=>field(n,'foreign',false,table);
const title=textf('title',true), details=longf('details'), event=fk('event_id','events'), deadline=dt('deadline'), pending=sel('status',['pending','in_progress','completed']);
const modules=[
 ['job_cards','Executive job cards',[...B],[...L],[title,details,fk('assignee','profiles'),deadline,sel('priority',['low','normal','high','urgent']),pending,longf('progress_note')]],
 ['events','Event calendar',[...L,...E,...M,'member'],['president',...E],[title,longf('description'),textf('category',true),dt('starts_at'),dt('ends_at'),sel('attention_level',['high','medium','low']),flag('published')]],
 ['transactions','Income and expenses',[...L,...F,...R],['president',...F],[title,sel('kind',['income','expense']),field('amount','number',true),flag('major_expense'),event,textf('receipt_path'),sel('status',['pending','approved','rejected'])]],
 ['budgets','Event budgets',[...L,...F],['president',...F],[title,field('amount','number',true),event]],
 ['expense_approvals','Expense approval history',[...L,...F,...R],[],[]],
 ['important_dates','Marketing / Poya calendar',B,[...L,...M],[title,date('day'),details]],
 ['sponsors','Sponsor commitments',[...L,...M],[...L,...M],[title,textf('contact'),longf('agreement'),longf('deliverables'),date('follow_up'),sel('status',['pending','confirmed','completed'])]],
 ['campaigns','Campaign planning',[...L,...M],[...L,...M],[title,event,longf('plan'),date('deadline'),num('reach'),num('registrations'),sel('status',['planned','active','completed'])]],
 ['marketing_assignments','Design Tasks',[...L,...M,...D,...P],M,[title,longf('instructions'),fk('assignee','profiles'),event,deadline,textf('design_type'),textf('dimensions'),longf('references_text'),dt('publish_at'),sel('status',['pending','in_progress','submitted','approved','revision_required','rejected']),longf('submission')]],
 ['social_posts','Content schedule and approvals',[...L,...M,...P,...R],[...M,...P],[title,sel('platform',['instagram','facebook','tiktok','whatsapp']),longf('caption'),event,textf('media_path'),dt('scheduled_at'),sel('status',['draft','submitted','approved','failed'])]],
 ['post_approvals','Post approval history',[...L,...M,...P,...R],[],[]],
 ['social_analytics','Manual engagement analytics',[...L,...M,...P],[...L,...M,...P],[title,sel('platform',['instagram','facebook','tiktok','whatsapp']),date('report_date'),num('likes'),num('comments'),num('followers'),num('views'),num('reach')]],
 ['event_proposals','Event proposals',[...L,...E],[...L,...E],[title,longf('objectives'),date('proposed_date'),num('estimated_budget'),longf('resources'),sel('status',['draft','submitted','approved','rejected'])]],
 ['event_committees','Event committees',[...L,...E],[...L,...E],[title,event,fk('member_id','profiles'),textf('responsibility')]],
 ['event_tasks','Event tasks',[...B,'member'],[...L,...E],[title,event,fk('assignee','profiles'),details,deadline,sel('priority',['low','normal','high','urgent']),pending,longf('progress_note')]],
 ['event_milestones','Milestones',[...L,...E],[...L,...E],[title,event,date('deadline'),pending]],
 ['event_resources','Event logistics',[...L,...E],[...L,...E],[title,event,num('quantity'),num('cost'),details,pending]],
 ['event_feedback','Post-event feedback records',[...L,...E],[...L,...E],[title,event,num('rating'),details]],
 ['event_participants','Event participants',[...L,...E,'member'],['president',...E],[event,fk('member_id','profiles')]],
 ['attendance_sessions','Attendance sessions',[...L,...S],S,[title,event,dt('starts_at'),flag('closed')]],
 ['attendance_records','Attendance records',[...L,...S,'member'],S,[fk('session_id','attendance_sessions'),fk('member_id','profiles'),sel('status',['present','absent','late','excused'])]],
 ['meeting_minutes','Meeting minutes',[...L,...S],[...L,...S],[title,date('meeting_date'),longf('attendees'),longf('decisions'),longf('actions')]],
 ['documents','Shared document links',B,[...L,...S],[title,event,textf('document_url'),details]],
 ['email_templates','Email templates',[...L,...S],[...L,...S],[title,textf('subject',true),longf('body')]],
 ['notices','Notice board',[...B,'member'],[...L,...S],[title,longf('body'),sel('audience',['executives','all'])]],
 ['messages','Executive chat',B,B,[field('body','textarea',true)]],
 ['website_content','Website content records',[...L,...S],['president','secretary'],[textf('slug',true),field('content','json',true),flag('published')]],
 ['website_inquiries','Public inquiries',[...L,'secretary'],[],[]],
 ['board_terms','Board terms',B,['president'],[title,date('starts_on'),date('ends_on')]],
 ['ai_caption_history','AI caption history',[...M,...P],[],[]],
 ['audit_logs','System audit',[],[],[]]
];
const nice=s=>s.replaceAll('_',' ').replace(/^./,x=>x.toUpperCase());
const scalar=v=>v===null||v===undefined?'':typeof v==='object'?JSON.stringify(v):String(v);
const dateLocal=v=>{if(!v)return '';const d=new Date(v);return isNaN(d)?'':new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16)};
async function foreignOptions(table){const label=table==='profiles'?'full_name':'title';const rows=[];for(let offset=0;;offset+=500){let q=db.from(table==='finance_events'?'events':table).select('id,'+label);if(table==='events')q=q.not('category','in','("Financial Activity","Financial Budget")');if(table==='finance_events')q=q.eq('category','Financial Activity').eq('published',false);const page=await checked(q.order(label).order('id').range(offset,offset+499));rows.push(...page);if(page.length<500)break}return rows}
function downloadCSV(table,rows){if(!rows.length){status('No records to export');return}const keys=Object.keys(rows[0]);const esc=v=>'"'+scalar(v).replace(/^[=+\-@\t\r]/,"'$&").replaceAll('"','""')+'"';const a=document.createElement('a');const url=URL.createObjectURL(new Blob(['\ufeff'+[keys.map(esc).join(','),...rows.map(r=>keys.map(k=>esc(r[k])).join(','))].join('\r\n')],{type:'text/csv;charset=utf-8'}));a.href=url;a.download=table+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
async function recordForm(parent,fields,row,onSave){const f=el('form','',parent);el('h3',row?'Edit record':'Create record',f);const controls=[];for(const x of fields){const l=el('label',nice(x.n),f);const i=el(['textarea','json'].includes(x.type)?'textarea':['select','foreign'].includes(x.type)?'select':'input','',l);i.name=x.n;i.required=x.required;if(i.tagName==='INPUT'){i.type=x.type;if(x.type==='number'){i.step='any';i.min='0'}}if(x.type==='select'||x.type==='foreign'){if(x.type==='foreign'){const o=el('option','Select (optional)',i);o.value='';for(const r of await foreignOptions(x.opts)){const o=el('option',r.full_name||r.title,i);o.value=r.id}}else for(const a of x.opts){const o=el('option',nice(a),i);o.value=a}}if(x.type==='checkbox')i.checked=row?!!row[x.n]:x.n==='major_expense';else if(row)i.value=x.type==='datetime-local'?dateLocal(row[x.n]):scalar(row[x.n]);else if(x.n==='category')i.value='Other';else if(x.n==='attention_level')i.value='medium';else if(x.n==='priority')i.value='normal';else if(x.n==='audience')i.value='executives';controls.push([x,i])}const b=el('button','Save record',f);b.type='submit';f.onsubmit=async e=>{e.preventDefault();b.disabled=true;try{const out={};for(const [x,i] of controls){let v=i.value;if(x.type==='checkbox')v=i.checked;else if(v===''){if(x.required)throw Error(nice(x.n)+' is required');if(['number','date','datetime-local','foreign'].includes(x.type))v=null;}else if(x.type==='number')v=Number(v);else if(x.type==='datetime-local')v=new Date(v).toISOString();else if(x.type==='json')v=JSON.parse(v);out[x.n]=v;}await onSave(out)}catch(e){status(e.message)}finally{b.disabled=false}};return f}
async function reviewButtons(p,table,row,card,refresh){if(p.adminView)return;const expense=table==='transactions';const permitted=expense?['president']:['marketing','president'];if(!permitted.includes(p.role))return;if(expense?(row.kind!=='expense'||!row.major_expense||row.status!=='pending'):row.status!=='submitted')return;const target=expense?'expense_approvals':'post_approvals', key=expense?'transaction_id':'post_id';const exists=await checked(db.from(target).select('id').eq(key,row.id).eq('reviewer_role',p.role));if(exists.length){el('p','Your role has already reviewed this record.',card);return}for(const decision of ['approved','rejected'])btn(nice(decision),async()=>{const comments=prompt('Review comments (optional)','');if(comments===null)return;await checked(db.from(target).insert({[key]:row.id,reviewer_role:p.role,decision,comments}));await refresh()},card)}
// CS-CONNECT V5.5 presentation layer
function icon55(name){const n=name.toLowerCase();return n.includes('dashboard')?'⌂':/member|account|committee|participant/.test(n)?'♙':/finance|balance|expense|budget/.test(n)?'â—ˆ':/event|calendar|schedule|date/.test(n)?'▦':/notification|notice/.test(n)?'◉':/chat|email|inquir/.test(n)?'✉':/design|artwork|caption/.test(n)?'✧':/approval|attendance|task|job/.test(n)?'✓':'◇'}
function singular55(table,label){return ({job_cards:'task',events:'event',transactions:'transaction',budgets:'budget',marketing_assignments:'assignment',social_posts:'post',event_proposals:'proposal',event_tasks:'task',notices:'announcement',messages:'message',attendance_sessions:'attendance session',documents:'document',sponsors:'sponsor',campaigns:'campaign',meeting_minutes:'meeting record'})[table]||'item'}
function format55(k,v){if(typeof v==='boolean')return v?'Yes':'No';if(/(^|_)(amount|cost|budget)$/.test(k)&&typeof v==='number')return new Intl.NumberFormat('en-LK',{style:'currency',currency:'LKR'}).format(v);if(typeof v==='string'&&/^\d{4}-\d{2}-\d{2}(T|$)/.test(v)&&!isNaN(Date.parse(v)))return new Date(v).toLocaleString('en-GB',v.length===10?{dateStyle:'medium'}:{dateStyle:'medium',timeStyle:'short'});return scalar(v)}
function friendly55(message){const m=String(message||'');if(/row.level security|permission denied|42501/i.test(m))return 'Your account does not have permission for this action.';if(/duplicate key|unique constraint/i.test(m))return 'An item with these details already exists.';if(/failed to fetch|networkerror/i.test(m))return 'Connection interrupted. Please try again.';return m}
async function v5Module(p,def,host){const [table,label,read,write,fields]=def;host.replaceChildren();const head=el('div','',host);head.className='cs55-module-head';el('h2',label,head);el('p',table==='events'&&!has(p,write)?'View published upcoming and past society events.':'Manage your '+label.toLowerCase()+' in one place.',head);const editor=el('div','',host),records=el('div','',host);let rows=[];const refresh=async()=>{editor.replaceChildren();records.replaceChildren();try{rows=await checked(db.from(table).select('*').order('created_at',{ascending:false}).limit(500));if(table==='events')rows=rows.filter(r=>!['Financial Activity','Financial Budget'].includes(r.category));if(table==='events'&&!['super_admin','president','vice-president','event-head'].includes(p.role))rows=rows.filter(r=>r.published);const tools=el('div','',records);tools.className='cs55-toolbar';const search=el('input','',tools);search.type='search';search.placeholder='Search '+label.toLowerCase();search.setAttribute('aria-label','Search '+label);const count=el('span',rows.length+' items',tools);count.className='cs55-count';const filter=el('select','',tools);filter.setAttribute('aria-label','Filter by status');for(const k of ['All statuses',...new Set(rows.map(r=>r.status).filter(Boolean))]){const o=el('option',nice(k),filter);o.value=k}if(filter.options.length===1)filter.hidden=true;const cards=el('div','',records);cards.className='cs55-record-grid';const empty=el('p','No matching items.',records);empty.hidden=true;const apply=()=>{let n=0;for(const c of cards.children){c.hidden=!(c.textContent.toLowerCase().includes(search.value.toLowerCase())&&(filter.value==='All statuses'||c.dataset.status===filter.value));if(!c.hidden)n++}count.textContent=n+' items';empty.hidden=n!==0||rows.length===0};search.oninput=filter.onchange=apply;btn('Refresh',refresh,tools);if(fields.length&&(p.role==='super_admin'||write.includes(p.role)))btn('+ Add '+singular55(table,label),async()=>{editor.replaceChildren();await recordForm(editor,fields,null,async v=>{if(table==='events'&&['Financial Activity','Financial Budget'].includes(v.category?.trim()))throw Error('Use Financial Events or Budget Reports for accounting records.');await checked(db.from(table).insert(v));await refresh()})},tools);for(const row of rows){const card=el('article','',cards);card.dataset.status=row.status||'';el('h3',row.title||row.full_name||row.slug||row.action||label,card);for(const [k,v] of Object.entries(row))if(v!==null&&v!==''&&!['id','title','created_by','updated_by'].includes(k)&&!/(^|_)id$/.test(k)&&!['assignee','reviewer','actor','recipient','target'].includes(k)){const line=el('div','',card);line.className='cs55-field';el('small',nice(k),line);const value=el('span',format55(k,v),line);if(k==='status')value.className='cs55-status';if(table==='events'&&k==='attention_level'){const tones={high:['#fca5a5','#7f1d1d55'],medium:['#fde68a','#78350f55'],low:['#86efac','#14532d55']};const tone=tones[v]||tones.medium;value.textContent=nice(v)+' attention';value.style.cssText='display:inline-block;padding:4px 10px;border-radius:8px;font-weight:700;color:'+tone[0]+';background:'+tone[1]+';border:1px solid '+tone[0]+'55';}}if(has(p,write)&&fields.length&&table!=='messages')btn('Edit',async()=>{editor.replaceChildren();await recordForm(editor,fields,row,async v=>{if(table==='events'&&['Financial Activity','Financial Budget'].includes(v.category?.trim()))throw Error('Use Financial Events or Budget Reports for accounting records.');await checked(db.from(table).update(v).eq('id',row.id).select('id').single());await refresh()});editor.scrollIntoView({behavior:'smooth'})},card);if(table==='events'&&has(p,write)&&fields.length)btn('Delete event',async()=>{if(!confirm('Permanently delete this event?'))return;await checked(db.from('events').delete().eq('id',row.id).select('id').single());await refresh()},card);if(table==='marketing_assignments'&&[...D,...P].includes(p.role)&&row.assignee===p.id&&['pending','in_progress','revision_required'].includes(row.status))btn('Submit work',async()=>{const v=prompt('Submission notes or link');if(v===null)return;await checked(db.from(table).update({submission:v,status:'submitted'}).eq('id',row.id).select('id').single());await refresh()},card);if(table==='social_posts')await reviewButtons(p,table,row,card,refresh);if(table==='website_inquiries'&&row.status==='new')btn('Mark resolved',async()=>{await checked(db.from(table).update({status:'resolved'}).eq('id',row.id).select('id').single());await refresh()},card);if(table==='email_templates')btn('Open email draft',()=>{window.open('https://mail.google.com/mail/?view=cm&fs=1&su='+encodeURIComponent(row.subject||'')+'&body='+encodeURIComponent(row.body||''),'_blank','noopener,noreferrer')},card)}if(!rows.length)el('p','Nothing here yet. New items will appear here.',records)}catch(e){el('p',friendly55(e.message),records)}};await refresh()}
async function v5Dashboard(p){const s=panel('V5 workspace');const intro=el('p','Select a department module. Records are shared through Supabase. Use Refresh to retrieve updates.',s);const nav=el('div','',s);nav.className='v5-nav';const host=el('div','',s);host.className='v5-host';let current=null;const eligible=requiredModules56(p);for(const def of eligible)btn(def[1],async()=>{current=def;await v5Module(p,def,host)},nav);btn('Refresh selected module',async()=>{if(current)await v5Module(p,current,host)},nav);if(eligible.length){current=eligible[0];await v5Module(p,current,host)}if(has(p,B))db.channel('cs-v5-notifications').on('postgres_changes',{event:'INSERT',schema:'public',table:'notifications',filter:'recipient=eq.'+p.id},()=>status('New notification received. Refresh to view.')).subscribe();}


// CS V5.3: original portal shell, live data only.
function requiredModules56(p){
 const common=['notices','messages'];
 const lead=['job_cards','events','transactions','budgets','expense_approvals','important_dates','sponsors','campaigns','marketing_assignments','social_posts','post_approvals','social_analytics','event_proposals','event_committees','event_tasks','event_milestones','event_resources','event_feedback','event_participants','attendance_records','meeting_minutes','documents','email_templates','website_content','website_inquiries'];
 const map={president:lead,'vice-president':lead,secretary:['attendance_sessions','attendance_records','meeting_minutes','documents','email_templates','website_inquiries'],'assistant-secretary':['attendance_sessions','attendance_records','meeting_minutes','documents','email_templates','website_inquiries'],treasurer:['transactions','budgets','expense_approvals'],'assistant-treasurer':['transactions','budgets','expense_approvals'],marketing:['important_dates','events','sponsors','campaigns','marketing_assignments','social_posts','post_approvals','social_analytics'],'social-media':['marketing_assignments','social_posts','post_approvals','social_analytics','ai_caption_history'],designer:['marketing_assignments'],'event-head':['events','event_proposals','event_committees','event_tasks','event_milestones','event_resources','event_feedback','event_participants','documents','attendance_records','budgets','transactions'],member:['events','event_tasks','event_participants','attendance_records','notices'],super_admin:['audit_logs','website_inquiries']};
 const names=new Set([...(map[p.role]||[]),...(p.role==='member'||p.role==='super_admin'?[]:['job_cards',...common])]);
 return modules.filter(m=>names.has(m[0])&&has(p,m[2]));
}
async function adminInvoke56(options){const {data,error}=await db.functions.invoke('cs-admin-v52',options);if(error){let message=error.message;try{const detail=await error.context.json();message=detail.error||message}catch(_){}throw Error(message)}return data}
async function noticeBoard81(host,editable=false,roleTarget=false){
 const board=el('section','',host);board.className='cs-notice-board';board.style.cssText='margin:18px 0;padding:18px;border:1px solid #34465b;border-radius:16px;background:#121d2c';
 el('h2',editable?'Notice Board Edit':'Notice Board',board);el('p',editable?'Publish, edit or delete announcements for society members.':'Latest announcements from society leadership and secretaries.',board);
 const editor=el('div','',board),records=el('div','',board);const feedback=el('p','',board);feedback.setAttribute('role','status');
 let audiences=[['all','Everyone'],['executives','Executive members only'],['member','General members only'],['president','President'],['vice-president','Vice President'],['secretary','Secretary'],['assistant-secretary','Assistant Secretary'],['treasurer','Treasurer'],['assistant-treasurer','Assistant Treasurer'],['marketing','Head of Marketing'],['social-media','Social Media Manager'],['designer','Designer'],['event-head','Head of Events'],['public_page_controller','Public Page Controller']];
 audiences=audiences.filter(([k])=>['all','executives'].includes(k)||roleActive85(k)).map(([k,v])=>[k,['all','executives'].includes(k)?v:dynamicRoleRows.get(k)?.name||v]);for(const row of dynamicRoleRows.values()){if(row.login_key?.startsWith('custom_')&&row.active)audiences.push([row.login_key,row.name]);}
 let busy=false;
 async function refresh(){records.replaceChildren();try{const rows=await checked(db.from('notices').select('id,title,body,audience,created_at').order('created_at',{ascending:false}).limit(200));if(!rows.length)el('p','No notices yet.',records);
 const ids=rows.map(r=>r.id);let own=new Set(),reports=[],reactionError='';
 if(ids.length){try{const mine=await checked(db.from('notice_reactions').select('notice_id').in('notice_id',ids));own=new Set(mine.map(r=>r.notice_id));if(editable)reports=await checked(db.rpc('cs_notice_reaction_report',{p_ids:ids}))||[];}catch(e){reactionError=friendly55(e.message)}}
 for(const row of rows){const card=el('article','',records);card.style.cssText='margin:12px 0;padding:16px;border:1px solid #34465b;border-radius:12px;background:#172438';el('h3',row.title,card);const meta=el('small',new Date(row.created_at).toLocaleString('en-LK',{timeZone:'Asia/Colombo'})+' • '+row.audience.split(',').map(v=>audiences.find(x=>x[0]===v)?.[1]||roleName(v)).join(', '),card);meta.style.color='#adbbcd';const body=el('p',row.body,card);body.style.whiteSpace='pre-wrap';
 const reactions=el('div','',card);reactions.style.cssText='display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin:12px 0';
 if(reactionError){el('small','Seen reactions unavailable: '+reactionError,reactions)}else{
 const seen=btn(own.has(row.id)?'✓ Seen · Undo':'👍 Mark as seen',async()=>{
 if(own.has(row.id))await checked(db.from('notice_reactions').delete().eq('notice_id',row.id));else await checked(db.from('notice_reactions').insert({notice_id:row.id}));
 await refresh();
 },reactions);seen.setAttribute('aria-pressed',String(own.has(row.id)));seen.style.cssText='width:auto!important;margin:0!important;'+(own.has(row.id)?'background:#145b49!important;color:#c9ffdf!important;':'');
 if(editable&&(roleTarget||['all','executives'].includes(row.audience))){
 const people=reports.filter(r=>r.notice_id===row.id);const details=el('details','',reactions);details.style.cssText='flex:1;min-width:180px;padding:8px 12px;border:1px solid #34465b;border-radius:9px';const title=el('summary',people.length+' seen / reactions',details);title.style.cursor='pointer';if(!people.length)el('p','No reactions yet.',details);for(const p of people){el('p',p.full_name+' • '+roleName(p.role)+' • '+new Date(p.reacted_at).toLocaleString('en-LK',{timeZone:'Asia/Colombo'}),details);}
 }}
 if(editable&&(roleTarget||['all','executives'].includes(row.audience))){btn('Edit',()=>edit(row),card);btn('Delete',async()=>{if(busy||!confirm('Delete this notice permanently?'))return;busy=true;try{await checked(db.from('notices').delete().eq('id',row.id).select('id').single());feedback.textContent='Notice deleted.';editor.replaceChildren();await refresh()}catch(e){feedback.textContent=friendly55(e.message)}finally{busy=false}},card)}}}catch(e){el('p',friendly55(e.message),records)}}
 function edit(row=null){if(busy)return;editor.replaceChildren();const f=el('form','',editor);el('h3',row?'Edit notice':'New notice',f);const tl=el('label','Notice title',f),t=el('input','',tl);t.required=true;t.maxLength=200;t.value=row?.title||'';const bl=el('label','Notice message',f),b=el('textarea','',bl);b.required=true;b.maxLength=10000;b.rows=5;b.value=row?.body||'';b.style.cssText='width:100%;padding:12px;resize:vertical;background:#0c1522;color:white;border:1px solid #34465b;border-radius:9px';const al=el('div','',f);el('label','Audience',al);let getAudience;
 if(roleTarget){
 const choices=el('div','',al);choices.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px;padding:10px;border:1px solid #34465b;border-radius:10px';
 const checks=[];const selected=(row?.audience||'all').split(',');
 for(const [v,label] of audiences){const l=el('label','',choices);l.style.cssText='display:flex!important;align-items:center;gap:9px;margin:0!important;padding:9px;border-radius:8px;background:#172438;cursor:pointer';const c=el('input','',l);c.type='checkbox';c.value=v;c.checked=selected.includes(v);c.style.cssText='width:17px!important;height:17px!important;margin:0!important;flex:0 0 17px;accent-color:#69a5ff';el('span',label,l);checks.push(c);c.onchange=()=>{if(c.checked){if(['all','executives'].includes(v))checks.forEach(x=>{if(x!==c)x.checked=false});else checks.forEach(x=>{if(['all','executives'].includes(x.value))x.checked=false})}updateCount()};}
 const count=el('small','',al);function updateCount(){const active=checks.filter(x=>x.checked);count.textContent=active.length===0?'Select at least one audience.':active.some(x=>x.value==='all')?'Everyone selected':active.some(x=>x.value==='executives')?'All executives selected':active.length+' roles selected';}updateCount();
 getAudience=()=>checks.filter(x=>x.checked).map(x=>x.value).join(',');
 }else{const a=el('select','',al);for(const [v,l] of audiences.slice(0,2)){el('option',l,a).value=v}a.value=row?.audience||'all';getAudience=()=>a.value}
 const emailLabel=el('label','',f);emailLabel.style.cssText='display:flex;align-items:center;gap:10px;margin:12px 0';const sendEmail=el('input','',emailLabel);sendEmail.type='checkbox';sendEmail.checked=!row;sendEmail.style.cssText='width:18px!important;height:18px!important;margin:0!important';el('span','Send email notification to selected active accounts',emailLabel);el('small','Email only announces that a notice was published. No notice content or link is included.',f);
 const save=el('button',row?'Save changes':'Publish notice',f);save.type='submit';btn('Cancel',()=>editor.replaceChildren(),f);f.onsubmit=async e=>{e.preventDefault();if(busy)return;const payload={title:t.value.trim(),body:b.value.trim(),audience:getAudience()};if(!payload.audience){feedback.textContent='Select at least one audience.';return}if(!payload.title||!payload.body){feedback.textContent='Enter a title and message.';return}busy=true;save.disabled=true;try{const saved=await checked((row?db.from('notices').update(payload).eq('id',row.id):db.from('notices').insert(payload)).select('id').single());const notify=sendEmail.checked;editor.replaceChildren();feedback.textContent='Notice saved.';await refresh();if(notify){feedback.textContent='Notice saved. Sending email notifications…';try{let result;for(let i=0;i<250;i++){result=await adminInvoke56({body:{action:'notice_email113',id:saved.id}});if(!result.ok)throw Error(result.error||'Email delivery failed');feedback.textContent='Notice saved. Email: '+result.sent+' / '+result.total+' accepted, '+result.failed+' failed, '+result.unconfirmed+' unconfirmed.';if(!result.remaining)break;if(i===249)throw Error('Batch limit reached')} }catch(e){feedback.textContent='Notice saved. Email delivery incomplete: '+friendly55(e.message)+'. Edit the notice and select email to continue; already attempted recipients are not resent.'}}}catch(e){feedback.textContent=friendly55(e.message)}finally{busy=false;save.disabled=false}};editor.scrollIntoView({block:'nearest',behavior:'smooth'})}
 if(editable)btn('+ Add notice',()=>edit(),board);btn('Refresh notices',refresh,board);await refresh();
}

// Optional private finance attachments. Existing receipts remain linked unless replaced.
async function financeReceiptView(path,host){
    if(!path) return;
    const signed=await checked(db.storage.from('cs-receipts').createSignedUrl(path,120));
    const a=el('a','Open / download attachment',host);
    a.href=signed.signedUrl;a.target='_blank';a.rel='noopener noreferrer';
    a.style.display='inline-block';a.click();
}
function financeReceiptControl(f,row=null){
    const label=el('label','Receipt / supporting document (optional)',f);
    const input=el('input','',label);
    input.type='file';input.required=false;
    input.accept='.pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp';
    const hint=el('small','PDF, JPG, PNG or WebP • Maximum 10 MB. Leave empty if no receipt.',label);
    const submit=f.querySelector('button[type="submit"]');
    if(submit)f.insertBefore(label,submit);
    if(row?.receipt_path){
        el('small','Current attachment retained unless a new file is selected.',label);
        btn('View current receipt',()=>financeReceiptView(row.receipt_path,label),label);
    }
    const types={pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp'};
    function validate(){
        const file=input.files[0];let error='';
        if(file){
            const ext=file.name.split('.').pop().toLowerCase(),type=types[ext];
            if(!type||(file.type&&file.type!==type))error='Choose a PDF, JPG, PNG or WebP file.';
            else if(file.size<=0||file.size>10*1024*1024)error='Attachment must be non-empty and no larger than 10 MB.';
        }
        input.setCustomValidity(error);
        hint.textContent=error||'PDF, JPG, PNG or WebP • Maximum 10 MB. Leave empty if no receipt.';
        return error;
    }
    input.addEventListener('change',validate);input.addEventListener('blur',validate);
    let uploadedFile=null,uploadedPath=null;
    return async()=>{
        const error=validate();if(error)throw Error(error);
        const file=input.files[0];if(!file)return row?.receipt_path||null;
        if(file===uploadedFile&&uploadedPath)return uploadedPath;
        const u=await checked(db.auth.getUser());if(!u.user)throw Error('Please sign in again.');
        const name=file.name.replace(/[^a-zA-Z0-9._-]/g,'_').slice(-120);
        const target=u.user.id+'/'+crypto.randomUUID()+'-'+name;
        await checked(db.storage.from('cs-receipts').upload(target,file,{upsert:false,contentType:types[file.name.split('.').pop().toLowerCase()]}));
        uploadedFile=file;uploadedPath=target;return target;
    };
}

async function pendingIncome97(host,manage=false,details=false,eventId=null,onReceipt=null,showAdd=true,showHistory=true){
 const section=el('section','',host);const money=n=>new Intl.NumberFormat('en-LK',{style:'currency',currency:'LKR'}).format(Number(n));el('h2','Pending Income',section);el('p','Expected funds only • Not included in the main account until received.',section);const controls=el('div','',section),content=el('div','',section);let generation=0;
 async function refresh(){const v=++generation;const summary=await checked(db.rpc('cs_pending_income_summary97'));if(v!==generation)return;content.replaceChildren();if(!summary){el('p','Pending income unavailable.',content);return}const grid=el('div','',content);grid.className='quick-access-grid';for(const [name,value] of [['Total Pending Income',money(summary.total)],['Awaiting Payment',String(summary.count)],['Overdue Payments',String(summary.overdue)]]){const c=el('article','',grid);el('h3',name,c);el('h2',value,c)}if(!details)return;
 const rows=[];for(let offset=0;;offset+=500){let query=db.from('transactions').select('id,title,amount,due_on,event_id,pending_since,created_at,receipt_path').eq('kind','income').eq('status','pending');if(eventId)query=query.eq('event_id',eventId);const page=await checked(query.order('created_at',{ascending:false}).order('id').range(offset,offset+499));rows.push(...page);if(page.length<500)break}if(v!==generation)return;if(eventId)el('p','This event pending total: '+money(rows.reduce((n,r)=>n+Number(r.amount),0)),content);const editor=el('div','',content);
 async function edit(row=null){editor.replaceChildren();let attachment;const f=await recordForm(editor,[textf('title',true),num('amount'),date('due_on'),fk('event_id','finance_events')],row,async values=>{if(!values.title.trim()||!Number.isFinite(Number(values.amount))||Number(values.amount)<=0)throw Error('Enter an income source and positive amount.');values.receipt_path=await attachment();if(row)await checked(db.from('transactions').update(values).eq('id',row.id).eq('kind','income').eq('status','pending').select('id').single());else await checked(db.from('transactions').insert({...values,...(eventId?{event_id:eventId}:{}),kind:'income',status:'pending',major_expense:false}));await refresh();status('Pending income saved. No change to actual balance.')});attachment=financeReceiptControl(f,row)}
 if(manage&&showAdd)btn('+ Add pending income',()=>edit(),content);if(!rows.length)el('p','No outstanding income.',content);for(const row of rows){const c=el('article','',content);el('h3',row.title,c);el('p',money(row.amount)+' • Due: '+(row.due_on||'Not specified'),c);if(row.receipt_path)btn('View receipt',()=>financeReceiptView(row.receipt_path,c),c);if(manage){btn('Edit',()=>edit(row),c);btn('Mark as received',async()=>{if(!confirm('Confirm full payment of '+money(row.amount)+'? This will add it to the main society account.'))return;await checked(db.from('transactions').update({status:'approved'}).eq('id',row.id).eq('kind','income').eq('status','pending').select('id').single());if(onReceipt){await onReceipt();return}await refresh();status('Income received. Main account updated.');const balance=await checked(db.from('finance_settings').select('approved_balance').eq('id',1).single());status('Income received. Current society balance: '+money(balance.approved_balance));},c);btn('Cancel pending income',async()=>{if(!confirm('Cancel this expected payment? No actual balance will change.'))return;await checked(db.from('transactions').update({status:'rejected'}).eq('id',row.id).eq('kind','income').eq('status','pending').select('id').single());await refresh()},c)}}}
 btn('Refresh pending income',refresh,controls);await refresh();
 if(details&&showHistory){const history=el('section','',section);el('h3','Received Payment History',history);const list=el('div','',history);async function loadHistory(){list.replaceChildren();let q=db.from('transactions').select('title,amount,received_at,pending_since,due_on,event_id').eq('kind','income').eq('status','approved').not('received_at','is',null);if(eventId)q=q.eq('event_id',eventId);const rows=[];for(let offset=0;;offset+=500){const page=await checked(q.order('received_at',{ascending:false}).order('id').range(offset,offset+499));rows.push(...page);if(page.length<500)break}for(const row of rows){const c=el('article','',list);el('h3',row.title,c);el('p',money(row.amount)+' • Received '+new Date(row.received_at).toLocaleString('en-GB',{timeZone:'Asia/Colombo'}),c)}if(!rows.length)el('p','No received pending payments yet.',list);btn('Download received payments CSV',()=>downloadCSV('received-payments',rows),list)}btn('Refresh history',loadHistory,history);await loadHistory()}

}
async function financeDashboard82(host){
 const wrap=el('section','',host);wrap.className='cs-finance82';
 const style=el('style','',wrap);style.textContent='.cs-finance82{padding:18px!important;background:#0b182a!important;border:1px solid #304c69!important;border-radius:18px!important;margin:18px 0}.cs-finance82 .fin82-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.cs-finance82 .fin82-card{min-width:0;padding:18px!important;background:linear-gradient(145deg,#183c61,#102944)!important;border:1px solid #3b6081!important;border-radius:14px!important;margin:0!important}.cs-finance82 .fin82-value{font-size:clamp(17px,2.2vw,27px);font-weight:750;overflow-wrap:anywhere;margin:10px 0 0}.cs-finance82 .fin82-charts{display:grid;grid-template-columns:1fr 2fr;gap:12px;margin-top:12px}.cs-finance82 .fin82-charts svg{width:100%;height:auto;display:block}.cs-finance82 .fin82-donut{width:144px;aspect-ratio:1;border-radius:50%;margin:20px auto;display:grid;place-items:center}.cs-finance82 .fin82-donut>div{width:108px;height:108px;background:#102944;border-radius:50%;display:grid;place-content:center;text-align:center;font-weight:700}.cs-finance82 .fin82-controls{display:flex;align-items:end;flex-wrap:wrap;gap:12px;margin:12px 0}.cs-finance82 .fin82-controls label{margin:0;flex:1;min-width:145px}.cs-finance82 .fin82-controls button{width:auto!important;margin:0!important}.cs-finance82 .fin82-breakdown{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}.cs-finance82 .fin82-track{height:8px;background:#081726;border-radius:5px;overflow:hidden;margin:5px 0 12px}.cs-finance82 .fin82-track>div{height:100%;background:#71c3ff;border-radius:5px}@media(max-width:850px){.cs-finance82 .fin82-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.cs-finance82 .fin82-charts,.cs-finance82 .fin82-breakdown{grid-template-columns:1fr}}';

 el('h2','Live Financial Dashboard',wrap);el('p','All approved transactions • Automatically updated every 15 seconds',wrap);
 style.textContent+='.cs-finance82 .fin82-charts{grid-template-columns:minmax(0,1fr) minmax(0,1.6fr)}.cs-finance82 .fin82-donut{width:190px;max-width:100%;box-shadow:0 0 26px #38bdf81a}.cs-finance82 .fin82-donut>div{width:76%;height:76%;font-size:25px;gap:4px}.cs-finance82 .fin82-donut small{font-size:11px;font-weight:500}.cs-finance82 .fin82-legend{display:grid;gap:10px}.cs-finance82 .fin82-legend>div{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:13px}.cs-finance82 .fin82-legend i{width:10px;height:10px;border-radius:50%;flex:none}.cs-finance82 .fin82-legend strong{margin-left:auto}.cs-finance82 .fin82-bar-area{display:grid;gap:18px}.cs-finance82 .fin82-bar-label{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:13px;margin-bottom:8px}.cs-finance82 .fin82-bar-track{height:15px;border-radius:20px;overflow:hidden;background:#081726}.cs-finance82 .fin82-bar-track>div{height:100%;border-radius:20px;box-shadow:inset 0 1px 0 #ffffff38}.cs-finance82 .fin82-card:has(.fin82-donut)>.fin82-value:empty,.cs-finance82 .fin82-value:empty{display:none}@media(max-width:850px){.cs-finance82 .fin82-charts{grid-template-columns:1fr}}';
 const controls=el('div','',wrap);controls.className='fin82-controls';const visibility=el('button','Checking member visibility…',controls);visibility.type='button';visibility.disabled=true;
 const feedback=el('p','Loading financial records…',wrap);feedback.setAttribute('role','status');const content=el('div','',wrap);
 const money=n=>new Intl.NumberFormat('en-LK',{style:'currency',currency:'LKR'}).format(Number(n));
 let visible=null,busy=false,changing=false,timer;
 function card(parent,label,value){const c=el('article','',parent);c.className='fin82-card';el('small',label,c);const v=el('p',value,c);v.className='fin82-value';return c}
 async function refresh(){if(busy||changing||!wrap.isConnected)return;busy=true;try{
 const settings=await checked(db.from('finance_settings').select('approved_balance,visible').eq('id',1).single());
 const rows=[];for(let offset=0;;offset+=500){const page=await checked(db.from('transactions').select('id,kind,amount,title,status').order('id').range(offset,offset+499));rows.push(...page);if(page.length<500)break}
 if(!wrap.isConnected)return;
 visible=settings.visible;visibility.textContent=visible?'Hide balance from members':'Show balance to members';visibility.disabled=false;
 const sum=(kind,state)=>rows.filter(r=>r.kind===kind&&r.status===state).reduce((n,r)=>n+Number(r.amount),0);
 const income=sum('income','approved'),expense=sum('expense','approved'),pending=sum('income','pending'),pendingExpense=sum('expense','pending');
 const next=document.createElement('div');const balance=el('article','',next);balance.className='fin82-card';el('h3','Current Society Balance',balance);el('h2',money(settings.approved_balance),balance);
 const grid=el('div','',next);grid.className='fin82-grid';grid.style.marginTop='12px';card(grid,'Total Income',money(income));card(grid,'Total Expenses',money(expense));card(grid,'Pending Income',money(pending));card(grid,'Pending Expenses',money(pendingExpense));
 const charts=el('div','',next);charts.className='fin82-charts';
 const d=card(charts,'Fund allocation','');const net=income-expense;const donut=el('div','',d);donut.className='fin82-donut';const spent=income>0?Math.max(0,Math.min(100,expense/income*100)):0;donut.style.background=income>0?'conic-gradient(#fb7185 0 '+spent+'%,#34d399 '+spent+'% 100%)':expense>0?'#fb7185':'#38516c';const center=el('div','',donut);el('strong',income>0?(net/income*100).toFixed(1)+'%':'—',center);el('small','Net margin',center);donut.setAttribute('role','img');donut.setAttribute('aria-label','Expenses '+money(expense)+', net balance '+money(net));
 const legend=el('div','',d);legend.className='fin82-legend';for(const [name,value,color] of [['Expenses',expense,'#fb7185'],[net<0?'Deficit':'Remaining balance',Math.abs(net),'#34d399']]){const line=el('div','',legend);const dot=el('i','',line);dot.style.background=color;el('span',name,line);el('strong',money(value),line)}
 const comparison=card(charts,'Financial overview','');const barArea=el('div','',comparison);barArea.className='fin82-bar-area';const maximum=Math.max(income,expense,Math.abs(net),pending,pendingExpense,1);for(const [name,value,color] of [['Income',income,'#38bdf8'],['Expenses',expense,'#fb7185'],[net<0?'Deficit':'Balance',Math.abs(net),net<0?'#fb7185':'#34d399'],['Pending income',pending,'#fbbf24'],['Pending expenses',pendingExpense,'#a78bfa']]){const group=el('div','',barArea);group.className='fin82-bar-group';const line=el('div','',group);line.className='fin82-bar-label';el('span',name,line);el('strong',money(value),line);const track=el('div','',group);track.className='fin82-bar-track';const fill=el('div','',track);fill.style.background=color;fill.style.width=(value/maximum*100)+'%';track.setAttribute('role','img');track.setAttribute('aria-label',name+' '+money(value))}
 const outstanding=card(next,'Outstanding Income','');outstanding.style.marginTop='12px';const pendingRows=rows.filter(r=>r.kind==='income'&&r.status==='pending');if(!pendingRows.length)el('p','No outstanding income.',outstanding);for(const row of pendingRows)el('p',row.title+' • '+money(row.amount),outstanding);
 const breakdown=el('div','',next);breakdown.className='fin82-breakdown';for(const [kind,label,total] of [['income','Income breakdown',income],['expense','Expense breakdown',expense]]){const c=card(breakdown,label,'');const grouped=new Map();for(const row of rows.filter(x=>x.kind===kind&&x.status==='approved'))grouped.set(row.title||'Other',(grouped.get(row.title||'Other')||0)+Number(row.amount));for(const [name,value] of [...grouped.entries()].sort((a,b)=>b[1]-a[1]).slice(0,8)){el('p',name+' • '+money(value),c);const track=el('div','',c);track.className='fin82-track';const bar=el('div','',track);bar.style.width=(total>0?Math.min(100,value/total*100):0)+'%'}}
 content.replaceChildren(next);feedback.textContent='Updated '+new Date().toLocaleTimeString('en-LK',{timeZone:'Asia/Colombo'})+' • Society balance '+(visible?'visible to':'hidden from')+' general members.';
 }catch(e){feedback.textContent='Financial data unavailable or stale: '+e.message;}finally{busy=false}}
 visibility.onclick=async()=>{if(visible===null||busy||changing)return;const next=!visible;if(!confirm(next?'Show total society balance to general members?':'Hide total society balance from general members?'))return;changing=true;visibility.disabled=true;try{await checked(db.from('finance_settings').update({visible:next}).eq('id',1).select('id').single());visible=next;}catch(e){status(e.message)}finally{changing=false;visibility.disabled=false;await refresh()}};
 await refresh();if(wrap.isConnected){timer=setInterval(()=>{if(!wrap.isConnected){clearInterval(timer);return}if(!document.hidden)refresh()},15000);}
}

const dynamicRoleRows=new Map();
async function loadDynamicRoles(){const rows=await checked(db.from('society_designations').select('id,name,active,login_key,permissions').order('name'));dynamicRoleRows.clear();for(const row of rows){if(row.login_key)dynamicRoleRows.set(row.login_key,row);if(row.login_key?.startsWith('custom_'))roles[row.login_key]='portals/member.html'}return rows}
function roleName(k){return ({'event-head':'Head of Events','marketing':'Head of Marketing','faculty-reviewer':'Lecturer','super_admin':'Super Admin','member':'General Member','designer':'Designer','vice-president':'Vice President','assistant-secretary':'Assistant Secretary','assistant-treasurer':'Assistant Treasurer','social-media':'Social Media Manager','public_page_controller':'Public Page Controller'})[k]||dynamicRoleRows.get(k)?.name||nice(k)}
function coreDefaults85(role,key){const leadership=['president','vice-president'].includes(role),secretary=['secretary','assistant-secretary'].includes(role),finance=['treasurer','assistant-treasurer'].includes(role),controller=role==='public_page_controller',member=role==='member';let view=false,add=false,edit=false,del=false;if(key==='events'){view=true;add=leadership||finance||controller||role==='event-head';edit=leadership||controller||role==='event-head';del=leadership||role==='event-head'}if(key==='notices')view=true;if(key==='documents'){view=!member&&!controller;add=edit=del=leadership||secretary}if(key==='important_dates'){view=!member&&!controller;add=edit=del=leadership||role==='marketing'}if(key==='transactions'){view=leadership||finance;add=edit=del=finance||role==='president'}return {view,add,edit,delete:del}}
function roleActive85(key){return dynamicRoleRows.get(key)?.active!==false}
function roleOverride85(p,key){return p.role==='super_admin'?null:dynamicRoleRows.get(p.role)?.permissions?.[key]||null}
const reviewModules110=[["meeting_minutes","Meetings"],["budgets","Budget Reports"],["event_proposals","Event Proposals"],["event_tasks","Event Management / Tasks"],["event_resources","Event Resources"],["event_milestones","Event Milestones"],["event_feedback","Event Feedback"],["event_committees","Event Committees"],["event_participants","Event Participants"],["attendance_sessions","Attendance Sessions"],["attendance_records","Attendance Records"],["cs_artwork72","Artwork Workspace / Reviews"],["cs_brand72","Brand Library (records)"],["social_posts","Social Media Posts"],["post_approvals","Post Approval History"],["social_analytics","Social Media Analytics"],["website_content","Website Controller (content records)"],["website_inquiries","Contact Form Inquiries"],["email_templates","Email Templates"],["lecturer_ideas103","Lecturer Ideas"],["marketing_assignments","Design Assignments"],["profiles","Executive & General Member Accounts (profiles)"],["audit_logs","Audit Logs"],["ai_caption_history","AI Caption History"]];
const writableReview111=new Set(["meeting_minutes","budgets","event_resources","event_milestones","event_feedback","event_committees","event_participants","attendance_sessions","attendance_records","social_analytics","email_templates","website_content"]);
async function temporaryAdmin112(host){
 const box=el('section','',host);el('h2','Temporary Admin Access',box);el('p','Create separate time-limited administrator accounts. Main Super Admin and security settings remain protected. Share the initial password privately; first login requires a new password.',box);
 const f=el('form','',box);function field(name,label,type='text'){const i=el('input','',el('label',label,f));i.name=name;i.type=type;i.required=true;return i}
 const name=field('full_name','Full name');name.maxLength=150;
 const email=field('email','Email address','email');email.maxLength=254;
 const password=field('password','Temporary password','password');password.minLength=8;password.maxLength=128;password.autocomplete='new-password';
 const duration=el('select','',el('label','Access duration',f));duration.name='hours';for(const [h,l] of [[1,'1 hour'],[12,'12 hours'],[24,'24 hours'],[48,'48 hours'],[168,'7 days']])duration.append(new Option(l,String(h)));duration.value='24';
 const submit=el('button','Create Temporary Admin',f);submit.type='submit';const list=el('section','',box);
 const rpc=async(action,data={})=>{const x=await adminInvoke56({body:{action,...data}});if(!x.ok)throw Error(x.error||'Operation failed');return x};
 const date=v=>new Date(v).toLocaleString('en-GB',{timeZone:'Asia/Colombo'});
 async function load(){const x=await rpc('temporary_list');list.replaceChildren();el('h3','Temporary Admin accounts',list);btn('Refresh',load,list);if(!x.accounts.length)el('p','No temporary administrators.',list);for(const a of x.accounts){const c=el('article','',list);el('h3',a.full_name,c);el('p',a.email,c);const active=!a.revoked_at&&Date.parse(a.expires_at)>Date.now();el('p',a.revoked_at?'Revoked':active?'Active':'Expired',c);el('p','Expires (Sri Lanka): '+date(a.expires_at),c);
 if(active){btn('Extend access',async()=>{const hours=prompt('Set access duration from now: 1, 12, 24, 48 or 168 hours','24');if(hours===null)return;if(![1,12,24,48,168].includes(Number(hours)))throw Error('Choose a supported duration.');await rpc('temporary_extend',{id:a.user_id,hours:Number(hours)});await load();status('Access extended.')},c);btn('Revoke access',async()=>{if(!confirm('Revoke access immediately for '+a.full_name+'?'))return;await rpc('temporary_revoke',{id:a.user_id});await load();status('Access revoked.')},c)}
 btn('Delete account',async()=>{if(!confirm('Permanently delete temporary account '+a.full_name+'? Access will be revoked immediately.'))return;try{await rpc('temporary_delete',{id:a.user_id});status('Temporary account deleted.')}finally{await load()}},c);
 }}
 f.onsubmit=async e=>{e.preventDefault();if(!confirm('Create temporary admin access for '+email.value+'?'))return;submit.disabled=true;try{const x=await rpc('temporary_create',{full_name:name.value,email:email.value,password:password.value,hours:Number(duration.value)});f.reset();duration.value='24';await load();status('Temporary Admin created. Expires: '+date(x.expires_at))}catch(e){status(e.message)}finally{password.value='';submit.disabled=false}};
 await load();
}
async function designationManager83(host){
 const box=el('section','',host);el('h2','Roles & Permissions',box);el('p','Edit permissions for existing and custom roles. Unchanged modules retain their existing settings. Retiring a role suspends its active accounts without deleting history.',box);
 const picker=el('select','',el('label','Select role',box));const editor=el('div','',box);let rows=[];
 const supported=[['events','Events'],['notices','Notice Board'],['documents','Documents'],['important_dates','Calendar'],['transactions','Income & Expenses']];
 async function refresh(wanted=''){rows=(await loadDynamicRoles()).filter(row=>!!row.login_key&&row.login_key!==TEMP_ADMIN112);picker.replaceChildren(new Option('+ Create new role',''));for(const row of rows)picker.append(new Option(row.name+(row.active?'':' (Inactive)'),row.id));picker.value=wanted;render()}
 function render(){editor.replaceChildren();const row=rows.find(x=>x.id===picker.value),core=row?.login_key&&!row.login_key.startsWith('custom_');const f=el('form','',editor),name=el('input','',el('label','Role name',f));name.required=true;name.maxLength=150;name.value=row?.name||'';if(row?.login_key==='super_admin')name.disabled=true;
 const protectedRole=row?.login_key==='super_admin';const controls={},defaults={};if(protectedRole){el('p','Super Admin is protected.',f)}else{el('h3','Dashboard permissions',f);if(!core){el('p','Choose View, Add, Edit and Delete independently for supported records. Protected workflows, account changes and audit history remain read-only.',f);const tools=el('div','',f);btn('Select all review access',()=>{for(const ops of Object.values(controls))if(ops.view)ops.view.checked=true},tools);btn('Select all supported permissions',()=>{if(!confirm('Grant every supported permission, including record deletion?'))return;for(const ops of Object.values(controls))for(const i of Object.values(ops))i.checked=true},tools);btn('Clear all access',()=>{for(const ops of Object.values(controls))for(const i of Object.values(ops))i.checked=false},tools)}for(const [key,label] of [...supported,...(core?[]:reviewModules110)]){const c=el('article','',f);el('strong',label,c);controls[key]={};for(const op of ((key==='notices'||(reviewModules110.some(x=>x[0]===key)&&!writableReview111.has(key)))?['view']:['view','add','edit','delete'])){const l=el('label',nice(op),c),i=el('input','',l);i.type='checkbox';const baseline=core?coreDefaults85(row.login_key,key):{};i.checked=(row?.permissions?.[key]||baseline)[op]===true;defaults[key]=baseline;controls[key][op]=i;if(op!=='view')i.onchange=()=>{if(i.checked)controls[key].view.checked=true};else i.onchange=()=>{if(!i.checked)for(const [k,v] of Object.entries(controls[key]))if(k!=='view')v.checked=false}}}}
 const save=el('button','Save Role & Permissions',f);save.type='submit';save.disabled=row?.login_key==='super_admin';f.onsubmit=async e=>{e.preventDefault();save.disabled=true;try{const payload={name:name.value.trim()};if(!payload.name)throw Error('Role name required');if(!protectedRole){payload.login_key=row?.login_key||'custom_'+crypto.randomUUID().replaceAll('-','');payload.permissions={...row?.permissions};for(const [key,ops] of Object.entries(controls)){const chosen=Object.fromEntries(Object.entries(ops).map(([k,v])=>[k,v.checked]));if(!chosen.view)for(const op of ['add','edit','delete'])chosen[op]=false;if(!core||row?.permissions?.[key]||Object.keys(ops).some(k=>chosen[k]!==!!defaults[key]?.[k]))payload.permissions[key]=chosen;}}const result=await checked((row?db.from('society_designations').update(payload).eq('id',row.id):db.from('society_designations').insert(payload)).select('id').single());await refresh(result.id);status('Role saved.')}catch(e){status(e.message)}finally{save.disabled=false}};
 if(row&&!protectedRole)btn(row.active?'Deactivate':'Reactivate',async()=>{if(!confirm((row.active?'Deactivate':'Reactivate')+' '+row.name+'? Deactivating suspends all active accounts in this role. Reactivation does not automatically reactivate accounts. History is retained.'))return;await checked(db.from('society_designations').update({active:!row.active}).eq('id',row.id).select('id').single());await refresh(row.id)},editor);
 }
 picker.onchange=render;await refresh();
}
async function notificationCount93(id){try{const {count,error}=await db.from('notifications').select('id',{count:'exact',head:true}).eq('recipient',id).is('read_at',null);if(error)return;for(const b of document.querySelectorAll('#portalNavigation button,[data-page="notifications"]')){if(b.dataset.page!=='notifications'&&!b.textContent.trim().startsWith('Notifications'))continue;let n=b.querySelector('.cs-notification-count');if(!n){n=el('span','',b);n.className='cs-notification-count';n.style.cssText='display:inline-block;margin-left:8px;background:#dbeafe;color:#153a68;font-size:11px;font-weight:700;padding:2px 7px;border-radius:12px';}n.textContent=count>99?'99+':String(count||0);n.style.display=count?'inline-block':'none';b.setAttribute('aria-label','Notifications'+(count?' — '+count+' unread':''));}}catch{}}
function watchNotifications93(id){notificationCount93(id);const timer=setInterval(()=>{if(!document.hidden)notificationCount93(id)},20000);window.addEventListener('pagehide',()=>clearInterval(timer),{once:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)notificationCount93(id)});}
async function notificationCenter93(id){const host=el('section','');el('h2','Notification Center',host);const summary=el('p','',host),tools=el('div','',host),list=el('div','',host);tools.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin:12px 0';let unreadOnly=false,page=0;const filter=btn('Unread only',async()=>{unreadOnly=!unreadOnly;page=0;filter.textContent=unreadOnly?'Show all':'Unread only';await load()},tools);btn('Refresh',()=>load(),tools);btn('Mark all as read',async()=>{await checked(db.from('notifications').update({read_at:new Date().toISOString()}).eq('recipient',id).is('read_at',null));await load()},tools);const pagination=el('div','',host);async function load(){let q=db.from('notifications').select('id,title,body,created_at,read_at',{count:'exact'}).eq('recipient',id).order('created_at',{ascending:false}).order('id',{ascending:false}).range(page*30,page*30+29);if(unreadOnly)q=q.is('read_at',null);const {data,count,error}=await q;if(error)throw Error(error.message);if(!host.isConnected)return;if(!data.length&&page>0){page--;return load()}list.replaceChildren();pagination.replaceChildren();summary.textContent=(count||0)+(unreadOnly?' unread':' total')+' notifications';if(!data.length)el('p','No notifications to display.',list);for(const r of data){const c=el('article','',list);if(!r.read_at)c.style.borderLeft='3px solid #71c3ff';el('small',(r.read_at?'Read':'New')+(r.created_at?' • '+new Date(r.created_at).toLocaleString('en-GB',{timeZone:'Asia/Colombo'}):''),c);el('h3',r.title,c);el('p',r.body,c).style.whiteSpace='pre-wrap';if(!r.read_at)btn('Mark as read',async()=>{await checked(db.from('notifications').update({read_at:new Date().toISOString()}).eq('id',r.id).eq('recipient',id).select('id').single());await load()},c)}if(page>0)btn('Previous',async()=>{page--;await load()},pagination);if((page+1)*30<(count||0))btn('Next',async()=>{page++;await load()},pagination);await notificationCount93(id)}await load()}
function installMobileNav(sidebar,menu){
 const mobileNavStyle=document.createElement('style');mobileNavStyle.textContent='@media(max-width:900px){body.portal-page #portalSidebar{display:block!important;position:fixed!important;top:0!important;left:0!important;bottom:0!important;height:100dvh!important;max-height:100dvh!important;z-index:12000!important;overflow-y:auto!important;visibility:hidden!important;transform:translateX(-105%)!important}body.portal-page #portalSidebar.v53-open{visibility:visible!important;transform:translateX(0)!important}body.portal-page #portalMenu{display:block!important;touch-action:manipulation;cursor:pointer}body.portal-page #portalSidebar .cs-mobile-close{display:block!important;margin:0 0 12px auto;min-height:44px;min-width:44px}}@media(min-width:901px){body.portal-page #portalSidebar .cs-mobile-close{display:none!important}}';document.head.append(mobileNavStyle);
 function closeMobileNav(){sidebar.classList.remove('v53-open','open','cs-mobile-open');menu.setAttribute('aria-expanded','false')}
 menu.type='button';menu.setAttribute('aria-controls','portalSidebar');menu.onclick=()=>{const next=!sidebar.classList.contains('v53-open');if(next){sidebar.classList.add('v53-open','open','cs-mobile-open');menu.setAttribute('aria-expanded','true')}else closeMobileNav()};
 const mobileClose=document.createElement('button');mobileClose.type='button';mobileClose.className='cs-mobile-close';mobileClose.textContent='✕ Close menu';mobileClose.setAttribute('aria-label','Close navigation');mobileClose.onclick=closeMobileNav;sidebar.prepend(mobileClose);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMobileNav()});
 return closeMobileNav;
}
async function customDashboard84(p,role){
 const nav=document.querySelector('#portalNavigation'),title=document.querySelector('#pageTitle');document.querySelector('#sidebarRole').textContent=role.name;document.querySelector('.sidebar-profile small').textContent=p.full_name;document.querySelector('#sidebarAvatar').textContent=p.full_name[0];document.querySelector('#topAvatar').textContent=p.full_name[0];const closeMobileNav=installMobileNav(document.querySelector('#portalSidebar'),document.querySelector('#portalMenu'));const items=[];let busy=false;function add(label,fn){const b=el('button',label,nav);b.type='button';b.className='portal-nav';b.dataset.icon=csGlobalIcon(label);const open=async()=>{if(busy)return;busy=true;try{closeMobileNav();nav.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));title.textContent=label;root.replaceChildren();status('');await fn()}catch(e){status(e.message)}finally{busy=false}};b.onclick=open;items.push(open)}
 if(p.role===TEMP_ADMIN112){const verify=async()=>{try{if(!await checked(db.rpc('cs_temporary_access_valid112'))){await db.auth.signOut({scope:'local'});go('login.html?temporary=expired')}}catch(e){status('Temporary access could not be checked. Please refresh.')}};const timer=setInterval(verify,15000);window.addEventListener('pagehide',()=>clearInterval(timer),{once:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)verify()});}
 add('Dashboard',async()=>{el('h2','Welcome, '+p.full_name);el('p',role.name+' | CS-CONNECT');if(p.role===TEMP_ADMIN112)el('p','Time-limited access. Administrator accounts, role settings and protected approvals cannot be changed.');if(role.permissions?.notices?.view)await noticeBoard81(root)});
 if(role.permissions?.notices?.view)add('Notice Board',()=>noticeBoard81(root));

 for(const [key,label] of [['events','Events'],['documents','Documents'],['important_dates','Calendar'],['transactions','Income & Expenses']]){const perm=role.permissions?.[key];if(!perm?.view)continue;const def=modules.find(x=>x[0]===key);if(def)add(label,()=>customRecords84(key,label,def[4],perm))}
 for(const [key,label] of reviewModules110){const perm=role.permissions?.[key];if(!perm?.view)continue;const def=modules.find(x=>x[0]===key);if(writableReview111.has(key)&&def){let fields=def[4];if(key==='budgets')fields=[...fields,sel('kind',['income','expense'])];if(key==='event_participants')fields=fields.map(x=>({...x,required:true}));if(key==='attendance_records')fields=fields.map(x=>({...x,required:true}));add(label,()=>customRecords84(key,label,fields,perm));}else add(label,()=>customReview110(key,label));}
 add('My Attendance',()=>ownAttendance101(root,p.id));
 if(p.role!==TEMP_ADMIN112)add('Executive Polls',()=>executivePolls106(root));
 add('Notifications',()=>notificationCenter93(p.id));watchNotifications93(p.id);
 add('Profile',async()=>{el('h2',p.full_name);el('p',role.name);const a=el('a','Change password');a.href='forgot-password.html'});
 document.querySelector('#logoutButton').onclick=async()=>{await checked(db.auth.signOut({scope:'local'}));go('login.html')};for(const b of document.querySelectorAll('[data-page]'))b.onclick=()=>{if(b.dataset.page==='notifications')items[items.length-2]();else items[items.length-1]()};await items[0]();
}
async function customReview110(key,label){const host=el('section','');el('h2',label,host);el('p','Read-only review access.',host);const rows=await checked(db.from(key).select('*').order('created_at',{ascending:false}).limit(500));if(!rows.length)el('p','No records available.',host);const search=el('input','',host);search.type='search';search.placeholder='Search records';const list=el('div','',host);const cards=[];for(const row of rows){const c=el('article','',list);el('h3',row.title||row.full_name||row.name||row.slug||row.action||label,c);for(const [k,v] of Object.entries(row)){if(v==null||v===''||['id','created_by','updated_by','avatar_path','phone','bio'].includes(k))continue;el('p',nice(k)+': '+format55(k,v),c)}cards.push(c)}search.oninput=()=>{for(const c of cards)c.style.display=c.textContent.toLowerCase().includes(search.value.toLowerCase())?'':'none'}}
async function customRecords84(key,label,fields,perm){const host=el('section','');el('h2',label,host);const editor=el('div','',host),list=el('div','',host);async function refresh(){editor.replaceChildren();list.replaceChildren();const rows=await checked(db.from(key).select('*').order('created_at',{ascending:false}).limit(500));if(!rows.length)el('p','No records yet.',list);for(const row of rows){const c=el('article','',list);el('h3',row.title||row.slug||row.id||label,c);for(const f of fields)if(row[f.n]!=null)el('p',nice(f.n)+': '+format55(f.n,row[f.n]),c);if(perm.edit)btn('Edit',()=>{editor.replaceChildren();return recordForm(editor,fields,row,async v=>{await checked(db.from(key).update(v).eq('id',row.id).select('id').single());await refresh()})},c);if(perm.delete)btn('Delete',async()=>{if(!confirm('Permanently delete this record?'))return;await checked(db.from(key).delete().eq('id',row.id).select('id').single());await refresh()},c)}}if(perm.add)btn('+ Add record',()=>{editor.replaceChildren();return recordForm(editor,fields,null,async v=>{await checked(db.from(key).insert(v));await refresh()})},host);btn('Refresh',refresh,host);await refresh()}

async function eventWorkspace96(p,section='management'){
 const leadership=['super_admin','president','vice-president'].includes(p.role);
 const host=el('section','');const top=el('div','',host);top.className='cs55-toolbar';const body=el('div','',host);
 const editable=['draft','changes_requested','rejected'];const labels={draft:'Draft',submitted:'Awaiting approval',changes_requested:'Changes requested',approved:'Approved / organizing',rejected:'Rejected',completion_requested:'Awaiting final approval',completed:'Completed'};
 const proposals=()=>checked(db.from('event_proposals').select('*').order('created_at',{ascending:false}).limit(500));
 const tasks=id=>checked(db.from('event_tasks').select('*').eq('event_id',id).order('created_at').order('id').limit(500));
 const change=async(row,next,note)=>{const payload={status:next};if(note!==undefined)payload.review_note=note;await checked(db.from('event_proposals').update(payload).eq('id',row.id).eq('status',row.status).select('id').single());};
 const fmt=d=>d?new Date(d).toLocaleString('en-GB',{timeZone:'Asia/Colombo'}):'Not specified';
 const permitted=row=>leadership||row.created_by===p.id;
 function info(parent,row){el('h3',row.title,parent);el('p',labels[row.status]||row.status,parent);el('p','Proposed date: '+(row.proposed_date||'Not specified')+' | Venue: '+(row.venue||'Not specified'),parent);for(const [label,value] of [['Objectives',row.objectives],['Description',row.description],['Resources',row.resources],['Estimated budget (LKR)',row.estimated_budget],['Leadership comments',row.review_note]])if(value!=null&&value!=='')el('p',label+': '+value,parent)}
 async function proposalForm(row=null){body.replaceChildren();btn('Back',show,body);await recordForm(body,[textf('title',true),longf('objectives'),date('proposed_date'),textf('venue'),longf('description'),num('estimated_budget'),longf('resources')],row,async v=>{if(!v.title.trim()||!v.proposed_date||!v.objectives.trim())throw Error('Enter title, date and objectives.');if(row)await checked(db.from('event_proposals').update(v).eq('id',row.id).eq('status',row.status).select('id').single());else await checked(db.from('event_proposals').insert({...v,status:'draft'}));await show()})}
 async function checklist(row){body.replaceChildren();btn('Back to events',show,body);info(body,row);const items=await tasks(row.event_id);const done=items.filter(t=>t.status==='completed').length,percentage=items.length?Math.round(done/items.length*100):0;const summary=el('article','',body);el('h2',percentage+'% complete',summary);el('p',done+' of '+items.length+' tasks completed • '+items.filter(t=>t.status!=='completed'&&t.deadline&&Date.parse(t.deadline)<Date.now()).length+' overdue',summary);const progress=el('progress','',summary);progress.max=100;progress.value=percentage;progress.style.width='100%';const canEdit=row.status==='approved'&&permitted(row);const editor=el('div','',body);
 async function taskForm(t=null){editor.replaceChildren();await recordForm(editor,[textf('title',true),longf('details'),dt('deadline'),sel('priority',['low','normal','high','urgent']),longf('progress_note')],t,async v=>{if(!v.title.trim())throw Error('Task title required');if(t)await checked(db.from('event_tasks').update(v).eq('id',t.id).eq('event_id',row.event_id).select('id').single());else await checked(db.from('event_tasks').insert({...v,event_id:row.event_id,status:'pending'}));await checklist(row)})}
 if(canEdit)btn('+ Add checklist task',()=>taskForm(),body);
 for(const t of items){const c=el('article','',body);const label=el('label','',c);label.style.cssText='display:flex;align-items:center;gap:12px';const tick=el('input','',label);tick.type='checkbox';tick.style.width='auto';tick.checked=t.status==='completed';tick.disabled=!canEdit;const title=el('strong',t.title,label);if(tick.checked)title.style.textDecoration='line-through';tick.onchange=async()=>{tick.disabled=true;try{await checked(db.from('event_tasks').update({status:tick.checked?'completed':'pending'}).eq('id',t.id).eq('event_id',row.event_id).select('id').single());await checklist(row)}catch(e){tick.checked=!tick.checked;tick.disabled=false;status(e.message)}};el('p','Priority: '+t.priority+' | Deadline: '+fmt(t.deadline),c);if(t.details)el('p',t.details,c);if(t.progress_note)el('p','Progress note: '+t.progress_note,c);if(canEdit){btn('Edit task',()=>taskForm(t),c);btn('Delete task',async()=>{if(!confirm('Delete this checklist task?'))return;await checked(db.from('event_tasks').delete().eq('id',t.id).eq('event_id',row.event_id).select('id').single());await checklist(row)},c)}}
 if(!items.length)el('p','No checklist tasks yet. Add tasks to track progress.',body);
 btn('Download progress report',()=>downloadCSV('event-progress-'+row.id,items.map(t=>({Event:row.title,Task:t.title,Status:t.status,Priority:t.priority,Deadline:t.deadline,Note:t.progress_note,Completion:percentage+'%'}))),body);
 if(canEdit&&items.length&&done===items.length)btn('Submit completion to President',async()=>{if(confirm('Submit event for final review?')){await change(row,'completion_requested');await show()}},body);
 if(leadership&&row.status==='completion_requested'){btn('Confirm event completion',async()=>{if(confirm('Confirm final completion?')){await change(row,'completed','Event completion approved.');await show()}},body);btn('Return for further work',async()=>{const note=prompt('Reason for returning the event:');if(note===null||!note.trim())return;await change(row,'approved',note);await show()},body)}
 }
 async function show(){body.replaceChildren();const rows=await proposals();if(section==='proposals'){el('h2','Event Proposals',body);btn('+ New proposal',()=>proposalForm(),body);for(const row of rows){const c=el('article','',body);info(c,row);if(editable.includes(row.status)&&permitted(row)){btn('Edit proposal',()=>proposalForm(row),c);btn('Submit to President',async()=>{if(confirm('Submit this proposal for approval?')){await change(row,'submitted');await show()}},c);btn('Delete draft',async()=>{if(confirm('Delete this proposal?')){await checked(db.from('event_proposals').delete().eq('id',row.id).eq('status',row.status).select('id').single());await show()}},c)}if(leadership&&row.status==='submitted'){for(const [name,next] of [['Approve proposal','approved'],['Request changes','changes_requested'],['Reject proposal','rejected']])btn(name,async()=>{const note=prompt('Review comments'+(next==='approved'?' (optional)':' (required)')+':','');if(note===null||(next!=='approved'&&!note.trim()))return;if(confirm(name+'?')){await change(row,next,note);await show()}},c)}if(row.event_id)btn('Open event checklist',()=>checklist(row),c)}if(!rows.length)el('p','No proposals yet.',body);return}
 const approved=rows.filter(r=>r.event_id&&['approved','completion_requested','completed'].includes(r.status));el('h2',section==='calendar'?'Event calendar':section==='reports'?'Event reports':'Approved event workspace',body);if(!approved.length)el('p','No approved proposals. Create and submit a proposal first.',body);
 for(const row of approved){const items=await tasks(row.event_id);const done=items.filter(t=>t.status==='completed').length;const c=el('article','',body);info(c,row);el('p',done+'/'+items.length+' tasks completed • '+(items.length?Math.round(done/items.length*100):0)+'%',c);if(section==='calendar')for(const t of items.filter(x=>x.deadline).sort((a,b)=>Date.parse(a.deadline)-Date.parse(b.deadline)))el('p',fmt(t.deadline)+' — '+t.title+' ('+t.status+')',c);btn('Open event checklist',()=>checklist(row),c);if(section==='reports')btn('Download report',()=>downloadCSV('event-report-'+row.id,[{Event:row.title,Date:row.proposed_date,Venue:row.venue,Status:row.status,Tasks:items.length,Completed:done,Progress:items.length?Math.round(done/items.length*100)+'%':'0%'},...items.map(t=>({Event:row.title,Date:t.deadline,Venue:'',Status:t.status,Tasks:t.title,Completed:t.status==='completed'?'Yes':'No',Progress:t.progress_note||''}))]),c)}
 }
 btn('Refresh',show,top);await show();
}
async function leadershipOverview101(host,openPage,showFinance){
 const section=el('section','',host);el('h2','Society Overview',section);const grid=el('div','',section);grid.className='quick-access-grid';
 async function count(table,filter){let q=db.from(table).select('id',{count:'exact',head:true});q=filter(q);const {count,error}=await q;if(error)throw Error(error.message);return count??0}
 function card(label,value,page){const c=el('article','',grid);el('h3',label,c);el('h2',String(value),c);if(page)btn('Open',()=>openPage(page),c)}
 const queries=[['Active General Members','profiles',q=>q.eq('role','member').eq('status','active'),'General member accounts'],['Pending Membership Requests','profiles',q=>q.eq('role','member').eq('status','pending'),'Membership approvals'],['Event Approval Pending','event_proposals',q=>q.in('status',['submitted','completion_requested']),'Event Proposals'],['Artwork Approval Pending','cs_artwork72',q=>q.eq('status','pending_approval'),'Artwork approvals'],['Designer Tasks Pending','cs_artwork72',q=>q.in('status',['assigned','in_progress','revision']),'Artwork approvals']];
 if(showFinance){try{const balance=await checked(db.from('finance_settings').select('approved_balance').eq('id',1).single());const pending=await checked(db.rpc('cs_pending_income_summary97'));const money=n=>new Intl.NumberFormat('en-LK',{style:'currency',currency:'LKR'}).format(Number(n));card('Current Society Balance',money(balance.approved_balance),'Financial Dashboard');card('Pending Income',money(pending.total),'Financial Dashboard')}catch(e){el('p','Financial overview unavailable: '+e.message,section)}}
 for(const [label,table,filter,page] of queries){try{card(label,await count(table,filter),page)}catch(e){card(label,'Unavailable',page)}}
 for(const state of ['pending','approved','rejected']){try{card('Lecturer Artwork '+nice(state),await count('cs_artwork72',q=>q.eq('lecturer_status',state)),'Artwork approvals')}catch(e){card('Lecturer Artwork '+nice(state),'Unavailable','Artwork approvals')}}
 try{const latest=await checked(db.from('attendance_sessions').select('id,title,saved_at').not('saved_at','is',null).order('saved_at',{ascending:false}).limit(1));if(latest.length){el('p','Latest recorded attendance: '+latest[0].title,section);for(const [group,label] of [['general','General Member'],['executive','Executive']]){const total=await count('attendance_records',q=>q.eq('session_id',latest[0].id).eq('attendance_group',group));const present=await count('attendance_records',q=>q.eq('session_id',latest[0].id).eq('attendance_group',group).eq('status','present'));card(label+' Attendance',present+' / '+total,'Attendance Overview')}}else{card('General Member Attendance','No recorded session','Attendance Overview');card('Executive Attendance','No recorded session','Attendance Overview')}}catch(e){el('p','Attendance overview unavailable: '+e.message,section)}
}
async function ownAttendance101(host,id){const section=el('section','',host);el('h2','My Attendance',section);el('p','Attendance is recorded by the Secretary. Your records are read-only.',section);const rows=[];for(let offset=0;;offset+=500){const page=await checked(db.from('attendance_records').select('status,recorded_at,session_id,attendance_sessions(title,starts_at)').eq('member_id',id).order('recorded_at',{ascending:false}).order('id').range(offset,offset+499));rows.push(...page);if(page.length<500)break}for(const row of rows){const c=el('article','',section);el('h3',row.attendance_sessions?.title||'Attendance session',c);el('p',new Date(row.attendance_sessions?.starts_at||row.recorded_at).toLocaleString('en-GB',{timeZone:'Asia/Colombo'}),c);const state=el('strong',nice(row.status),c);state.style.color=row.status==='present'?'#22c55e':row.status==='absent'?'#ef4444':'#eab308'}if(!rows.length)el('p','No saved attendance records.',section)}
async function attendanceWorkspace101(host,manage){const section=el('section','',host);const body=el('div','',section);body.className='cs-attendance-roster';const style=el('style','',section);style.textContent=`.cs-attendance-roster .att-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0 10px}.cs-attendance-roster .att-tabs button[aria-pressed=true]{background:#2563eb!important;border-color:#60a5fa!important}.cs-attendance-roster .att-list{display:grid;gap:7px;margin:12px 0 18px}.cs-attendance-roster .att-row{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;padding:12px 16px!important;margin:0!important;min-height:0!important;border-radius:10px!important;text-align:left!important}.cs-attendance-roster .att-person{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:3px!important;flex:1;min-width:0;text-align:left!important}.cs-attendance-roster .att-person strong{overflow-wrap:anywhere}.cs-attendance-roster .att-person small{opacity:.75}.cs-attendance-roster .att-check{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-end!important;gap:8px!important;width:auto!important;margin:0!important;min-width:0!important}.cs-attendance-roster .att-check input[type=checkbox]{appearance:auto!important;width:19px!important;height:19px!important;min-height:0!important;margin:0!important;accent-color:#22c55e}.cs-attendance-roster .att-row[data-present=true]{border-color:#319b73!important;background:rgba(34,197,94,.09)!important}.cs-attendance-roster .att-summary{font-weight:600;margin:10px 0}.cs-attendance-roster .att-check span{font-size:13px;white-space:nowrap}@media(max-width:480px){.cs-attendance-roster .att-row{padding:10px!important}.cs-attendance-roster .att-tabs button{flex:1}.cs-attendance-roster .att-check span{font-size:11px}}`;
 async function sessions(){body.replaceChildren();el('h2',manage?'Attendance Management':'Attendance Overview',body);if(manage)btn('+ Open attendance session',async()=>{body.replaceChildren();btn('Back',sessions,body);await recordForm(body,[textf('title',true),fk('event_id','events'),dt('starts_at')],null,async v=>{if(!v.title.trim())throw Error('Session title required');await checked(db.from('attendance_sessions').insert({...v,starts_at:v.starts_at||new Date().toISOString(),closed:false}));await sessions()})},body);const rows=await checked(db.from('attendance_sessions').select('id,title,starts_at,closed,saved_at').order('starts_at',{ascending:false}).limit(500));for(const row of rows){const c=el('article','',body);el('h3',row.title,c);el('p',new Date(row.starts_at).toLocaleString('en-GB',{timeZone:'Asia/Colombo'})+' • '+(row.closed?'Closed':row.saved_at?'Saved / Open':'Open / Not saved'),c);btn(manage?'Open attendance roster':'View attendance',()=>roster(row.id),c)}if(!rows.length)el('p','No attendance sessions.',body)}
 async function roster(id){body.replaceChildren();btn('Back to sessions',sessions,body);const session=await checked(db.from('attendance_sessions').select('*').eq('id',id).single());el('h2',session.title,body);if(manage){const remove=btn('Delete Session',async()=>{if(!confirm('Permanently delete "'+session.title+'" and all attendance records for this session? This cannot be undone.'))return;const n=await checked(db.rpc('cs_delete_attendance_session104',{sid:id,expected_saved_at:session.saved_at||null,expected_closed:session.closed}));await sessions();status('Session deleted with '+n+' attendance records.')},body);remove.style.cssText='background:#7f1d1d!important;border-color:#ef4444!important;color:#fff!important';}const records=[];for(let offset=0;;offset+=500){const page=await checked(db.from('attendance_records').select('member_id,status,attendance_group,recorded_at').eq('session_id',id).order('id').range(offset,offset+499));records.push(...page);if(page.length<500)break}const saved=new Map(records.map(r=>[r.member_id,r]));const people=[];for(let offset=0;;offset+=500){const page=await checked(db.from('profiles').select('id,full_name,university_id,role,status').order('full_name').order('id').range(offset,offset+499));people.push(...page);if(page.length<500)break}const canEdit=manage&&!session.closed;const members=people.filter(p=>p.role!=='super_admin'&&(canEdit?p.status==='active'||saved.has(p.id):saved.has(p.id)));const groupOf=p=>saved.get(p.id)?.attendance_group||(p.role==='member'?'general':'executive');const selected=new Set(records.filter(r=>r.status==='present').map(r=>r.member_id));const tabs=el('div','',body),summary=el('p','',body),list=el('div','',body);tabs.className='att-tabs';summary.className='att-summary';list.className='att-list';let group='general';const search=el('input','',body);search.type='search';search.placeholder='Search names / University IDs';body.insertBefore(search,list);function draw(){list.replaceChildren();for(const b of tabs.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.group===group));const groupMembers=members.filter(p=>groupOf(p)===group);const total=groupMembers.length;const present=groupMembers.filter(p=>selected.has(p.id)).length;summary.textContent=(group==='general'?'General Members':'Executive Members')+' • '+present+' present / '+total+' • '+(total-present)+(canEdit?' unchecked':' absent or other');for(const p of groupMembers.filter(p=>(p.full_name+' '+(p.university_id||'')).toLowerCase().includes(search.value.toLowerCase()))){const row=el('article','',list);row.className='att-row';row.dataset.present=String(selected.has(p.id));const person=el('div','',row);person.className='att-person';el('strong',p.full_name,person);el('small',p.university_id||roleName(p.role),person);const label=el('label','',row);label.className='att-check';const tick=el('input','',label);tick.type='checkbox';tick.checked=selected.has(p.id);tick.disabled=!canEdit||p.status!=='active';tick.setAttribute('aria-label','Mark '+p.full_name+' present');const state=el('span',canEdit?(tick.checked?'Present':'Unchecked'):nice(saved.get(p.id)?.status||'not marked'),label);tick.onchange=()=>{if(tick.checked)selected.add(p.id);else selected.delete(p.id);row.dataset.present=String(tick.checked);state.textContent=tick.checked?'Present':'Unchecked';const n=groupMembers.filter(m=>selected.has(m.id)).length;summary.textContent=(group==='general'?'General Members':'Executive Members')+' • '+n+' present / '+total+' • '+(total-n)+' unchecked'}}if(!groupMembers.length)el('p','No members in this group.',list)}
 btn('General Members',()=>{group='general';draw()},tabs).dataset.group='general';btn('Executive Members',()=>{group='executive';draw()},tabs).dataset.group='executive';search.oninput=draw;draw();if(canEdit){el('p','Tick present members in both groups. Unchecked active members will be saved as absent.',body);btn('Save / Update Attendance',async()=>{if(!confirm('Save both groups? Unchecked active members will be marked absent.'))return;const activeIds=members.filter(m=>m.status==='active'&&selected.has(m.id)).map(m=>m.id);const n=await checked(db.rpc('cs_save_attendance101',{sid:id,present_ids:activeIds,expected_saved_at:session.saved_at||null}));status('Attendance saved for '+n+' members.');await roster(id)},body);if(session.saved_at)btn('Close Session',async()=>{if(!confirm('Close this attendance session? No further editing after closing.'))return;await checked(db.from('attendance_sessions').update({closed:true}).eq('id',id).eq('saved_at',session.saved_at).eq('closed',false).select('id').single());await sessions()},body)}
 btn('Download Attendance Report',()=>downloadCSV('attendance-'+session.title,records.map(r=>{const p=people.find(x=>x.id===r.member_id);return {Session:session.title,Name:p?.full_name||'',UniversityID:p?.university_id||'',Group:r.attendance_group||'',Status:r.status,RecordedAt:r.recorded_at}})),body)}
 await sessions();
}
async function secretaryMembers104(host,approvals=false){
 const section=el('section','',host);el('h2',approvals?'Pending Membership Requests':'Existing Members',section);
 const controls=el('div','',section),list=el('div','',section);
 let rows=[];
 async function load(){rows=[];for(let offset=0;;offset+=500){let q=db.from('profiles').select('id,full_name,university_id,role,status');if(approvals)q=q.eq('role','member').eq('status','pending');else q=q.neq('role','super_admin').neq('role','faculty-reviewer').neq('status','pending');const page=await checked(q.order('full_name').order('id').range(offset,offset+499));rows.push(...page);if(page.length<500)break}draw()}
 const search=el('input','',controls);search.type='search';search.placeholder='Search name / University ID';
 let picker=null;if(!approvals){
 const editor=el('div','',section);section.insertBefore(editor,list);
 btn('+ Add General Member',()=>{editor.replaceChildren();const f=el('form','',editor);el('h3','Create General Member Account',f);for(const [n,t,type] of [['full_name','Full name','text'],['university_id','University ID','text'],['email','Email address','email'],['password','Temporary password','password']]){const input=el('input','',el('label',t,f));input.name=n;input.type=type;input.required=true;if(n==='password'){input.minLength=8;input.maxLength=128;input.autocomplete='new-password'}}const verify=el('label','I verified this member and their email address.',f);const check=el('input','',verify);check.type='checkbox';check.required=true;const submit=el('button','Create account',f);submit.type='submit';btn('Cancel',()=>editor.replaceChildren(),editor);f.onsubmit=async e=>{e.preventDefault();submit.disabled=true;try{const v=Object.fromEntries(new FormData(f));const x=await adminInvoke56({body:{action:'create',...v,role:'member'}});if(!x.ok)throw Error(x.error||'Account creation failed');editor.replaceChildren();picker.value='general';await load();status('General member created. '+(x.welcome_email==='sent'?'Welcome email sent.':'Email delivery not confirmed. Share the temporary password securely.'))}catch(e){status(e.message)}finally{submit.disabled=false}}},controls);
 picker=el('select','',el('label','Member category',controls));for(const [v,t] of [['executive','Executive Members'],['general','General Members']])el('option',t,picker).value=v;picker.onchange=draw;}
 function draw(){list.replaceChildren();const term=search.value.trim().toLowerCase();const matching=rows.filter(r=>(approvals||(picker.value==='general'?r.role==='member':r.role!=='member'))&&(r.full_name+' '+(r.university_id||'')+' '+roleName(r.role)).toLowerCase().includes(term));el('p',matching.length+(approvals?' pending request(s)':' member account(s)'),list);for(const r of matching){const card=el('article','',list);el('h3',r.full_name,card);el('p',[r.university_id,roleName(r.role),nice(r.status)].filter(Boolean).join(' • '),card);if(approvals){const actions=el('div','',card);for(const st of ['active','rejected'])btn(st==='active'?'Approve':'Reject',async()=>{if(!confirm((st==='active'?'Approve ':'Reject ')+r.full_name+'?'))return;actions.querySelectorAll('button').forEach(b=>b.disabled=true);try{const x=await adminInvoke56({body:{action:'member_decision',id:r.id,decision:st}});if(!x.ok)throw Error(x.error||'Membership decision failed');await load();status('Decision saved. '+(x.decision_email==='sent'?'Decision email sent.':'Email delivery not confirmed.'))}finally{actions.querySelectorAll('button').forEach(b=>b.disabled=false)}},actions)}else if(r.role==='member'){btn('Delete account',async()=>{if(!confirm('Permanently delete the general member account for '+r.full_name+'? This cannot be undone.'))return;const x=await adminInvoke56({body:{action:'delete',id:r.id}});if(!x.ok)throw Error(x.error||'Account deletion failed');await load();status('General member account deleted.')},card)}}if(!matching.length)el('p',approvals?'No pending membership requests.':'No matching members.',list)}
 search.oninput=draw;btn('Refresh',load,controls);await load();
}
async function lecturerIdeas103(host,create=false){const section=el('section','',host);el('h2','Lecturer Ideas & Suggestions',section);const list=el('div','',section);async function load(){list.replaceChildren();const rows=await checked(db.from('lecturer_ideas103').select('title,body,created_at,created_by').order('created_at',{ascending:false}).limit(500));for(const row of rows){const c=el('article','',list);el('h3',row.title,c);el('p',row.body,c);el('small',new Date(row.created_at).toLocaleString(),c)}if(!rows.length)el('p','No suggestions yet.',list)}if(create){const editor=el('div','',section);await recordForm(editor,[textf('title',true),field('body','textarea',true)],null,async v=>{await checked(db.from('lecturer_ideas103').insert(v));editor.querySelector('form')?.reset();await load();status('Suggestion submitted to leadership.')})}btn('Refresh',load,section);await load()}
async function lecturerFinance103(host){const data=await checked(db.rpc('cs_lecturer_finance103'));if(!data)throw Error('Finance summary unavailable');el('h2','Society Financial Dashboard',host);el('p','Read-only actual financial totals; pending income and expenses are excluded from actual balance.',host);const grid=el('div','',host);grid.className='quick-access-grid';const money=n=>new Intl.NumberFormat('en-LK',{style:'currency',currency:'LKR'}).format(Number(n));for(const [label,value] of [['Total Income',data.income],['Total Expenses',data.expense],['Current Balance',Number(data.income)-Number(data.expense)],['Pending Income',data.pending],['Pending Expenses',data.pending_expense]]){const c=el('article','',grid);el('h3',label,c);el('h2',money(value),c)}}
async function loginActivity105(host){
 const section=el('section','',host);el('h2','Login Activity Monitor',section);
 el('p','Successful account sign-ins • Sri Lanka time (Asia/Colombo). History starts from the monitoring setup; older accounts retain their latest known sign-in only.',section);
 const summary=el('article','',section),controls=el('div','',section),list=el('div','',section);
 controls.style.cssText='display:flex;gap:10px;flex-wrap:wrap;align-items:end;margin:16px 0';
 const group=el('select','',el('label','Group',controls));
 for(const g of ['All','Current Executives','Lecturers','Past Executives'])el('option',g,group).value=g;
 const search=el('input','',el('label','Search name or position',controls));search.type='search';search.placeholder='Search...';
 const day=el('input','',el('label','Last login date (optional)',controls));day.type='date';
 let rows=[];
 const fmt=v=>v?new Date(v).toLocaleString('en-GB',{timeZone:'Asia/Colombo',dateStyle:'medium',timeStyle:'medium'}):'Never logged in';
 const dateKey=v=>v?new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Colombo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(v)):'';
 function draw(){
 list.replaceChildren();
 const filtered=rows.filter(r=>(group.value==='All'||r.activity_group===group.value)&&((r.full_name+' '+r.position).toLowerCase().includes(search.value.trim().toLowerCase()))&&(!day.value||dateKey(r.last_login)===day.value));
 el('p',filtered.length+' account(s) • Latest login first',list);
 if(!filtered.length)el('p','No matching accounts in this group.',list);
 for(const r of filtered){const c=el('article','',list);el('h3',r.full_name,c);el('p',r.position+' • '+r.activity_group+' • '+nice(r.status),c);el('p','Last login: '+fmt(r.last_login),c);el('p','Recorded sign-ins: '+r.recorded_logins,c);const d=el('details','',c);el('summary','Login history (latest 50)',d);for(const t of r.history||[])el('p',fmt(t),d);if(!r.history?.length)el('p','No recorded sign-ins.',d);}
 }
 async function load(){const data=await checked(db.rpc('cs_login_activity_report'));rows=Array.isArray(data)?data:[];summary.replaceChildren();const last=rows.find(r=>r.last_login);el('h3','Most recent login',summary);el('p',last?last.full_name+' • '+last.position+' • '+fmt(last.last_login):'No sign-ins recorded.',summary);el('p',rows.filter(r=>r.last_login).length+' of '+rows.length+' accounts have signed in.',summary);draw()}
 group.onchange=draw;search.oninput=draw;day.onchange=draw;btn('Refresh',load,controls);await load();
}
async function executivePolls106(host){
 const section=el('section','',host);el('h2','Executive Polls',section);el('p','Event decisions and executive feedback • One vote per account',section);
 const controls=el('div','',section),editor=el('div','',section),records=el('div','',section);
 const rpc=(action,args={})=>checked(db.rpc('cs_executive_poll',{p_action:action,...args}));
 let manager=false;
 function edit(row=null){
 editor.replaceChildren();const f=el('form','',editor);el('h3',row?'Edit poll':'Create a poll',f);
 const q=el('input','',el('label','Poll question',f));q.required=true;q.maxLength=200;q.value=row?.question||'';
 const d=el('textarea','',el('label','Event details / description (optional)',f));d.rows=3;d.maxLength=2000;d.value=row?.description||'';
 const o=el('textarea','',el('label','Options — one per line (2–8)',f));o.rows=5;o.required=true;o.value=row?row.options.join('\n'):'Yes\nNo\nMaybe';
 if(row?.total_votes>0){q.readOnly=true;o.readOnly=true;el('small','Question and choices are locked after voting begins.',f)}
 const submit=el('button',row?'Save changes':'Publish poll',f);submit.type='submit';btn('Cancel',()=>editor.replaceChildren(),f);
 f.onsubmit=async e=>{e.preventDefault();submit.disabled=true;try{const opts=o.value.split('\n').map(s=>s.trim()).filter(Boolean);await rpc(row?'edit':'create',{...(row?{p_id:row.id}:{}),p_question:q.value,p_description:d.value,p_options:opts});editor.replaceChildren();await refresh();status(row?'Poll updated.':'Poll published. Executive notifications sent.')}catch(e){status(e.message)}finally{submit.disabled=false}};
 }
 async function refresh(){
 const data=await rpc('list');manager=!!data.can_manage;controls.replaceChildren();records.replaceChildren();
 if(manager)btn('+ Create poll',()=>edit(),controls);btn('Refresh polls',refresh,controls);
 const rows=data.polls||[];if(!rows.length)el('p','No executive polls yet.',records);
 for(const row of rows){
 const card=el('article','',records);card.style.cssText='padding:18px;margin:14px 0;border:1px solid #34465b;border-radius:14px;background:#142337';
 const state=el('small',row.closed_at?'CLOSED':'OPEN',card);state.style.color=row.closed_at?'#aab8c8':'#83ebbc';el('h3',row.question,card);if(row.description){const p=el('p',row.description,card);p.style.whiteSpace='pre-wrap'}
 el('small','By '+row.creator+' • '+new Date(row.created_at).toLocaleString('en-LK',{timeZone:'Asia/Colombo'}),card);
 const options=el('div','',card);options.style.cssText='display:grid;gap:10px;margin:16px 0';
 let selection=null;const choices=[];
 row.options.forEach((option,i)=>{const line=el('div','',options);const count=Number(row.counts?.[i]||0),percent=row.total_votes?Math.round(count*100/row.total_votes):0;
 if(!row.closed_at&&!row.my_choice){const label=el('label','',line);label.style.cssText='display:flex;gap:10px;align-items:center';const radio=el('input','',label);radio.type='radio';radio.name='poll-'+row.id;radio.style.cssText='width:18px!important;height:18px!important';radio.onchange=()=>{selection=i+1;vote.disabled=false};el('span',option,label);choices.push(radio)}
 else{el('p',option+(row.my_choice===i+1?' ✓ Your vote':'' )+' — '+count+' ('+percent+'%)',line);const bar=el('div','',line);bar.style.cssText='height:7px;border-radius:5px;background:#091524;overflow:hidden';const fill=el('div','',bar);fill.style.cssText='height:100%;background:#72b5ff;width:'+percent+'%'}
 });
 let vote;if(!row.closed_at&&!row.my_choice){vote=btn('Submit vote',async()=>{if(!selection)throw Error('Select an option');await rpc('vote',{p_id:row.id,p_choice:selection});await refresh();status('Vote submitted.')},card);vote.disabled=true}
 el('p',row.total_votes+' total vote(s)'+(row.my_choice?' • You voted':''),card);
 if(manager){const actions=el('div','',card);actions.style.cssText='display:flex;gap:8px;flex-wrap:wrap';if(!row.closed_at){btn('Edit',()=>edit(row),actions);btn('Close poll',async()=>{if(!confirm('Close voting for this poll?'))return;await rpc('close',{p_id:row.id});await refresh()},actions)}btn('Delete',async()=>{if(!confirm('Permanently delete this poll and its votes?'))return;await rpc('delete',{p_id:row.id});await refresh()},actions)}
 }
 }
 await refresh();
}
let refreshCurrentWorkspace=async()=>{location.reload()};
async function dashboard53(){
 const identity=await profile();if(!identity||identity.status!=='active'){go('login.html');return}
 await loadDynamicRoles();if(identity.role.startsWith('custom_')){const custom=dynamicRoleRows.get(identity.role);if(!custom?.active){await db.auth.signOut();go('login.html');return}if(mode!=='portals/member.html'){go('portals/member.html');return}return customDashboard84(identity,custom)}
 const requested=new URLSearchParams(location.search).get('as');if(!roleActive85(identity.role)){await db.auth.signOut();go('login.html');return}const acting=identity.role==='super_admin'&&requested!=='super_admin'&&roleActive85(requested)&&roles[requested]===mode;
 const p=acting?{...identity,role:requested,adminView:true}:identity;if(roles[p.role]!==mode){go(roles[p.role]||'login.html');return}
 if(acting)await checked(db.rpc('cs_log_admin_view',{p_role:requested}));
 const nav=document.querySelector('#portalNavigation'), title=document.querySelector('#pageTitle'), sidebar=document.querySelector('#portalSidebar'), menu=document.querySelector('#portalMenu');
 const label=roleName(p.role);document.querySelector('#sidebarRole').textContent=label;document.querySelector('#sidebarAvatar').textContent=identity.full_name[0];document.querySelector('#topAvatar').textContent=identity.full_name[0];document.querySelector('.sidebar-profile small').textContent=identity.full_name;
 const items=[];let busy=false;function add(name,fn){const b=el('button',name,nav);b.type='button';b.className='portal-nav';b.dataset.icon=csGlobalIcon(name);const item={name,fn,b};items.push(item);b.onclick=()=>open(item);return item}
 let currentWorkspace=null;refreshCurrentWorkspace=async()=>{if(!currentWorkspace)return;const y=window.scrollY,workspace=currentWorkspace;const loaded=await open(workspace);if(loaded&&currentWorkspace===workspace){window.scrollTo(0,y);status('Changes saved.')}};
 async function open(item){if(busy)return;busy=true;currentWorkspace=item;try{items.forEach(x=>x.b.classList.toggle('active',x===item));title.textContent=item.name;root.replaceChildren();status('');closeMobileNav();await item.fn();return true}catch(e){status(e.message);return false}finally{busy=false}}
 const closeMobileNav=installMobileNav(sidebar,menu);
 function mod(key,label,writer,fields){const d=modules.find(x=>x[0]===key);if(!d)throw Error('Missing module '+key);add(label,()=>v5Module(p,[key,label,d[2],writer? [p.role]:[],fields||d[4]],el('div','')))}
 const admin=p.role==='super_admin', leader=admin||L.includes(p.role), secretary=S.includes(p.role), finance=F.includes(p.role), eventHead=E.includes(p.role), exec=p.role!=='member';
 const overrides=key=>roleOverride85(p,key);const allowed=key=>overrides(key)?.view!==false;const overrideModules=[['events','Events'],['documents','Documents'],['important_dates','Calendar'],['transactions','Income & Expenses']];
 add('Dashboard',async()=>{const w=el('div','');w.className='portal-welcome';el('h2','Welcome, '+identity.full_name,w);el('p',label+' | CS-CONNECT 8.1',w);if(leader)await leadershipOverview101(root,name=>{const item=items.find(x=>x.name.toLowerCase()===name.toLowerCase());if(item)return open(item);status('Open the corresponding workspace from the sidebar.');},allowed('transactions'));if(allowed('notices'))await noticeBoard81(root);const grid=el('div','');grid.className='quick-access-grid';for(const item of items.slice(1)){const b=el('button',item.name,grid);b.className='quick-access';b.onclick=()=>open(item)}});
 if(p.role==='faculty-reviewer'){add('Financial Dashboard',()=>lecturerFinance103(root));add('Artwork Review',()=>mountArtwork(root,'tasks'));add('Ideas & Suggestions',()=>lecturerIdeas103(root,true));}
 if(leader)add('Lecturer Ideas',()=>lecturerIdeas103(root));
 if((finance||leader)&&allowed('transactions'))add('Financial Dashboard',()=>financeDashboard82(root,finance||admin));
 

 if((leader||secretary)&&allowed('notices'))add('Notice Board Edit',()=>noticeBoard81(root,true,leader));
 if(admin){add('Roles',()=>designationManager83(root));add('Temporary Admin Access',()=>temporaryAdmin112(root));}
 if(!['member','faculty-reviewer'].includes(p.role))add('Executive Polls',()=>executivePolls106(root));
 if(admin||p.role==='president')add('Login Activity',()=>loginActivity105(root));
 if(admin)add('Website Controller',()=>go('admin/public-content.html'));
 if(admin){add('Executive & lecturer accounts',()=>admin52(identity,'executive'));add('General member accounts',()=>admin52(identity,'member'));add('Brand assets',()=>mountArtwork(root,'assets'))}
 if(leader&&!admin)add('Executive & lecturer accounts',async()=>{
 const f=form([['full_name','Full name'],['email','Email','email'],['university_id','University / Staff ID'],['password','Temporary password','password']],'Create executive / lecturer account',async v=>{if(v.password.length<8)throw Error('Use at least 8 characters');const x=await adminInvoke56({body:{action:'create',...v,role:role.value}});if(!x.ok)throw Error(x.error);f.reset();await load();status('Account created. Share the temporary password privately. First login requires a new password. '+(x.welcome_email==='sent'?'Welcome email sent.':x.welcome_email==='not_configured'?'Welcome email not sent: SMTP secrets missing.':'Welcome email delivery not confirmed. Do not create the account again.'))});
 const role=el('select','',f);for(const r of Object.keys(roles).filter(x=>roleActive85(x)&&!['super_admin','member',TEMP_ADMIN112].includes(x))){const o=el('option',roleName(r),role);o.value=r}f.insertBefore(role,f.querySelector('button'));const idField=f.querySelector('[name="university_id"]');const syncRole=()=>{const lecturer=role.value==='faculty-reviewer';idField.required=!lecturer;idField.disabled=lecturer;idField.parentElement.hidden=lecturer;if(lecturer)idField.value='';};role.addEventListener('change',syncRole);syncRole();const search=accountSearch107(root);const list=el('section','');async function load(){list.replaceChildren();const cards=[];const x=await adminInvoke56({body:{action:'list'}});for(const r of x.members){const c=el('article','',list);cards.push([r,c]);el('p',r.full_name+' | '+r.role+' | '+r.status,c);if(r.role!=='faculty-reviewer')el('p','University ID: '+(r.university_id||'Not assigned'),c);

if(r.id!==identity.id && r.role!=='super_admin'){

    btn('Edit account',async()=>{
        const name=prompt('Full name',r.full_name);
        if(name===null)return;

        if(!name.trim())
            throw Error('Full name is required.');

        const designation=prompt(
            'Designation:\n'+[...B,'faculty-reviewer'].join('\n'),
            r.role
        );

        if(designation===null)return;

        if(![...B,'faculty-reviewer'].includes(designation.trim()))
            throw Error('Invalid designation.');

        const y=await adminInvoke56({
            body:{
                action:'edit',
                id:r.id,
                full_name:name.trim(),
                role:designation.trim()
            }
        });

        if(!y.ok)throw Error(y.error);

        await load();
        status('Account updated successfully.');
    },c);

    btn(r.status==='active'?'Suspend account':'Reactivate account',async()=>{

        const action=r.status==='active'?'remove':'reactivate';

        if(!confirm('Confirm '+action+' for '+r.full_name+'?'))
            return;

        const y=await adminInvoke56({
            body:{action,id:r.id}
        });

        if(!y.ok)throw Error(y.error);

        await load();
        status('Account status updated.');
    },c);

    btn('Delete account',async()=>{

        if(!confirm('Permanently delete '+r.full_name+'?'))
            return;

        const y=await adminInvoke56({
            body:{
                action:'delete',
                id:r.id
            }
        });

        if(!y.ok)throw Error(y.error);

        await load();
        status('Account deleted.');
    },c);
}}bindAccountCards107(search,cards)}await load();});
 if((secretary||leader)&&!admin)add('Membership approvals',()=>secretaryMembers104(root,true));if(secretary&&!admin)add('Existing Members',()=>secretaryMembers104(root));
 if(!exec)add('Society balance',async()=>{const r=await checked(db.from('finance_settings').select('visible,approved_balance').eq('id',1).maybeSingle());if(!r||(!exec&&!r.visible)){el('p','Balance is not published.');return}el('h2',new Intl.NumberFormat('en-LK',{style:'currency',currency:'LKR'}).format(r.approved_balance));if(exec)btn(r.visible?'Hide from members':'Show to members',async()=>{await checked(db.from('finance_settings').update({visible:!r.visible}).eq('id',1).select('id').single());await open(items.find(x=>x.name==='Society balance'))})});
 if(p.role!=='faculty-reviewer'&&!eventHead&&!overrides('events'))mod('events','Events',leader);
 if((leader||eventHead)&&allowed('events')){add('Event Proposals',()=>eventWorkspace96(p,'proposals'));add('Event Management',()=>eventWorkspace96(p));add('Event Calendar',()=>eventWorkspace96(p,'calendar'));add('Event Reports',()=>eventWorkspace96(p,'reports'))}
 for(const [key,name] of overrideModules){if(eventHead&&key==='events')continue;const perm=overrides(key);if(perm?.view){const def=modules.find(x=>x[0]===key);if(def)add(name,()=>customRecords84(key,name,def[4],perm))}}
 if(finance)add('AI Assistant',async()=>{

    el('h2','CS-CONNECT AI Assistant');

    el('p','Intelligent Finance Workspace | Powered by Gemini');

    const panel=el('section','');

    const mode=el('select','',panel);

    for(const [value,label] of [
        ['actual','Actual Income & Expenses'],
        ['pending','Pending Income'],
        ['budget','Estimated Budget Report']
    ]){
        const o=el('option',label,mode);
        o.value=value;
    }

    const events=await checked(
        db.from('events')
        .select('id,title')
        .order('title')
    );

    el('label','Select target account',panel);

    const account=el('select','',panel);

    const main=el('option','Main Society Account',account);
    main.value='';

    for(const event of events){
        const o=el('option',event.title,account);
        o.value=event.id;
    }

    el('label','Tell AI what to update',panel);

    const prompt=el('textarea','',panel);

    prompt.rows=6;
    prompt.maxLength=4000;

    prompt.placeholder=
        'Example: Food sales income 50000. Ingredients expense 25000. Packaging expense 5000.';

    prompt.style.width='100%';

    const preview=el('section','');

    const generate=el('button','Analyze with AI',panel);

    generate.type='button';

    function clearPreview(){
        preview.replaceChildren();
    }

    mode.onchange=()=>{
        main.disabled=mode.value==='budget';

        if(main.disabled&&!account.value&&events.length)
            account.value=events[0].id;

        clearPreview();
    };

    account.onchange=clearPreview;
    prompt.oninput=clearPreview;

    generate.onclick=async()=>{

        if(!prompt.value.trim()){
            status('Enter your finance instruction.');
            return;
        }

        if(mode.value==='budget'&&!account.value){
            status('Select an event for the budget report.');
            return;
        }

        generate.disabled=true;
        generate.textContent='Analyzing with Gemini...';

        prompt.disabled=true;
        mode.disabled=true;
        account.disabled=true;

        preview.replaceChildren();

        try{

            const target=account.value||null;
            const targetName=
                account.options[account.selectedIndex].text;

            const budget=mode.value==='budget',pendingMode=mode.value==='pending';

            const x=await checked(
                db.functions.invoke('cs-assistant',{
                    body:{prompt:prompt.value.trim(),mode:mode.value}
                })
            );

            if(x.error)throw Error(x.error);

            if(!x.records?.length){

                el('h3','More information required',preview);

                el('p',x.question||
                    'Please provide amounts and descriptions.',
                    preview);

                return;
            }

            if(pendingMode&&x.records.some(r=>r.kind!=='income'))throw Error('Pending Income accepts income only.');
            const records=x.records.map(r=>({
                id:crypto.randomUUID(),
                title:r.title,
                kind:r.kind,
                amount:Number(r.amount),
                event_id:target
            }));

            const income=records
                .filter(r=>r.kind==='income')
                .reduce((s,r)=>s+r.amount,0);

            const expenses=records
                .filter(r=>r.kind==='expense')
                .reduce((s,r)=>s+r.amount,0);

            const money=n=>new Intl.NumberFormat('en-LK',{
                style:'currency',
                currency:'LKR'
            }).format(n);

            el('h2','AI Proposed Update',preview);

            el('h3',targetName,preview);

            el('p',budget
                ?'Estimated Budget Report'
                :pendingMode?'Pending Income':'Actual Financial Records',preview);

            for(const record of records){

                const card=el('article','',preview);

                el('h3',record.title,card);

                const amount=el('strong',
                    record.kind.toUpperCase()+
                    ' | '+money(record.amount),
                    card
                );

                amount.style.color=
                    record.kind==='income'
                    ?'#22c55e':'#ef4444';
            }

            el('p','Total Income: '+money(income),preview);

            el('p','Total Expenses: '+money(expenses),preview);

            el('h3',(pendingMode?'Expected Income: ':'Net Amount: ')+
                money(income-expenses),preview);

            el('p',budget
                ?'This will not affect the Main Society Balance.'
                :pendingMode?'Expected income only. No balance change until received.':'This will affect the Main Society Balance.',
                preview
            );

            el('p','Review all records before confirming.',
                preview);

            const cancel=el('button','Cancel',preview);
            const save=el('button','Confirm & Save',preview);

            cancel.type='button';
            save.type='button';

            cancel.onclick=()=>preview.replaceChildren();

            save.onclick=async()=>{

                save.disabled=true;
                cancel.disabled=true;
                generate.disabled=true;

                prompt.disabled=true;
                mode.disabled=true;
                account.disabled=true;

                save.textContent='Saving records...';

                try{

                    const table=budget
                        ?'budgets':'transactions';

                    const payload=records.map(r=>
                        budget?r:{
                            ...r,
                            status:pendingMode?'pending':'approved',
                            major_expense:false
                        }
                    );

                    await checked(
                        db.from(table).insert(payload)
                    );

                    preview.replaceChildren();

                    const success=el('article','',preview);

                    success.style.border='1px solid #22c55e';

                    el('h2','Update Successful!',success);

                    el('p',records.length+
                        ' financial records saved successfully.',
                        success);

                    el('p','Account: '+targetName,success);

                    el('p',(pendingMode?'Expected Income: ':'Net Amount: ')+
                        money(income-expenses),success);

                    prompt.value='';

                    status('AI financial update completed.');

                }catch(e){

                    status('Save failed: '+e.message);

                    save.disabled=false;
                    cancel.disabled=false;

                    save.textContent='Retry Save';

                }finally{

                    generate.disabled=false;
                    prompt.disabled=false;
                    mode.disabled=false;
                    account.disabled=false;
                }
            };

        }catch(e){

            status('AI Assistant: '+e.message);

        }finally{

            generate.disabled=false;

            generate.textContent='Analyze with AI';

            prompt.disabled=false;
            mode.disabled=false;
            account.disabled=false;
        }
    };
});

if(finance||admin){

    const money=n=>new Intl.NumberFormat('en-LK',{
        style:'currency',
        currency:'LKR'
    }).format(n);

    async function ledger(eventId,eventName){

        root.replaceChildren();

        el('h2',eventName);

        if(eventId){
            btn('Back to Financial Events',eventAccounts);
        }

        const rows=[];
        for(let offset=0;;offset+=500){
            let query=db.from('transactions')
                .select('*')
                .eq('status','approved')
                .order('created_at')
                .order('id')
                .range(offset,offset+499);

            if(eventId){
    query=query.eq('event_id',eventId);
}

            const page=await checked(query);
            rows.push(...page);
            if(page.length<500)break;
        }

        const income=rows.filter(r=>r.kind==='income')
            .reduce((s,r)=>s+Number(r.amount),0);

        const expenses=rows.filter(r=>r.kind==='expense')
            .reduce((s,r)=>s+Number(r.amount),0);

        const grid=el('div','');
        grid.className='quick-access-grid';

        for(const [name,value] of [
            ['Total Income',income],
            ['Total Expenses',expenses],
            [eventId?'Profit / Loss':'Current Balance',
                income-expenses]
        ]){
            const card=el('article','',grid);
            el('h3',name,card);
            el('h2',money(value),card);
        }

        async function entry(kind,row=null){
            const accountOptions=row?await checked(db.from('events').select('id,title').eq('category','Financial Activity').eq('published',false).order('title')):[];
            root.replaceChildren();
            el('h2',eventName);
            el('h3',(row?'Edit ':'Add ')+(kind==='income'?'Income':'Expense'));
            btn('Back',()=>ledger(eventId,eventName));

            let attachment,accountSelect;
            const f=form([
                ['title',kind==='income'?'Income Source':'Expense Description'],
                ['amount','Amount (LKR)','number']
            ],row?'Save Changes':'Save Record',async v=>{
                const amount=Number(v.amount);
                if(!v.title.trim()||!Number.isFinite(amount)||amount<=0)
                    throw Error('Enter valid details and amount.');
                const values={title:v.title.trim(),amount,
                    event_id:row?(accountSelect.value||null):eventId,
                    receipt_path:await attachment()};
                if(row){
                    await checked(db.from('transactions').update(values)
                        .eq('id',row.id).eq('kind',kind).eq('status',row.status).select('id').single());
                }else{
                    await checked(db.from('transactions').insert({
                        ...values,kind,status:'approved',major_expense:false
                    }).select('id').single());
                }
                await ledger(eventId,eventName);
                status(row?'Changes saved. Balances recalculated.':'Record saved.');
            });

            const amount=f.querySelector('[name="amount"]');
            amount.min='0.01';amount.step='0.01';
            if(row){
                f.querySelector('[name="title"]').value=row.title;
                amount.value=row.amount;
                const label=el('label','Financial account',f);
                accountSelect=el('select','',label);
                el('option','Main Society Account',accountSelect).value='';
                for(const account of accountOptions)el('option',account.title,accountSelect).value=account.id;
                if(row.event_id&&!accountOptions.some(a=>a.id===row.event_id))
                    el('option','Current event account',accountSelect).value=row.event_id;
                accountSelect.value=row.event_id||'';
                f.insertBefore(label,f.querySelector('button[type="submit"]'));
            }
            attachment=financeReceiptControl(f,row);
        }

        btn('Add Income',()=>entry('income'));
        btn('Add Pending Income',async()=>{
            root.replaceChildren();
            el('h2',eventName);
            el('h3','Add Pending Income');
            el('p','Expected payment only. The actual balance changes when marked as received.');
            btn('Back',()=>ledger(eventId,eventName));
            let attachment;const f=form([['title','Income Source'],['amount','Amount (LKR)','number'],['due_on','Payment Due Date','date']],'Save Pending Income',async v=>{
                const amount=Number(v.amount);
                if(!v.title.trim()||!Number.isFinite(amount)||amount<=0)throw Error('Enter valid details and amount.');
                await checked(db.from('transactions').insert({title:v.title.trim(),amount,kind:'income',event_id:eventId,status:'pending',major_expense:false,due_on:v.due_on||null,receipt_path:await attachment()}));
                await ledger(eventId,eventName);
                status('Pending income saved. Actual balance unchanged.');
            });
            f.querySelector('[name="amount"]').min='0.01';
            f.querySelector('[name="amount"]').step='0.01';
            f.querySelector('[name="due_on"]').required=false;
            attachment=financeReceiptControl(f);
        });
        btn('Add Expense',()=>entry('expense'));

        if(!eventId){

            const settings=await checked(
                db.from('finance_settings')
                .select('visible')
                .eq('id',1)
                .single()
            );

            el('p','Member balance visibility: '+
                (settings.visible?'ON':'OFF'));

            btn(settings.visible
                ?'Hide Balance from Members'
                :'Show Balance to Members',async()=>{

                await checked(db.from('finance_settings')
                    .update({visible:!settings.visible})
                    .eq('id',1)
                    .select('id')
                    .single());

                await ledger(null,'Main Society Account');
            });
        }

        const section=el('section','');
        el('h2','Account Records',section);
        const selector=el('select','',el('label','View records',section));
        for(const [value,label] of [['income','Income Records'],['expense','Expense Records'],['pending','Pending Income'],['received','Received Payment History']])el('option',label,selector).value=value;
        const list=el('div','',section);
        async function drawRecords(){
            const kind=selector.value;
            list.replaceChildren();
            if(kind==='pending'){
                await pendingIncome97(list,true,true,eventId,()=>ledger(eventId,eventName),false,false);
                return;
            }
            const records=rows.filter(r=>kind==='received'?r.kind==='income'&&r.received_at:r.kind===kind);
            if(!records.length)el('p','No records yet.',list);
            for(const r of records){
                const card=el('article','',list);
                el('h3',r.title,card);
                el('p',money(r.amount),card);
                el('small',new Date(r.received_at||r.created_at).toLocaleString('en-LK',{timeZone:'Asia/Colombo'}),card);
                if(r.receipt_path)btn('View receipt',()=>financeReceiptView(r.receipt_path,card),card);
                btn('Edit '+(r.kind==='income'?'Income':'Expense'),()=>entry(r.kind,r),card);
            }
        }
        selector.onchange=()=>drawRecords().catch(e=>status(e.message));
        await drawRecords();
        btn('Download Financial Report',async()=>{
            let q=db.from('transactions').select('*').eq('kind','income').eq('status','pending');if(eventId)q=q.eq('event_id',eventId);const pendingRows=[];for(let offset=0;;offset+=500){const page=await checked(q.order('id').range(offset,offset+499));pendingRows.push(...page);if(page.length<500)break}
            downloadCSV(eventName+'-report',[...rows,...pendingRows].map(r=>({
                Date:r.created_at,
                Description:r.title,
                Type:r.kind,
                Status:r.status==='pending'?'Pending (not actual income)':'Actual',
                DueDate:r.due_on||'',ReceivedDate:r.received_at||'',
                Amount:r.amount
            })));
        });
    }

    async function eventAccounts(){
        root.replaceChildren();
        el('h2','Financial Events');
        const dateSL=value=>new Date(Date.parse(value)+19800000).toISOString().slice(0,10);

        async function eventEditor(event=null){
            root.replaceChildren();
            el('h2',event?'Edit Event Account':'Create Event Account');
            btn('Back',eventAccounts);
            const f=form([
                ['title','Event Name'],
                ['event_date','Event Date','date']
            ],event?'Save Changes':'Create Event',async v=>{
                if(!v.title.trim()||!v.event_date)throw Error('Event name and date are required.');
                const starts=event&&v.event_date===dateSL(event.starts_at)
                    ?event.starts_at:new Date(v.event_date+'T00:00:00+05:30').toISOString();
                if(event){
                    await checked(db.from('events').update({title:v.title.trim(),starts_at:starts})
                        .eq('id',event.id).eq('category','Financial Activity').eq('published',false).select('id').single());
                }else{
                    await checked(db.from('events').insert({
                        title:v.title.trim(),starts_at:starts,category:'Financial Activity',published:false
                    }).select('id').single());
                }
                await eventAccounts();status(event?'Event account updated.':'Event account created.');
            });
            if(event){
                f.querySelector('[name="title"]').value=event.title;
                f.querySelector('[name="event_date"]').value=dateSL(event.starts_at);
            }
        }

        btn('Add Event',()=>eventEditor());
        const events=await checked(db.from('events')
            .select('id,title,starts_at,category,published')
            .eq('category','Financial Activity').eq('published',false)
            .order('starts_at',{ascending:false}));

        for(const event of events){
            const card=el('article','');
            el('h3',event.title,card);
            el('p',new Date(event.starts_at).toLocaleDateString('en-LK',{timeZone:'Asia/Colombo'}),card);
            btn('Open Event Account',()=>ledger(event.id,event.title),card);
            if(!event.published&&event.category==='Financial Activity'){
                btn('Edit Event',()=>eventEditor(event),card);
                btn('Delete Event',async()=>{
                    const linked=await checked(db.from('transactions').select('id').eq('event_id',event.id).limit(1));
                    if(linked.length)throw Error('This event has financial records. Reassign its transactions to another account using Edit Income / Edit Expense before deleting it.');
                    if(!confirm('Delete '+event.title+'? Existing financial records will not be deleted.'))return;
                    await checked(db.from('events').delete().eq('id',event.id)
                        .eq('category','Financial Activity').eq('published',false).select('id').single());
                    await eventAccounts();status('Event account deleted.');
                },card);
            }
        }
        if(!events.length)el('p','Create your first event account.');
    }

    if(!overrides('transactions'))add('Main Society Account',
        ()=>ledger(null,'Main Society Account'));

    if((finance||admin)&&!overrides('transactions'))add('Financial Events',eventAccounts);

    async function budgetAccounts(){

    root.replaceChildren();

    el('h2','Event Budget Reports');

    el('p','Planning only. Budget amounts do not affect the society balance.');

    btn('Add Event Budget',async()=>{

        root.replaceChildren();

        el('h2','Create Event Budget');

        btn('Back',budgetAccounts);

        const events=await checked(
            db.from('events')
            .select('id,title')
            .eq('category','Financial Budget').eq('published',false)
            .order('title')
        );

        const section=el('section','');

        el('h3','Select existing event',section);

        for(const event of events){

            btn(event.title,
                ()=>budgetLedger(event.id,event.title),
                section
            );

        }

        el('h3','Or create a new event');

        form([
            ['title','Event Name'],
            ['event_date','Event Date','date']
        ],'Create Event Budget',async v=>{

            if(!v.title.trim()||!v.event_date)
                throw Error('Enter event name and date.');

            const event=await checked(
                db.from('events').insert({
                    title:v.title.trim(),
                    starts_at:new Date(
                        v.event_date+'T00:00:00+05:30'
                    ).toISOString(),
                    category:'Financial Budget',
                    published:false
                }).select('id,title').single()
            );

            await budgetLedger(event.id,event.title);
        });
    });

    const events=await checked(
        db.from('events')
        .select('id,title,starts_at')
        .eq('category','Financial Budget').eq('published',false)
        .order('starts_at',{ascending:false})
    );

    for(const event of events){

        const card=el('article','');

        el('h3',event.title,card);

        el('p','Event Budget Report',card);

        btn('Open Budget Report',
            ()=>budgetLedger(event.id,event.title),
            card
        );
    }

    if(!events.length)
        el('p','No events available.');
}

async function budgetLedger(eventId,eventName){

    root.replaceChildren();

    el('h2',eventName+' - Budget Report');

    el('p','Estimated amounts only');

    btn('Back to Budget Reports',budgetAccounts);

    const rows=[];

    for(let offset=0;;offset+=500){

        const page=await checked(
            db.from('budgets')
            .select('*')
            .eq('event_id',eventId)
            .order('created_at')
            .order('id')
            .range(offset,offset+499)
        );

        rows.push(...page);

        if(page.length<500)break;
    }

    const income=rows.filter(r=>r.kind==='income')
        .reduce((s,r)=>s+Number(r.amount),0);

    const expenses=rows.filter(r=>r.kind==='expense')
        .reduce((s,r)=>s+Number(r.amount),0);

    const grid=el('div','');
    grid.className='quick-access-grid';

    for(const [label,value] of [
        ['Estimated Income',income],
        ['Estimated Expenses',expenses],
        ['Estimated Profit / Loss',income-expenses]
    ]){

        const card=el('article','',grid);

        el('h3',label,card);

        el('h2',money(value),card);
    }

    async function budgetEntry(kind,record=null){

        root.replaceChildren();

        el('h2',eventName);

        el('h3',
            (record?'Edit ':'Add ')+
            (kind==='income'
                ?'Estimated Income'
                :'Estimated Expense')
        );

        btn('Back',
            ()=>budgetLedger(eventId,eventName));

        const f=form([
            ['title',kind==='income'
                ?'Expected Income Source'
                :'Expected Expense Description'],
            ['amount','Estimated Amount (LKR)','number']
        ],'Save Budget Record',async v=>{

            const amount=Number(v.amount);

            if(!v.title.trim()||
                !Number.isFinite(amount)||
                amount<=0)
                throw Error('Enter valid details and amount.');

            const payload={
                title:v.title.trim(),
                amount,
                kind,
                event_id:eventId
            };

            if(record){

                await checked(
                    db.from('budgets')
                    .update(payload)
                    .eq('id',record.id)
                    .select('id')
                    .single()
                );

            }else{

                await checked(
                    db.from('budgets')
                    .insert(payload)
                );
            }

            await budgetLedger(eventId,eventName);

            status('Budget record saved.');
        });

        const amount=f.querySelector('[name="amount"]');

        amount.min='0.01';
        amount.step='0.01';

        if(record){

            f.querySelector('[name="title"]').value=
                record.title;

            amount.value=record.amount;
        }
    }

    btn('Add Estimated Income',
        ()=>budgetEntry('income'));

    btn('Add Estimated Expense',
        ()=>budgetEntry('expense'));

    for(const kind of ['income','expense']){

        const section=el('section','');

        el('h2',kind==='income'
            ?'Estimated Income'
            :'Estimated Expenses',section);

        const records=rows.filter(r=>r.kind===kind);

        if(!records.length)
            el('p','No budget records yet.',section);

        for(const r of records){

            const card=el('article','',section);

            el('h3',r.title,card);

            el('p',money(r.amount),card);

            btn('Edit',
                ()=>budgetEntry(kind,r),card);

            btn('Delete',async()=>{

                if(!confirm('Delete this budget record?'))
                    return;

                await checked(
                    db.from('budgets')
                    .delete()
                    .eq('id',r.id)
                    .select('id')
                    .single()
                );

                await budgetLedger(eventId,eventName);

            },card);
        }
    }

    btn('Download Budget Report',async()=>{

        const data=[
            ...rows.map(r=>({
                Description:r.title,
                Type:r.kind,
                Amount:r.amount
            })),
            {
                Description:'Total Estimated Income',
                Type:'Summary',
                Amount:income
            },
            {
                Description:'Total Estimated Expenses',
                Type:'Summary',
                Amount:expenses
            },
            {
                Description:'Estimated Profit / Loss',
                Type:'Summary',
                Amount:income-expenses
            }
        ];

        const escapeCSV=v=>'"'+
            String(v).replace(/"/g,'""')+'"';

        const csv=[
            'Description,Type,Amount',
            ...data.map(r=>[
                r.Description,
                r.Type,
                r.Amount
            ].map(escapeCSV).join(','))
        ].join('\r\n');

        const blob=new Blob(
            ['\uFEFF'+csv],
            {type:'text/csv;charset=utf-8;'}
        );

        const url=URL.createObjectURL(blob);

        const a=document.createElement('a');

        a.href=url;

        a.download=eventName.replace(
            /[^a-zA-Z0-9_-]/g,'-'
        )+'-Budget-Report.csv';

        a.click();

        setTimeout(()=>URL.revokeObjectURL(url),1000);
    });
}

if(finance||admin)add('Budget Reports',budgetAccounts);
}

 if(secretary){add('Attendance Management',()=>attendanceWorkspace101(root,true));mod('meeting_minutes','Meetings',true);if(!overrides('documents'))add('Documents',async()=>{await upload80('cs-documents','Society document');const d=modules.find(x=>x[0]==='documents');await v5Module(p,[d[0],d[1],d[2],[p.role],d[4]],el('div',''))});}
 if(leader)add('Attendance Overview',()=>attendanceWorkspace101(root,false));
 add('My Attendance',()=>ownAttendance101(root,identity.id));
 if(leader||['marketing','designer','social-media'].includes(p.role))add(leader?'Artwork approvals':p.role==='social-media'?'Approved artwork':'Artwork workspace',()=>mountArtwork(root,'tasks'));
 if(p.role==='designer')add('Brand library',()=>mountArtwork(root,'assets'));
 if(p.role==='social-media')add('AI Caption Studio',async()=>{
 const section=el('article','');el('h2','AI Caption Studio',section);el('p','Upload a poster or image and let Gemini create a social media caption. An optional brief helps clarify event details.',section);
 const uploadLabel=el('label','Upload image (JPG, PNG, WebP — up to 4 MB)',section);
 const upload=el('input','',uploadLabel);upload.type='file';upload.accept='image/jpeg,image/png,image/webp';
 const preview=el('img','',section);preview.alt='Selected artwork preview';preview.hidden=true;preview.style.cssText='width:100%;max-height:330px;object-fit:contain;border-radius:12px;margin:10px 0;background:#091320';
 const feedback=el('p','',section);feedback.setAttribute('role','status');
 let image=null,reading=false,selection=0;
 upload.onchange=async()=>{const version=++selection;image=null;preview.hidden=true;preview.removeAttribute('src');feedback.textContent='';const file=upload.files[0];if(!file){reading=false;return}if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>4*1024*1024){upload.value='';reading=false;feedback.textContent='Use a JPG, PNG or WebP image under 4 MB.';return}reading=true;try{const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file)});if(version!==selection)return;image={mimeType:file.type,data:String(data).split(',')[1]};preview.src=String(data);preview.hidden=false;feedback.textContent='Image ready.'}catch{if(version===selection)feedback.textContent='Image could not be read.'}finally{if(version===selection)reading=false}};
 const brief=el('textarea','',el('label','Additional details (optional)',section));brief.rows=3;brief.maxLength=2000;brief.placeholder='Event name, date, venue or preferred tone';brief.style.width='100%';
 function dropdown(label,values){const select=el('select','',el('label',label,section));for(const [value,title] of values)el('option',title,select).value=value;return select}
 const platform=dropdown('Platform',[['instagram','Instagram'],['facebook','Facebook'],['tiktok','TikTok'],['whatsapp','WhatsApp']]);
 const language=dropdown('Language',[['English','English'],['Sinhala','Sinhala'],['Tamil','Tamil']]);
 const generate=el('button','Generate AI Caption',section);generate.type='button';
 const result=el('article','');el('h3','Generated caption',result);const output=el('textarea','',result);output.rows=9;output.style.width='100%';output.placeholder='Your caption will appear here.';
 const copy=el('button','Copy Caption',result);copy.type='button';copy.disabled=true;copy.onclick=async()=>{try{await navigator.clipboard.writeText(output.value);status('Caption copied.')}catch{output.select();status('Select and copy manually.')}};
 const history=el('article','');el('h3','My Caption History',history);const refresh=el('button','Refresh history',history);refresh.type='button';const list=el('div','',history);
 async function loadHistory(){list.replaceChildren();try{const rows=await checked(db.from('ai_caption_history').select('id,platform,prompt,caption,created_at').eq('created_by',identity.id).order('created_at',{ascending:false}).limit(100));if(!rows.length)el('p','No generated captions yet.',list);for(const row of rows){const item=el('details','',list);item.style.cssText='padding:12px;border-bottom:1px solid #34465b';el('summary',row.platform+' · '+new Date(row.created_at).toLocaleString('en-LK',{timeZone:'Asia/Colombo'}),item);const body=el('p',row.caption,item);body.style.whiteSpace='pre-wrap';const use=el('button','Use caption',item);use.type='button';use.onclick=()=>{output.value=row.caption;copy.disabled=false;output.focus()}}}catch(e){el('p','History unavailable: '+e.message,list)}}
 refresh.onclick=loadHistory;
 generate.onclick=async()=>{if(reading||(!image&&!brief.value.trim())){feedback.textContent='Upload an image or enter additional details.';return}generate.disabled=true;upload.disabled=true;generate.textContent='Generating…';feedback.textContent='Gemini is preparing your caption.';try{const {data,error}=await db.functions.invoke('cs-caption-v51',{body:{prompt:brief.value.trim(),platform:platform.value,language:language.value,...(image?{image}:{})}});if(error){let message=error.message;try{message=(await error.context.json()).error||message}catch{}throw Error(message)}if(!data?.caption)throw Error(data?.error||'No caption returned');output.value=data.caption;copy.disabled=false;feedback.textContent=data.history_saved?'Caption generated and saved to history.':'Caption generated, but history save was not confirmed.';await loadHistory()}catch(e){feedback.textContent='Unable to generate caption: '+e.message}finally{generate.disabled=false;upload.disabled=false;generate.textContent='Generate AI Caption'}};
 await loadHistory();
});

if(leader||secretary)mod('email_templates','Email templates',true);
 const notification=add('Notifications',()=>notificationCenter93(identity.id));watchNotifications93(identity.id);
 const profileItem=add('My profile',async()=>{el('p',identity.full_name+' | '+identity.role);form([['full_name','Full name']],'Save profile',async v=>{await checked(db.from('profiles').update(v).eq('id',identity.id).select('id').single());identity.full_name=v.full_name;document.querySelector('.sidebar-profile small').textContent=identity.full_name;document.querySelector('#sidebarAvatar').textContent=identity.full_name[0];document.querySelector('#topAvatar').textContent=identity.full_name[0];await refreshCurrentWorkspace()}).querySelector('input').value=identity.full_name;const a=el('a','Password recovery');a.href='forgot-password.html'});
 const settingsItem = {
    name: 'Settings',
    b: document.querySelector('[data-page="settings"]'),
    fn: async () => {
        el('h2','Account settings');
        el('p','Change your account password.');

        form([
            ['password','New password','password'],
            ['confirm_password','Confirm password','password']
        ],'Update password',async v => {
            if(v.password.length < 8)
                throw Error('Use at least 8 characters.');

            if(v.password !== v.confirm_password)
                throw Error('Passwords do not match.');

            await checked(db.auth.updateUser({
                password:v.password
            }));

            status('Password updated successfully.');
        });
    }
};

for(const b of document.querySelectorAll('[data-page]')){
    b.onclick = async () => {
        const page = b.dataset.page;

        if(page === 'settings'){
            await open(settingsItem);
        }else if(page === 'notifications'){
            await open(notification);
        }else{
            await open(profileItem);
        }

        document.querySelectorAll('.portal-nav')
            .forEach(x=>x.classList.remove('active'));

        b.classList.add('active');
    };
}

document.querySelectorAll('#portalNavigation .portal-nav')
    .forEach(b=>b.addEventListener('click',()=>{
        document.querySelectorAll('.portal-sidebar > .portal-nav')
            .forEach(x=>x.classList.remove('active'));
    }));
 document.querySelector('#logoutButton').onclick=async()=>{await checked(db.auth.signOut({scope:'local'}));go('login.html')};if(acting)btn('Return to Super Admin',()=>go(roles.super_admin),document.querySelector('.portal-top-actions'));
 const old=document.querySelector('#cs-artwork72-link');if(old)old.remove();
 if(finance||admin){const names=['Financial Dashboard','Main Society Account','Financial Events','Budget Reports','AI Assistant'];const grouped=names.map(n=>items.find(x=>x.name===n)).filter(Boolean);if(grouped.length){const first=items.findIndex(x=>grouped.includes(x));const rest=items.filter(x=>!grouped.includes(x));rest.splice(first,0,...grouped);items.splice(0,items.length,...rest);for(const item of items)nav.append(item.b);}}
 await open(items[0]);
}
async function upload80(bucket,label){el('h2',label);const i=el('input','');i.type='file';const out=el('input','');out.readOnly=true;btn('Upload',async()=>{const f=i.files[0];if(!f||f.size>10*1024*1024)throw Error('Select a file under 10 MB');const u=await checked(db.auth.getUser());const path=u.user.id+'/'+crypto.randomUUID()+'-'+f.name.replace(/[^a-zA-Z0-9._-]/g,'_');await checked(db.storage.from(bucket).upload(path,f));out.value=path;status('Uploaded. Copy the path into the related record.')});btn('Copy file path',()=>navigator.clipboard.writeText(out.value));}
(async()=>{csLoadingStart('Loading CS-CONNECT…');try{if(authStorage115.getItem(AUTH_STORAGE_KEY115)){await checkSessionLimits115();if(idleSigningOut113)return;}if(!await passwordGate())return;if(mode==='login'){login();const p=await profile();if(p?.status==='active'){await loadDynamicRoles();if(roles[p.role]&&roleActive85(p.role))go(roles[p.role]);}}else if(mode==='register')registration();else if(document.body.classList.contains('cs-v53'))await dashboard53();else await dashboard()}catch(e){status(e.message)}finally{csLoadingEnd()}})();








function icon55Fixed(name){
    const n = String(name).toLowerCase();

    if(n.includes('dashboard')) return '\u2302';
    if(n.includes('account')) return '\u2659';
    if(n.includes('balance')) return '\u25C8';
    if(n.includes('expense')) return '\u2713';
    if(n.includes('event')) return '\u25A6';
    if(n.includes('artwork')) return '\u2727';
    if(n.includes('email')) return '\u2709';
    if(n.includes('notification')) return '\u25CE';
    if(n.includes('profile')) return '\u25C7';
    if(n.includes('setting')) return '\u2699';
    if(n.includes('attendance')) return '\u2611';
    if(n.includes('document')) return '\u25A4';
    if(n.includes('finance')) return '\u25C8';
    if(n.includes('report')) return '\u25A5';
    if(n.includes('calendar')) return '\u25A6';
    if(n.includes('marketing')) return '\u2690';

    return '\u25C7';
}
function csGlobalIcon(name){
    const n=String(name).toLowerCase();

    const icons=[
        [/dashboard|overview/,'\u2302'],
        [/account|member/,'\u2659'],
        [/approval/,'\u2713'],
        [/balance|finance|budget|expense|income/,'\u25C8'],
        [/event|calendar|date/,'\u25A6'],
        [/artwork|design|task/,'\u270E'],
        [/library|document|receipt|file/,'\u25A4'],
        [/email|message|inquir/,'\u2709'],
        [/notification/,'\u25CE'],
        [/profile/,'\u2659'],
        [/setting/,'\u2699'],
        [/attendance/,'\u2611'],
        [/report|analytics/,'\u25A5'],
        [/marketing|campaign/,'\u2690'],
        [/meeting/,'\u25CB'],
        [/social|caption/,'\u2606'],
        [/logout|sign out/,'\u2192']
    ];

    return icons.find(([pattern])=>
        pattern.test(n)
    )?.[1] || '\u25C7';
}