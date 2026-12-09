(() => {
  const scriptURL = document.currentScript.src;
  const asset = name => new URL('../assets/branding/'+name, scriptURL).href;
  function image(name, cls, alt='Computing Society of ICBT') {
    const img = document.createElement('img'); img.src=asset(name); img.alt=alt; img.className=cls; return img;
  }
  function apply() {
    const isLogin = location.pathname.endsWith('/login.html');
    const isPortal = /\/portals\//.test(location.pathname);
    const isAdmin = /\/admin\//.test(location.pathname);
    const brands = [...document.querySelectorAll('.brand, .portal-brand, .sidebar-brand, .admin-brand, .login-brand')].filter(el=>!el.parentElement?.closest('.brand, .portal-brand, .sidebar-brand, .admin-brand, .login-brand'));
    brands.forEach(el=>{
      if(el.querySelector('.cs-official-logo')) return;
      const stacked=isLogin;
      el.replaceChildren(image(stacked?'logo-stacked.webp':'logo-horizontal.webp','cs-official-logo '+(stacked?'cs-logo-stacked':'cs-logo-horizontal')));
      el.classList.add('cs-branded');
    });
    if (!brands.length && (isPortal||isAdmin||isLogin)) {
      const host = isPortal?document.querySelector('#portalSidebar, .portal-sidebar'):isAdmin?document.querySelector('aside, header, main'):document.querySelector('.login-box, .login-card, main');
      if(host&&!host.querySelector('.cs-official-logo')){const wrap=document.createElement('div');wrap.className='cs-brand-fallback';wrap.append(image(isLogin?'logo-stacked.webp':'logo-horizontal.webp','cs-official-logo '+(isLogin?'cs-logo-stacked':'cs-logo-horizontal')));host.prepend(wrap);}
    }
    if(!isPortal&&!isAdmin&&!isLogin){const core=document.querySelector('.hero-art .core');if(core){core.replaceChildren(image('logo-icon.webp','cs-hero-logo',''));core.classList.add('cs-branded-core');}}
    let icon=document.querySelector('link[rel="icon"]');if(!icon){icon=document.createElement('link');icon.rel='icon';document.head.append(icon);}icon.href=asset('logo-icon.webp');icon.type='image/webp';
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply,{once:true});else apply();
})();