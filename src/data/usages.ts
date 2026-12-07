import { visual, type Visual } from './images';
import type { UsageKey } from './products';
import type { FaqItem } from './faq';

export type Usage = {
  key: UsageKey;
  name: string;
  cardTitle: string;
  cardText: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  problemTitle: string;
  problem: string[];
  offerTitle: string;
  offer: string;
  arguments: string[];
  advice?: string;
  cta: string;
  image: Visual;
  products: string[];
  calculator?: 'cafe' | 'hotel';
  faq: FaqItem[];
  seoTitle: string;
  meta: string;
};

export const usages: Usage[] = [
  {
    key: 'cafes-restaurants',
    name: 'Cafés et restaurants',
    cardTitle: 'Cafés, coffee shops, restaurants',
    cardText: 'La salle du fond que personne ne choisit devient la place que tout le monde réclame.',
    eyebrow: 'Cafés · coffee shops · restaurants',
    h1: 'La salle du fond peut devenir la place que tout le monde *réclame*.',
    subtitle:
      'Fenêtres paysage, ciels vidéo et ambiances cocooning, posés en une matinée avant votre ouverture, à Nice, Cannes et Monaco.',
    problemTitle: 'Votre salle n’est pas trop petite. Elle est trop fermée.',
    problem: [
      'Samedi d’avril, terrasse pleine. « Il reste de la place en bas » : le client hésite, puis repart.',
      'Une salle qui ne se remplit qu’aux heures de pointe, c’est une saison entière de tables vides.',
    ],
    offerTitle: 'Une ouverture qui donne envie de rester',
    offer:
      'Une fenêtre aux ambiances lentes et chaleureuses : pluie douce sur une vitre en novembre, fin d’après-midi dorée en été, lumières tamisées pour les fêtes.',
    arguments: [
      'Rendu vu dans votre salle avant de signer',
      'À partir de 750 € HT posé, soit moins d’une centaine de tickets à 8 €',
      'Pose avant l’ouverture, sans fermer',
      'Une salle que vos clients ont envie de photographier',
    ],
    cta: 'Réserver une démonstration dans ma salle',
    image: visual('m03/ia-01-crepuscule.png', 'Grande fenêtre lumineuse aux couleurs du crépuscule dans une salle accueillante'),
    products: ['M01', 'M03', 'M09', 'M07'],
    calculator: 'cafe',
    faq: [
      {
        q: 'Les vidéos ne vont-elles pas gêner l’ambiance sonore ?',
        a: 'Les boucles vidéo sont silencieuses : elles ne concurrencent ni votre musique ni les conversations.',
      },
      {
        q: 'Peut-on changer d’ambiance selon la saison ?',
        a: 'Oui. Les visuels se changent et les ambiances vidéo peuvent évoluer avec l’heure et la saison. Les options disponibles sont précisées dans le devis.',
      },
    ],
    seoTitle: 'Fenêtre virtuelle pour café et restaurant | Luméa',
    meta: 'Transformez la salle du fond de votre café ou restaurant : fenêtres virtuelles et ambiances vidéo posées en une matinée à Nice, Cannes et Monaco.',
  },
  {
    key: 'hotels-spas',
    name: 'Hôtels et spas',
    cardTitle: 'Hôtels et spas',
    cardText: 'Des chambres sur cour et un spa en sous-sol qui deviennent des espaces qu’on photographie.',
    eyebrow: 'Hôtels · spas · résidences',
    h1: 'Vos chambres sur cour méritent mieux qu’un mur. Votre spa, un *ciel*.',
    subtitle: 'Plafonds ciel, fenêtres et ambiances vidéo, installés pendant la basse saison, chambre par chambre.',
    problemTitle: 'Des avis qui disent « sombre »',
    problem: [
      'Des chambres vendues moins cher, des demandes de changement à la réception, des avis qui parlent d’obscurité.',
      'Un spa qui paraît en sous-sol, parce qu’il l’est.',
    ],
    offerTitle: 'Une pièce signature, une ambiance par espace',
    offer:
      'Plafonds ciel en cabines, ambiances vidéo dans le spa, fenêtres dans les chambres sur cour, système optique de soleil pour une pièce d’exception.',
    arguments: [
      'Étude pièce par pièce, avec simulation',
      'Pose planifiée hors saison, chambre par chambre',
      'Fiches techniques fournies pour votre conformité',
      'Un interlocuteur local pour la maintenance',
    ],
    advice: 'Présentez les chambres équipées « avec ambiance lumineuse », jamais « avec vue » : vos clients apprécieront l’honnêteté.',
    cta: 'Planifier une étude avant la saison',
    image: visual('m06/ia-02-crepuscule.png', 'Cabine de spa sous un plafond circulaire au ciel lilas'),
    products: ['M06', 'M05', 'M02', 'M09', 'M10'],
    calculator: 'hotel',
    faq: [
      {
        q: 'Pouvez-vous intervenir chambre par chambre ?',
        a: 'Oui. La pose est planifiée hors saison et pièce par pièce, pour que l’hôtel reste ouvert pendant les travaux.',
      },
      {
        q: 'Les produits conviennent-ils aux établissements recevant du public ?',
        a: 'Nous sélectionnons les produits selon votre type d’établissement et vous transmettons leurs fiches techniques, y compris leur classement de réaction au feu. Le raccordement est réalisé par un électricien qualifié.',
      },
    ],
    seoTitle: 'Plafond ciel et fenêtre virtuelle pour hôtel et spa | Luméa',
    meta: 'Plafonds ciel, fenêtres virtuelles et ambiances vidéo pour chambres sur cour et spas en sous-sol, à Nice, Cannes et Monaco. Pose hors saison.',
  },
  {
    key: 'sante',
    name: 'Santé',
    cardTitle: 'Cabinets, cliniques, EHPAD',
    cardText: 'Un ciel au-dessus du fauteuil, une fenêtre en salle d’attente. Des lieux plus apaisants à vivre.',
    eyebrow: 'Cabinets médicaux et dentaires · cliniques · EHPAD',
    h1: 'Un ciel au-dessus du fauteuil. Une salle de soins qui *respire*.',
    subtitle:
      'Plafonds ciel et fenêtres virtuelles pour cabinets, cliniques et EHPAD. Ambiance et confort visuel, sans effet thérapeutique revendiqué.',
    problemTitle: 'Vingt minutes pour la trouver froide',
    problem: [
      'Vos patients passent vingt minutes dans votre salle de soins : assez pour la trouver froide.',
      'Vous, vous y passez neuf heures.',
    ],
    offerTitle: 'Une ouverture au-dessus du fauteuil',
    offer: 'Un plafond ciel au-dessus du fauteuil, une fenêtre en salle d’attente, une lumière claire et neutre pour les espaces de soin.',
    arguments: [
      'Alimentations sans scintillement, fiches techniques transmises',
      'Aucune promesse médicale, et nous le disons',
      'Pose en dehors des heures de consultation',
      'Entretien simple, compatible avec vos protocoles',
    ],
    cta: 'Voir le rendu dans ma salle de soins',
    image: visual('m06/ia-01-jour-blanc.png', 'Espace de soin sous un plafond circulaire à la lumière claire et neutre'),
    products: ['M04', 'M05', 'M06', 'M11'],
    faq: [
      {
        q: 'Est-ce un dispositif médical ?',
        a: 'Non. Nos panneaux décoratifs créent une ambiance et un confort visuel. Ils ne constituent pas un dispositif médical et nous ne revendiquons aucun effet thérapeutique.',
      },
      {
        q: 'Pouvez-vous poser en dehors des consultations ?',
        a: 'Oui. Nous intervenons avant l’ouverture du cabinet ou un jour de fermeture.',
      },
    ],
    seoTitle: 'Plafond ciel pour cabinet médical et dentaire | Luméa',
    meta: 'Plafonds ciel et fenêtres virtuelles pour cabinets, cliniques et EHPAD à Nice, Cannes et Monaco. Ambiance et confort visuel, sans promesse thérapeutique.',
  },
  {
    key: 'bureaux',
    name: 'Bureaux',
    cardTitle: 'Bureaux et entreprises',
    cardText: 'Le bureau que personne ne voulait devient celui que tout le monde réserve.',
    eyebrow: 'Bureaux · salles de réunion · espaces d’accueil',
    h1: 'Le bureau que personne ne voulait devient celui que tout le monde *réserve*.',
    subtitle: 'Fenêtres paysage et lumière qui suit la journée, pour les bureaux et salles de réunion sans fenêtre.',
    problemTitle: 'La pièce du dernier arrivé',
    problem: [
      'La pièce intérieure, attribuée au dernier arrivé. La salle de réunion où personne ne reste.',
      'Le candidat qui grimace pendant la visite des locaux.',
    ],
    offerTitle: 'Une fenêtre et une lumière qui suit la journée',
    offer: 'Des fenêtres paysage, un éclairage blanc dynamique et, près des vraies fenêtres, un capteur pour que la lumière suive le ciel.',
    arguments: [
      'Dossier chiffré prêt à présenter à votre direction',
      'Pose en dehors des horaires de bureau',
      'Formalités à Monaco prises en charge',
      'Démontable si vous déménagez',
    ],
    cta: 'Recevoir un dossier chiffré pour ma direction',
    image: visual('m07/ia-01-scene-epuree.png', 'Bureau épuré éclairé par un panneau de lumière blanche au plafond'),
    products: ['M01', 'M11', 'M07', 'M08', 'M12'],
    faq: [
      {
        q: 'Une fenêtre virtuelle remplace-t-elle une fenêtre au sens du Code du travail ?',
        a: 'Non. Le Code du travail demande que les locaux disposent autant que possible d’une lumière naturelle suffisante. Une fenêtre virtuelle améliore l’ambiance et le confort visuel d’une pièce, mais elle ne remplace pas juridiquement la lumière naturelle.',
      },
      {
        q: 'Et si nous déménageons ?',
        a: 'Les panneaux se démontent et vous suivent. Nous pouvons les réinstaller dans vos nouveaux locaux.',
      },
    ],
    seoTitle: 'Fenêtre virtuelle pour bureau sans fenêtre | Luméa',
    meta: 'Fenêtres virtuelles et lumière dynamique pour bureaux et salles de réunion sans fenêtre, à Nice, Cannes et Monaco. Dossier chiffré pour votre direction.',
  },
];

export const usageUrl = (u: Usage) => `/applications/${u.key}/`;
export const usageByKey = (key: string) => usages.find((u) => u.key === key)!;
