/* Açaí Vibe — script.js (loja)
   CONFIGURAÇÃO (troque pelos dados reais da loja):
   API = endereço do backend | WHATS = número com DDI+DDD | FREE = acompanhamentos grátis | EXTRA = preço de cada extra
   S = tamanhos e preços | T = acompanhamentos (k = id do desenho SVG, p = posição do desenho no copo) */
const API = 'http://localhost:8080';
const WHATS = '5581900000000', FREE = 3, EXTRA = 2;
const S = [{n:'Pequeno', ml:300, p:14, w:210}, {n:'Médio', ml:500, p:19, w:260}, {n:'Grande', ml:700, p:25, w:310}];
const T = [
  {k:'po', n:'Leite em pó', c:'#ffe1f3', d:'Derrete na boca.', p:[2, 14, 38]},
  {k:'gran', n:'Granulado', c:'#ffe9c9', d:'Chocolate crocante.', p:[34, -8, 38]},
  {k:'leite', n:'Leite condensado', c:'#d8e6ff', d:'Fio generoso.'},
  {k:'ban', n:'Banana', c:'#fff4b8', d:'Rodelas fresquinhas.', p:[66, 10, 40]},
  {k:'gra', n:'Granola', c:'#ffe0b0', d:'Crocância extra.', p:[18, 22, 38]},
  {k:'mor', n:'Morango', c:'#ffd6dc', d:'Doce e suculento.', p:[50, -4, 38]},
  {k:'kiwi', n:'Kiwi', c:'#dcf7c2', d:'Toque azedinho.', p:[80, 6, 36]},
  {k:'pac', n:'Paçoca', c:'#f3dcc2', d:'Farofinha de amendoim.', p:[44, 22, 36]},
  {k:'mm', n:'Confete', c:'#e6dcff', d:'Colorido e crocante.', p:[64, 26, 36]}
];
const $ = s => document.querySelector(s);
const F = id => $('#' + id);

/* ===== Sessão: a loja só abre para quem fez login ===== */
const SESS_AUTH = sessionStorage.getItem('auth');
const SESS_USER = JSON.parse(sessionStorage.getItem('user') || 'null');
if (!SESS_AUTH || !SESS_USER) location.replace('login.html');

/* ===== Desenha acompanhamentos, tamanhos e botões ===== */
$('#tiles').innerHTML = T.map((t, i) => `<div class="tile reveal" style="background:${t.c};transition-delay:${i * .05}s"><svg viewBox="0 0 120 120"><use href="#t-${t.k}"/></svg><h3>${t.n}</h3><p>${t.d}</p></div>`).join('');
$('#sizes').innerHTML = S.map((s, i) => `<button class="sz" data-i="${i}" aria-pressed="${i == 1}"><svg width="${s.w * .28}" height="${s.w * .35}" viewBox="0 0 120 150"><use href="#cup"/></svg><b>${s.n}</b><span>${s.ml} ml</span><span>R$ ${s.p}</span></button>`).join('');
$('#chips').innerHTML = T.map(t => `<button class="chip" data-k="${t.k}" aria-pressed="false"><svg viewBox="0 0 120 120"><use href="#t-${t.k}"/></svg>${t.n}</button>`).join('');

/* ===== Copo da prévia: acompanhamentos aparecem por cima ===== */
const NS = 'http://www.w3.org/2000/svg', cup = $('#mycup');
const dr = document.createElementNS(NS, 'path');
dr.setAttribute('d', 'M12 36Q28 22 42 38T72 36T108 38L108 50Q60 62 12 50Z');
dr.setAttribute('fill', '#fff6d6');
dr.setAttribute('class', 'top');
dr.dataset.top = 'leite';
cup.appendChild(dr);
T.forEach(t => {
  if (!t.p) return;
  const u = document.createElementNS(NS, 'use');
  u.setAttribute('href', '#t-' + t.k);
  u.setAttribute('x', t.p[0]);
  u.setAttribute('y', t.p[1]);
  u.setAttribute('width', t.p[2]);
  u.setAttribute('height', t.p[2]);
  u.setAttribute('class', 'top');
  u.dataset.top = t.k;
  cup.appendChild(u);
});

/* ===== Estado do pedido e resumo ===== */
let si = 1;
const on = new Set();

function upd() {
  const s = S[si], n = on.size, extra = Math.max(0, n - FREE) * EXTRA, tot = s.p + extra;
  const names = T.filter(t => on.has(t.k)).map(t => t.n.toLowerCase());
  cup.style.width = s.w + 'px';
  document.querySelectorAll('.top').forEach(e => e.classList.toggle('on', on.has(e.dataset.top)));
  $('#sum').textContent = s.n + ' (' + s.ml + ' ml)' + (n ? ' com ' + names.join(', ') : ' · sem acompanhamentos ainda');
  $('#total').textContent = 'R$ ' + tot;
  $('#note').textContent = FREE + ' acompanhamentos grátis, depois R$ ' + EXTRA + ' cada';
  $('#bt').textContent = s.n + ' · ' + n + ' acomp. · R$ ' + tot;
}

