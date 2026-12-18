/* The classes and exercises shown on the hub.
   - CLASSES: the first menu level (index.html). `id` is what exercises refer to.
   - TOPICS:  the exercises. Each belongs to one class.
   To add an exercise: copy an existing exercise folder, edit its data.js (id, class, questions),
   then add an entry below. `id` and `class` must match the ones in the exercise's data.js. */
window.CLASSES = [
  { id: "5A", title: "Class 5A" },
  { id: "6A", title: "Class 6A" },
  { id: "7A", title: "Class 7A" },
  { id: "8A", title: "Class 8A" },
  { id: "1.HAS", title: "Class 1.HAS" },
  { id: "2.HAS", title: "Class 2.HAS" },
  { id: "3.HAS", title: "Class 3.HAS" }
];

window.TOPICS = [
  {
    id: "participles",
    class: "6A",
    title: "Participles",
    desc: "-ing and -ed adjectives, participle clauses, and short relative clauses. Goes with the handout Participles – Step by Step.",
    path: "participles/",
    time: "about 15 minutes"
  },
  {
    id: "7a-word-formation-1",
    class: "7A",
    title: "Word Formation I",
    desc: "Forming words with suffixes: word classes, spelling, and noun or adjective. Goes with the Spot on language section.",
    path: "7a-word-formation-1/",
    time: "about 15 minutes"
  },
  {
    id: "1has-word-order-1",
    class: "1.HAS",
    title: "Word Order: Place and Time",
    desc: "Where do place and time go in an English sentence? Short sentences with easy words.",
    path: "1has-word-order-1/",
    time: "about 10 minutes"
  },
  {
    id: "7a-conditionals-1",
    class: "7A",
    title: "Conditionals",
    desc: "Refresh conditionals 0 to 3: match the if-clause and the main clause, then decide which conditional to use.",
    path: "7a-conditionals-1/",
    time: "about 15 minutes"
  },
  {
    id: "1has-present-progressive-1",
    class: "1.HAS",
    title: "Present Progressive",
    desc: "What is happening now? Positive sentences, negative sentences and questions with easy words.",
    path: "1has-present-progressive-1/",
    time: "about 15 minutes"
  },
  {
    id: "6a-simple-progressive-1",
    class: "6A",
    title: "Simple or Progressive?",
    desc: "Present simple or progressive, past simple or progressive, then all four tenses mixed. With state verbs and when/while.",
    path: "6a-simple-progressive-1/",
    time: "about 20 minutes"
  },
  {
    id: "6a-adjectives-adverbs-1",
    class: "6A",
    title: "Adjectives and Adverbs",
    desc: "Adjective or adverb? Forming adverbs, and adverbs that describe adjectives and other adverbs, not only verbs.",
    path: "6a-adjectives-adverbs-1/",
    time: "about 20 minutes"
  }
];
