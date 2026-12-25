// Todo o conteúdo da página fica aqui. Para adaptar a outro cliente, troque este arquivo.
// Clínica, equipe e textos são fictícios: este é um projeto demonstrativo.

export const clinica = {
  nome: 'Aurora',
  complemento: 'odontologia',
  frase: 'Um cuidado mais leve começa com uma conversa.',
  // Número com DDI e DDD (ex.: '5511999999999'). Vazio = demonstração: o botão mostra a mensagem
  // pronta numa janela, sem link nem número (a Aurora é fictícia e não tem WhatsApp).
  whatsapp: '',
  mensagemWhatsapp: 'Olá! Gostaria de agendar uma avaliação na Aurora Odontologia.',
}

// Nos títulos, o trecho em "destaque" aparece em itálico verde.
export const textos = {
  titulo: 'Aurora Odontologia · Projeto demonstrativo',
  aviso: 'Projeto demonstrativo · clínica e equipe fictícias',
  hero: {
    chamada: 'Odontologia feita com calma',
    titulo: 'Seu sorriso merece',
    destaque: 'se sentir em casa.',
    texto: 'Um cuidado próximo e atencioso. Aqui, cada visita começa com uma boa conversa.',
    foto: 'Dentista conversando com uma paciente sorridente, sentada na cadeira do consultório',
  },
  sobre: {
    chamada: 'Um jeito mais leve de cuidar',
    titulo: 'Odontologia boa é aquela que',
    destaque: 'escuta primeiro.',
    texto:
      'A Aurora nasceu da ideia de que cuidar do sorriso também é cuidar de como você se sente. Por isso, cada plano começa entendendo sua rotina, suas dúvidas e o que é importante para você.',
  },
  servicos: {
    chamada: 'Como podemos ajudar',
    titulo: 'Cuidado completo,',
    destaque: 'do seu jeito.',
    texto: 'Conversamos sobre cada possibilidade e montamos juntos um plano que faça sentido para você.',
    observacao: 'Os tratamentos são definidos após avaliação profissional e variam de acordo com cada caso.',
  },
  equipe: {
    chamada: 'Gente que cuida de gente',
    titulo: 'Você não é só mais um',
    destaque: 'sorriso na agenda.',
    texto: 'Conheça quem vai estar ao seu lado em cada etapa do cuidado.',
    observacao: 'Equipe fictícia, representada por ilustrações. Em um projeto real, entram as fotos dos profissionais.',
  },
  duvidas: {
    chamada: 'Pode perguntar',
    titulo: 'Ficou com alguma',
    destaque: 'dúvida?',
    texto: 'Se a sua pergunta não estiver aqui, é só perguntar quando for agendar.',
  },
  agendamento: {
    chamada: 'Seu próximo passo',
    titulo: 'Vamos começar com',
    destaque: 'uma conversa?',
    texto: 'Sem compromisso. Conte o que você precisa e combinamos o melhor horário.',
    janela: 'Mensagem para agendar',
    semNumero: 'Projeto demonstrativo: a clínica é fictícia e não tem WhatsApp. Num site real, este botão abre a conversa com esta mensagem já escrita.',
  },
  rodape: ['Aurora Odontologia · Projeto demonstrativo', 'Conteúdo fictício, sem vínculo com clínica real.'],
}

export const menu = [
  { href: '#sobre', texto: 'A clínica' },
  { href: '#servicos', texto: 'Tratamentos' },
  { href: '#equipe', texto: 'Equipe' },
  { href: '#duvidas', texto: 'Dúvidas' },
]

export const valores = [
  'Conversa sem pressa',
  'Planos feitos em conjunto',
  'Cuidado no seu ritmo',
  'Acolhimento em cada visita',
]

export const servicos = [
  {
    icone: 'dente',
    titulo: 'Prevenção e rotina',
    texto: 'Acompanhamento, limpeza e orientações para manter o sorriso bem cuidado no dia a dia.',
  },
  {
    icone: 'sorriso',
    titulo: 'Estética do sorriso',
    texto: 'Opções para valorizar a harmonia do sorriso, com planejamento individual e conversa transparente.',
  },
  {
    icone: 'prancheta',
    titulo: 'Reabilitação oral',
    texto: 'Avaliação cuidadosa das suas necessidades para conversar sobre os caminhos possíveis.',
  },
  {
    icone: 'coracao',
    titulo: 'Urgências e avaliação',
    texto: 'Um primeiro olhar atento para entender o que está acontecendo e orientar os próximos passos.',
  },
]

export const equipe = [
  { nome: 'Marina Costa', area: 'Clínica geral', cor: 'verde' },
  { nome: 'Rafael Lima', area: 'Estética do sorriso', cor: 'lima' },
  { nome: 'Luiza Martins', area: 'Prevenção e cuidado', cor: 'areia' },
]

export const duvidas = [
  {
    pergunta: 'Como funciona a primeira consulta?',
    resposta:
      'É um momento para conversar, conhecer seu histórico e entender suas necessidades. Depois da avaliação, a equipe explica as possibilidades e combina com você os próximos passos.',
  },
  {
    pergunta: 'Preciso saber qual tratamento quero fazer?',
    resposta:
      'Não. Você pode chegar com dúvidas ou sem saber por onde começar. A avaliação ajuda a entender o que faz sentido para você.',
  },
  {
    pergunta: 'Como agendo um horário?',
    resposta:
      'Toque em "Agendar avaliação" e envie a mensagem pronta. O horário é combinado diretamente com a equipe.',
  },
  {
    pergunta: 'A clínica atende crianças?',
    resposta:
      'Conte no primeiro contato quem será atendido. A equipe orienta qual atendimento é mais adequado para cada idade.',
  },
]

export function linkWhatsapp() {
  const numero = clinica.whatsapp.replace(/\D/g, '') // aceita '+55 (11) 99999-9999'
  const texto = encodeURIComponent(clinica.mensagemWhatsapp)
  return `https://wa.me/${numero}?text=${texto}`
}
