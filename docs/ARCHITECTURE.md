# Architecture

> The map. Read this instead of crawling the repo.

## In one paragraph

niwa is a Next.js app that reads four directories on the machine — memory, the Fieldnotes
vault, niwa-vault's notes and the code tree — derives a graph from them at request time, and renders it as a 3D force-
directed garden. There is no database and no build step for the data: `/api/garden` re-reads
and re-derives on every request, memoised only against file mtimes, and a server-sent-event
stream tells the open canvas when something on disk changed so the garden grows in place. A
second, separate path bakes a **sanitised** snapshot for public deployment, keeping the
topology and discarding every private string.

## The tree

```
niwa/
  app/
    page.tsx            server component; reads the garden, hands it to the canvas
    catalogue/page.tsx  the same garden as a table (Suspense around the URL-state client)
    bearing/page.tsx    the reader's values as one sheet; decisions set down on it
    distribution/page.tsx  the garden's taste as a curve; a thing weighed against it
    flow/page.tsx       the threads given a direction; one stone's roots and reach
    course/page.tsx     a belief steered through what hit it, marked after the fact
    chronology/page.tsx a life as a number line; the conditions it was lived under
    alarm/page.tsx      will this pathway set off the reader's fight or flight? their circuit, a toy body
    way/page.tsx        from where you are to where you mean to be, written as if it is so
    margin/page.tsx     what the reader said to themselves while looking, read back by day
    provenance/page.tsx how a claim reached the reader: the hands, their wordings and interests; never a verdict
    provenance/stones/page.tsx how each stone came into the garden — read, told, asked, made, lived, thought — the reader's split said first, then the count; the reader's marks, the rules' and the model's proposals kept apart; never which route is the better one
    oblique/page.tsx    a card dealt to come at the thing from an angle, from the reader's decks and from the garden itself
    dialogue/page.tsx   a thesis questioned in the open, six families, until its assumptions are on the table; never answered
    mask/page.tsx       the other side's case written in its own voice and marked for what the reader could mean; never judged
    tack/page.tsx       a claim sorted by the flinch into the sails or the hull; a belief moved a tack at a time, a commitment held until a day named; never said to be so
    sieve/page.tsx      Bayes drawn as areas, by hand: worlds as columns as wide as the reader weighs them, a sighting shading each by how much of it would show; only the areas compared; never which is so
    wish/page.tsx       loving-kindness as an instrument: the reader's people on rings that widen from you to everyone; a sitting composed from their wishes, truths of every being and facts they kept; said in silence or written out as one voice; never whether they are kind
    break/page.tsx      mindful self-compassion as an instrument, after Neff and Germer: what hurts, three sentences in the reader's words, a hand, what they need to hear; the friend's voice beside their own, counted word by word; a letter; afterwards; never a score
    overview/page.tsx   a step put off, drawn to scale against the life it opens: close, the dip is all there is; pulled back through the scales of time, a hairline that kept its depth; take it and say after how it was, or hold to let it go for today; never whether it is worth it
    fence/page.tsx      a thing about to be cleared away, and what it was for: each reason marked for how it is known and whether it still holds, what would come through, whether it could go back up; the call dated, afterwards; never whether it should come down
    muster/page.tsx     Askell's four quarters as an instrument: a claim alone with its evidence beside the soldier, the paladin, the pacifist and the scout, then a room of them run round by round; never where the reader stands
    botec/page.tsx      the back of an envelope at full size: a thing worked out from rough guesses, a line at a time, the answer as a hundred dots with what it leans on; the envelopes kept; never whether a thing is worth doing
    act/page.tsx        from intention to action: what is meant, the best of it and what stands in the way, the steps as if-then plans on real days, marked done in the world and what it was like; never a reminder or a streak
    crowd/page.tsx      base rate neglect walked through in a thousand people: the reader's guess before any arithmetic, the crowd a step at a time, three dials and five situations; counts, never a grade; keeps nothing
    half-second/page.tsx a feed engineered against a toy body: twelve invented cards, gauges that move at 150 ms and a bloom with no name, the half-second scrubbed, the meters that do not move back, what the feed thinks the reader is; the question twice — what they would say beside what the trace shows; never that they were hooked or should put it down
    canon/page.tsx      which stories the garden tells: a root many stones reach for, its strand drawn along time — what reaches for it above the line, kin by words below — touchpoints ringed, what is not the story struck, three questions answered in the reader's words, the story, the call; never which strands belong
    slice/page.tsx      sixteen invented people met three times each — the first second and one moment, then three, then six — and called in or out: the debrief sets your calls that matched the year beside a coin and two plain rules, how many you were sure of, whether your calls went with the first second where it pointed away from the moments, and the two teams; keeps nothing; never that you were swayed
    voice/page.tsx      a claim said twice and a reply said warmly: eight answers skimmed, two replies rated with the same information, sixteen statements rated for truth, then the debrief — the two means and their difference, what the six phrases were; keeps nothing; never that the reader was fooled
    toll/page.tsx       the dictator game four times — seen, a quiet door offered after the split, posted, no one to know — on a receipt beside the study; then a room of a hundred where a claim has to be shown, its rules walked from a word being enough to a signal that keeps getting dearer; keeps nothing; never which round is the reader
    keel/page.tsx       twelve positions answered alone, then again in a feed where one of each pair has a crowd placed against the first answer; noise beside pull, each position held, carried or pushed back; up to three taken into four rooms; written down with where each came from and what would move it; keeps nothing; never which positions are worth holding
    panel/page.tsx      the garden read as eight markers over time, each on its own line: stones, threads, threads per stone, pairs written both ways, in the vocabulary, alone, tended in the month, unplanted; dated from git; counted again without the ten most threaded or what was planted in bulk; never added up
    unison/page.tsx     reading while listening: three passages — read, heard, both at once — four questions after each, in a voice on this machine; side by side with the reader's pace and the voice's; seven arrangements of page and ear drawn with what the studies found; keeps nothing; never which way the reader should read
    notice/page.tsx     how to use the garden and what it leaves to the reader; reads nothing
    layout.tsx          theme <style> block, generated from lib/palette.ts; the margin's and the botec's strips under every page
    globals.css
    api/
      garden/route.ts   GET the derived graph (full, or public when NIWA_MODE is set)
      watch/route.ts    SSE; emits when the fingerprint of the sources changes
      bearing/route.ts  GET values + decisions; POST/DELETE a decision, PUT the values (404 when deployed)
      taste/route.ts    GET the curves; POST weigh a thing or read a link; PUT/PATCH/DELETE a choice
      course/route.ts   GET courses or a belief's git history; PUT one; DELETE (frozen when deployed)
      chronology/route.ts GET the life and every entry (the specimen when deployed); PUT an entry; PATCH the life; DELETE
      alarm/route.ts    GET the circuit and every pathway (the specimen when deployed); PUT a pathway; PATCH the circuit; DELETE
      way/route.ts      GET the ways; PUT one; DELETE; POST asks the model on this machine (404 when deployed)
      margin/route.ts   GET the notes (the specimen when deployed); POST one, multipart with the audio; PATCH; DELETE
      margin/audio/[name]/ a voice note by name; 404 when deployed
      margin/say/route.ts POST writes a voice note out through the speech server on this machine (404 when deployed)
      genesis/route.ts  GET every stone with the mark that stands on it and the reader's split; PUT the split; PATCH the reader's word on a stone; POST has the model read the next eight unread (404 / frozen when deployed)
      provenance/route.ts GET the claims (the specimen when deployed) or `?stone=` the garden's evidence; PUT; DELETE; POST reads a link once or asks the model (404 when deployed)
      oblique/route.ts  GET the decks and every card the garden can deal (`?id=` names the stone it is about); PUT adds a card to a deck of the reader's; DELETE takes one back (404 when deployed)
      dialogue/route.ts GET the dialogues + the bank (the specimen when deployed) or `?stone=` the garden's questions about a stone; PUT; DELETE; POST asks the model what to ask (404 when deployed)
      mask/route.ts     GET the masks + the values' names and terms (the specimen when deployed; `?id=` the stone it is about); PUT; DELETE; POST asks the model to read the mask as an adherent (404 when deployed)
      tack/route.ts     GET the claims + the values' names and terms (the specimen when deployed; `?id=` the stone it is about; `?q=` the stones the garden offers to look at); PUT; DELETE; POST asks the model what to go and look at (404 when deployed)
      sieve/route.ts    GET the questions + the values' names and terms (the specimen when deployed; `?id=` the stone it is about); PUT; DELETE; no model is asked
      wish/route.ts     GET the pods, sittings, the three lists, what the garden offers (facts in the record's words, people in the notes) and whether the speech server is up (the specimen when deployed); PUT a pod, pods, a sitting or a list; DELETE
      wish/say/route.ts POST writes a sitting out as one voice through the speech server on this machine, silence kept as silence, a cue per line (404 when deployed)
      wish/audio/[name]/ a sitting's voice by name; 404 when deployed
      break/route.ts    GET the breaks (the specimen when deployed; `?id=` the stone it is about); PUT; DELETE; no model is asked
      overview/route.ts GET the steps (the specimen when deployed; `?id=` the stone it is about); PUT; DELETE; no model is asked
      fence/route.ts    GET the fences, and the rules in the record as fences already standing with their reasons and the day each file first appears (the specimen when deployed; `?id=` the stone it is about); PUT; DELETE; no model is asked
      muster/route.ts   GET the claims (the specimen when deployed; `?id=` the stone it is about, its name and first line); PUT; DELETE; no model is asked, and the room runs in the page
      botec/route.ts    GET the envelopes (the specimen when deployed), or `?head=1` whether this garden keeps; PUT; DELETE; no model is asked and nothing of the garden is read — the draws are taken in the page
      act/route.ts      GET the intentions (the specimen when deployed), `?id=` a stone or `?botec=` an envelope to act on; PUT; DELETE (404 when deployed); no model is asked
      half-second/route.ts GET the traces (the specimen when deployed; `?id=` the stone it is about); PUT; DELETE; no model is asked and nothing is measured from the reader — the feed runs in the page
      canon/route.ts    GET the strands kept, the roots (every stone three or more reach for) and, with `?root=` or `?id=`, the strand that grows from one (the specimen when deployed); PUT; DELETE; no model is asked
      panel/route.ts    GET the stones, threads and each stone's days from git (the public snapshot dated by last change when deployed); no model is asked and nothing is kept
      media/[name]/     serves niwa-vault attachments by bare filename; 404 when deployed
  components/
    Garden.tsx          3d-force-graph + three.js scene; all materials from lib/palette
    Reader.tsx          the panel that reads a stone: markdown, links out, links in
    Markdown.tsx        the note renderer both views share
    Catalogue.tsx       the table: search, group, sort, the whole, URL state
    Page.tsx            a catalogue row opened: trail, siblings, the field, the note
    Field.tsx           every note as one mark, bed by bed; the part lit against the whole
    Bearing.tsx         the bearing's state, writes, drag and keyboard; the desk
    Distribution.tsx    the curve with every stone under it, the bands, the drop, the desk
    Flow.tsx            one stone at the centre, roots left and reach right, the reading
    Course.tsx          the course's sheet, marks and desk
    Chronology.tsx      the number line: lanes, circumstances, gaps, the present, the desk
    Alarm.tsx           the threat circuit, the pathway's line, the run, the desk
    Way.tsx             the line from now to then, the two papers, the memoir, the desk
    Margin.tsx          the notes by day, the desk that reads them by view, thing or word, the reading
    MarginStrip.tsx     the tab at the edge of every view and the strip behind it; mounted in layout.tsx
    BotecStrip.tsx      the botec's tab under the margin's, the backslash, and the envelope over any view; the draft kept in the browser until it is kept; mounted in layout.tsx
    Act.tsx             one sheet: the intention, the best, what stands in the way and the plan for it, the steps with their days dragged along a line, meant drawn over lived; the desk: the reading, the record, what it holds to
    Envelope.tsx        the envelope both share: the question, the lines as an outline with their signs and numbers — each end a handle dragged sideways — where the page stands after each (the ladder, on a wide sheet), the answer as a hundred dots, a line across it, what it leans on
    Provenance.tsx      the chain of hands, the two wordings, hand to hand, the checks; the hand's card on the desk
    Genesis.tsx         the stones' sheet: the reader's split as six dials, the count by route as bars (yours solid, rules in ink, proposals hatched) with the split as ticks, the beds, the model's reading run, a route opened to its stones with their reasons and the six routes to keep or change
    Oblique.tsx         the card, the deal, this sitting's draws; the desk: sources struck from the shuffle, a card added, the reading
    Dialogue.tsx        the thesis as first said and as it stands, the turns, the next question three ways; the desk: the wheel, the ledger of assumptions (each with a form), the form, the terms, the reading
    DialogueForm.tsx    the form on the dialogue's desk: letters, premises, the conclusion, each read back in symbols and words; the rows; the lines the rows show
    Mask.tsx            the matter and the sides, the two cases with their census, the sentences marked, an adherent's reading, where you stand; the desk: what crossed, the two voices, values, common ground
    Tack.tsx            the claim and the flinch, the sails and the hull; a belief's rent, the path its tacks drew, what would move it; a commitment's why and window, reopened on the record; the desk: the reading, values, the two layers
    Sieve.tsx           one sheet: the question, the ratio ladder (names, before, passes, what passes — every number typed in place), the box drawn large by hand — widths dragged, shades dragged — the steps as thumbnails under it, + sift; the desk: the reading, the questions kept and the two examples, what the sieve holds to
    Wish.tsx            one sheet: the rings with the beings named on them, the next sitting (minutes, which rings, begin in silence or in a voice), the pod or being picked, the sittings; a sitting running — one line, the breath drawn on over the silence, hold / next / end, what you said; the desk: the reading, the wishes, the truths, what is true of you and what the garden offers, what the wish holds to
    Break.tsx           one sheet: what hurts, the three sentences with the workbook's other wordings to hand and the hardest marked, a hand, what you need to hear, take the break; the triad drawn beside it with a mark per break; the friend's two voices and their reading, the letter, afterwards; the desk: the reading, the record, the practices offered, what the break holds to
    Overview.tsx        one sheet: the step, the drawing — two roads forking at now, the dip and the difference between them, the words laid over it — the altitude rail, the numbers typed, the life and who you are on that road, take it or hold for not today, afterwards; the desk: the reading, the record, what it holds to, where it comes from
    Fence.tsx           one sheet: the fence and what it costs, who put it up and when, the drawing — a rail for every use, inked when found, pencilled when guessed, hollow from the record, broken where the reason no longer holds, the latch that lifts once a use is found, what would come through on the other side — then what it might be for, what would come through, putting it back, the call, afterwards; the desk: the reading, the record, the fences already standing, what it holds to
    Botec.tsx           the envelope at full size, afterwards — what it came to; the desk: the reading, the record, what it holds to
    Muster.tsx          one sheet: the claim, the prior and where it came from, the side the reader would rather, the line they would act at; the path on an odds scale — the reader's weights braided for the scout and the paladin, the soldier, the pacifist, the reader's marks, all dragged in place and replayed in another order; what came in; the field with a room of the four, seated and seen out by a click, the reader's own ring; the room run round by round, a line a round, the lanes; the same deal to five rooms; who else holds a view, afterwards; the desk: the reading, the record, what it holds to
    Crowd.tsx           one sheet: the question and the reader's number, the thousand seats walked in four steps, the dials with the count large and the story in whole people, the same shape elsewhere, what it leaves to you
    Toll.tsx            one sheet: the game, the four rounds a panel at a time with ten coins to click across and the door as two whole outcomes, the receipt filling beside them, what it came to beside the study; the signal — five rules to walk, three dials, the hundred seats, of those who do it how many it is so for, what the room spends; the same shape elsewhere, sources
    Keel.tsx            one sheet: the claim; alone, twelve scales sealed on going on; the current, a feed with six polls and six unanswered; the keel — what was arranged, noise, pull, held, each position on its own track; the rooms; the articles set down on a card to copy; the sitting, a specimen, what it leaves to you, sources beside
    Canon.tsx           one sheet: the strand's name, the drawing along time with touchpoints ringed and offers dashed, the stones with how each got in, what joined since it was kept, the three questions each with its because, the story, the call; the desk: the reading, the canon by call, the roots with how each is reached for, the record, what it holds to
    Panel.tsx           one sheet: the lead and the headline, the two checks, eight strips across the same weeks with one cursor, the days planted in bulk, the ten most threaded, what it leaves to you
    Unison.tsx          the sitting and the voice (a speaking voice on this machine, its pace and loudness, nothing until a press); the rounds — the passage shown, heard as slugs that fill, or shown with the word being said marked — and their questions; side by side; the channels drawn for seven arrangements with their findings and sources
    Notice.tsx          the stance, the grounds, one way round, each view on a card, the keys, not and yours
    desk.ts             what is on the desk right now, put there by each view, read by the strip
    BearingSheet.tsx    its SVG: rings in the hand, the flood, the cursor, stones, headings, trails
    ValuesEditor.tsx    the values edited in place, written back to values.json
    ViewSwitch.tsx      the twenty-five tabs; useTheme.ts is the theme all share
    Sketch.tsx          a hand-drawn stroke laid over its parent; SheetEdge for the sheets
  lib/
    garden.ts           THE derivation. sources → nodes → links → stats. pure, testable
    place.ts            where a note sits: trail, children in order, one reading order
    hand.ts             seeded pen strokes: box, ring, underline, strike, edge, jitter
    bearing.ts          the bearing's geometry, readings and file format. pure, testable
    bearing-store.ts    reads values.json and the decisions; where the garden writes
    taste.ts            tokens, tf-idf, kinship, curves, placement, the choice file. pure, testable
    taste-store.ts      reads and writes the choices beside the vault
    forecast.ts         the garden's guess at a call: the calls on the eight nearest things weighed before, counted by likeness, pulled toward the Laplace base rate; the seal and its file form; Brier against the base rate, the skill, five bins, what it leaned toward; the readings. pure, testable
    flow.ts             threads oriented, walked by hop; roots, linchpins, loops, reach. pure, testable
    course.ts           a belief's inputs in order, the marks tallied and read, the file form. pure, testable
    course-store.ts     one course file per belief, read by the belief's id
    course-history.ts   git, read-only: the days a belief's file changed, the day each input first appeared in it
    chronology.ts       days with precision, two scales, ticks, the tally and readings, the garden's dated moments, the file form. pure, testable
    chronology-store.ts one file per entry under entries/, life.json beside them
    alarm.ts            the sandbox's toy body, the marks' bends, the tally and readings, the files. pure, testable
    alarm-store.ts      circuit.json and one file per pathway under pathways/
    way.ts              the two texts read as facts, the way's order, the memoir, the prompts and what comes back, the file. pure, testable
    way-store.ts        one file per way
    margin.ts           the note, its moment, the file form, filters, by day, the tally and readings. pure, testable
    margin-store.ts     one file per note, the voice note beside it
    speech.ts           the speech server on this machine: is it up; write a voice note out; say a line aloud
    provenance.ts       the hands and the claim, the census of a wording, the drift hand to hand, the garden's evidence, the tally and readings, the prompt, the file. pure, testable
    provenance-store.ts one file per claim
    genesis.ts          the six routes, the two rules, the model's prompt and the quote check, the reader's word over a rule over a proposal, the tally by route, by whom and by bed, the split in whole hundredths, the readings, the file. pure, testable
    genesis-store.ts    one JSON file of marks and the split; a broken file is refused, never read as empty
    oblique.ts          a deck's file form, the garden's cards, the seeded shuffle, the tally and readings. pure, testable
    oblique-store.ts    one markdown file per deck; a card added or taken back
    dialogue.ts         six families, open questions, the bank's form, the garden's questions from a stone, the tally and readings, the argument's form and its clashes, the ask and its validation, the file form. pure, testable
    form.ts             propositional logic: the notation read (symbols, ASCII, words), every row over the letters, a row where every premise holds and the conclusion does not, the smallest sets that can't be held together, a formula said back in words. pure, testable
    dialogue-store.ts   one file per dialogue; questions.md as the reader's bank
    mask.ts             the tells and stance of a voice, marks by sentence, values leaned on, common ground, the tally and readings, the adherent's ask and its validation, the file form. pure, testable
    mask-store.ts       one file per mask
    tack.ts             the two layers, the lean clamped off the ends, the tally of tacks, steps and crossings, the window, the readings, the garden's offers, the ask and its validation, the file form. pure, testable
    tack-store.ts       one file per claim
    sieve.ts            the widths and shades clamped, what passes of each world and the reduction, the stages in order, the tally of turns and weights, the readings, the file form. pure, testable
    sieve-store.ts      one file per question
    wish.ts             the script composed from pods, wishes, truths and facts, timed to the minutes; the tally of sittings and who was held, the readings; what the garden offers; wav in and one wav out with silence between; the file forms. pure, testable
    wish-store.ts       pods/, sittings/ with the voice beside each, and the three lists
    break.ts            the three and their other wordings, the hands, the census of a voice by family (absolutes, shoulds, labels, contempt, 'you', allowance), the two voices compared, the tally and readings, the file form. pure, testable
    break-store.ts      one file per moment
    overview.ts         the dip's shape, the two roads through the reader's marks, the areas between them, the altitude and its frame, the words for spans and shares, the ticks, the readings and the record, the file form. pure, testable
    overview-store.ts   one file per step
    fence.ts            the uses and how each is known, where a fence stands and the calls it can take, the reason a note gives for itself, the rules as fences already standing, the readings and the record, the file form. pure, testable
    fence-store.ts      one file per fence; the day a file first appears in its repository, one git log per repository
    muster.ts           odds; the four alone with the reader's pieces, and in any order; how far the reader moved on what went their way and on what went against; the room — seats, the deal, what is said, challenges, a court or a stage — its tally and each round in a line; the rooms beside; the readings and the record; the file form. pure, testable
    muster-store.ts     one file per claim
    botec.ts            numbers as said, and written back as they were said; the spread a range implies and the draws, evenly through each range and shuffled against the rest; the lines worked down the page; the summary and the hundred dots; what it leans on; the scale; the lines as a tree; the readings and the record; the file form. pure, testable
    botec-store.ts      one file per envelope
    act.ts              steps, their state and their moves; the tally, readings, the record; the file form. pure, testable
    act-store.ts        one file per intention
    crowd.ts            a thousand people at a rarity, a catch rate and a flag rate: the counts, of the flagged how many have it, the seats shuffled by seed, the dial's scale, the story and what each dial does from here. pure, testable
    unison.ts           the draw of ways and passages, word positions for a voice's boundaries, sentences, words a minute, how often chance spreads three rounds that far, the toy load the channels are drawn from, the readings. pure, testable
    toll.ts             the ten, the door and what each side ends with; each round and the door said against the split chosen; the most and least a stranger got and under whom; the room of a hundred — who does the act, of those how many it is so for, what it spends. pure, testable
    keel.ts             a crowd made on the far side of a first answer, one per topic; held, carried, pushed back or wobbled; noise and pull; the reading; the rooms and who goes into all four; an article read on from its lead words, and the notes it earns. pure, testable
    canon.ts            how a stone got into a strand, the kept strand and its file form, touchpoints offered with their because, ten at most, what joined or left since it was kept, the span and a day four or more share, the readings and the record. pure, testable, safe for the page
    canon-strand.ts     who reaches for whom (a link, a name, a term, a twin), the roots, the strand grown from one: reachers by day, then kin by words off the taste index, the threads inside it, the builds it reaches. pure, testable; server-side, since it reads the word index
    canon-store.ts      one file per strand looked at
    panel.ts            the eight markers week by week from dated stones and threads; the days planted in bulk, the most threaded, both checks; said in counts and hundreds. pure, testable
    panel-store.ts      each stone's first day and changed days, one `git log --name-only` per repository
    notice.ts           the notice's shape and the check that it is whole: a card for every view, no path or address in it. pure, testable
    publish.ts          private graph → public graph. the sanitising projection
    palette.ts          both themes, for CSS and for three.js materials
    garden.test.ts      the regression net for link matching
    publish.test.ts     the regression net for what is allowed to cross over
    lite.ts             the lite build's switch, where its pages hang, and what a sheet says when no folder is behind it
    lite-store.ts       the lite build's answer to every /api/ call, in the page: the worked examples and the reader's sheets, in memory
    lite.test.ts        the list is whole and names no garden; the in-page shelf keeps, numbers and drops as the stores do
  content/
    public.ts           the allowlist: which sites and concepts may appear publicly
    specimen.ts         Specimen A — the synthetic life the deployed chronology draws
    world.ts            the world, offered: public happenings and eras a reader may let in
    specimen-alarm.ts   Specimen A's circuit and pathways, for the deployed alarm
    specimen-way.ts     Specimen A's way, for the deployed way
    specimen-margin.ts  Specimen A's asides, for the deployed margin
    specimen-provenance.ts Specimen A's claim and the four hands it came through, for the deployed provenance
    oblique.ts          the starter deck, in the garden's own words
    dialogue.ts         the starter bank of open questions; Specimen A's dialogue, for the deployed view
    mask.ts             Specimen A's mask, for the deployed view
    tack.ts             Specimen A's two claims — one in the sails, one in the hull — for the deployed view
    sieve.ts            Specimen A's two questions — its quiet junior, and the primer's snooper — for the deployed view
    wish.ts             the wishes and the truths every practice begins with, the six pods; Specimen A's pods, facts and two sittings for the deployed view
    break.ts            the workbook's practices as cards, and Specimen A's two breaks for the deployed view
    overview.ts         Specimen A's two steps for the deployed view, and the example an empty sheet draws
    fence.ts            Specimen A's two fences for the deployed view, and the gate an empty sheet draws
    muster.ts           Specimen A's two claims for the deployed view, and the ridge walk an empty sheet draws
    botec.ts            Specimen A's two envelopes for the deployed view, and Fermi's piano tuners for an empty sheet
    act.ts              Specimen A's intentions for the deployed view, and the example an empty sheet starts from
    crowd.ts            every word of the crowd: the classic question, the four steps, the five situations with their nouns, the same shape elsewhere, what it leaves to you
    unison.ts           every word of the unison: three invented passages and their questions, seven arrangements with their findings, the readers the findings are about, the sources
    toll.ts             every word of the toll: the lead, the four rounds, the study's three counts, the signal, the five rules with their dollars, the same shape elsewhere, the sources
    keel.ts             every word of the keel: the claim, the twelve positions with a comment for either side, the feed between them, what was arranged, the studies, the rooms, the articles, the coda, the limits, a specimen, the sources
    canon.ts            Specimen A's two strands for the deployed view — one kept in the canon, one left out — and every word the sheet says
    panel.ts            every word of the panel: each marker's how and what it cannot see, the lead, the checks, the dating, what it leaves to you
    notice.ts           every word of the notice: what the garden is for, one way round it, each view's card, the keys, what it will not do
    lite.ts             the lite build's list: which views ship as instruments, each one's five words and how to use it
  data/
    garden.json         BAKED public snapshot. generated. never edit
  scripts/
    snapshot.mjs        bakes data/garden.json (full or public)
    design-sheet.mts    renders docs/design/sketched.svg from lib/hand.ts, for Figma
    deploy-public.sh    re-bakes, audits the artefact, then deploys niwa-public
    deploy-private.sh   retained; the private deployment is deleted — see DECISIONS
    build-lite.sh       stages only the lite views, exports them as plain files, audits the output, writes out-lite/
    check-lite.mjs      reads a lite export and refuses it: a page not on the list, a path, a name, a note id, garden data, a load from another host
    NiwaApp.swift       the Mac app wrapper
    build-app.sh        builds /Applications/Niwa.app
    com.param.niwa.plist  LaunchAgent so the server is up when the app opens
  proxy.ts              basic-auth gate; no-op unless NIWA_PASSWORD is set
```

