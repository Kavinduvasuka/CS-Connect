async function sendMembershipDecision(name,email,approved){
 const sender=Deno.env.get("SMTP_EMAIL")?.trim(),password=Deno.env.get("SMTP_APP_PASSWORD")?.replace(/\s/g,"");
 if(!sender||!password)return "not_configured";
 const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const link="https://kavinduvasuka.github.io/CS-Connect/login.html";
 const title=approved?"Membership approved":"Membership application update";
 const message=approved?"Congratulations! Your membership application has been approved. You are now officially registered as a member of the Computing Society of ICBT. Sign in using your registered email and password.":"Thank you for your interest in joining the Computing Society of ICBT. Your membership application has not been approved at this time. Please contact the society for further information.";
 let transport;try{
 const {default:nodemailer}=await import("npm:nodemailer@9.0.0");
 transport=nodemailer.createTransport({host:"smtp.gmail.com",port:465,secure:true,auth:{user:sender,pass:password},connectionTimeout:8000,greetingTimeout:8000,socketTimeout:12000});
 const info=await transport.sendMail({from:{name:"Computing Society of ICBT",address:sender},to:[{address:email}],subject:approved?"Welcome to the Computing Society of ICBT!":"Update on Your Membership Application | CS Connect",text:"Dear "+name+",\n\n"+message+(approved?"\n\nLogin: "+link:"\n\nContact: csoficbtsupport@gmail.com")+"\n\nBest regards,\nComputing Society of ICBT",html:`<div style="background:#edf2f7;padding:24px;font:15px Arial,sans-serif;color:#263548"><div style="max-width:600px;margin:auto;background:white;border-radius:14px;overflow:hidden"><div style="background:#0b1729;color:white;padding:28px;text-align:center"><h1>CS Connect</h1><p>Computing Society of ICBT</p></div><div style="padding:28px;line-height:1.7"><h2>${title}</h2><p>Dear ${esc(name)},</p><p>${message}</p>${approved?'<p style="text-align:center;margin:30px 0"><a href="'+link+'" style="background:#1267bb;color:white;padding:14px 24px;border-radius:8px;text-decoration:none;font-weight:bold">Login to CS Connect</a></p>':'<p>Contact: <a href="mailto:csoficbtsupport@gmail.com">csoficbtsupport@gmail.com</a></p>'}<p>Best regards,<br>Executive Committee<br><strong>Computing Society of ICBT</strong></p></div><div style="background:#0b1729;color:#d5e0ef;text-align:center;padding:18px;font-size:12px">CS Connect | Automatically generated email</div></div></div>`});
 return info.accepted?.length?"sent":"failed";
 }catch(e){console.warn("Membership email failed",typeof e?.code==="string"?e.code:"SMTP_ERROR");return "failed"}finally{transport?.close()}
}
async function sendWelcome(name,email,role){
 const sender=Deno.env.get("SMTP_EMAIL")?.trim(), password=Deno.env.get("SMTP_APP_PASSWORD")?.replace(/\s/g,"");
 if(!sender||!password)return "not_configured";
 const labels={"president":"President","vice-president":"Vice President","secretary":"Secretary","assistant-secretary":"Assistant Secretary","treasurer":"Treasurer","assistant-treasurer":"Assistant Treasurer","marketing":"Marketing Head","social-media":"Social Media Manager","designer":"Designer","event-head":"Event Head","public_page_controller":"Public Page Controller"};
 const lecturer=role==="faculty-reviewer"||role==="Lecturer"; const position=lecturer?"Lecturer":labels[role]||role;
 const escapeHtml=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const link="https://kavinduvasuka.github.io/CS-Connect/login.html";
 let transport;
 try{
 const {default:nodemailer}=await import("npm:nodemailer@9.0.0");
 transport=nodemailer.createTransport({host:"smtp.gmail.com",port:465,secure:true,auth:{user:sender,pass:password},connectionTimeout:8000,greetingTimeout:8000,socketTimeout:12000});
 const info=await transport.sendMail({from:{name:"Computing Society of ICBT",address:sender},to:[{address:email}],subject:lecturer?"Welcome to CS Connect | Lecturer Portal":"Welcome to the Executive Committee | CS Connect",text:"Dear "+name+",\n\nYour "+(lecturer?"lecturer":"executive")+" account has been registered on CS Connect as "+position+".\nRegistered email: "+email+"\n\nLogin: "+link+"\nUse your temporary password provided separately. Change it on your first login.\n\nWelcome aboard!\nComputing Society of ICBT",html:`<div style="background:#edf2f7;padding:24px;font:15px Arial,sans-serif;color:#263548"><div style="max-width:600px;margin:auto;background:white;border-radius:14px;overflow:hidden"><div style="background:#0b1729;color:white;padding:28px;text-align:center"><h1>CS Connect</h1><p>Computing Society of ICBT</p></div><div style="padding:28px;line-height:1.7"><h2>${lecturer?"Welcome to the Lecturer Portal!":"Welcome to the Executive Committee!"}</h2><p>Dear ${escapeHtml(name)},</p><p>Your ${lecturer?"lecturer":"executive"} account has been successfully registered on our official society management platform.${lecturer?" You can review artwork, provide feedback, view society financial summaries and submit ideas.":""}</p><div style="background:#edf4fa;padding:18px;border-left:4px solid #1267bb"><strong>${lecturer?"Lecturer":"Executive"} Account Details</strong><br>Name: ${escapeHtml(name)}<br>Designation: ${escapeHtml(position)}<br>Registered email: ${escapeHtml(email)}</div><p>Sign in using your registered email and the temporary password provided separately. You must change your password at first login.</p><p style="text-align:center;margin:30px 0"><a href="${link}" style="background:#1267bb;color:white;padding:14px 24px;border-radius:8px;text-decoration:none;font-weight:bold">Login to CS Connect</a></p><p>We look forward to your valuable contributions. Welcome aboard!</p><p>Best regards,<br>Executive Committee<br><strong>Computing Society of ICBT</strong></p></div><div style="background:#0b1729;color:#d5e0ef;text-align:center;padding:18px;font-size:12px">CS Connect | Official Society Management Platform<br>Automatically generated email</div></div></div>`});
 return info.accepted?.length?"sent":"failed";
 }catch(e){console.warn("Welcome email failed",typeof e?.code==="string"?e.code:"SMTP_ERROR");return "failed"}finally{transport?.close()}
}
Deno.serve(async req=>{
const headers={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization,apikey,content-type,x-client-info","Access-Control-Allow-Methods":"POST,OPTIONS","Content-Type":"application/json"};
const reply=(x,s=200)=>new Response(JSON.stringify(x),{status:s,headers});
if(req.method==="OPTIONS")return new Response(null,{headers});if(req.method!=="POST")return reply({error:"Method not allowed"},405);
try{
const auth=req.headers.get("Authorization")||"";if(!auth.startsWith("Bearer "))return reply({error:"Sign in required"},401);
const url=Deno.env.get("SUPABASE_URL"),anon=Deno.env.get("SUPABASE_ANON_KEY"),svc=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
if(!url||!anon||!svc)return reply({error:"Server configuration incomplete"},503);
const r=await fetch(url+"/auth/v1/user",{headers:{Authorization:auth,apikey:anon}});if(!r.ok)return reply({error:"Invalid session"},401);const user=await r.json();const actor=user.id;
const h={Authorization:"Bearer "+svc,apikey:svc,"Content-Type":"application/json"};
const call=async(path,init={})=>fetch(url+path,{...init,headers:{...h,...init.headers}});
const requestBody=await req.json();
if(requestBody.action==="complete_password"){
if(!user.app_metadata?.cs_must_change_password)return reply({ok:true});
const password=requestBody.password;if(typeof password!=="string"||password.length<8||password.length>128)return reply({error:"Invalid password"},400);
const x=await call("/auth/v1/admin/users/"+encodeURIComponent(actor),{method:"PUT",body:JSON.stringify({password,app_metadata:{...user.app_metadata,cs_must_change_password:false}})});return x.ok?reply({ok:true}):reply({error:"Password update failed"},400);
}
if(user.app_metadata?.cs_must_change_password)return reply({error:"Change initial password first"},403);
const pr=await call("/rest/v1/profiles?select=id,role,status&id=eq."+encodeURIComponent(actor));if(!pr.ok)return reply({error:"Authorization check failed"},403);const a=(await pr.json())[0];
if(requestBody.action==="finance_summary"){
 if(!["super_admin","treasurer","assistant-treasurer"].includes(a?.role)||a.status!=="active")return reply({error:"Finance role required"},403);
 const permissionResponse=await call("/rest/v1/society_designations?select=permissions,active&login_key=eq."+encodeURIComponent(a.role));if(!permissionResponse.ok)return reply({error:"Permission lookup failed"},503);const roleConfig=(await permissionResponse.json())[0];if(a.role!=="super_admin"&&(!roleConfig?.active||roleConfig.permissions?.transactions?.view===false))return reply({error:"Financial permission required"},403);
 const month=requestBody.month;if(typeof month!=="string"||!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)||month<"2000-01"||month>"2100-12")return reply({error:"Invalid month"},400);
 const start=new Date(month+"-01T00:00:00+05:30"),end=new Date(Date.UTC(Number(month.slice(0,4)),Number(month.slice(5,7)),1)-19800000);
 const query="/rest/v1/transactions?select=kind,amount&status=eq.approved&created_at=gte."+encodeURIComponent(start.toISOString())+"&created_at=lt."+encodeURIComponent(end.toISOString())+"&order=id";
 let income=0,expenses=0;for(let offset=0;;offset+=500){const result=await call(query+"&limit=500&offset="+offset);if(!result.ok)return reply({error:"Could not read transactions"},502);const rows=await result.json();for(const row of rows){if(row.kind==="income")income+=Number(row.amount);else if(row.kind==="expense")expenses+=Number(row.amount)}if(rows.length<500)break}
 const recipients=await call("/rest/v1/profiles?select=id&status=eq.active&role=in.(president,vice-president)");if(!recipients.ok)return reply({error:"Leadership lookup failed"},502);const people=await recipients.json();if(!people.length)return reply({error:"No active President or Vice President accounts"},409);
 let pendingIncome=0;for(let offset=0;;offset+=500){const pr=await call("/rest/v1/transactions?select=amount&kind=eq.income&status=eq.pending&order=id&limit=500&offset="+offset);if(!pr.ok)return reply({error:"Could not read pending income"},502);const rows=await pr.json();for(const row of rows)pendingIncome+=Number(row.amount);if(rows.length<500)break}
 const money=n=>"LKR "+n.toFixed(2);const body="Month: "+month+"\nTotal income: "+money(income)+"\nTotal expenses: "+money(expenses)+"\nNet surplus / deficit: "+money(income-expenses)+"\nOutstanding pending income (all dates, excluded from actual balance): "+money(pendingIncome)+"\nApproved transactions only; month based on recorded date (Sri Lanka time).";
 const sent=await call("/rest/v1/notifications",{method:"POST",body:JSON.stringify(people.map(x=>({recipient:x.id,title:"Financial summary | "+month,body})))});
 if(!sent.ok)return reply({error:"Could not send report"},502);return reply({ok:true,recipients:people.length,income,expenses,net:income-expenses,pendingIncome});
}
if(requestBody.action==="member_decision"){
 if(!["super_admin","secretary","assistant-secretary"].includes(a?.role)||a.status!=="active")return reply({error:"Secretary or Super Admin required"},403);
 const {id,decision}=requestBody;if(typeof id!=="string"||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)||!["active","rejected"].includes(decision)||id===actor)return reply({error:"Invalid membership decision"},400);
 const target=await call("/auth/v1/admin/users/"+encodeURIComponent(id));if(!target.ok)return reply({error:"Member account lookup failed"},404);const u=await target.json();const email=u.email||u.user?.email;if(typeof email!=="string"||!email)return reply({error:"Member email unavailable"},400);
 const update=await fetch(url+"/rest/v1/profiles?id=eq."+encodeURIComponent(id)+"&role=eq.member&status=eq.pending&select=id,full_name",{method:"PATCH",headers:{Authorization:auth,apikey:anon,"Content-Type":"application/json",Prefer:"return=representation"},body:JSON.stringify({status:decision})});
 if(!update.ok)return reply({error:"Membership decision denied"},403);const rows=await update.json();if(rows.length!==1)return reply({error:"Request already processed or not accessible. Refresh the list."},409);
 const decision_email=await sendMembershipDecision(rows[0].full_name,email,decision==="active");
 return reply({ok:true,decision,decision_email});
}
const secretary=["secretary","assistant-secretary"].includes(a?.role);if(a?.status!=="active"||(!secretary&&!["super_admin","president","vice-president"].includes(a?.role)))return reply({error:"Authorized account manager required"},403); const emergency=a.role==="super_admin";if(secretary&&!["create","delete"].includes(requestBody.action))return reply({error:"Operation not permitted for secretary"},403);if(secretary&&requestBody.action==="create"&&requestBody.role!=="member")return reply({error:"General member role required"},403);
const b=requestBody;const roles=["president","vice-president","secretary","assistant-secretary","treasurer","assistant-treasurer","marketing","social-media","designer","event-head","public_page_controller","faculty-reviewer","member"];
const audit=async(action,target)=>{const x=await call("/rest/v1/audit_logs",{method:"POST",body:JSON.stringify({actor,action,target})});return x.ok};
const catalog=await call("/rest/v1/society_designations?select=login_key,name,active");if(!catalog.ok)return reply({error:"Role catalog unavailable"},502);const roleCatalog=await catalog.json();const customRoles=roleCatalog.filter(x=>/^custom_[0-9a-f]{32}$/.test(x.login_key));roles.push(...customRoles.map(x=>x.login_key));const executiveRoles=roles.filter(x=>x!=="member");const activeRoles=roles.filter(k=>roleCatalog.some(x=>x.login_key===k&&x.active));const activeExecutiveRoles=activeRoles.filter(x=>x!=="member");
if(!emergency && !["invite","create","delete","edit","remove","reactivate","list"].includes(b.action))return reply({error:"Operation reserved for Super Admin"},403);
if(b.action==="create"){
if(!emergency&&!secretary&&!activeExecutiveRoles.includes(b.role))return reply({error:"Executive role required"},403);if(secretary&&b.role!=="member")return reply({error:"General member role required"},403);
const name=typeof b.full_name==="string"?b.full_name.trim():"", email=typeof b.email==="string"?b.email.trim():"", uid=typeof b.university_id==="string"?b.university_id.trim():"";
if(!name||name.length>150||email.length>254||!/^\S+@\S+\.\S+$/.test(email)||typeof b.password!=="string"||b.password.length<8||b.password.length>128||!activeRoles.includes(b.role)||uid.length>100)return reply({error:"Invalid account details"},400);
const c=await call("/auth/v1/admin/users",{method:"POST",body:JSON.stringify({email,password:b.password,email_confirm:true,user_metadata:{full_name:name,university_id:uid||null},app_metadata:{cs_must_change_password:true}})});if(!c.ok)return reply({error:"Account creation failed. Check duplicate email, university ID and password policy."},400);const u=await c.json();
const id=u.id||u.user?.id;if(!id)return reply({error:"Account created; check Authentication dashboard"},502);
const update=await call("/rest/v1/profiles?id=eq."+encodeURIComponent(id),{method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify({role:b.role,status:"active"})});if(!update.ok||!(await update.json()).length){await audit("Created account pending setup",id);return reply({error:"Account created but remains pending. Assign role in member management."},409)}
const logged=await audit("Created account: "+b.role,id);const welcome_email=b.role==="member"?(secretary?await sendMembershipDecision(name,email,true):"not_applicable"):await sendWelcome(name,email,b.role==="faculty-reviewer"?b.role:roleCatalog.find(x=>x.login_key===b.role)?.name||b.role);return reply({ok:true,id,audit_logged:logged,welcome_email});
}
if(b.action==="delete"){
if(typeof b.id!=="string"||!/^[0-9a-f-]{36}$/i.test(b.id)||b.id===actor)return reply({error:"Invalid or protected account"},400);
const t=await call("/rest/v1/profiles?select=role&id=eq."+encodeURIComponent(b.id));if(!t.ok)return reply({error:"Target lookup failed"},403);const target=(await t.json())[0];if(!target||target.role==="super_admin"||(secretary?target.role!=="member":(!emergency&&!executiveRoles.includes(target.role))))return reply({error:"Protected account"},403);
const d=await call("/auth/v1/admin/users/"+encodeURIComponent(b.id),{method:"DELETE"});if(!d.ok)return reply({error:"Deletion failed; account may have linked records or storage files"},409);return reply({ok:true,audit_logged:await audit("Deleted account",b.id)});
}
if(b.action==="complete_password"){
return reply({error:"Unsupported"},400);
}
if(b.action==="list"){
const res=await call("/rest/v1/profiles?select=id,full_name,role,status,university_id&role=in.("+executiveRoles.join(",")+")&order=full_name");if(!res.ok)return reply({error:"Could not load executives"},502);return reply({ok:true,members:await res.json()});
}
if(b.action==="invite"){
const name=typeof b.full_name==="string"?b.full_name.trim():"",email=typeof b.email==="string"?b.email.trim():"";
if(!name||name.length>150||email.length>254||!/^\S+@\S+\.\S+$/.test(email)||!activeExecutiveRoles.includes(b.role))return reply({error:"Enter a valid name, email and active executive designation"},400);
const redirects=["http://127.0.0.1:5500/reset-password.html","http://localhost:5500/reset-password.html"];if(!redirects.includes(b.redirectTo))return reply({error:"Recovery redirect URL not allowed"},400);const c=await call("/auth/v1/invite?redirect_to="+encodeURIComponent(b.redirectTo),{method:"POST",body:JSON.stringify({email,data:{full_name:name}})});if(!c.ok){const err=await c.json().catch(()=>({}));return reply({error:err.error_code==="email_exists"?"Email already registered":"Invitation failed. Check email settings or existing account."},400)}const u=await c.json();const id=u.id||u.user?.id;if(!id)return reply({error:"Check Authentication dashboard for invitation status"},502);
const up=await call("/rest/v1/profiles?id=eq."+encodeURIComponent(id),{method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify({role:b.role,status:"active"})});if(!up.ok||!(await up.json()).length)return reply({error:"Invitation sent but role assignment failed. Contact administrator."},409);
return reply({ok:true,id,audit_logged:await audit("Invited executive: "+b.role,id)});
}
if(["edit","remove","reactivate"].includes(b.action)){
if(typeof b.id!=="string"||!/^[0-9a-f-]{36}$/i.test(b.id)||b.id===actor)return reply({error:"Invalid or protected account"},400);
const t=await call("/rest/v1/profiles?select=id,role,status&id=eq."+encodeURIComponent(b.id));if(!t.ok)return reply({error:"Target lookup failed"},403);const target=(await t.json())[0];if(!target||!executiveRoles.includes(target.role))return reply({error:"Protected account"},403);
let patch={};if(b.action==="edit"){if(typeof b.full_name!=="string"||!b.full_name.trim()||b.full_name.trim().length>150||!activeExecutiveRoles.includes(b.role))return reply({error:"Invalid member details"},400);patch={full_name:b.full_name.trim(),role:b.role}}else patch={status:b.action==="remove"?"suspended":"active"};
const up=await call("/rest/v1/profiles?id=eq."+encodeURIComponent(b.id)+"&role=eq."+encodeURIComponent(target.role),{method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify(patch)});if(!up.ok||!(await up.json()).length)return reply({error:"Member update failed"},409);
return reply({ok:true,audit_logged:await audit("Executive "+b.action,b.id)});
}

if(b.action==="reset"){
if(typeof b.id!=="string"||!/^[0-9a-f-]{36}$/i.test(b.id)||typeof b.password!=="string"||b.password.length<8||b.password.length>128)return reply({error:"Invalid reset request"},400);
const t=await call("/rest/v1/profiles?select=role&id=eq."+encodeURIComponent(b.id));if(!t.ok)return reply({error:"Target check failed"},403);const target=(await t.json())[0];if(!target||target.role==="super_admin"||b.id===actor)return reply({error:"Protected account"},403);
const x=await call("/auth/v1/admin/users/"+encodeURIComponent(b.id),{method:"PUT",body:JSON.stringify({password:b.password})});if(!x.ok)return reply({error:"Password reset rejected by authentication policy"},400);return reply({ok:true,audit_logged:await audit("Reset member password",b.id)});
}
return reply({error:"Unsupported action"},400);
}catch{return reply({error:"Server request failed"},500)}
});