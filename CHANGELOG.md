# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- The lite build (045): `scripts/build-lite.sh` exports seventeen instruments as plain files for
  a static host (sieve, crowd, muster, botec, tack, slice, dialogue, mask, provenance, fence,
  overview, oblique, voice, toll, unison, keel, half-second) with no garden, no API and no
  snapshot. Each page says what the instrument is in five words and how to use it. A reader can
  write, keep and take off sheets; they are held in the page and gone on reload.
  `scripts/check-lite.mjs` refuses an export that holds a path, a name, a note id, garden data or
  a load from another host.
- The keel (044): a view, `/keel`, ported from the CAPP instrument Stop Flowing. Twelve positions
  answered 1–7 alone, then again inside a feed where one of each pair of topics comes with a poll
  and a top comment placed against the first answer; the other six are the control. The keel says
  what was arranged, then noise, pull and held of six, and draws every position on its own track
  as held, carried or pushed back. Up to three taken into four rooms (say it, soften it, keep
  quiet), then written down with where each came from and what would move it, set on a card to
  copy. Keeps nothing. ⇧⌘K in the app.
- The unison (043): a view, `/unison`, on reading while listening. Three invented passages, one
  read at the reader's pace, one heard and never shown, one shown and heard at once with the word
  being said marked, in an order drawn fresh; four questions after each. Side by side: each way's
  count, seconds and words a minute, how often chance alone would spread three rounds that far at
  the reader's own rate, a line of words a minute with the reader, the voice and the average adult.
  Then seven arrangements of page and ear, drawn as the channels, with what the studies found for
  readers in their own language, learning it, or finding reading hard, and the sources with DOIs.
  The voice is the browser's, on this machine; nothing plays until a press, and it keeps nothing.
  ⇧⌘U in the app.
- The toll (041): a view, `/toll`, the dictator game played four times and set side by side. Ten
  dollars and a stranger who will see the split; then, before it is carried out, a door — nine
  dollars to leave and the stranger is never told there was a game; then posted under the reader's
  name, with a door that keeps a receipt; then with no one to know. The receipt fills beside the
  rounds; what it came to names the most and the least a stranger got and who would have known, and
  sets the door against the game it cannot beat, beside Dana, Cain & Dawes's counts. Then the
  signal: a room of a hundred where a claim is so for forty, three dials (what being believed is
  worth, what the act costs if it is so, if it is not) and five rules walked with ← and → — high
  trust, low trust, high receipt, high signalling, the rules change — reading of those who do it how
  many it is so for, and what the room spends. Keeps nothing. ⇧⌘T in the app.
- The voice (040): a view, `/voice`, ported from the CAPP instrument the familiar voice. Four
  phases down one sheet. Eight of an assistant's answers rated for interest, four of their
  statements so and four not. One sentence from the reader and two replies holding the same
  information, one wrapped in six stock phrases about feeling, rated for how understood the reader
  feels; shown, the phrases are highlighted and named, the sentence is set beside itself with the
  pronouns turned round, and a warmth dial runs the template on anything. Sixteen statements rated
  for truth, eight met before. The debrief: the two means and their difference, a strip of every
  rating, what each statement is, the reply ratings, seven sources with DOIs. Keeps nothing. ⌘Y in
  the app.
- The slice (042): a view, `/slice`, on thin slicing and the biases that ride in the first second.
  Sixteen invented people start a job, eight on Ash and eight on Birch, and are met three times
  each: the first second and one moment, then three moments, then all six. Each time the reader
  calls in or out, one to four from surely in to surely out; after the third call the year is
  told. The deal is fixed, not left to luck: the six moments match the year for six of eight on
  each team, the first second for six of eight on Ash and four on Birch, and half of each team
  arrives with the first second pointing away from the moments. The debrief counts the calls that
  matched the year at each slice beside what a coin does, the calls that were sure and the sure
  ones that went against the year, what two plain rules would have matched on the same sixteen,
  how many calls went with the first second where it pointed away, and the two teams; then five
  studies with nine sources and DOIs. Keeps nothing. ⇧⌘S in the app.
- The canon (038): a view, `/canon`, which stories the garden actually tells. The roots are every
  stone three or more others reach for, with how — links, names, the term in use. Pick one, or
  come from a stone's reader with _its strand_, and the strand is drawn along time: what reaches
  for it above the line in the order it first appeared, its nearest kin by words below with the
  words they share. Ring up to ten touchpoints; the garden offers a few, dashed, each with why.
  Strike what is not the story. Say whether it is one story, whether the idea moved, whether it
  is of use, each beside the facts that bear on it; write the story; then the call, into the
  canon or left out. Kept, a strand reads what has come to reach for its root since. One file per
  strand in `niwa-vault/content/canon`; the deployed garden serves Specimen A's two, read-only.
  ⌘N in the app.
