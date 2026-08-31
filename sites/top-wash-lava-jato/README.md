# Top Wash Lava Jato — Site

Site institucional da **Top Wash Lava Jato** (Fortaleza/CE), construído a partir das
artes de divulgação da marca: logo, flyer de serviços, cartaz do lava jato e o
material do "Clube do Carro Limpo".

É uma página única, estática, sem framework e sem passo de build obrigatório.

## Arquivos

```
sites/top-wash-lava-jato/
├── index.html          # ENTREGÁVEL — página final, autocontida (abre sozinha)
├── src.template.html   # fonte editável, com marcadores {{...}}
├── build.py            # gera o index.html a partir do template
├── assets/             # imagens originais (fonte do base64)
│   ├── logo.webp
│   ├── favicon.png
│   └── favicon-32.png
└── README.md
```

O `index.html` **não depende da pasta `assets/`**: o logo e os favicons já estão
embutidos como `data:` URIs. Dá para mover o arquivo sozinho para qualquer lugar,
abrir com duplo clique ou hospedar, que as imagens continuam aparecendo.

## Como editar

Edite o `src.template.html` e rode o build para regerar o `index.html`:

```bash
cd sites/top-wash-lava-jato
python3 build.py
```

Editar o `index.html` direto também funciona, mas ele contém as imagens em base64
(arquivo grande) — por isso o template existe.

### Trocar o número do WhatsApp

Altere a constante `PHONE` no topo do `build.py` e rode o build de novo. Todos os
CTAs são gerados a partir dela, cada um com a sua própria mensagem pré-preenchida
(serviço avulso, plano assinado, unidade, dúvida etc.).

### Instagram

O ícone do rodapé aponta para `https://www.instagram.com/`. Troque pelo perfil real
no `src.template.html` quando estiver definido.

## Decisões de conteúdo

- **Todos os CTAs abrem a conversa no WhatsApp** (`wa.me`) com a mensagem já escrita.
  A Top Wash **não trabalha com agendamento**, então o site não promete marcar horário:
  os botões falam em "chamar", "pedir" e "consultar", e a FAQ explica que o atendimento
  é por ordem de chegada.
- Preços, serviços, planos, endereços e horário vieram das artes da marca.

## Seções

Hero · Serviços e preços (R$ 35 / R$ 45 / carro grande sob consulta) · Plano Fidelidade
(9 lavagens + 1 grátis) · Clube do Carro Limpo (R$ 99 / R$ 139 / R$ 179 por mês) ·
O que fazemos (6 serviços) · Unidades e horário · Dúvidas frequentes · CTA final · Rodapé.

## Mobile

O celular é o cenário principal de uso e foi tratado como tal:

- Barra fixa no rodapé com o preço de entrada e o botão do WhatsApp sempre à mão
  (o botão flutuante some no mobile para não duplicar).
- Menu em tela cheia, que fecha ao navegar, no botão de fechar e com `Esc`.
- Cards de preço e de serviço em layout horizontal, bem mais baixos que no desktop.
- Respeito às áreas seguras do iPhone (`env(safe-area-inset-*)`), alvos de toque
  com no mínimo 44px e zero rolagem horizontal.

Verificado em 320, 360, 390, 430, 768 e 1440px de largura.

## Publicar

Por ser estático, basta subir a pasta (ou só o `index.html`) em qualquer host:
Vercel, Netlify, GitHub Pages, Cloudflare Pages, hospedagem comum etc.

Para ver localmente:

```bash
python3 -m http.server 8080   # http://localhost:8080
```
