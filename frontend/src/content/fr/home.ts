import type { Content } from "@/content";

export const home: Content["home"] = {
  hero: {
    eyebrow: "Marque marocaine aux standards de pharmacie · La science avant la promesse",
    title: "Vos cheveux tombent chaque jour… et personne ne vous a dit pourquoi",
    sub: "La chute n’a pas une cause, elle en a trois : un follicule endormi, des réserves de fer vides et un cuir chevelu fatigué. OSOOL agit sur les trois avec des actifs nommés et des concentrations écrites sur le flacon, sans promesses ni exagération. Pour hommes et femmes.",
    primaryCta: "Trouver ma cause en 30 secondes",
    secondaryCta: "Voir les produits",
    imageLabel: "Produits OSOOL pour les cheveux et le cuir chevelu",
    proofChips: [
      "Concentrations écrites sur le flacon",
      "Certificat d’analyse (COA) sur demande",
      "Garantie 30 jours, satisfait ou remboursé",
    ],
  },
  credentials: {
    eyebrow: "Pourquoi nous faire confiance",
    title: "Des standards de pharmacie, pas de publicité",
    items: [
      {
        title: "Actifs nommés",
        body: "Chaque actif est écrit avec son nom et sa concentration chiffrée. Aucun « extrait » mystérieux.",
      },
      {
        title: "Certificat d’analyse sur demande",
        body: "Vous voulez vérifier la formule ? Demandez le certificat d’analyse (COA) sur WhatsApp, nous vous l’envoyons.",
      },
      {
        title: "Des limites claires",
        body: "Nous vous disons quand le produit aide, quand il n’aide pas et quand voir un médecin, même si nous ne vendons rien.",
      },
      {
        title: "Un support qui conseille",
        body: "De vraies personnes répondent sur WhatsApp et vous aident à bien choisir, même pour la plus petite commande.",
      },
    ],
    footer:
      "Les démarches de déclaration auprès des autorités sanitaires marocaines et les certificats de fabrication ne sont pas encore finalisés. Nous publierons leurs numéros ici dès qu’ils seront disponibles, pas avant.",
  },
  recognition: {
    title: "Si vous vous reconnaissez, vous êtes au bon endroit",
    lines: [
      "Au réveil, des cheveux sur l’oreiller, et vous essayez de ne pas y penser",
      "Le siphon se bouche à chaque douche et la brosse vous fait peur",
      "La raie s’élargit, les tempes ou le sommet se dégarnissent, et vous l’avez vu avant tout le monde",
      "Vous évitez certains angles en photo, certaines lumières, certaines coupes",
      "Huiles, vitamines, shampoings… et toujours la même fin",
    ],
    close:
      "Le problème, ce n’était pas vous. C’est que personne ne vous a dit précisément : quelle est la cause ?",
  },
  pain: {
    eyebrow: "Ce que personne ne dit franchement",
    title: "Ce ne sont pas que des cheveux. C’est l’impression de perdre le contrôle d’une partie de soi",
    paragraphs: [
      "Chaque matin, le miroir. Vous vous approchez, vous reculez, vous changez la lumière, et vous vous dites : « j’exagère peut-être ».",
      "Puis vous retrouvez une photo d’il y a deux ans… et vous savez que vous n’exagérez pas.",
      "Un mariage, une fête, une réunion : la première pensée n’est pas la tenue. Ce sont vos cheveux. De quoi auront-ils l’air ? Sous quel angle ?",
      "Et le plus dur n’est pas la chute : c’est d’avoir essayé, payé, attendu des mois, sans résultat. Parce que tout cela traitait le cheveu, jamais la cause.",
    ],
    imageLabel: "Face au miroir",
    imageSrc: "/brand/home-pain.webp",
    imageAlt: "Femme observant ses cheveux dans le miroir",
  },
  causes: {
    eyebrow: "Les trois causes",
    title: "La chute n’a pas une cause. Elle en a trois.",
    sub: "La plupart des produits n’agissent que sur une seule. C’est exactement pour cela que le résultat reste incomplet.",
    items: [
      {
        n: "1",
        title: "Le follicule s’est endormi",
        body: "Les signaux de croissance faiblissent, le cheveu entre trop tôt en phase de chute et ne termine pas son cycle. Cela se voit sur la raie et les tempes.",
        link: "Le produit qui agit sur cette cause",
        slug: "redensyl-biotin-hair-serum",
      },
      {
        n: "2",
        title: "Les réserves sont vides",
        body: "Le manque de fer est fréquent, surtout après un accouchement, un régime ou des règles abondantes. Le corps coupe d’abord le « superflu », et les cheveux passent en premier.",
        link: "Le produit qui agit sur cette cause",
        slug: "iron-bisglycinate-drops",
      },
      {
        n: "3",
        title: "Le cuir chevelu est fatigué",
        body: "Chaleur, transpiration, tête couverte tous les jours, tension sur les racines. Un environnement épuisé autour du follicule raccourcit la vie du cheveu.",
        link: "Le produit qui agit sur cette cause",
        slug: "pdrn-scalp-ampoule",
      },
    ],
    footer:
      "Chaque produit OSOOL agit sur une cause. La routine complète agit sur les trois, et c’est là toute la différence.",
  },
  quiz: {
    eyebrow: "Le test rapide",
    title: "Répondez à deux questions, on vous dit par où commencer",
    sub: "Nous ne vous vendrons pas les trois si vous n’en avez pas besoin. Répondez franchement, le résultat est immédiat.",
    q1: {
      label: "Que remarquez-vous le plus ?",
      options: [
        { id: "gaps", label: "Des zones clairsemées sur la raie, les tempes ou le sommet" },
        { id: "shedding", label: "Une chute abondante : douche, oreiller, brosse" },
        { id: "scalp", label: "Un cuir chevelu fatigué : démangeaisons, tension ou racines faibles" },
      ],
    },
    q2: {
      label: "Quelle situation vous ressemble le plus ?",
      options: [
        { id: "postpartum", label: "Après un accouchement, un régime ou une fatigue persistante" },
        { id: "gradual", label: "Une perte progressive depuis des années, avec des cas dans la famille" },
        { id: "cover", label: "Tête couverte presque toute la journée, ou colorations fréquentes" },
      ],
    },
    resultTitle: "Nous vous conseillons de commencer par",
    resultNote:
      "C’est une recommandation basée sur vos réponses, pas un diagnostic médical. Si la chute est forte ou soudaine, consultez d’abord un dermatologue.",
    cta: "Voir le produit",
    restart: "Refaire le test",
    bundleLabel: "Ou couvrir les trois causes d’un coup",
  },
  products: {
    eyebrow: "Les produits",
    title: "Trois étapes. Choisissez celle qui vous ressemble.",
    bundleTitle: "Vous ne connaissez pas votre cause ?",
    bundleBody:
      "Commencez par la routine complète : elle couvre les trois causes, avec la même garantie de 30 jours.",
    bundleCta: "Voir la routine complète",
  },
  failed: {
    eyebrow: "Pourquoi rien n’a marché jusqu’ici",
    title: "Ce n’était pas votre faute. C’était un problème de cause.",
    rows: [
      {
        tried: "Huiles et mélanges maison",
        why: "Ils font briller et rassurent, mais n’atteignent pas le follicule, et la plupart laissent des dépôts sur le cuir chevelu.",
      },
      {
        tried: "Comprimés de biotine et vitamines",
        why: "La biotine orale aide en cas de vraie carence, ce qui est rare. Le manque de fer est bien plus fréquent, et le peptide de biotine topique est tout autre chose.",
      },
      {
        tried: "Shampoing antichute",
        why: "Il reste deux minutes puis part au rinçage. La cause demande un soin qui reste et agit chaque jour.",
      },
      {
        tried: "Sérum de grande surface",
        why: "Ni actif précis, ni concentration indiquée. Vous payez sans savoir ce que vous appliquez.",
      },
      {
        tried: "Séances en salon et injections",
        why: "Elles peuvent donner un coup de pouce, mais coûtent cher et l’effet s’arrête avec elles, sans que personne n’explique la cause.",
      },
      {
        tried: "« J’attends… ça s’arrêtera peut-être »",
        why: "Le choix le plus risqué. Un follicule atrophié depuis des années est bien plus difficile à relancer qu’un follicule endormi.",
      },
    ],
    imageLabel: "Produits OSOOL et ingrédients",
    imageSrc: "/brand/home-failed-osool.webp",
    imageAlt: "Produits OSOOL et leurs actifs",
  },
  system: {
    eyebrow: "La routine complète",
    title: "Trois étapes, moins de deux minutes par jour",
    steps: [
      {
        n: "1",
        title: "Chaque soir : le sérum",
        body: "6 à 8 gouttes sur le cuir chevelu, 30 secondes de massage. Il agit sur le follicule endormi lui-même.",
      },
      {
        n: "2",
        title: "Chaque matin : les gouttes",
        body: "2 ml de bisglycinate de fer, doux pour l’estomac. Elles remplissent les réserves de l’intérieur.",
      },
      {
        n: "3",
        title: "Après chaque lavage : l’ampoule",
        body: "Du PDRN sur cuir chevelu essoré. Elle répare l’environnement du follicule et apaise tension et démangeaisons.",
      },
    ],
    cta: "Voir la routine complète",
    imageLabel: "La routine OSOOL en trois étapes",
    imageSrc: "/brand/home-hero-osool.webp",
    imageAlt: "Les trois produits de la routine OSOOL",
    note: "La régularité compte plus que la quantité. Un produit utilisé 90 jours vaut mieux que trois oubliés au bout de deux semaines.",
  },
  comparison: {
    eyebrow: "Comparaison honnête",
    title: "Où se situe OSOOL, et où elle ne se situe pas",
    sub: "Nous ne disons pas que nous sommes les meilleurs du marché. Nous vous montrons la différence et vous décidez.",
    columns: ["OSOOL", "Minoxidil", "Huiles et mélanges", "Greffe"],
    rows: [
      {
        label: "C’est quoi ?",
        values: [
          "Routine cosmétique aux concentrations écrites",
          "Médicament topique",
          "Cosmétique sans concentrations",
          "Opération chirurgicale",
        ],
      },
      {
        label: "Concentration écrite ?",
        values: ["Oui, sur le flacon", "Oui", "Rarement", "Sans objet"],
      },
      {
        label: "Agit sur la cause ?",
        values: [
          "Les trois causes",
          "Le follicule seulement",
          "L’extérieur du cheveu",
          "Déplace des cheveux sans stopper la cause",
        ],
      },
      {
        label: "Premiers résultats ?",
        values: ["4 à 12 semaines", "8 à 16 semaines", "Indéterminé", "6 à 12 mois"],
      },
      {
        label: "Effets connus ?",
        values: [
          "Légère irritation chez certains",
          "Chute initiale, sécheresse, irritation",
          "Dépôts sur le cuir chevelu",
          "Chirurgie, convalescence, cicatrices",
        ],
      },
      {
        label: "Et si on arrête ?",
        values: [
          "Le résultat recule progressivement",
          "Le résultat recule",
          "Souvent, pas de résultat au départ",
          "Les greffons restent, le reste continue de tomber",
        ],
      },
    ],
    honestNote:
      "Franchement : si votre chute est forte ou héréditaire avancée, le minoxidil ou un dermatologue seront plus efficaces que n’importe quel cosmétique, et OSOOL ne les remplace pas. OSOOL convient à une chute débutante ou modérée, ou en complément de votre traitement.",
  },
  spotlight: {
    eyebrow: "Les actifs",
    title: "Trois actifs, et pour chacun sa concentration écrite",
    sub: "Une marque qui n’écrit pas la concentration peut n’en mettre qu’une trace et afficher le nom. Nous, nous écrivons le chiffre.",
    items: [
      {
        active: "Redensyl",
        conc: "3%",
        title: "Redensyl",
        what: "Un actif qui cible les cellules souches du follicule et soutient le passage de la phase de chute à la phase de croissance.",
        why: "L’une des alternatives cosmétiques étudiées les plus connues, sans ordonnance.",
        inProduct: "Sérum OSOOL",
        slug: "redensyl-biotin-hair-serum",
      },
      {
        active: "PDRN",
        conc: "5,000ppm",
        title: "PDRN",
        what: "Un actif dérivé de l’ADN, utilisé depuis des années pour réparer la peau et récemment adopté pour le cuir chevelu.",
        why: "Il agit sur l’environnement du follicule, la partie que la plupart des produits ignorent.",
        inProduct: "Ampoule OSOOL",
        slug: "pdrn-scalp-ampoule",
      },
      {
        active: "Iron Bisglycinate",
        conc: "18mg",
        title: "Bisglycinate de fer",
        what: "Une forme chélatée du fer, bien plus douce pour l’estomac que le sulfate de fer classique.",
        why: "La première raison d’arrêter un complément de fer, ce sont les crampes et la constipation. C’est le premier point que nous avons traité.",
        inProduct: "Gouttes OSOOL",
        slug: "iron-bisglycinate-drops",
      },
    ],
    footer:
      "Les concentrations ci-dessus sont celles de la formule OSOOL. Certificat d’analyse (COA) sur demande via WhatsApp.",
  },
  coveredScalp: {
    eyebrow: "Un cuir chevelu couvert",
    title: "Un cuir chevelu couvert des heures durant n’est pas comme les autres",
    body: "Chaleur d’été, transpiration, tension continue sur la ligne frontale et eau calcaire dans beaucoup de villes : ce n’est pas l’environnement pour lequel les produits importés ont été pensés. Hijab, casquette ou casque de moto, OSOOL pense d’abord à ce cuir chevelu-là.",
    imageLabel: "Un cuir chevelu couvert",
    imageSrc: "/brand/home-covered-scalp.webp",
    imageAlt: "Femme portant un hijab dans la lumière du soir",
  },
  proof: {
    eyebrow: "Les preuves",
    title: "Des actifs nommés, des concentrations écrites, des études que l’on peut citer",
    cards: [
      {
        active: "Redensyl 3%",
        number: "+9%",
        claim: "de cheveux en phase de croissance et −17 % en phase de chute après 84 jours",
        source: "Étude du fabricant de l’actif",
        limit: "Nombre de participants limité ; étude sur l’actif, pas sur notre produit",
      },
      {
        active: "PDRN 5,000ppm",
        number: "In vitro",
        claim: "Soutien de l’activité des fibroblastes et de la réparation des tissus en laboratoire",
        source: "Littérature publiée sur le polydésoxyribonucléotide",
        limit: "Données surtout sur la peau ou par injection, pas en application sur le cuir chevelu",
      },
      {
        active: "Fer · Ferritine",
        number: "+80%",
        claim: "des cas de chute dans une étude avaient une ferritine inférieure à 70",
        source: "Études publiées à comité de lecture",
        limit: "Les données divergent : certaines études n’ont pas trouvé de différence nette",
      },
    ],
    footer:
      "Ces chiffres concernent les actifs, leurs études publiées ou les dossiers du fournisseur. Ce n’est pas un essai clinique sur le produit fini OSOOL. Les résultats varient d’une personne à l’autre. Nous le disons parce que c’est vrai, pas parce que ça fait vendre.",
    calloutTitle: "Envie de savoir où vous en êtes ?",
    calloutBody:
      "Faites doser votre ferritine dans n’importe quel laboratoire. Nous ne vendons pas ce test et n’y gagnons pas un dirham. Nous le conseillons sincèrement : les réserves baissent avant que la prise de sang classique ne montre quoi que ce soit.",
  },
  authority: {
    eyebrow: "De la science, sans bruit",
    title: "Nous ne vendons pas de l’espoir. Nous vendons de la clarté.",
    points: [
      {
        title: "La cause avant le produit",
        body: "Trois causes claires : vous choisissez celle qui vous ressemble, pas celle qui crie le plus fort.",
      },
      {
        title: "Concentration écrite",
        body: "Redensyl 3 %, PDRN 5 000 ppm, bisglycinate de fer 18 mg. Aucun « extrait naturel » mystérieux.",
      },
      {
        title: "Des preuves avec leurs limites",
        body: "Nous citons l’étude et sa limite sur la même ligne, pas seulement le chiffre qui nous arrange.",
      },
      {
        title: "Un prix clair",
        body: "Prix en dirhams, TVA et livraison comprises. Pas de surprise à la dernière étape.",
      },
    ],
  },
  standards: {
    eyebrow: "Nos standards",
    title: "Ce que « standards de pharmacie » veut dire chez OSOOL",
    intro:
      "Le mot est facile, alors nous précisons ce que nous entendons par là. Et ce qui n’est pas encore terminé, nous le disons franchement.",
    have: {
      title: "Ce à quoi nous nous engageons aujourd’hui",
      points: [
        "Chaque actif est nommé avec sa concentration chiffrée sur le flacon",
        "Un certificat d’analyse (COA) envoyé à tout client qui le demande",
        "Les limites de chaque étude, pas seulement son résultat",
        "Garantie 30 jours, remboursement intégral même flacon ouvert",
        "Un support WhatsApp qui conseille avant de vendre",
      ],
    },
    building: {
      title: "Ce qui n’est pas encore finalisé, et que nous annoncerons le moment venu",
      points: [
        "Déclaration des produits auprès des autorités sanitaires marocaines",
        "Certificat de bonnes pratiques de fabrication (BPF/GMP) de l’usine",
        "Publication des numéros et certificats sur chaque page produit",
        "Publication d’avis vérifiés de vrais clients",
      ],
    },
    note: "Nous n’affichons aucun certificat que nous n’avons pas. S’il est ici, c’est qu’il existe. S’il n’est pas finalisé, c’est écrit.",
  },
  reviews: {
    eyebrow: "Avis clients",
    title: "Ce qu’en disent ceux qui ont essayé",
    items: [],
  },
  founder: {
    eyebrow: "Qui sommes-nous",
    title: "Nous avons créé OSOOL pour qu’il existe un nom auquel faire confiance sans tout décrypter",
    paragraphs: [
      "Le marché est rempli de promesses et de photos avant/après, et manque d’une voix qui parle avec l’honnêteté d’un pharmacien.",
      "À chaque « pourquoi mes cheveux tombent ? », on vous répond avec un produit à vendre, pas avec une explication.",
      "Nous avons donc bâti une marque marocaine qui travaille avec la rigueur d’une pharmacie : nommer chaque actif, écrire sa concentration et citer les limites des preuves, pas seulement ce qui fait vendre.",
      "Nous avons commencé par les cheveux, la préoccupation la plus évidente pour beaucoup. Et si notre produit ne vous convient pas, nous vous le dirons : votre confiance vaut plus qu’une commande.",
    ],
    cta: "Lire notre histoire",
    imageLabel: "L’histoire d’OSOOL",
    imageSrc: "/brand/home-founder-osool.webp",
    imageAlt: "Experte travaillant sur le sérum OSOOL au laboratoire",
  },
  expectations: {
    eyebrow: "En toute franchise",
    title: "Ce que nous promettons, et ce que nous ne promettons pas",
    yesTitle: "Nous promettons",
    yes: [
      "Des actifs nommés avec des concentrations chiffrées",
      "Les vrais délais, pas ceux qui font vendre",
      "Les limites des études, pas seulement leurs chiffres",
      "Une garantie de 30 jours, même flacon ouvert",
      "Un support WhatsApp assuré par de vraies personnes",
    ],
    noTitle: "Nous ne promettons pas",
    no: [
      "Des résultats en une semaine",
      "Que cela marche dans tous les cas",
      "De remplacer le médecin si la chute est forte ou soudaine",
      "De ranimer un follicule mort depuis des années",
    ],
    timeline: [
      { when: "Semaines 1–2", what: "Pas de différence visible" },
      { when: "Semaines 4–8", what: "La chute diminue" },
      { when: "Semaines 8–12", what: "La densité se voit" },
    ],
  },
  guarantee: {
    eyebrow: "La garantie",
    title: "30 jours d’essai garantis, parce que la confiance se gagne",
    body: "Commandez, testez la routine un mois entier et, si vous n’êtes pas convaincu, contactez-nous sous 30 jours : nous vous remboursons selon notre politique de retour, même si le flacon est entamé. Le risque est pour nous, pas pour vous. Vous avez déjà été déçu, et c’est notre façon de dire que cette fois est différente.",
    points: [
      "Remboursement intégral sous 30 jours, même flacon ouvert",
      "Colis fermé et neutre, aucun détail visible de l’extérieur",
      "Confirmation par téléphone, uniquement pour bien vous livrer",
      "Aucune donnée bancaire demandée : vous payez en espèces à la livraison",
    ],
    imageLabel: "Le colis OSOOL",
    imageSrc: "/brand/home-guarantee-osool.webp",
    imageAlt: "Produits OSOOL dans leur colis",
  },
  faq: {
    eyebrow: "Questions fréquentes",
    title: "Avant de vous décider",
    items: [
      {
        q: "Quand verrai-je un résultat ?",
        a: "Franchement : les deux premières semaines, il n’y a souvent rien de visible, et la chute peut même augmenter un peu. C’est normal et temporaire. Elle commence à diminuer entre 4 et 8 semaines, et la densité se voit mieux entre 8 et 12. Qui vous promet une semaine vous ment.",
      },
      {
        q: "Par quel produit commencer ?",
        a: "Raie ou tempes clairsemées : le sérum. Fatigue persistante et manque de fer possible, surtout après un accouchement ou un régime : les gouttes. Cuir chevelu fatigué et racines faibles : l’ampoule. En cas de doute, faites le test rapide plus haut ou commencez par la routine complète.",
      },
      {
        q: "Pourquoi OSOOL est-elle plus chère que certains produits de pharmacie ?",
        a: "Parce que la concentration est écrite. N’importe qui peut afficher « contient du Redensyl » avec une trace. Un vrai Redensyl à 3 % coûte cher, et c’est notre premier poste de dépense. Vous payez la dose efficace, pas le nom sur la boîte.",
      },
      {
        q: "Est-ce que ça remplace le minoxidil ?",
        a: "Non. Le minoxidil est un médicament avec des preuves plus solides ; OSOOL propose des cosmétiques. Pour une chute héréditaire avancée, le minoxidil ou un dermatologue conviennent mieux. OSOOL convient à une chute débutante ou modérée, ou en complément de votre traitement après avis médical.",
      },
      {
        q: "Puis-je utiliser les trois ensemble ?",
        a: "Oui, c’est la routine complète. Le sérum le soir, les gouttes le matin, l’ampoule après chaque lavage. Aucune incompatibilité entre eux.",
      },
      {
        q: "Est-ce sûr pendant la grossesse ou l’allaitement ?",
        a: "Les gouttes ne conviennent pas aux femmes enceintes selon les données du fabricant ; nous le disons clairement au lieu de le cacher en petits caractères. Pour l’allaitement et les produits topiques, demandez l’avis de votre médecin avant toute utilisation.",
      },
      {
        q: "Comment payer ?",
        a: "Paiement à la livraison, en espèces au livreur. La livraison est gratuite et les prix sont en dirhams, TVA incluse.",
      },
      {
        q: "Quels sont les délais de livraison ?",
        a: "En général 2 à 4 jours ouvrables au Maroc selon la ville, et la livraison est gratuite pour toutes les commandes. Colis fermé et neutre.",
      },
      {
        q: "Et si ça ne me plaît pas, puis-je le renvoyer ?",
        a: "Oui, vous avez 30 jours d’essai selon notre politique de retour, même flacon ouvert. Écrivez-nous sur WhatsApp, sans complications.",
      },
      {
        q: "Les produits sont-ils authentiques ?",
        a: "Actifs nommés, concentrations écrites, emballage fermé et garantie de 30 jours avec remboursement intégral. Le certificat d’analyse (COA) est disponible sur demande via WhatsApp.",
      },
      {
        q: "La chute va-t-elle augmenter au début ?",
        a: "Une légère hausse est possible les 2 à 3 premières semaines : les cheveux faibles tombent pour laisser la place. C’est temporaire. Si cela dure plus d’un mois, contactez-nous.",
      },
      {
        q: "Que se passe-t-il si j’arrête ?",
        a: "Le résultat recule progressivement, comme avec tout produit capillaire, médicaments compris. Le follicule a besoin d’un soutien continu. C’est pourquoi nous insistons sur la régularité plus que sur la quantité.",
      },
    ],
  },
  finalCta: {
    title: "Chaque mois d’attente, un follicule s’endort un peu plus",
    sub: "Nous ne vous demandons pas de nous croire. Essayez 30 jours : le risque est pour nous.",
    cta: "Commencer à la racine",
    reassurance: "Garantie 30 jours · Livraison gratuite partout au Maroc · Colis fermé",
  },
};
