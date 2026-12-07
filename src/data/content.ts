export const steps = [
  {
    title: 'La démonstration dans votre local',
    text: 'Trente minutes, gratuitement et sans engagement. Nous apportons une fenêtre de démonstration : vous voyez le rendu dans votre pièce.',
  },
  {
    title: 'Le conseil et la simulation',
    text: 'Format, technologie, visuel ou vidéo : nous vous montrons le résultat sur une photo de votre pièce.',
  },
  {
    title: 'Le devis au prix posé',
    text: 'Un prix ferme, sans supplément, avec un délai de pose annoncé par écrit.',
  },
  {
    title: 'La pose par un électricien qualifié',
    text: 'Avant votre ouverture ou un jour de fermeture : une matinée pour une fenêtre standard. À Monaco, nous effectuons les déclarations nécessaires.',
  },
  {
    title: 'La mise en service et le suivi',
    text: 'Réglages, prise en main en cinq minutes, puis un point à 30 jours. Garantie et maintenance assurées localement.',
  },
];

export const reassurance = [
  { value: '750 €', label: 'HT posé, à partir de', detail: 'Prix affichés, devis ferme' },
  { value: '1 matinée', label: 'de pose', detail: 'Pour une fenêtre standard, sans fermer' },
  { value: '0 surprise', label: 'sur le rendu', detail: 'Vu dans votre pièce avant de signer' },
  { value: '1 interlocuteur', label: 'à Nice, Cannes, Monaco', detail: 'Pose, garantie et maintenance' },
];

export type PriceRow = { name: string; text: string; price: string; href?: string };
export const priceRows: PriceRow[] = [
  {
    name: 'Fenêtre virtuelle LED 60 × 120 cm',
    text: 'L’ouverture murale la plus simple, sur un paysage.',
    price: 'à partir de 750 € HT posé',
    href: '/fenetres-lumineuses/fenetre-virtuelle-murale/',
  },
  {
    name: 'Fenêtre sur mesure ou panoramique',
    text: 'Au format exact de votre mur, ou en ensemble panoramique.',
    price: 'à partir de 1 400 € HT posé',
    href: '/fenetres-lumineuses/fenetre-panoramique-grand-format/',
  },
  {
    name: 'Plafond ciel',
    text: 'Un ou plusieurs modules qui montrent un ciel au-dessus des occupants.',
    price: 'à partir de 1 800 € HT posé',
    href: '/plafonds-lumineux/',
  },
  {
    name: 'Lumière dynamique',
    text: 'Un éclairage qui suit la journée, de 2 700 à 6 500 K selon les données fabricant.',
    price: 'à partir de 3 000 € HT posé',
    href: '/plafonds-lumineux/eclairage-dynamique-circadien/',
  },
  {
    name: 'Ciel vidéo et ambiances cocooning',
    text: 'Une ouverture animée, avec des boucles conçues pour votre lieu.',
    price: 'sur devis selon le format',
    href: '/plafonds-lumineux/fenetre-video-ciel-plafond/',
  },
  {
    name: 'Soleil architectural',
    text: 'La profondeur du ciel et un rayon de soleil, pour les pièces d’exception.',
    price: 'sur étude',
    href: '/plafonds-lumineux/systeme-optique-soleil-ciel/',
  },
  {
    name: 'Projet sur plusieurs pièces',
    text: 'Étude d’ensemble, pose planifiée pièce par pièce.',
    price: 'à partir de 5 000 € HT',
  },
];

export const included = [
  'Le matériel et son cadre',
  'La pose et le raccordement par un électricien qualifié',
  'Les réglages et la mise en service',
  'La prise en main et un point à 30 jours',
  'La garantie précisée dans le devis',
];

export const compareCols = ['Fabricant en vente directe', 'Plafond tendu imprimé', 'Luméa'] as const;
export const compareRows: { label: string; values: [string, string, string] }[] = [
  { label: 'Interlocuteur sur place', values: ['Non', 'Oui', 'Oui, à Nice, Cannes et Monaco'] },
  { label: 'Pose et électricien compris', values: ['À organiser soi-même', 'Oui', 'Oui'] },
  { label: 'Rendu vu chez vous avant de signer', values: ['Rarement', 'Sur échantillon', 'Démonstration et simulation'] },
  { label: 'Prix affichés', values: ['Sur devis', 'Sur devis', 'Oui'] },
  { label: 'Choix de la technologie', values: ['Une seule marque', 'Une seule technologie', 'Plusieurs gammes, selon votre budget'] },
  { label: 'Fenêtres murales', values: ['Oui', 'Non', 'Oui'] },
  { label: 'Ambiances vidéo', values: ['Non', 'Non', 'Oui'] },
  { label: 'Démontable si vous déménagez', values: ['Oui', 'Non', 'Oui'] },
];

export const commitments = [
  { title: 'Vous voyez le rendu avant de signer', text: 'Dans votre pièce, ou sur une simulation à partir de sa photo.' },
  { title: 'Le rendu posé est conforme à la simulation validée', text: 'Sinon, nous reprenons le visuel à nos frais.' },
  { title: 'Le prix posé est ferme', text: 'Sans supplément : le devis comprend matériel, pose, raccordement et mise en service.' },
  { title: 'Nous posons sans fermer votre établissement', text: 'Avant l’ouverture ou un jour de fermeture.' },
  { title: 'Nous intervenons dans le délai écrit au devis', text: 'Garantie et maintenance par un interlocuteur local.' },
];

export const mechanism = [
  {
    title: 'La profondeur',
    text: 'Un paysage ou un ciel en haute définition, cadré comme une vraie fenêtre ou un vrai puits de lumière. L’œil trouve un horizon.',
  },
  {
    title: 'Une lumière de jour',
    text: 'Un rétroéclairage diffus qui éclaire la pièce comme une ouverture, et non comme un écran. Pas de reflets, pas de pixels, pas d’écran noir.',
  },
  {
    title: 'Le mouvement de la journée',
    text: 'Avec les systèmes dynamiques, la lumière passe d’un blanc frais le matin à un blanc chaud le soir, selon les données des fabricants.',
  },
  {
    title: 'Une ambiance qui vit',
    text: 'Pour les lieux d’atmosphère, des vidéos lentes et chaleureuses, conçues pour donner envie de rester.',
  },
  {
    title: 'Un visuel pensé pour votre lieu',
    text: 'Un ciel méditerranéen ou un jardin sonnent juste dans un lieu azuréen ; un lac alpin, non. Nous choisissons avec vous ce qui sera crédible chez vous.',
  },
];