## Data flow

```
~/.claude/memory   ┐
~/Fieldnotes       │
niwa-vault notes   ├──▶ lib/garden.ts ──▶ Garden {nodes, links, stats}
~/Code/* (links)   ┘         │
                             ├──▶ /api/garden ──▶ Garden.tsx (three.js)
                             │
                             └──▶ lib/publish.ts ──▶ scripts/snapshot.mjs
                                        │                    │
                                  content/public.ts    data/garden.json
                                   (the allowlist)            │
                                                     deploy-public.sh
                                                    (audits, then ships)
```

## What it reads and writes

| Path                                         | Direction | What                                              | Override          |
| -------------------------------------------- | --------- | ------------------------------------------------- | ----------------- |
| `~/.claude/memory`                           | read      | builds, rules, self, reference, routines, agents  | `NIWA_MEMORY_DIR` |
| `~/Fieldnotes/Glossary`                      | read      | concepts; `status: mine` renders as _signed_      | `NIWA_VAULT_DIR`  |
| `~/Fieldnotes/{Ideas,Sources,Course,People}` | read      | fieldnotes                                        | `NIWA_VAULT_DIR`  |
| `~/personal/garden/niwa-vault/content/notes` | read      | the Notion import, the Reader archive, garden notes | `NIWA_GARDEN_DIR` |
| `…/niwa-vault/content/media`                 | read      | their attachments, via `/api/media/<file>`        | (beside the notes) |
| `~/Code/*`                                   | read      | repos; symlinks followed to the real directory    | `NIWA_CODE_DIR`   |
| `…/niwa-vault/content/bearing/values.json`   | read/write | the reader's values for the bearing; the editor writes it | `NIWA_BEARING_DIR` |
| `…/niwa-vault/content/bearing/*.md`          | read/write | one file per decision set down on the bearing     | `NIWA_BEARING_DIR` |
| `…/niwa-vault/content/taste/*.md`            | read/write | one file per thing weighed on the distribution    | `NIWA_TASTE_DIR`   |
| `…/niwa-vault/content/course/*.md`           | read/write | one file per belief put on the course             | `NIWA_COURSE_DIR`  |
| `…/niwa-vault/content/chronology/entries/*.md`, `life.json` | read/write | one file per entry on the chronology; the birth day, horizon, scale and lanes | `NIWA_CHRONOLOGY_DIR` |
| `…/niwa-vault/content/chronology/others/<name>/` | read | another life of the same shape, laid alongside; never written | (beside the entries) |
| `…/niwa-vault/content/alarm/pathways/*.md`, `circuit.json` | read/write | one file per pathway asked of the alarm; the reader's triggers, defences, brakes and load | `NIWA_ALARM_DIR` |
| `…/niwa-vault/content/way/*.md`              | read/write | one file per way: the then, the now, the steps kept or proposed | `NIWA_WAY_DIR` |
| a pasted link                                | fetch     | once, on the reader's press, boiled to title + words — on the distribution, or a hand's link on the provenance | —              |
| `…/niwa-vault/content/margin/*.md`, the audio beside | read/write | one file per note made in the margin; the voice note under the same name | `NIWA_MARGIN_DIR` |
| `…/niwa-vault/content/provenance/*.md`        | read/write | one file per claim: as it reached the reader, as first said, the hands with their wordings, interests, questions and turns, the checks | `NIWA_PROVENANCE_DIR` |
| `…/niwa-vault/content/oblique/*.md`           | read/write | one file per deck of the reader's cards, one card per paragraph; a card added from the desk is appended | `NIWA_OBLIQUE_DIR` |
| `…/niwa-vault/content/dialogue/*.md`, `questions.md` | read/write | one file per dialogue: the thesis as first said and as it stands, the turns as a transcript, assumptions and terms; the reader's own bank of questions | `NIWA_DIALOGUE_DIR` |
| `…/niwa-vault/content/mask/*.md`              | read/write | one file per mask: the matter, the reader's case, the other side's case in the mask, where they stand; the sides, marks, tells and missing reasons | `NIWA_MASK_DIR` |
| `…/niwa-vault/content/tack/*.md`              | read/write | one file per claim: the claim, what it expects if so and if not, why it is held, the tacks and reopenings as dated entries; the layer, the window and the looks | `NIWA_TACK_DIR` |
| `…/niwa-vault/content/sieve/*.md`             | read/write | one file per question: the question, the worlds and their parts, the sightings as dated entries with what passed of each world | `NIWA_SIEVE_DIR` |
| `…/niwa-vault/content/wish/pods/*.md`, `sittings/*.md` + `.wav`, `wishes.md`, `truths.md`, `facts.md` | read/write | one file per pod with its beings as bullets; one per sitting with the script as said, the voice beside it; the three lists | `NIWA_WISH_DIR` |
| `…/niwa-vault/content/break/*.md`             | read/write | one file per break: what hurt, the three as bullets, what was needed, to myself, to a friend, the letter, afterwards; the hand and the hardest in the frontmatter | `NIWA_BREAK_DIR` |
| `…/niwa-vault/content/overview/*.md`          | read/write | one file per step: the step, the life, who I am on that road, without it, the days let go with their reasons, afterwards; how hard, how long, the horizon, the marks by name, when it was taken and over, how it was after, in the frontmatter | `NIWA_OVERVIEW_DIR` |
| `…/niwa-vault/content/fence/*.md`             | read/write | one file per fence: the fence, what it costs, what it might be for as bullets marked with how each is known and whether it holds, what would come through, putting it back, the calls with their days, afterwards; who put it up, when and whether it could go back up in the frontmatter | `NIWA_FENCE_DIR` |
| `…/niwa-vault/content/muster/*.md`            | read/write | one file per claim: the claim, what the reader would do, the pieces as dated bullets with their way, weight, how they were met and where the reader stood after, who else holds a view, afterwards; the prior, where it came from, which way they would rather, the line, when they acted, how it came out, where they put themselves and the room in the frontmatter | `NIWA_MUSTER_DIR` |
| `…/niwa-vault/content/botec/*.md`             | read/write | one file per envelope: the question, the lines as indented bullets with their signs and numbers as written, afterwards; the unit, the reader's line and what they call it, what it came to and when, the view it was started at, its address and what was on the desk in the frontmatter | `NIWA_BOTEC_DIR` |
| `…/niwa-vault/content/act/*.md`               | read/write | one file per intention: what is meant, the best of it, what stands in the way and the plan for it, the steps with their days, moves, marks and what they were like, afterwards | `NIWA_ACT_DIR` |
| `…/niwa-vault/content/genesis/marks.json`     | read/write | the reader's split and a mark per stone: the reader's route, or the model's proposal with its quote; the stones it could not place | `NIWA_GENESIS_DIR` |
| Ollama at `127.0.0.1:11434`                  | call      | on the reader's press, the two texts of a way, a claim and its hands, a thesis and its dialogue, a mask read as an adherent, or a claim on the tack asked what to look at; proposals come back, nothing is written — except the stones' routes, which are written to `genesis/marks.json` as proposals, never over the reader's own | `NIWA_OLLAMA`, `NIWA_MODEL` |
| the speech server at `127.0.0.1:8880`         | call      | on the reader's press, one voice note; its words come back under `## said` — or a sitting's lines, said one at a time and kept as one wav beside it | `NIWA_SPEECH`, `NIWA_SPEECH_MODEL`, `NIWA_VOICE_MODEL`, `NIWA_VOICE` |
| `data/garden.json`                           | write     | the baked public snapshot, by `snapshot.mjs` only | —                 |

