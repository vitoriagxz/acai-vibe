/* Açaí Vibe — login.js
   Login e cadastro. Depois de entrar, guarda o "e-mail:senha" em Base64 (cabeçalho do HTTP Basic)
   e os dados da pessoa na sessionStorage, que some quando a aba é fechada. */
const API = 'http://localhost:8080';
const $ = s => document.querySelector(s);
const b64 = t => btoa(String.fromCharCode(...new TextEncoder().encode(t)));

function irPara(u) { location.href = u.perfil === 'ADMIN' ? 'admin.html' : 'index.html'; }

const salvo = JSON.parse(sessionStorage.getItem('user') || 'null');
if (salvo && sessionStorage.getItem('auth')) irPara(salvo);

function aba(login) {
  $('#fl').hidden = !login;
  $('#fc').hidden = login;
  $('#tl').classList.toggle('on', login);
  $('#tc').classList.toggle('on', !login);
}
$('#tl').addEventListener('click', () => aba(true));
$('#tc').addEventListener('click', () => aba(false));

const erro = err => err instanceof TypeError ? 'Não consegui falar com a API. Ela está rodando?' : err.message;

async function entrar(email, senha) {
  const auth = b64(email.trim().toLowerCase() + ':' + senha);
  const r = await fetch(API + '/auth/eu', {headers: {Authorization: 'Basic ' + auth}});
  if (r.status === 401) throw new Error('E-mail ou senha incorretos.');
  if (!r.ok) throw new Error('Erro no servidor (' + r.status + ').');
  const u = await r.json();
  sessionStorage.setItem('auth', auth);
  sessionStorage.setItem('user', JSON.stringify(u));
  irPara(u);
}

$('#fl').addEventListener('submit', async e => {
  e.preventDefault();
  $('#ml').textContent = '';
  const b = e.target.querySelector('.btn');
  b.disabled = true;
  try { await entrar($('#le').value, $('#ls').value); }
  catch (err) { $('#ml').textContent = erro(err); b.disabled = false; }
});

$('#fc').addEventListener('submit', async e => {
  e.preventDefault();
  $('#mc').textContent = '';
  if ($('#cs').value !== $('#cc').value) { $('#mc').textContent = 'As senhas não são iguais.'; return; }
  const b = e.target.querySelector('.btn');
  b.disabled = true;
  const dados = {nome: $('#cn').value.trim(), idade: Number($('#ci').value), email: $('#ce').value.trim(), senha: $('#cs').value};
  try {
    const r = await fetch(API + '/auth/cadastro', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(dados)});
    if (r.status === 409) throw new Error('Esse e-mail já tem conta. Que tal entrar?');
    if (!r.ok) throw new Error('Confira os dados e tente de novo.');
    await entrar(dados.email, dados.senha);
  } catch (err) { $('#mc').textContent = erro(err); b.disabled = false; }
});