/* ============================================================
   DK BARBEARIA — dados centrais
   ============================================================ */
window.DK = window.DK || {};

DK.info = {
  name: 'DK Barbearia',
  barber: 'Kevin "Kevão" Godoy',
  phone: '5519974194258',           // formato wa.me (cliente)
  phoneDisplay: '(19) 97419-4258',
  address: 'Rua 4, Nº 2634 — Vila Operária',
  city: 'Rio Claro · SP',
  instagram: 'https://www.instagram.com/dk_barber019/',
  instaHandle: '@dk_barber019',
};

/* serviços avulsos — duração em minutos usada para gerar os horários */
DK.services = [
  { group:'Cortes & Barba', items:[
    { id:'corte',        name:'Corte',               price:30, dur:40 },
    { id:'corte_sobr',   name:'Corte e Sobrancelha', price:35, dur:40 },
    { id:'corte_social', name:'Corte Social',        price:25, dur:30 },
    { id:'barba',        name:'Barba',               price:20, dur:30 },
    { id:'sobrancelha',  name:'Sobrancelha',         price:5,  dur:15 },
    { id:'pezinho',      name:'Pezinho',             price:10, dur:15 },
  ]},
  { group:'Especiais & Pacotes', items:[
    { id:'luzes',        name:'Luzes / Nevou',       price:100, dur:90 },
    { id:'tintura',      name:'Tintura de Cabelo',   price:35,  dur:60 },
    { id:'hidratacao',   name:'Hidratação',          price:35,  dur:40 },
    { id:'pac_sobr',     name:'Pacote Corte + Sobr.', price:115, dur:60 },
    { id:'pac_duo',      name:'Pacote Corte + Duo',  price:120, dur:60 },
    { id:'freestyle',    name:'Freestyle',           price:10,  dur:20 },
  ]},
];

DK.plans = [
  { id:'eco', crest:'star', name:'Econômico', price:'95,00', feat:false,
    tagline:'Plano ideal pra sua semana!',
    perks:['4 cortes no mês (Segunda a Quarta)','Sem barba','Acabamento','Limpeza de sobrancelha'] },
  { id:'prem', crest:'crown', name:'Premium', price:'125,00', feat:true,
    tagline:'Seu estilo, nos melhores dias!',
    perks:['4 cortes no mês (Quinta a Sábado)','Sem barba','Acabamento','Limpeza de sobrancelha'] },
  { id:'diamond', crest:'diamond', name:'Diamond', price:'240,00', feat:false,
    tagline:'O melhor pra você!',
    perks:['8 cortes no mês','Barba completa','Acabamento','Limpeza de sobrancelha','Hidratação capilar'] },
];

DK.rules = [
  { ic:'cal-check', t:['Os cortes são válidos durante ','todo o mês.'], p:'Os cortes não utilizados não são acumulativos para o próximo mês.' },
  { ic:'clock-x',   t:['Não é permitido deixar cortes ','para trás.'], p:'Os cortes devem ser utilizados dentro do mês vigente.' },
  { ic:'user-lock', t:['O plano é pessoal e ','intransferível.'], p:'O plano é válido apenas para o titular e não pode ser compartilhado.' },
  { ic:'cal-x',     t:['Em caso de falta, cancele com ','antecedência.'], p:'Isso nos ajuda a organizar a agenda e garantir o melhor atendimento.' },
];

/* horários de funcionamento — domingo = 0 ... sábado = 6.  [abre, fecha] em minutos */
DK.hours = {
  0: null,                 // Domingo — fechado
  1: [9*60, 20*60+30],     // Segunda 09:00–20:30
  2: [9*60, 23*60+55],     // Terça   09:00–23:55
  3: [9*60, 22*60+30],     // Quarta  09:00–22:30
  4: [9*60, 21*60+30],     // Quinta  09:00–21:30
  5: [9*60, 21*60+30],     // Sexta   09:00–21:30
  6: [9*60, 18*60],        // Sábado  09:00–18:00
};
DK.dowNames = ['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'];
DK.dowShort = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
DK.monShort = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];

DK.reviews = [
  { n:'Lucas M.',  i:'LM', meta:'Cliente há 1 ano',  t:'Melhor barbeiro da região, sem exagero. O Kevão capricha demais no degradê e ainda é gente boa. Saio sempre satisfeito.' },
  { n:'Rafael S.', i:'RS', meta:'Plano Diamond',     t:'Faço o plano mensal e vale cada centavo. Atendimento no horário, ambiente top e o corte dura a semana toda.' },
  { n:'Bruno A.',  i:'BA', meta:'Cliente novo',      t:'Agendei pelo site em 30 segundos e já caiu o lembrete no meu zap. Corte e barba impecáveis. Recomendo!' },
];

/* helper: encontra um serviço pelo id */
DK.access = {
  pin: '2634',                // PIN da área do barbeiro — troque aqui pelo número que o Kevão quiser
  sessionHours: 12,          // por quanto tempo fica desbloqueado após digitar o PIN
};

DK.findService = function(id){
  for(const g of DK.services){ const f = g.items.find(s=>s.id===id); if(f) return f; }
  return null;
};
