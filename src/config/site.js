/**
 * ============================================================
 *  CONFIGURAÇÃO CENTRAL DO SITE — NILTON MEGA HAIR
 * ============================================================
 *  Edite este arquivo para trocar telefone, WhatsApp, Instagram,
 *  endereços e dados comerciais. Todas as páginas leem daqui.
 *
 *  Itens marcados com  [SUBSTITUIR]  são provisórios.
 * ============================================================
 */

export const site = {
  name: 'Nilton Mega Hair',
  tagline: 'Especialista em Extensão Capilar',
  // [SUBSTITUIR] domínio definitivo (usado em SEO / compartilhamento)
  url: 'https://niltonmegahair.pages.dev',

  // Número com DDI + DDD, só dígitos. Ex.: 5585988887777
  whatsapp: '558594228181',
  whatsappMessage:
    'Olá, Nilton! Vim pelo site e gostaria de agendar uma avaliação de Mega Hair.',
  courseMessage:
    'Olá, Nilton! Vim pelo site e tenho interesse nos cursos de Mega Hair.',

  // Telefone exibido no site
  phoneDisplay: '(85) 9422-8181',

  // [SUBSTITUIR] Perfil do Instagram (sem @)
  instagram: 'niltonmegahair',

  // Endereço do estúdio e horários
  locations: [
    {
      city: 'Fortaleza',
      state: 'CE',
      address: 'Rua José Vilar, 901',
      district: 'Aldeota',
      hours: 'Atendimento com hora marcada',
    },
  ],
}

export const whatsappLink = (message = site.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`

export const mapsLink = (l) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${l.address}, ${l.district}, ${l.city} - ${l.state}`,
  )}`

export const instagramLink = `https://instagram.com/${site.instagram}`

export const nav = [
  { label: 'Início', to: '/' },
  { label: 'Sobre', to: '/sobre' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Contato', to: '/servicos#contato' },
]