Nothing else is written. Nothing is cached to disk. The bearing's and the distribution's
writes are the only ones the running app makes, the pasted link is its only network call,
and it makes neither when `NIWA_MODE` is set.

## The model

A **node** has a `kind` (`project`, `concept`, `user`, `feedback`, `reference`, `routine`,
`meta`, `note`, `notion`, `garden`, `reading`, `agent`, `repo`, `ghost`), a `stage` (`fresh`,
`tended`, `settled`, `fallow`, `unknown`) derived from mtime — or, for a niwa-vault note, from
its `tended:` date — a `source` (`memory`, `vault`, `garden`, `code`, `inferred`), and a
`degree`. Concepts carry `signed` — whether the term is Param's own. A niwa-vault note's kind
comes from its `source:` frontmatter: `notion`, `readwise-reader` → `reading`, anything else →
`garden`.

A **link** is one of six kinds, and drawing all of them is the substance of the tool:

- `link` — an explicit `[[wikilink]]`, resolved across the four slug styles actually in use
  (`project_suji`, `project-suji`, `suji`, `suji.md`)
- `concept` — a glossary term appearing literally in a note: where an idea is _practised_
  rather than defined
- `build` — a note naming a `~/Code/x` path that exists on disk
- `seed` — a wikilink pointing at nothing, rendered as a hollow **ghost stone**: an idea real
  enough to name and never written down
