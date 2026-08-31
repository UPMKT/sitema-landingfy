# Top Wash Lava Jato — Landing Page

Site institucional estático (HTML/CSS/JS puro, sem build) para a **Top Wash Lava Jato**,
desenvolvido a partir das artes de divulgação da marca (logo, flyer de serviços, planos de
assinatura "Clube do Carro Limpo" e cartaz de serviços do lava jato).

## Estrutura

```
sites/top-wash-lava-jato/
├── index.html        # página única e autocontida (CSS + JS + imagens embutidas em base64)
├── assets/
│   ├── logo.webp      # logo redimensionado/otimizado — arquivo-fonte, mantido para edições futuras
│   ├── favicon.png     # ícone 180x180 (apple-touch-icon) — arquivo-fonte
│   └── favicon-32.png  # ícone 32x32 (aba do navegador) — arquivo-fonte
└── README.md
```

O `index.html` não depende da pasta `assets/` para funcionar — logo e favicons já estão
embutidos como `data:` URIs dentro do próprio arquivo, então **basta abrir o `index.html`
sozinho** (duplo clique ou copiar para qualquer lugar) que tudo carrega, sem quebrar caminho
relativo. A pasta `assets/` fica só como fonte das imagens originais, caso precise trocar o
logo ou gerar novos tamanhos no futuro.

## Seções da página

- **Hero** — proposta de valor, CTAs de WhatsApp e destaques rápidos.
- **Serviços & preços avulsos** — checklist de serviços + tabela "Lavar e Aspirar" (R$35),
  "Lava + Cera" (R$45) e "Carro Grande" (consultar).
- **Plano Fidelidade** — cartão visual "a cada 9 lavagens, a 10ª é grátis".
- **Clube do Carro Limpo** — 3 planos de assinatura mensal (Básico R$99, Premium R$139,
  VIP R$179), com o plano Premium destacado como "mais escolhido".
- **Lava Jato — detalhes** — os 6 serviços do cartaz (cera de carnaúba, higienização
  interna, higienização de estofados, lavagem completa, polimento de faróis e polimento
  cristalizado).
- **Localização** — Loja 01 (Rua Idelfonso Albano, 2185 — em frente à academia Top Up) e
  Loja 02 (Rua Maestro Lisboa, 800), horário de funcionamento e links para o Google Maps.
- **Rodapé + botão flutuante de WhatsApp**.

## Configuração

- **WhatsApp**: todos os CTAs apontam para `https://wa.me/5585986912562` com mensagens
  pré-preenchidas por seção. Para trocar o número, faça um find & replace de
  `5585986912562` no `index.html`.
- **Instagram**: o ícone no rodapé está com `href="#"` — atualize para o perfil real
  assim que estiver definido.
- **Fontes**: Google Fonts (`Archivo Black` para títulos, `Poppins` para o restante),
  carregadas via CDN — nenhuma dependência de build.

## Como visualizar localmente

Não há passo de build; basta servir a pasta estaticamente, por exemplo:

```bash
cd sites/top-wash-lava-jato
python3 -m http.server 8080
# abra http://localhost:8080
```

## Deploy

Por ser 100% estático, pode ser publicado em qualquer host de arquivos estáticos
(Vercel, Netlify, GitHub Pages, Cloudflare Pages etc.) apontando para esta pasta.
