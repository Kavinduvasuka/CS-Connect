import './cs-validation109.js';
import { captchaToken } from './cs-turnstile.js';
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.95.3/+esm';
const csInvite57=new URLSearchParams(location.hash.slice(1)).get("type")==="invite";
const db=createClient(CSConfig.url,CSConfig.key,{auth:{storageKey:'cs-recovery-v54',persistSession:false,autoRefreshToken:false,detectSessionInUrl:true,flowType:'implicit'}});
const form=document.querySelector('form'), message=document.querySelector('#live-status'), submit=form.querySelector('button[type=submit]');
const say=t=>message.textContent=t;
const reset=document.body.dataset.mode==='reset';
let ready=false;const params=new URLSearchParams(location.search);const token=params.get('token_hash');const type=params.get('type');
if(reset){submit.disabled=true;say('Checking your recovery link...');const enable=session=>{if(session){ready=true;submit.disabled=false;say('Enter your new password.')}};db.auth.onAuthStateChange((event,session)=>{if(['PASSWORD_RECOVERY','SIGNED_IN','INITIAL_SESSION'].includes(event))enable(session)});(async()=>{try{if(token&&['invite','recovery'].includes(type)){const {data,error}=await db.auth.verifyOtp({token_hash:token,type});if(error)throw error;enable(data.session)}else{const {data,error}=await db.auth.getSession();if(error)throw error;enable(data.session)}if(!ready)say('Recovery link invalid or expired. Request a new email.')}catch(e){say(e.message+' — request a new recovery email.')}})();}
form.addEventListener('submit',async e=>{e.preventDefault();if(reset&&!ready)return;submit.disabled=true;try{
if(!reset){const {error}=await db.auth.resetPasswordForEmail(form.email.value.trim(),{redirectTo:new URL('reset-password.html',document.baseURI).href,captchaToken:await captchaToken()});if(error)throw error;say('If an account exists, a password recovery email will be sent. Check your inbox and spam folder.');}
else{const password=form.password.value;if(password.length<8||password!==form.confirm_password.value)throw Error('Use at least 8 characters and matching passwords.');const {error}=await db.auth.updateUser({password});if(error)throw error;ready=false;const result=await db.auth.signOut({scope:'global'});form.reset();if(result.error){say('Password updated. Please close this page and sign out of any existing sessions.');return;}localStorage.removeItem('cs-live-auth-v1');sessionStorage.removeItem('cs-live-auth-v1');sessionStorage.removeItem('cs-last-activity113');localStorage.removeItem('cs-live-auth-v1-code-verifier');say('Password updated. Return to login using your new password.');}
}catch(e){say(e.message||'Request failed. Try again.');}finally{submit.disabled=reset&&!ready;}});
for(const checkbox of document.querySelectorAll('[data-show]'))checkbox.addEventListener('change',()=>{for(const field of form.querySelectorAll('[data-password]'))field.type=checkbox.checked?'text':'password';});
