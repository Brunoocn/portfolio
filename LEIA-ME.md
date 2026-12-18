# YDisesare Studio · site

Site estático. Não tem build nem servidor: é só abrir `index.html` ou subir a
pasta inteira em qualquer hospedagem (Vercel, Netlify, GitHub Pages, FTP).

| arquivo | o que é |
|---|---|
| `index.html` | estrutura das páginas |
| `styles.css` | todo o visual |
| `script.js` | comportamento (navegação, agenda, WhatsApp) |
| `config.js` | **o único arquivo que precisa ser editado no dia a dia** |
| `assets/img/` | fotos (`m-` normais, `c-` recortadas sem fundo) |
| `assets/fonts/` | Bodoni Moda e Jost |
| `assets/logo/` | marca em SVG |

## Como o site está organizado

Três lugares, não uma página só:

1. **Início** — a apresentação da Yasmim abre o site, com o recorte dela sem
   fundo. Depois vêm as maquiagens (uma foto por maquiagem, com o nome e o
   valor embaixo; a foto é o caminho para a página de cada uma) e o
   atendimento a domicílio. Só isso: nada de lista repetindo o que as fotos
   já dizem.
2. **Agendamento** (`#agenda`) — página própria, com os quatro passos, o
   resumo e os combinados juntos. Fica fora da inicial de propósito.
3. **Uma página por maquiagem** (`#tecnica-...`) — aberta pelo painel, com a
   explicação, as fotos, o que inclui e o valor.

O botão voltar do navegador funciona entre os três.

## A linguagem visual

- **Moldura em arco com um fio fino por fora.** É o que dá o tom delicado.
  A classe é `.arch`; o fio é o `::after`.
- **Poucas fotos.** Uma por maquiagem, nenhuma repetida. A maquiagem sem foto
  disponível mostra "foto em breve" no lugar: é só somar a foto em `services`
  e tirar a antiga de `reservedImages` que o lugar é preenchido sozinho.
- **Tipografia.** Bodoni Moda, a mesma família do logotipo, nos títulos.
  Jost no texto corrido, nos preços, nos rótulos e na interface.
- **Atendimento a domicílio** é um campo chocolate com o selo da marca ao
  fundo, em opacidade baixa, no lugar de uma foto.
- **A abertura** tem o recorte da Yasmim sem fundo, o monograma da marca em
  marca-d'água atrás e, sob o botão, três linhas de fato: onde ela atende,
  quanto dura o atendimento e a data da campanha.
- **Agenda em fio fino**, sem botão preenchido: dias e horários com contorno,
  preenchendo só o escolhido.

## As cores

Paleta do manual: chocolate `#4A2C22`, rosa `#E9C7C0`, rosa claro `#F4E4DF`,
cacau `#8C6153`. Há um quinto tom, `--ground` `#FBF5F2`, que é o rosa claro
um degrau acima, usado como fundo do dia a dia: chocolate e rosa claro são
quentes vizinhos e, em áreas grandes de valor parecido, embaçam um no outro.
O cacau, como texto, usa uma versão escurecida (`--cacau-txt` `#71463A`) para
a leitura passar no mínimo de contraste.

Cor chapada com granulado leve, nunca degradê.

## O que mexer em `config.js`

- `draft` está em `false`: o aviso de "versão de apresentação" e as marcas
  "a confirmar" não aparecem mais. Voltando para `true`, eles voltam.
- `brand.whatsapp` — só números, com DDI e DDD.
- `brand.instagram` — endereço completo do perfil. Vazio, o link não aparece.
- `reservedImages` — as fotos que não entram na grade das maquiagens: a da
  capa e as que vão ser trocadas. Hoje estão lá as duas da Make Social, que
  por isso mostra "foto em breve" até a nova chegar.
- `seasonalCampaign` — a campanha de fim de ano. `title` é a faixa do topo;
  `text` é a linha que aparece na faixa chocolate no alto do agendamento.
- `booking` — janela de atendimento, horários, duração, dias fechados.
  `mode: "whatsapp"` é o modo real. **O site nunca reserva horário sozinho**:
  quem confirma é a Yasmim.
  - `booking.nextYear` liga a agenda do ano seguinte. O calendário ganha as
    abas **2026 | 2027**: em 2026 aparecem os últimos dias do ano, em 2027 a
    pessoa escolhe o mês e depois o dia. A nota que aparece embaixo vem de
    `nextYear.note`.
  - `blockedDates` são os dias bloqueados do ano corrente e
    `blockedDatesNext` os do ano seguinte. **Os feriados e as folgas de 2027
    ainda não estão lá**: é só somar as datas em `blockedDatesNext`.
  - Quando a data escolhida não é do ano corrente, o ano entra na frase do
    resumo e sempre entra na mensagem do WhatsApp.
- `payment` — sinal, formas de pagamento, taxa de remarcação e políticas.
  Campos em `null` ficam de fora do texto até serem preenchidos.
- `about` — a apresentação. O texto foi adaptado, não é a copy do vídeo.
- `services` — nome, ocasião, descrição, o que inclui, preço (`null` vira
  "sob consulta"), adicionais e fotos. `technique` é o texto da Yasmim sobre
  o processo; enquanto estiver vazio, a coluna "a técnica" não aparece.
- `service_area` — onde ela atende.

## Fotos

Cada foto normal tem `-800.webp` e `-1400.webp`; os recortes sem fundo têm
`-900.webp` e `-1600.webp`. No `config.js` se informa o caminho **sem** o
sufixo.

## Acessibilidade

Conferido em dez/2026, em dez larguras de 320 a 1920 por sete telas:

- Todo texto passa no contraste mínimo AA.
- Nenhum alvo de toque abaixo de 40px.
- Toda imagem com `alt`; todo campo com rótulo; um `h1` por página.
- Navegação por teclado completa, com indicação de foco visível em todos os
  elementos, inclusive nos campos de texto.
- O menu em tela cheia prende o foco enquanto está aberto e devolve ao botão
  quando fecha com Esc.
- O título da aba muda conforme a página (`Agendar horário · YDisesare
  Studio`, `Make Lux · YDisesare Studio`).
- O calendário e a lista de horários avisam quando mudam (`aria-live`).
- Quem usa "reduzir movimento" vê o conteúdo sem animação nenhuma.

## Publicar

A pasta é estática. Em qualquer hospedagem, é só subir o conteúdo inteiro
(incluindo `assets/`) na raiz do site. Na Vercel, dá para arrastar a pasta em
**Add New → Project → Deploy** ou, se o projeto já existe, em
**Deployments → Redeploy** apontando para os arquivos novos. Não precisa de
build nem de variável de ambiente.


## Valor único de fim de ano

Enquanto a campanha de fim de ano estiver ligada, **toda técnica sai por um
valor só**. Isso fica em `config.js`, dentro de `seasonalCampaign`:

```js
flatPrice: 250,                      // o valor único
flatLabel: "valor de fim de ano"     // o selo que aparece embaixo do preço
```

Para voltar aos valores de cada técnica depois das festas, troque
`flatPrice: 250` por `flatPrice: null`, ou desligue a campanha inteira com
`enabled: false`. Os valores de cada técnica continuam guardados em
`services`, então nada se perde.

O adicional de penteado e o de ondas continuam valendo à parte, somados por
cima do valor único.