- The stones (039), a second sheet on the provenance at `/provenance/stones`: how each stone came
  into the garden — read, told, asked, made, lived or thought — after the Epistemic Garden's reading
  of how a thousand friendships started. Say where you think your ideas come from first, as six
  dials; then the count by route, as bars with your split as a tick on each. The Reader archive and
  Fieldnotes Sources are read off the file; the model on this machine reads the rest eight at a
  time and proposes a route only with a phrase copied from the stone, and a proposal whose phrase
  is not in the stone is dropped. Your marks, the rules' and the model's proposals are counted
  apart. Open a route to its stones and keep, change or take back each one. Filter by bed. Kept at
  `niwa-vault/content/genesis/marks.json`.
- The panel (037): a view, `/panel`, the garden read as eight markers over time, each on its own
  line and never added up: stones, threads, threads per stone, pairs written both ways, the share in
  the vocabulary, the share alone, the share tended in the month, and ideas unplanted. Each stone is
  dated by the first commit that holds its file, each thread by the later of its ends, and each
  marker says what it cannot see. One cursor reads every strip at the same week (← →). Count again
  without the ten most threaded stones, or without everything planted in bulk; the days planted in
  bulk are ticked through every strip and listed. After the Community Archive's measure of
  serendipity. Keeps nothing, asks no model. ⌘K in the app.
- The forecast (036), on the distribution: when you weigh a thing, the garden seals a guess at
  whether you will let it in — the calls you made on the eight nearest things you weighed before,
  counted by how alike they are, pulled toward your base rate as much as they are few — and opens
  it only after you let it in or pass, beside the base rate and what it rested on. A new panel
  scores the record: how far the garden's guesses and the base rate's sat from what you did
  (Brier), the skill between them once there are ten calls, five bins drawn against the diagonal,
  and of the calls it leaned toward how many you let in. The seal lives in the choice file as
  `forecast:`; choices kept before it are counted, not scored.
- The half-second (034): a view, `/half-second`, ported from the CAPP instrument of the same
  name. A synthetic feed of twelve cards run against a toy body: show the engineering and each
  card names what it is built to do and the sense it addresses; the gauges move and a bloom with
  no name appears at about 150 ms; scrub the half-second and below 500 ms the words are blank. The
  meters — standing under a norm you pick, threat, agency — move and do not move back; put it down
  and only the gauges settle. The feed learns four weights from every dwell, skip and tap and
  serves from them; zeroed, only the plain cards are left. Then the question twice: what you would
  say, in your own words, beside what the trace shows. One file per trace in
  `niwa-vault/content/half-second`; the deployed garden serves Specimen A's two, read-only. ⌘J in
  the app.
- The crowd (035): a twenty-fifth view, `/crowd`, base rate neglect walked through for someone who
  has never met it. The classic question first (a 99% test, one in a thousand, a positive), and your
  own number before any arithmetic; once said, it stands beside the crowd's count and beside what
  the people asked in the studies said, never graded. Then a thousand people, one dot each, in four
  steps: the crowd, who has it, everyone tested, only the flagged kept. Then three dials — how rare,
  how often those who have it are caught, how often the rest are flagged anyway — with the count
  large, the story in whole people and what each dial does from here, and five situations to set
  them to, two of which turn the count over. The same shape elsewhere, and the one question it
  leaves you with. Keeps nothing, asks no model. ⌘R in the app.
- The act (032): a twenty-fourth view, `/act`, from intention to action. Say what you mean to do, or
  _act on it_ from a stone or a kept envelope; the best that would come of it, what in you would
  stand in the way, and what you will do if it does. Then the steps, each as when this happens, I
  will do that, where and for how long, on a real day, dragged along a line to move it. Mark a step
  done or let go once it is done in the world and say what it was like. What was meant is drawn over
  what was lived. It reminds of nothing and keeps no streak. One file per intention in
  `niwa-vault/content/act`; the deployed garden serves Specimen A's, read-only. ⌘I in the app.
- The form (033): propositional logic on the dialogue's desk. Give each sentence a letter, write the
  premises and the conclusion over the letters — not, and, or, if … then, iff, or ¬ ∧ ∨ → ↔, or the
  ASCII — and each is read back in symbols and in your sentences. The rows are drawn, full ink where
  every premise holds, in the accent where the conclusion then does not, and the desk says what they
  show: a row where every premise holds and the conclusion does not, or that there is none, or that no
  row has every premise holding. Give an assumption a form too and the smallest sets that can't be
  held together are named. Nothing calls an argument valid or a sentence true. Kept in the dialogue's
  frontmatter; Specimen A's dialogue carries a form with its missing premise showing.
