// Dados centrais do cliente. Tudo marcado com [CONFIRMAR] depende do cliente.
export const site = {
  name: 'Baptista & Mateo Contabilidade',
  shortName: 'Baptista & Mateo',
  description:
    'Escritório de contabilidade em Guareí-SP, atendendo empresas de todo o Brasil. Assessoria ao MEI, abertura de empresas, departamento pessoal, imposto de renda e contabilidade consultiva. Atendimento direto pelo WhatsApp.',
  // Número principal (João Paulo): usado nos botões de WhatsApp
  phoneDisplay: '(11) 99433-4808',
  phoneE164: '+5511994334808',
  whatsapp: '5511994334808',
  instagram: 'https://www.instagram.com/baptistaemateo/',
  instagramHandle: '@baptistaemateo',
  address: {
    street: 'Praça Cel. Anibal Castanho, 326',
    district: 'Centro',
    city: 'Guareí',
    state: 'SP',
    zip: '18250-000',
  },
  geo: { lat: -23.372905, lng: -48.185026 },
  // Perfil da empresa no Google (nota e avaliações)
  googleUrl: 'https://share.google/hWZFwKprQqC1YYD37',
  mapsUrl:
    'https://www.google.com/maps/place/Baptista+%26+Mateo+Contabilidade/@-23.372905,-48.185026,17z/data=!4m6!3m5!1s0xa136e389266b45af:0x8cc797e3f39523c7!8m2!3d-23.372905!4d-48.185026!16s%2Fg%2F11trjtknzy',
  googleRating: '5,0',
  desde: '2023',
  razaoSocial: 'Baptista e Mateo Contabilidade LTDA',
  cnpj: '49.919.944/0001-56',
  crc: '2SP046550',
  partners: ['João Paulo Baptista', 'Feliphe Mateo'],
  // WhatsApp direto de cada sócio
  contatos: [
    { nome: 'João Paulo Baptista', display: '(11) 99433-4808', e164: '+5511994334808', whatsapp: '5511994334808' },
    { nome: 'Feliphe Mateo', display: '(15) 99709-0817', e164: '+5515997090817', whatsapp: '5515997090817' },
  ],
};

export const wa = (msg: string, numero: string = site.whatsapp) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(msg)}`;

// Mensagens pré-preenchidas por contexto
export const msgs = {
  geral: 'Olá! Vim pelo site e gostaria de falar com um contador.',
  hero: 'Olá! Vim pelo site e gostaria de falar com um contador sobre a minha empresa.',
  mei: 'Olá! Sou MEI e preciso de ajuda com a contabilidade.',
  abrir: 'Olá! Quero abrir uma empresa e gostaria de orientação.',
  irpf: 'Olá! Quero ajuda com a minha declaração de Imposto de Renda.',
  dp: 'Olá! Quero saber quanto custa contratar um funcionário.',
  consultiva: 'Olá! Quero entender como a contabilidade consultiva pode ajudar a minha empresa.',
  fiscal: 'Olá! Preciso de ajuda com impostos e com o Simples Nacional.',
  trocar: 'Olá! Já tenho contador e quero entender como funciona a troca.',
  faq: 'Olá! Tenho uma dúvida que não encontrei no site.',
  final: 'Olá! Vim pelo site e quero começar com a Baptista & Mateo.',
  flutuante: 'Olá! Vim pelo site e gostaria de falar com um contador.',
};
