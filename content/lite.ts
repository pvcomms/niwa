/**
 * The lite build's list: which views ship as instruments, and the words said over each.
 *
 * `five` is what the instrument is in five words or fewer; it is the line beside its name on
 * the host's list and over the view itself. `how` is how to use it, said once, plainly.
 * The order here is the order on the list. A view not named here is not in the lite build.
 */
export type LiteView = {
  /** The view's folder under `app/` and its address under LITE_HOME. */
  slug: string;
  /** Five words or fewer: what it is. */
  five: string;
  /** How to use it, said once, plainly. */
  how: string;
};

export const LITE_VIEWS: LiteView[] = [
  {
    slug: "sieve",
    five: "Bayes' theorem, drawn as areas",
    how: "Name the possibilities and how likely each seemed before you looked. For each thing you saw, say how often each possibility would show it. Compare what is left.",
  },
  {
    slug: "crowd",
    five: "A positive test, in people",
    how: "Guess the chance first. Then walk a thousand people through the test, a step at a time, and see who is left.",
  },
  {
    slug: "muster",
    five: "Weigh evidence like a scout",
    how: "Write a claim and how sure you are. Add each piece of evidence and how much it should move you. See how four kinds of thinker would have moved.",
  },
  {
    slug: "botec",
    five: "Rough numbers, with honest ranges",
    how: "Say what you are working out, a line at a time, each with a rough number or a range like 20 to 50. Read how far the answer could run.",
  },
  {
    slug: "tack",
    five: "Lean, look, then correct course",
    how: "Write a claim. Say what you would expect to see if it is so, and if it is not. Look, then say where you lean now.",
  },
  {
    slug: "slice",
    five: "First impressions against the record",
    how: "Meet sixteen invented people. Call each one after a first second, then again with more to go on. See what the first second did.",
  },
  {
    slug: "dialogue",
    five: "Question a belief until clear",
    how: "Write something you believe. Answer questions about it, one at a time, until what it rests on is on the table.",
  },
  {
    slug: "mask",
    five: "Argue the other side, honestly",
    how: "Pick a question with two sides. Write the other side's case the way they would put it. Mark which lines you could mean.",
  },
  {
    slug: "provenance",
    five: "How a claim reached you",
    how: "Write a claim as it reached you. List each hand it passed through, and what each gained by passing it on.",
  },
  {
    slug: "fence",
    five: "Why was this rule here",
    how: "Name a rule or habit you want gone. Write what it might have been for, and how you know. Then decide.",
  },
  {
    slug: "overview",
    five: "A hard step, to scale",
    how: "Write a step you keep putting off. Say how bad it will be and for how long. Pull back and see it against the years it opens.",
  },
  {
    slug: "oblique",
    five: "A card from another angle",
    how: "Stuck on something? Deal a card and take it as a way in.",
  },
  {
    slug: "voice",
    five: "Why familiar things sound true",
    how: "Rate some answers and some statements. Then see which ones you had met before, and what a warm reply did.",
  },
  {
    slug: "toll",
    five: "What silence and signals cost",
    how: "Split ten dollars with a stranger. Then see what changes when nobody would know.",
  },
  {
    slug: "unison",
    five: "Read and hear at once",
    how: "Read a passage, hear one, then do both at once. Answer four questions after each. Nothing plays until you press play.",
  },
  {
    slug: "keel",
    five: "What holds when crowds lean",
    how: "Answer twelve questions alone. Answer them again with a crowd leaning on you. See what moved.",
  },
  {
    slug: "half-second",
    five: "The feed, before you notice",
    how: "Scroll a made-up feed. See what each card is built to do before you have had time to think.",
  },
];
