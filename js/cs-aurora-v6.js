(()=>{
  if(window.__csAuroraV6) return;
  window.__csAuroraV6 = true;

  const body = document.body;
  if(!body) return;
  body.classList.add('cs-aurora-v6');

  const cards = document.querySelectorAll('article, .card, .portal-card, .workspace-card, .stat-card');
  cards.forEach((node, i)=>{
    if(node.closest('#cs-ai-widget')) return;
    node.classList.add('cs-reveal','cs-hover-lift');
    node.style.transitionDelay = Math.min(i * 35, 240) + 'ms';
  });

  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting) entry.target.classList.add('in');
    });
  }, {threshold:.12}) : null;

  document.querySelectorAll('.cs-reveal').forEach(el=>{
    if(io) io.observe(el); else el.classList.add('in');
  });



  // Shared password visibility controls, including dynamically rendered portal forms.
  const eyes=new WeakMap();
  const eyeIcon='<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
  const hideIcon='<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A10 10 0 0 1 12 5c6.5 0 10 7 10 7a15 15 0 0 1-3 3.8M6.3 6.3C3.5 8.5 2 12 2 12s3.5 7 10 7a10 10 0 0 0 4.5-1"/></svg>';
  const style=document.createElement('style');
  style.textContent='.cs-password-wrap{position:relative!important;display:block!important;width:100%;min-width:0}.cs-password-wrap>input{width:100%!important;box-sizing:border-box!important;padding-right:52px!important}.cs-password-wrap>input::-ms-reveal,.cs-password-wrap>input::-ms-clear{display:none}.cs-password-wrap>.cs-password-eye{position:absolute!important;right:5px!important;top:50%!important;transform:translateY(-50%)!important;width:42px!important;height:40px!important;min-height:0!important;min-width:0!important;max-width:42px!important;padding:0!important;margin:0!important;border:0!important;border-radius:8px!important;background:transparent!important;color:#8fa9c3!important;box-shadow:none!important;display:grid!important;place-items:center!important;cursor:pointer!important;z-index:2}.cs-password-wrap>.cs-password-eye:hover{background:#7187a222!important;color:inherit!important}.cs-password-wrap>.cs-password-eye:focus-visible{outline:2px solid #58d4f3!important;outline-offset:0!important}.cs-password-wrap>.cs-password-eye svg{pointer-events:none}.cs-password-wrap>.cs-password-eye:disabled{opacity:.5;cursor:default!important}';
  document.head.append(style);
  function syncEye(input){const button=eyes.get(input);if(!button)return;const visible=input.type==='text';const name=visible?'Hide password':'Show password';button.setAttribute('aria-label',name);button.setAttribute('aria-pressed',String(visible));button.title=name;button.disabled=input.disabled;const html=visible?hideIcon:eyeIcon;if(button.innerHTML!==html)button.innerHTML=html;}
  function addEye(input){
    if(eyes.has(input)){syncEye(input);return}
    if(input.type!=='password'||!input.parentNode)return;
    const wrap=document.createElement('span');wrap.className='cs-password-wrap';
    input.before(wrap);wrap.append(input);
    const b=document.createElement('button');b.type='button';b.className='cs-password-eye';wrap.append(b);eyes.set(input,b);
    b.addEventListener('click',()=>{const start=input.selectionStart,end=input.selectionEnd;input.type=input.type==='password'?'text':'password';syncEye(input);input.focus({preventScroll:true});try{input.setSelectionRange(start,end)}catch{}});
    syncEye(input);
  }
  function scan(node){if(node.nodeType!==1)return;if(node.matches('input[type="password"]'))addEye(node);node.querySelectorAll('input[type="password"]').forEach(addEye)}
  scan(body);
  new MutationObserver(records=>{for(const record of records){if(record.type==='attributes'){if(eyes.has(record.target))syncEye(record.target);else if(record.target.matches('input[type="password"]'))addEye(record.target)}else record.addedNodes.forEach(scan)}}).observe(body,{subtree:true,childList:true,attributes:true,attributeFilter:['type','disabled']});
  document.addEventListener('reset',event=>{event.target.querySelectorAll('.cs-password-wrap input').forEach(input=>{input.type='password';syncEye(input)})},true);
  window.addEventListener('pagehide',()=>{document.querySelectorAll('.cs-password-wrap input').forEach(input=>{input.type='password';syncEye(input)})});

})();
