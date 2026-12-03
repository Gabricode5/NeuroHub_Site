// Configuration globale du site : navigation, coordonnées, liens externes.
// Le contenu éditorial des sections vit dans data/content.ts.

export interface NavLink {
  href: string;
  label: string;
  hiddenOnMobile?: boolean;
}

export const site = {
  title: 'Collège de la Neurodiversité',
  // Référencement (retour du 03/12/2026) : titre et description de l'accueil dans Google et
  // dans les aperçus de partage. Chaque page interne a sa description dans content.ts.
  homeTitle: 'Collège de la Neurodiversité · Collège-lycée inclusif pour les profils neuro-atypiques',
  description: 'Collège-lycée inclusif pour les jeunes de 10 à 18 ans, y compris les profils neuro-atypiques (TSA, TDAH, DYS). Ouverture prévue en septembre 2027.',
  // Image d'aperçu au partage (WhatsApp, Facebook, LinkedIn…), 1200 × 630.
  shareImage: '/images/apercu-partage.jpg',
  logoIconSrc: '/images/logo-icon.png',

  // N° RNA (répertoire national des associations) : source fiche projet officielle.
  legalLine: 'Collège de la neurodiversité · N° RNA : W912017337',

  // N° RNA seul, pour les données structurées (référencement).
  rna: 'W912017337',

  contactEmail: 'collegedelaneurodiversite@gmail.com',

  // Clé Web3Forms du formulaire de contact (retour du 30/11/2026) : à obtenir gratuitement
  // sur https://web3forms.com avec l'adresse contactEmail ; les messages arrivent dans
  // cette boîte. Cette clé peut être publique. Tant qu'elle est vide, le formulaire ouvre
  // la messagerie du visiteur (mailto).
  web3formsKey: '',

  // Widgets HelloAsso (retour du 30/11/2026) : adhésion (page association), dons (page
  // Nous soutenir), pré-inscription (page Pré-inscription, bouton de l'accueil).
  helloasso: {
    // Adhésion et dons : pages HelloAsso ouvertes par les cartes du site (retour du 01/12/2026).
    adhesion: 'https://www.helloasso.com/associations/college-de-la-neurodiversite/adhesions/adhesion-au-college-de-la-neurodiversite-2026-2027',
    dons: 'https://www.helloasso.com/associations/college-de-la-neurodiversite/formulaires/1',
    // Pré-inscription : formulaire intégré dans la page (widget).
    preinscription: 'https://www.helloasso.com/associations/college-de-la-neurodiversite/adhesions/pre-inscription-scolaire-2027-2028/widget'
  },

  nav: [
    { href: '/', label: 'Accueil' },
    { href: '/association', label: 'L’association' },
    { href: '/college', label: 'Le collège-lycée' }
  ] satisfies NavLink[],
  navCta: { href: '/soutenir', label: 'Nous soutenir' },
  // Bouton orange de l'en-tête vers la page Contact (retour du 05/11/2026).
  navContact: { href: '/contact', label: 'Nous contacter' }
};
