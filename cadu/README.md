# Cadu Auto Repasse | Site institucional

Landing page estática, sem build e sem dependência de servidor. Um único arquivo `index.html`
com CSS e JavaScript embutidos, mais a pasta `assets/` com as imagens.

## Como colocar no ar

Qualquer hospedagem de arquivos estáticos funciona. Basta subir a pasta `cadu/` inteira.

- **Vercel** ou **Netlify**: arraste a pasta na interface, ou aponte o projeto para o diretório `cadu`.
- **GitHub Pages**: publique o repositório e use `/cadu` como diretório raiz do site.
- **Hospedagem tradicional**: envie `index.html` e a pasta `assets/` via FTP.

Para testar no computador:

```bash
cd cadu
python3 -m http.server 8080
# abra http://localhost:8080
```

## O que precisa ser preenchido antes de publicar

Abra o `index.html`, vá até o bloco `const CONFIG` no final do arquivo e troque os valores:

| Campo | O que colocar |
| --- | --- |
| `whatsapp` | Número com código do país e DDD, só números. Já preenchido: `5561983150771` |
| `instagram` | URL completa do perfil. Em branco esconde o ícone |
| `facebook` | URL completa da página. Em branco esconde o ícone |
| `endereco` | Endereço completo da loja. Em branco esconde a linha |
| `horario` | Horário de atendimento. Em branco esconde a linha |
| `taxaMensal` | Taxa mensal usada apenas na simulação ilustrativa (hoje `0.0179`) |

Campo deixado em branco simplesmente não aparece no site, então nada de texto de exemplo
vazando para o ar. Faltam ainda Instagram, Facebook e endereço.

## Como trocar os carros do estoque

No mesmo `index.html`, logo abaixo do `CONFIG`, existe a lista `const ESTOQUE`. Cada item é um card.

```js
{
  marca: "Chevrolet", modelo: "Onix", versao: "1.0 Turbo LT",
  ano: "2021/2022", km: "48.000 km", cambio: "Automático", comb: "Flex",
  preco: 74900,          // número puro, sem R$ e sem ponto
  parcela: 1590,         // parcela exibida no card
  categoria: "hatch",    // hatch, sedan ou suv (usado pelos filtros)
  foto: "assets/car-onix.jpg",
  tag: "Destaque", tagTipo: "gold"   // tagTipo: "gold" ou "red"
}
```

Para adicionar um veículo, copie um bloco desses, cole na lista e ajuste os dados.
Para remover, apague o bloco. A mensagem do WhatsApp de cada card é montada sozinha
com marca, modelo, versão, ano e preço.

### Fotos dos veículos

Coloque as fotos em `assets/` e aponte o campo `foto` para o arquivo. Recomendações:

- Proporção próxima de 16 por 11 (o card corta o excesso automaticamente).
- Largura entre 800 e 1200 pixels.
- Formato `.jpg` com qualidade média, para a página continuar leve.

Os filtros do topo do estoque usam o campo `categoria`. Se nenhuma categoria tiver veículo,
o site mostra uma mensagem convidando o cliente a chamar no WhatsApp.

## Imagens da pasta assets

| Arquivo | Uso |
| --- | --- |
| `logo.png` | Logo com fundo transparente, usado no cabeçalho e no rodapé |
| `banner.jpg` | Banner completo da loja, usado nas prévias de link e redes sociais |
| `cars-strip.jpg` | Faixa com os quatro veículos, usada no fundo do topo e na seção de troca |
| `car-onix.jpg`, `car-golf.jpg`, `car-cronos.jpg`, `car-hb20.jpg` | Fotos dos cards do estoque |

Todas foram recortadas da arte oficial da loja, então a identidade visual do site
segue exatamente a mesma linha do banner.

## O que o site já faz

- Formulário do topo que monta a mensagem e abre o WhatsApp com os dados preenchidos.
- Máscara automática no campo de telefone.
- Simulador de parcela com valor do veículo, entrada e prazo, que também gera a mensagem no WhatsApp.
- Filtros de estoque por categoria.
- Perguntas frequentes em acordeão.
- Menu lateral no celular, botão flutuante de WhatsApp e animações de entrada ao rolar a página.
- Ajuste completo para celular, tablet e desktop.

## Observações

- O valor da parcela do simulador é ilustrativo e já vem com aviso escrito na tela.
  A taxa de referência fica no `CONFIG` e pode ser ajustada a qualquer momento.
- Os preços e as parcelas dos cards são exemplos. Troque pelos valores reais antes de divulgar.
- Não há depoimentos de clientes no site. Quando a loja tiver avaliações reais,
  vale criar uma seção com prints do Google ou do Instagram.