- The botec (031): a back-of-the-envelope calculation on every view. A tab under the margin's and
  the backslash open an envelope over whatever you are looking at, remembering the view and what
  was on the desk; _botec it_ on every stone. Say what you are working out, then a line at a time:
  what the line is, and a number or a range as you would say it — 3M, 2 to 3M, 1 in 20 to 1 in 5,
  3-10%, £40 an hour. Lines are taken down the page, times unless a line says ÷, + or −; `=` as a
  line's number breaks it down into lines of its own. A range is read as the middle nine in ten of
  what the line could be and five thousand draws are taken together, so the answer is a spread: a
  hundred dots, with where the page stands after each line beside it and what the answer leans on
  most under it. Every number is a handle dragged sideways. Draw a line across the answer — at 1 for
  it pays for itself — and the draws on each side are counted; afterwards, say what it came to and
  it is placed among the draws. A twenty-third view, `/botec`, holds the envelope at full size and
  the record. One file per envelope in `niwa-vault/content/botec`; the deployed garden serves
  Specimen A's two read-only, and its envelope works and keeps nothing. ⌘= in the app.
- The muster (030): a twenty-second view, `/muster`, Amanda Askell's four quarters as an
  instrument — the soldier, the paladin, the pacifist and the scout: after your side or after
  what is so, fighting or keeping the peace. Put a claim down with your prior and where it came
  from, which way you would rather it came out, and the line you would act at; then each piece of
  evidence as it came — which way it points, how many times more likely you would see it if that
  were so, whether you argued with it, took it in or let it pass — and where you stood after. On
  an odds scale your marks run beside your own weights multiplied (the scout and the paladin,
  braided: alone with the evidence they are one), the soldier and the pacifist by their rules;
  drag the prior, the line or a mark, and replay the pieces in another order to see who the order
  matters to. Put yourself on the field. Then run a room of the four round by round, one dealt
  piece a round said in a line — who was dealt what, what they said, who challenged it, what was
  shown up — as a court or as a stage, beside the same deal to rooms of one kind each. The desk
  counts your moves on what went your way and what went against you, and never places you in a
  quarter. One file per claim in `niwa-vault/content/muster`; the deployed garden serves Specimen
  A's two read-only. ⌘U in the app; _muster it_ on every stone.
- The fence (029): a twenty-first view, `/fence`, Chesterton's fence as an instrument. Before a
  thing is cleared away — a rule, a habit, a step, a custom, a line of code — set down what it
  costs to keep and who put it up, then what it might be for: each use marked for how you know
  it (a guess, or found out by asking, by finding it written, by watching it work) and whether
  the reason still holds; what would come through if it came down; whether it could go back up.
  The drawing is the fence across the lane: a rail for every use, inked when found, pencilled
  when guessed, broken where the reason no longer holds, and a latch that lifts once a use is
  found. Make the call — keep it, move it, take it down, or take it down for a while and look
  again on a day you name — and afterwards mark what came through; it crosses the ground line.
  Taking a fence down before a use is found asks once more, and the record says so. The rules
  in your memory are offered as fences already standing, each with the reason you gave then and
  the day its file first appears in git. One file per fence in `niwa-vault/content/fence`; the
  deployed garden serves Specimen A's two read-only. ⌘F in the app; _what was it for_ on every
  stone.
- The overview (028): a twentieth view, `/overview`, the overview effect turned on time. Write
  a step you keep putting off, how hard it will be at its worst and for how long, the life it
  opens if it goes as you hope — as it is, in the first person — and who you are on that road;
  mark how far above now the road is by a week, a month, a year and the horizon. The drawing
  opens close, where the dip is all there is, and pulls back through the scales of time to the
  horizon, to scale at every distance, so the dip ends as a hairline that kept its depth; a
  caption says how much of the frame it is (_the 30 minutes are 1 part in 87,700 of it_). Two
  roads fork at now; the difference between them is drawn. Take the step and the clock runs
  until you say it is over, then say how it was beside what you said before; or hold for 2.4
  seconds to let it go for today while the life fades, and say what stood in the way. The desk
  reads your numbers back and keeps before beside after; it never says a step is worth it. One
  file per step in `niwa-vault/content/overview`; the deployed garden serves Specimen A's two
  read-only. ⌘E in the app.
- The break (027): a nineteenth view, `/break`, mindful self-compassion as an instrument after
  Kristin Neff and Chris Germer. When something hurts: write it in a line, say three sentences
  in your own words — noticed, shared, kind — with the workbook's other wordings a click away,
  choose a hand, write what you need to hear, mark which sentence was hardest, take the break.
  Then, if you want: what you are saying to yourself beside what you would say to a friend in
  your spot, counted word by word (absolutes, shoulds, labels, contempt, 'you', allowance) with
  what the friend's version drops or adds; a letter from someone who loves you as you are;
  afterwards, how it went. The triad beside the sheet marks every break in the sentence that
  was hardest. The desk counts breaks, hands and the words that come back; it never says you
  are hard on yourself and never scores. The workbook's practices offered as cards. One file
  per break in `niwa-vault/content/break`; the deployed garden serves Specimen A's two
  read-only. ⌘B in the app.
