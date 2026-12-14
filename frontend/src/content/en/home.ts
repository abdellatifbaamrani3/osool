import type { Content } from "@/content";

export const home: Content["home"] = {
  hero: {
    eyebrow: "A Moroccan brand with pharmacy standards · Science before promises",
    title: "Your hair falls out every day… and nobody told you why",
    sub: "Hair loss doesn’t have one cause, it has three: a dormant follicle, empty iron stores and a tired scalp. OSOOL works on all three with named actives and concentrations printed on the bottle, without empty promises. For men and women.",
    primaryCta: "Find your cause in 30 seconds",
    secondaryCta: "See the products",
    imageLabel: "OSOOL hair and scalp care products",
    proofChips: [
      "Concentrations printed on the bottle",
      "Certificate of analysis (COA) on request",
      "30-day money-back guarantee",
    ],
  },
  credentials: {
    eyebrow: "Why trust us",
    title: "Pharmacy standards, not advertising standards",
    items: [
      {
        title: "Named ingredients",
        body: "Every active is printed with its name and its concentration. No mystery “extracts”.",
      },
      {
        title: "Certificate of analysis on request",
        body: "Want to check the formula? Ask for the certificate of analysis (COA) on WhatsApp and we’ll send it.",
      },
      {
        title: "Honest limits",
        body: "We tell you when the product helps, when it doesn’t and when to see a doctor, even if it costs us the sale.",
      },
      {
        title: "Support that advises",
        body: "Real people answer on WhatsApp and help you choose well, even for the smallest order.",
      },
    ],
    footer:
      "Declaration with the Moroccan health authorities and manufacturing certificates are not complete yet. We’ll publish the reference numbers here when they are, and not before.",
  },
  recognition: {
    title: "If this sounds like you, you’re in the right place",
    lines: [
      "You wake up to hair on the pillow and try not to think about it",
      "The shower drain clogs every time and your brush scares you",
      "Your parting got wider, or your temples and crown thinner, and you noticed before anyone else",
      "You avoid certain photo angles, certain lighting, certain haircuts",
      "You’ve tried oils, vitamins, shampoos… and it always ends the same way",
    ],
    close:
      "The problem was never you. It’s that nobody stopped to tell you exactly what the cause is.",
  },
  pain: {
    eyebrow: "What nobody says out loud",
    title: "It’s not just hair. It’s the feeling of losing control over part of yourself",
    paragraphs: [
      "You check the mirror every morning. Closer, further, different light, and you tell yourself “maybe I’m exaggerating”.",
      "Then you open a photo from two years ago… and you know you’re not.",
      "A wedding, a party, a meeting: your first thought isn’t what to wear. It’s your hair. How will it look? From which angle?",
      "And what hurts more than the shedding is that you tried, paid and waited for months, and nothing changed. Everything you tried treated the strand. Nothing went to the cause.",
    ],
    imageLabel: "In front of the mirror",
    imageSrc: "/brand/home-pain.webp",
    imageAlt: "Woman checking her hair in the mirror",
  },
  causes: {
    eyebrow: "The three causes",
    title: "Hair loss doesn’t have one cause. It has three.",
    sub: "Most products only work on one of them, which is exactly why the result never feels complete.",
    items: [
      {
        n: "1",
        title: "The follicle went dormant",
        body: "Growth signals weaken, so the hair enters the shedding phase early and never finishes its cycle. You see it at the parting and temples.",
        link: "The product that works on this cause",
        slug: "redensyl-biotin-hair-serum",
      },
      {
        n: "2",
        title: "Your stores are empty",
        body: "Low iron stores are common, especially after childbirth, dieting or heavy periods. The body cuts the “luxuries” first, and hair is the first to go.",
        link: "The product that works on this cause",
        slug: "iron-bisglycinate-drops",
      },
      {
        n: "3",
        title: "The scalp is worn out",
        body: "Heat, sweat, daily covering and tension on the roots. A tired environment around the follicle shortens the life of the hair.",
        link: "The product that works on this cause",
        slug: "pdrn-scalp-ampoule",
      },
    ],
    footer:
      "Each OSOOL product works on one cause. The full routine works on all three, and that’s what makes the difference.",
  },
  quiz: {
    eyebrow: "Quick check",
    title: "Answer two questions and we’ll tell you where to start",
    sub: "We won’t sell you all three if you don’t need them. Answer honestly and you’ll see the result right away.",
    q1: {
      label: "What do you notice most?",
      options: [
        { id: "gaps", label: "Thin areas at the parting, temples or crown" },
        { id: "shedding", label: "Heavy shedding: shower, pillow, brush" },
        { id: "scalp", label: "A tired scalp: itching, tightness or weak roots" },
      ],
    },
    q2: {
      label: "Which is closest to your situation?",
      options: [
        { id: "postpartum", label: "After childbirth, a diet or ongoing tiredness" },
        { id: "gradual", label: "Gradual thinning over years, and it runs in the family" },
        { id: "cover", label: "My head is covered most of the day, or I colour my hair often" },
      ],
    },
    resultTitle: "We suggest you start with",
    resultNote:
      "This is a suggestion based on your answers, not a medical diagnosis. If the shedding is severe or sudden, see a dermatologist first.",
    cta: "See the product",
    restart: "Start again",
    bundleLabel: "Or cover all three causes at once",
  },
  products: {
    eyebrow: "The products",
    title: "Three steps. Choose the one that sounds like you.",
    bundleTitle: "Not sure what your cause is?",
    bundleBody:
      "Start with the full routine. It covers all three causes, with the same 30-day guarantee.",
    bundleCta: "See the full routine",
  },
  failed: {
    eyebrow: "Why nothing has worked so far",
    title: "It wasn’t your fault. It was the wrong cause.",
    rows: [
      {
        tried: "Hair oils and home mixtures",
        why: "They add shine and feel good, but they don’t reach the follicle, and most add build-up on the scalp.",
      },
      {
        tried: "Biotin pills and vitamins",
        why: "Oral biotin helps if you have a real deficiency, which is rare. Low iron is far more common, and topical biotin peptide is something else entirely.",
      },
      {
        tried: "Anti-hair-loss shampoo",
        why: "It sits on the scalp for two minutes and gets rinsed off. The cause needs something that stays on and works every day.",
      },
      {
        tried: "A serum from a big store",
        why: "No active named, no concentration. You pay without knowing what you’re putting on your head.",
      },
      {
        tried: "Salon sessions and injections",
        why: "They can give a boost, but they’re expensive and stop when you stop, and nobody explains the cause so you can keep the result.",
      },
      {
        tried: "“I’ll wait… maybe it will stop by itself”",
        why: "The riskiest choice. A follicle that shrank years ago is much harder to revive than one that’s still only dormant.",
      },
    ],
    imageLabel: "OSOOL products and ingredients",
    imageSrc: "/brand/home-failed-osool.webp",
    imageAlt: "OSOOL products and their active ingredients",
  },
  system: {
    eyebrow: "The full routine",
    title: "Three steps, under two minutes a day",
    steps: [
      {
        n: "1",
        title: "Every night: the serum",
        body: "6–8 drops on the scalp and a 30-second massage. It works on the dormant follicle itself.",
      },
      {
        n: "2",
        title: "Every morning: the drops",
        body: "2 ml of iron bisglycinate, gentle on the stomach. It refills your stores from within.",
      },
      {
        n: "3",
        title: "After every wash: the ampoule",
        body: "PDRN on a towel-dried scalp. It repairs the environment around the follicle and calms tightness and itching.",
      },
    ],
    cta: "See the full routine",
    imageLabel: "The OSOOL routine in three steps",
    imageSrc: "/brand/home-hero-osool.webp",
    imageAlt: "The three products in the OSOOL routine",
    note: "Consistency matters more than quantity. One product used for 90 days beats three you forget after two weeks.",
  },
  comparison: {
    eyebrow: "Honest comparison",
    title: "Where OSOOL fits, and where it doesn’t",
    sub: "We don’t say we’re the best thing on the market. We show you the difference and you decide.",
    columns: ["OSOOL", "Minoxidil", "Oils and mixtures", "Hair transplant"],
    rows: [
      {
        label: "What is it?",
        values: [
          "Cosmetic routine with printed concentrations",
          "Topical medicine",
          "Cosmetic without concentrations",
          "Surgical procedure",
        ],
      },
      {
        label: "Concentration printed?",
        values: ["Yes, on the bottle", "Yes", "Usually not", "Not applicable"],
      },
      {
        label: "Works on the cause?",
        values: [
          "All three causes",
          "The follicle only",
          "The outside of the hair",
          "Moves hair, doesn’t stop the cause",
        ],
      },
      {
        label: "When do you see a change?",
        values: ["4–12 weeks", "8–16 weeks", "Unclear", "6–12 months"],
      },
      {
        label: "Known side effects?",
        values: [
          "Mild irritation for some",
          "Initial shedding, dryness, irritation",
          "Build-up on the scalp",
          "Surgery, recovery, scars",
        ],
      },
      {
        label: "If you stop?",
        values: [
          "Results fade gradually",
          "Results fade",
          "Often no result to begin with",
          "Transplanted hair stays, the rest keeps shedding",
        ],
      },
    ],
    honestNote:
      "Honestly: if your hair loss is severe or advanced hereditary, minoxidil or a dermatologist will do more than any cosmetic, and OSOOL doesn’t replace them. OSOOL suits early or moderate shedding, or a routine alongside your treatment.",
  },
  spotlight: {
    eyebrow: "The ingredients",
    title: "Three actives, each with its concentration printed",
    sub: "A product that hides the concentration can add a trace and still print the name. We print the number.",
    items: [
      {
        active: "Redensyl",
        conc: "3%",
        title: "Redensyl",
        what: "An active that targets stem cells in the follicle and supports the shift from the shedding phase to the growth phase.",
        why: "One of the best-known studied cosmetic alternatives, no prescription needed.",
        inProduct: "OSOOL Serum",
        slug: "redensyl-biotin-hair-serum",
      },
      {
        active: "PDRN",
        conc: "5,000ppm",
        title: "PDRN",
        what: "A DNA-derived active used for years in skin repair and recently adopted in scalp care.",
        why: "It works on the environment around the follicle, the part most products ignore.",
        inProduct: "OSOOL Ampoule",
        slug: "pdrn-scalp-ampoule",
      },
      {
        active: "Iron Bisglycinate",
        conc: "18mg",
        title: "Iron bisglycinate",
        what: "A chelated form of iron that’s much gentler on the stomach than traditional iron sulphate.",
        why: "The main reason people quit iron supplements is cramps and constipation. It’s the first thing we addressed.",
        inProduct: "OSOOL Drops",
        slug: "iron-bisglycinate-drops",
      },
    ],
    footer:
      "The concentrations above are those of the OSOOL formula. A certificate of analysis (COA) is available on request via WhatsApp.",
  },
  coveredScalp: {
    eyebrow: "A covered scalp",
    title: "A scalp that spends hours covered isn’t like any other",
    body: "Summer heat, sweat, constant tension along the hairline and hard water in many cities. That’s not the environment imported products were designed for. Hijab, cap or motorbike helmet, OSOOL starts from this scalp.",
    imageLabel: "A covered scalp",
    imageSrc: "/brand/home-covered-scalp.webp",
    imageAlt: "Woman wearing a hijab in evening light",
  },
  proof: {
    eyebrow: "The evidence",
    title: "Named ingredients, printed concentrations and studies we can point to",
    cards: [
      {
        active: "Redensyl 3%",
        number: "+9%",
        claim: "hair in the growth phase and −17% in the shedding phase after 84 days",
        source: "Study by the manufacturer of the active",
        limit: "Small number of participants, and the study is on the active, not our product",
      },
      {
        active: "PDRN 5,000ppm",
        number: "In vitro",
        claim: "Supported fibroblast activity and tissue repair in laboratory studies",
        source: "Published literature on polydeoxyribonucleotide",
        limit: "Most evidence is on skin or by injection, not applied to the scalp",
      },
      {
        active: "Iron · Ferritin",
        number: "+80%",
        claim: "of hair loss cases in one study had ferritin below 70",
        source: "Published peer-reviewed studies",
        limit: "The evidence is mixed: some studies found no clear difference",
      },
    ],
    footer:
      "These figures relate to the active ingredients and their published studies or supplier files. They are not a clinical trial on the finished OSOOL product. Results vary from person to person. We say so because it’s true, not because it sells.",
    calloutTitle: "Want to know exactly where you stand?",
    calloutBody:
      "Ask any lab for a ferritin test. We don’t sell it and we don’t earn a single dirham from it. We recommend it sincerely, because stores drop before a standard blood test shows anything.",
  },
  authority: {
    eyebrow: "Science without the noise",
    title: "We don’t sell hope. We sell clarity.",
    points: [
      {
        title: "Cause before product",
        body: "Three clear causes. You choose the one that sounds like you, not the one with the loudest ad.",
      },
      {
        title: "Printed concentration",
        body: "Redensyl 3%, PDRN 5,000 ppm, iron bisglycinate 18 mg. No mystery “natural extracts”.",
      },
      {
        title: "Evidence with its limits",
        body: "We quote the study and its limit on the same line, not just the number we like.",
      },
      {
        title: "A clear price",
        body: "Prices in dirhams, with VAT and delivery included. No surprises at the last step.",
      },
    ],
  },
  standards: {
    eyebrow: "Our standards",
    title: "What “pharmacy standards” means at OSOOL",
    intro:
      "The words are easy to say, so here is exactly what we mean. And what isn’t finished yet, we say openly.",
    have: {
      title: "What we commit to today",
      points: [
        "Every active named with its concentration printed on the bottle",
        "A certificate of analysis (COA) sent to any customer who asks",
        "The limits of every study, not just its result",
        "A 30-day full refund guarantee, even if it’s opened",
        "WhatsApp support that advises before it sells",
      ],
    },
    building: {
      title: "What isn’t complete yet, and we’ll announce when it is",
      points: [
        "Product declaration with the relevant Moroccan health authorities",
        "Good Manufacturing Practice (GMP) certificate for the factory",
        "Publishing reference numbers and certificates on every product page",
        "Publishing verified reviews from real customers",
      ],
    },
    note: "We never print a certificate we don’t have. If you see it here, it exists. If it isn’t complete, we say so.",
  },
  reviews: {
    eyebrow: "Customer reviews",
    title: "What people who tried it say",
    items: [],
  },
  founder: {
    eyebrow: "About us",
    title: "We built OSOOL so there’s one name you can trust without decoding every word",
    paragraphs: [
      "The market is full of promises and before/after ads, and short of anyone who speaks to you with a pharmacist’s honesty.",
      "Every time you ask “why is my hair falling out?” you get an answer that sells a product, not one that explains.",
      "So we built a Moroccan brand that works with the discipline of a pharmacy: name every ingredient, print its concentration and state the limits of the evidence, not just the part that sells.",
      "We started with hair because it’s the clearest concern for many people. And if our product won’t help you, we’ll tell you, because your trust is worth more than one order.",
    ],
    cta: "Read our story",
    imageLabel: "The OSOOL story",
    imageSrc: "/brand/home-founder-osool.webp",
    imageAlt: "Specialist working on the OSOOL serum in the lab",
  },
  expectations: {
    eyebrow: "To be honest",
    title: "What we promise, and what we don’t",
    yesTitle: "We promise",
    yes: [
      "Named ingredients with printed concentrations",
      "The real timeline, not the one that sells",
      "The limits of the studies, not just their numbers",
      "A 30-day guarantee, even if it’s opened",
      "WhatsApp support from real people",
    ],
    noTitle: "We don’t promise",
    no: [
      "Results in a week",
      "That it works in every case",
      "That it replaces a doctor if the shedding is severe or sudden",
      "That it revives a follicle that died years ago",
    ],
    timeline: [
      { when: "Weeks 1–2", what: "No visible difference" },
      { when: "4–8", what: "Shedding slows" },
      { when: "8–12", what: "Density shows" },
    ],
  },
  guarantee: {
    eyebrow: "The guarantee",
    title: "A 30-day trial guarantee, because trust is earned",
    body: "Order, try the routine for a full month, and if you’re not convinced contact us within 30 days and we’ll refund you under our returns policy, even if you’ve used the bottle. The risk is ours, not yours. We know you’ve been let down before, and this is our way of saying this time is different.",
    points: [
      "Full refund within 30 days, even if it’s opened",
      "Sealed, plain packaging with no details on the outside",
      "A phone call to confirm, only so we deliver it right",
      "No card details needed: you pay cash on delivery",
    ],
    imageLabel: "The OSOOL parcel",
    imageSrc: "/brand/home-guarantee-osool.webp",
    imageAlt: "OSOOL products in their delivery box",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Before you decide",
    items: [
      {
        q: "When will I see results?",
        a: "Honestly: in the first two weeks there’s usually no visible difference, and shedding may even increase a little. That’s normal and temporary. Shedding starts to slow between weeks 4 and 8, and density shows more clearly between 8 and 12. Anyone who promises a week is lying to you.",
      },
      {
        q: "Which product should I start with?",
        a: "Thin parting or temples: the serum. Ongoing tiredness and possible low iron, especially after childbirth or a diet: the drops. A tired scalp and weak roots: the ampoule. If you’re not sure, take the quick check above or start with the full routine.",
      },
      {
        q: "Why does OSOOL cost more than some pharmacy products?",
        a: "Because the concentration is printed. Any product can say “contains Redensyl” with a trace of it. Real 3% Redensyl is expensive, and it’s our biggest cost. You pay for the effective dose, not the name on the box.",
      },
      {
        q: "Does it replace minoxidil?",
        a: "No. Minoxidil is a medicine with stronger evidence, and OSOOL makes cosmetics. For advanced hereditary hair loss, minoxidil or a dermatologist is a better fit. OSOOL suits early or moderate shedding, or a routine alongside your treatment after asking your doctor.",
      },
      {
        q: "Can I use all three together?",
        a: "Yes, that’s the full routine. Serum at night, drops in the morning and the ampoule after every wash. They don’t conflict with each other.",
      },
      {
        q: "Is it safe while pregnant or breastfeeding?",
        a: "The drops are not suitable during pregnancy according to the manufacturer. We say it plainly rather than hiding it in small print. For breastfeeding and for the topical products, ask your doctor before any use.",
      },
      {
        q: "How do I pay?",
        a: "Cash on delivery: you pay the courier when your order arrives. Delivery is free and prices are in dirhams, VAT included.",
      },
      {
        q: "How long does delivery take?",
        a: "Usually 2–4 working days within Morocco depending on the city, and delivery is free on every order. The packaging is sealed and plain.",
      },
      {
        q: "If I don’t like it, can I return it?",
        a: "Yes, you have a 30-day trial guarantee under our written returns policy, even if it’s opened. Message us on WhatsApp and we’ll sort it out simply.",
      },
      {
        q: "Are the products genuine?",
        a: "Named ingredients, printed concentrations, sealed packaging and a 30-day full refund guarantee. A certificate of analysis (COA) is available on request via WhatsApp.",
      },
      {
        q: "Will shedding increase at first?",
        a: "A small increase is possible in the first 2–3 weeks, because weak hairs fall to make room for new ones. It’s temporary. If it lasts more than a month, contact us.",
      },
      {
        q: "What happens if I stop?",
        a: "Results fade gradually, as with any hair product, medicines included. The follicle needs ongoing support. That’s why we focus on consistency more than quantity.",
      },
    ],
  },
  finalCta: {
    title: "Every month you wait, the follicle sleeps a little deeper",
    sub: "We’re not asking you to believe us. Try it for 30 days. The risk is ours.",
    cta: "Start at the root",
    reassurance: "30-day guarantee · Free delivery across Morocco · Sealed packaging",
  },
};
