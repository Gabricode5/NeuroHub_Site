export interface NavLink {
  href: string;
  label: string;
}

export const site = {
  title: 'Collège de la Neurodiversité',
  // Titre et description de l'accueil (Google, aperçus de partage).
  homeTitle: 'Collège de la Neurodiversité · Collège-lycée inclusif pour les profils neuro-atypiques',
  description: 'Collège-lycée inclusif pour les jeunes de 10 à 18 ans, y compris les profils neuro-atypiques (TSA, TDAH, DYS). Ouverture prévue en septembre 2027.',
  shareImage: '/images/apercu-partage.jpg', // 1200 × 630
  logoIconSrc: '/images/logo-icon.png',

  rna: 'W912017337',
  contactEmail: 'collegedelaneurodiversite@gmail.com',

  // Clé gratuite sur https://web3forms.com (avec contactEmail), publique sans risque.
  // Vide : le formulaire de contact passe par la messagerie du visiteur (mailto).
  web3formsKey: '',

  helloasso: {
    adhesion: 'https://www.helloasso.com/associations/college-de-la-neurodiversite/adhesions/adhesion-au-college-de-la-neurodiversite-2026-2027',
    dons: 'https://www.helloasso.com/associations/college-de-la-neurodiversite/formulaires/1',
    preinscription: 'https://www.helloasso.com/associations/college-de-la-neurodiversite/adhesions/pre-inscription-scolaire-2027-2028/widget'
  },

  nav: [
    { href: '/', label: 'Accueil' },
    { href: '/association', label: 'L’association' },
    { href: '/college', label: 'Le collège-lycée' }
  ] satisfies NavLink[],
  navCta: { href: '/soutenir', label: 'Nous soutenir' },
  navContact: { href: '/contact', label: 'Nous contacter' }
};