- `mention` — one note's prose names another by its title. Titles need two words and ten
  characters, and a two-word title must match its capitals
- `twin` — the same document filed in two sources (a Fieldnotes source and its Notion
  highlights page). Same title, or one a 24+ character prefix of the other, across kinds

`mention` and `twin` are derived and never written back. A niwa-vault note's `[[slug]]`
resolves among that vault's slugs before the global keys, and its `related:` frontmatter is
drawn as a written `link`.

## The bearing

`/bearing` is a third view over the same garden, not a second data source. `lib/bearing.ts`
holds two pre-solved circle layouts, the point-in-set test, the set expressions (`T ∩ P`),
the prose (_serves taste and privacy. silent on …_) and the shape of a decision's file.
The values are the reader's `values.json`; the sample in `DEFAULT_CONFIG` is what a
deployed sheet shows. Nothing in it ranks or scores — the reader places the stone, the
sheet reads the placement back, and the garden's stones about each value are found by
matching the value's terms against titles, tags and first lines, never bodies.

## The distribution

`/distribution` draws the garden's own taste as a curve. `lib/taste.ts` gives every stone
with text a tf-idf vector (title weighted three times, first line, tags, the top of the
body, lightly stemmed), takes each stone's **kinship** as the mean likeness to its eight
nearest, standardises against the spread, and smooths a kernel density over the result —
once per state of the sources, memoised in the route against the garden's fingerprint,
since the pairwise likeness is the expensive part. A candidate is vectorised on the same
vocabulary and placed on each window's curve (everything, 90 days, 30 days). A second
measure, themes, is latent semantic analysis on that same likeness matrix — the top forty
eigenvectors of the Gram matrix by orthogonal iteration, a new text folded in from its
likeness to every stone — so kin can share no words. Neither measure is meaning and the
page says so; the kin are listed so both can be checked. Choices
the reader records are files beside the vault, with where they sat that day.

