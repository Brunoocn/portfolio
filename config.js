/*
  YDisesare Studio · configuração central do site
  Tudo o que muda com frequência fica aqui: contato, preços, serviços,
  agenda e políticas. Não é preciso mexer no HTML nem no script.

  Campos com null ainda não foram informados. O site esconde ou
  sinaliza esses itens automaticamente.
*/
const SITE_CONFIG = {
  // Enquanto true, o site mostra uma faixa discreta avisando que
  // valores e condições estão em revisão. Mude para false ao publicar.
  draft: false,

  // Fotos que já têm lugar fixo no site e por isso ficam fora do portfólio,
  // para nenhuma imagem aparecer repetida sem necessidade.
  // A foto da abertura (recorte de m-yas-paleta): fica fora do portfólio.
  // Fotos que não entram na grade das maquiagens: a da capa e as que vão ser
  // substituídas. A Make Social fica com "foto em breve" até a nova chegar.
  reservedImages: ["assets/img/m-yas-paleta", "assets/img/m-yas-paleta-perfil"],

  brand: {
    name: "YDisesare Studio",
    artist: "Yasmim Disesare",
    location: "São Paulo",
    // Somente números, com DDI e DDD. Exemplo: "5511999999999"
    whatsapp: "5511937702907",
    // Endereço completo do perfil. Exemplo: "https://instagram.com/usuario"
    instagram: "https://www.instagram.com/ydisesare_studio"
  },

  seasonalCampaign: {
    enabled: true,
    title: "Festas de fim de ano",   // usado só na faixa do topo
    text: "Atendimentos até 24 de dezembro",

    // A lâmina de fim de ano, no alto da agenda.
    // image: a foto da make de Natal. Enquanto estiver vazio, aparece
    // "foto em breve" no lugar. Ponha o caminho sem o -800/-1400 no fim.
    image: "assets/img/m-natal",
    imageAlt: "Yasmim com a make de Natal: esfumado quente, batom vermelho escuro e blusa verde",
    note: "Depois do dia 24 a agenda volta em janeiro, já em 2027.",

    // Valor único de fim de ano: enquanto a campanha estiver ligada, toda
    // técnica sai por este valor. Deixe null para voltar aos valores de cada
    // uma. O adicional de penteado continua valendo à parte.
    flatPrice: 250,
    flatLabel: "valor de fim de ano",

    // a palavra que forma o fundo de letras da página de fim de ano
    patternWord: "merry christmas"
  },

  booking: {
    // "demo": calendário de demonstração, sem reserva real.
    // "whatsapp": o pedido é enviado pelo WhatsApp e confirmado pela Yasmim.
    // Para reserva com bloqueio de horário, é preciso integrar um backend (ver LEIA-ME.md).
    mode: "whatsapp",
    durationMinutes: 120,     // duração padrão de um atendimento
    bufferMinutes: 0,         // intervalo entre atendimentos
    slotStepMinutes: 120,     // de quanto em quanto tempo um horário pode começar (2 h = um atendimento depois do outro)
    openingTime: "12:00",
    closingTime: "21:30",
    startDate: "2026-12-14",  // a confirmar
    endDate: "2026-12-24",
    closedWeekdays: [],       // 0 = domingo, 6 = sábado
    blockedDates: [],         // ["2026-12-20"]

    // A agenda do ano seguinte. Segue os mesmos dias da semana, horários e
    // duração. Os feriados e as folgas da Yasmim entram em blockedDatesNext,
    // no mesmo formato ("2027-01-01").
    nextYear: {
      enabled: true,
      year: 2027,
      startDate: "2027-01-01",
      endDate: "2027-12-31",
      note: "A agenda de 2027 segue os mesmos dias e horários. Feriados e folgas ainda vão ser confirmados pela Yasmim."
    },
    blockedDatesNext: [],
    // Apenas para o modo demonstração: horários que aparecem como ocupados
    demoBookedSlots: {
      "2026-12-12": ["12:00", "18:00"],
      "2026-12-19": ["16:00"],
      "2026-12-23": ["14:00", "16:00"]
    }
  },

  payment: {
    depositRequired: true,
    depositAmount: null,        // valor do sinal, ex.: 100
    remainingPayment: "O restante é pago no dia do atendimento.",
    methods: [],                // ex.: ["Pix", "cartão de crédito", "débito"]
    reschedulingFee: null,      // ex.: 50
    policies: [
      {
        title: "Sinal",
        text: "O horário fica garantido com o pagamento de um sinal. O restante é pago no dia do atendimento."
      },
      {
        title: "Cancelamento",
        text: "Em caso de cancelamento pela cliente, o sinal não é devolvido."
      },
      {
        title: "Remarcação",
        text: "A remarcação depende da disponibilidade da agenda e pode ter uma taxa."
      }
    ]
  },

  about: {
    // Texto adaptado a partir do que a Yasmim conta sobre a trajetória dela.
    // Não é a mesma copy do vídeo. Confirmar com ela antes de publicar.
    pending: false,
    title: "Prazer, Yasmim",
    lead: "Maquiadora em São Paulo, à frente da YDisesare Studio.",
    paragraphs: [
      "Comecei a maquiar aos treze anos, por gosto. Em 2019 virou profissão.",
      "O que mudou de lá pra cá foi o olhar. Hoje eu parto do rosto de quem está na cadeira, não de um modelo pronto: pele leve, traço limpo e nada que você não reconheça no espelho."
    ],
    quote: "",
    sequence: [
      { src: "assets/img/m-yas-paleta-perfil", alt: "Yasmim de perfil, escolhendo as cores na paleta" },
      { src: "assets/img/m-yasmim-retrato", alt: "Retrato da Yasmim Disesare" },
      { src: "assets/img/m-yas-paleta", alt: "Yasmim com a paleta na mão, olhando para a câmera" }
    ]
  },

  /*
    Serviços do catálogo.
    price: número em reais, ou null para "sob consulta".
    status: "confirmado" ou "preliminar" (preliminar aparece marcado quando draft = true).
  */
  services: [
    {
      id: "pele-resistente",
      match: { ocasiao: ["casamento", "noite"], pele: ["marcada"], penteado: false },
      theme: "resistente",        // visual da página da técnica
      occasion: "Para festas longas, casamentos e eventos à noite.",
      name: "Pele Resistente",
      price: 270,
      description: "O foco desta produção é a pele. A preparação leva mais tempo, a cobertura é construída em camadas finas até uniformizar o tom e o acabamento é selado para se comportar melhor ao longo da noite. É o que a diferencia de uma maquiagem social comum, montada em menos etapas. O penteado não está incluso: pode ser somado como adicional no mesmo atendimento.",
      includes: ["Maquiagem completa"],
      // Texto da técnica e do processo criativo. Pedir para a Yasmim.
      technique: "",
      images: [
        { src: "assets/img/m-isa", cut: "", alt: "Isa, morena de cabelo liso, com pele marcada e esfumado escuro", model: "Isa" }
      ],
      extras: [{ id: "penteado", name: "Penteado", price: 150 }],
      status: "confirmado"
    },
    {
      id: "make-social-penteado",
      match: { ocasiao: ["jantar", "aniversario", "noite"], pele: ["marcada", "leve"], penteado: true },
      theme: "social",        // visual da página da técnica
      occasion: "Para jantares, aniversários e festas.",
      name: "Make Social + Penteado",
      price: 350,
      description: "Maquiagem e penteado no mesmo atendimento, pensados em conjunto. O penteado é definido a partir da maquiagem, do que você vai vestir e do tipo de festa, em vez de ser resolvido separado. O ganho é de tempo e de coerência entre as duas coisas. O penteado está incluso no valor.",
      includes: ["Maquiagem", "Penteado"],
      technique: "",
      images: [
        { src: "assets/img/m-yas-paleta-perfil", cut: "assets/img/c-yas-paleta-perfil", alt: "Yasmim de perfil, escolhendo as cores na paleta", model: "" }
      ],
      extras: [],
      status: "confirmado"
    },
    {
      id: "natural-make",
      match: { ocasiao: ["dia"], pele: ["leve"], penteado: false },
      theme: "natural",        // visual da página da técnica
      occasion: "Para o dia a dia, trabalho, almoço e ensaios.",
      name: "Natural Make",
      price: 150,
      description: "Maquiagem leve, que mantém a textura da pele à mostra. A cobertura entra só onde é necessária, as cores ficam próximas do tom natural e o acabamento é discreto. Realça os traços sem mudar o rosto. O penteado não está incluso: as ondas ou o penteado completo podem ser somados como adicional.",
      includes: ["Maquiagem natural"],
      technique: "",
      images: [
        { src: "assets/img/m-modelo-marrom", cut: "assets/img/c-modelo-marrom", alt: "Modelo com maquiagem natural, pele luminosa e cabelo liso", model: "" }
      ],
      extras: [
        { id: "ondas", name: "Ondas", price: 80 },
        { id: "penteado", name: "Penteado", price: 150 }
      ],
      status: "confirmado"
    },
    {
      id: "debutante-formatura",
      match: { ocasiao: ["formatura", "debutante"], pele: ["marcada"], penteado: false },
      theme: "debutante",        // visual da página da técnica
      occasion: "Para quinze anos, debutante e formatura.",
      name: "Debutante / Formatura",
      price: 380,
      description: "Produção definida a partir do vestido, do tema da festa e do estilo de quem vai usar, sem fórmula pronta. Entra preparação de pele e um acabamento pensado para fotografar bem, já que boa parte da noite vira registro. O penteado não está incluso: entra como adicional, a partir de R$ 150, de acordo com o que for combinado.",
      includes: ["Maquiagem completa"],
      technique: "",
      images: [
        { src: "assets/img/m-natural-branco", cut: "", alt: "Amanda, de blusa branca, com maquiagem de debutante", model: "Amanda" },
        { src: "assets/img/m-yas-fone", cut: "assets/img/c-yas-fone", alt: "Yasmim com maquiagem de debutante, batom vermelho e cabelo em ondas", model: "Yasmim" }
      ],
      extras: [{ id: "penteado", name: "Penteado", price: 150, from: true }],
      status: "confirmado"
    },
    {
      id: "make-lux",
      match: { ocasiao: ["noite", "aniversario"], pele: ["marcada"], penteado: false },
      theme: "lux",        // visual da página da técnica
      occasion: "Para festas e produções com o olhar em destaque.",
      name: "Make Lux",
      price: 200,
      description: "Produção construída em torno do desenho dos olhos: esfumado somado a delineado gatinho. O penteado não está incluso; as ondas podem ser somadas como adicional.",
      includes: ["Maquiagem com esfumado e delineado gatinho"],
      technique: "",
      images: [
        { src: "assets/img/m-looks-cacheado", cut: "assets/img/c-looks-cacheado", alt: "Modelo de cabelo cacheado com delineado e blush rosado", model: "" },
        { src: "assets/img/m-looks-loira", cut: "assets/img/c-looks-loira", alt: "Modelo de cabelo loiro e morena com sombra iluminada e ondas", model: "" },
        { src: "assets/img/m-ruiva", cut: "", alt: "Modelo ruiva com esfumado dourado, delineado gatinho e gloss", model: "" }
      ],
      extras: [{ id: "ondas", name: "Ondas", price: 80 }],
      status: "confirmado"
    }
  ],

  // O portfólio é montado a partir das fotos de cada serviço (campo images).
  // Para creditar a modelo, preencha "model" na foto.

  // Onde e como a Yasmim atende. Aparece no fim do site.
  service_area: {
    title: "Atendimento a domicílio",
    text: "Por enquanto, eu vou até você. Em São Paulo, onde você estiver se arrumando: em casa, no hotel, no lugar da festa.",
    short: "A domicílio em São Paulo",
    note: "A taxa de deslocamento é combinada no agendamento, conforme o bairro."
  }
};
