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
  draft: true,

  brand: {
    name: "YDisesare Studio",
    artist: "Yasmim Disesare",
    location: "São Paulo",
    // Somente números, com DDI e DDD. Exemplo: "5511999999999"
    whatsapp: "5511937702907",
    // Endereço completo do perfil. Exemplo: "https://instagram.com/usuario"
    instagram: ""
  },

  seasonalCampaign: {
    enabled: true,
    title: "Festas de fim de ano",
    lead: "Confraternização, formatura, Natal. A agenda de dezembro vai até a véspera.",
    text: "Atendimentos até 24 de dezembro."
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
    // Texto tirado da fala da Yasmim no vídeo de apresentação. Confirmar com ela antes de publicar.
    pending: false,
    title: "Prazer, Yasmim",
    lead: "Maquiadora e fundadora da YDisesare Studio, em São Paulo.",
    paragraphs: [
      "Minha história com a maquiagem começou cedo, com 13 anos. Em 2019 eu tirei esse sonho do papel e dei os primeiros passos.",
      "De lá pra cá muita coisa mudou. Eu cresci, aprendi e evoluí, e hoje estou aqui começando uma fase nova.",
      "Na cadeira, o que eu faço é maquiagem que respeita o seu rosto. Nada de máscara, nada de padrão: pele viva, traço limpo e você se reconhecendo no espelho."
    ],
    quote: "Sejam muito bem-vindas a essa nova fase."
  },

  /*
    Serviços do catálogo.
    price: número em reais, ou null para "sob consulta".
    status: "confirmado" ou "preliminar" (preliminar aparece marcado quando draft = true).
  */
  services: [
    {
      id: "pele-resistente",
      theme: "resistente",        // visual da página da técnica
      tagline: "Resiste à noite inteira.",
      name: "Pele Resistente",
      price: 270,
      description: "Preparação e acabamento pensados para atravessar horas de festa, calor e flash sem perder o viço.",
      includes: ["Maquiagem completa"],
      // Texto da técnica e do processo criativo. Pedir para a Yasmim.
      technique: "",
      images: [
        { src: "assets/img/m-looks-vermelho", cut: "assets/img/c-looks-vermelho", alt: "Modelo com pele resistente, delineado gráfico marcado e roupa vermelha", model: "" },
        { src: "assets/img/m-yasmim-retrato", cut: "assets/img/c-yasmim-retrato", alt: "Yasmim Disesare com pele resistente e cabelo em ondas", model: "" }
      ],
      extras: [{ id: "penteado", name: "Penteado", price: 120 }],
      status: "confirmado"
    },
    {
      id: "make-social-penteado",
      theme: "social",        // visual da página da técnica
      tagline: "Sem correr de um canto para o outro.",
      name: "Make Social + Penteado",
      price: 350,
      description: "Maquiagem e cabelo resolvidos no mesmo horário. Você sai pronta de uma vez só.",
      includes: ["Maquiagem", "Penteado"],
      technique: "",
      images: [
        { src: "assets/img/m-yas-paleta", cut: "assets/img/c-yas-paleta", alt: "Yasmim com maquiagem social, batom vermelho e blush marcado, com a paleta na mão", model: "" },
        { src: "assets/img/m-yas-paleta-perfil", cut: "assets/img/c-yas-paleta-perfil", alt: "Yasmim de perfil, escolhendo as cores na paleta", model: "" }
      ],
      extras: [],
      status: "confirmado"
    },
    {
      id: "natural-make",
      theme: "natural",        // visual da página da técnica
      tagline: "Você, só que descansada.",
      name: "Natural Make",
      price: 150,
      description: "Pele uniforme, cor na medida e o olhar aberto. Para o almoço, a reunião ou o encontro.",
      includes: ["Maquiagem natural"],
      note: "O penteado é agendado à parte.",
      technique: "",
      images: [
        { src: "assets/img/m-modelo-marrom", cut: "assets/img/c-modelo-marrom", alt: "Modelo com maquiagem natural, pele luminosa e cabelo liso", model: "" }
      ],
      extras: [
        { id: "ondas", name: "Ondas", price: 80 },
        { id: "penteado", name: "Penteado", price: 120 }
      ],
      status: "confirmado"
    },
    {
      id: "debutante-formatura",
      theme: "debutante",        // visual da página da técnica
      tagline: "A noite que vira álbum.",
      name: "Debutante / Formatura",
      price: 380,
      description: "Produção pensada para fotografar bem e resistir à pista.",
      includes: ["Maquiagem completa"],
      technique: "",
      images: [
        { src: "assets/img/m-yas-fone", cut: "assets/img/c-yas-fone", alt: "Yasmim com maquiagem de festa, batom vermelho e cabelo em ondas, falando ao telefone", model: "" }
      ],
      extras: [],
      status: "preliminar"
    },
    {
      id: "make-lux",
      theme: "lux",        // visual da página da técnica
      tagline: "Tudo desenhado junto com você.",
      name: "Make Lux",
      price: null,
      description: "A produção completa, com maquiagem e penteado semipreso ou tranças.",
      includes: ["Maquiagem", "Penteado semipreso ou tranças"],
      technique: "",
      images: [
        { src: "assets/img/m-looks-cacheado", cut: "assets/img/c-looks-cacheado", alt: "Modelo de cabelo cacheado com delineado e blush rosado", model: "" },
        { src: "assets/img/m-natural-branco", cut: "assets/img/c-natural-branco", alt: "Modelo morena com maquiagem Lux e cabelo em ondas de babyliss", model: "" },
        { src: "assets/img/m-looks-loira", cut: "assets/img/c-looks-loira", alt: "Modelo de cabelo loiro e morena com sombra iluminada e ondas", model: "" }
      ],
      extras: [],
      status: "preliminar"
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
