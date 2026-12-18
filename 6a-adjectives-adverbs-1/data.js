/* Adjectives and Adverbs (6A): practice data.
   Format: see participles/data.js. The FIRST option of a choice item is always the correct one.
   Level: about B1. Focus: adverbs describe verbs, but also adjectives and other adverbs (parts 3 and 4).
   Uses the optional `overview` box (see 7a-conditionals-1/data.js). */
window.TOPIC = {
  id: "6a-adjectives-adverbs-1",
  class: "6A",
  title: "Adjectives and Adverbs",
  intro: [
    "In this practice you decide between adjectives and adverbs, and you form adverbs. You also practise something many people forget: adverbs do not only describe verbs.",
    "It has seven short parts. After every answer you get a short explanation. At the end you can enter your name to get a completion card. Your answers are not stored or sent anywhere."
  ],
  overview: {
    title: "Quick refresher",
    lines: [
      "**Adjectives** describe **nouns**: *a careful driver*, *The test was easy.*",
      "**Adverbs** describe **verbs**: *She drives carefully.*",
      "Adverbs can also describe **adjectives** (*really easy*) and **other adverbs** (*very carefully*).",
      "After *be*, *look*, *sound*, *smell*, *taste*, *feel*, *seem* and *become* we use an **adjective**: *You look tired.*"
    ]
  },
  parts: [
    {
      title: "Adjective or adverb?",
      instruction: "Choose the correct word.",
      rule: [
        "**Adjective**: describes a noun (*a quiet street*) or comes after *be* (*The street is quiet.*)",
        "**Adverb**: describes a verb and says *how* something happens (*He spoke quietly.*)",
        "After *look*, *sound*, *smell*, *taste*, *feel*, *seem* and *become* use an **adjective**: *The pizza smells delicious.*",
        "But: *look at* is an action, so it takes an **adverb**: *She looked sadly at the photo.*"
      ],
      items: [
        {
          q: "Please drive ___. The roads are icy.",
          options: ["carefully", "careful"],
          wrong: [null, "The word describes *drive*, a verb. A verb needs an adverb."],
          why: "It says **how** you drive (a verb), so we need the **adverb**: *carefully*."
        },
        {
          q: "Lara is a ___ dancer.",
          options: ["beautiful", "beautifully"],
          wrong: [null, "The word describes *dancer*, a noun. A noun needs an adjective."],
          why: "It describes the noun *dancer*, so we need the **adjective**: *beautiful*."
        },
        {
          q: "The children played ___ in the garden.",
          options: ["happily", "happy"],
          wrong: [null, "The word says how they *played* (a verb), so it must be an adverb."],
          why: "It says **how** they played (a verb), so we need the **adverb**: *happily*."
        },
        {
          q: "Your plan sounds ___!",
          options: ["great", "greatly"],
          wrong: [null, "After *sound* we use an adjective. It describes the plan, not the sound."],
          why: "After *sound* we use an **adjective**: *great*."
        },
        {
          q: "Felix answered the question ___.",
          options: ["correctly", "correct"],
          wrong: [null, "The word says how Felix *answered* (a verb), so it must be an adverb."],
          why: "It says **how** he answered (a verb), so we need the **adverb**: *correctly*."
        },
        {
          q: "This milk smells ___. I think it's off.",
          options: ["bad", "badly"],
          wrong: [null, "After *smell* we use an adjective. It describes the milk."],
          why: "After *smell* we use an **adjective**: *bad*."
        },
        {
          q: "Why are you so ___ today?",
          options: ["quiet", "quietly"],
          wrong: [null, "After *be* (*are*) we use an adjective. It describes *you*."],
          why: "After *be* (*are*) we use an **adjective**: *quiet*."
        },
        {
          q: "My grandpa looked ___ at the old photo of his school class.",
          options: ["sadly", "sad"],
          wrong: [null, "*Look at* is an action here, so it needs an adverb. Compare: *He looked sad.* (= he seemed sad)"],
          why: "*Look at* is an action, so we need the **adverb**: *sadly*. (But: *He looked sad.* = he seemed sad.)"
        }
      ]
    },
    {
      title: "Forming adverbs",
      instruction: "Which adverb is correct?",
      rule: [
        "Most adjectives: **+ -ly** (*quick → quickly*)",
        "**-y → -ily** (*easy → easily*), **-le → -ly** (*terrible → terribly*), **-ic → -ically** (*dramatic → dramatically*)",
        "Irregular: *good → well*. *Fast*, *hard*, *late* and *early* stay the same.",
        "Adjectives that end in *-ly* (*friendly*, *lovely*, *silly*) have no adverb. We say *in a friendly way*."
      ],
      items: [
        { q: "**happy** → ___", options: ["happily", "happyly", "happly"], why: "**-y → -ily**: *happy → happily*." },
        { q: "**gentle** → ___", options: ["gently", "gentlely", "gentily"], why: "**-le → -ly**: *gentle → gently*." },
        { q: "**basic** → ___", options: ["basically", "basicly", "basicaly"], why: "**-ic → -ically**: *basic → basically*." },
        { q: "**good** → ___", options: ["well", "goodly", "good"], why: "*Good* is irregular: the adverb is **well**." },
        { q: "**fast** → ___", options: ["fast", "fastly", "fastily"], why: "*Fast* stays the same: *She runs* **fast**." },
        { q: "**angry** → ___", options: ["angrily", "angryly", "angerly"], why: "**-y → -ily**: *angry → angrily*." },
        { q: "**full** → ___", options: ["fully", "fullly", "fuly"], why: "*Full* + *-ly* = **fully** (only two *l*s)." },
        {
          q: "**friendly** → ___",
          options: ["in a friendly way", "friendlily", "friendly"],
          wrong: [null, "*Friendly* already ends in *-ly*. It has no normal adverb.", "*Friendly* is an adjective. To describe a verb, we need another way."],
          why: "*Friendly* ends in *-ly* and has no adverb, so we say **in a friendly way**."
        }
      ]
    },
    {
      title: "Adverbs don't only describe verbs!",
      instruction: "What does the adverb in bold describe?",
      rule: [
        "An adverb can describe **a verb**: *Ella laughed loudly.*",
        "... **an adjective**: *The test was surprisingly easy.*",
        "... or **another adverb**: *Ella laughed really loudly.*",
        "Tip: if the adverb comes directly **before an adjective or another adverb**, it describes that word. Otherwise it usually describes the verb."
      ],
      items: [
        { q: "The train **suddenly** stopped.", options: ["a verb", "an adjective", "another adverb"], why: "*Suddenly* says how the train *stopped*, which is a **verb**." },
        { q: "The lake was **incredibly** cold.", options: ["an adjective", "a verb", "another adverb"], why: "*Incredibly* describes *cold*, which is an **adjective** (*the lake was cold*)." },
        { q: "Nina finished the test **surprisingly** quickly.", options: ["another adverb", "a verb", "an adjective"], why: "*Surprisingly* describes *quickly*, which is **another adverb** (it says how she finished)." },
        { q: "My grandpa speaks English **fluently**.", options: ["a verb", "an adjective", "another adverb"], why: "*Fluently* says how he *speaks*, which is a **verb**." },
        { q: "I'm **really** sorry about your phone.", options: ["an adjective", "a verb", "another adverb"], why: "*Really* describes *sorry*, which is an **adjective** (*I'm sorry*)." },
        { q: "My little brother eats **terribly** slowly.", options: ["another adverb", "a verb", "an adjective"], why: "*Terribly* describes *slowly*, which is **another adverb** (it says how he eats)." },
        { q: "We **completely** forgot about the test.", options: ["a verb", "an adjective", "another adverb"], why: "*Completely* says how much we *forgot*, which is a **verb**." },
        { q: "This sofa is **extremely** comfortable.", options: ["an adjective", "a verb", "another adverb"], why: "*Extremely* describes *comfortable*, which is an **adjective** (*the sofa is comfortable*)." },
        { q: "Our team played **really** well on Saturday.", options: ["another adverb", "a verb", "an adjective"], why: "*Really* describes *well*, which is **another adverb** (it says how the team played)." }
      ]
    },
    {
      title: "Adverb + adjective, adverb + adverb",
      instruction: "Choose the correct word.",
      rule: [
        "Before an **adjective** or another **adverb**, use an **adverb**:",
        "*The film was incredibly long.* (not: *incredible long*)",
        "*She answered amazingly quickly.* (not: *amazing quickly*)",
        "Typical words here: *very*, *really*, *extremely*, *incredibly*, *absolutely*, *terribly*, *surprisingly*",
        "Careful: before a **noun** you still need an adjective: *an awful day*."
      ],
      items: [
        {
          q: "The museum was ___ interesting.",
          options: ["really", "real"],
          wrong: [null, "*Interesting* is an adjective. An adjective is described by an adverb, not by another adjective."],
          why: "*Interesting* is an adjective, so we need the **adverb**: *really*."
        },
        {
          q: "My brother's room is ___ messy.",
          options: ["terribly", "terrible"],
          wrong: [null, "*Messy* is an adjective. To describe it, we need an adverb."],
          why: "*Messy* is an adjective, so we need the **adverb**: *terribly*."
        },
        {
          q: "You did that ___ well!",
          options: ["extremely", "extreme"],
          wrong: [null, "*Well* is an adverb. To describe it, we need another adverb."],
          why: "*Well* is an adverb, so we need **another adverb**: *extremely*."
        },
        {
          q: "The weather in Tyrol was ___ warm for October.",
          options: ["surprisingly", "surprising"],
          wrong: [null, "*Warm* is an adjective. To describe it, we need an adverb."],
          why: "*Warm* is an adjective, so we need the **adverb**: *surprisingly*."
        },
        {
          q: "Our new teacher explains things ___ clearly.",
          options: ["wonderfully", "wonderful"],
          wrong: [null, "*Clearly* is an adverb. To describe it, we need another adverb."],
          why: "*Clearly* is an adverb, so we need **another adverb**: *wonderfully*."
        },
        {
          q: "The tickets for the concert were ___ expensive.",
          options: ["incredibly", "incredible"],
          wrong: [null, "*Expensive* is an adjective. To describe it, we need an adverb."],
          why: "*Expensive* is an adjective, so we need the **adverb**: *incredibly*."
        },
        {
          q: "The bus was ___ full this morning.",
          options: ["completely", "complete"],
          wrong: [null, "*Full* is an adjective. To describe it, we need an adverb."],
          why: "*Full* is an adjective, so we need the **adverb**: *completely*."
        },
        {
          q: "It was an ___ day, so we stayed inside.",
          options: ["awful", "awfully"],
          wrong: [null, "Look at the next word: *day* is a noun. A noun needs an adjective."],
          why: "*Day* is a noun, so we need the **adjective**: *awful*."
        }
      ]
    },
    {
      title: "Careful!",
      instruction: "Choose the correct word.",
      rule: [
        "*good* (adjective) → *well* (adverb): *She is a good singer. She sings well.*",
        "*hard*, *fast*, *late* and *early* are adjectives **and** adverbs: *He works hard.*",
        "**hardly** = almost not: *I hardly slept.*",
        "**lately** = recently: *Have you seen Tom lately?*"
      ],
      items: [
        {
          q: "Jonas plays the guitar really ___.",
          options: ["well", "good"],
          wrong: [null, "The word says how he *plays* (a verb). The adverb of *good* is *well*."],
          why: "It says how he plays (a verb), so we need the adverb **well**."
        },
        {
          q: "This pizza is really ___.",
          options: ["good", "well"],
          wrong: [null, "After *be* (*is*) we use an adjective. It describes the pizza."],
          why: "After *be* (*is*) we use the **adjective**: *good*."
        },
        {
          q: "You have to work ___ if you want to pass the test.",
          options: ["hard", "hardly"],
          wrong: [null, "*Hardly* means *almost not*. That is the opposite of what you mean."],
          why: "The adverb of *hard* is **hard**. (*Hardly* means *almost not*.)"
        },
        {
          q: "I was so nervous that I could ___ speak.",
          options: ["hardly", "hard"],
          wrong: [null, "The meaning is *almost not*. That is *hardly*."],
          why: "**Hardly** = almost not: *I could hardly speak.*"
        },
        {
          q: "The train arrived twenty minutes ___.",
          options: ["late", "lately"],
          wrong: [null, "*Lately* means *recently*. Here we mean *not on time*."],
          why: "The adverb of *late* is **late**. (*Lately* means *recently*.)"
        },
        {
          q: "Leonie can run very ___.",
          options: ["fast", "fastly"],
          wrong: [null, "*Fastly* is not a word. *Fast* stays the same."],
          why: "*Fast* is an adjective and an adverb: *She runs* **fast**."
        },
        {
          q: "We got up ___ to catch the first bus.",
          options: ["early", "earlily"],
          wrong: [null, "*Earlily* is not a word. *Early* stays the same."],
          why: "*Early* is an adjective and an adverb: *We got up* **early**."
        }
      ]
    },
    {
      title: "Which sentence is correct?",
      instruction: "Which sentence is correct?",
      rule: [
        "Check **every** describing word: what does it describe?",
        "noun or after *be*, *look*, *taste* ... → adjective",
        "verb, adjective or another adverb → adverb"
      ],
      items: [
        {
          options: [
            "Jana speaks French extremely well.",
            "Jana speaks French extreme well.",
            "Jana speaks French extremely good."
          ],
          wrong: [null, "*Well* is an adverb, so the word before it must be an adverb too: *extremely*.", "*Speaks* is a verb, so we need the adverb *well*, not *good*."],
          why: "*Well* describes *speaks* (verb), and *extremely* describes *well* (adverb). Both are **adverbs**."
        },
        {
          options: [
            "The new café looks really nice.",
            "The new café looks really nicely.",
            "The new café looks real nicely."
          ],
          wrong: [null, "After *look* (= seem) we use an adjective: *nice*.", "After *look* we use an adjective (*nice*), and before it the adverb *really*."],
          why: "After *look* → **adjective** (*nice*). *Really* describes *nice* → **adverb**."
        },
        {
          options: [
            "The children were surprisingly quiet during the concert.",
            "The children were surprising quiet during the concert.",
            "The children were surprisingly quietly during the concert."
          ],
          wrong: [null, "*Quiet* is an adjective, so the word before it must be an adverb: *surprisingly*.", "After *be* (*were*) we use an adjective: *quiet*."],
          why: "After *be* → **adjective** (*quiet*). *Surprisingly* describes *quiet* → **adverb**."
        },
        {
          options: [
            "She smiled at us in a friendly way.",
            "She smiled at us friendly.",
            "She smiled at us friendlily."
          ],
          wrong: [null, "*Friendly* is an adjective. It cannot describe the verb *smiled*.", "*Friendly* has no normal adverb. We say *in a friendly way*."],
          why: "*Friendly* has no adverb, so we say **in a friendly way**."
        },
        {
          options: [
            "Our team played badly, but the fans were incredibly loyal.",
            "Our team played bad, but the fans were incredibly loyal.",
            "Our team played badly, but the fans were incredible loyal."
          ],
          wrong: [null, "*Played* is a verb, so it needs the adverb *badly*.", "*Loyal* is an adjective, so the word before it must be an adverb: *incredibly*."],
          why: "*Badly* describes *played* (verb) → **adverb**. *Incredibly* describes *loyal* (adjective) → **adverb**."
        },
        {
          options: [
            "Tim drove very carefully because the road was slippery.",
            "Tim drove very careful because the road was slippery.",
            "Tim drove very carefully because the road was slipperily."
          ],
          wrong: [null, "*Drove* is a verb, so it needs the adverb *carefully*.", "After *be* (*was*) we use an adjective: *slippery*."],
          why: "*Carefully* describes *drove* → **adverb**. After *was* → **adjective** (*slippery*)."
        }
      ]
    },
    {
      title: "Type it!",
      instruction: "Type the word in brackets as an adjective or an adverb. Spelling counts.",
      rule: [
        "First ask: what does the word describe? A noun, a verb, an adjective or an adverb?",
        "Sometimes the word stays the same, because an adjective is needed.",
        "Spelling: *-y → -ily*, *-le → -ly*, *good → well*."
      ],
      items: [
        { type: "text", q: "The cat jumped ___ (elegant) onto the table.", answers: ["elegantly"], why: "It says how the cat *jumped* (verb), so we need the **adverb**: *elegantly*." },
        { type: "text", q: "Sorry, that was a ___ (terrible) mistake.", answers: ["terrible"], why: "It describes the noun *mistake*, so we need the **adjective**: *terrible*." },
        { type: "text", q: "The film was ___ (incredible) boring.", answers: ["incredibly"], why: "It describes *boring* (adjective), so we need the **adverb**: *incredibly*." },
        { type: "text", q: "Emil sang ___ (good) at the school concert.", answers: ["well"], why: "It says how Emil *sang* (verb). The adverb of *good* is **well**." },
        { type: "text", q: "The questions in the quiz were ___ (surprising) difficult.", answers: ["surprisingly"], why: "It describes *difficult* (adjective), so we need the **adverb**: *surprisingly*." },
        { type: "text", q: "My grandma solved the puzzle ___ (amazing) fast.", answers: ["amazingly"], why: "It describes *fast* (another adverb), so we need the **adverb**: *amazingly*." },
        { type: "text", q: "This fish tastes ___ (strange).", answers: ["strange"], why: "After *taste* we use an **adjective**: *strange*." },
        { type: "text", q: "\"Where have you been?\" my dad asked ___ (angry).", answers: ["angrily"], why: "It says how he *asked* (verb), so we need the **adverb**. **-y → -ily**: *angrily*." }
      ]
    }
  ]
};
