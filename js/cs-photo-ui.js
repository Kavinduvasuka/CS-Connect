(()=>{'use strict';const home=document.getElementById('home');if(!home||document.getElementById('cs-photo-backdrop'))return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');const bg=document.createElement('div');bg.id='cs-photo-backdrop';bg.className='cs-photo-backdrop';bg.setAttribute('aria-hidden','true');home.prepend(bg);
const layers=[0,1].map(()=>{const i=document.createElement('img');i.className='cs-photo-layer';i.alt='';i.referrerPolicy='no-referrer';bg.append(i);return i});
const toggle=document.createElement('button');toggle.type='button';toggle.className='cs-photo-toggle';toggle.textContent='Pause background photos';toggle.hidden=true;home.append(toggle);
let photos=[],active=-1,current='',cursor=-1,paused=false,pending=false;const failed=new Set();
function collect(){
 const hero=document.getElementById('hero-image');
 const raw=hero&&!hero.hidden?hero.getAttribute('src'):null;
 let url='';try{if(raw){const u=new URL(raw,document.baseURI);if(u.protocol==='https:'||(u.origin===location.origin&&u.protocol==='http:'))url=u.href;}}catch{}
 toggle.hidden=true;
 if(!url){current='';for(const im of layers){im.onload=null;im.onerror=null;im.classList.remove('cs-current');im.removeAttribute('src');}active=-1;return;}
 if(url===current)return;
 current=url;const next=active===0?1:0;const im=layers[next];
 im.onload=()=>{if(current!==url)return;im.classList.add('cs-current');if(active>=0&&active!==next)layers[active].classList.remove('cs-current');active=next;};
 im.onerror=()=>{if(current!==url)return;current='';for(const layer of layers)layer.classList.remove('cs-current');active=-1;};im.src=url;
}
const watched=new WeakSet();const io='IntersectionObserver'in window?new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){if(!reduced.matches)e.target.classList.add('cs-photo-reveal');io.unobserve(e.target)}}},{threshold:.12}):null;
function scan(){collect();if(io)for(const [n,el] of [...document.querySelectorAll('main .tile,main>section:not(#home) h2')].entries()){if(watched.has(el))continue;watched.add(el);el.style.setProperty('--cs-delay',`${(n%3)*75}ms`);io.observe(el)}}
let timer;const observer=new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(scan,160)});for(const id of ['hero-image','upcoming-events','past-events','gallery-list','board-list','advisor-list']){const e=document.getElementById(id);if(e)observer.observe(e,{subtree:true,childList:true,attributes:true,attributeFilter:['src','hidden']})}scan();if(reduced.addEventListener)reduced.addEventListener('change',collect);
})();