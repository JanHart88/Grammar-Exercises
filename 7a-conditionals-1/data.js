/* Conditionals (7A): practice data.
   Format: see participles/data.js. The FIRST option of a choice item is always the correct one.
   Extra field used here: `overview` = { title, lines: [...] } shows a "Quick refresher" box on the first screen.
   Scope: conditionals 0 to 3 only. Mixed conditionals (2+3) are deliberately not included. */
window.TOPIC = {
  id: "7a-conditionals-1",
  class: "7A",
  title: "Conditionals",
  intro: [
    "This practice refreshes the four conditionals (0 to 3). Read the box below first: it shows which tenses go together. Then you practise each conditional on its own, and at the end you decide which one to use.",
    "It has seven short parts. After every answer you get a short explanation. At the end you can enter your name to get a completion card. Your answers are not stored or sent anywhere."
  ],
  overview: {
    title: "Quick refresher",
    lines: [
      "**Zero (0)**: *if* + present simple → present simple. Facts and things that are always true. *If you heat ice, it melts.*",
      "**First (1)**: *if* + present simple → *will* + infinitive. A real, possible situation in the future. *If it rains, we will stay at home.*",
      "**Second (2)**: *if* + past simple → *would* + infinitive. Unreal or unlikely now or later. *If I had a car, I would drive to work.*",
      "**Third (3)**: *if* + past perfect → *would have* + past participle. Unreal past: too late to change it. *If I had left earlier, I would have caught the bus.*",
      "In all four types there is **no will or would** in the *if*-clause.",
      "The two parts can swap places. Use a comma when the *if*-clause comes first."
    ]
  },
  parts: [
    {
      title: "Zero conditional",
      instruction: "Choose the correct form. All sentences are about facts or things that always happen.",
      rule: [
        "**if** + present simple → **present simple**",
        "Facts and things that are always true: *If you heat ice, it melts.*",
        "Here *if* means about the same as *whenever*.",
        "No *will* and no *would*."
      ],
      items: [
        {
          q: "If you heat ice, it ___.",
          options: ["melts", "will melt", "would melt"],
          wrong: [null, "*Will* is for one future situation. A fact needs the present simple in both parts.", "*Would* is for unreal situations. A fact needs the present simple in both parts."],
          why: "A fact: **if + present simple, present simple**."
        },
        {
          q: "Plants ___ if they do not get water.",
          options: ["die", "will die", "would die"],
          wrong: [null, "*Will* is for one future situation. A general fact needs the present simple.", "*Would* is for unreal situations. A general fact needs the present simple."],
          why: "A general fact: **present simple** in both parts."
        },
        {
          q: "If I drink coffee in the evening, I ___ badly.",
          options: ["sleep", "will sleep", "would sleep"],
          wrong: [null, "This happens every time, so no *will*. Use the present simple.", "*Would* is for unreal situations. This is a real habit: present simple."],
          why: "A habit that happens every time: **present simple** in both parts."
        },
        {
          q: "If the temperature falls below zero, water ___.",
          options: ["freezes", "will freeze", "would freeze"],
          wrong: [null, "*Will* is for one future situation. A fact needs the present simple.", "*Would* is for unreal situations. A fact needs the present simple."],
          why: "A fact: **if + present simple, present simple**."
        },
        {
          q: "My dad gets angry if somebody ___ late.",
          options: ["is", "will be", "would be"],
          wrong: [null, "No *will* in the *if*-clause. Use the present simple.", "No *would* in the *if*-clause. Use the present simple."],
          why: "A habit: **present simple** in both parts, and never *will* in the *if*-clause."
        }
      ]
    },
    {
      title: "First conditional",
      instruction: "Choose the correct form. All sentences are about a real possibility in the future.",
      rule: [
        "**if** + present simple → **will** + infinitive",
        "A real, possible situation in the future: *If it rains, we will stay at home.*",
        "No *will* in the *if*-clause: say *If it rains*, not *If it will rain*."
      ],
      items: [
        {
          q: "If it ___ tomorrow, we will stay at home.",
          options: ["rains", "will rain", "would rain"],
          wrong: [null, "No *will* in the *if*-clause. Use the present simple.", "No *would* in the *if*-clause. The first conditional uses the present simple here."],
          why: "**if + present simple**, then *will* in the main clause."
        },
        {
          q: "If you study hard, you ___ the test.",
          options: ["will pass", "would pass", "would have passed"],
          wrong: [null, "*Would* goes with a past simple *if*-clause. Here the *if*-clause is present simple, so use *will*.", "*Would have passed* is the third conditional (past). This sentence is about the future."],
          why: "Present simple in the *if*-clause → **will** + infinitive."
        },
        {
          q: "We will miss the bus if we ___ now.",
          options: ["don't leave", "won't leave", "didn't leave"],
          wrong: [null, "No *will* in the *if*-clause. Use the present simple: *don't leave*.", "*Didn't leave* is past simple. For a real future possibility, use the present simple."],
          why: "**if + present simple**: *if we don't leave*."
        },
        {
          q: "If Tom ___ the match, he will be very happy.",
          options: ["wins", "will win", "won"],
          wrong: [null, "No *will* in the *if*-clause. Use the present simple.", "*Won* is past simple. It does not match *will*: past simple goes with *would*."],
          why: "**if + present simple**, then *will*: *If Tom wins, he will be happy.*"
        },
        {
          q: "I ___ you if I find your keys.",
          options: ["will call", "would call", "called"],
          wrong: [null, "*Would* needs a past simple in the *if*-clause. Here it is *find* (present), so use *will*.", "*Called* is past simple. The main clause needs *will* + infinitive."],
          why: "Present simple in the *if*-clause → **will** + infinitive."
        }
      ]
    },
    {
      title: "Second conditional",
      instruction: "Choose the correct form. All sentences are about unreal or unlikely situations.",
      rule: [
        "**if** + past simple → **would** + infinitive",
        "Unreal or unlikely now or later: *If I had a car, I would drive to work.*",
        "The past simple does not mean the past here. It shows that the situation is not real.",
        "Use **were** for all persons: *If I were you, I would ...*",
        "No *would* in the *if*-clause."
      ],
      items: [
        {
          q: "If I ___ more time, I would learn Spanish.",
          options: ["had", "have", "would have"],
          wrong: [null, "*Have* is present simple. The second conditional needs the **past simple** in the *if*-clause.", "No *would* in the *if*-clause."],
          why: "**if + past simple**, then *would* + infinitive."
        },
        {
          q: "If she knew the answer, she ___ it to us.",
          options: ["would tell", "will tell", "would have told"],
          wrong: [null, "*Will* goes with a present simple *if*-clause. Here the *if*-clause is past simple, so use *would*.", "*Would have told* is the third conditional. The *if*-clause would need *had known*."],
          why: "Past simple in the *if*-clause → **would** + infinitive."
        },
        {
          q: "If I ___ you, I would talk to the teacher.",
          options: ["were", "would be", "am"],
          wrong: [null, "No *would* in the *if*-clause.", "*Am* is present simple. The second conditional needs the past simple, and with *I* we use **were**."],
          why: "In *If I were you ...* we use **were** for all persons."
        },
        {
          q: "What would you do if you ___ a million euros?",
          options: ["won", "win", "would win"],
          wrong: [null, "*Win* is present simple. With *would* in the main clause, the *if*-clause needs the **past simple**.", "No *would* in the *if*-clause."],
          why: "**would** in the main clause → **past simple** in the *if*-clause."
        },
        {
          q: "If we lived in Italy, we ___ pizza every day.",
          options: ["would eat", "will eat", "eat"],
          wrong: [null, "*Will* goes with a present simple *if*-clause. Here the *if*-clause is past simple.", "The present simple does not match a past simple *if*-clause. Use *would* + infinitive."],
          why: "Past simple in the *if*-clause → **would** + infinitive."
        }
      ]
    },
    {
      title: "Third conditional",
      instruction: "Choose the correct form. All sentences are about the past, and it is too late to change it.",
      rule: [
        "**if** + past perfect → **would have** + past participle",
        "Unreal past: *If I had left earlier, I would have caught the bus.* (But I did not leave earlier.)",
        "No *would have* in the *if*-clause."
      ],
      items: [
        {
          q: "If I had left earlier, I ___ the train.",
          options: ["would have caught", "would catch", "had caught"],
          wrong: [null, "*Would catch* is the second conditional. For the past we need *would have* + past participle.", "*Had caught* belongs in the *if*-clause. The main clause needs *would have caught*."],
          why: "Past perfect in the *if*-clause → **would have** + past participle."
        },
        {
          q: "If she ___ harder, she would have passed the exam.",
          options: ["had studied", "studied", "would have studied"],
          wrong: [null, "*Studied* is past simple. For an unreal past use the **past perfect**: *had studied*.", "No *would have* in the *if*-clause."],
          why: "**would have passed** in the main clause → **past perfect** (*had studied*) in the *if*-clause."
        },
        {
          q: "We would have won the game if we ___ better.",
          options: ["had played", "played", "would have played"],
          wrong: [null, "*Played* is past simple. For an unreal past use the **past perfect**: *had played*.", "No *would have* in the *if*-clause."],
          why: "**would have won** in the main clause → **past perfect** (*had played*) in the *if*-clause."
        },
        {
          q: "If the weather had been better, we ___ to the beach.",
          options: ["would have gone", "would go", "had gone"],
          wrong: [null, "*Would go* is the second conditional. The *if*-clause is past perfect, so we need *would have* + past participle.", "*Had gone* belongs in the *if*-clause. The main clause needs *would have gone*."],
          why: "Past perfect in the *if*-clause → **would have** + past participle."
        },
        {
          q: "If Tom ___ his phone, he would have called you.",
          options: ["hadn't lost", "didn't lose", "wouldn't have lost"],
          wrong: [null, "*Didn't lose* is past simple. For an unreal past use the **past perfect**: *hadn't lost*.", "No *would have* in the *if*-clause."],
          why: "**would have called** in the main clause → **past perfect** (*hadn't lost*) in the *if*-clause."
        }
      ]
    },
    {
      title: "Match the main clause",
      instruction: "Look at the if-clause. Which main clause fits?",
      rule: [
        "The tense in the *if*-clause tells you the main clause:",
        "present simple → present simple (fact) or *will* (possible future)",
        "past simple → *would* + infinitive",
        "past perfect → *would have* + past participle"
      ],
      items: [
        {
          q: "If you press the switch, ___.",
          options: ["the light goes on", "the light would go on", "the light would have gone on"],
          wrong: [null, "*Would* does not match the present simple *press*. For a fact, use the present simple.", "*Would have gone* needs a past perfect *if*-clause."],
          why: "Present simple + a fact → **present simple**."
        },
        {
          q: "If the shop is open, ___.",
          options: ["I will buy some milk", "I would buy some milk", "I would have bought some milk"],
          wrong: [null, "*Would buy* matches a past simple *if*-clause. *Is* is present simple, so use *will*.", "*Would have bought* needs a past perfect *if*-clause."],
          why: "Present simple + possible future → **will** + infinitive."
        },
        {
          q: "If I won the lottery, ___.",
          options: ["I would buy a house", "I will buy a house", "I would have bought a house"],
          wrong: [null, "*Will* matches a present simple *if*-clause. *Won* is past simple, so use *would*.", "*Would have bought* needs a past perfect *if*-clause (*had won*)."],
          why: "Past simple → **would** + infinitive."
        },
        {
          q: "If I had known about the test, ___.",
          options: ["I would have studied", "I would study", "I will study"],
          wrong: [null, "*Would study* matches a past simple *if*-clause. *Had known* is past perfect, so use *would have* + past participle.", "*Will study* matches a present simple *if*-clause."],
          why: "Past perfect → **would have** + past participle."
        },
        {
          q: "If you don't hurry, ___.",
          options: ["you will miss the bus", "you would miss the bus", "you would have missed the bus"],
          wrong: [null, "*Would miss* matches a past simple *if*-clause. *Don't hurry* is present simple, so use *will*.", "*Would have missed* needs a past perfect *if*-clause."],
          why: "Present simple + possible future → **will** + infinitive."
        },
        {
          q: "If she lived in Vienna, ___.",
          options: ["she would visit us more often", "she will visit us more often", "she would have visited us more often"],
          wrong: [null, "*Will visit* matches a present simple *if*-clause. *Lived* is past simple, so use *would*.", "*Would have visited* needs a past perfect *if*-clause (*had lived*)."],
          why: "Past simple → **would** + infinitive."
        },
        {
          q: "If they hadn't missed the flight, ___.",
          options: ["they would have arrived on time", "they would arrive on time", "they will arrive on time"],
          wrong: [null, "*Would arrive* matches a past simple *if*-clause. *Hadn't missed* is past perfect, so use *would have* + past participle.", "*Will arrive* matches a present simple *if*-clause."],
          why: "Past perfect → **would have** + past participle."
        },
        {
          q: "If it is very hot, ___.",
          options: ["people drink more water", "people would drink more water", "people would have drunk more water"],
          wrong: [null, "*Would drink* matches a past simple *if*-clause. For a general fact, use the present simple.", "*Would have drunk* needs a past perfect *if*-clause."],
          why: "Present simple + a general fact → **present simple**."
        }
      ]
    },
    {
      title: "Which conditional?",
      instruction: "Read the situation. Which sentence is correct?",
      rule: [
        "Ask yourself: what kind of situation is it?",
        "**Always true** (a fact or habit): **0**",
        "**Possible** in the future: **1**",
        "**Unreal or unlikely** now or later: **2**",
        "**Unreal in the past** (too late): **3**",
        "Then check the tenses: both parts must match."
      ],
      items: [
        {
          q: "My sister gets nervous before every exam. It happens every time.",
          options: ["If she has an exam, she gets nervous.", "If she has an exam, she will get nervous.", "If she had an exam, she would get nervous."],
          wrong: [null, "*Will* is for one future situation. This happens *every time*, so use the present simple in both parts (zero conditional).", "*Had* + *would* is for unreal situations. This is a real, repeated fact."],
          why: "A habit that happens every time: **zero conditional**."
        },
        {
          q: "You may meet Sophie in town tomorrow. If that happens, you plan to give her the book.",
          options: ["If I meet Sophie tomorrow, I will give her the book.", "If I will meet Sophie tomorrow, I will give her the book.", "If I meet Sophie tomorrow, I would give her the book."],
          wrong: [null, "No *will* in the *if*-clause.", "*Would* does not match the present simple *meet*. A real possibility needs *will*."],
          why: "A real possibility in the future: **first conditional**."
        },
        {
          q: "You do not have a car. You imagine it: you would drive to the mountains every weekend.",
          options: ["If I had a car, I would drive to the mountains every weekend.", "If I have a car, I will drive to the mountains every weekend.", "If I had had a car, I would drive to the mountains every weekend."],
          wrong: [null, "You do not have a car, so the situation is unreal. A real possibility would need *have* + *will*.", "*Had had* is past perfect. It does not match *would drive*."],
          why: "Unreal situation now: **second conditional** (past simple + *would*)."
        },
        {
          q: "Max did not set his alarm, so he missed the bus.",
          options: ["If Max had set his alarm, he wouldn't have missed the bus.", "If Max set his alarm, he wouldn't miss the bus.", "If Max sets his alarm, he won't miss the bus."],
          wrong: [null, "This is about the past (he *missed* the bus), so we need the **past perfect**.", "This is about the past, not about the future. Use the third conditional."],
          why: "Unreal past: **third conditional** (past perfect + *would have*)."
        },
        {
          q: "The film starts in ten minutes. You warn your friend: she may miss the beginning.",
          options: ["If you don't leave now, you will miss the beginning.", "If you won't leave now, you will miss the beginning.", "If you hadn't left now, you would have missed the beginning."],
          wrong: [null, "No *will* in the *if*-clause: *If you don't leave*.", "*Hadn't left* is past perfect. This warning is about the near future."],
          why: "A real possibility in the future: **first conditional**."
        },
        {
          q: "Your friend wants to quit his job. You give advice and imagine you are in his place.",
          options: ["If I were you, I would stay in my job.", "If I am you, I will stay in my job.", "If I were you, I will stay in my job."],
          wrong: [null, "You cannot *be* him. It is unreal, so use *were* + *would*.", "*Were* goes with *would*, not with *will*."],
          why: "Advice with *If I were you ...*: **second conditional**."
        },
        {
          q: "Anna did not go to the concert last summer. Her friends went and had a great time.",
          options: ["If Anna had gone to the concert, she would have had a great time.", "If Anna went to the concert, she would have a great time.", "If Anna goes to the concert, she will have a great time."],
          wrong: [null, "This is about last summer, so we need the past perfect (*had gone*).", "This is about the past, not about the future. Use the third conditional."],
          why: "Unreal past: **third conditional** (past perfect + *would have*)."
        },
        {
          q: "Water always boils at 100 °C. This is a fact.",
          options: ["If you heat water to 100 °C, it boils.", "If you heat water to 100 °C, it would boil.", "If you heated water to 100 °C, it will boil."],
          wrong: [null, "*Would* is for unreal situations. A fact needs the present simple.", "*Heated* (past simple) does not match *will*. For a fact, use the present simple in both parts."],
          why: "A fact: **zero conditional**."
        }
      ]
    },
    {
      title: "Type it!",
      instruction: "Write the missing verb form. Check the other half of the sentence first.",
      rule: [
        "Look at the other half of the sentence. Which conditional is it?",
        "Write only the missing words.",
        "Short forms are fine (*don't*, *won't*, *hadn't*, *would've*)."
      ],
      items: [
        { type: "text", q: "If you mix red and blue, you ___ (get) purple.", answers: ["get"], why: "A fact: **present simple** in both parts." },
        { type: "text", q: "If the bus is late, we ___ (not / get) to school on time.", answers: ["won't get", "will not get"], why: "Present simple in the *if*-clause → **will** + infinitive (negative: *won't get*)." },
        { type: "text", q: "If I ___ (know) his number, I would call him.", answers: ["knew"], why: "*Would call* in the main clause → **past simple** in the *if*-clause." },
        { type: "text", q: "If they had asked me, I ___ (help) them.", answers: ["would have helped", "would've helped"], why: "Past perfect in the *if*-clause → **would have** + past participle." },
        { type: "text", q: "My sister would be happy if she ___ (live) near the sea.", answers: ["lived"], why: "*Would be* in the main clause → **past simple** in the *if*-clause." },
        { type: "text", q: "If you ___ (not / eat) breakfast, you will be hungry at school.", answers: ["don't eat", "do not eat"], why: "*Will be* in the main clause → **present simple** in the *if*-clause." },
        { type: "text", q: "If he ___ (not / break) his leg, he would have played in the final.", answers: ["hadn't broken", "had not broken"], why: "*Would have played* in the main clause → **past perfect** in the *if*-clause." },
        { type: "text", q: "He ___ (help) you if you ask him nicely.", answers: ["will help", "'ll help"], why: "Present simple in the *if*-clause (*ask*) → **will** + infinitive." }
      ]
    }
  ]
};
