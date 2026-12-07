import { visual, type Visual } from './images';

export type CategoryKey = 'fenetres' | 'plafonds';
export type UsageKey = 'cafes-restaurants' | 'hotels-spas' | 'sante' | 'bureaux';

export type Product = {
  code: string;
  slug: string;
  category: CategoryKey;
  /** Sous-famille pour les filtres du catalogue */
  family: 'mur' | 'plafond' | 'lumiere' | 'video' | 'optique';
  name: string;
  type: string;
  tagline: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  description: string;
  installation: string;
  dimensions: string;
  highlights: string[];
  /** Prix indicatif posé HT « à partir de » ; null = sur devis / sur étude */
  priceFrom: number | null;
  priceLabel?: string;
  status: { label: string; tone: 'ok' | 'study' | 'concept' };
  usages: UsageKey[];
  images: Visual[];
};

export const categories: Record<
  CategoryKey,
  { name: string; path: string; short: string; h1: string; intro: string; seoTitle: string; meta: string }
> = {
  fenetres: {
    name: 'Fenêtres lumineuses',
    short: 'Fenêtres',
    path: '/fenetres-lumineuses/',
    h1: 'Des fenêtres qui *ouvrent* la pièce',
    intro:
      'Sur un mur aveugle, une fenêtre virtuelle LED installe un cadre, un ciel ou un paysage, et une lumière diffuse qui éclaire la pièce comme une ouverture. Nous choisissons avec vous le format, le visuel et la pose.',
    seoTitle: 'Fenêtres virtuelles LED murales | Luméa — Nice, Cannes, Monaco',
    meta: 'Fenêtres virtuelles LED murales : formats standard, sur mesure et panoramiques, posées clé en main à Nice, Cannes et Monaco. Rendu vu chez vous avant de signer.',
  },
  plafonds: {
    name: 'Plafonds lumineux',
    short: 'Plafonds',
    path: '/plafonds-lumineux/',
    h1: 'Des plafonds qui *respirent*',
    intro:
      'Au plafond, la lumière se diffuse sans éblouir. Panneaux de ciel carrés, rectangulaires ou circulaires, ciel vidéo, lumière qui suit la journée ou système optique architectural : chaque solution est étudiée selon votre plafond.',
    seoTitle: 'Plafonds lumineux et panneaux LED ciel | Luméa — Nice, Cannes, Monaco',
    meta: 'Panneaux LED de plafond avec ciel, ciel vidéo, lumière dynamique et systèmes optiques : étude, pose et mise en service à Nice, Cannes et Monaco.',
  },
};

