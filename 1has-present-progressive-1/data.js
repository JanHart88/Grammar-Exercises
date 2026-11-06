/* Present Progressive (1.HAS): practice data.
   Format: see participles/data.js. The FIRST option of a choice item is always the correct one.
   Level: A1. Short sentences, common words, signal words (now, right now, at the moment, Look!, Listen!) in nearly every item.
   Uses the optional `overview` box (see 7a-conditionals-1/data.js). */
window.TOPIC = {
  id: "1has-present-progressive-1",
  class: "1.HAS",
  title: "Present Progressive",
  intro: [
    "In this practice you learn the present progressive: what is happening now. Read the box below first. Then you practise positive sentences, negative sentences and questions.",
    "It has six short parts. After every answer you get a short explanation. At the end you can enter your name to get a completion card. Your answers are not stored or sent anywhere."
  ],
  overview: {
    title: "Quick refresher",
    lines: [
      "**Use**: something is happening **now**. *I am reading a book at the moment.*",
      "**Positive**: am / is / are + verb + -ing. *She is cooking.*",
      "**Negative**: am not / isn't / aren't + verb + -ing. *We aren't sleeping.*",
      "**Question**: Am / Is / Are + subject + verb + -ing? *Are you listening?*",
      "**Signal words**: *now*, *right now*, *at the moment*, *Look!*, *Listen!*",
      "**Spelling**: *make → making* (no -e), *run → running* (double the last letter)."
    ]
  },
  parts: [
    {
      title: "am, is or are?",
      instruction: "Choose am, is or are.",
      rule: [
        "**I** → **am**: *I am eating.*",
        "**he, she, it** → **is**: *She is eating.*",
        "**you, we, they** → **are**: *They are eating.*",
        "Signal words: *now*, *right now*, *at the moment*, *Look!*, *Listen!*"
      ],
      items: [
        {
          q: "I ___ reading a book at the moment.",
          options: ["am", "is", "are"],
          wrong: [null, "*Is* goes with he, she, it. With **I** we use **am**.", "*Are* goes with you, we, they. With **I** we use **am**."],
          why: "*At the moment* = now. With **I** we use **am**."
        },
        {
          q: "My sister ___ cooking dinner right now.",
          options: ["is", "are", "am"],
          wrong: [null, "*Are* goes with you, we, they. *My sister* = *she*.", "*Am* only goes with **I**."],
          why: "*Right now* = now. *My sister* = *she*, so we use **is**."
        },
        {
          q: "We ___ waiting for the bus now.",
          options: ["are", "is", "am"],
          wrong: [null, "*Is* goes with he, she, it. With **we** we use **are**.", "*Am* only goes with **I**."],
          why: "*Now* = at this moment. With **we** we use **are**."
        },
        {
          q: "Look! The dog ___ running in the garden.",
          options: ["is", "are", "am"],
          wrong: [null, "*Are* goes with you, we, they. *The dog* = *it*.", "*Am* only goes with **I**."],
          why: "*Look!* shows something is happening now. *The dog* = *it*, so we use **is**."
        },
        {
          q: "My parents ___ shopping in town right now.",
          options: ["are", "is", "am"],
          wrong: [null, "*Is* goes with he, she, it. *My parents* = *they*.", "*Am* only goes with **I**."],
          why: "*Right now* = now. *My parents* = *they*, so we use **are**."
        },
        {
          q: "Look! It ___ snowing.",
          options: ["is", "are", "am"],
          wrong: [null, "*Are* goes with you, we, they. With **it** we use **is**.", "*Am* only goes with **I**."],
          why: "*Look!* shows something is happening now. With **it** we use **is**."
        }
      ]
    },
    {
      title: "Positive sentences",
      instruction: "Choose the correct form.",
      rule: [
        "**am / is / are** + verb + **-ing**",
        "*He is playing football now.*",
        "Spelling: *make → making* (no -e), *write → writing* (no -e).",
        "Spelling: *sit → sitting*, *swim → swimming* (double the last letter)."
      ],
      items: [
        {
          q: "Look! The cat ___ on the sofa.",
          options: ["is sleeping", "sleeps", "are sleeping"],
          wrong: [null, "*Sleeps* is the simple present. Something is happening now, so use **is + -ing**.", "*The cat* = *it*, so we use **is**, not *are*."],
          why: "*Look!* = now. Use **is + -ing**."
        },
        {
          q: "We ___ lunch at the moment.",
          options: ["are eating", "eat", "is eating"],
          wrong: [null, "*Eat* is the simple present. Something is happening now, so use **are + -ing**.", "With **we** we use **are**, not *is*."],
          why: "*At the moment* = now. Use **are + -ing**."
        },
        {
          q: "My dad ___ a cake right now.",
          options: ["is making", "is makeing", "makes"],
          wrong: [null, "Drop the **-e**: *make → making*.", "*Makes* is the simple present. Something is happening now, so use **is + -ing**."],
          why: "*Right now* = now. Use **is + -ing**, and drop the **-e**: *making*."
        },
        {
          q: "My friends ___ on the bench at the moment.",
          options: ["are sitting", "are siting", "sit"],
          wrong: [null, "Double the **t**: *sit → sitting*.", "*Sit* is the simple present. Something is happening now, so use **are + -ing**."],
          why: "*At the moment* = now. Use **are + -ing**, and double the **t**: *sitting*."
        },
        {
          q: "Listen! Our teacher ___ a song.",
          options: ["is singing", "sings", "are singing"],
          wrong: [null, "*Sings* is the simple present. Something is happening now, so use **is + -ing**.", "*Our teacher* = *he/she*, so we use **is**, not *are*."],
          why: "*Listen!* = now. Use **is + -ing**."
        },
        {
          q: "I ___ an email at the moment.",
          options: ["am writing", "am writeing", "write"],
          wrong: [null, "Drop the **-e**: *write → writing*.", "*Write* is the simple present. Something is happening now, so use **am + -ing**."],
          why: "*At the moment* = now. Use **am + -ing**, and drop the **-e**: *writing*."
        },
        {
          q: "They ___ in the lake right now.",
          options: ["are swimming", "are swiming", "swim"],
          wrong: [null, "Double the **m**: *swim → swimming*.", "*Swim* is the simple present. Something is happening now, so use **are + -ing**."],
          why: "*Right now* = now. Use **are + -ing**, and double the **m**: *swimming*."
        },
        {
          q: "Look! The boys ___ football in the park.",
          options: ["are playing", "play", "is playing"],
          wrong: [null, "*Play* is the simple present. Something is happening now, so use **are + -ing**.", "*The boys* = *they*, so we use **are**, not *is*."],
          why: "*Look!* = now. *The boys* = *they*, so use **are + -ing**."
        }
      ]
    },
    {
      title: "Negative sentences",
      instruction: "Choose the correct form.",
      rule: [
        "**am not / isn't / aren't** + verb + **-ing**",
        "*She isn't watching TV now.*",
        "Do not use *don't* or *doesn't* here."
      ],
      items: [
        {
          q: "My mum ___ TV at the moment.",
          options: ["isn't watching", "doesn't watching", "isn't watch"],
          wrong: [null, "Do not use *doesn't*. Use **isn't + -ing**.", "After *isn't* we need the **-ing** form: *watching*."],
          why: "*At the moment* = now. Use **isn't + -ing**."
        },
        {
          q: "I ___ my homework right now.",
          options: ["am not doing", "don't doing", "am not do"],
          wrong: [null, "Do not use *don't*. With **I** use **am not + -ing**.", "After *am not* we need the **-ing** form: *doing*."],
          why: "*Right now* = now. With **I** use **am not + -ing**."
        },
        {
          q: "We ___ in the garden now.",
          options: ["aren't working", "don't working", "isn't working"],
          wrong: [null, "Do not use *don't*. With **we** use **aren't + -ing**.", "*Isn't* goes with he, she, it. With **we** use **aren't**."],
          why: "*Now* = at this moment. With **we** use **aren't + -ing**."
        },
        {
          q: "Tom ___ his bike right now. It is in the garage.",
          options: ["isn't riding", "aren't riding", "doesn't riding"],
          wrong: [null, "*Aren't* goes with you, we, they. With **Tom** (*he*) use **isn't**.", "Do not use *doesn't*. Use **isn't + -ing**."],
          why: "*Right now* = now. *Tom* = *he*, so use **isn't + -ing**."
        },
        {
          q: "It ___ now, so we can go out.",
          options: ["isn't raining", "aren't raining", "doesn't raining"],
          wrong: [null, "*Aren't* goes with you, we, they. With **it** use **isn't**.", "Do not use *doesn't*. Use **isn't + -ing**."],
          why: "*Now* = at this moment. With **it** use **isn't + -ing**."
        },
        {
          q: "The teachers ___ at the moment. It is break time.",
          options: ["aren't teaching", "isn't teaching", "don't teaching"],
          wrong: [null, "*Isn't* goes with he, she, it. *The teachers* = *they*, so use **aren't**.", "Do not use *don't*. Use **aren't + -ing**."],
          why: "*At the moment* = now. *The teachers* = *they*, so use **aren't + -ing**."
        },
        {
          q: "I ___ coffee right now.",
          options: ["am not drinking", "isn't drinking", "don't drinking"],
          wrong: [null, "*Isn't* goes with he, she, it. With **I** use **am not**.", "Do not use *don't*. With **I** use **am not + -ing**."],
          why: "*Right now* = now. With **I** use **am not + -ing**."
        }
      ]
    },
    {
      title: "Questions",
      instruction: "Choose the correct word to complete the question.",
      rule: [
        "**Am / Is / Are** + subject + verb + **-ing**?",
        "*Are you listening?*  *Is she cooking?*",
        "With a question word: **What are** you doing?",
        "Do not use *do* or *does* here."
      ],
      items: [
        {
          q: "___ you listening to music right now?",
          options: ["Are", "Do", "Is"],
          wrong: [null, "Do not use *do*. Start the question with **Are**.", "*Is* goes with he, she, it. With **you** we use **are**."],
          why: "*Right now* = now. With **you**: **Are** you ...?"
        },
        {
          q: "___ your mum washing the car at the moment?",
          options: ["Is", "Are", "Does"],
          wrong: [null, "*Are* goes with you, we, they. *Your mum* = *she*.", "Do not use *does*. Start the question with **Is**."],
          why: "*At the moment* = now. *Your mum* = *she*: **Is** ...?"
        },
        {
          q: "___ the children sleeping now?",
          options: ["Are", "Is", "Do"],
          wrong: [null, "*Is* goes with he, she, it. *The children* = *they*.", "Do not use *do*. Start the question with **Are**."],
          why: "*Now* = at this moment. *The children* = *they*: **Are** ...?"
        },
        {
          q: "___ I disturbing you right now?",
          options: ["Am", "Is", "Do"],
          wrong: [null, "*Is* goes with he, she, it. With **I** we use **am**.", "Do not use *do*. Start the question with **Am**."],
          why: "*Right now* = now. With **I**: **Am** I ...?"
        },
        {
          q: "What ___ you doing at the moment?",
          options: ["are", "do", "is"],
          wrong: [null, "Do not use *do*. After *What* use **are** + you + *-ing*.", "*Is* goes with he, she, it. With **you** we use **are**."],
          why: "*At the moment* = now. **What are** you doing?"
        },
        {
          q: "Where ___ your dad working right now?",
          options: ["is", "are", "does"],
          wrong: [null, "*Are* goes with you, we, they. *Your dad* = *he*.", "Do not use *does*. After *Where* use **is** + subject + *-ing*."],
          why: "*Right now* = now. *Your dad* = *he*: **Where is** your dad working?"
        },
        {
          q: "Is your brother ___ his homework now?",
          options: ["doing", "do", "does"],
          wrong: [null, "After *is* we need the **-ing** form: *doing*.", "*Does* is for the simple present. After *is* we need the **-ing** form."],
          why: "*Now* = at this moment. **Is** + subject + **-ing**: *Is your brother doing ...?*"
        },
        {
          q: "Are they ___ the bus at the moment?",
          options: ["waiting for", "wait for", "waits for"],
          wrong: [null, "After *are* we need the **-ing** form: *waiting*.", "After *are* we need the **-ing** form: *waiting*."],
          why: "*At the moment* = now. **Are** + subject + **-ing**: *Are they waiting for ...?*"
        }
      ]
    },
    {
      title: "Which sentence is correct?",
      instruction: "Which sentence is correct?",
      rule: [
        "Positive: **am / is / are** + verb + **-ing**",
        "Negative: **am not / isn't / aren't** + verb + **-ing**",
        "Question: **Am / Is / Are** + subject + verb + **-ing**?",
        "Do not use *do*, *does*, *don't* or *doesn't* here."
      ],
      items: [
        {
          options: ["Look! The birds are flying over the house.", "Look! The birds flying over the house.", "Look! The birds is flying over the house."],
          wrong: [null, "Do not forget **are**: *are flying*.", "*The birds* = *they*, so we need **are**."],
          why: "*Look!* = now. *The birds* = *they*: **are + -ing**."
        },
        {
          options: ["Is she reading a book now?", "Does she reading a book now?", "She is reading a book now?"],
          wrong: [null, "Do not use *does*. Use **Is** + *-ing*.", "In a question, **Is** comes first: *Is she reading ...?*"],
          why: "*Now* = at this moment. Question: **Is** + she + **-ing**."
        },
        {
          options: ["We aren't watching TV at the moment.", "We don't watching TV at the moment.", "We not are watching TV at the moment."],
          wrong: [null, "Do not use *don't*. Use **aren't** + *-ing*.", "The order is **aren't** (or *are not*), not *not are*."],
          why: "*At the moment* = now. Negative: **aren't + -ing**."
        },
        {
          options: ["What are you doing right now?", "What you are doing right now?", "What do you doing right now?"],
          wrong: [null, "In a question, **are** comes before *you*.", "Do not use *do*. Use **are** + *-ing*."],
          why: "*Right now* = now. Question: **What are** you doing?"
        },
        {
          options: ["I'm not sleeping right now.", "I not sleeping right now.", "I'm not sleep right now."],
          wrong: [null, "We need **am**: *I am not* or *I'm not*.", "After *am not* we need the **-ing** form: *sleeping*."],
          why: "*Right now* = now. Negative with **I**: **I'm not + -ing**."
        },
        {
          options: ["Listen! Somebody is singing in the kitchen.", "Listen! Somebody singing in the kitchen.", "Listen! Somebody are singing in the kitchen."],
          wrong: [null, "Do not forget **is**: *is singing*.", "*Somebody* = *he/she*, so we need **is**."],
          why: "*Listen!* = now. *Somebody* = *he/she*: **is + -ing**."
        }
      ]
    },
    {
      title: "Type it!",
      instruction: "Write the correct form of the verb.",
      rule: [
        "Find the signal word: *now*, *at the moment*, *Look!*, *Listen!*",
        "Positive: **am / is / are** + verb + **-ing**",
        "Negative: **am not / isn't / aren't** + verb + **-ing**",
        "Question: **Am / Is / Are** + subject + verb + **-ing**?",
        "Short forms like *isn't* and *aren't* are fine."
      ],
      items: [
        { type: "text", q: "Look! The bus ___ (come).", answers: ["is coming"], why: "*Look!* = now. *The bus* = *it*: **is + -ing**. Drop the **-e**: *coming*." },
        { type: "text", q: "I ___ (not / watch) videos at the moment.", answers: ["am not watching"], why: "*At the moment* = now. Negative with **I**: **am not + -ing**." },
        { type: "text", q: "We ___ (eat) pizza right now.", answers: ["are eating"], why: "*Right now* = now. With **we**: **are + -ing**." },
        { type: "text", q: "My mum ___ (not / work) at the moment.", answers: ["isn't working", "is not working"], why: "*At the moment* = now. *My mum* = *she*: **isn't + -ing**." },
        { type: "text", q: "___ (you / listen) to me now?", answers: ["Are you listening"], why: "*Now* = at this moment. Question: **Are** you **listening**?" },
        { type: "text", q: "What ___ (he / do) right now?", answers: ["is he doing"], why: "*Right now* = now. Question: **What is** he **doing**?" },
        { type: "text", q: "Listen! The children ___ (sing).", answers: ["are singing"], why: "*Listen!* = now. *The children* = *they*: **are + -ing**." },
        { type: "text", q: "The students ___ (not / sit) in the classroom now.", answers: ["aren't sitting", "are not sitting"], why: "*Now* = at this moment. *The students* = *they*: **aren't + -ing**. Double the **t**: *sitting*." }
      ]
    }
  ]
};
