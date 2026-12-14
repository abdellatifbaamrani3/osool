import type { Content } from "@/content";

export const pages: Content["pages"] = {
  launch: {
    metaTitle: "Sérum OSOOL",
    metaDescription:
      "Le sérum OSOOL pour les cheveux et le cuir chevelu. Ingrédients écrits sur le flacon, livraison partout au Maroc et paiement à la livraison.",
    eyebrow: "Soin cosmétique des cheveux et du cuir chevelu",
    title: "Sérum OSOOL",
    sub: "Ingrédients écrits sur le flacon. Livraison partout au Maroc. Vous payez à votre porte.",
    imageAlt: "Flacon de sérum OSOOL sur du marbre",
    benefits: [
      "Redensyl 3 %, concentration écrite sur le flacon",
      "Hydrate le cuir chevelu et le garde en bon état",
      "Soutient l’apparence de densité des cheveux",
      "Léger et vite absorbé : n’alourdit pas les cheveux",
    ],
    ingredientsTitle: "Ce qu’il contient, et à quelle concentration",
    ingredients: [
      { name: "Redensyl", conc: "3%", role: "Actif de soin qui cible les racines" },
      {
        name: "Biotinoyl Tripeptide-1",
        conc: "0.5%",
        role: "Peptide de biotine topique pour le soin des cheveux",
      },
      {
        name: "Panthenol",
        conc: "2%",
        role: "Hydrate le cuir chevelu et réduit la sécheresse",
      },
      { name: "Niacinamide", conc: "2%", role: "Soutient l’aspect du cuir chevelu" },
      { name: "Caffeine", conc: "0.5%", role: "Soutient l’activité du cuir chevelu" },
    ],
    howtoTitle: "Mode d’emploi",
    howtoSteps: [
      "6 à 8 gouttes sur le cuir chevelu, pas sur les longueurs",
      "Massez doucement 30 secondes",
      "Une fois par jour, le soir, sans rinçage",
    ],
    safetyTitle: "Précautions d’emploi",
    safety: [
      "Usage externe, sur le cuir chevelu uniquement",
      "Évitez les yeux. En cas de contact, rincez abondamment",
      "Enceinte ou allaitante : demandez l’avis de votre médecin",
      "Test cutané : une goutte derrière l’oreille, 24 h avant la première utilisation",
    ],
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Convient-il aux hommes et aux femmes ?",
        a: "Oui. La formule est la même.",
      },
      {
        q: "Combien de temps dure un flacon ?",
        a: "Environ un mois en usage quotidien. L’offre de 2 unités couvre deux mois.",
      },
      {
        q: "Et s’il ne me convient pas ?",
        a: "Vous avez 30 jours d’essai selon notre politique de retour, même flacon ouvert.",
      },
      {
        q: "Comment payer ?",
        a: "En espèces au livreur, à la réception. Les prix sont en dirhams, TVA incluse.",
      },
    ],
    footerBlurb:
      "OSOOL, marque marocaine de soin des cheveux. Ingrédients écrits sur le flacon, livraison partout au Maroc et paiement à la livraison.",
    durations: ["1 mois", "2 mois", "3 mois"],
  },
  pdp: {
    metaSuffix: "Paiement à la livraison et garantie de 30 jours.",
    badge: "Standards de pharmacie affichés",
    quickTrust: [
      { title: "Livraison rapide et gratuite", sub: "2 à 4 jours au Maroc" },
      { title: "Paiement à la livraison", sub: "En espèces, à votre porte" },
      { title: "Garantie 30 jours", sub: "Remboursement intégral" },
    ],
    heroPill: "Livraison gratuite · Paiement en espèces à la réception",
    offerTitle: "Choisissez votre offre :",
    offerNote: "Livraison gratuite · TVA incluse",
    perDay: "Soit environ {price} {currency} par jour",
    bundleNote: "Prix groupé, livraison gratuite",
    singleNote: "Livraison gratuite",
    codSuffix: "(paiement à la livraison)",
    problem: {
      eyebrow: "Si c’est votre cas, vous êtes au bon endroit",
      title: "Nous avons pris le problème à la racine",
      sub: "Ni fausses promesses, ni mélanges inconnus : des étapes claires et des concentrations écrites.",
      problemLabel: "Ce que vous vivez",
      problemFooter:
        "C’est inquiétant, et beaucoup de solutions n’indiquent même pas la concentration de ce que vous appliquez.",
      solutionLabel: "La réponse OSOOL, aux standards de pharmacie",
      solutionCta: "Commencer maintenant",
    },
    mechanism: { eyebrow: "Comment ça agit, précisément", image: "Mode d’action" },
    ingredients: {
      eyebrow: "Les actifs",
      title: "Ce qu’il contient, et à quelle concentration",
      sub: "Pas d’« extraits naturels » vagues. Chaque actif est écrit avec son nom scientifique et sa concentration.",
    },
    evidence: {
      eyebrow: "Les preuves",
      title: "Les chiffres… et leurs limites",
      sub: "Nous vous disons où commencent les preuves et où elles s’arrêtent. La science avant la publicité.",
    },
    ferritin: {
      title: "Notre conseil honnête avant d’acheter :",
      body: "Faites doser votre ferritine (réserves de fer) dans n’importe quel laboratoire. Nous ne vendons pas ce test et n’y gagnons pas un dirham. Nous le conseillons pour que vous sachiez exactement où vous en êtes.",
    },
    comparison: {
      eyebrow: "Comparaison honnête",
      title: "En quoi OSOOL diffère des huiles et vitamines prises au hasard ?",
      sub: "La différence entre une concentration écrite et une promesse publicitaire.",
      columns: ["Critère", "OSOOL 🌿", "Huiles courantes", "Comprimés au hasard"],
      rows: [
        ["Concentrations chiffrées", "✓ Écrites", "— Inconnues", "Rarement"],
        ["Agit sur la cause", "✓ Cible la cause", "Le cheveu seulement", "Parfois"],
        ["Études sur les actifs", "✓ Sources et limites", "— Rares", "Rarement"],
        ["Paiement à la livraison", "✓ En espèces", "Variable", "Variable"],
        ["Délais réalistes", "✓ Annoncés", "Souvent des promesses", "Souvent des promesses"],
        ["Garantie 30 jours", "✓ Remboursé", "Rarement", "Rarement"],
      ],
    },
    timeline: {
      eyebrow: "Votre parcours avec OSOOL",
      title: "À quoi vous attendre, semaine après semaine",
      sub: "La régularité quotidienne fait la différence. Voici les étapes.",
      footer:
        "Tout est dans la régularité : c’est pourquoi les offres 2 et 3 mois reviennent moins cher à l’unité.",
      cta: "Choisir mon offre",
    },
    howto: { eyebrow: "Mode d’emploi", image: "Mode d’emploi" },
    delivery: {
      eyebrow: "Livraison et paiement",
      title: "Votre commande arrive en toute simplicité",
      steps: [
        {
          title: "1. Appel de confirmation",
          body: "Nous vous appelons (9 h–21 h) pour confirmer l’adresse avant de préparer le colis.",
        },
        {
          title: "2. Paiement à la livraison",
          body: "Vous payez en espèces au livreur, à votre porte, sans donnée bancaire.",
        },
        {
          title: "3. Colis fermé et neutre",
          body: "Votre commande arrive dans un emballage neutre, sans aucun détail visible sur le produit.",
        },
      ],
    },
    system: {
      eyebrow: "La routine complète",
      title: "Envie de couvrir les trois causes ?",
      sub: "Complétez votre routine avec les produits qui agissent sur les deux autres.",
    },
    safetyTitle: "Sécurité et usage recommandé",
    faq: { eyebrow: "Questions et réponses", title: "Tout ce que vous vous demandez avant de commander" },
    final: { badge: "30 jours d’essai garantis", title: "Prêt à commencer à la racine ?" },
  },
  collection: {
    metaDescription:
      "Trois étapes pour le cuir chevelu et les racines : sérum, gouttes et ampoule. Choisissez votre cause ou commencez par la routine complète.",
    title: "Trois étapes. Choisissez celle qui vous ressemble.",
    sub: "Chaque produit agit sur une cause. La routine complète couvre les trois.",
    unsureTitle: "Vous ne connaissez pas votre cause ?",
    unsureBody:
      "Commencez par la routine complète : sérum + gouttes + ampoule. Garantie 30 jours et paiement à la livraison.",
    unsureCta: "Commencer par le sérum",
  },
  contact: {
    title: "Contactez-nous",
    sub: "Nous répondons sur WhatsApp aux heures ouvrables, avant et après votre commande. Vous pouvez aussi nous écrire par e-mail.",
  },
  about: {
    metaTitle: "Qui sommes-nous",
    metaDescription:
      "OSOOL, marque marocaine de compléments et de soins capillaires aux standards de pharmacie : actifs nommés, concentrations écrites et certificat d’analyse sur demande.",
  },
};
