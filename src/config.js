// Configuration centralisée de la vitrine SunuXarala
// Modifie simplement ce fichier pour ajouter, modifier ou réorganiser les applis et liens.

export const WHATSAPP_NUMBER = '221763999833'

export const BRAND = {
  handle: '@SunuXarala',
  name: 'SunuXarala',
  slogan: 'Astuces informatiques — Apprends. Construis. Innove.',
  tagline:
    'Des outils simples, rapides et gratuits pour réussir ses études, et des solutions Pro pour gérer son business.',
  copyright: '© 2026 SunuXarala — Dakar, Sénégal',
}

export const WHATSAPP_DEFAULT_MESSAGE =
  "Bonjour SunuXarala, je viens de votre page vitrine et j'aimerais en savoir plus sur vos applis."

export function buildWhatsAppUrl(message = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const apps = {
  free: [
    {
      id: 'focusal',
      name: 'Focusal',
      badge: 'Gratuit',
      icon: 'target',
      description:
        'Mode Focus immersif, suivi des TD & habitudes quotidiennes, système de Rangs (E à S+) et calcul des moyennes UE/EC.',
      url: 'https://focusal.vercel.app',
      ctaLabel: "Ouvrir l'appli",
    },
    {
      id: 'sama-budget',
      name: 'SamaBudget',
      badge: 'Gratuit',
      icon: 'wallet',
      description:
        "Suivi simple de son budget, dépenses quotidiennes et objectifs d'épargne sans prise de tête.",
      url: 'https://sama-budget.vercel.app',
      ctaLabel: "Ouvrir l'appli",
    },
  ],
  pro: [
    {
      id: 'carnet-de-caisse',
      name: 'Carnet de Caisse',
      badge: 'Pro',
      icon: 'store',
      description:
        'Gestion rapide des ventes, entrées/sorties et bilan journalier pour boutiques et commerçants.',
      ctaLabel: 'Demander un accès sur WhatsApp',
      whatsappMessage:
        "Bonjour SunuXarala, je souhaite demander un accès à l'application Pro « Carnet de Caisse ».",
    },
    {
      id: 'carnet-d-atelier',
      name: "Carnet d'Atelier",
      badge: 'Pro',
      icon: 'scissors',
      description:
        'Suivi des commandes, clients, acomptes et livraisons pour artisans, couturiers et ateliers.',
      ctaLabel: 'Demander un accès sur WhatsApp',
      whatsappMessage:
        "Bonjour SunuXarala, je souhaite demander un accès à l'application Pro « Carnet d'Atelier ».",
    },
  ],
}

export const socials = [
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@SunuXarala',
    url: 'https://www.tiktok.com/@SunuXarala',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@SunuXarala',
    url: 'https://www.youtube.com/@SunuXarala',
  },
]