export const products: Product[] = [
  {
    code: 'M01',
    slug: 'fenetre-virtuelle-murale',
    category: 'fenetres',
    family: 'mur',
    name: 'Fenêtre virtuelle murale',
    type: 'Murale · paysage fixe',
    tagline: 'L’ouverture la plus simple : un paysage lumineux, encadré comme une vraie fenêtre.',
    h1: 'Fenêtre virtuelle LED murale avec paysage personnalisable',
    seoTitle: 'Fenêtre virtuelle LED murale avec paysage | Luméa',
    metaDescription:
      'Découvrez une fenêtre virtuelle LED murale avec paysage personnalisable. Étude du format, du mur et de la pose pour votre espace professionnel.',
    description:
      'Une fenêtre lumineuse murale, avec son cadre et son paysage, qui crée une impression d’ouverture dans une pièce aveugle. Le format, le visuel, la finition et la pose sont étudiés selon votre mur et le matériel retenu.',
    installation: 'Panneau en saillie ou cadre mural, selon le système et le support.',
    dimensions:
      'Formats courants de 60 × 120 cm à 120 × 180 cm selon la gamme. Référence, orientation et cote hors-tout confirmées par écrit au devis.',
    highlights: [
      'Visuel personnalisable : ciel, mer, jardin',
      'Repère : de 60 × 120 à 120 × 180 cm',
      'Pose murale légère et démontable',
      'Rendu vu dans votre pièce avant de signer',
    ],
    priceFrom: 750,
    status: { label: 'Modèle documenté', tone: 'ok' },
    usages: ['cafes-restaurants', 'bureaux', 'sante'],
    images: [
      visual('m01/ia-01-jour-clair.png', 'Fenêtre virtuelle murale au ciel bleu dans un salon clair', 'Jour clair'),
      visual('m01/ia-02-crepuscule.png', 'Fenêtre virtuelle murale aux teintes de crépuscule dans une chambre', 'Crépuscule'),
    ],
  },
  {
    code: 'M02',
    slug: 'fenetre-integree-au-mur',
    category: 'fenetres',
    family: 'mur',
    name: 'Fenêtre intégrée au mur',
    type: 'Murale · intégration affleurante sur étude',
    tagline: 'Une fenêtre lumineuse qui se fond dans la paroi, pour une ouverture sans relief.',
    h1: 'Fenêtre virtuelle intégrée au mur : étude sur mesure',
    seoTitle: 'Fenêtre LED intégrée au mur : étude sur mesure | Luméa',
    metaDescription:
      'Luméa étudie une fenêtre LED affleurante selon votre mur et vos contraintes. Intégration, profondeur, alimentation et pose confirmées avec le fabricant.',
    description:
      'Une fenêtre lumineuse intégrée dans la paroi, avec un cadre et un effet d’ouverture crédible. La profondeur, la structure, la ventilation, l’alimentation et l’accès maintenance sont validés avec le fabricant avant toute offre.',
    installation:
      'Intégration dans la paroi après étude de la profondeur, de la structure, de la ventilation, de l’alimentation et de la maintenance.',
    dimensions:
      'Pas de format standard : dimensions, profondeur et réservation sont définies après étude de votre paroi.',
    highlights: [
      'Intégration affleurante dans la paroi',
      'Profondeur et ventilation étudiées',
      'Accès maintenance prévu dès la conception',
      'Format défini sur mesure',
    ],
    priceFrom: null,
    priceLabel: 'Sur étude',
    status: { label: 'Projet sur étude', tone: 'study' },
    usages: ['hotels-spas', 'bureaux'],
    images: [
      visual('m02/ia-02-aube-bleutee.png', 'Fenêtre lumineuse intégrée au mur d’une chambre, lumière d’aube bleutée', 'Aube bleutée'),
      visual('m02/ia-01-aube-chaude.png', 'Fenêtre lumineuse intégrée au mur, lumière d’aube chaude', 'Aube chaude'),
    ],
  },
  {
    code: 'M03',
    slug: 'fenetre-panoramique-grand-format',
    category: 'fenetres',
    family: 'mur',
    name: 'Fenêtre panoramique',
    type: 'Murale · grand format',
    tagline: 'Un grand paysage lumineux pour les halls, les spas et les salles de réunion.',
    h1: 'Fenêtre virtuelle LED grand format sur mesure',
    seoTitle: 'Fenêtre virtuelle LED grand format sur mesure | Luméa',
    metaDescription:
      'Découvrez une fenêtre virtuelle LED grand format : paysage lumineux, étude des dimensions, du support et de l’installation selon votre espace.',
    description:
      'Un grand cadre lumineux mural qui donne une ouverture visuelle à un hôtel, un bureau, un spa ou un espace d’accueil. Le format et le paysage se définissent après étude du mur, de l’accès et des capacités du fabricant.',
    installation: 'Montage mural étudié : support, accès, manutention et raccordements vérifiés avant la pose.',
    dimensions:
      'Panneaux muraux de 90 × 120 cm à 280 × 140 cm selon la gamme. Largeur, hauteur, cadre, poids et hors-tout confirmés au devis.',
    highlights: [
      'Repère : jusqu’à 280 × 140 cm',
      'Ensemble panoramique possible',
      'Support et manutention étudiés',
      'Paysage choisi pour votre lieu',
    ],
    priceFrom: 1400,
    status: { label: 'Modèle documenté', tone: 'ok' },
    usages: ['hotels-spas', 'bureaux', 'cafes-restaurants'],
    images: [
      visual('m03/ia-02-matin-clair.png', 'Fenêtre panoramique lumineuse au ciel du matin dans un grand espace', 'Matin clair'),
      visual('m03/ia-01-crepuscule.png', 'Fenêtre panoramique lumineuse aux couleurs du crépuscule', 'Crépuscule'),
      visual('m03/ambiance-03.jpg', 'Grande fenêtre virtuelle avec paysage de collines dans un bureau'),
    ],
  },
  {
    code: 'M11',
    slug: 'fenetre-trompe-l-oeil-croisillons',
    category: 'fenetres',
    family: 'mur',
    name: 'Fenêtre à croisillons',
    type: 'Murale · effet fenêtre, ciel bleu',
    tagline: 'Une fenêtre à croisillons ouverte sur le ciel, pour un effet classique et rassurant.',
    h1: 'Fenêtre lumineuse en trompe-l’œil avec ciel bleu',
    seoTitle: 'Fenêtre lumineuse trompe-l’œil avec ciel bleu | Luméa',
    metaDescription:
      'Une fenêtre lumineuse en trompe-l’œil apporte une impression d’ouverture sur un ciel bleu. Étude du format, du cadre et de l’installation.',
    description:
      'Une fenêtre lumineuse en trompe-l’œil, avec ses croisillons, transforme un mur intérieur en ouverture sur un ciel bleu : bureau, salle d’attente ou chambre. Le cadre peut être apparent ou intégré ; format, finition et système lumineux sont définis avec le fabricant retenu.',
    installation: 'Panneau mural lumineux à cadre apparent ou intégré selon la référence ; pose et alimentation confirmées à l’étude.',
    dimensions: 'Format à définir avec vous et confirmé par le fabricant avant le devis.',
    highlights: [
      'Croisillons et cadre de fenêtre',
      'Ciel bleu lumineux',
      'Cadre apparent ou intégré',
      'Format défini sur devis',
    ],
    priceFrom: null,
    priceLabel: 'Sur devis',
    status: { label: 'Concept illustré', tone: 'concept' },
    usages: ['bureaux', 'sante'],
    images: [
      visual('m11/principale.jpg', 'Fenêtre lumineuse à croisillons ouverte sur un ciel bleu dans un bureau'),
      visual('m11/ia-01-lueur-interieure.png', 'Fenêtre à croisillons lumineuse dans un salon, lueur douce', 'Lueur intérieure'),
      visual('m11/ia-02-aurore.png', 'Fenêtre à croisillons aux teintes pêche de l’aurore dans une chambre', 'Aurore'),
      visual('m11/ambiance-01.jpg', 'Vue de face d’une fenêtre lumineuse à croisillons'),
      visual('m11/ambiance-02.jpg', 'Fenêtre à croisillons lumineuse près d’un fauteuil'),
      visual('m11/ambiance-03.jpg', 'Détail du cadre d’une fenêtre lumineuse à croisillons'),
    ],
  },
  {
    code: 'M04',
    slug: 'panneau-ciel-carre',
    category: 'plafonds',
    family: 'plafond',
    name: 'Ciel carré 60 × 60',
    type: 'Plafond · panneau carré encastré',
    tagline: 'Un carré de ciel au format des dalles de faux plafond.',
    h1: 'Panneau LED de plafond carré 60 × 60 cm avec ciel nuageux',
    seoTitle: 'Panneau LED de plafond carré 60 × 60 cm | Luméa',
    metaDescription:
      'Panneau LED de plafond carré avec ciel et nuages. Format 60 × 60 cm, intégration et pose étudiées selon votre plafond.',
    description:
      'Un panneau carré encastré qui montre un ciel lumineux et des nuages, vus depuis l’intérieur. La compatibilité du faux plafond, l’ouverture et le système de pose sont vérifiés avant l’installation.',
    installation: 'Intégré à un faux plafond compatible, en saillie ou suspendu selon les accessoires du fabricant.',
    dimensions: 'Repère : 60 × 60 cm. Ouverture, cadre, épaisseur et hors-tout confirmés pour la référence retenue.',
    highlights: [
      'Format 60 × 60 cm',
      'Ciel et nuages vus vers le haut',
      'Faux plafond à dalles compatible (à vérifier)',
      'Un ou plusieurs modules',
    ],
    priceFrom: 1800,
    status: { label: 'Modèle documenté', tone: 'ok' },
    usages: ['sante', 'bureaux'],
    images: [
      visual('m04/principale.jpg', 'Panneau de ciel carré encastré dans le faux plafond d’un bureau'),
      visual('m04/ia-01-jour-diffus.png', 'Panneau de ciel carré au plafond, lumière de jour diffuse', 'Jour diffus'),
      visual('m04/ia-02-fin-de-journee.png', 'Panneau de ciel carré aux teintes de fin de journée', 'Fin de journée'),
      visual('m04/ambiance-01.jpg', 'Panneau de ciel carré dans une pièce à vivre lumineuse'),
      visual('m04/ambiance-02.jpg', 'Panneau de ciel carré dans une salle à manger'),
    ],
  },
  {
    code: 'M05',
    slug: 'panneau-ciel-rectangulaire',
    category: 'plafonds',
    family: 'plafond',
    name: 'Ciel rectangulaire 60 × 120',
    type: 'Plafond · panneau rectangulaire encastré',
    tagline: 'L’impression d’un puits de lumière ouvert sur le ciel.',
    h1: 'Panneau LED rectangulaire de plafond 60 × 120 cm avec ciel nuageux',
    seoTitle: 'Panneau LED rectangulaire de plafond 60 × 120 cm | Luméa',
    metaDescription:
      'Un panneau LED rectangulaire de plafond avec ciel et nuages. Format indicatif 60 × 120 cm, pose et compatibilité étudiées.',
    description:
      'Un panneau rectangulaire intégré au plafond donne l’impression d’un puits de lumière ouvert sur le ciel. Le format, la réservation et la pose sont étudiés selon votre plafond et le matériel retenu.',
    installation: 'Panneau intégré à fleur du plafond ou en faux plafond compatible ; cadre et profondeur confirmés.',
    dimensions: 'Repère : 60 × 120 cm ; autres formats selon la gamme. Ouverture réservée sur la cote du fabricant.',
    highlights: [
      'Format 60 × 120 cm',
      'Effet puits de lumière',
      'Pose à fleur du plafond',
      'Modules juxtaposables',
    ],
    priceFrom: 1800,
    status: { label: 'Modèle documenté', tone: 'ok' },
    usages: ['sante', 'hotels-spas', 'bureaux'],
    images: [
      visual('m05/principale.jpg', 'Panneau de ciel rectangulaire encastré au plafond d’une pièce'),
      visual('m05/ia-02-plein-jour.png', 'Panneau de ciel rectangulaire en plein jour au-dessus d’une cuisine', 'Plein jour'),
      visual('m05/ia-01-aurore.png', 'Panneau de ciel rectangulaire aux teintes d’aurore', 'Aurore'),
      visual('m05/ambiance-01.jpg', 'Grand panneau de ciel nuageux au plafond d’un salon'),
      visual('m05/ambiance-02.jpg', 'Panneau de ciel rectangulaire dans un séjour'),
      visual('m05/ambiance-03.jpg', 'Panneau de ciel nuageux au-dessus d’une table de soin'),
    ],
  },
  {
    code: 'M06',
    slug: 'panneau-ciel-circulaire',
    category: 'plafonds',
    family: 'plafond',
    name: 'Ciel circulaire',
    type: 'Plafond · ouverture circulaire encastrée',
    tagline: 'Une ouverture ronde sur le ciel, encastrée à fleur du plafond.',
    h1: 'Panneau circulaire de ciel encastré au plafond',
    seoTitle: 'Panneau circulaire de ciel encastré au plafond | Luméa',
    metaDescription:
      'Un panneau circulaire encastré montre un ciel de nuages au plafond. Repère : cadre Ø 122 cm, intégration étudiée selon votre plafond.',
    description:
      'Un panneau circulaire encastré montre un ciel et des nuages vus vers le haut, avec un cadre intégré à fleur du plafond, sans câble ni luminaire suspendu. Le diamètre et la profondeur d’installation sont propres à la référence choisie.',
    installation: 'Encastré dans un faux plafond ou un plafond plein prévu pour le système ; aucun câble ni luminaire suspendu.',
    dimensions:
      'Exemple de référence : cadre extérieur Ø 122 cm, caisson lumineux Ø 113 cm, profondeur 21,3 cm. Réservation, charge et structure confirmées selon la variante.',
    highlights: ['Repère : Ø 122 cm', 'Profondeur d’environ 21 cm', 'Cadre à fleur du plafond', 'Idéal cabines et spas'],
    priceFrom: null,
    priceLabel: 'Sur devis',
    status: { label: 'Modèle documenté', tone: 'ok' },
    usages: ['hotels-spas', 'sante'],
    images: [
      visual('m06/principale.jpg', 'Panneau de ciel circulaire encastré au plafond d’un espace d’accueil'),
      visual('m06/ia-02-crepuscule.png', 'Plafond circulaire au ciel lilas et halo chaud dans une cabine de spa', 'Crépuscule'),
      visual('m06/ia-01-jour-blanc.png', 'Plafond circulaire lumineux, lumière claire et neutre dans un espace de soin', 'Jour blanc'),
      visual('m06/ambiance-01.jpg', 'Ciel circulaire nuageux au plafond d’un salon'),
      visual('m06/ambiance-02.jpg', 'Ciel circulaire au plafond d’un espace de détente'),
    ],
  },
  {
    code: 'M12',
    slug: 'panneau-ciel-integre-plafond',
    category: 'plafonds',
    family: 'plafond',
    name: 'Puits de ciel',
    type: 'Plafond · panneau rectangulaire encastré',
    tagline: 'Un long panneau de ciel affleurant, pour les pièces sans fenêtre de toit.',
    h1: 'Panneau de plafond lumineux avec ciel bleu',
    seoTitle: 'Panneau LED de plafond avec ciel bleu | Luméa',
    metaDescription:
      'Découvrez un panneau de plafond lumineux encastré avec un ciel bleu en trompe-l’œil. Format et intégration étudiés selon votre pièce.',
    description:
      'Un panneau lumineux intégré au plafond crée une ouverture visuelle sur un ciel bleu dans une pièce sans fenêtre de toit : un long panneau encastré à cadre lumineux, affleurant au plafond. Référence, dimensions, profondeur et performances sont confirmées à l’étude.',
    installation: 'Panneau intégré à fleur du plafond ; ouverture, plénum, support, alimentation et accès maintenance étudiés.',
    dimensions: 'Panneau rectangulaire allongé : dimensions confirmées au devis selon la référence retenue.',
    highlights: ['Panneau long et affleurant', 'Ciel bleu lumineux', 'Plénum et maintenance étudiés', 'Format sur devis'],
    priceFrom: null,
    priceLabel: 'Sur devis',
    status: { label: 'Concept illustré', tone: 'concept' },
    usages: ['hotels-spas', 'bureaux', 'sante'],
    images: [
      visual('m12/principale.jpg', 'Long panneau de ciel bleu encastré au plafond d’une pièce'),
      visual('m12/ia-02-plein-jour.png', 'Panneau de ciel intégré au plafond d’un salon en plein jour', 'Plein jour'),
      visual('m12/ia-01-lueur-aube.png', 'Panneau de ciel intégré au plafond, lueur d’aube', 'Lueur d’aube'),
    ],
  },
  {
    code: 'M07',
    slug: 'eclairage-dynamique-circadien',
    category: 'plafonds',
    family: 'lumiere',
    name: 'Lumière dynamique',
    type: 'Plafond ou mur · teinte et intensité variables',
    tagline: 'Une lumière blanche qui suit la journée, du blanc frais du matin au blanc chaud du soir.',
    h1: 'Éclairage LED dynamique pour plafond et fenêtre virtuelle',
    seoTitle: 'Éclairage LED dynamique et circadien | Luméa',
    metaDescription:
      'Éclairage LED à teinte variable pour panneau de plafond ou fenêtre virtuelle. Découvrez les options dynamiques et vérifiez la compatibilité.',
    description:
      'Une lumière blanche dynamique fait varier sa température de couleur selon un programme ou une commande, par exemple de 2 700 K à 6 500 K selon les données du fabricant. Elle équipe un panneau de plafond ou une fenêtre virtuelle compatible. Nous présentons uniquement les plages et fonctions confirmées pour la référence retenue.',
    installation: 'Panneau intégré au plafond ou au mur ; commande et programme selon le système.',
    dimensions: 'Panneaux de 60 × 60 cm ou 60 × 120 cm selon la gamme.',
    highlights: [
      'De 2 700 K à 6 500 K (données fabricant)',
      'Programme ou commande manuelle',
      'Plafond ou fenêtre compatible',
      'Une ambiance, aucune promesse de soin',
    ],
    priceFrom: 3000,
    status: { label: 'Option sur systèmes compatibles', tone: 'ok' },
    usages: ['bureaux', 'sante'],
    images: [
      visual('m07/ia-01-scene-epuree.png', 'Bureau épuré éclairé par une lumière blanche dynamique au plafond', 'Scène épurée'),
      visual('m07/ia-02-aube-circadienne.png', 'Bureau baigné d’une lumière chaude du matin', 'Aube'),
    ],
  },
  {
    code: 'M08',
    slug: 'capteur-lumiere-naturelle',
    category: 'plafonds',
    family: 'lumiere',
    name: 'Capteur de ciel',
    type: 'Capteur près du vitrage · éclairage compatible',
    tagline: 'Un capteur près d’une vraie fenêtre, pour que vos luminaires suivent le ciel du dehors.',
    h1: 'Capteur de lumière naturelle pour éclairage adaptatif',
    seoTitle: 'Capteur de lumière naturelle et éclairage adaptatif | Luméa',
    metaDescription:
      'Un capteur peut adapter un luminaire compatible aux conditions du ciel extérieur. Compatibilité et pose vérifiées pour chaque projet.',
    description:
      'Un petit capteur fixé près d’une fenêtre mesure les conditions du ciel extérieur et les transmet sans fil à des luminaires compatibles. L’association capteur-luminaire et le protocole sont confirmés pour chaque projet.',
    installation: 'Petit capteur fixé au vitrage par adhésif, relié sans fil à des luminaires compatibles.',
    dimensions: 'Capteur d’environ 32 × 104 mm. Dimensions du luminaire définies séparément.',
    highlights: ['Capteur discret, fixé au vitrage', 'Transmission sans fil', 'Luminaires compatibles uniquement', 'Compatibilité vérifiée à l’étude'],
    priceFrom: null,
    priceLabel: 'Sur devis',
    status: { label: 'Compatibilité à vérifier', tone: 'study' },
    usages: ['bureaux'],
    images: [
      visual('m08/principale.jpg', 'Pièce lumineuse équipée d’un éclairage adaptatif près d’une fenêtre'),
      visual('m08/ia-01-eclairage-adaptatif.png', 'Bureau intérieur dont l’éclairage suit le ciel extérieur', 'Éclairage adaptatif'),
      visual('m08/ia-02-capteur-ciel-clair.png', 'Espace de travail éclairé par un plafond lumineux, ciel clair', 'Ciel clair'),
      visual('m08/ambiance-01.jpg', 'Capteur de lumière fixé près d’une baie vitrée'),
      visual('m08/ambiance-02.jpg', 'Fenêtre avec capteur de lumière naturelle et luminaire au plafond'),
    ],
  },
  {
    code: 'M09',
    slug: 'fenetre-video-ciel-plafond',
    category: 'plafonds',
    family: 'video',
    name: 'Ciel vidéo',
    type: 'Plafond · vidéo de ciel et de nuages',
    tagline: 'Des nuages qui passent lentement au-dessus de vous.',
    h1: 'Fenêtre vidéo encastrée au plafond avec ciel et nuages',
    seoTitle: 'Fenêtre virtuelle vidéo avec ciel nuageux | Luméa',
    metaDescription:
      'Une fenêtre vidéo encastrée au plafond peut diffuser un ciel et des nuages en mouvement. Système dédié, intégration étudiée pour votre lieu.',
    description:
      'Un écran vidéo de plafond dédié diffuse un ciel nuageux en mouvement. C’est une solution vidéo distincte des panneaux rétroéclairés : elle demande une réservation et un espace technique spécifiques au-dessus du plafond.',
    installation: 'Affichage vidéo encastré au plafond, dans une réservation dédiée.',
    dimensions:
      'Exemple de référence : cadre 132,6 × 79,5 cm, image visible 118,3 × 65,4 cm, dégagement minimal de 27 cm au-dessus du plafond.',
    highlights: ['Ciel et nuages en mouvement', 'Boucles lentes et silencieuses', 'Repère : 132,6 × 79,5 cm', 'Réservation de 27 cm minimum'],
    priceFrom: null,
    priceLabel: 'Sur devis',
    status: { label: 'Modèle documenté', tone: 'ok' },
    usages: ['cafes-restaurants', 'hotels-spas', 'sante'],
    images: [
      visual('m09/ia-01-ciel-diffus.png', 'Plafond vidéo au ciel doux et large dans une chambre d’hôtel', 'Ciel diffus'),
      visual('m09/ia-02-crepuscule-changeant.png', 'Plafond vidéo aux couleurs changeantes du crépuscule', 'Crépuscule'),
    ],
  },
  {
    code: 'M10',
    slug: 'systeme-optique-soleil-ciel',
    category: 'plafonds',
    family: 'optique',
    name: 'Soleil architectural',
    type: 'Plafond · système optique architectural',
    tagline: 'La profondeur d’un ciel et un rayon de soleil, pour une pièce d’exception.',
    h1: 'Système optique de soleil et de ciel au plafond',
    seoTitle: 'Système optique soleil et ciel au plafond | Luméa',
    metaDescription:
      'Un système optique architectural peut recréer la perception d’un puits de lumière. Dimensions et intégration étudiées projet par projet.',
    description:
      'Un système optique architectural intégré au plafond crée la perception d’un ciel profond et d’un rayon de soleil. Son encombrement, sa cavité et son installation n’ont rien à voir avec un panneau LED : il demande un volume technique important et une étude structurelle.',
    installation: 'Système optique intégré au plafond avec un plénum important ; intégration architecturale.',
    dimensions:
      'Exemple de référence : appareil de 289,2 × 285,9 × 155,6 cm pour une ouverture de ciel de 188,4 × 77,3 cm. Étude structurelle et volume technique indispensables.',
    highlights: ['Perception d’un rayon de soleil', 'Profondeur de ciel', 'Étude structurelle incluse', 'Pour une pièce signature'],
    priceFrom: null,
    priceLabel: 'Sur étude',
    status: { label: 'Haut de gamme, sur étude', tone: 'study' },
    usages: ['hotels-spas'],
    images: [
      visual('m10/principale.jpg', 'Ouverture de ciel au plafond projetant un rayon de soleil dans une pièce'),
      visual('m10/ia-01-soleil-et-ciel.png', 'Système optique au plafond : ciel bleu et rayon de soleil sur le mur', 'Soleil et ciel'),
      visual('m10/ia-02-lumiere-du-matin.png', 'Puits de lumière artificiel, lumière du matin', 'Lumière du matin'),
      visual('m10/ambiance-01.jpg', 'Grand espace éclairé par un système optique de ciel et de soleil'),
    ],
  },
];

