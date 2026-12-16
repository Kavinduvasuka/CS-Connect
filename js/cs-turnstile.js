const SITE_KEY='0x4AAAAAAGxStJYjWV4WC-y9';
let loading;
function api(){
 if(window.turnstile)return Promise.resolve(window.turnstile);
 if(!loading)loading=new Promise((resolve,reject)=>{
 const script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true;
 const timer=setTimeout(()=>{script.remove();reject(Error('Security verification unavailable. Refresh and try again.'))},15000);
 script.onload=()=>{clearTimeout(timer);window.turnstile?resolve(window.turnstile):reject(Error('Security verification unavailable.'))};
 script.onerror=()=>{clearTimeout(timer);script.remove();reject(Error('Security verification could not load. Check your connection.'))};document.head.append(script);
 }).catch(e=>{loading=null;throw e});
 return loading;
}
export async function captchaToken(){
 const ts=await api();
 return new Promise((resolve,reject)=>{
 const host=document.createElement('div');host.setAttribute('aria-label','Security verification');host.style.cssText='position:fixed;inset:0;z-index:2147483647;background:rgba(5,11,23,.85);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:16px;color:white';const label=document.createElement('p');label.textContent='Please wait… Verifying securely.';label.style.cssText='text-align:center;margin:0;font-size:16px;line-height:1.5';label.setAttribute('role','status');host.append(label);const widget=document.createElement('div');host.append(widget);document.body.append(host);
 let id,done=false;
 const finish=(err,token)=>{if(done)return;done=true;clearTimeout(timer);queueMicrotask(()=>{try{if(id!==undefined)ts.remove(id)}finally{host.remove()}});err?reject(err):resolve(token)};
 const fail=()=>finish(Error('Security verification failed. Please try again.'));
 const timer=setTimeout(()=>finish(Error('Security verification timed out. Please try again.')),120000);
 try{id=ts.render(widget,{sitekey:SITE_KEY,'before-interactive-callback':()=>{label.textContent='Please complete the security check to continue.'},'after-interactive-callback':()=>{label.textContent='Please wait… Verifying securely.'},callback:token=>token?finish(null,token):fail(),'error-callback':code=>{finish(Error('Security verification failed'+(code?' (code '+String(code).replace(/[^0-9]/g,'')+')':'')+'. Please try again.'));return true},'expired-callback':fail,'timeout-callback':fail});}catch(e){finish(e)}
 });
}