- The wish (026): an eighteenth view, `/wish`, loving-kindness as an instrument. Your people
  on rings that widen from you to everyone — someone who has been good to you, a friend,
  someone you pass without a thought, someone you find difficult — with rings of your own
  between; a name on a ring is a being held. A sitting is composed from three lists you keep:
  the wishes in your words (each said after "may you be"), truths that hold for every being
  said of each one held, and facts you kept about yourself, one to begin from and one to carry
  out; the silences are stretched to fill the minutes. Sit in silence, a line at a time with
  the breath drawn on over each pause, or have the speech server on this machine write the
  sitting out first as one voice and listen. Say afterwards how it was. The garden offers facts
  in the record's words and people in your notes, hollow until kept. The desk counts sittings,
  minutes, days running and who was held; never whether you are kind. Files under
  `niwa-vault/content/wish`; the deployed garden serves Specimen A's practice read-only. ⌘G in
  the app.
- The sieve (025): a seventeenth view, `/sieve`, Bayes drawn as areas and built by hand. Put a
  question down with the worlds that could answer it and give each a width in parts — how you
  weigh them before looking, 1 : 100 — typed, or dragged on the line between two columns. Then
  sift a sighting: what you saw, and for each world how many in a hundred of it would show
  this; the box shades that much of each column from the top and only the shaded areas are
  compared. The next sighting is sifted through what passed the last. One sheet: the box drawn
  large, the ratio ladder beside it the way a primer writes it (before · passes · what passes =
  the ratio) with every number typed in place, and the steps as thumbnails underneath — before,
  each sighting, what passes, + sift. Drag a shade's edge to say it again; take a sighting back;
  add a world or take one off. The snooper is on the sheet when nothing is kept, and the quiet
  one at the party is a chip away; a question is a draft until kept. The desk reads the widths before, what each sighting passed and how many to one it
  weighed, what passes now in parts and in a hundred, whether the widest column changed hands,
  the heaviest sighting, and what it would take for the second to draw level — your numbers,
  multiplied, never a verdict. No model is asked. One file per question in
  `niwa-vault/content/sieve`; the deployed garden serves Specimen A's two read-only. ⌘S in the
  app; "sift it" from the reader and the catalogue page.
- The tack (024): a sixteenth view, `/tack`, directional accuracy as an instrument. A claim is
  set down and sorted by the flinch — do you want evidence to be able to change this? A
  belief goes in the sails: say where you lean on a line from not so to so that never reaches
  either end, write what you would expect to see if so and if not, then tack — what you saw,
  what it matched, where you lean now — and the sheet draws the path, inking any step across
  the middle in the accent. A commitment goes in the hull: write why, no evidence owed, name
  the day before which you will not reopen it, and when the window opens hold it again or let
  it go, on the record and marked early if early. The garden offers stones that share rare
  words with the claim, and the model on this machine can be asked what to go and look at —
  never whether — both hollow until kept. The desk reads tacks, steps, crossings, the rent,
  the window, the days held, and how much sits in the sails against the hull. One file per
  claim in `niwa-vault/content/tack`; the deployed garden serves Specimen A's two read-only.
  ⌘L in the app; "its tack" from the reader and the catalogue page.
- The mask (023): a fifteenth view, `/mask`, the ideological Turing test turned inward. Name
  a matter and the two sides, write your case in your voice, then the other side's as they
  would put it — to be read by them. Nothing judges the mask: you mark each of its sentences
  yourself as one you could mean, could say but do not, or could not write straight, and the
  desk lists what crossed and what you refused. It counts the tells in both voices —
  distancing, scare quotes, hedging, sneer, absolutes — and the 'we'/'they' of each, reads
  which of your values each case leans on and what the two share. The model on this machine
  can read the mask as an adherent and propose, hollow until kept, the phrases their side
  would never use and the reasons left out; every tell must quote the mask and it is never
  asked whether you pass. Where you stand is written last. One file per mask in
  `niwa-vault/content/mask`; the deployed garden serves Specimen A's read-only. ⌘T in the
  app; "in the mask" from the reader and the catalogue page.
