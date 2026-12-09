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


})();