export const productUrl = (p: Product) => `${categories[p.category].path}${p.slug}/`;
export const byCode = (code: string) => products.find((p) => p.code === code)!;
export const productsIn = (cat: CategoryKey) => products.filter((p) => p.category === cat);

export const familyLabels: Record<Product['family'], string> = {
  mur: 'Fenêtres murales',
  plafond: 'Panneaux de ciel',
  lumiere: 'Lumière et capteurs',
  video: 'Vidéo',
  optique: 'Système optique',
};

/** Repères courts pour les tableaux comparatifs (valeurs confirmées au devis) */
export const shortSpecs: Record<string, { format: string; pose: string }> = {
  M01: { format: '60 × 120 à 120 × 180 cm', pose: 'Murale, légère et démontable' },
  M02: { format: 'Sur mesure', pose: 'Intégrée dans la paroi' },
  M03: { format: 'Jusqu’à 280 × 140 cm', pose: 'Murale, support étudié' },
  M11: { format: 'Défini au devis', pose: 'Murale, cadre apparent ou intégré' },
  M04: { format: '60 × 60 cm', pose: 'Faux plafond compatible' },
  M05: { format: '60 × 120 cm', pose: 'À fleur du plafond' },
  M06: { format: 'Ø 122 cm (repère)', pose: 'Encastrée, environ 21 cm de profondeur' },
  M12: { format: 'Défini au devis', pose: 'À fleur du plafond' },
  M07: { format: '60 × 60 ou 60 × 120 cm', pose: 'Plafond ou mur' },
  M08: { format: 'Capteur 32 × 104 mm', pose: 'Au vitrage, sans fil' },
  M09: { format: '132,6 × 79,5 cm (repère)', pose: 'Réservation de 27 cm minimum' },
  M10: { format: 'Ouverture 188 × 77 cm (repère)', pose: 'Plénum important, étude structurelle' },
};