- The dialogue (022): a fourteenth view, `/dialogue`, Socratic questioning as an instrument.
  A thesis is put down as first said and questioned in the open across six families —
  clarifying, assumptions, reasons and evidence, other viewpoints, implications, the question
  itself — with the reader answering every question in their own words. Questions come from
  a bank (the reader's own `questions.md`, then a starter in the garden's words), from the
  garden's record when the thesis is a stone, from the reader's hand, and — hollow until kept
  — from the model on this machine, asked only what to ask and forbidden to answer or judge.
  Closed questions are refused. The desk draws the six families as a wheel dashed where
  unasked, keeps a ledger of assumptions the reader examines (held, fell, cannot say), the
  terms clarified, and reads what the re-put thesis gained and lost. One markdown file per
  dialogue in `niwa-vault/content/dialogue`, readable as a transcript; the deployed garden
  serves Specimen A's read-only. ⌘D in the app; "question it" from the reader and the
  catalogue page.
- The oblique (021): a thirteenth view, `/oblique`, that deals one card at a time to come at
  the thing from an angle, after Eno and Schmidt's Oblique Strategies. Click, space or →
  deals, ← goes back, nothing repeats until the shuffle is out. Cards come from decks — one
  markdown file each in the vault, one card per paragraph, typed in from the desk or pasted
  from a deck the reader owns — and from a starter deck in the garden's own words; and the
  garden itself deals from the reader's record: a stone lying fallow, a ghost never written, a
  signed term, a value, something touched lately, each with the stone one press away. Any
  source can be struck from the shuffle. The card is put on the desk so a margin note says
  what it turned up; the desk reads those notes back and counts, never grades. The deployed
  garden deals the starter and its public stones and keeps nothing. ⌘O in the app; "a card"
  from the reader and the catalogue page.
- The notice (020): a twelfth view, `/notice`, for how to use the garden and what it leaves
  to you. It opens with the stance — an instrument for overthinking on purpose, so that the
  going round ends in something checked against your own record rather than in more going
  round; the judgment is yours, and nothing here scores, ranks, recommends or says whether a
  thing is true — then says what the garden is grounded in (your writing read from disk,
  dates, what you checked, words counted, your own marks, and the limit), gives one way round
  it when something is on your mind (ten _if_s, each naming its view with a link and the
  key), puts each of the eleven views on one card (for, do, reads back, never), lists the
  keys, and ends with what it will not do and what is yours to do. Every word is in
  `content/notice.ts`; `lib/notice.ts` checks that every view has a card and nothing in the
  text belongs to one machine, and the test insists the promises stay in so many words. ⌘?
  in the app.
- The provenance (019): an eleventh view, `/provenance`, for how a claim reached you and
  nothing about whether it is so. Put the claim down as it arrived and, if you can see that
  far back, as it was first said; name the hands between — a feed, a post, the press, a
  text, someone said, a search, a model, your own eyes — each with its day, its own
  wording, a link, what it gains if you believe this, what it runs on, and its record. The
  sheet draws the chain from the first saying to you, a hand solid only where you read its
  link once or saw it yourself and hollow otherwise, a ring on the line where you marked
  the wording as turned; under it, hand to hand, what each wording gained and lost, numbers
  first. The claim's words are counted by family — certainty, absolutes, urgency, sides,
  unnamed authority, reframing, heat — and whether it says where it got this. Say how you
  know it, name what would settle it and how each check went. Bound to a stone, the desk
  says what the garden itself flows into it and which hosts those inputs name. _Ask what to
  ask_ has the model on this machine propose questions to put to each hand, checks, and
  turns in the wording, pinned to hands that exist and hollow until kept; it is never
  asked whether the claim is true. One markdown file per claim in
  `niwa-vault/content/provenance`; the deployed garden serves Specimen A's read-only. ⌘P in
  the app; "its provenance" from the reader and the catalogue.
- The margin (018): a tenth view, `/margin`, and a tab at the edge of every other one. Open
  it — the tab, or the apostrophe — and say what comes to mind while looking: typed, or
  spoken into the microphone. A note keeps its moment, the view it was made at and that
  view's whole address, and what was on the desk — the stone in the reader, the pathway on
  the alarm, the entry on the chronology — as _about_. A spoken note can be _written out_
  through the speech server already on the machine (Parakeet on 127.0.0.1:8880) and the
  words corrected by hand. `/margin` reads it all back newest first, by day, filtered by
  view, by thing, or by a word, with a reading that counts and never grades. One markdown
  file per note in `niwa-vault/content/margin`, the audio beside it. ⌘M in the app.