**The forecast (036).** When a thing is weighed, `lib/forecast.ts` seals a guess at the
reader's call from their own record: every past call's text is vectorised on the garden's
vocabulary, the eight nearest (likeness ≥ 0.05) vote by likeness, and the vote is pulled
toward the Laplace base rate as if the base rate were two more calls. The seal goes into the
choice file as `forecast:` on the first keep and is never rewritten, so each call is scored
against the guess and the base rate as they stood that day. The page opens the seal only
after the call. The record is Brier for both and `1 − garden/base` as skill, said from ten
calls; recomputed in the browser whenever a call changes.

## The flow

`/flow` gives every thread a direction — a note that links to, names or seeds a thing was
fed by it; a term practised in a note fed the note; a note that points at code fed the
code; twins feed each other — and walks the result from any one stone: what flowed into it
within two hops, what it flows into, which roots have gone fallow or were never written,
which direct root is a linchpin (other roots reach the centre through it and no other
way), what loops back, what runs both ways. Two hops, because in a garden this connected
six reaches nearly everything. It runs in the browser on `/api/garden`; nothing new is
read or written.

## The course

`/course` is the fifth figure made honest with the garden's data. A stone is the belief;
what flowed straight into it (by the flow's direction) is laid across the sheet as bricks in
the order it entered the garden; the reader says, after the fact, which way each one bent
the belief — toward the question it was trying to get right, or away — and the pen draws
the course those marks imply. The bricks are grey until the reader says; the question is
put in words on the desk and kept with its earlier phrasings when it is re-put. The reading
counts, names what kind of thing did the bending, and says what has hit the belief since
it was last rewritten; it never grades. _Arriving_ lists what came in the last thirty days
that speaks the belief's words and is not threaded to it, off the distribution's model.
The field is dated from the belief's own git history — the days its file changed are the
days it was steered; the first commit in which an input's name appears is the day it
arrived — read on this machine only, with the input's own date as the fallback the card
names. Courses are kept one markdown file per belief in `niwa-vault/content/course/`
(`NIWA_COURSE_DIR`), through `/api/course`, which is frozen under `NIWA_MODE`.

## The chronology

`/chronology` is the standalone chronology instrument (pvcomms/chronology) moved into the
garden, with what it could not do there: files it can write, a desk, zoom, and the garden's
own dates. `lib/chronology.ts` is pure: a day is a string of year, month or day precision and
is placed at the middle of the period it names; the two scales (`toU`/`fromU`) are the only
place a horizontal position is computed, and every mark, tick and drag goes through them, so
the proportional scale — ln(1 + age), linear before birth — cannot drift from the clock.
Stretches are packed into rows by a first-fit packer, never by name. The tally counts inner,
outer, circumstances and gaps, finds the stretches of the reader's own life with nothing set
down, and says what was so at the present; `readings` turns it into sentences. `momentsOf`
listens to the notes for the days they speak of. Under `NIWA_MODE` the route serves
`content/specimen.ts` read-only.
The world is offered from `content/world.ts`; letting one in writes an ordinary entry tagged
`world:<id>`, so the sheet knows it is already here. Threads between entries are the reader's
own, kept in the entry's file; `around` lists what sat within a year. Other lives are read
from `others/` by the store and never written.

## The alarm

`/alarm` is the standalone sandbox (pvcomms/nervous-system-sandbox) moved into the garden and
handed the reader's own names. `lib/alarm.ts` carries the sandbox's physics unchanged as a
pure `step(body, knobs, dt)` — `cue` is the low road arriving, `apply` a brake by its reach,
`stateOf` the six named states — so a run can be tested without a screen (`simulate`). The
reader's circuit (triggers with a charge and the defences they pull, defences with a reflex,
brakes with a reach, the four dials as today's load) is `circuit.json`; a pathway is a
markdown file. `bendsOf` adds the marks up into the line's bends and its lean; `tally` and
`readings` say what was marked and never grade it. Under `NIWA_MODE` the route serves
`content/specimen-alarm.ts` read-only.

## The way

`/way` is Think Forward-Reverse (pvcomms/think-forward-reverse) moved into the garden with
its model brought home. `lib/way.ts` is pure: the two texts are read as facts (which
sentences of the then still look ahead, what each text speaks of that the other does not),
steps are ordered by date with undated ones slotted by direction, and `memoir` tells the
kept way backwards from the then. `askStructure` and `askColour` build the prompts and the
JSON schemas; `validateProposal` caps and dates what comes back and `adopt` folds it in as
proposed, never kept. The route's POST is the one place the garden talks to a model, and it
is Ollama on this machine; under `NIWA_MODE` there is no model and the route serves
`content/specimen-way.ts` read-only.

## The margin

`/margin` is on every other view too, as the botec is. `components/desk.ts` is a
one-slot registry: each view puts its chosen thing down — kind, id, label — when the reader
picks it and clears it when they let go; `MarginStrip`, mounted under every page in
`layout.tsx`, reads the slot, the path and the address, and files a note with all three.
`lib/margin.ts` is pure: a note's id is its local moment, the file is frontmatter plus the
words plus a `## said` heading for the transcript, `filterNotes`/`byDay`/`tally`/`readings`
read the margin back. Audio is recorded in the window with `MediaRecorder` and kept as a
file beside the note; `lib/speech.ts` is the only place the garden talks to the speech
server, and only when the reader presses _write it out_. Under `NIWA_MODE` the route serves
`content/specimen-margin.ts` read-only and the strip renders nothing.

## The provenance

`/provenance` holds how a claim reached the reader, and nothing about whether it is so. A
claim is one file: the wording as it reached them, the first saying if they have it, and
the hands between — each with a channel (a feed, a post, the press, a text, someone said,
a search, a model, their own eyes), a day, its own wording, a link, what it gains if the
claim is believed, what it runs on, its record, and the reader's mark on whether the
wording turned in it. `lib/provenance.ts` is pure: `census` counts the words a wording
leans on by family (certainty, absolutes, urgency, sides, unnamed authority, reframing,
heat) and whether it says where it got this or names anyone; `driftAlong` compares each
wording with the next as words, numbers first, on a stop list small enough to keep the
hedges; `evidenceOf` sorts what flows into a bound stone the way the course does and lists
the hosts those inputs name; `tally` and `readings` count and never grade. The sheet draws
a hand solid only when its link was read once or the channel is the reader's own eyes —
`checkedHop` — and hollow otherwise. `askQuestions` is the second place the garden talks to
the model on this machine; it asks for questions to put to each hand, checks that would
settle the claim, and turns in the wording, and its schema pins every answer to a hand id
that exists. Under `NIWA_MODE` the route serves `content/specimen-provenance.ts` read-only,
no evidence, and no model.

**The stones (039).** `/provenance/stones` asks the same question of the garden itself: how
did each stone come in? Six routes fixed beforehand — read, told, asked, made, lived,
thought. `lib/genesis.ts` reads two off the file (the Reader archive, Fieldnotes Sources);
for the rest the model on this machine reads each stone's opening, eight at a time, and
proposes a route with a phrase that shows it, and `receive` keeps a proposal only if that
phrase is found in the stone (case, curly quotes and dashes set aside). A stone it cannot
place goes to `untold` and is not asked again. What stands is the reader's word over a rule
over a proposal; the tally counts them apart. The reader says their own split first, and it
is drawn as a tick on each route's bar. Proposals are written to `genesis/marks.json` because
four hundred stones are too many to hold in a page; the reader's marks are never written over,
and the file is read again just before each write.

## The sieve

`/sieve` is Bayes drawn as areas, the way a primer draws it, with the pen in the reader's
hand. A question is put down with the worlds that could answer it; each world is given a
width in parts — how the reader weighs them before looking — and the box draws them as
columns. A sighting is then sifted: for each world, how many in a hundred of it would show
what was seen, and the box shades that much of each column from the top. What passes is the
shaded area, and only the areas are compared; the next sighting is sifted through what passed
the last. `lib/sieve.ts` is pure: `pass` multiplies, `reduce` says the ratio aloud with the
smallest part as 1, `stagesOf` runs the sightings in order, `splitPair` is the drag on the
line between two columns (the pair keeps its parts between them), and `tally` and `readings`
count — the widths before, what each sighting passed and how many to one it weighed, what
passes now, whether the widest column changed hands, the heaviest sighting, what it would take
for the second to draw level — and never grade. A width is any positive number of parts; a
shade stops at 1 and 99, because a world that says never cannot come back. No model is asked:
every number on the sieve is the reader's, and the tool only multiplies and draws. Under
`NIWA_MODE` the route serves `content/sieve.ts` read-only.

## The wish

`/wish` is loving-kindness as an instrument. The reader's people are held in pods drawn as
rings that widen outward — you at the centre, then someone who has been good to you, a
friend, someone passed without a thought, someone difficult, and everyone — with rings of the
reader's own between. A sitting is a script composed by `lib/wish.ts` from three lists the
reader keeps as markdown bullets: the wishes in their own words (each said after "may you
be"), truths that hold for every being ("Every being was once a small child.") said of each
one held, and facts they have kept about themselves, one to begin from and one to carry
out. `compose` is pure and seeded, so the same sitting draws the same truths; `timed`
stretches the silences so the whole fills its minutes. The garden offers facts hollow, in
the record's words — the values on the bearing, what is held in the hull, what the memory
notes say of the reader — and the people it has notes on as beings; the reader keeps them in
their own words. A sitting runs in the browser a line at a time with the breath drawn on
over each silence, or is written out first as one voice: `lib/speech.ts` says each line
through the speech server on this machine, `wavOf` splices the silences in as silence and
records a cue per line, and the file sits beside the sitting. `tally` and `readings` count
sittings, minutes, days running and who was held; never whether the reader is kind. Under
`NIWA_MODE` the route serves `content/wish.ts` read-only, there is no voice, and a sitting
runs and is let go.

## The break

`/break` is mindful self-compassion as an instrument, after Kristin Neff and Chris Germer's
workbook. When something hurts the reader writes it in a line and says three sentences in
their own words — one that notices the hurt, one that remembers others feel it, one that is
kind — with the workbook's other wordings a click away and the workbook's own words shown grey
until they are replaced; they choose a hand, write what they need to hear, mark which sentence
was hardest, and take the break. That is the whole practice; the rest is optional. The friend
sets what they are saying to themselves beside what they would say to a friend in the same
spot, and `lib/break.ts` counts what each voice leans on by family — absolutes, shoulds,
labels, contempt, 'you' turned on oneself, allowance — with every hit kept so it can be
checked, and says what the friend's version drops or adds; never which voice is right. A
letter from someone who loves them as they are; afterwards, how it went. The triad beside the
sheet is Neff's three as rings, with a mark for every break in the one hardest to say. `tally`
and `readings` count breaks, hands, the hardest, and the words that come back when the reader
talks to themselves; they never say the reader is hard on themselves and never score. Under
`NIWA_MODE` the route serves `content/break.ts` read-only.

## The overview

`/overview` is the overview effect turned on time. A step the reader keeps putting off is drawn
as two roads forking at now: without it, dashed, easing to where the reader puts it by the
horizon (as it is now, unless moved); with it, a dip below now for as long as the discomfort
lasts, then a rise through the reader's marks at a week, a month, a year and the horizon.
`lib/overview.ts` is pure. `dipShape` is a skewed bump — in fast, out slow, worst a seventh of
the way in — scaled by how hard and how long. `roadsOf` runs a monotone cubic through the marks
in log time, so the road passes through every mark and never overshoots between them. `weigh`
sums the two areas between the roads on a grid dense through the dip and even in log time out
to the horizon. The altitude is one number from 0 to 1: `spanAt` multiplies the frame from two
and a half times the dip out to the horizon, `frameAt` keeps a little before now in view, and
at every altitude the frame is linear, so the dip loses width and keeps depth. `spanWords`,
`shareWords` and `theDip` say the frame and the dip's share of it in words; `ticksOf` and
`stopsOf` give the scale and the rail. `readings` and `wholeReadings` say what was marked and
what was said before beside what it was after; never an accuracy, never whether it is worth
it. The view animates the altitude itself, lays the words over the drawing as HTML sized by the
drawing's width, and lets the life fade while not today is held. Under `NIWA_MODE` the route
serves `content/overview.ts` read-only.

## The fence

`/fence` is Chesterton's fence as an instrument: before a thing is cleared away, what it was for.
The reader sets down the fence and what it costs to keep, who put it up and when, and then what
it might be for — each use marked for how it is known, a guess or found out by asking, by
finding it written or by watching it work, and whether the reason still holds; what would come
through if it came down; whether it could go back up. `lib/fence.ts` is pure. A use is found
when it is kept and known by more than a guess, and a fence has a use when any use is found.
`stateOf` reads where a fence stands from its last call — no call yet, kept, moved, taken down,
down for a while, put back up — `callsFrom` says which calls it can take from there, and
`isDue` says when a trial's day to look again has come. `whyOf` reads the reason a note gives
for itself, the paragraph after its **Why:**, the way memory's rules are written; `standingOf`
offers the reader's rules as fences already standing, oldest first, and `fenceAbout` opens a
fresh fence about a stone with its recorded reason offered hollow, to be kept or dropped.
`readings` and `recordReadings` count what was found and guessed, what would come through, the
calls, and what came through afterwards; never whether a fence should come down. The one lean
is Chesterton's: taking a fence down before a use is found asks once more, and the call is kept
as `unseen`. `lib/fence-store.ts` keeps one file per fence and dates each rule by the first
commit its file appears in — one `git log` per repository, remembered until HEAD moves; a rename
is not followed. The view draws the fence by hand with `lib/hand.ts`: a rail per use, inked,
pencilled, hollow or broken; the latch lifting once a use is found; the fence laid flat when
taken down, the gate open on its hinge while it is down for a while, the fence a little along
from its ghost when moved; and what was marked as having come through crossing to this side.
Under `NIWA_MODE` the route serves `content/fence.ts` read-only and reads nothing of the garden.

## The muster

`/muster` is Amanda Askell's four quarters as an instrument: Galef's soldier split in two — being
after what you would like to be so, and fighting — and crossed, so the soldier fights for its
side, the paladin fights and is after what is so, the pacifist keeps the peace for its side, the
scout keeps the peace and is after what is so. The essay does no arithmetic; `lib/muster.ts`
supplies it and the sheet says so. A prior is a percent; a piece of evidence has a way and a
weight, how many times more likely it would be seen if that way were so, and moves a mind by
the log of that weight, in log-odds. `pathsOf` runs the reader's pieces through each figure: after what is so, the whole
step either way — which is the reader's weights multiplied, the line the scout and the paladin
share alone, since fighting needs someone to fight; after its side, the whole of what is for it
and a quarter of what is against, where the side is the one the reader would rather or, with
none, the side of the middle it stands on; the pacifist takes a third of that. `endsInAnyOrder`
replays every order (a seeded three thousand past seven pieces), and only a figure with no side
it would rather ends in more than one place. `movesOf` sums what the reader moved over what their
weights asked, on what went their way and on what went against them — the reader's numbers
beside the reader's numbers; `sideSince` says where a line stands against the line they would
act at, and since which piece. `runRoom` is the group: a seat per member, starts spread around
the prior, every other paladin on the far side; one piece a round to one seat, drawn from the
seed and the seat so rooms of different make-up meet the same deal; the holder takes it in (the
pacifist notices a third), the paladin and the scout say what they have — loud, and to half the
room — the soldier says only what is for its side, the pacifist nothing; every fighter a piece
goes against challenges it, and fool's gold is shown up two times in three; in a court what is
shown up is struck for everyone and whoever fought what held takes the whole of it, on a stage
nothing is ruled. `roomTally`, `roomReadings` and `roundWords` read the run back; `roomsBeside`
deals the same pieces to a room of each kind. `readings` and `recordReadings` count and never
place the reader: the ring on the field is theirs. The view lays the path and the lanes out in
real pixels, eases the lines when the order changes, draws them on from the prior when a claim
opens, and animates each round from the run's events. Under `NIWA_MODE` the route serves
`content/muster.ts` read-only and reads nothing of the garden.

## The botec

`/botec` is a back-of-the-envelope calculation, and like the margin it is on every view:
`BotecStrip`, mounted under every page in `layout.tsx`, is a tab under the margin's and the
backslash, and opens the envelope over whatever is being looked at, with the view, its address and
what was on the desk kept beside it. The strip keeps the envelope in the browser until it is kept;
the sheet at `/botec` is the same `Envelope` at full size. `lib/botec.ts` is pure. `readGuess`
reads a number as it is said — `3M`, `2 to 3M`, `1 in 20 to 1 in 5`, `3-10%`, `£40 an hour` — and
`writeGuess` writes one back in the style it came in, so a dragged number stays `1 in 14` or `6k`.
`distOf` takes a range as the middle nine in ten of what the line could be: by ratio when both ends
are above nothing, by odds for a share strictly inside nothing and all, evenly otherwise. `zOf`
gives each place on the envelope five thousand standard draws, one per equal slice of the curve,
shuffled by a seed from the place — a Latin hypercube — so a line's draws are its range and a
number dragged moves the answer without the other lines being dealt again. `work` takes each chain
down the page in order, a broken-down line worked out first, and keeps where each chain stood
after each line for the ladder; `summarise` gives the middle, the middle nine in ten and a hundred
quantile dots; `swingOf` moves each range from its bottom to its top with the rest at their
middles; `axisOf` and `stackDots` lay the drawing out. `readings` and `recordReadings` say where the
answer lands, what it leans on, how many draws fall above the reader's line, and afterwards where
what it came to fell — counts, never an accuracy. No model is asked and no number is supplied.
Under `NIWA_MODE` the route serves `content/botec.ts` read-only; the strip still works and keeps
nothing.

## The canon

`/canon` is the Epistemic Garden's canon method (take the most-quoted, gather what quotes each
and what reads like it, ask whether each strand is one story, whether it evolved, whether it
is useful, mark ten touchpoints) with every judgement handed to the reader. `lib/canon-strand.ts`
counts who reaches for each stone — a written link, its name in prose, its term in use, the
same piece kept elsewhere; the strongest thread wins per pair — and offers as roots every stone
three or more reach for, up to a hundred. A strand is the reachers, in the order they first
appear in git (`firstDays` from the fence store, one `git log` per repository), then up to five
kin by words from the distribution's tf-idf index (likeness ≥ 0.05, about three kin for every
seven reachers, each with the words it shares). The route memoises the reach map, the index and
the days against the garden's fingerprint. Touchpoints the garden offers are chosen only by
position — the first on record, the latest, the most reached-for, the most threaded inside the
strand — and each carries its because; nothing is kept until the reader rings it. A kept strand
is a snapshot, so opening it later reads what has come to reach for the root since and what has
stopped. `lib/canon.ts` holds everything the page needs and imports nothing that reads disk.

