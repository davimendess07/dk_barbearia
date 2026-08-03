/* ============================================================
   DK BARBEARIA — pedido de plano mensal
   Em vez de mandar pro WhatsApp (e depender de resposta),
   o pedido cai direto no painel do barbeiro (dk_plan_requests).
   ============================================================ */
(function(){
  const STORE='dk_plan_requests';
  const $=(s,c)=>(c||document).querySelector(s);
  let current=null;

  function load(){ try{ return JSON.parse(localStorage.getItem(STORE)||'[]'); }catch(e){ return []; } }
  function save(l){ localStorage.setItem(STORE, JSON.stringify(l)); }

  function open(planId){
    current = DK.plans.find(p=>p.id===planId); if(!current) return;
    const root=$('#dk-plan'); if(!root) return;
    $('#pl-name').value=''; $('#pl-phone').value='';
    $('#pl-step-form').style.display='block';
    $('#pl-step-ok').style.display='none';
    $('#pl-title').textContent='Plano '+current.name;
    $('#pl-sub').textContent=`R$ ${current.price}/mês`;
    $('#pl-perks').innerHTML=current.perks.map(k=>`<li>${DK.icon.check||'✓'}<span>${k}</span></li>`).join('');
    root.classList.add('open'); document.body.style.overflow='hidden';
    setTimeout(()=>$('#pl-name').focus(),100);
  }
  function close(){ const r=$('#dk-plan'); r.classList.remove('open'); document.body.style.overflow=''; }

  function submit(){
    const name=$('#pl-name').value.trim();
    const phone=$('#pl-phone').value.trim();
    if(name.length<2 || phone.replace(/\D/g,'').length<10){ $('#pl-err').style.display='block'; return; }
    $('#pl-err').style.display='none';
    const ref='PL'+Date.now().toString().slice(-6);
    const req={ ref, plan:current.name, planId:current.id, price:current.price,
      name, phone, status:'novo', source:'site', createdAt:Date.now() };
    const l=load(); l.push(req); save(l);

    // mensagem opcional de cortesia (cliente decide se manda)
    const msg=encodeURIComponent(
`Olá! Acabei de pedir o *Plano ${current.name}* (R$ ${current.price}/mês) pelo site da DK Barbearia.%0A%0ANome: ${name}%0ARef: ${ref}`);
    $('#pl-wa').href=`https://wa.me/${DK.info.phone}?text=${msg}`;
    $('#pl-ref').textContent=ref;
    $('#pl-plan-name').textContent='Plano '+current.name;
    $('#pl-step-form').style.display='none';
    $('#pl-step-ok').style.display='block';
    $('.modal',$('#dk-plan')).scrollTop=0;
  }

  DK.openPlan=open;
  document.addEventListener('DOMContentLoaded', ()=>{
    const root=$('#dk-plan'); if(!root) return;
    $('#pl-close').onclick=close;
    $('.modal-bg',root).onclick=close;
    $('#pl-submit').onclick=submit;
    $('#pl-done').onclick=close;
    document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&root.classList.contains('open')) close(); });
    document.addEventListener('click', e=>{
      const t=e.target.closest('[data-plan]');
      if(t){ e.preventDefault(); open(t.dataset.plan); }
    });
  });
})();