$('#sizes').addEventListener('click', e => {
  const b = e.target.closest('.sz');
  if (!b) return;
  si = +b.dataset.i;
  document.querySelectorAll('.sz').forEach(x => x.setAttribute('aria-pressed', x === b));
  upd();
});
$('#chips').addEventListener('click', e => {
  const b = e.target.closest('.chip');
  if (!b) return;
  const k = b.dataset.k, a = !on.has(k);
  a ? on.add(k) : on.delete(k);
  b.setAttribute('aria-pressed', a);
  upd();
});

/* ===== Formulário de entrega ===== */
F('cep').addEventListener('input', e => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 8);
  if (v.length > 5) v = v.slice(0, 5) + '-' + v.slice(5);
  e.target.value = v;
});
document.querySelectorAll('input[name=pay]').forEach(r => r.addEventListener('change', () => {
  F('tr').hidden = r.value !== 'Dinheiro' || !r.checked;
}));

function order(ev) {
  ev.preventDefault();
  const s = S[si], n = on.size, tot = s.p + Math.max(0, n - FREE) * EXTRA;
  const pay = document.querySelector('input[name=pay]:checked').value;
  const ac = T.filter(t => on.has(t.k)).map(t => t.n).join(', ') || 'nenhum';
  const v = id => F(id).value.trim();
  const L = ['*🍇 NOVO PEDIDO · AÇAÍ VIBE*', '', '*👤 Cliente:* ' + v('nome'), '', '*🥤 Pedido*', '• Açaí ' + s.n + ' (' + s.ml + ' ml)', '• Acompanhamentos (' + n + '): ' + ac, '', '*📍 Entrega*', v('rua') + ', nº ' + v('num') + (v('comp') ? ' · ' + v('comp') : ''), 'Bairro: ' + v('bairro'), 'CEP: ' + v('cep'), 'Cidade: ' + v('cidade'), v('ref') ? 'Referência: ' + v('ref') : null, '', '*💳 Pagamento:* ' + pay, pay === 'Dinheiro' && v('troco') ? 'Troco para: ' + v('troco') : null, '', '*💰 Total: R$ ' + tot + '* (sem a taxa de entrega)', v('obs') ? '' : null, v('obs') ? '*📝 Obs.:* ' + v('obs') : null].filter(x => x !== null).join('\n');
  const url = 'https://wa.me/' + WHATS + '?text=' + encodeURIComponent(L);

  // 1) salva o pedido na API, ligado à conta de quem está logado
  const dados = {nome: v('nome'), cep: v('cep'), rua: v('rua'), numero: v('num'), bairro: v('bairro'), cidade: v('cidade'), complemento: v('comp'), referencia: v('ref'), tamanho: ['PEQUENO', 'MEDIO', 'GRANDE'][si], acompanhamentos: [...on], pagamento: pay, troco: v('troco'), observacoes: v('obs')};
  fetch(API + '/pedidos', {method: 'POST', headers: {'Content-Type': 'application/json', 'Authorization': 'Basic ' + SESS_AUTH}, body: JSON.stringify(dados)})
    .then(r => { if (r.ok) abrirMeus(); })
    .catch(() => console.warn('API fora do ar, seguindo só com o WhatsApp'));

  // 2) abre o WhatsApp com a mensagem pronta
  const a = document.createElement('a');
  a.href = url; a.target = '_blank'; a.rel = 'noopener';
  document.body.appendChild(a); a.click(); a.remove();
  closeM();
}
F('f').addEventListener('submit', order);

async function buscaCep(c) {
  const h = F('cephint');
  h.textContent = 'Buscando endereço…';
  try {
    const r = await fetch('https://viacep.com.br/ws/' + c.replace('-', '') + '/json/');
    const d = await r.json();
    if (d.erro) { h.textContent = 'CEP não encontrado. Confira ou preencha o endereço.'; return; }
    F('rua').value = d.logradouro || '';
    F('bairro').value = d.bairro || '';
    F('cidade').value = (d.localidade || '') + ' - ' + (d.uf || '');
    h.textContent = 'Endereço encontrado ✔';
    F(d.logradouro ? 'num' : 'rua').focus();
  } catch (e) {
    h.textContent = 'Não consegui buscar o CEP agora. Preencha o endereço manualmente.';
  }
}
F('cep').addEventListener('input', e => {
  if (e.target.value.length === 9) buscaCep(e.target.value); else F('cephint').textContent = '';
});

