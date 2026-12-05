/* Açaí Vibe — painel da loja (admin.js)
   Só entra quem fez login como ADMIN na login.html. Fala com a API:
   GET /pedidos e PATCH /pedidos/{id}/status, mandando "e-mail:senha" em Base64 (HTTP Basic). */
const API = 'http://localhost:8080';
const TOP = {po:['Leite em pó','#ffe1f3'], gran:['Granulado','#ffe9c9'], leite:['Leite condensado','#d8e6ff'], ban:['Banana','#fff4b8'], gra:['Granola','#ffe0b0'], mor:['Morango','#ffd6dc'], kiwi:['Kiwi','#dcf7c2'], pac:['Paçoca','#f3dcc2'], mm:['Confete','#e6dcff']};
const COL = {RECEBIDO:['Recebidos','#7a1fe0'], EM_PREPARO:['Em preparo','#ff9f1c'], SAIU_PARA_ENTREGA:['Saiu para entrega','#2f6bff'], ENTREGUE:['Entregues','#35c759'], CANCELADO:['Cancelados','#8a8a9a']};
const PROX = {RECEBIDO:['EM_PREPARO','Iniciar preparo'], EM_PREPARO:['SAIU_PARA_ENTREGA','Saiu para entrega'], SAIU_PARA_ENTREGA:['ENTREGUE','Marcar entregue'], CANCELADO:['RECEBIDO','Reabrir']};
const TAM = {PEQUENO:'Pequeno · 300 ml', MEDIO:'Médio · 500 ml', GRANDE:'Grande · 700 ml'};
const $ = s => document.querySelector(s);
const auth = sessionStorage.getItem('auth');
const user = JSON.parse(sessionStorage.getItem('user') || 'null');
let pedidos = [], soHoje = true;

// Evita que um nome com <script> digitado por um cliente seja executado na tela da loja.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dinheiro = v => Number(v).toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
const data = p => new Date(String(p.criadoEm).slice(0, 19));
const ehHoje = p => data(p).toDateString() === new Date().toDateString();

function sair() { sessionStorage.clear(); location.replace('login.html'); }

async function api(caminho, opcoes = {}) {
  const r = await fetch(API + caminho, {...opcoes, headers: {Authorization: 'Basic ' + auth, 'Content-Type': 'application/json'}});
  if (r.status === 401 || r.status === 403) { sair(); throw new Error('sem acesso'); }
  if (!r.ok) throw new Error(r.status);
  return r.json();
}

function card(p, cor) {
  const hora = data(p).toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit'});
  const ac = p.acompanhamentos.map(k => { const t = TOP[k] || [k, '#eadcff']; return `<span class="chip" style="background:${t[1]}">${esc(t[0])}</span>`; }).join('');
  const end = `${esc(p.rua)}, ${esc(p.numero)}${p.complemento ? ' · ' + esc(p.complemento) : ''} · ${esc(p.bairro)}, ${esc(p.cidade)} · CEP ${esc(p.cep)}`;
  const pr = PROX[p.status];
  const acoes = pr ? `<div class="acoes"><button class="go" data-id="${p.id}" data-st="${pr[0]}">${pr[1]}</button>${p.status !== 'CANCELADO' ? `<button class="no" data-id="${p.id}" data-st="CANCELADO">Cancelar</button>` : ''}</div>` : '';
  return `<article class="card" style="--c:${cor}">
    <div class="l1"><b>#${p.id} · ${esc(p.nome)}</b><span>${hora}</span></div>
    <div class="chips"><span class="chip t">${TAM[p.tamanho] || p.tamanho}</span>${ac}</div>
    <small>${end}</small>
    ${p.referencia ? `<small>Referência: ${esc(p.referencia)}</small>` : ''}
    ${p.observacoes ? `<small>Obs.: ${esc(p.observacoes)}</small>` : ''}
    <div class="rod"><span>${esc(p.pagamento)}${p.troco ? ' · troco p/ ' + esc(p.troco) : ''}</span><b>${dinheiro(p.total)}</b></div>
    ${acoes}
  </article>`;
}

function render() {
  const lista = pedidos.filter(p => !soHoje || ehHoje(p));
  const n = s => lista.filter(p => p.status === s).length;
  const fat = lista.filter(p => p.status !== 'CANCELADO').reduce((t, p) => t + Number(p.total), 0);
  const stats = [['Novos', n('RECEBIDO'), '#ffe1f3'], ['Em preparo', n('EM_PREPARO'), '#ffe9c9'], ['Em entrega', n('SAIU_PARA_ENTREGA'), '#d8e6ff'], ['Faturamento', dinheiro(fat), '#dcf7c2']];
  $('#stats').innerHTML = stats.map(([nome, v, cor]) => `<div class="stat" style="background:${cor}"><b>${v}</b><span>${nome}</span></div>`).join('');
  $('#board').innerHTML = Object.entries(COL).map(([st, [titulo, cor]]) => {
    const itens = lista.filter(p => p.status === st);
    return `<div class="col"><h3><span><i style="background:${cor}"></i>${titulo}</span><em>${itens.length}</em></h3>${itens.map(p => card(p, cor)).join('') || '<p class="vazio">Nada por aqui</p>'}</div>`;
  }).join('');
  document.querySelectorAll('.filtros button').forEach(b => b.classList.toggle('on', (b.dataset.f === 'hoje') === soHoje));
}

async function carregar() {
  pedidos = await api('/pedidos');
  $('#info').textContent = 'Atualizado às ' + new Date().toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit'});
  render();
}

async function mudar(id, status) {
  try {
    const p = await api(`/pedidos/${id}/status`, {method:'PATCH', body: JSON.stringify({status})});
    pedidos = pedidos.map(x => x.id === p.id ? p : x);
    render();
  } catch (e) { alert('Não consegui atualizar o pedido. A API está rodando?'); }
}

if (!auth || !user || user.perfil !== 'ADMIN') {
  location.replace('login.html');
} else {
  $('#quem').textContent = 'Olá, ' + user.nome;
  $('#rf').addEventListener('click', () => carregar().catch(() => {}));
  $('#out').addEventListener('click', sair);
  document.querySelector('.filtros').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) { soHoje = b.dataset.f === 'hoje'; render(); }
  });
  $('#board').addEventListener('click', e => {
    const b = e.target.closest('button[data-id]');
    if (!b) return;
    if (b.dataset.st === 'CANCELADO' && !confirm('Cancelar o pedido #' + b.dataset.id + '?')) return;
    mudar(b.dataset.id, b.dataset.st);
  });
  carregar().catch(() => { $('#info').textContent = 'Não consegui falar com a API. Ela está rodando?'; });
  setInterval(() => carregar().catch(() => {}), 15000);
}