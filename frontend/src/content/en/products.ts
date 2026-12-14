import type { ProductsText } from "../products";

export const productsText: ProductsText = {
  offerTitles: ["1 unit", "2 units", "3 units"],
  mostPopular: "Most popular",
  bestValue: "Best value",
  items: {
    "redensyl-biotin-hair-serum": {
      name: "Redensyl 3% & Biotin Hair Serum",
      shortName: "OSOOL Serum",
      imageAlt: "OSOOL Serum with 3% Redensyl and biotin",
      pageAlts: {
        hero: "OSOOL Redensyl 3% and biotin serum on marble with its active ingredients",
        mechanism: "Illustration of the hair follicle and how the OSOOL serum supports it",
        howto: "Applying the OSOOL serum to the scalp",
      },
      subtitle: "For thinning areas and hair loss",
      hook: "It works on the follicle, not the strand",
      causeName: "The dormant follicle",
      benefits: [
        "Redensyl 3%: the concentration is printed, not just “contains”",
        "Targets the dormant follicle and helps it return to the growth phase",
        "First change in daily shedding between 4 and 8 weeks of regular use",
        "Light and fast-absorbing: doesn’t leave hair greasy, no rinsing needed",
      ],
      mechanismTitle: "It works on the follicle, not the strand",
      mechanismSteps: [
        {
          title: "The natural cycle",
          body: "Every hair goes through a cycle: growth, transition, shedding. Losing 50–100 hairs a day is normal and nothing to worry about.",
        },
        {
          title: "What changed for you",
          body: "More hair is shedding and less is growing. You don’t notice it in a day. You notice it in a photo from two years ago.",
        },
        {
          title: "What the serum does",
          body: "Redensyl helps dormant follicles move back to the growth phase, improving the balance between the two.",
        },
      ],
      ingredients: [
        {
          name: "Redensyl",
          conc: "3%",
          role: "Targets stem cells in the follicle and supports the shift from shedding to growth",
        },
        {
          name: "Biotinoyl Tripeptide-1",
          conc: "0.5%",
          role: "Topical biotin peptide that supports how hair anchors in the follicle",
        },
        {
          name: "Panthenol",
          conc: "2%",
          role: "Hydrates the scalp and reduces dryness and breakage",
        },
        {
          name: "Niacinamide",
          conc: "2%",
          role: "Supports surface circulation in the scalp",
        },
        { name: "Caffeine", conc: "0.5%", role: "Supports scalp activity" },
      ],
      evidence: [
        {
          number: "+9%",
          claim: "hair in the growth phase after 84 days with the active at 3%",
          source: "Redensyl manufacturer’s file (Givaudan/Induchem)",
          limit: "Study on the active with few participants, not on our finished product",
        },
        {
          number: "−17%",
          claim: "hair in the shedding phase",
          source: "The same supplier clinical file",
          limit: "Results vary from person to person",
        },
        {
          number: "Topical",
          claim: "The biotin peptide supported hair anchoring in its developer’s studies",
          source: "Supplier file (Sederma) for Biotinoyl Tripeptide-1",
          limit: "Supplier studies, not independent trials, and it isn’t the same as biotin pills",
        },
      ],
      evidenceFooter:
        "The figures relate to the active ingredients and their studies, not a clinical trial on the finished OSOOL product. We say so because it’s true, not because it sells.",
      timeline: [
        {
          when: "First 2 weeks",
          what: "The scalp feels cleaner and lighter as the groundwork starts.",
        },
        {
          when: "3–4 weeks",
          what: "Weak hairs make room for stronger ones, so shedding may look slightly higher.",
        },
        {
          when: "4–8 weeks",
          what: "Daily shedding starts to slow, the first result you notice.",
        },
        {
          when: "8–12 weeks",
          what: "New hair starts to show at the parting and density is clearer.",
        },
      ],
      howtoTitle: "One minute a day",
      howtoSteps: [
        "6–8 drops on a dry or damp scalp (on the skin, not the hair)",
        "Part the hair in lines, apply the drops and massage for 30 seconds",
        "Once a day, at night. No rinsing needed",
        "If you also use the ampoule: ampoule after washing, serum at night",
      ],
      safety: [
        "For external use on the scalp only",
        "Avoid the eyes. If it gets in, rinse with plenty of water",
        "Don’t use on a wound or active inflammation",
        "Pregnant or breastfeeding: ask your doctor before use",
        "Severe or sudden hair loss: see a dermatologist",
        "Patch test: a drop behind the ear 24 hours before first use",
      ],
      faq: [
        {
          q: "Does it replace minoxidil?",
          a: "No. Minoxidil is a medicine with stronger evidence, and OSOOL is a cosmetic serum with studied ingredients. For advanced hereditary hair loss, minoxidil or a dermatologist is a better fit. If you want to combine them, ask your doctor first.",
        },
        {
          q: "Why does it cost more than other serums?",
          a: "Because the concentration is printed. Any product can say “contains Redensyl” with a trace that does nothing. Real 3% Redensyl is expensive and it’s our biggest cost. You pay for the dose, not the name.",
        },
        {
          q: "Is this the same as biotin pills?",
          a: "No. Biotin pills only help if you have a real deficiency, which is rare. The serum contains a topical biotin peptide that works on how hair anchors in the follicle. It’s a different thing entirely.",
        },
        {
          q: "Will it cause more shedding at first?",
          a: "A small increase is possible in the first 2–3 weeks because weak hairs fall to make room. It’s temporary. If it lasts more than a month, message us on WhatsApp.",
        },
        {
          q: "How many bottles do I need?",
          a: "Real results need at least two months, so two bottles. Three cover 12 weeks, which is long enough to judge the product fairly. One bottle isn’t enough to judge.",
        },
        {
          q: "What happens if I stop?",
          a: "Results fade gradually, as with any hair product, medicines included. The follicle needs ongoing support.",
        },
        {
          q: "Does it work for men and women?",
          a: "Yes, the formula is the same. What differs is the pattern: usually temples and crown for men, and a widening parting for women.",
        },
        {
          q: "What if I don’t like it?",
          a: "You have a 30-day trial guarantee with a full refund under our returns policy, even if you’ve opened and used it.",
        },
      ],
      recognition: [
        "You see a gap at your parting or temples, and you know it was narrower a year ago",
        "You choose a haircut to hide it, not because you like it",
        "Your brush and the shower drain remind you every day that it hasn’t stopped",
        "You tried serums with no concentration on the label: paid, waited, saw nothing",
      ],
      comparisonTitle: "Why isn’t this minoxidil?",
      comparisonNote:
        "Minoxidil is a medicine with stronger evidence, and we don’t deny it. But it has known side effects (dryness, irritation, initial shedding) and needs a permanent commitment. The OSOOL serum is a cosmetic option with a printed concentration: lighter, no prescription, and suited to early or moderate shedding. If your case is advanced, see a doctor first.",
      durations: [
        "1 month",
        "2 months, long enough to see a difference",
        "3 months, the full routine",
      ],
    },
    "iron-bisglycinate-drops": {
      name: "Iron Bisglycinate Drops 18 mg",
      shortName: "OSOOL Drops",
      imageAlt: "OSOOL Drops with 18 mg iron bisglycinate, vitamin C, folate and B12",
      pageAlts: {
        hero: "OSOOL 18 mg iron drops with vitamin C, folate and B12",
        mechanism: "Illustration of the iron drops’ ingredients and how they support iron stores",
        howto: "Taking OSOOL iron drops with water and vitamin C",
      },
      subtitle: "Supports iron stores and energy",
      hook: "Shedding doesn’t stop while your stores are empty",
      causeName: "Empty stores",
      benefits: [
        "18 mg iron bisglycinate: far gentler on the stomach than iron sulphate",
        "Drops with a precise 2 ml dose: no pills to swallow, no heavy metallic taste",
        "Vitamin C boosts absorption, with B12 and folate to support energy",
        "Made so you can keep going for 90 days, because a supplement you quit after a month doesn’t help",
      ],
      mechanismTitle: "Shedding doesn’t stop while your stores are empty",
      mechanismSteps: [
        {
          title: "Iron isn’t only for blood",
          body: "Hair follicle cells are among the fastest-dividing in your body, and they need a steady supply of iron.",
        },
        {
          title: "The body sets priorities",
          body: "When stores run low, iron goes to the heart, brain and muscles first. Hair is last on the list because it’s a “luxury”.",
        },
        {
          title: "Why bisglycinate?",
          body: "It’s gentler on the stomach than iron sulphate. Cramps and constipation are the main reason people quit, and the first problem we addressed.",
        },
      ],
      ingredients: [
        {
          name: "Iron (bisglycinate)",
          conc: "18 mg",
          role: "Chelated form, gentler on the stomach than traditional iron sulphate",
        },
        {
          name: "Vitamin C",
          conc: "60–80 mg",
          role: "Improves absorption of non-haem iron",
        },
        {
          name: "Vitamin B12",
          conc: "2.4 µg",
          role: "Supports blood cell formation and energy",
        },
        { name: "Folate (B9)", conc: "200–400 µg", role: "Supports cell division" },
      ],
      evidence: [
        {
          number: "+80%",
          claim: "of female pattern hair loss patients in one study had ferritin below 70",
          source: "Park et al., Journal of Korean Medical Science (2013)",
          limit: "The evidence is mixed: some studies found no clear difference",
        },
        {
          number: "Common",
          claim: "Low iron is very common among women of childbearing age",
          source: "Multiple medical publications",
          limit: "The drops support iron stores and energy. They are not a hair loss treatment",
        },
      ],
      evidenceFooter:
        "The science here isn’t 100% settled. Our position: the drops support iron stores and energy, and if you want to know where you stand, get a ferritin test. We don’t sell it and don’t earn a dirham from it.",
      timeline: [
        {
          when: "First 2 weeks",
          what: "Energy starts to improve for many people who are low in iron.",
        },
        { when: "Week 4", what: "Clearer energy and focus as stores start to refill." },
        {
          when: "8–12 weeks",
          what: "The effect on hair starts to show once stores are full.",
        },
        { when: "3 months", what: "The realistic time it takes to rebuild your stores." },
      ],
      howtoTitle: "2 ml a day… at the right time",
      howtoSteps: [
        "2 ml with the dropper once a day, on an empty stomach or between meals",
        "Take with water or citrus juice: vitamin C improves absorption",
        "Keep tea, coffee, milk and calcium two hours away: they block absorption",
        "Continue for at least 8–12 weeks. Stores don’t recover in a week",
      ],
      howtoWarning:
        "A food supplement, not a medicine. Keep strictly out of reach of children: an iron overdose is very dangerous for them.",
      safety: [
        "A food supplement, not a medicine: not for diagnosing or treating any disease",
        "Not suitable during pregnancy or for newborns, according to the manufacturer",
        "Keep strictly out of reach of children",
        "Don’t exceed the recommended dose",
        "Don’t take with another iron supplement without medical advice",
        "Breastfeeding: ask your doctor first",
        "Iron overload, liver or kidney disease: only with medical advice",
        "May turn stools black, which is normal with iron supplements",
      ],
      faq: [
        {
          q: "My blood test was normal, so why take it?",
          a: "Many tests measure haemoglobin, not ferritin. Stores drop months before blood does, so you can be “normal” on paper with empty stores. Ask specifically for a ferritin test.",
        },
        {
          q: "I’m pregnant. Can I take it?",
          a: "No. The manufacturer states it isn’t suitable during pregnancy, and we say so plainly. If you’re pregnant or planning to be, ask your doctor for an iron supplement that suits you.",
        },
        {
          q: "Why does it cost more than pharmacy iron?",
          a: "Most pharmacy iron is iron sulphate: much cheaper, but cramps and constipation make many people quit within weeks. Bisglycinate costs more, and its advantage is that you can keep taking it for 90 days.",
        },
        {
          q: "Iron supplements upset my stomach",
          a: "That’s why we chose bisglycinate. If you feel something mild in the first days, take it with a light meal, but avoid milk, tea and coffee.",
        },
        {
          q: "When will I see a result on my hair?",
          a: "Iron takes longer than the serum: at least 3 months. Energy improves first, hair follows. We recommend it with the serum, not instead of it.",
        },
        {
          q: "Do men need it?",
          a: "Much less than women. Low iron is rarer in men, and if you do have it you need to find the cause with a doctor. Don’t take it without a test.",
        },
      ],
      recognition: [
        "After childbirth or a diet, your hair never went back to how it was",
        "Always tired, and even with a “normal” test you feel something is off",
        "Your periods are heavy, or you don’t eat much meat",
        "You tried pharmacy iron and stopped because of cramps or constipation",
      ],
      comparisonTitle: "Why not regular pharmacy iron?",
      comparisonNote:
        "If you can stay on iron sulphate without problems, take it: it’s cheaper and it works. The problem is that many people don’t finish: cramps, constipation and nausea. A supplement you quit after 3 weeks won’t rebuild stores that need 3 months. You pay the difference for consistency, not for “better” iron.",
      durations: [
        "1 month",
        "2 months, because stores need time",
        "3 months, the realistic time to rebuild stores",
      ],
    },
    "pdrn-scalp-ampoule": {
      name: "PDRN Scalp Repair Ampoule",
      shortName: "OSOOL Ampoule",
      imageAlt: "OSOOL PDRN scalp repair ampoule",
      pageAlts: {
        hero: "OSOOL PDRN ampoule with soothing ingredients",
        mechanism: "Illustration of the scalp and roots with PDRN",
        howto: "Applying the OSOOL PDRN ampoule directly to the scalp",
      },
      subtitle: "For a tired scalp and weak roots",
      hook: "A tired scalp doesn’t grow strong hair",
      causeName: "The tired scalp",
      benefits: [
        "PDRN at 5,000 ppm: a Korean skin repair technology",
        "Works on the environment around the follicle, the part most products ignore",
        "A pen with a precise tip that reaches the scalp without wetting your hair",
        "Light and fast-absorbing: not sticky, doesn’t weigh roots down",
      ],
      mechanismTitle: "A tired scalp doesn’t grow strong hair",
      mechanismSteps: [
        {
          title: "Your scalp is skin",
          body: "And it gets tired like any skin: heat, sweat, daily covering, colouring and constant tension on the roots.",
        },
        {
          title: "Tired skin shortens the cycle",
          body: "An irritated or dry environment around the follicle pushes hair into the shedding phase too early.",
        },
        {
          title: "What PDRN does",
          body: "A DNA-derived active used in skin repair. It supports the environment around the follicle rather than stimulating the hair itself, and that’s the difference.",
        },
      ],
      ingredients: [
        {
          name: "PDRN (Sodium DNA)",
          conc: "5,000 ppm",
          role: "Supports repair of scalp tissue and the environment around the follicle",
        },
        { name: "Panthenol", conc: "2%", role: "Hydrates and calms an irritated scalp" },
        {
          name: "Niacinamide",
          conc: "2%",
          role: "Supports the scalp barrier and surface circulation",
        },
        { name: "Caffeine", conc: "0.5%", role: "Supports scalp activity" },
        {
          name: "Centella Asiatica",
          conc: "1%",
          role: "A well-known soother for irritated skin",
        },
      ],
      evidence: [
        {
          number: "In vitro",
          claim: "PDRN supported fibroblast activity and tissue repair in laboratory studies",
          source: "Published literature on polydeoxyribonucleotide",
          limit: "Most evidence is on skin or by injection, not applied to the scalp",
        },
        {
          number: "Limited",
          claim: "Topical use of PDRN on the scalp is much newer than its use on skin",
          source: "Recent reviews in aesthetic dermatology",
          limit: "There are no large clinical trials on topical PDRN for hair, and we say so openly",
        },
        {
          number: "Support",
          claim: "Caffeine and niacinamide have older evidence for supporting the scalp environment",
          source: "Peer-reviewed studies on the ingredients",
          limit: "Support for the environment around the follicle, not hair regrowth",
        },
      ],
      evidenceFooter:
        "PDRN is promising, but the evidence for topical scalp use is still limited. We sell it as scalp repair and support, not as a regrowth treatment. It’s our weakest product in terms of evidence, and we tell you so directly.",
      timeline: [
        {
          when: "First use",
          what: "A cool, comfortable feeling and a calmer scalp from the first time.",
        },
        { when: "First 2 weeks", what: "Itching and tightness ease for many people." },
        {
          when: "3–4 weeks",
          what: "The scalp settles and roots feel stronger when you comb.",
        },
        {
          when: "Ongoing",
          what: "A comfortable scalp and a healthy environment for the follicle.",
        },
      ],
      howtoTitle: "After every wash, thirty seconds",
      howtoSteps: [
        "On a clean, towel-dried scalp",
        "Twist the base and place the tip directly on the scalp",
        "Apply in lines over thinning areas and massage gently",
        "Don’t rinse. With the serum: ampoule after washing, serum at night",
      ],
      howtoWarning:
        "Don’t use on a wound or active inflammation, or right after scalp micropigmentation. Close the pen after every use.",
      safety: [
        "For external use on the scalp only",
        "Avoid the eyes and open wounds",
        "Allergic to fish-derived ingredients: check the ingredients list before use",
        "Pregnant or breastfeeding: ask your doctor",
        "Don’t use at the same time as heat or light devices for the scalp",
        "Patch test: a drop behind the ear 24 hours before first use",
      ],
      faq: [
        {
          q: "What is PDRN?",
          a: "A DNA-derived active used for years in Korea for skin repair and recently adopted in scalp care. It works on the skin around the follicle, not on the hair itself.",
        },
        {
          q: "Why sell it if the evidence is limited?",
          a: "Because that’s how we treat every product. The active has a scientific basis in skin repair, and the evidence for the scalp is still new. We tell you where the evidence ends and you decide, with a 30-day guarantee if you’re not convinced.",
        },
        {
          q: "Does it replace the serum?",
          a: "No. The serum works on the follicle and the ampoule repairs the environment around it. They complete each other and don’t conflict.",
        },
        {
          q: "Are there needles?",
          a: "No. The tip puts the liquid directly on the scalp with no pricking. A slight coolness is normal.",
        },
        {
          q: "Can I use it with a hijab or a cap?",
          a: "Yes. It absorbs quickly and isn’t sticky, so you can cover your head a few minutes later.",
        },
        {
          q: "Can I use it after a hair transplant?",
          a: "Not right after. See your doctor first and agree when to start, because the scalp needs a special protocol after surgery.",
        },
      ],
      recognition: [
        "Your scalp feels tight, hot or itchy by the end of the day",
        "Weak roots that come out easily when you comb or tie your hair",
        "Daily covering, heat and frequent colouring: your scalp is tired and you know it",
        "Serums didn’t work, and the reason may be the scalp itself",
      ],
      comparisonTitle: "Why not a mesotherapy session?",
      comparisonNote:
        "Clinic sessions are stronger and faster, and we don’t deny it. But they cost far more, need appointments, and many people stop after two. The ampoule is a home routine at a fraction of the cost. It doesn’t replace sessions if your case needs them, but it works well as an ongoing base.",
      durations: [
        "1 month",
        "2 months, because the scalp needs consistency",
        "3 months, the full routine",
      ],
    },
  },
};