- The alarm (017): an eighth view, `/alarm`, the fight-or-flight sandbox moved into the
  garden and handed the reader's own names. The circuit is theirs — triggers with how hard
  each hits and the defences it pulls, defences with their shape (fight, flight, freeze,
  fawn) and cost, brakes with how fast they work, and the sandbox's four dials as how loaded
  they are today — kept in `circuit.json`. A pathway is marked against it: what it touches
  and how much, which brakes are within reach, which defences are expected; its line runs
  from the alarm to hypervigilance or calm by the marks alone, beads on the line for each.
  _Poke it_ runs the toy body with the reader's triggers as cues and their brakes as the
  buttons: the hand-drawn circuit lights, a heart beats at rate, eight gauges and a
  forty-second timeline show the surge, and a sentence sums the run. _How did it go?_ is
  asked after the fact and counted. Pathways are one markdown file each; the deployed
  garden serves Specimen A's circuit read-only. ⌘8 in the app; "its alarm" from the reader
  and the catalogue.
- The way (016): a ninth view, `/way`, Think Forward-Reverse moved into the garden with its
  model brought home. Two papers in the reader's own words — where they are, and where they
  mean to be, written as if it is already so — with the line from now to then between them:
  first moves below, what had to be true right before above, what stands in the way hatched
  underneath. The texts are read back as facts: which sentences of the then still look ahead,
  and the vocabulary of the change. _ask for the way_ has Ollama on this machine propose what
  changes, the steps back and forward with months, and the obstacles with when–then plans —
  all hollow until kept; _say the then again_ retells it in the present tense for the reader
  to take or drop. A kept, dated step can be set down on the chronology. _stand at the then_
  turns the sheet into the memoir. One markdown file per way in the vault. ⌘9 in the app.
- The chronology (015): a seventh view, `/chronology`, the standalone number line moved into
  the garden. A life as a line, the inner life above it and the world below in lanes the
  reader names; a day is a hand-drawn mark sized by how large it looms, a stretch a bar, a
  coarse day placed at the middle of its period with a whisker across it, an entry ahead of
  today hollow. The circumstances run over the lanes — structure and conjuncture as bands
  packed into rows, happenings on a rule — and gaps the record does not speak for are hatched
  and named for why. Two scales, clock and proportional (ln(1 + age)), invert exactly. The
  present drags and the reading says what was so at that day. ⌘ wheel zooms, drag pans, a
  strip brackets the window on the whole. Double-click sets down; drag re-dates; the desk
  edits everything and asks _would you have it again?_ without totalling it. Under the lanes,
  every day the garden's notes speak of; _its dates_ from the reader and the catalogue. Entries
  are one markdown file each in the vault, the life is `life.json`. The deployed garden serves
  the synthetic Specimen A read-only. ⌘7 in the app.
- The course (014): a sixth view, `/course`, the site's breakout figure made honest with
  the garden's data. A stone is the belief; what flowed straight into it is laid across the
  sheet as hand-drawn bricks in the order it came, months ticked underneath; the belief is
  launched from a paddle labelled _judgment_ and drawn as a pen line through every brick,
  bending up at each input the reader marks _toward_ the question and down at each marked
  _away_, straight through the unweighed, ending at a disc with a short arrow the way the
  last bend left it. The bricks are grey until the reader says. The question runs along the
  top as a horizon, put in words on the desk and kept with its earlier phrasings when it is
  re-put. The reading counts the marks, names what kind of thing did the bending, says what
  has hit the belief since it was last rewritten, and grades nothing. _Arriving_ lists what
  came lately that speaks the belief's words and is not threaded to it yet. The belief's
  own git history dates the field: the days its file changed are ticked underneath as the
  days it was steered, and each input is dated by the day its name first appeared in the
  file, falling back to the input's own date where the record cannot say — the card says
  which. Courses are kept one markdown file per belief in the vault. Marks float over the
  chosen brick; _its course_ walks to an input and `[` walks back. ⌘6 in the app; "its
  course" from the reader and the catalogue.
- The flow (013): a fifth view, `/flow`, with the garden's threads given a direction — a
  note that cites a thing was fed by it — and walked from any one stone: what flowed into
  it fans left by hop, what it flows into fans right, pen arrows in their kind's colour,
  the ones that run both ways in the accent, fallow roots hollow, unwritten ones dashed;
  hover lights a whole path, stones slide when the centre moves. The reading names what
  it rests on, which roots have moved or were never written, the linchpin other roots
  pass through, the loops, and what would move if it changed. _What shaped the most_ and
  _what runs both ways_, measured. ⌘5 in the app; "in the flow" from the reader and the
  catalogue.
- The distribution (012): a fourth view, `/distribution`, with the garden's own taste drawn
  as a curve — every stone with text placed by its kinship (mean likeness to its eight
  nearest stones, on shared words) and standardised against the garden's spread, with
  every stone as a mark under the curve in its bed's colour. Three windows (everything,
  90 days, 30 days). σ bands to hover, hold and list. Paste a title and a line, or a link
  read on your press, and the thing drops onto the curve at its place with its kin, the
  words they share, and the glossary terms it speaks. "let it in" / "pass" keeps the
  choice as a file with where it sat, drawn as a tick under the axis. Two measures —
  words, and themes from the garden's own co-occurrence (latent semantic analysis, no
  dependency) — with the reading saying what a gap between them means, and a text the
  themes cannot hold refused a theme placement rather than given a noisy one. The thing moves
  on the curve as you type; a press pins it to a tray so several can be weighed
  together, with threads drawn from the one in view to its kin.
