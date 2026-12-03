# 🍇 Açaí Vibe

Site de uma açaiteria fictícia onde o cliente **monta o próprio copo** e envia o pedido já pronto pelo **WhatsApp**. Projeto de demonstração feito para portfólio.

🔗 **Ver ao vivo:** [vitoriagxz.github.io/acai-vibe](https://vitoriagxz.github.io/acai-vibe/)

![Tela inicial](prints/hero.png)

![Acompanhamentos](prints/acompanhamento.png)

![Montando o copo](prints/montagem.png)

![Janela de entrega e pagamento](prints/pedidos.png)

## O que o site faz

- **Monte seu açaí:** escolha o tamanho (pequeno, médio ou grande) e até 9 acompanhamentos. O copo desenhado muda na hora, com os acompanhamentos aparecendo por cima.
- **Cálculo automático do total:** alguns acompanhamentos grátis e cobrança por extra, configurável.
- **Janela de entrega (modal):** nome, CEP, endereço, forma de pagamento e troco, com validação dos campos.
- **Busca de CEP automática:** ao digitar o CEP, a rua, o bairro e a cidade são preenchidos pela API do ViaCEP.
- **Pedido pelo WhatsApp:** gera uma mensagem organizada (cliente, pedido, entrega, pagamento e total) e abre o WhatsApp.
- **Animações no scroll:** elementos que aparecem ao rolar e copinhos flutuando em velocidades diferentes (efeito parallax).
- **Responsivo** (celular e computador), com suporte a modo escuro e a `prefers-reduced-motion`.

## Tecnologias

HTML5, CSS3 (grid, flexbox, variáveis CSS, animações) e JavaScript puro, sem frameworks. Todos os desenhos (copo, frutas e acompanhamentos) são **SVG feitos à mão**, reaproveitados com `<symbol>` e `<use>`. Também usa `IntersectionObserver` (animações ao rolar), a API **ViaCEP** e o link `wa.me` do WhatsApp.

## Estrutura

```
acai-vibe/
├── index.html   # estrutura da página e os desenhos SVG
├── style.css    # visual, layout responsivo e animações
├── script.js    # montagem do copo, modal, busca de CEP e mensagem do WhatsApp
└── README.md
```

## Como rodar

Abra o `index.html` no navegador. Para testar a busca de CEP, o ideal é usar um servidor local (por exemplo, a extensão *Live Server* do VS Code) ou o link do GitHub Pages.

## Como personalizar

No topo do `script.js`:

| Constante | Para que serve |
|---|---|
| `WHATS` | Número do WhatsApp da loja, com DDI e DDD (ex.: `5581999999999`) |
| `FREE` / `EXTRA` | Quantidade de acompanhamentos grátis e preço de cada extra |
| `S` | Tamanhos e preços |
| `T` | Lista de acompanhamentos |

## Como publicar no GitHub Pages

1. Crie um repositório chamado `acai-vibe` e envie os arquivos.
2. Vá em **Settings → Pages**.
3. Em **Source**, escolha **Deploy from a branch**, a branch `main` e a pasta `/ (root)`.
4. Salve e aguarde um ou dois minutos: o link aparece na mesma tela.

## Aprendizados

- Montar uma interface interativa só com JavaScript puro.
- Criar ilustrações em SVG e reutilizá-las.
- Consumir uma API pública (ViaCEP) com `fetch` e tratar erros.
- Validar formulário com os recursos nativos do HTML.
- Gerar mensagem formatada e integrar com o WhatsApp.

> Os dados da loja (nome, preços, número e endereço) são fictícios.
