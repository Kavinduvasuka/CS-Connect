window.CSInquiries=(()=>{
'use strict';
const KEY='cs-public-inquiries-v1', ROLES=['president','vice-president','secretary'];
const role=()=>document.body.dataset.role||sessionStorage.getItem('cs-demo-role');
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
function read(){const v=JSON.parse(localStorage.getItem(KEY)||'[]');if(!Array.isArray(v))throw Error('Invalid inquiry data');return v}
function save(v){localStorage.setItem(KEY,JSON.stringify(v))}
function button(text,fn){const b=el('button',text,'btn small');b.type='button';b.onclick=fn;return b}
function publicForm(){
 const d=el('dialog',undefined,'cs-inquiry-dialog');d.id='cs-inquiry-dialog';
 d.innerHTML='<form id="cs-inquiry-form"><div class="cs-inquiry-head"><h2>Connect With Us</h2><button type="button" aria-label="Close" class="cs-inquiry-close">&times;</button></div><p>Send an inquiry to our executive leadership team.</p><label>Full name<input name="name" required maxlength="120" autocomplete="name"></label><label>Email address<input name="email" type="email" required maxlength="180" autocomplete="email"></label><label>Phone number<input name="phone" type="tel" required maxlength="30" autocomplete="tel"></label><label>Message<textarea name="message" required maxlength="3000" rows="5"></textarea></label><p class="cs-inquiry-note">Demo only: use fictional details. Messages are stored in this browser, not sent over the internet.</p><button class="btn" type="submit">Send Message</button><p role="status" class="cs-inquiry-status"></p></form>';
 document.body.append(d);const f=d.querySelector('form'),status=d.querySelector('[role=status]');d.querySelector('.cs-inquiry-close').onclick=()=>d.close();
 const open=()=>{status.textContent='';if(!d.open)d.showModal()};
 const section =
    document.querySelector("#contact") ||
    [...document.querySelectorAll("section")].find(s =>
        /connect with us/i.test(s.textContent)
    );

 if (section) {
    const links = [...section.querySelectorAll("a, button")];

    const old = links.find(a =>
        /executive\s*portal/i.test(a.textContent)
    );

    const existing = links.filter(a =>
        /^connect\s+with\s+us/i.test(a.textContent.trim())
    );

    let cta = document.createElement("button");

    cta.type = "button";
    cta.className = old?.className || "btn";
    cta.id = "cs-connect-button";
    cta.textContent = "Connect With Us \u2192";

    cta.style.cursor = "pointer";
    cta.style.font = "inherit";
    cta.style.border = "0";
    cta.style.background = "#377cff";
    cta.style.color = "#ffffff";
    cta.style.padding = "15px 24px";
    cta.style.borderRadius = "10px";
    cta.style.fontWeight = "600";

    if (old) {
        old.replaceWith(cta);
    } else {
        const target =
            section.querySelector(".contact, .card") || section;
        target.append(cta);
    }

    existing.forEach(b => b.remove());

    cta.addEventListener("click", e => {
        e.preventDefault();
        open();
    });
 }
 f.onsubmit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData(f));for(const k of ['name','email','phone','message'])data[k]=data[k].trim();if(Object.values(data).some(v=>!v)){status.textContent='Please complete all fields.';return}if(!/^[+\d][\d\s().-]{5,29}$/.test(data.phone)){status.textContent='Enter a valid phone number.';return}try{const records=read();records.unshift({...data,id:globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random(),createdAt:new Date().toISOString(),readBy:{},status:'Open',history:[]});save(records);f.reset();status.textContent='Inquiry saved to this browser for the leadership team (demo).'}catch(err){status.textContent='Unable to save inquiry. '+err.message}};
}
let activeRoot=null;
function render(page,root){if(page!=='Website Inquiries'||!ROLES.includes(role()))return false;activeRoot=root;draw(root);return true}
function draw(root){root.replaceChildren();const heading=el('div',undefined,'management-heading');heading.append(el('h2','Website Inquiries'),el('p','Shared inbox for President, Vice President and Secretary. Local demo only.'));root.append(heading);let items;try{items=read()}catch(e){root.append(el('p',e.message));return}const actor=role()+':'+(sessionStorage.getItem('cs-demo-member')||'demo');const unread=items.filter(x=>!x.readBy?.[actor]).length;root.append(el('p',`${items.length} total | ${unread} unread | ${items.filter(x=>x.status==='Open').length} open`));const search=el('input');search.placeholder='Search name, email or message';search.type='search';const list=el('div',undefined,'cs-inquiry-list');root.append(search,list);function update(id,fn){try{const all=read(),item=all.find(x=>x.id===id);if(!item)return;fn(item);save(all);draw(root)}catch(e){alert('Could not update inquiry: '+e.message)}}function display(){list.replaceChildren();const q=search.value.toLowerCase();for(const item of items.filter(x=>[x.name,x.email,x.phone,x.message,x.status].join(' ').toLowerCase().includes(q))){const card=el('article',undefined,'portal-panel cs-inquiry-card');card.append(el('h3',item.name),el('p',`${item.status} · ${item.readBy?.[actor]?'Read':'Unread'} · ${new Date(item.createdAt).toLocaleString()}`),el('p','Email: '+item.email),el('p','Phone: '+item.phone),el('p',item.message,'cs-inquiry-message'));const actions=el('div',undefined,'management-actions');actions.append(button('Mark as read',()=>update(item.id,x=>{(x.readBy||={})[actor]=new Date().toISOString()})),button(item.status==='Resolved'?'Reopen':'Resolve',()=>update(item.id,x=>{x.status=x.status==='Resolved'?'Open':'Resolved';(x.history||=[]).push({actor,status:x.status,at:new Date().toISOString()});(x.readBy||={})[actor]=new Date().toISOString()})));card.append(actions);list.append(card)}if(!list.children.length)list.append(el('p','No inquiries found.'))}search.oninput=display;display()}
if(!document.body.dataset.role)publicForm();
addEventListener('storage',e=>{if(e.key===KEY&&activeRoot?.querySelector('.cs-inquiry-list')&&ROLES.includes(role()))draw(activeRoot)});
return {render};
})();
