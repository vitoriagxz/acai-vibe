# 🍇 Açaí Vibe

Sistema completo de uma açaiteria fictícia: o cliente cria a conta, monta o próprio copo, faz o pedido e acompanha o status em tempo real, enquanto a loja gerencia tudo por um painel administrativo. Feito do zero, com **front-end em HTML, CSS e JavaScript puro** e **back-end em Java com Spring Boot**.

> Projeto de portfólio, sem fins comerciais. A loja, os preços, o número de WhatsApp e os dados que aparecem nos prints são fictícios.

<p align="center">
  <img src="prints/loja-inicio.png" alt="Tela inicial da loja" width="100%">
</p>

## Sobre o projeto

Comecei com um site simples de montar o copo e enviar o pedido pelo WhatsApp e fui evoluindo até virar um sistema com contas de usuário, banco de dados, API e painel administrativo. A ideia era praticar o ciclo completo de uma aplicação: interface, regras de negócio no servidor, segurança, persistência e integração entre as partes.

## Telas

### Login e cadastro

<p align="center">
  <img src="prints/login-entrar.png" alt="Tela de login" width="49%">
  <img src="prints/login-cadastro.png" alt="Tela de cadastro" width="49%">
</p>

### Loja do cliente

<p align="center">
  <img src="prints/loja-acompanhamentos.png" alt="Acompanhamentos disponíveis" width="49%">
  <img src="prints/loja-montagem.png" alt="Montagem do copo com tamanho e acompanhamentos" width="49%">
</p>

### Entrega, pagamento e acompanhamento do pedido

<p align="center">
  <img src="prints/loja-entrega.png" alt="Janela de entrega e forma de pagamento" width="49%">
  <img src="prints/meus-pedidos.png" alt="Cliente acompanhando o status do pedido" width="49%">
</p>

### Painel da loja (administrador)

<p align="center">
  <img src="prints/painel-admin.png" alt="Painel com os pedidos organizados por etapa" width="100%">
</p>

## O que o sistema faz

**Cliente**
- Cria conta (nome, idade, e-mail e senha) e entra com e-mail e senha.
- Escolhe o tamanho e até 9 acompanhamentos, vendo o copo desenhado mudar na hora.
- Informa o endereço (o CEP preenche rua, bairro e cidade pela API do ViaCEP) e a forma de pagamento, com campo de troco para dinheiro.
- Envia o pedido: ele é salvo no banco e também abre o WhatsApp com uma mensagem organizada (cliente, pedido, entrega, pagamento e total).
- Acompanha o pedido na aba **Meus pedidos**, que atualiza sozinha: recebido, em preparo, a caminho, entregue ou cancelado.

**Loja (administrador)**
- Painel em formato de quadro, com uma coluna para cada etapa do pedido.
- Avança o pedido de etapa com um clique, cancela ou reabre.
- Números do dia (novos, em preparo, em entrega e faturamento) e filtro entre "Hoje" e "Todos".
- A lista atualiza sozinha a cada 15 segundos.

## Tecnologias

**Front-end:** HTML5, CSS3 (grid, flexbox, variáveis, animações, modo escuro) e JavaScript puro. Todos os desenhos (copo, frutas e acompanhamentos) são SVG feitos à mão e reaproveitados com `<symbol>` e `<use>`. Animações de rolagem com `IntersectionObserver`.

**Back-end:** Java 21, Spring Boot 4, Spring Web, Spring Data JPA, Bean Validation e Spring Security. Banco H2 salvo em arquivo.

**Integrações:** ViaCEP (busca de endereço) e WhatsApp (link `wa.me`).

## Arquitetura

```
Navegador (HTML, CSS e JS) ──fetch──► API Spring Boot ──JPA──► Banco H2
        │
        ├──► ViaCEP: preenche o endereço pelo CEP
        └──► WhatsApp: mensagem do pedido já pronta
```

## API