/* ===== Janela de entrega (modal) ===== */
const modal = F('modal');
function openM() {
  F('msum').textContent = $('#sum').textContent + ' · ' + $('#total').textContent;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeM() {
  modal.hidden = true;
  document.body.style.overflow = '';
}
$('#wa').addEventListener('click', openM);
$('#wa2').addEventListener('click', openM);
F('mx').addEventListener('click', closeM);
modal.addEventListener('click', e => { if (e.target === modal) closeM(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeM(); });

upd();

/* ===== Animações ao rolar ===== */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .15});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
new IntersectionObserver(es => es.forEach(e => $('#bar').classList.toggle('show', e.isIntersecting))).observe($('#monte'));
const ps = [...document.querySelectorAll('[data-speed]')];
let busy = false;
function tick() {
  busy = false;
  ps.forEach(el => {
    const r = el.parentElement.getBoundingClientRect();
    const y = (r.top + r.height / 2 - innerHeight / 2) * el.dataset.speed;
    el.style.transform = 'translateY(' + y.toFixed(1) + 'px) rotate(' + (y * .25).toFixed(1) + 'deg)';
  });
}
addEventListener('scroll', () => { if (!busy) { busy = true; requestAnimationFrame(tick); } }, {passive: true});
tick();

/* ===== Acompanhar meus pedidos ===== */
const ST_TXT = {RECEBIDO:'Pedido recebido', EM_PREPARO:'Pedido em preparo', SAIU_PARA_ENTREGA:'Pedido saiu para entrega', ENTREGUE:'Pedido entregue', CANCELADO:'Pedido cancelado'};
const ST_PASSOS = ['RECEBIDO', 'EM_PREPARO', 'SAIU_PARA_ENTREGA', 'ENTREGUE'];
const ST_ROTULO = ['Recebido', 'Em preparo', 'A caminho', 'Entregue'];
const TAM_N = {PEQUENO:'pequeno', MEDIO:'médio', GRANDE:'grande'};
const NOME_AC = Object.fromEntries(T.map(t => [t.k, t.n]));
const escH = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
let tmrMeus;

function cardMeu(p) {
  const hora = new Date(String(p.criadoEm).slice(0, 19)).toLocaleString('pt-BR', {dateStyle:'short', timeStyle:'short'});
  const i = ST_PASSOS.indexOf(p.status);
  const ac = p.acompanhamentos.map(k => NOME_AC[k] || k).join(', ') || 'sem acompanhamentos';
  const passos = ST_PASSOS.map((s, n) => `<i class="${n <= i ? 'ok' : ''}">${ST_ROTULO[n]}</i>`).join('');
  return `<div class="pd ${p.status === 'CANCELADO' ? 'cancel' : ''}">
    <div class="t"><b>Pedido #${p.id}</b><span>${hora}</span></div>
    <span class="badge ${p.status === 'CANCELADO' ? 'c' : ''}">${ST_TXT[p.status] || p.status}</span>
    <div class="steps">${passos}</div>
    <small>Açaí ${TAM_N[p.tamanho] || ''} · ${escH(ac)}</small>
    <small>Entrega: ${escH(p.rua)}, ${escH(p.numero)} · ${escH(p.bairro)}</small>
    <small>${escH(p.pagamento)} · R$ ${Number(p.total).toFixed(2).replace('.', ',')}</small>
  </div>`;
}

async function carregarMeus() {
  try {
    const r = await fetch(API + '/pedidos/meus', {headers: {Authorization: 'Basic ' + SESS_AUTH}});
    if (r.status === 401) { sessionStorage.clear(); location.replace('login.html'); return; }
    if (!r.ok) throw new Error(r.status);
    const lista = await r.json();
    $('#mmlist').innerHTML = lista.length ? lista.map(cardMeu).join('') : '<p class="msum">Você ainda não fez nenhum pedido. Monte o seu açaí e ele aparece aqui.</p>';
  } catch (e) {
    $('#mmlist').innerHTML = '<p class="msum">Não consegui buscar seus pedidos agora. A API está rodando?</p>';
  }
}

function abrirMeus() {
  $('#mmq').textContent = 'Olá, ' + SESS_USER.nome + '! O status atualiza sozinho.';
  $('#mmeus').hidden = false;
  document.body.style.overflow = 'hidden';
  carregarMeus();
  clearInterval(tmrMeus);
  tmrMeus = setInterval(carregarMeus, 10000);
}
function fecharMeus() {
  $('#mmeus').hidden = true;
  document.body.style.overflow = '';
  clearInterval(tmrMeus);
}

$('#meus').addEventListener('click', e => { e.preventDefault(); abrirMeus(); });
$('#mmx').addEventListener('click', fecharMeus);
$('#mmeus').addEventListener('click', e => { if (e.target.id === 'mmeus') fecharMeus(); });
$('#mmsair').addEventListener('click', () => { sessionStorage.clear(); location.replace('login.html'); });
addEventListener('keydown', e => { if (e.key === 'Escape') fecharMeus(); });
if (SESS_USER) F('nome').value = SESS_USER.nome;