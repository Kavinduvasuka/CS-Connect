(()=>{'use strict';if(document.getElementById('cs-ai-launch'))return;const base=new URL('../',document.currentScript.src),page=location.pathname;const portal=/(?:^|\/)(?:portal|portals|admin)\//i.test(page);const root=document.createElement('div');root.id='cs-ai-widget';root.innerHTML=`<style>#cs-ai-widget{font:14px system-ui,sans-serif;color:#ecf7ff;position:fixed;right:22px;bottom:22px;z-index:9999}#cs-ai-widget *{box-sizing:border-box}#cs-ai-launch{display:flex;align-items:center;gap:9px;border:1px solid #46c9ed;background:#102a40;color:white;border-radius:40px;padding:7px 13px 7px 7px;cursor:pointer;box-shadow:0 5px 30px #00b9ef40}#cs-ai-launch img{width:44px;height:44px;object-fit:contain;border-radius:50%;background:#0a1727}#cs-ai-panel{width:min(370px,calc(100vw - 32px));height:min(510px,calc(100dvh - 105px));position:absolute;right:0;bottom:72px;background:#0c192a;border:1px solid #285474;border-radius:20px;box-shadow:0 16px 55px #0009;display:flex;flex-direction:column;overflow:hidden}#cs-ai-panel[hidden]{display:none}#cs-ai-header{padding:17px;display:flex;align-items:center;justify-content:space-between;background:#142b43}#cs-ai-close{background:none;color:white;border:0;font-size:23px;cursor:pointer}#cs-ai-messages{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:10px}#cs-ai-messages p{margin:0;padding:11px 13px;background:#1a3048;border-radius:13px;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.5}#cs-ai-messages .mine{background:#14617b;align-self:flex-end}#cs-ai-form{display:flex;gap:7px;padding:12px;border-top:1px solid #27415a}#cs-ai-question{min-width:0;flex:1;background:#091523;color:white;border:1px solid #31516b;border-radius:9px;padding:10px;font:inherit}#cs-ai-send{border:0;background:#58d4f3;color:#092233;border-radius:9px;padding:10px;font-weight:bold;cursor:pointer}#cs-ai-send:disabled{opacity:.5}#cs-ai-note{font-size:11px;color:#aec4d5;text-align:center;padding:0 12px 10px}@media(max-width:500px){#cs-ai-widget{right:16px;bottom:16px}}</style><section id="cs-ai-panel" hidden aria-label="CS Connect AI"><header id="cs-ai-header"><div><strong>CS Connect AI</strong><br><small>Computing Society Assistant</small></div><button id="cs-ai-close" aria-label="Close chat" type="button">×</button></header><div id="cs-ai-messages" role="log" aria-live="polite"><p>${portal?"Hi! I can help with tasks and drafts for your society role.":"Hi! Ask me about the Computing Society, membership or upcoming events."}</p></div><form id="cs-ai-form" autocomplete="off"><input id="cs-ai-question" autocomplete="off" aria-autocomplete="none" aria-label="Your question" placeholder="Ask a question..." maxlength="${portal?2000:1000}" required><button id="cs-ai-send" type="submit">Send</button></form><div id="cs-ai-note">AI can make mistakes. Do not share private information.</div></section><button id="cs-ai-launch" type="button" aria-expanded="false" aria-controls="cs-ai-panel"><img src="${new URL('assets/branding/logo-icon.webp',base).href}" alt="CS"><strong>Ask CS AI</strong></button>`;document.body.append(root);const $=id=>document.getElementById(id),panel=$('cs-ai-panel'),launch=$('cs-ai-launch'),question=$('cs-ai-question'),send=$('cs-ai-send'),messages=$('cs-ai-messages');const greeting=messages.firstElementChild.textContent;const roleIdeas={
'designer':['Design a poster concept','Suggest a colour palette and typography','Create a professional design brief','Review a layout description'],
'leadership':['Draft a society announcement','Plan an executive meeting','Prepare an event proposal'],
'secretary':['Draft meeting minutes','Create an agenda','Write a formal letter'],
'finance':['Prepare a budget template','Explain a financial report','Calculate event expenses'],
'marketing':['Plan a marketing campaign','Write a designer brief','Create a promotion strategy'],
'social-media':['Write an Instagram caption','Suggest relevant hashtags','Plan a content calendar'],
'event-management':['Create an event checklist','Plan an event timeline','Allocate event tasks'],
'super-admin':['Create an onboarding checklist','Explain system roles','Draft an operating procedure'],
'public-content':['Write an event description','Improve website content','Draft a membership announcement']
};const pageKey=page.split('/').pop().replace(/\.html$/,'');const ideas=roleIdeas[pageKey]||[];const suggestions=document.createElement('div');suggestions.style.cssText='display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 10px';suggestions.setAttribute('aria-label','Suggested work prompts');for(const idea of ideas){const b=document.createElement('button');b.type='button';b.textContent=idea;b.style.cssText='border:1px solid #31516b;background:#14283e;color:#d7edff;border-radius:8px;padding:7px 9px;font:inherit;font-size:12px;cursor:pointer;text-align:left';b.onclick=()=>{question.value=idea;question.focus()};suggestions.append(b)}if(portal&&ideas.length)$('cs-ai-form').before(suggestions);function toggle(open){panel.hidden=!open;launch.setAttribute('aria-expanded',String(open));if(open){question.value='';question.focus();}else{question.value='';messages.replaceChildren();add(greeting);launch.focus();}}launch.onclick=()=>toggle(panel.hidden);$('cs-ai-close').onclick=()=>toggle(false);root.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});function add(text,mine=false){const p=document.createElement('p');p.textContent=text;if(mine)p.className='mine';messages.append(p);messages.scrollTop=messages.scrollHeight;return p}async function financeAction(q,headers,pending){

    const api='https://jndhthukkuavnpzwwkzt.supabase.co';

    if(!portal)return false;

    if(!/(income|expense|budget|transaction|wiyadam|viyadam|aadayam|adayam|ආදායම|වියදම්|මුදල්|finance)/i.test(q))
        return false;

    if(!/(update|save|add|record|create|krnn|karanna|danna|dnn|කරන්න|එකතු|සටහන්)/i.test(q))
        return false;

    const userResponse=await fetch(
        api+'/auth/v1/user',{headers}
    );

    if(!userResponse.ok)
        throw Error('Please sign in again.');

    const user=await userResponse.json();

    const pr=await fetch(
        api+'/rest/v1/profiles?select=role,status&id=eq.'+
        encodeURIComponent(user.id),{headers}
    );

    if(!pr.ok)
        throw Error('Unable to verify permissions.');

    const profiles=await pr.json();

    const profile=profiles[0];

    if(!profile||profile.status!=='active')
        throw Error('Account is not active.');

    if(!['treasurer','assistant-treasurer','super_admin']
        .includes(profile.role)){

        return false;
    }

    pending.textContent='Analyzing your finance instruction...';

    const response=await fetch(
        api+'/functions/v1/cs-assistant',{
            method:'POST',
            headers,
            body:JSON.stringify({prompt:q,mode:/pending|expected|receivable|ලැබීමට/i.test(q)?'pending':/budget|estimated/i.test(q)?'budget':'actual'}),
            signal:AbortSignal.timeout(45000)
        }
    );

    const result=await response.json();

    if(!response.ok||result.error)
        throw Error(result.error||'AI analysis failed.');

    if(!result.records?.length){

        pending.textContent=result.question||
            'Please provide amounts and descriptions.';

        return true;
    }

    const er=await fetch(
        api+'/rest/v1/events?select=id,title&order=title',
        {headers}
    );

    if(!er.ok)
        throw Error('Unable to load events.');

    const events=await er.json();

    const money=n=>new Intl.NumberFormat('en-LK',{
        style:'currency',
        currency:'LKR'
    }).format(n);

    const card=document.createElement('div');

    card.style.cssText=
        'background:#14283e;border:1px solid #315570;'+
        'border-radius:12px;padding:12px;display:grid;gap:9px';

    function node(tag,text,parent=card){

        const e=document.createElement(tag);
        e.textContent=text;
        parent.append(e);
        return e;
    }

    function select(options){

        const s=node('select','');

        s.style.cssText=
            'width:100%;background:#091523;color:white;'+
            'padding:9px;border:1px solid #315570;'+
            'border-radius:7px';

        for(const [value,label] of options){

            const o=node('option',label,s);
            o.value=value;
        }

        return s;
    }

    node('strong','AI Proposed Financial Update');

    node('small','Choose account type');

    const type=select([
        ['actual','Actual Income & Expenses'],
        ['pending','Pending Income'],
        ['budget','Estimated Budget Report']
    ]);

    if(/pending|expected|receivable|ලැබීමට/i.test(q))type.value='pending';
    else if(/budget|estimated/i.test(q))
        type.value='budget';

    node('small','Target account');

    const account=select([
        ['','Select account'],
        ['main','Main Society Account'],
        ...events.map(e=>[e.id,e.title])
    ]);

    const matches=events.filter(e=>
        q.toLowerCase().includes(e.title.toLowerCase())
    );

    if(matches.length===1)
        account.value=matches[0].id;
    else if(/main society|main account/i.test(q))
        account.value='main';

    const records=result.records.map(r=>({

        id:crypto.randomUUID(),
        title:r.title,
        amount:Number(r.amount),
        kind:r.kind
    }));

    const income=records
        .filter(r=>r.kind==='income')
        .reduce((s,r)=>s+r.amount,0);

    const expense=records
        .filter(r=>r.kind==='expense')
        .reduce((s,r)=>s+r.amount,0);

    for(const r of records){

        const row=node('div',
            r.kind.toUpperCase()+' | '+r.title+
            ' | '+money(r.amount)
        );

        row.style.cssText=
            'padding:8px;background:#0b1929;'+
            'border-radius:7px;color:'+
            (r.kind==='income'?'#6ee7b7':'#fca5a5');
    }

    node('small','Total income: '+money(income));

    node('small','Total expenses: '+money(expense));

    node('strong',(currentType==='pending'?'Expected income: ':'Net amount: ')+money(income-expense));

    const note=node('small','');

    const feedback=node('small','');

    function button(text,color){

        const b=node('button',text);

        b.type='button';

        b.style.cssText=
            'border:0;border-radius:8px;padding:10px;'+
            'color:white;font-weight:600;cursor:pointer;'+
            'background:'+color;

        return b;
    }

    const save=button('Confirm & Save','#047857');
    const cancel=button('Cancel','#334155');

    function refresh(){

        account.querySelector(
            'option[value="main"]'
        ).disabled=type.value==='budget';

        if(type.value==='budget'&&account.value==='main')
            account.value='';

        save.disabled=!account.value||(type.value==='pending'&&expense>0);

        note.textContent=type.value==='budget'
            ?'Estimated amounts only. Main balance will not change.'
            :type.value==='pending'?(expense>0?'Pending income cannot include expenses.':'Expected funds only. Main balance will not change until received.'):'Actual transactions. Main Society Balance will update.';
    }

    type.onchange=refresh;
    account.onchange=refresh;

    refresh();

    cancel.onclick=()=>{

        card.remove();

        pending.textContent='Update cancelled. No records saved.';
    };

    save.onclick=async()=>{

        if(!account.value)return;

        const currentType=type.value;

        const target=account.value==='main'
            ?null:account.value;

        if(currentType==='budget'&&!target){

            feedback.textContent='Select an event.';
            return;
        }

        save.disabled=true;
        cancel.disabled=true;
        type.disabled=true;
        account.disabled=true;

        save.textContent='Saving...';

        try{

            const current=JSON.parse(
                sessionStorage.getItem('cs-live-auth-v1')||
                'null'
            );

            if(current?.access_token!==
                headers.Authorization.replace('Bearer ','')){

                throw Error(
                    'Session changed. Start a new AI request.'
                );
            }

            const table=currentType==='budget'
                ?'budgets':'transactions';

            const payload=records.map(r=>{

                const item={
                    ...r,
                    event_id:target
                };

                return currentType==='budget'
                    ?item
                    :{
                        ...item,
                        status:currentType==='pending'?'pending':'approved',
                        major_expense:false
                    };
            });

            const saved=await fetch(
                api+'/rest/v1/'+table,{
                    method:'POST',
                    headers:{
                        ...headers,
                        Prefer:'return=minimal'
                    },
                    body:JSON.stringify(payload)
                }
            );

            if(!saved.ok){

                const error=await saved.json();

                throw Error(
                    error.message||'Database save failed.'
                );
            }

            card.remove();

            pending.textContent=
                'Update Successful!\n'+
                records.length+' records saved.\n'+
                'Income: '+money(income)+'\n'+
                'Expenses: '+money(expense)+'\n'+
                'Net amount: '+money(income-expense)+'\n'+
                'Refresh your finance page to view the changes.';

        }catch(e){

            feedback.style.color='#fca5a5';

            feedback.textContent=
                'Save not confirmed: '+e.message+
                '. Check the account before trying again.';

            save.textContent='Save not confirmed';

            cancel.disabled=false;
            cancel.textContent='Close';
        }

        messages.scrollTop=messages.scrollHeight;
    };

    pending.textContent=
        'I prepared these records. Review and confirm before saving.';

    if(pending.isConnected)messages.append(card);
    messages.scrollTop=messages.scrollHeight;

    return true;
}
$('cs-ai-form').addEventListener('submit',async e=>{e.preventDefault();const q=question.value.trim();if(!q||send.disabled)return;add(q,true);question.value='';send.disabled=true;const pending=add('Thinking…');try{const headers={'Content-Type':'application/json','apikey':'sb_publishable_tCOfH-axTs9rY6W5aponPA_uTtEMM3n'};if(portal){let session;try{session=JSON.parse(sessionStorage.getItem('cs-live-auth-v1')||'null')}catch{}const token=session?.access_token;if(!token){pending.textContent='Please sign in again to use portal AI.';return}headers.Authorization='Bearer '+token}if(await financeAction(q,headers,pending))return;const endpoint=portal?'cs-portal-ai':'cs-public-ai';const r=await fetch('https://jndhthukkuavnpzwwkzt.supabase.co/functions/v1/'+endpoint,{method:'POST',headers,body:JSON.stringify({question:portal&&ideas.length?'Provide practical Computing Society work assistance in the context of the '+pageKey+' workspace. Give drafts, suggestions or step-by-step guidance only; do not claim to perform actions or access restricted records. User request: '+q:q}),signal:AbortSignal.timeout(35000)});const data=await r.json();pending.textContent=r.ok&&data.answer?data.answer:data.error||'AI is temporarily unavailable.'}catch{pending.textContent='Could not connect. Please try again.'}finally{send.disabled=false;messages.scrollTop=messages.scrollHeight;if(!panel.hidden)question.focus()}})})();
