/**
 * Informations de l'entreprise — UN SEUL FICHIER À COMPLÉTER.
 * Toute valeur commençant par « [ » est affichée surlignée sur le site
 * pour qu'on la repère avant la mise en ligne.
 */
export const site = {
  name: 'Luméa',
  tagline: 'Plus d’espace, plus de lumière.',
  baseline: 'Fenêtres virtuelles, plafonds ciel et ambiances vidéo',
  zone: 'Nice · Cannes · Monaco',
  cities: ['Nice', 'Cannes', 'Monaco'],

  contact: {
    phone: '[Numéro de téléphone]',
    phoneHref: '', // ex. '+33400000000' — laisser vide tant que le numéro n’est pas connu
    email: '[adresse e-mail]',
    hours: 'Du lundi au vendredi, de 9 h à 18 h',
    address: '[Adresse de l’entreprise]',
  },

  /** Mentions légales (LCEN, art. 6 III) */
  legal: {
    companyName: '[Raison sociale]',
    legalForm: '[Forme juridique — ex. SAS]',
    capital: '[Capital social]',
    headOffice: '[Adresse du siège social]',
    registration: '[RCS Nice n° XXX XXX XXX]',
    siret: '[SIRET]',
    vat: '[N° de TVA intracommunautaire]',
    publicationDirector: '[Prénom Nom], [fonction]',
    founder: '[Prénom Nom]',
    insurance: '[Assureur RC professionnelle et zone couverte]',
    host: {
      name: '[Nom de l’hébergeur — ex. Netlify, Inc.]',
      address: '[Adresse de l’hébergeur]',
      phone: '[Téléphone ou formulaire de contact de l’hébergeur]',
    },
  },

  /**
   * Formulaire de contact.
   * - Hébergement Netlify : laisser `endpoint` vide, Netlify Forms capte la demande.
   * - Autre service (Formspree, Getform…) : renseigner l’URL fournie par le service.
   */
  form: {
    endpoint: '',
    provider: '[Prestataire de réception des formulaires — ex. Netlify, Inc.]',
  },

  /** Date affichée en bas des pages légales */
  legalUpdated: '6 décembre 2026',

  /** Prix indicatifs posés HT — à confirmer avec les fournisseurs */
  pricesConfirmed: false,
};

export const isPlaceholder = (value: string) => value.trim().startsWith('[');

export const ctas = {
  primary: { label: 'Réserver une démonstration', href: '/contact/' },
  simulation: { label: 'Recevoir une simulation sur photo', href: '/contact/?demande=simulation' },
};

export const formatPrice = (value: number) =>
  new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(value).replace(/ | /g, ' ') + ' €';