- The bearing (011): a third view, `/bearing`, with the reader's values drawn by hand
  as overlapping circles on one sheet. Hover floods a value, click holds it, a membership
  cursor prints `cursor ∈ T ∩ P · keep the exit`. A decision typed on the desk becomes a
  stone; dragging it to where it sits is the judgment, and the desk reads the placement
  back — the set expression, the region's name, what it is silent on, and the garden's
  stones about each value it touches. An optional heading reads as what it gains and
  leaves. Decisions are kept one markdown file each in the vault; values come from the
  reader's `values.json`, edited in place on the desk (names, meanings, terms, hues,
  region names, three circles or five) and written back. Double-click the sheet to set a
  stone down where you point; arrow keys nudge it; a stone moved on a later day keeps its
  trail in pencil; _let go_ can be undone for nine seconds. Nothing is scored.
- Drawn, not computed (010). One seeded stroke generator, `lib/hand.ts`, draws the panel
  borders, the rings, underlines and strikes, and the sheets' left edges, every line a
  pressed ribbon rather than a ruled stroke. Stones are discs drawn on paper — inked edge,
  hatching away from the light — that always face the reader; threads are one-pixel pen
  lines, each bowed its own way. Map labels, captions and marginalia are in a hand face
  (Caveat); the paper has grain. `docs/design/sketched.svg` is the design sheet, rendered
  from the same generator for import into Figma.
- The lasso: hold ⇧ and draw a ring round stones to gather them. The ring is inked, the
  stones inside are listed, the rest of the garden dims.
- A card follows the pointer over a stone: bed, threads, title and the first breath of the
  note, before it is opened.
- The walk: stones opened in turn are remembered as `walked A › B › C` in the reader and
  drawn on the map as a dashed pencil trail; each step returns there, and `[` steps back one.
- From the Figma Make pass: every catalogue row carries the first line of its note under the
  name, the open row is underlined by hand instead of barred, and the garden's filters have
  an `all on` reset beside the fold.

### Changed

- No Japanese or Chinese characters anywhere: the views are named in English, the masthead
  reads `niwa` with the view's name under it, the app is `niwa.app` (⌘4 opens the
  distribution) and its icon is a drawn ring with one rust stone.

- Memory notes whose `name:` is only a filename slug take their title from `MEMORY.md`,
  the index a person reads: 88 of 90 labels now read as words.
- Garden search puts a note named what you typed before notes that only mention it.
- The garden's Beds & threads panel folds away, remembers it, starts folded on a phone,
  and says how many filters are off while folded.
- The Mac app's window title follows the page, so garden and catalogue are told apart in
  the window switcher.

### Fixed

- A link to a way, a pathway, the margin or a claim opens what it names (016, 017, 018, 019).
  The way and the provenance read `?id=` only when their files arrived, and the address sync
  had taken it off on mount, so the one touched last opened and the address was rewritten to
  it. The alarm and the margin read the address on mount, but the dev server mounts every
  view twice and the first mount's sync took it off before the second read it: the alarm
  opened nothing for `?id=` or `?stone=`, and the margin dropped `?view=` and `?about=` and
  lit no note for `?id=`. All four sync only once they are read, as the overview does.
- A link to a break or a sieve opens what it names (027, 025). The dev server mounts every
  view twice, and the first mount's address sync took `?slug=` off before the second read it:
  the break opened a fresh sheet, and the sieve opened its newest question and rewrote the
  address to it. Both sync only once they are read, as the overview does.
- Syntax shown in code no longer plants ghost stones (003). A `[[ref]]` inside a code fence
  or inline backticks — a lesson teaching the syntax, an agent file asking for links — was
  counted as an idea never written, and `links`, `wikilinks` and `slug` ranked among the
  most reached-for. A ref that resolves keeps its thread wherever it was written. A table's
  escaped pipe, `[[Note\|shown]]`, no longer leaves its backslash in the name.
- Clicking empty ground in the garden now puts the selected stone down, as `esc` did.
- The Next.js dev badge no longer sits over the filters in the Mac app (`devIndicators`).
- The garden search had `outline-none` with the ring supplied only by accident; it shares
  the catalogue's explicit focus ring. The view tabs meet the 24px target size.

### Added

