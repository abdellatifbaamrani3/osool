import type { Content } from "@/content";

export const pages: Content["pages"] = {
  launch: {
    metaTitle: "OSOOL Serum",
    metaDescription:
      "The OSOOL hair and scalp care serum. Ingredients printed on the bottle, delivery across Morocco and cash on delivery.",
    eyebrow: "Cosmetic hair and scalp care",
    title: "OSOOL Serum",
    sub: "Ingredients printed on the bottle. Delivery across Morocco. Pay at your door.",
    imageAlt: "A bottle of OSOOL serum on marble",
    benefits: [
      "Redensyl 3%, with the concentration printed on the bottle",
      "Hydrates the scalp and keeps it in good condition",
      "Supports the look of fuller hair",
      "Light and fast-absorbing: doesn’t weigh hair down",
    ],
    ingredientsTitle: "What’s in it, and at what concentration",
    ingredients: [
      { name: "Redensyl", conc: "3%", role: "Care active that targets the roots" },
      {
        name: "Biotinoyl Tripeptide-1",
        conc: "0.5%",
        role: "Topical biotin peptide for hair care",
      },
      { name: "Panthenol", conc: "2%", role: "Hydrates the scalp and reduces dryness" },
      { name: "Niacinamide", conc: "2%", role: "Supports the look of the scalp" },
      { name: "Caffeine", conc: "0.5%", role: "Supports scalp activity" },
    ],
    howtoTitle: "How to use",
    howtoSteps: [
      "6–8 drops on the scalp, not along the hair",
      "Massage gently for 30 seconds",
      "Once a day, at night. No rinsing needed",
    ],
    safetyTitle: "Safe use",
    safety: [
      "For external use on the scalp only",
      "Avoid the eyes. If it gets in, rinse with plenty of water",
      "Pregnant or breastfeeding: ask your doctor before use",
      "Patch test: a drop behind the ear 24 hours before first use",
    ],
    faqTitle: "Common questions",
    faq: [
      { q: "Does it suit men and women?", a: "Yes. The formula is the same." },
      {
        q: "How long does a bottle last?",
        a: "About a month with daily use. The 2-unit offer covers two months.",
      },
      {
        q: "What if it doesn’t suit me?",
        a: "You have a 30-day trial guarantee under our returns policy, even if you’ve opened it.",
      },
      {
        q: "How do I pay?",
        a: "Cash to the courier on delivery. Prices are in dirhams and include VAT.",
      },
    ],
    footerBlurb:
      "OSOOL, a Moroccan hair care brand. Ingredients printed on the bottle, delivery across Morocco and cash on delivery.",
    durations: ["1 month", "2 months", "3 months"],
  },
  pdp: {
    metaSuffix: "Cash on delivery and a 30-day guarantee.",
    badge: "Pharmacy standards, in writing",
    quickTrust: [
      { title: "Fast, free delivery", sub: "2–4 days in Morocco" },
      { title: "Cash on delivery", sub: "Pay at your door" },
      { title: "30-day guarantee", sub: "Full refund" },
    ],
    heroPill: "Free delivery · Pay cash when it arrives",
    offerTitle: "Choose your offer:",
    offerNote: "Free delivery · VAT included",
    perDay: "That’s about {price} {currency} a day",
    bundleNote: "Bundle price, free delivery",
    singleNote: "Free delivery",
    codSuffix: "(cash on delivery)",
    problem: {
      eyebrow: "If this is you, you’re in the right place",
      title: "We went to the root of the problem",
      sub: "No empty promises or mystery mixes: clear steps and printed concentrations.",
      problemLabel: "What you’re living with",
      problemFooter:
        "It’s worrying, and many solutions don’t even tell you the concentration of what you’re using.",
      solutionLabel: "The OSOOL answer, to pharmacy standards",
      solutionCta: "Start now",
    },
    mechanism: { eyebrow: "How it works, exactly", image: "How it works" },
    ingredients: {
      eyebrow: "Active ingredients",
      title: "What’s in it, and at what concentration",
      sub: "No vague “natural extracts”. Every active is listed by its scientific name and concentration.",
    },
    evidence: {
      eyebrow: "The evidence",
      title: "The figures… and their limits",
      sub: "We tell you where the evidence starts and where it ends. Science before advertising.",
    },
    ferritin: {
      title: "Our honest advice before you buy:",
      body: "Ask any lab for a ferritin (iron stores) test. We don’t sell it and don’t earn a dirham from it. We recommend it so you know exactly where you stand.",
    },
    comparison: {
      eyebrow: "An honest comparison",
      title: "How is OSOOL different from random oils and vitamins?",
      sub: "The difference between a printed concentration and an advertising promise.",
      columns: ["Criterion", "OSOOL 🌿", "Common oils", "Random pills"],
      rows: [
        ["Printed concentrations", "✓ Clearly printed", "— Unknown", "Rarely"],
        ["Works on the cause", "✓ Targets the cause", "The strand only", "Sometimes"],
        ["Studies on the actives", "✓ Sources and limits", "— Rare", "Rarely"],
        ["Cash on delivery", "✓ Cash to the courier", "Varies", "Varies"],
        ["Realistic timelines", "✓ Stated openly", "Often promises", "Often promises"],
        ["30-day guarantee", "✓ Money back", "Rarely", "Rarely"],
      ],
    },
    timeline: {
      eyebrow: "Your journey with OSOOL",
      title: "What to expect, week by week",
      sub: "Daily consistency is what matters. Here’s the road map.",
      footer:
        "Consistency is everything, which is why the 2 and 3-month offers cost less per unit.",
      cta: "Choose your offer",
    },
    howto: { eyebrow: "How to use it", image: "How to use" },
    delivery: {
      eyebrow: "Delivery and payment",
      title: "Getting your order is simple",
      steps: [
        {
          title: "1. Confirmation call",
          body: "We call you (9:00–21:00) to confirm the address before preparing your parcel.",
        },
        {
          title: "2. Cash on delivery",
          body: "Pay the courier in cash at your door, with no card details needed.",
        },
        {
          title: "3. Sealed, plain packaging",
          body: "Your order arrives in plain packaging with no product details on the outside.",
        },
      ],
    },
    system: {
      eyebrow: "The full routine",
      title: "Want to cover all three causes?",
      sub: "Complete your routine with the products that work on the other two.",
    },
    safetyTitle: "Safety and recommended use",
    faq: { eyebrow: "Questions and answers", title: "Everything you’re wondering before you order" },
    final: { badge: "30-day trial guarantee", title: "Ready to start at the root?" },
  },
  collection: {
    metaDescription:
      "Three steps for scalp and root care: serum, drops and ampoule. Choose your cause or start with the full routine.",
    title: "Three steps. Choose the one that fits you.",
    sub: "Each product works on one cause. The full routine covers all three.",
    unsureTitle: "Not sure what your cause is?",
    unsureBody:
      "Start with the full routine: serum + drops + ampoule. 30-day guarantee and cash on delivery.",
    unsureCta: "Start with the serum",
  },
  contact: {
    title: "Contact us",
    sub: "We reply on WhatsApp during working hours, before and after your order. You can also email us.",
  },
  about: {
    metaTitle: "About us",
    metaDescription:
      "OSOOL is a Moroccan supplement and hair care brand working to pharmacy standards: named ingredients, printed concentrations and a certificate of analysis on request.",
  },
};
