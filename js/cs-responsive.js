(()=>{'use strict';
const mobile=matchMedia('(max-width:800px)'), reduced=matchMedia('(prefers-reduced-motion:reduce)');
function toggleButton(cls,label){const b=document.createElement('button');b.type='button';b.className=cls;b.textContent='Menu';b.setAttribute('aria-label',label);b.setAttribute('aria-expanded','false');return b;}
const menu=document.querySelector('.header .menu');
if(menu&&!document.body.classList.contains('portal-page')){const b=toggleButton('cs-public-toggle','Open navigation');menu.classList.add('cs-managed-menu');if(!menu.id)menu.id='cs-public-navigation';b.setAttribute('aria-controls',menu.id);menu.before(b);const set=open=>{menu.classList.toggle('cs-menu-open',open);b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',open?'Close navigation':'Open navigation');};b.addEventListener('click',()=>set(!menu.classList.contains('cs-menu-open')));menu.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('cs-menu-open')){set(false);b.focus()}});mobile.addEventListener('change',()=>set(false));}
const admin=/\/admin\/website-control\.html$/i.test(location.pathname);const sidebar=document.getElementById('portalSidebar')||(admin?document.querySelector('.admin-sidebar, #adminSidebar, .dashboard-sidebar, aside'):null);
if(sidebar){if(admin){sidebar.classList.add('cs-mobile-admin-sidebar');const parent=sidebar.parentElement;if(parent){parent.classList.add('cs-mobile-admin-layout');const main=[...parent.children].find(e=>e!==sidebar&&e.matches('main,.admin-main,.dashboard-main,.admin-content'));if(main)main.classList.add('cs-mobile-admin-main');}}const original=document.getElementById('portalMenu');if(original)original.classList.add('cs-original-menu');const b=toggleButton('cs-sidebar-toggle'+(admin?' cs-mobile-admin-toggle':''),'Open executive navigation');if(!sidebar.id)sidebar.id='cs-admin-sidebar';b.setAttribute('aria-controls',sidebar.id);const host=document.querySelector('.portal-topbar,.admin-topbar,.dashboard-topbar');if(original)original.before(b);else if(host)host.prepend(b);else document.body.prepend(b);const shade=document.createElement('button');shade.type='button';shade.className='cs-sidebar-shade';shade.hidden=true;shade.tabIndex=-1;shade.setAttribute('aria-label','Close navigation');document.body.append(shade);let lastFocus=null;function set(open,restore=false){open=open&&mobile.matches;sidebar.classList.toggle('cs-mobile-open',open);shade.hidden=!open;b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',open?'Close executive navigation':'Open executive navigation');sidebar.inert=mobile.matches&&!open;if(open){lastFocus=document.activeElement;sidebar.querySelector('a,button,input,[tabindex="0"]')?.focus();}else if(restore&&lastFocus)lastFocus.focus();}b.addEventListener('click',()=>set(!sidebar.classList.contains('cs-mobile-open'),true));shade.addEventListener('click',()=>set(false,true));sidebar.addEventListener('click',e=>{if(e.target.closest('a,button')&&mobile.matches)set(false,true)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!shade.hidden){e.preventDefault();set(false,true)}});mobile.addEventListener('change',()=>set(false));set(false);}
const observed=new WeakSet();const observer='IntersectionObserver'in window?new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){if(!reduced.matches)e.target.classList.add('cs-reveal-ready');observer.unobserve(e.target)}},{threshold:.08}):null;
function scan(){document.querySelectorAll('table').forEach(t=>{if(t.closest('.cs-scroll-table'))return;const w=document.createElement('div');w.className='cs-scroll-table';w.tabIndex=0;w.setAttribute('role','region');w.setAttribute('aria-label','Scrollable data table');t.before(w);w.append(t)});if(observer&&!reduced.matches)document.querySelectorAll('body:not(.portal-page) .hero-grid, body:not(.portal-page) .section-head, body:not(.portal-page) .event-card, body:not(.portal-page) .person').forEach(e=>{if(!observed.has(e)){observed.add(e);observer.observe(e)}});}
let queued=false;const mutations=new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;scan()})}});scan();mutations.observe(document.body,{childList:true,subtree:true});
})();
(() => {
    function fixMenuIcons() {
        document.querySelectorAll("button").forEach(button => {
            const value = button.textContent.trim();

            if (
                value.includes("\u00e2\u02dc\u00b0") ||
                value === "\u2630" ||
                button.id === "portalMenu" ||
                /toggle (navigation|menu)/i.test(
                    button.getAttribute("aria-label") || ""
                )
            ) {
                button.classList.add("cs-hamburger");
                button.textContent = "";
                button.setAttribute("aria-label", "Toggle menu");
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", fixMenuIcons);
    } else {
        fixMenuIcons();
    }
})();