- The catalogue, `/catalogue`: every note as a row, searchable to the word, grouped by bed,
  section or stage, sortable, with its state in the URL. A field of one mark per note shows
  what a search or filter is looking at against the whole garden; an opened page carries its
  trail, its siblings in order, and the same field with its neighbourhood lit. `lib/place.ts`
  holds the placing logic, tested on its own.
- Vault notes carry `parent` and `tags`, so Notion's page tree is data the views can walk.
- The Mac app's View menu: Garden ⌘1, Catalogue ⌘2, Back ⌘[.

- niwa-vault as a fourth source (`NIWA_GARDEN_DIR`): the Notion workspace, the Readwise
  Reader archive and the hand-written garden notes, as `notion`, `reading` and `garden`
  stones. Their slug links resolve inside the vault first; `related:` frontmatter draws a link.
- Two derived thread kinds: `mention`, where a note's prose names another by title, and
  `twin`, the same document filed in two sources.
- The Reader reads rather than previews: nested and numbered lists, checkboxes, callouts,
  links, images from the vault via `/api/media/<file>`, no 60-block cap. Written links and
  mentions are split into what a note reaches for and what reaches for it.
- The Mac app opens a note's outbound links in the browser instead of dropping them.

### Fixed

- The display serif and the mono face never loaded: `--font-display` and `--font-mono` were
  declared on `:root` but reference variables next/font defines on `<body>`, so both resolved
  invalid and fell back to the sans. They are declared on `body` now.
- The theme did not survive a reload: the write effect ran before the read and stored `paper`
  over the saved choice. One hook, `useTheme`, reads first.

- Repos. `~/Code` became a directory of symlinks and every repo silently left the garden;
  links are now followed, and a note naming a repo's real path resolves to it.
- The watcher and the memo fingerprint cover the vault, so editing a note there regrows the
  garden in place.

### Changed

- The chronology (015), second pass: zooming eases instead of jumping, and the strip at the
  bottom is a brush — drag it to pan, drag its ends to resize — with `+` `−` chips on the sheet.
  The world is offered: dated public happenings and eras (the pandemic, lockdowns, ChatGPT,
  the 2008 crash, demonetisation, and more) drawn faintly above the line; click one to let it
  in as your own entry. A chosen entry drops plumb lines through every lane, a stretch a wash
  between its ends, so what sat beside it can be seen; the desk lists what sat within a year.
  Threads between entries are the reader's own, drawn with one of four verbs and kept in the
  file. Another life — a folder of the same shape under `others/` — can be laid alongside,
  read-only, in their words; the specimen is the first.

## [0.1.0] - 2026-09-19

First tagged state. The garden has been in daily use on one machine since 17 September 2026;
this tag is the point at which the repository around it was made legible to someone else.

### Added

- The graph. `lib/garden.ts` reads a memory directory, a notes vault and a code tree at
  request time and derives a typed graph: nodes with a kind, a stage and a degree, and links
  of four kinds. No database, no index, no cache on disk.
- Four kinds of thread, drawn differently: a written `[[wikilink]]` resolved across four slug
  styles, a glossary term practised literally in a note, a note pointing at code that exists
  on disk, and an unresolved link.
- Ghost stones. An unresolved wikilink becomes a hollow stone — an idea named often enough to
  link to and never written down. `lib/ghosts.ts` ranks them by how many distinct notes point
  at each, and `scripts/unplanted.mjs` prints that list.
- The canvas. `components/Garden.tsx` renders the graph with three.js and 3d-force-graph;
  `components/Reader.tsx` opens a stone and lets you follow its links.
- Live updates. `/api/watch` is server-sent events over `fs.watch` with a 15-second poll as
  backstop, and the canvas grows in place rather than reloading.
- Two themes, paper and sumi, defined once in `lib/palette.ts` and fed to both the CSS
  variables and the three.js materials.
- The public seam. `lib/publish.ts` projects topology without strings, `content/public.ts` is
  the allowlist, a tripwire audit refuses to bake anything private, and
  `scripts/deploy-public.sh` re-audits the artefact on disk before shipping it.
- 28 unit tests over `lib/`, run with `node --test` after `tsc --noEmit`, and a GitHub Actions
  workflow that runs them on push and pull request.
- A LaunchAgent template and `scripts/install-launchd.sh`, so the garden comes up at login on
  whatever machine it is installed on.
- Documentation: `README.md`, `AGENTS.md`, `CONTRIBUTING.md`, `SECURITY.md`,
  `docs/ARCHITECTURE.md`, `docs/DECISIONS.md`, `docs/TEMPLATE.md` and one file per feature
  under `docs/features/`.

### Removed

- The password-gated private deployment, deleted deliberately on 18 September 2026. The full
  garden stays on the machine; only the audited public snapshot ships.

[unreleased]: https://github.com/pvcomms/niwa/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/pvcomms/niwa/releases/tag/v0.1.0
