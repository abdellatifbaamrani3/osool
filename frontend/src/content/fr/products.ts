import type { ProductsText } from "../products";

export const productsText: ProductsText = {
  offerTitles: ["1 unité", "2 unités", "3 unités"],
  mostPopular: "Le plus choisi",
  bestValue: "Meilleur prix",
  items: {
    "redensyl-biotin-hair-serum": {
      name: "Sérum Redensyl 3 % et biotine",
      shortName: "Sérum OSOOL",
      imageAlt: "Sérum OSOOL au Redensyl 3 % et à la biotine",
      pageAlts: {
        hero: "Sérum OSOOL Redensyl 3 % et biotine sur marbre avec ses actifs",
        mechanism: "Illustration du follicule pileux et de l’action du sérum OSOOL",
        howto: "Application du sérum OSOOL sur le cuir chevelu",
      },
      subtitle: "Zones clairsemées et chute de cheveux",
      hook: "Il agit sur le follicule, pas sur le cheveu",
      causeName: "Le follicule endormi",
      benefits: [
        "Redensyl 3 % : la concentration est écrite, pas un simple « contient »",
        "Cible le follicule endormi et l’aide à revenir en phase de croissance",
        "Première différence sur la chute quotidienne entre 4 et 8 semaines d’usage régulier",
        "Léger et vite absorbé : ne graisse pas les cheveux, sans rinçage",
      ],
      mechanismTitle: "Il agit sur le follicule, pas sur le cheveu",
      mechanismSteps: [
        {
          title: "Le cycle naturel",
          body: "Chaque cheveu suit un cycle : croissance, transition, chute. Perdre 50 à 100 cheveux par jour est normal.",
        },
        {
          title: "Ce qui a changé chez vous",
          body: "La part de cheveux en chute augmente, celle en croissance diminue. On ne le voit pas en un jour, mais sur une photo d’il y a deux ans.",
        },
        {
          title: "Ce que fait le sérum",
          body: "Le Redensyl aide les follicules endormis à repasser en phase de croissance, ce qui améliore l’équilibre entre les deux.",
        },
      ],
      ingredients: [
        {
          name: "Redensyl",
          conc: "3%",
          role: "Cible les cellules souches du follicule et soutient le passage de la chute à la croissance",
        },
        {
          name: "Biotinoyl Tripeptide-1",
          conc: "0.5%",
          role: "Peptide de biotine topique : soutient l’ancrage du cheveu dans le follicule",
        },
        {
          name: "Panthenol",
          conc: "2%",
          role: "Hydrate le cuir chevelu, réduit la sécheresse et la casse",
        },
        {
          name: "Niacinamide",
          conc: "2%",
          role: "Soutient la microcirculation en surface du cuir chevelu",
        },
        { name: "Caffeine", conc: "0.5%", role: "Soutient l’activité du cuir chevelu" },
      ],
      evidence: [
        {
          number: "+9%",
          claim: "de cheveux en phase de croissance après 84 jours avec l’actif à 3 %",
          source: "Dossier du fabricant du Redensyl (Givaudan/Induchem)",
          limit: "Étude sur l’actif, peu de participants, pas sur notre produit fini",
        },
        {
          number: "−17%",
          claim: "de cheveux en phase de chute",
          source: "Même dossier clinique du fournisseur",
          limit: "Les résultats varient d’une personne à l’autre",
        },
        {
          number: "Topique",
          claim: "Le peptide de biotine a soutenu l’ancrage du cheveu dans les études de son développeur",
          source: "Dossier fournisseur (Sederma) du Biotinoyl Tripeptide-1",
          limit: "Études du fournisseur, non indépendantes, et différent des comprimés de biotine",
        },
      ],
      evidenceFooter:
        "Ces chiffres concernent les actifs et leurs études, pas un essai clinique sur le produit fini OSOOL. Nous le disons parce que c’est vrai, pas parce que ça fait vendre.",
      timeline: [
        {
          when: "2 premières semaines",
          what: "Cuir chevelu plus net et plus léger, le travail de fond commence.",
        },
        {
          when: "3–4 semaines",
          what: "Les cheveux faibles laissent la place : la chute peut sembler un peu plus forte.",
        },
        {
          when: "4–8 semaines",
          what: "La chute quotidienne commence à diminuer, premier résultat perceptible.",
        },
        {
          when: "8–12 semaines",
          what: "De nouveaux cheveux apparaissent à la raie, la densité se voit mieux.",
        },
      ],
      howtoTitle: "Une minute par jour",
      howtoSteps: [
        "6 à 8 gouttes sur cuir chevelu sec ou humide (sur la peau, pas sur les cheveux)",
        "Séparez les cheveux en raies, déposez les gouttes et massez 30 secondes",
        "Une fois par jour, le soir, sans rinçage",
        "Avec l’ampoule : l’ampoule après le lavage, le sérum le soir",
      ],
      safety: [
        "Usage externe, sur le cuir chevelu uniquement",
        "Évitez les yeux. En cas de contact, rincez abondamment",
        "Ne pas utiliser sur une plaie ou une inflammation active",
        "Enceinte ou allaitante : demandez l’avis de votre médecin",
        "Chute forte ou soudaine : consultez un dermatologue",
        "Test cutané : une goutte derrière l’oreille, 24 h avant la première utilisation",
      ],
      faq: [
        {
          q: "Est-ce que ça remplace le minoxidil ?",
          a: "Non. Le minoxidil est un médicament avec des preuves plus solides ; OSOOL est un sérum cosmétique aux actifs étudiés. Pour une chute héréditaire avancée, le minoxidil ou un dermatologue conviennent mieux. Pour les associer, demandez d’abord à votre médecin.",
        },
        {
          q: "Pourquoi est-il plus cher que d’autres sérums ?",
          a: "Parce que la concentration est écrite. N’importe qui peut afficher « contient du Redensyl » avec une trace inutile. Un vrai Redensyl à 3 % coûte cher, et c’est notre premier poste de dépense. Vous payez la dose, pas le nom.",
        },
        {
          q: "C’est la même chose que les comprimés de biotine ?",
          a: "Non. Les comprimés ne servent qu’en cas de vraie carence, ce qui est rare. Le sérum contient un peptide de biotine topique qui agit sur l’ancrage du cheveu. C’est tout autre chose.",
        },
        {
          q: "La chute va-t-elle augmenter au début ?",
          a: "Une légère hausse est possible les 2 à 3 premières semaines, car les cheveux faibles laissent la place. C’est temporaire. Si cela dure plus d’un mois, écrivez-nous sur WhatsApp.",
        },
        {
          q: "Combien de flacons me faut-il ?",
          a: "Il faut au moins deux mois, donc deux flacons. Trois couvrent 12 semaines, la durée qui permet de juger équitablement. Un seul ne suffit pas.",
        },
        {
          q: "Et si j’arrête ?",
          a: "Le résultat recule progressivement, comme avec tout produit capillaire, médicaments compris. Le follicule a besoin d’un soutien continu.",
        },
        {
          q: "Convient-il aux hommes et aux femmes ?",
          a: "Oui, la formule est la même. C’est le type de chute qui change : plutôt les tempes et le sommet chez l’homme, la raie qui s’élargit chez la femme.",
        },
        {
          q: "Et si ça ne me plaît pas ?",
          a: "Vous avez 30 jours d’essai avec remboursement intégral selon notre politique de retour, même flacon ouvert et entamé.",
        },
      ],
      recognition: [
        "Vous voyez un vide à la raie ou aux tempes, plus étroit il y a un an",
        "Vous choisissez une coupe pour cacher, pas pour vous plaire",
        "La brosse et le siphon vous rappellent chaque jour que ça continue",
        "Vous avez essayé des sérums sans concentration indiquée : payé, attendu, rien vu",
      ],
      comparisonTitle: "Pourquoi pas du minoxidil ?",
      comparisonNote:
        "Le minoxidil est un médicament et ses preuves sont plus solides, nous ne le nions pas. Mais il a des effets connus (sécheresse, irritation, chute initiale) et demande un usage permanent. Le sérum OSOOL est une option cosmétique à la concentration écrite : plus légère, sans ordonnance, adaptée à une chute débutante ou modérée. Si votre cas est avancé, voyez d’abord un médecin.",
      durations: [
        "1 mois",
        "2 mois, le temps de voir la différence",
        "3 mois, la routine complète",
      ],
    },
    "iron-bisglycinate-drops": {
      name: "Gouttes de bisglycinate de fer 18 mg",
      shortName: "Gouttes OSOOL",
      imageAlt: "Gouttes OSOOL, bisglycinate de fer 18 mg, vitamine C, folate et B12",
      pageAlts: {
        hero: "Gouttes de fer OSOOL 18 mg avec vitamine C, folate et B12",
        mechanism: "Illustration des actifs des gouttes de fer et du soutien des réserves",
        howto: "Utilisation des gouttes de fer OSOOL avec de l’eau et de la vitamine C",
      },
      subtitle: "Soutien des réserves et de l’énergie",
      hook: "La chute ne s’arrête pas si les réserves sont vides",
      causeName: "Les réserves vides",
      benefits: [
        "Bisglycinate de fer 18 mg : bien plus doux pour l’estomac que le sulfate de fer",
        "Gouttes à dose précise de 2 ml : rien à avaler, pas de goût métallique lourd",
        "La vitamine C améliore l’absorption, avec B12 et folate pour l’énergie",
        "Pensées pour tenir 90 jours, car un complément arrêté au bout d’un mois ne sert à rien",
      ],
      mechanismTitle: "La chute ne s’arrête pas si les réserves sont vides",
      mechanismSteps: [
        {
          title: "Le fer ne sert pas qu’au sang",
          body: "Le follicule compte parmi les cellules qui se divisent le plus vite. Il a besoin de fer en continu.",
        },
        {
          title: "Le corps a ses priorités",
          body: "Quand les réserves baissent, le fer va d’abord au cœur, au cerveau et aux muscles. Les cheveux passent en dernier, comme un « luxe ».",
        },
        {
          title: "Pourquoi le bisglycinate ?",
          body: "Il est plus doux pour l’estomac que le sulfate de fer. Crampes et constipation sont la première raison d’abandon, et le premier problème que nous avons traité.",
        },
      ],
      ingredients: [
        {
          name: "Iron (bisglycinate)",
          conc: "18 mg",
          role: "Forme chélatée, plus douce pour l’estomac que le sulfate de fer classique",
        },
        {
          name: "Vitamin C",
          conc: "60–80 mg",
          role: "Améliore l’absorption du fer non héminique",
        },
        {
          name: "Vitamin B12",
          conc: "2.4 µg",
          role: "Contribue à la formation des globules rouges et à l’énergie",
        },
        {
          name: "Folate (B9)",
          conc: "200–400 µg",
          role: "Contribue à la division cellulaire",
        },
      ],
      evidence: [
        {
          number: "+80%",
          claim: "des patientes avec une chute de type féminin avaient une ferritine inférieure à 70 dans une étude",
          source: "Park et al., Journal of Korean Medical Science (2013)",
          limit: "Données divergentes : certaines études n’ont pas trouvé de différence nette",
        },
        {
          number: "Fréquent",
          claim: "Le manque de fer est très courant chez les femmes en âge de procréer",
          source: "Nombreuses publications médicales",
          limit: "Les gouttes soutiennent les réserves et l’énergie, ce n’est pas un traitement de la chute",
        },
      ],
      evidenceFooter:
        "Ici, la science n’est pas tranchée à 100 %. Notre position : les gouttes soutiennent les réserves et l’énergie. Pour savoir où vous en êtes, faites doser votre ferritine. Nous ne vendons pas ce test et n’y gagnons pas un dirham.",
      timeline: [
        {
          when: "2 premières semaines",
          what: "L’énergie commence à s’améliorer chez beaucoup de personnes carencées.",
        },
        {
          when: "Semaine 4",
          what: "Plus de tonus et de concentration, les réserves se reconstituent.",
        },
        {
          when: "8–12 semaines",
          what: "L’effet sur les cheveux commence à se voir une fois les réserves remplies.",
        },
        { when: "3 mois", what: "Le délai réaliste pour reconstituer les réserves." },
      ],
      howtoTitle: "2 ml par jour… au bon moment",
      howtoSteps: [
        "2 ml à la pipette une fois par jour, à jeun ou entre les repas",
        "Avec de l’eau ou un jus d’agrumes : la vitamine C améliore l’absorption",
        "Thé, café, lait et calcium à deux heures d’écart : ils bloquent l’absorption",
        "Continuez au moins 8 à 12 semaines. Les réserves ne se refont pas en une semaine",
      ],
      howtoWarning:
        "Complément alimentaire, pas un médicament. À tenir strictement hors de portée des enfants : un surdosage en fer est très dangereux pour eux.",
      safety: [
        "Complément alimentaire, pas un médicament : ne sert ni à diagnostiquer ni à traiter une maladie",
        "Ne convient pas aux femmes enceintes ni aux nouveau-nés selon le fabricant",
        "À tenir strictement hors de portée des enfants",
        "Ne pas dépasser la dose recommandée",
        "Ne pas associer à un autre complément de fer sans avis médical",
        "Allaitement : demandez d’abord l’avis de votre médecin",
        "Surcharge en fer, maladie du foie ou des reins : uniquement sur avis médical",
        "Peut noircir les selles : normal avec les compléments de fer",
      ],
      faq: [
        {
          q: "Mon analyse est normale, pourquoi en prendre ?",
          a: "Beaucoup d’analyses mesurent l’hémoglobine, pas la ferritine. Les réserves baissent des mois avant le sang : on peut être « normal » sur le papier avec des réserves vides. Demandez précisément un dosage de la ferritine.",
        },
        {
          q: "Je suis enceinte, puis-je en prendre ?",
          a: "Non. Le fabricant indique qu’il ne convient pas aux femmes enceintes, et nous le disons clairement. Si vous êtes enceinte ou prévoyez de l’être, demandez à votre médecin un fer adapté.",
        },
        {
          q: "Pourquoi plus cher que le fer de pharmacie ?",
          a: "La plupart sont du sulfate de fer : bien moins cher, mais crampes et constipation poussent beaucoup de gens à arrêter en quelques semaines. Le bisglycinate coûte plus cher ; son avantage est de pouvoir tenir 90 jours.",
        },
        {
          q: "Les compléments de fer me font mal à l’estomac",
          a: "C’est pour cela que nous avons choisi le bisglycinate. En cas de gêne légère les premiers jours, prenez-le avec un repas léger, sans lait, thé ni café.",
        },
        {
          q: "Quand verrai-je un effet sur les cheveux ?",
          a: "Le fer est plus lent que le sérum : 3 mois au minimum. L’énergie d’abord, les cheveux ensuite. Nous le conseillons avec le sérum, pas à sa place.",
        },
        {
          q: "Les hommes en ont-ils besoin ?",
          a: "Bien moins que les femmes. Le manque de fer est plus rare chez l’homme et, s’il est avéré, il faut en chercher la cause avec un médecin. N’en prenez pas sans analyse.",
        },
      ],
      recognition: [
        "Après un accouchement ou un régime, vos cheveux ne sont pas redevenus comme avant",
        "Toujours fatigué, et même avec une analyse « normale » quelque chose cloche",
        "Vos règles sont abondantes, ou vous mangez peu de viande",
        "Vous avez arrêté le fer de pharmacie à cause des crampes ou de la constipation",
      ],
      comparisonTitle: "Pourquoi pas le fer classique de pharmacie ?",
      comparisonNote:
        "Si vous supportez bien le sulfate de fer, prenez-le : il est moins cher et efficace. Le problème, c’est que beaucoup ne vont pas au bout : crampes, constipation, nausées. Un complément arrêté après 3 semaines ne reconstitue pas des réserves qui demandent 3 mois. Vous payez la régularité, pas un « meilleur » fer.",
      durations: [
        "1 mois",
        "2 mois, les réserves ont besoin de temps",
        "3 mois, le délai réaliste pour refaire les réserves",
      ],
    },
    "pdrn-scalp-ampoule": {
      name: "Ampoule PDRN réparatrice du cuir chevelu",
      shortName: "Ampoule OSOOL",
      imageAlt: "Ampoule OSOOL au PDRN pour le cuir chevelu",
      pageAlts: {
        hero: "Ampoule OSOOL au PDRN avec ses actifs apaisants",
        mechanism: "Illustration du cuir chevelu et des racines avec le PDRN",
        howto: "Application de l’ampoule OSOOL PDRN directement sur le cuir chevelu",
      },
      subtitle: "Cuir chevelu fatigué et racines faibles",
      hook: "Un cuir chevelu fatigué ne donne pas de cheveux forts",
      causeName: "Le cuir chevelu fatigué",
      benefits: [
        "PDRN à 5 000 ppm : une technologie coréenne de réparation de la peau",
        "Agit sur l’environnement du follicule, la partie que la plupart des produits ignorent",
        "Stylo à embout précis : va droit au cuir chevelu sans mouiller les cheveux",
        "Légère et vite absorbée : ne colle pas, n’alourdit pas les racines",
      ],
      mechanismTitle: "Un cuir chevelu fatigué ne donne pas de cheveux forts",
      mechanismSteps: [
        {
          title: "Le cuir chevelu, c’est de la peau",
          body: "Et elle se fatigue : chaleur, transpiration, tête couverte, colorations, tension continue sur les racines.",
        },
        {
          title: "Une peau fatiguée raccourcit le cycle",
          body: "Un environnement irrité ou sec autour du follicule fait entrer le cheveu trop tôt en phase de chute.",
        },
        {
          title: "Ce que fait le PDRN",
          body: "Cet actif dérivé de l’ADN est utilisé pour réparer la peau. Il soutient l’environnement du follicule au lieu de stimuler le cheveu lui-même. C’est là la différence.",
        },
      ],
      ingredients: [
        {
          name: "PDRN (Sodium DNA)",
          conc: "5,000 ppm",
          role: "Soutient la réparation des tissus du cuir chevelu et l’environnement du follicule",
        },
        { name: "Panthenol", conc: "2%", role: "Hydrate et apaise le cuir chevelu irrité" },
        {
          name: "Niacinamide",
          conc: "2%",
          role: "Soutient la barrière cutanée et la microcirculation en surface",
        },
        { name: "Caffeine", conc: "0.5%", role: "Soutient l’activité du cuir chevelu" },
        {
          name: "Centella Asiatica",
          conc: "1%",
          role: "Apaisant reconnu des peaux irritées",
        },
      ],
      evidence: [
        {
          number: "In vitro",
          claim: "Le PDRN a soutenu l’activité des fibroblastes et la réparation des tissus en laboratoire",
          source: "Littérature publiée sur le polydésoxyribonucléotide",
          limit: "Données surtout sur la peau ou par injection, pas en application sur le cuir chevelu",
        },
        {
          number: "Limité",
          claim: "L’usage du PDRN sur le cuir chevelu est bien plus récent que sur la peau",
          source: "Revues récentes en dermatologie esthétique",
          limit: "Pas de grand essai clinique sur le PDRN topique pour les cheveux, nous le disons franchement",
        },
        {
          number: "Soutien",
          claim: "Caféine et niacinamide ont des données plus anciennes sur l’environnement du cuir chevelu",
          source: "Études à comité de lecture sur les actifs",
          limit: "Un soutien de l’environnement du follicule, pas une repousse",
        },
      ],
      evidenceFooter:
        "Le PDRN est prometteur, mais ses preuves sur le cuir chevelu restent limitées. Nous le vendons comme un soin réparateur, pas comme un traitement de repousse. C’est notre produit le moins étayé par des preuves, et nous vous le disons en face.",
      timeline: [
        {
          when: "Première utilisation",
          what: "Sensation fraîche et confortable, cuir chevelu plus calme.",
        },
        {
          when: "2 premières semaines",
          what: "Démangeaisons et tension diminuent chez beaucoup de personnes.",
        },
        {
          when: "3–4 semaines",
          what: "Le cuir chevelu se stabilise, les racines semblent plus fortes au coiffage.",
        },
        {
          when: "Dans la durée",
          what: "Un cuir chevelu confortable et un environnement sain pour le follicule.",
        },
      ],
      howtoTitle: "Après chaque lavage, trente secondes",
      howtoSteps: [
        "Sur un cuir chevelu propre, essoré à la serviette",
        "Tournez la base et posez l’embout directement sur le cuir chevelu",
        "Répartissez en lignes sur les zones clairsemées et massez doucement",
        "Sans rinçage. Avec le sérum : l’ampoule après le lavage, le sérum le soir",
      ],
      howtoWarning:
        "Ne pas utiliser sur une plaie ou une inflammation active, ni juste après une tricopigmentation. Refermez le stylo après chaque usage.",
      safety: [
        "Usage externe, sur le cuir chevelu uniquement",
        "Évitez les yeux et les plaies ouvertes",
        "Allergie aux dérivés de poisson : vérifiez la liste des ingrédients",
        "Enceinte ou allaitante : demandez l’avis de votre médecin",
        "Ne pas associer en même temps à un appareil chauffant ou lumineux pour le cuir chevelu",
        "Test cutané : une goutte derrière l’oreille, 24 h avant la première utilisation",
      ],
      faq: [
        {
          q: "Le PDRN, c’est quoi ?",
          a: "Un actif dérivé de l’ADN, utilisé depuis des années en Corée pour réparer la peau et récemment adopté pour le cuir chevelu. Il agit sur la peau autour du follicule, pas sur le cheveu lui-même.",
        },
        {
          q: "Pourquoi le vendre si les preuves sont limitées ?",
          a: "Parce que c’est notre position sur chaque produit. L’actif a une base scientifique en réparation de la peau, et les données sur le cuir chevelu sont encore récentes. Nous vous disons où s’arrêtent les preuves et vous décidez, avec 30 jours de garantie.",
        },
        {
          q: "Est-ce que ça remplace le sérum ?",
          a: "Non. Le sérum agit sur le follicule, l’ampoule répare l’environnement autour. Les deux se complètent, sans incompatibilité.",
        },
        {
          q: "Y a-t-il des aiguilles ?",
          a: "Non. L’embout dépose le liquide directement sur le cuir chevelu, sans piqûre. Une légère fraîcheur est normale.",
        },
        {
          q: "Compatible avec un hijab ou une casquette ?",
          a: "Oui. Elle s’absorbe vite et ne colle pas : vous pouvez vous couvrir la tête quelques minutes après.",
        },
        {
          q: "Et après une greffe ?",
          a: "Pas juste après. Voyez d’abord avec votre médecin quand commencer : le cuir chevelu opéré demande un protocole particulier.",
        },
      ],
      recognition: [
        "Tension, chaleur ou démangeaisons en fin de journée",
        "Des racines faibles qui cèdent au coiffage ou en attachant les cheveux",
        "Tête couverte, chaleur et colorations répétées : votre cuir chevelu est à bout",
        "Des sérums sans effet, et la cause est peut-être le cuir chevelu lui-même",
      ],
      comparisonTitle: "Pourquoi pas une séance de mésothérapie ?",
      comparisonNote:
        "Les séances en cabinet sont plus fortes et plus rapides, nous ne le nions pas. Mais elles coûtent bien plus cher, demandent des rendez-vous, et beaucoup s’arrêtent après deux. L’ampoule est une routine à la maison pour une fraction du prix. Elle ne remplace pas les séances si votre cas les exige, mais c’est une bonne base dans la durée.",
      durations: [
        "1 mois",
        "2 mois, le cuir chevelu a besoin de régularité",
        "3 mois, la routine complète",
      ],
    },
  },
};
