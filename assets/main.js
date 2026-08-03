/* ============================================================
   DK BARBEARIA — main (nav, render de seções, status, galeria)
   ============================================================ */
(function(){
  const $ = (s,c)=>(c||document).querySelector(s);
  const $$ = (s,c)=>[...(c||document).querySelectorAll(s)];

  /* ---- ícones inline ---- */
  const I = {
    check:'<svg viewBox="0 0 24 24"><path d="M9 12.5l2 2 4-4.5" stroke="currentColor" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    star:'<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.2 6.6.8-4.9 4.5 1.3 6.5L12 17.8 6.1 20l1.3-6.5L2.5 9l6.6-.8z"/></svg>',
    crown:'<svg viewBox="0 0 24 24"><path d="M3 7l4 4 5-6 5 6 4-4-2 12H5z"/></svg>',
    diamond:'<svg viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9z"/></svg>',
    wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M.06 24l1.7-6.2A11.86 11.86 0 01.16 11.9C.16 5.34 5.5 0 12.06 0a11.82 11.82 0 018.42 3.5 11.82 11.82 0 013.48 8.41c0 6.56-5.34 11.9-11.9 11.9a11.9 11.9 0 01-5.7-1.45L.06 24zM6.6 20.13l.36.22a9.86 9.86 0 005.04 1.38h.01c5.45 0 9.9-4.43 9.9-9.88a9.82 9.82 0 00-2.9-7A9.82 9.82 0 0012.07 2c-5.46 0-9.9 4.43-9.9 9.88a9.84 9.84 0 001.5 5.26l.24.38-1 3.67 3.7-.97zM17.5 14.3c-.07-.12-.27-.2-.57-.35s-1.76-.87-2.03-.97-.47-.15-.67.15-.77.96-.94 1.16-.34.22-.64.07a8.1 8.1 0 01-2.4-1.48 8.94 8.94 0 01-1.65-2.06c-.17-.3 0-.45.13-.6s.3-.34.44-.52a2 2 0 00.3-.5.55.55 0 00-.02-.52c-.08-.15-.67-1.62-.92-2.22s-.49-.5-.67-.51l-.57-.01a1.1 1.1 0 00-.8.37 3.35 3.35 0 00-1.04 2.48c0 1.46 1.06 2.88 1.21 3.08s2.1 3.2 5.08 4.49a17 17 0 001.7.63 4.08 4.08 0 001.87.12c.57-.09 1.76-.72 2-1.41s.25-1.29.18-1.41z"/></svg>',
    insta:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.7 3.7 0 01-.9 1.38c-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.86 5.86 0 00-2.12 1.38A5.86 5.86 0 00.63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.12a5.86 5.86 0 002.12 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.86 5.86 0 002.12-1.38 5.86 5.86 0 001.38-2.12c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 00-1.38-2.12A5.86 5.86 0 0019.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm6.41-10.85a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/></svg>',
    pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.6A2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.7a2 2 0 01-.5 2.1L8 9.6a16 16 0 006 6l1.1-1.1a2 2 0 012.1-.5c.9.3 1.8.5 2.7.6a2 2 0 011.7 2z"/></svg>',
    clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  };
  DK.icon = I;

  /* ---- estrelas ---- */
  function stars(n){ return Array(n).fill('<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.2 6.6.8-4.9 4.5 1.3 6.5L12 17.8 6.1 20l1.3-6.5L2.5 9l6.6-.8z"/></svg>').join(''); }

  /* ============ NAV ============ */
  function nav(){
    const n=$('#nav'); if(!n) return;
    const onScroll=()=>n.classList.toggle('scrolled', window.scrollY>30);
    onScroll(); window.addEventListener('scroll', onScroll, {passive:true});
    const drawer=$('#drawer');
    $('#burger').onclick=()=>{ drawer.classList.add('open'); document.body.style.overflow='hidden'; };
    $('#drawer-close').onclick=closeDrawer;
    function closeDrawer(){ drawer.classList.remove('open'); document.body.style.overflow=''; }
    $$('#drawer a').forEach(a=>a.addEventListener('click', e=>{ if(!a.dataset.book) closeDrawer(); }));
  }

  /* ============ SERVICES ============ */
  function services(){
    const wrap=$('#services-grid'); if(!wrap) return;
    wrap.innerHTML = DK.services.map(g=>`
      <div class="svc-card">
        <h3><i></i>${g.group}</h3>
        <ul class="svc-list">
          ${g.items.map(s=>`
            <li>
              <span class="name">${s.name}</span>
              <span class="dots"></span>
              <span class="price">R$${s.price}</span>
              <button class="book" data-book="${s.id}">Agendar</button>
            </li>`).join('')}
        </ul>
      </div>`).join('');
  }

  /* ============ PLANS ============ */
  function plans(){
    const wrap=$('#plans-grid'); if(!wrap) return;
    wrap.innerHTML = DK.plans.map(p=>`
      <div class="plan ${p.feat?'feat':''}">
        ${p.feat?'<div class="ribbon">Mais Popular</div>':''}
        <div class="crest">${I[p.crest]}</div>
        <h3>Plano</h3>
        <div class="pname ${p.feat?'':'r'}">${p.name}</div>
        <div class="price"><small>R$</small> ${p.price}<small>/mês</small></div>
        <ul>${p.perks.map(k=>`<li>${I.check}<span>${k}</span></li>`).join('')}</ul>
        <div class="tagline">${p.tagline}</div>
        <button class="btn btn-red btn-block" data-plan="${p.id}">Quero esse plano</button>
      </div>`).join('');
  }

  /* ============ RULES ============ */
  const ruleIcons={
    'cal-check':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4M9 15l2 2 4-4"/>',
    'clock-x':'<circle cx="12" cy="13" r="7"/><path d="M12 9v4M12 2h0M9.5 10.5l5 5M14.5 10.5l-5 5"/>',
    'user-lock':'<circle cx="12" cy="8" r="3.5"/><path d="M5 21a7 7 0 0114 0M16 14h4v4h-4zM17 14v-1.5a1 1 0 012 0V14"/>',
    'cal-x':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4M10 13l4 4M14 13l-4 4"/>',
  };
  function rules(){
    const wrap=$('#rules-grid'); if(!wrap) return;
    wrap.innerHTML = DK.rules.map(r=>`
      <div class="rule-card">
        <div class="ic"><svg viewBox="0 0 24 24">${ruleIcons[r.ic]}</svg></div>
        <h4>${r.t[0]}<span class="r">${r.t[1]}</span></h4>
        <p>${r.p}</p>
      </div>`).join('');
  }

  /* ============ GALLERY ============ */
  function gallery(){
    const ma=$('#marquee-a .marquee-track'), mb=$('#marquee-b .marquee-track');
    if(!ma||!mb) return;
    const labels=['Degradê','Barba desenhada','Social','Freestyle','Navalhado','Platinado','Disfarçado','Pigmentação','Low fade','Buzz cut'];
    const shot=(l,i)=>`<div class="ph shot" data-label="${l}"><span class="tag">FOTO ${String(i+1).padStart(2,'0')}</span></div>`;
    const rowA=labels.slice(0,6), rowB=labels.slice(4).concat(labels.slice(0,2));
    const build=(arr)=>arr.concat(arr).map((l,i)=>shot(l,i%arr.length)).join('');
    ma.innerHTML=build(rowA);
    mb.innerHTML=build(rowB);
  }

  /* ============ REVIEWS ============ */
  function reviews(){
    const wrap=$('#reviews-grid'); if(!wrap) return;
    wrap.innerHTML = DK.reviews.map(r=>`
      <div class="review">
        <div class="stars">${stars(5)}</div>
        <p>“${r.t}”</p>
        <div class="who"><div class="ava">${r.i}</div><div><b>${r.n}</b><span>${r.meta}</span></div></div>
      </div>`).join('');
  }

  /* ============ HOURS + STATUS ============ */
  function hoursAndStatus(){
    const wrap=$('#hours-list'); const now=new Date(); const dow=now.getDay();
    if(wrap){
      wrap.innerHTML = [1,2,3,4,5,6,0].map(d=>{
        const h=DK.hours[d]; const today=d===dow;
        const val = h ? `${pad(h[0])} – ${pad(h[1])}` : 'Fechado';
        return `<li class="${today?'today':''}">
          <span>${DK.dowNames[d]}${today?' <b>· hoje</b>':''}</span>
          <span class="${h?'':'clsd'}">${val}</span></li>`;
      }).join('');
    }
    // status aberto/fechado
    const h=DK.hours[dow]; const mins=now.getHours()*60+now.getMinutes();
    const open = h && mins>=h[0] && mins<h[1];
    $$('.js-status').forEach(el=>{
      el.querySelector('.dot').style.background = open?'#2bd667':'#e0473f';
      el.querySelector('.dot').style.boxShadow = open?'0 0 0 4px rgba(43,214,103,.18)':'0 0 0 4px rgba(224,71,63,.18)';
      el.querySelector('.txt').textContent = open ? `Aberto agora · fecha ${pad(h[1])}` : 'Fechado no momento · agende online';
    });
  }
  function pad(m){ return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'); }

  /* ---- preencher infos de contato ---- */
  function contacts(){
    $$('[data-wa]').forEach(a=>{
      const msg=encodeURIComponent(a.dataset.wa||'Olá! Vim pelo site da DK Barbearia e gostaria de mais informações.');
      a.href=`https://wa.me/${DK.info.phone}?text=${msg}`;
    });
    $$('.js-phone').forEach(e=>e.textContent=DK.info.phoneDisplay);
    $$('.js-insta').forEach(a=>{ a.href=DK.info.instagram; });
    $$('.js-insta-handle').forEach(e=>e.textContent=DK.info.instaHandle);
  }

  /* ---- reveal on scroll ---- */
  function reveal(){
    const io=new IntersectionObserver((es)=>es.forEach(e=>{ if(e.isIntersecting){ e.target.style.opacity=1; e.target.style.transform='none'; io.unobserve(e.target);} }),{threshold:.12});
    $$('[data-reveal]').forEach(el=>{ el.style.opacity=0; el.style.transform='translateY(24px)'; el.style.transition='opacity .6s ease, transform .6s ease'; io.observe(el); });
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    nav(); services(); plans(); rules(); gallery(); reviews(); hoursAndStatus(); contacts(); reveal();
    setInterval(hoursAndStatus, 60000);
  });
})();
