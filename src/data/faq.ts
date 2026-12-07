export type FaqItem = { q: string; a: string };
export type FaqGroup = { title: string; items: FaqItem[] };

export const faqGroups: FaqGroup[] = [
  {
    title: 'Le rendu',
    items: [
      {
        q: 'Est-ce que ça fait faux ?',
        a: 'C’est la première question qu’on nous pose. Nous ne vous demandons pas de nous croire sur parole : nous venons vous le montrer dans votre pièce, et nous choisissons avec vous un visuel crédible dans votre lieu.',
      },
      {
        q: 'En quoi est-ce différent d’un écran ?',
        a: 'Une fenêtre virtuelle éclaire la pièce avec une lumière diffuse, sans reflets ni pixels, dans un cadre qui évoque une vraie ouverture. Même nos fenêtres vidéo diffusent des ambiances lentes, conçues pour être vécues plutôt que regardées.',
      },
      {
        q: 'On ne va pas s’en lasser ?',
        a: 'Les visuels se changent, la lumière peut suivre la journée et les ambiances vidéo peuvent évoluer avec les saisons.',
      },
      {
        q: 'Quelles ambiances vidéo proposez-vous ?',
        a: 'Des boucles lentes et silencieuses au style cocooning : ciel qui passe, pluie douce sur une vitre, fin d’après-midi dorée. Le nombre d’ambiances incluses et les options sur mesure sont précisés dans le devis.',
      },
    ],
  },
  {
    title: 'La pose',
    items: [
      {
        q: 'Combien de temps dure la pose ?',
        a: 'Une matinée pour une fenêtre standard. Les projets plus importants sont planifiés pour éviter toute fermeture, et le délai de pose est indiqué dans le devis.',
      },
      {
        q: 'Dois-je fermer mon établissement ?',
        a: 'Non. Nous posons avant votre ouverture ou un jour de fermeture.',
      },
      {
        q: 'Mon bailleur doit-il donner son accord ?',
        a: 'La pose d’une fenêtre murale est légère, démontable et ne touche pas à la façade. Nous vous fournissons un descriptif à transmettre à votre bailleur ou à votre syndic si besoin. Les intégrations au plafond ou dans une paroi font l’objet d’une étude spécifique.',
      },
      {
        q: 'Intervenez-vous à Monaco ?',
        a: 'Oui. Nous effectuons les déclarations nécessaires auprès de l’administration monégasque et les intégrons au planning.',
      },
      {
        q: 'Est-ce adapté aux établissements recevant du public ?',
        a: 'Le raccordement est réalisé par un électricien qualifié. Nous sélectionnons les produits selon votre type d’établissement et vous transmettons leurs fiches techniques, y compris leur classement de réaction au feu.',
      },
    ],
  },
  {
    title: 'La lumière',
    items: [
      {
        q: 'La lumière fatigue-t-elle les yeux ?',
        a: 'Nous exigeons de nos fournisseurs des alimentations sans scintillement et vous transmettons leurs données techniques.',
      },
      {
        q: 'Est-ce de la luminothérapie ? Est-ce que ça soigne ?',
        a: 'Non. Nous créons une ambiance et un confort visuel. Aucun de nos panneaux décoratifs n’est un dispositif médical, et nous ne revendiquons aucun effet thérapeutique.',
      },
      {
        q: 'Que veut dire « lumière circadienne » ?',
        a: 'C’est une lumière blanche dont la teinte varie au fil de la journée : plus fraîche le matin, plus chaude le soir, par exemple de 6 500 K à 2 700 K selon les données des fabricants. Nous ne présentons que les plages confirmées pour la référence retenue.',
      },
    ],
  },
  {
    title: 'Prix, entretien et garanties',
    items: [
      {
        q: 'Combien coûte une fenêtre virtuelle ?',
        a: 'À partir de 750 € HT posé pour une fenêtre standard de 60 × 120 cm. Le devis est ferme : il comprend le matériel, la pose, le raccordement par un électricien qualifié, les réglages et la mise en service.',
      },
      {
        q: 'Comment entretenir un panneau ?',
        a: 'Un dépoussiérage régulier du cadre et de la face avant avec un chiffon doux et sec suffit, sans produit abrasif. Les consignes propres à chaque référence vous sont remises à la mise en service.',
      },
      {
        q: 'Quelle est la durée de vie ?',
        a: 'Elle dépend de la référence retenue. Nous vous transmettons avec le devis les données du fabricant : durée de vie des LED, conditions et durée de garantie.',
      },
      {
        q: 'Que se passe-t-il en cas de panne ?',
        a: 'Vous appelez un interlocuteur local, qui intervient dans le délai indiqué sur votre devis. Le matériel est couvert par la garantie précisée dans le devis.',
      },
      {
        q: 'Et si je déménage ?',
        a: 'Les panneaux muraux et la plupart des modules se démontent et vous suivent. Nous pouvons les réinstaller dans vos nouveaux locaux.',
      },
      {
        q: 'Pourquoi ne pas acheter directement à un fabricant ?',
        a: 'Vous le pouvez. Vous devrez alors trouver un électricien, organiser la pose et choisir un visuel sans l’avoir vu chez vous. Notre prix posé comprend tout cela, et vous voyez le résultat avant de signer.',
      },
    ],
  },
];

/** Sélection courte pour la page d’accueil (5 questions, comme le modèle de structure) */
export const homeFaq: FaqItem[] = [
  faqGroups[0].items[0],
  faqGroups[0].items[1],
  faqGroups[1].items[1],
  faqGroups[2].items[1],
  faqGroups[3].items[0],
];

export const productFaq: FaqItem[] = [
  faqGroups[1].items[0],
  faqGroups[3].items[1],
  faqGroups[3].items[2],
  faqGroups[3].items[3],
];