| Método | Rota | Quem acessa | O que faz |
|---|---|---|---|
| POST | `/auth/cadastro` | Público | Cria uma conta de cliente |
| GET | `/auth/eu` | Logado | Confirma o login e devolve os dados e o perfil |
| POST | `/pedidos` | Logado | Cria um pedido ligado à conta |
| GET | `/pedidos/meus` | Logado | Lista só os pedidos de quem está logado |
| GET | `/pedidos` | Administrador | Lista todos os pedidos |
| PATCH | `/pedidos/{id}/status` | Administrador | Muda o status de um pedido |

## Estrutura do projeto

```
acai-vibe/
├── index.html, style.css, script.js      # loja do cliente
├── login.html, login.css, login.js       # login e cadastro
├── admin.html, admin.css, admin.js       # painel da loja
├── prints/                               # imagens do README
└── backend/                              # API em Spring Boot
    └── src/main/java/com/acaivibe/backend/
        ├── config/       # segurança, CORS e criação do administrador
        ├── controller/   # rotas da API
        ├── dto/          # dados que entram e saem da API
        ├── model/        # entidades e enums
        ├── repository/   # acesso ao banco
        └── service/      # regras de negócio
```

## Como rodar

**Pré-requisitos:** Java 21, o IntelliJ (ou o Maven Wrapper que já vem no projeto) e o VS Code com a extensão Live Server.

1. Clone o repositório:
   ```
   git clone https://github.com/vitoriagxz/acai-vibe.git
   ```
2. **Back-end:** abra a pasta `backend` no IntelliJ e rode a classe `BackendApplication`. Pelo terminal, dentro de `backend`, também funciona:
   ```
   ./mvnw spring-boot:run
   ```
   No Windows, use `mvnw.cmd spring-boot:run`. A API sobe em `http://localhost:8080`.
3. **Front-end:** abra a pasta do projeto no VS Code, clique com o botão direito em `login.html` e escolha **Open with Live Server**. Use a porta 5500, porque a API só aceita requisições vindas dela (CORS).
4. Entre com a conta de demonstração do administrador ou crie uma conta de cliente:

   | Perfil | E-mail | Senha |
   |---|---|---|
   | Administrador | `admin@acaivibe.com` | `admin123` |

   A senha do administrador pode ser trocada pela variável de ambiente `ADMIN_SENHA`. O banco fica em `backend/data` e não vai para o Git.

## Decisões técnicas

- **O preço é calculado no servidor.** O site não envia o total, porque um navegador adulterado poderia mandar qualquer valor.
- **Senhas com BCrypt.** Nenhuma senha é guardada em texto puro, e a API nunca devolve a senha.
- **Perfis de acesso (`CLIENTE` e `ADMIN`).** O cliente só enxerga os próprios pedidos, e o painel e a troca de status são exclusivos do administrador.
- **Validação nos dois lados.** O formulário valida no navegador e a API valida de novo com Bean Validation (campos obrigatórios, formato do CEP e e-mail).
- **Proteção contra XSS.** O painel e a tela de acompanhamento escapam o texto digitado pelos clientes antes de mostrar na tela.
- **DTOs separados das entidades**, para controlar exatamente o que entra e o que sai da API.

## Limitações e próximos passos

Por ser um projeto de estudo, algumas coisas ficaram de fora de propósito:

- O login usa HTTP Basic, em que e-mail e senha seguem em cada requisição. O próximo passo natural é trocar por **JWT**, com HTTPS.
- O banco é o H2 em arquivo. Em um cenário real, o ideal é **PostgreSQL**.
- O sistema roda localmente e não está hospedado.
- Ainda não há testes automatizados.
- Ideias futuras: histórico de pedidos por data, taxa de entrega por bairro e notificação quando o status muda.

## O que aprendi

- Construir uma interface completa só com JavaScript puro e SVG.
- Criar uma API REST em camadas com Spring Boot (controller, service e repository).
- Autenticação e autorização com Spring Security, BCrypt e perfis.
- Consumir API pública (ViaCEP) e tratar erros de rede.
- Pensar em segurança desde o começo: validação, XSS, CORS e preço calculado no servidor.
- Organizar um projeto com Git, commits pequenos e um README que explica tudo.

## Licença

Distribuído sob a licença MIT. Veja o arquivo `LICENSE`.

Feito por [vitoriagxz](https://github.com/vitoriagxz).