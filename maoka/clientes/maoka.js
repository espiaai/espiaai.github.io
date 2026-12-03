// Dados do cliente para o app PIRC U.AI.
// Hoje: valores ilustrativos para demonstração. Na implantação, este arquivo passa a ser gerado
// automaticamente a partir da base do cliente (planilha/Drive) toda manhã.
window.PIRC_CLIENTE = {
  cliente: { nome: "MAOKA Cenografia", curto: "Maoka", socios: ["Miguel", "George"], frase: "O mês e a semana, prontos para a reunião de segunda." },
  // Paleta da Maoka (tirada do Instagram @maokacenografia): vermelho, creme e preto
  tema: {
    claro: { "vermelho": "#DD1515", "vermelho-escuro": "#A80F0F", "vermelho-suave": "#FBE7E5", "acento-app": "#DD1515",
             "grafite": "#141414", "texto-suave": "#3D3935", "texto-muted": "#6E675F", "fundo": "#FFFFFF",
             "areia": "#F0ECE6", "linha": "#DDD6CC", "grafite-fixo": "#141414", "vermelho-claro-fixo": "#FF5A50",
             "topo-fundo": "#141414", "topo-texto": "#F0ECE6" },
    escuro: { "vermelho": "#FF4A40", "vermelho-escuro": "#FF7A72", "vermelho-suave": "#3A1716", "acento-app": "#FF4A40",
              "grafite": "#F0ECE6", "texto-suave": "#D8D1C7", "texto-muted": "#A59E95", "fundo": "#121110",
              "areia": "#1F1D1B", "linha": "#3A3632", "grafite-fixo": "#000000", "vermelho-claro-fixo": "#FF5A50",
              "topo-fundo": "#000000", "topo-texto": "#F0ECE6" }
  },
  selo: '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#DD1515"/><circle cx="50" cy="50" r="36" fill="none" stroke="#F0ECE6" stroke-width="5"/><path d="M47 24h6l1.6 3.2L50 30l-4.6-2.8zM45.5 30.5 50 33l4.5-2.5L70 74H59L50 46l-9 28H30z" fill="#F0ECE6"/></svg>',
  ilustrativo: true,
  referencia: "2026-11-30",          // "hoje" para os cálculos de prazo
  atualizadoEm: "segunda, 30/11 · 08:30",

  caixa: {
    hoje: 48200,
    // saldo previsto no fim de cada semana (8 semanas)
    semanas: [
      { inicio: "30/11", entra: 31000, sai: 21500 },
      { inicio: "07/12", entra: 12500, sai: 18900 },
      { inicio: "14/12", entra: 26000, sai: 24300 },
      { inicio: "21/12", entra: 18000, sai: 9300 },
      { inicio: "28/12", entra: 9000, sai: 22600 },
      { inicio: "04/01", entra: 34000, sai: 19800 },
      { inicio: "11/01", entra: 15000, sai: 17200 },
      { inicio: "18/01", entra: 22000, sai: 16400 }
    ]
  },

  aPagar: [
    { fornecedor: "Madeireira Central", projeto: "Projeto C", valor: 6800, vence: "2026-12-02", status: "aprovar" },
    { fornecedor: "Impressão Grande Formato", projeto: "Projeto F", valor: 3900, vence: "2026-12-02", status: "aprovar" },
    { fornecedor: "Freela montagem (equipe 3)", projeto: "Projeto C", valor: 3200, vence: "2026-12-03", status: "aprovar" },
    { fornecedor: "Locação de iluminação", projeto: "Projeto H", valor: 2450, vence: "2026-12-03", status: "aprovar" },
    { fornecedor: "Transporte e frete", projeto: "Projeto F", valor: 1600, vence: "2026-12-04", status: "agendado" },
    { fornecedor: "Tintas e acabamento", projeto: "Projeto K", valor: 1250, vence: "2026-12-04", status: "agendado" },
    { fornecedor: "Serralheria", projeto: "Projeto H", valor: 1100, vence: "2026-12-05", status: "agendado" },
    { fornecedor: "Aluguel do galpão (parcela)", projeto: "Estrutura", valor: 800, vence: "2026-12-05", status: "agendado" },
    { fornecedor: "Software e assinaturas", projeto: "Estrutura", valor: 400, vence: "2026-12-05", status: "agendado" }
  ],

  aReceber: [
    { cliente: "Cliente Premiação 1", projeto: "Projeto A", valor: 18000, vence: "2026-11-27", status: "pago" },
    { cliente: "Cliente Corporativo 2", projeto: "Projeto D", valor: 14000, vence: "2026-11-24", status: "atrasado" },
    { cliente: "Cliente Entretenimento 3", projeto: "Projeto B", valor: 12000, vence: "2026-12-04", status: "lembrete" },
    { cliente: "Cliente Comercial 4", projeto: "Projeto G", valor: 8000, vence: "2026-12-10", status: "lembrete" }
  ],

  // horasPrev = orçadas; horasUsadas = até agora; horasSemana = registradas nesta semana
  projetos: [
    { nome: "Projeto A", tipo: "Premiações", fase: "Desmontagem", valor: 72000, custo: 47500, horasPrev: 420, horasUsadas: 395, horasSemana: 18, entrega: "2026-12-01" },
    { nome: "Projeto B", tipo: "Entretenimento", fase: "Montagem", valor: 58000, custo: 41800, horasPrev: 360, horasUsadas: 290, horasSemana: 34, entrega: "2026-12-08" },
    { nome: "Projeto C", tipo: "Premiações", fase: "Montagem", valor: 64000, custo: 49900, horasPrev: 400, horasUsadas: 360, horasSemana: 42, entrega: "2026-12-14" },
    { nome: "Projeto D", tipo: "Corporativo", fase: "Entregue", valor: 41000, custo: 27100, horasPrev: 240, horasUsadas: 228, horasSemana: 0, entrega: "2026-11-20" },
    { nome: "Projeto E", tipo: "Comercial", fase: "Produção", valor: 26000, custo: 15600, horasPrev: 160, horasUsadas: 92, horasSemana: 16, entrega: "2026-12-12" },
    { nome: "Projeto F", tipo: "Entretenimento", fase: "Produção", valor: 47000, custo: 33400, horasPrev: 300, horasUsadas: 176, horasSemana: 28, entrega: "2026-12-18" },
    { nome: "Projeto G", tipo: "Comercial", fase: "Montagem", valor: 22000, custo: 14300, horasPrev: 130, horasUsadas: 104, horasSemana: 14, entrega: "2026-12-05" },
    { nome: "Projeto H", tipo: "Corporativo", fase: "Produção", valor: 38000, custo: 24700, horasPrev: 220, horasUsadas: 120, horasSemana: 22, entrega: "2026-12-16" },
    { nome: "Projeto I", tipo: "Premiações", fase: "Projeto", valor: 55000, custo: 34100, horasPrev: 340, horasUsadas: 60, horasSemana: 12, entrega: "2027-01-22" },
    { nome: "Projeto J", tipo: "Corporativo", fase: "Projeto", valor: 19000, custo: 11800, horasPrev: 110, horasUsadas: 24, horasSemana: 8, entrega: "2027-01-15" },
    { nome: "Projeto K", tipo: "Comercial", fase: "Produção", valor: 31000, custo: 20800, horasPrev: 190, horasUsadas: 150, horasSemana: 20, entrega: "2026-12-11" },
    { nome: "Projeto L", tipo: "Entretenimento", fase: "Projeto", valor: 44000, custo: 30400, horasPrev: 280, horasUsadas: 40, horasSemana: 10, entrega: "2027-02-05" },
    { nome: "Projeto M", tipo: "Corporativo", fase: "Montagem", valor: 17000, custo: 10900, horasPrev: 100, horasUsadas: 86, horasSemana: 12, entrega: "2026-12-04" },
    { nome: "Projeto N", tipo: "Comercial", fase: "Projeto", valor: 12000, custo: 7400, horasPrev: 70, horasUsadas: 12, horasSemana: 6, entrega: "2027-01-10" },
    { nome: "Projeto O", tipo: "Premiações", fase: "Produção", valor: 49000, custo: 35800, horasPrev: 310, horasUsadas: 214, horasSemana: 24, entrega: "2026-12-19" },
    { nome: "Projeto P", tipo: "Entretenimento", fase: "Projeto", valor: 36000, custo: 24100, horasPrev: 230, horasUsadas: 30, horasSemana: 8, entrega: "2027-02-12" },
    { nome: "Projeto Q", tipo: "Corporativo", fase: "Produção", valor: 24000, custo: 15100, horasPrev: 150, horasUsadas: 70, horasSemana: 10, entrega: "2026-12-20" },
    { nome: "Projeto R", tipo: "Comercial", fase: "Projeto", valor: 15000, custo: 9300, horasPrev: 90, horasUsadas: 18, horasSemana: 6, entrega: "2027-01-08" },
    { nome: "Projeto S", tipo: "Corporativo", fase: "Projeto", valor: 21000, custo: 13200, horasPrev: 130, horasUsadas: 10, horasSemana: 4, entrega: "2027-01-29" },
    { nome: "Projeto T", tipo: "Entretenimento", fase: "Produção", valor: 29000, custo: 21300, horasPrev: 190, horasUsadas: 132, horasSemana: 14, entrega: "2026-12-15" },
    { nome: "Projeto U", tipo: "Premiações", fase: "Projeto", valor: 61000, custo: 37800, horasPrev: 370, horasUsadas: 22, horasSemana: 6, entrega: "2027-03-02" },
    { nome: "Projeto V", tipo: "Comercial", fase: "Montagem", valor: 18000, custo: 12100, horasPrev: 110, horasUsadas: 101, horasSemana: 10, entrega: "2026-12-03" },
    { nome: "Projeto W", tipo: "Corporativo", fase: "Produção", valor: 27000, custo: 17600, horasPrev: 170, horasUsadas: 84, horasSemana: 12, entrega: "2026-12-17" },
    { nome: "Projeto X", tipo: "Entretenimento", fase: "Projeto", valor: 33000, custo: 22000, horasPrev: 210, horasUsadas: 14, horasSemana: 6, entrega: "2027-02-20" }
  ],

  // Histórico mês a mês (alimenta o filtro de tempo). porTipo: [faturado, custo, nº de projetos]
  mesAtual: "2026-11",
  meses: [
    {"mes": "2024-11", "fat": 301700, "custo": 202700, "horas": 1575, "enviadas": 9, "fechadas": 7, "porTipo": {"Premiações": [96800, 60800, 3], "Entretenimento": [86800, 61700, 3], "Corporativo": [76500, 51800, 2], "Comercial": [41600, 28400, 1]}},
    {"mes": "2024-12", "fat": 309600, "custo": 207400, "horas": 1659, "enviadas": 10, "fechadas": 8, "porTipo": {"Premiações": [112600, 71400, 3], "Entretenimento": [90100, 66300, 2], "Corporativo": [65600, 43900, 2], "Comercial": [41300, 25800, 1]}},
    {"mes": "2025-01", "fat": 154400, "custo": 103300, "horas": 828, "enviadas": 5, "fechadas": 4, "porTipo": {"Premiações": [46100, 31100, 1], "Entretenimento": [44400, 31300, 1], "Corporativo": [38400, 24700, 1], "Comercial": [25500, 16200, 1]}},
    {"mes": "2025-02", "fat": 171700, "custo": 111200, "horas": 947, "enviadas": 6, "fechadas": 5, "porTipo": {"Premiações": [55600, 33400, 2], "Entretenimento": [46000, 31300, 1], "Corporativo": [41800, 28300, 1], "Comercial": [28300, 18200, 1]}},
    {"mes": "2025-03", "fat": 219400, "custo": 141500, "horas": 1165, "enviadas": 6, "fechadas": 5, "porTipo": {"Premiações": [72000, 44100, 2], "Entretenimento": [57500, 39500, 2], "Corporativo": [54600, 34300, 1], "Comercial": [35300, 23600, 1]}},
    {"mes": "2025-04", "fat": 211900, "custo": 143500, "horas": 1102, "enviadas": 7, "fechadas": 6, "porTipo": {"Premiações": [66400, 44800, 2], "Entretenimento": [53000, 38200, 1], "Corporativo": [58900, 39700, 2], "Comercial": [33600, 20800, 1]}},
    {"mes": "2025-05", "fat": 243200, "custo": 157100, "horas": 1305, "enviadas": 9, "fechadas": 7, "porTipo": {"Premiações": [93200, 56200, 3], "Entretenimento": [59900, 43200, 2], "Corporativo": [58700, 37100, 2], "Comercial": [31400, 20600, 1]}},
    {"mes": "2025-06", "fat": 275700, "custo": 178700, "horas": 1563, "enviadas": 8, "fechadas": 6, "porTipo": {"Premiações": [92600, 58000, 3], "Entretenimento": [79500, 53900, 2], "Corporativo": [68800, 44600, 2], "Comercial": [34800, 22200, 1]}},
    {"mes": "2025-07", "fat": 218500, "custo": 146600, "horas": 1231, "enviadas": 8, "fechadas": 7, "porTipo": {"Premiações": [68600, 46600, 2], "Entretenimento": [55400, 39400, 2], "Corporativo": [62200, 39200, 2], "Comercial": [32300, 21400, 1]}},
    {"mes": "2025-08", "fat": 244400, "custo": 167900, "horas": 1392, "enviadas": 8, "fechadas": 7, "porTipo": {"Premiações": [85900, 57800, 3], "Entretenimento": [65300, 46900, 2], "Corporativo": [54800, 37200, 1], "Comercial": [38400, 26000, 1]}},
    {"mes": "2025-09", "fat": 294700, "custo": 193000, "horas": 1542, "enviadas": 10, "fechadas": 8, "porTipo": {"Premiações": [103300, 68100, 3], "Entretenimento": [69700, 47300, 2], "Corporativo": [74600, 48800, 2], "Comercial": [47100, 28800, 1]}},
    {"mes": "2025-10", "fat": 294200, "custo": 190600, "horas": 1614, "enviadas": 9, "fechadas": 7, "porTipo": {"Premiações": [100800, 65700, 3], "Entretenimento": [68400, 49100, 2], "Corporativo": [74900, 45200, 2], "Comercial": [50100, 30600, 1]}},
    {"mes": "2025-11", "fat": 324900, "custo": 214700, "horas": 1760, "enviadas": 9, "fechadas": 7, "porTipo": {"Premiações": [97000, 61100, 2], "Entretenimento": [93200, 65400, 2], "Corporativo": [81900, 55100, 2], "Comercial": [52800, 33100, 1]}},
    {"mes": "2025-12", "fat": 286500, "custo": 182300, "horas": 1496, "enviadas": 11, "fechadas": 9, "porTipo": {"Premiações": [104400, 62900, 3], "Entretenimento": [73800, 49000, 2], "Corporativo": [60900, 40800, 2], "Comercial": [47400, 29600, 1]}},
    {"mes": "2026-01", "fat": 193900, "custo": 135600, "horas": 1072, "enviadas": 6, "fechadas": 6, "porTipo": {"Premiações": [61400, 43000, 2], "Entretenimento": [54900, 39400, 1], "Corporativo": [48300, 32600, 1], "Comercial": [29300, 20600, 1]}},
    {"mes": "2026-02", "fat": 195000, "custo": 136200, "horas": 1112, "enviadas": 6, "fechadas": 6, "porTipo": {"Premiações": [64100, 44800, 2], "Entretenimento": [49900, 36600, 1], "Corporativo": [52000, 35200, 1], "Comercial": [29000, 19600, 1]}},
    {"mes": "2026-03", "fat": 241300, "custo": 167600, "horas": 1337, "enviadas": 8, "fechadas": 7, "porTipo": {"Premiações": [86600, 60300, 2], "Entretenimento": [67400, 48900, 2], "Corporativo": [56400, 37500, 1], "Comercial": [30900, 20900, 1]}},
    {"mes": "2026-04", "fat": 284300, "custo": 190900, "horas": 1477, "enviadas": 9, "fechadas": 8, "porTipo": {"Premiações": [99400, 63300, 3], "Entretenimento": [75700, 55200, 2], "Corporativo": [68800, 46400, 2], "Comercial": [40400, 26000, 1]}},
    {"mes": "2026-05", "fat": 297200, "custo": 201800, "horas": 1570, "enviadas": 9, "fechadas": 8, "porTipo": {"Premiações": [113500, 73000, 3], "Entretenimento": [70500, 51800, 2], "Corporativo": [65200, 45900, 2], "Comercial": [48000, 31100, 1]}},
    {"mes": "2026-06", "fat": 341800, "custo": 240300, "horas": 1885, "enviadas": 10, "fechadas": 9, "porTipo": {"Premiações": [124500, 86200, 3], "Entretenimento": [84100, 61500, 2], "Corporativo": [84800, 59100, 2], "Comercial": [48400, 33500, 1]}},
    {"mes": "2026-07", "fat": 285600, "custo": 198900, "horas": 1499, "enviadas": 8, "fechadas": 7, "porTipo": {"Premiações": [93400, 66200, 3], "Entretenimento": [78300, 57100, 2], "Corporativo": [76900, 49700, 2], "Comercial": [37000, 25900, 1]}},
    {"mes": "2026-08", "fat": 306300, "custo": 207500, "horas": 1581, "enviadas": 9, "fechadas": 8, "porTipo": {"Premiações": [112900, 72800, 3], "Entretenimento": [71400, 49700, 2], "Corporativo": [75200, 52900, 2], "Comercial": [46800, 32100, 1]}},
    {"mes": "2026-09", "fat": 325400, "custo": 230900, "horas": 1826, "enviadas": 9, "fechadas": 8, "porTipo": {"Premiações": [115000, 81000, 3], "Entretenimento": [81400, 60500, 2], "Corporativo": [82800, 57000, 2], "Comercial": [46200, 32400, 1]}},
    {"mes": "2026-10", "fat": 333500, "custo": 231000, "horas": 1808, "enviadas": 12, "fechadas": 12, "porTipo": {"Premiações": [111700, 72500, 3], "Entretenimento": [94200, 71200, 3], "Corporativo": [71600, 49400, 2], "Comercial": [56000, 37900, 2]}},
    {"mes": "2026-11", "fat": 406100, "custo": 279700, "horas": 2232, "enviadas": 10, "fechadas": 9, "porTipo": {"Premiações": [131500, 88200, 3], "Entretenimento": [103200, 75300, 3], "Corporativo": [108500, 74100, 3], "Comercial": [62900, 42100, 2]}}
  ],

  modulos: ["Financeiro", "Projetos", "Comercial"],

  comercial: {
    etapas: ["Novo contato", "Briefing", "Proposta enviada", "Negociação"],
    propostas: [
      { cliente: "Agência de eventos 1", tipo: "Premiações", valor: 42000, etapa: "Negociação", proximo: "Ajustar prazo de montagem", data: "2026-12-02" },
      { cliente: "Marca de bebidas", tipo: "Comercial", valor: 18000, etapa: "Negociação", proximo: "Ligar para fechar", data: "2026-12-01" },
      { cliente: "Produtora de TV", tipo: "Entretenimento", valor: 28000, etapa: "Proposta enviada", proximo: "Follow-up D+7", data: "2026-12-03" },
      { cliente: "Banco (evento interno)", tipo: "Corporativo", valor: 16000, etapa: "Proposta enviada", proximo: "Follow-up D+14", data: "2026-12-07" },
      { cliente: "Festival de música", tipo: "Entretenimento", valor: 21000, etapa: "Proposta enviada", proximo: "Enviar revisão", data: "2026-11-28" },
      { cliente: "Shopping (Natal)", tipo: "Comercial", valor: 9000, etapa: "Proposta enviada", proximo: "Follow-up D+7", data: "2026-12-04" },
      { cliente: "Associação médica", tipo: "Corporativo", valor: 12000, etapa: "Briefing", proximo: "Visita técnica", data: "2026-12-02" },
      { cliente: "Prêmio regional", tipo: "Premiações", valor: 8000, etapa: "Briefing", proximo: "Mandar proposta", data: "2026-12-01" },
      { cliente: "Loja conceito", tipo: "Comercial", valor: 5000, etapa: "Briefing", proximo: "Fechar escopo", data: "2026-12-05" },
      { cliente: "Indicação do Projeto A", tipo: "Premiações", valor: 4000, etapa: "Novo contato", proximo: "Primeira conversa", data: "2026-12-01" },
      { cliente: "Contato pelo Instagram", tipo: "Corporativo", valor: 2000, etapa: "Novo contato", proximo: "Primeira conversa", data: "2026-12-02" }
    ],
    ano: { enviadas: 96, fechadas: 88 }
  }
};
