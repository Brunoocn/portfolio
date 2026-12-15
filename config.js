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
    instagram: ""
  },

  seasonalCampaign: {
    enabled: true,
    title: "Festas de fim de ano",   // usado só na faixa do topo
    text: "Atendimentos até 24 de dezembro"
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
      theme: "resistente",        // visual da página da técnica
      occasion: "Para festas longas, casamentos e eventos à noite.",
      name: "Pele Resistente",
      price: 270,
      description: "O foco desta produção é a pele. A preparação leva mais tempo, a cobertura é construída em camadas finas até uniformizar o tom e o acabamento é selado para se comportar melhor ao longo da noite. É o que a diferencia de uma maquiagem social comum, montada em menos etapas.",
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
      occasion: "Para jantares, aniversários e festas.",
      name: "Make Social + Penteado",
      price: 350,
      description: "Maquiagem e penteado no mesmo atendimento, pensados em conjunto. O penteado é definido a partir da maquiagem, do que você vai vestir e do tipo de festa, em vez de ser resolvido separado. O ganho é de tempo e de coerência entre as duas coisas.",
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
      occasion: "Para o dia a dia, trabalho, almoço e ensaios.",
      name: "Natural Make",
      price: 150,
      description: "Maquiagem leve, que mantém a textura da pele à mostra. A cobertura entra só onde é necessária, as cores ficam próximas do tom natural e o acabamento é discreto. Realça os traços sem mudar o rosto.",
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
      occasion: "Para quinze anos, debutante e formatura.",
      name: "Debutante / Formatura",
      price: 380,
      description: "Produção definida a partir do vestido, do tema da festa e do estilo de quem vai usar, sem fórmula pronta. Entra preparação de pele e um acabamento pensado para fotografar bem, já que boa parte da noite vira registro.",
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
      occasion: "Para produções completas e personalizadas.",
      name: "Make Lux",
      price: null,
      description: "A produção mais elaborada do estúdio. Mais tempo em cada etapa: preparação de pele, desenho de olhos em mais camadas e acabamento trabalhado ponto a ponto, com penteado semipreso ou tranças. É para quem quer a produção inteira desenhada do começo ao fim.",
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
