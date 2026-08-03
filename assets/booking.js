/* ============================================================
   DK BARBEARIA — agendamento
   - lê serviços/horários de data.js
   - gera dias e horários disponíveis
   - salva na "agenda do Kevão" (localStorage: dk_bookings)
   - abre o WhatsApp já preenchido (barbeiro + cliente)
   ============================================================ */
(function(){
  const STORE = 'dk_bookings';
  const SLOT_STEP = 40; // minutos por encaixe na grade

  /* ---------- armazenamento compartilhado ---------- */
  function load(){ try{ return JSON.parse(localStorage.getItem(STORE)||'[]'); }catch(e){ return []; } }
  function save(list){ localStorage.setItem(STORE, JSON.stringify(list)); }
  function takenSlots(dateKey){
    return load().filter(b=>b.dateKey===dateKey && b.status!=='cancelado').map(b=>b.time);
  }
  DK.bookings = { load, save };

  /* ---------- estado do fluxo ---------- */
  const st = { services:[], date:null, time:null, name:'', phone:'', step:1 };
  function totalDur(){ return st.services.reduce((s,x)=>s+(x.dur||0),0); }
  function totalPrice(){ return st.services.reduce((s,x)=>s+(x.price||0),0); }
  function isSel(id){ return st.services.some(s=>s.id===id); }
  function serviceNames(){ return st.services.map(s=>s.name).join(' + '); }

  /* ---------- util datas ---------- */
  function keyOf(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
  function pretty(d){ return `${DK.dowNames[d.getDay()]}, ${d.getDate()} de ${['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'][d.getMonth()]}`; }
  function minToHHMM(m){ return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'); }

  function buildDays(){
    const out=[]; const today=new Date(); today.setHours(0,0,0,0);
    for(let i=0;i<21;i++){ const d=new Date(today); d.setDate(today.getDate()+i); out.push(d); }
    return out;
  }
  function slotsFor(d){
    const h = DK.hours[d.getDay()];
    if(!h) return [];
    const [open,close]=h; const dur = totalDur()||40;
    const out=[]; const now=new Date();
    const isToday = keyOf(d)===keyOf(now);
    for(let m=open; m+dur<=close; m+=SLOT_STEP){
      if(isToday && m <= now.getHours()*60+now.getMinutes()+15) continue; // não mostrar horários já passados (margem 15min)
      out.push(minToHHMM(m));
    }
    return out;
  }

  /* ---------- referências de DOM ---------- */
  let root, stepsEl, panels, footEl;
  function $(s,c){ return (c||document).querySelector(s); }

  /* ---------- render dos passos ---------- */
  function renderService(){
    const wrap = $('#dk-step-service .opts');
    wrap.innerHTML = DK.services.map(g=>(
      `<div class="opt-group-label">${g.group}</div>` +
      g.items.map(s=>`
        <div class="opt ${isSel(s.id)?'sel':''}" data-svc="${s.id}">
          <span class="radio"></span>
          <div><div class="o-name">${s.name}</div><div class="o-meta">${s.dur} min</div></div>
          <span class="o-price">R$${s.price}</span>
        </div>`).join('')
    )).join('');
    wrap.querySelectorAll('.opt').forEach(o=>o.onclick=()=>{
      const svc = DK.findService(o.dataset.svc);
      const i = st.services.findIndex(s=>s.id===svc.id);
      if(i>=0) st.services.splice(i,1); else st.services.push(svc);
      st.time=null; renderService(); enableNext();
    });
    renderSvcTotal();
  }
  function renderSvcTotal(){
    const el = $('#svc-total'); if(!el) return;
    if(!st.services.length){ el.style.display='none'; return; }
    el.style.display='flex';
    el.innerHTML = `<span>${st.services.length} ${st.services.length>1?'serviços':'serviço'} · ~${totalDur()} min</span><b>Total R$${totalPrice()}</b>`;
  }

  function renderDates(){
    const row = $('#dk-step-when .date-row');
    const days = buildDays();
    row.innerHTML = days.map(d=>{
      const closed = !DK.hours[d.getDay()];
      const sel = st.date && keyOf(st.date)===keyOf(d);
      return `<div class="date-chip ${sel?'sel':''} ${closed?'closed':''}" data-k="${keyOf(d)}">
        <div class="dow">${DK.dowShort[d.getDay()]}</div>
        <div class="dnum">${d.getDate()}</div>
        <div class="mon">${DK.monShort[d.getMonth()]}</div></div>`;
    }).join('');
    row.querySelectorAll('.date-chip').forEach((c,i)=>{
      if(c.classList.contains('closed')) return;
      c.onclick=()=>{ st.date=days[i]; st.time=null; renderDates(); renderSlots(); enableNext(); };
    });
    renderSlots();
  }

  function renderSlots(){
    const box = $('#dk-step-when .slots');
    const empty = $('#dk-step-when .slots-empty');
    if(!st.date){ box.innerHTML=''; empty.style.display='block'; empty.textContent='Escolha um dia acima para ver os horários.'; return; }
    const slots = slotsFor(st.date);
    const taken = takenSlots(keyOf(st.date));
    if(!slots.length){ box.innerHTML=''; empty.style.display='block'; empty.textContent='Sem horários disponíveis neste dia.'; return; }
    empty.style.display='none';
    box.innerHTML = slots.map(t=>{
      const isTaken = taken.includes(t);
      return `<div class="slot ${st.time===t?'sel':''} ${isTaken?'taken':''}" data-t="${t}">${t}</div>`;
    }).join('');
    box.querySelectorAll('.slot').forEach(s=>{
      if(s.classList.contains('taken')) return;
      s.onclick=()=>{ st.time=s.dataset.t; renderSlots(); enableNext(); };
    });
  }

  function renderConfirm(){
    if(!st.services.length||!st.date||!st.time) return;
    $('#sum-svc').innerHTML = st.services.map(s=>s.name).join('<br>');
    $('#sum-when').textContent = `${pretty(st.date)} · ${st.time}`;
    $('#sum-price').textContent = 'R$'+totalPrice();
  }

  /* ---------- navegação de passos ---------- */
  function setStep(n){
    st.step=n;
    panels.forEach((p,i)=>p.classList.toggle('active', i===n-1));
    stepsEl.querySelectorAll('.s').forEach((s,i)=>s.classList.toggle('on', i<n));
    if(n===2) renderDates();
    if(n===3) renderConfirm();
    enableNext();
    $('.modal').scrollTop=0;
  }
  function enableNext(){
    const back=$('#dk-back'), next=$('#dk-next');
    back.style.visibility = st.step>1 && st.step<4 ? 'visible':'hidden';
    let ok=false;
    if(st.step===1) ok=st.services.length>0;
    if(st.step===2) ok=!!(st.date&&st.time);
    if(st.step===3) ok = st.name.trim().length>1 && st.phone.replace(/\D/g,'').length>=10;
    next.disabled=!ok; next.style.opacity=ok?1:.45;
    next.textContent = st.step===3 ? 'Confirmar agendamento' : 'Continuar';
  }

  /* ---------- comprovante (link sem servidor) ---------- */
  function b64enc(obj){ return btoa(unescape(encodeURIComponent(JSON.stringify(obj)))); }
  function comprovanteUrl(b){
    const payload = b64enc({ ref:b.ref, service:b.service, name:b.name, datePretty:b.datePretty, dateKey:b.dateKey, time:b.time, price:b.price, dur:b.dur });
    return new URL('comprovante.html', location.href).href + '#' + payload;
  }

  /* ---------- confirmar ---------- */
  function confirmBooking(){
    const ref = 'DK'+Date.now().toString().slice(-6);
    const booking = {
      ref, service:serviceNames(), serviceIds:st.services.map(s=>s.id), price:totalPrice(),
      dateKey:keyOf(st.date), datePretty:pretty(st.date), time:st.time, dur:totalDur(),
      name:st.name.trim(), phone:st.phone.trim(),
      status:'confirmado', source:'site', createdAt:Date.now(),
    };
    const list=load(); list.push(booking); save(list);
    const compUrl = comprovanteUrl(booking);

    // mensagem para o WhatsApp do barbeiro
    const svcLines = st.services.map(s=>`%0A   • ${enc(s.name)} (R$${s.price})`).join('');
    const msg =
`*NOVO AGENDAMENTO — DK Barbearia* ✂️%0A%0A`+
`👤 *Cliente:* ${enc(booking.name)}%0A`+
`📞 *Tel:* ${enc(booking.phone)}%0A`+
`💈 *Serviços:*${svcLines}%0A`+
`💰 *Total:* R$${booking.price} (~${booking.dur} min)%0A`+
`📅 *Dia:* ${enc(booking.datePretty)}%0A`+
`🕐 *Horário:* ${booking.time}%0A`+
`🔖 *Ref:* ${ref}`;
    const waBarber = `https://wa.me/${DK.info.phone}?text=${msg}`;

    // mensagem para o cliente confirmar / lembrete (com link do comprovante)
    const cMsg =
`Olá ${enc(booking.name)}! ✅ Seu horário na *DK Barbearia* está CONFIRMADO:%0A%0A`+
`💈 ${enc(booking.service)}%0A📅 ${enc(booking.datePretty)}%0A🕐 ${booking.time}%0A📍 ${enc(DK.info.address)}%0A🔖 Ref ${ref}%0A%0A`+
`Veja seu comprovante e adicione ao calendário: ${enc(compUrl)}`;

    showSuccess(ref, waBarber, cMsg, booking, compUrl);
  }
  function enc(s){ return encodeURIComponent(s); }

  function showSuccess(ref, waBarber, cMsg, b, compUrl){
    setStep(4);
    $('#dk-success-ref').textContent = ref;
    $('#dk-success-when').textContent = `${b.datePretty} · ${b.time}`;
    $('#dk-wa-barber').href = waBarber;
    const comp=$('#dk-comprovante'); if(comp) comp.href = compUrl;
    window.dispatchEvent(new CustomEvent('dk:booked'));
  }

  /* ---------- abrir / fechar ---------- */
  function reset(){ st.services=[]; st.date=null; st.time=null; st.name=''; st.phone=''; st.step=1;
    const ni=$('#dk-name'), pi=$('#dk-phone'); if(ni) ni.value=''; if(pi) pi.value='';
    renderService(); setStep(1); }
  function open(prefId){
    reset();
    if(prefId){ const s=DK.findService(prefId); if(s){ st.services=[s]; renderService(); enableNext(); } }
    root.classList.add('open'); document.body.style.overflow='hidden';
  }
  function close(){ root.classList.remove('open'); document.body.style.overflow=''; }
  DK.openBooking = open;

  /* ---------- init ---------- */
  document.addEventListener('DOMContentLoaded', ()=>{
    root = $('#dk-modal'); if(!root) return;
    stepsEl = $('.steps', root);
    panels = [...root.querySelectorAll('.step')];
    $('#dk-name').addEventListener('input', e=>{ st.name=e.target.value; enableNext(); });
    $('#dk-phone').addEventListener('input', e=>{ st.phone=e.target.value; enableNext(); });
    $('#dk-close').onclick=close;
    $('.modal-bg', root).onclick=close;
    $('#dk-back').onclick=()=>setStep(Math.max(1,st.step-1));
    $('#dk-next').onclick=()=>{ if(st.step<3) setStep(st.step+1); else confirmBooking(); };
    $('#dk-done').onclick=close;
    document.addEventListener('keydown', e=>{ if(e.key==='Escape' && root.classList.contains('open')) close(); });
    // qualquer elemento com data-book abre o modal (data-book="id_servico" pré-seleciona)
    document.addEventListener('click', e=>{
      const t=e.target.closest('[data-book]');
      if(t){ e.preventDefault(); open(t.dataset.book||null); }
    });
    renderService();
  });
})();