## The public seam

This is the part to understand before changing anything near it.

`lib/publish.ts` projects the private garden onto public ground. A node survives only if it is
a glossary concept Param wrote, a repo that is public on GitHub, or a site with a live public
URL — and in the last two cases every string is replaced with the already-public one. File
paths are nulled so a home directory can never leak. `content/public.ts` holds the allowlist
and the withheld list.

Then `scripts/deploy-public.sh` audits the artefact on disk, not the code that produced it:
it refuses to ship if `stats.mode !== "public"` or if any private node kind is present. Two
independent checks, deliberately redundant.

## The lite build

The instruments alone, for a host that runs no server. `content/lite.ts` is the list: seventeen
views that need no garden, each with what it is in five words and how to use it.
`scripts/build-lite.sh` copies `components/`, `lib/`, `content/`, the layout and only those
views' pages into a scratch tree, so a view that is not on the list cannot reach the output.
There is no `app/api`, no `proxy.ts`, no garden page and no baked snapshot in it.
`NEXT_PUBLIC_NIWA_LITE=1` makes `next.config.ts` export static files under the base path
`/instruments`. The stylesheet line that fetches the body face from a font host is left behind,
and the lite pages set a face the build carries.

A lite page runs the same view code, and a sheet view still asks `/api/<name>` for its sheets and
sends each one back to be kept. `lib/lite-store.ts` answers those calls in the page:
`installLiteStore()` wraps `window.fetch` for same-origin `/api/` paths, serves the worked
examples a deployed garden serves, and holds what the reader sets down in memory, tidied by the
same validator the route uses. Nothing is written and nothing leaves the page; a reload is a clean
sheet. A model call or a link read gets a 404, and the controls that would make one are not drawn
(`LITE`, from `lib/lite.ts`).

