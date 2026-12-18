/* Simple or Progressive? (6A): practice data.
   Format: see participles/data.js. The FIRST option of a choice item is always the correct one.
   Level: about B1. Present pair, past pair, then all four tenses mixed.
   Uses the optional `overview` box (see 7a-conditionals-1/data.js). */
window.TOPIC = {
  id: "6a-simple-progressive-1",
  class: "6A",
  title: "Simple or Progressive?",
  intro: [
    "In this practice you decide between simple and progressive tenses. First you practise the present, then the past, and then all four tenses together.",
    "It has seven short parts. After every answer you get a short explanation. At the end you can enter your name to get a completion card. Your answers are not stored or sent anywhere."
  ],
  overview: {
    title: "Quick refresher",
    lines: [
      "**Present simple**: habits, routines and facts. *She plays tennis every Friday.*",
      "**Present progressive**: happening now or around now. *She is playing tennis right now.*",
      "**Past simple**: finished actions in the past, often one after the other. *She played tennis yesterday.*",
      "**Past progressive**: in progress at a time in the past. *She was playing tennis when it started to rain.*",
      "State verbs like *know*, *like*, *want*, *need* and *belong* are almost never progressive."
    ]
  },
  parts: [
    {
      title: "Present: simple or progressive?",
      instruction: "Choose the correct form.",
      rule: [
        "**Present simple**: habits, routines and facts. *Lena usually walks to school.*",
        "Signal words: *always*, *usually*, *often*, *never*, *every day*, *on Mondays*",
        "**Present progressive**: happening now, or a temporary situation. *Today Lena is taking the bus.*",
        "Signal words: *now*, *right now*, *at the moment*, *today*, *this week*, *Look!*, *Listen!*"
      ],
      items: [
        {
          q: "My sister usually ___ (take) the U4 to school.",
          options: ["takes", "is taking"],
          wrong: [null, "*Usually* shows a routine. For routines we use the present simple."],
          why: "*Usually* = a routine, so we use the **present simple**: *takes*."
        },
        {
          q: "Can you turn the music down? I ___ (try) to study.",
          options: ["am trying", "try"],
          wrong: [null, "The music is a problem **now**, so the action is happening now."],
          why: "It is happening **now**, so we use the **present progressive**: *am trying*."
        },
        {
          q: "Water ___ (boil) at 100 degrees Celsius.",
          options: ["boils", "is boiling"],
          wrong: [null, "This is not about one pot of water right now. It is a general fact."],
          why: "A fact that is always true, so we use the **present simple**: *boils*."
        },
        {
          q: "Look! It ___ (snow) again.",
          options: ["is snowing", "snows"],
          wrong: [null, "*Look!* tells us it is happening at this moment."],
          why: "*Look!* = happening now, so we use the **present progressive**: *is snowing*."
        },
        {
          q: "My cousin ___ (stay) with us this week because his parents are on holiday.",
          options: ["is staying", "stays"],
          wrong: [null, "*This week* and the reason show it is only for a short time."],
          why: "A temporary situation (*this week*), so we use the **present progressive**: *is staying*."
        },
        {
          q: "The shops in our village ___ (close) at 6 p.m. on Saturdays.",
          options: ["close", "are closing"],
          wrong: [null, "*On Saturdays* means every Saturday. That is a regular timetable."],
          why: "A regular timetable (*on Saturdays*), so we use the **present simple**: *close*."
        },
        {
          q: "Ben ___ (not / play) football today because he has a cold.",
          options: ["isn't playing", "doesn't play"],
          wrong: [null, "*Doesn't play* would mean he never plays. But it is only about *today*."],
          why: "Only *today*, a temporary situation, so we use the **present progressive**: *isn't playing*."
        },
        {
          q: "How often ___ (you / go) to the cinema?",
          options: ["do you go", "are you going"],
          wrong: [null, "*How often* asks about a habit, not about now."],
          why: "*How often* asks about a habit, so we use the **present simple**: *do you go*."
        }
      ]
    },
    {
      title: "Verbs without -ing",
      instruction: "Choose the correct form.",
      rule: [
        "Some verbs describe a **state**, not an action. We almost never use them in the progressive: *like*, *love*, *hate*, *want*, *need*, *know*, *understand*, *believe*, *belong*, *mean*",
        "*I know the answer.* (not: *I am knowing*)",
        "**think**: opinion → simple (*I think it's a good idea.*), a process in your head → progressive (*I'm thinking about it.*)",
        "**have**: own → simple (*She has a dog.*), an activity → progressive (*She's having lunch.*)",
        "**taste**: how something tastes → simple (*It tastes great.*)"
      ],
      items: [
        {
          q: "Sorry, I ___ (not / understand) what you mean.",
          options: ["don't understand", "am not understanding"],
          wrong: [null, "*Understand* is a state verb. We don't use it with -ing."],
          why: "*Understand* is a **state verb**, so we use the **present simple**: *don't understand*."
        },
        {
          q: "This bag ___ (belong) to Mr Huber.",
          options: ["belongs", "is belonging"],
          wrong: [null, "*Belong* is a state verb. We don't use it with -ing."],
          why: "*Belong* is a **state verb**, so we use the **present simple**: *belongs*."
        },
        {
          q: "Shh! I ___ (think). This puzzle is really hard.",
          options: ["am thinking", "think"],
          wrong: [null, "Here *think* is not an opinion. The person is working on the puzzle right now."],
          why: "*Think* = a process in your head right now, so we use the **present progressive**: *am thinking*."
        },
        {
          q: "I ___ (think) your idea for the class trip is great.",
          options: ["think", "am thinking"],
          wrong: [null, "Here *think* means *my opinion is*. That is a state."],
          why: "*Think* = an opinion, so we use the **present simple**: *think*."
        },
        {
          q: "We ___ (have) dinner at the moment. Can I call you back?",
          options: ["are having", "have"],
          wrong: [null, "Here *have* is an activity (eating), and it is happening *at the moment*."],
          why: "*Have dinner* is an activity happening now, so we use the **present progressive**: *are having*."
        },
        {
          q: "Kai ___ (have) two older brothers.",
          options: ["has", "is having"],
          wrong: [null, "Here *have* means *own* or *there are*. That is a state."],
          why: "*Have* = a state (family), so we use the **present simple**: *has*."
        },
        {
          q: "This cake ___ (taste) amazing! Did you make it yourself?",
          options: ["tastes", "is tasting"],
          wrong: [null, "*Taste* here says how the cake is. That is a state."],
          why: "*Taste* = how something tastes, a state, so we use the **present simple**: *tastes*."
        }
      ]
    },
    {
      title: "Past: simple or progressive?",
      instruction: "Choose the correct form.",
      rule: [
        "**Past simple**: finished actions, actions one after the other, and past habits. *He got up, had a shower and left.*",
        "Signal words: *yesterday*, *last week*, *ago*, *in 2019*, *then*, *after that*",
        "**Past progressive**: an action in progress at a certain time in the past, or the background of a story. *At 9 p.m. we were watching a film.*",
        "Signal words: *at 9 p.m. yesterday*, *at that time*, *this time last year*, *while*"
      ],
      items: [
        {
          q: "At eight o'clock last night, I ___ (do) my homework.",
          options: ["was doing", "did"],
          wrong: [null, "*At eight o'clock* is a point in time. The homework was in progress at that moment."],
          why: "In progress at a certain time (*at eight o'clock last night*), so we use the **past progressive**: *was doing*."
        },
        {
          q: "Emma ___ (finish) her project two days ago.",
          options: ["finished", "was finishing"],
          wrong: [null, "*Two days ago* tells us when a finished action happened."],
          why: "A finished action (*two days ago*), so we use the **past simple**: *finished*."
        },
        {
          q: "We got up, ___ (pack) our bags and drove to the airport.",
          options: ["packed", "were packing"],
          wrong: [null, "The actions happen one after the other, like *got up* and *drove*."],
          why: "Actions one after the other, so we use the **past simple**: *packed*."
        },
        {
          q: "At 3 p.m. yesterday, lots of people ___ (relax) in the Augarten.",
          options: ["were relaxing", "relaxed"],
          wrong: [null, "*At 3 p.m. yesterday* is a point in time. What was going on at that moment?"],
          why: "In progress at a certain time (*at 3 p.m. yesterday*), so we use the **past progressive**: *were relaxing*."
        },
        {
          q: "When my grandma was young, she ___ (walk) five kilometres to school every day.",
          options: ["walked", "was walking"],
          wrong: [null, "*Every day* shows a past habit. For habits we use the simple form."],
          why: "A past habit (*every day*), so we use the **past simple**: *walked*."
        },
        {
          q: "What ___ (you / do) at ten o'clock yesterday morning? I couldn't reach you.",
          options: ["were you doing", "did you do"],
          wrong: [null, "The question is about what was going on at that moment (*at ten o'clock*)."],
          why: "In progress at a certain time (*at ten o'clock*), so we use the **past progressive**: *were you doing*."
        },
        {
          q: "This time last year, we ___ (travel) around Sweden by train.",
          options: ["were travelling", "travelled"],
          wrong: [null, "*This time last year* is a point in time. The trip was in progress then."],
          why: "In progress at a certain time (*this time last year*), so we use the **past progressive**: *were travelling*."
        },
        {
          q: "I ___ (not / see) Anna at the party yesterday.",
          options: ["didn't see", "wasn't seeing"],
          wrong: [null, "*See* (with your eyes) is a state verb, and this is a finished event."],
          why: "A finished event (*yesterday*), and *see* is a state verb, so we use the **past simple**: *didn't see*."
        }
      ]
    },
    {
      title: "When and while",
      instruction: "Choose the correct form.",
      rule: [
        "A longer action is interrupted by a short action:",
        "longer action → **past progressive**, short action → **past simple**",
        "*I was cycling home when it started to rain.*",
        "*While I was cycling home, it started to rain.*",
        "Two longer actions at the same time: both **past progressive**. *While Dad was cooking, I was setting the table.*"
      ],
      items: [
        {
          q: "I ___ (have) a shower when the doorbell rang.",
          options: ["was having", "had"],
          wrong: [null, "The shower is the longer action. The doorbell interrupted it."],
          why: "The longer action that was interrupted, so we use the **past progressive**: *was having*."
        },
        {
          q: "We were watching a film when the lights suddenly ___ (go) out.",
          options: ["went", "were going"],
          wrong: [null, "The lights going out is the short action that interrupts the film."],
          why: "The short action that interrupts, so we use the **past simple**: *went*."
        },
        {
          q: "While Jakob ___ (cross) the street, he dropped his phone.",
          options: ["was crossing", "crossed"],
          wrong: [null, "*While* + the longer action. Dropping the phone happened in the middle of it."],
          why: "*While* + the longer action, so we use the **past progressive**: *was crossing*."
        },
        {
          q: "Sophie ___ (cut) her finger while she was making a salad.",
          options: ["cut", "was cutting"],
          wrong: [null, "Cutting her finger is the short action. Making the salad is the longer one."],
          why: "The short action, so we use the **past simple**: *cut* (cut – cut – cut)."
        },
        {
          q: "While my parents ___ (talk) to the teacher, I was waiting outside the classroom.",
          options: ["were talking", "talked"],
          wrong: [null, "Both actions went on at the same time. Look at the other half: *was waiting*."],
          why: "Two longer actions at the same time, so both are **past progressive**: *were talking*."
        },
        {
          q: "The phone ___ (ring) while I was cooking dinner.",
          options: ["rang", "was ringing"],
          wrong: [null, "The phone ringing is the short action that happened during the cooking."],
          why: "The short action, so we use the **past simple**: *rang*."
        },
        {
          q: "The students ___ (throw) paper planes when the teacher suddenly came in.",
          options: ["were throwing", "threw"],
          wrong: [null, "The paper planes were already flying. The teacher interrupted it."],
          why: "The longer action that was interrupted, so we use the **past progressive**: *were throwing*."
        }
      ]
    },
    {
      title: "All four tenses",
      instruction: "Choose the correct form. Present or past? Simple or progressive?",
      rule: [
        "First decide: **present** or **past**? Look for time words like *yesterday*, *last summer*, *now*, *every Saturday*.",
        "Then decide: **simple** or **progressive**? Habit, fact or finished action → simple. In progress → progressive.",
        "Remember the state verbs: *know*, *like*, *need*, *want*, *belong* ... are almost never progressive."
      ],
      items: [
        {
          q: "Every Saturday, my dad ___ (bake) bread.",
          options: ["bakes", "is baking", "baked", "was baking"],
          wrong: [null, "*Every Saturday* is a habit, not something happening now.", "*Every Saturday* is still true today, so it is present.", "*Every Saturday* is a habit in the present."],
          why: "A habit in the present (*every Saturday*), so we use the **present simple**: *bakes*."
        },
        {
          q: "Quiet, please! The baby ___ (sleep).",
          options: ["is sleeping", "sleeps", "slept", "was sleeping"],
          wrong: [null, "*Quiet, please!* shows it is happening right now.", "*Quiet, please!* is about now, not the past.", "*Quiet, please!* is about now, not the past."],
          why: "Happening now (*Quiet, please!*), so we use the **present progressive**: *is sleeping*."
        },
        {
          q: "Last summer, we ___ (spend) two weeks in Carinthia.",
          options: ["spent", "were spending", "spend", "are spending"],
          wrong: [null, "The holiday is finished. We just say what happened.", "*Last summer* is in the past.", "*Last summer* is in the past."],
          why: "A finished action in the past (*last summer*), so we use the **past simple**: *spent*."
        },
        {
          q: "When I called Lisa yesterday evening, she ___ (watch) a series.",
          options: ["was watching", "watched", "watches", "is watching"],
          wrong: [null, "The series was already on when I called. My call interrupted it.", "*Yesterday evening* is in the past.", "*Yesterday evening* is in the past."],
          why: "A longer action in the past, interrupted by the call, so we use the **past progressive**: *was watching*."
        },
        {
          q: "Hurry up! Everyone ___ (wait) for you.",
          options: ["is waiting", "waits", "waited", "was waiting"],
          wrong: [null, "*Hurry up!* shows it is happening right now.", "*Hurry up!* is about now, not the past.", "*Hurry up!* is about now, not the past."],
          why: "Happening now (*Hurry up!*), so we use the **present progressive**: *is waiting*."
        },
        {
          q: "Mozart ___ (write) more than 600 pieces of music.",
          options: ["wrote", "was writing", "writes", "is writing"],
          wrong: [null, "This is a finished fact about his life, not an action in progress.", "Mozart lived a long time ago. Use the past.", "Mozart lived a long time ago. Use the past."],
          why: "A finished action in the past (Mozart lived in the 18th century), so we use the **past simple**: *wrote*."
        },
        {
          q: "I ___ (not / need) your help, thanks. I can do it myself.",
          options: ["don't need", "am not needing", "didn't need", "wasn't needing"],
          wrong: [null, "*Need* is a state verb. We don't use it with -ing.", "*I can do it myself* is about now, so use the present.", "*Need* is a state verb, and the sentence is about now."],
          why: "About now, and *need* is a **state verb**, so we use the **present simple**: *don't need*."
        },
        {
          q: "At midnight on New Year's Eve, we ___ (stand) on the Rathausplatz, and fireworks were going off everywhere.",
          options: ["were standing", "stood", "stand", "are standing"],
          wrong: [null, "*At midnight* is a point in time. What was going on then? Look at *were going off*.", "New Year's Eve here is in the past (*were going off*).", "New Year's Eve here is in the past (*were going off*)."],
          why: "In progress at a certain time in the past (*at midnight*), so we use the **past progressive**: *were standing*."
        }
      ]
    },
    {
      title: "Which sentence is correct?",
      instruction: "Which sentence is correct?",
      rule: [
        "Many sentences have **two verbs**. Check each verb on its own.",
        "*I usually walk to school* (habit), *but today I'm taking the bus* (now).",
        "*While we were having lunch* (longer action), *the phone rang* (short action)."
      ],
      items: [
        {
          options: [
            "My dad usually cycles to work, but today he's driving.",
            "My dad is usually cycling to work, but today he drives.",
            "My dad usually cycles to work, but today he drives."
          ],
          wrong: [null, "Both verbs are the wrong way round: *usually* → simple, *today* → progressive.", "*Today* is only a temporary change, so use the progressive: *he's driving*."],
          why: "*Usually* = habit → **present simple** (*cycles*). *Today* = temporary → **present progressive** (*he's driving*)."
        },
        {
          options: [
            "While we were having breakfast, the postman knocked at the door.",
            "While we had breakfast, the postman was knocking at the door.",
            "While we have breakfast, the postman knocked at the door."
          ],
          wrong: [null, "Breakfast is the longer action and knocking is the short one, so the tenses are the wrong way round.", "The story is in the past. *We have* is present."],
          why: "Longer action → **past progressive** (*were having*). Short action → **past simple** (*knocked*)."
        },
        {
          options: [
            "Tom knows the answer, but he isn't saying anything.",
            "Tom is knowing the answer, but he doesn't say anything.",
            "Tom is knowing the answer, but he isn't saying anything."
          ],
          wrong: [null, "*Know* is a state verb, and *not saying anything* is happening now.", "*Know* is a state verb. We don't use it with -ing."],
          why: "*Know* is a **state verb** → *knows*. Not saying anything is happening **now** → *isn't saying*."
        },
        {
          options: [
            "Mia was reading in bed when she heard a strange noise.",
            "Mia read in bed when she was hearing a strange noise.",
            "Mia was reading in bed when she was hearing a strange noise."
          ],
          wrong: [null, "Reading is the longer action. Hearing the noise is the short one that interrupts it.", "Hearing the noise is the short action, so it is past simple: *heard*."],
          why: "Longer action → **past progressive** (*was reading*). Short action → **past simple** (*heard*)."
        },
        {
          options: [
            "My uncle lives in Graz, but at the moment he's working in Munich.",
            "My uncle is living in Graz, but at the moment he works in Munich.",
            "My uncle lives in Graz, but at the moment he works in Munich."
          ],
          wrong: [null, "Both verbs are the wrong way round: his home is permanent, the job in Munich is temporary.", "*At the moment* shows a temporary situation, so use the progressive: *he's working*."],
          why: "His home is permanent → **present simple** (*lives*). *At the moment* = temporary → **present progressive** (*he's working*)."
        },
        {
          options: [
            "Yesterday I got up early, had breakfast and caught the first train.",
            "Yesterday I was getting up early, was having breakfast and caught the first train.",
            "Yesterday I got up early, was having breakfast and was catching the first train."
          ],
          wrong: [null, "These actions happened one after the other. That is past simple for all of them.", "These actions happened one after the other. That is past simple for all of them."],
          why: "Actions one after the other → **past simple** for all three: *got up*, *had*, *caught*."
        }
      ]
    },
    {
      title: "Type it!",
      instruction: "Type the correct form: present simple, present progressive, past simple or past progressive.",
      rule: [
        "Look for time words and signal words first.",
        "Short forms are fine: *isn't* or *is not*, *don't* or *do not*.",
        "Spelling counts: *stop → stopping*, *write → writing*, *travel → travelling*."
      ],
      items: [
        { type: "text", q: "Sorry, Lukas can't come to the phone. He ___ (have) a shower.", answers: ["is having", "'s having"], why: "Happening now (he *can't come to the phone*), so we use the **present progressive**: *is having*." },
        { type: "text", q: "Our English lessons always ___ (start) at 8 o'clock.", answers: ["start"], why: "*Always* = a routine, so we use the **present simple**: *start*." },
        { type: "text", q: "I ___ (not / like) horror films. They're too scary.", answers: ["don't like", "do not like"], why: "*Like* is a **state verb**, so we use the **present simple**: *don't like*." },
        { type: "text", q: "While Nora ___ (wait) for the bus, it began to snow.", answers: ["was waiting"], why: "*While* + the longer action, so we use the **past progressive**: *was waiting*." },
        { type: "text", q: "Two years ago, my family ___ (move) to Vienna.", answers: ["moved"], why: "A finished action (*two years ago*), so we use the **past simple**: *moved*." },
        { type: "text", q: "Look! Those two cats ___ (fight) in the garden.", answers: ["are fighting", "'re fighting"], why: "*Look!* = happening now, so we use the **present progressive**: *are fighting*." },
        { type: "text", q: "When the accident happened, the driver ___ (not / look) at the road.", answers: ["wasn't looking", "was not looking"], why: "The longer action that was going on when the accident happened, so we use the **past progressive**: *wasn't looking*." },
        { type: "text", q: "___ (you / understand) the instructions, or should I explain them again?", answers: ["Do you understand"], why: "*Understand* is a **state verb**, so we use the **present simple**. Question: *Do you understand ...?*" }
      ]
    }
  ]
};