`ViewSwitch` draws the lite head where the switcher would be: the way back to the list, the
instrument's name, its five words and how to use it. `html[data-lite]` in `globals.css` puts each
view's own heading away, so that is said once.

`scripts/check-lite.mjs` then reads the files that would ship, as `deploy-public.sh` reads the
snapshot. It refuses a page that is not on the list, an `api/` folder, a home path, a path the
garden reads, a name, a memory note's id, the baked garden, and anything loaded from another
host. The build writes `out-lite/` (gitignored) with `instruments.json` in it, the list the host
draws its own index page from. The host must allow same-origin fetches under the base path,
because the router loads each page's `.txt` payload that way.

## Invariants

Local-only; the private deployment is deleted and stays deleted. Only the audited snapshot
ships. Topology crosses the public seam, strings do not. Colour comes from `lib/palette.ts`.
No disk cache. The lite build carries the instruments and no garden.

## Known sharp edges

`proxy.ts` is the renamed `middleware.ts` — the rename fixed a gate that silently broke local
dev, so it is a no-op unless `NIWA_PASSWORD` is set.

One-word glossary terms must be capitalised in a note to match, or common English poisons the
whole concept index.

`/api/watch` returns a single `frozen` event and closes when `NIWA_MODE` is set, because a
deployed garden has no home directory and an open SSE stream on serverless never ends.

`data/garden.json` is **never committed** — `.gitignore` excludes all of `/data/` with an
explicit warning, because the snapshot is derived from a live memory corpus whether it was
baked in public or private mode. It exists on disk (~57KB), is rebuilt by
`scripts/deploy-public.sh` immediately before each deploy, and reaches Vercel as build output
rather than through git. That gitignore is a second line of defence behind the tripwire
audit: the audit guards the deploy, the gitignore guards the repo.
