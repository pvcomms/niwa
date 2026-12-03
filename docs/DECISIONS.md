# Decisions

Append-only. Newest last. One entry per decision that would otherwise be re-litigated.

---

**2026-09-17 — The garden is local-only.**
It reads memory, the vault and the code tree at request time. Everything it renders is
private by construction. Reachability from other devices is `tailscale serve` plus a
LaunchAgent, not a host.

---

**2026-09-17 — Colour lives in TypeScript, not CSS.**
three.js sets materials from JS. A palette defined only in CSS silently desynced on theme
change. `lib/palette.ts` is now the single source and feeds both the `<style>` block in
`layout.tsx` and every material.

---

**2026-09-17 — Four kinds of thread, not one.**
A written `[[wikilink]]` is only one way two things relate. Shared vocabulary (a glossary
term _practised_ in a note), a pointer at real code on disk, and an unplanted link to
something that does not exist are each real relations and each render differently. The ghost
stone — an idea named often enough to link to and never written down — is the most valuable
of the four and was the reason for the feature.

---

**2026-09-17 — One-word glossary terms must be capitalised to match.**
Case-insensitive matching on single words made `keep`, `edge` and `still` link everything to
everything. Multi-word terms stay case-insensitive. `lib/garden.test.ts` guards this.

---

**2026-09-18 — The private deployment is deleted, permanently.**
A password-gated Vercel deployment of the full garden existed. It was deleted at Param's
instruction. The full garden stays on the machine; only the audited public snapshot ships.
`scripts/deploy-private.sh` is retained as a record of what was removed, not as a path to
re-enable it. Until 2026-09-26 it still ran — its only guard was a password that was still
set — so it now refuses before it reads anything.

---

**2026-09-18 — The public seam is two independent checks, on purpose.**
`lib/publish.ts` projects topology without strings, and `scripts/deploy-public.sh` then
audits the baked artefact on disk for `mode: "public"` and for the absence of private node
kinds. The redundancy is deliberate: the second check tests the file that actually ships
rather than the code believed to have produced it. Since 2026-09-26 it also refuses a stone
whose file is not a URL and a project stone that is not a bare live site: `project` cannot
be a banned kind, because the live sites are projects, so a memory project note used to pass.

---

**2026-09-18 — `middleware.ts` became `proxy.ts`.**
The gate was silently breaking local dev. It is now a no-op unless `NIWA_PASSWORD` is set,
which keeps dev and the public build open while the gate still exists for any future private
context.

---

**2026-09-19 — Doc set adopted.**
Repo joined the `CAPP` constellation standard: `AGENTS.md`, `docs/ARCHITECTURE.md`, this
file, `docs/TEMPLATE.md`, `docs/features/`. `~/work/capp/spine/bin/scan.py` reports on it.

---

**2026-09-19 — The health disclosures leave the public allowlist.**
`content/public.ts` named one health condition three times: in a course blurb, in the reason a
concept was withheld, and in the audit exception that let the blurb past the health tripwire.
Two of those were arguments that the disclosure was already public elsewhere. That reasoning
is sound and still the wrong default: a graph that aggregates is exactly the artefact where
"already public somewhere" stops being true. The course keeps its entry with a neutral
description, and the exception is deleted, so that node is now guarded by the tripwire like
every other. The tripwire regexes and the synthetic fixtures that prove they fire are
unchanged.

---

**2026-09-19 — The LaunchAgent is a template, not a plist.**
`scripts/com.param.niwa.plist` hardcoded one home directory six times. Copied by anyone else
it produced an agent pointing at a user who does not exist, failing quietly at login. It is
now `com.param.niwa.plist.template` with `__HOME__`, `__ROOT__` and `__NODE__`, filled in by
`scripts/install-launchd.sh` from the running shell. Keeping the checked-in file unusable as
written is the point: the previous version was copyable and wrong.

---

**2026-09-19 — `"type": "module"` is deferred to a spec, not done in passing.**
Every test run prints a warning asking for it. Adding it changes how Node parses every file in
the repository, including `next.config.ts`, `postcss.config.mjs` and the `scripts/*.mjs`, so
it is a behaviour change wearing the costume of a one-line cleanup. It is written up as
`docs/features/004-esm-and-package-manager.md` with its own acceptance check.

---

**2026-09-24 — The garden writes one thing: a decision set down on the bearing.**
Until now the running app wrote nothing, and `data/garden.json` was baked by a script. The
bearing needs a decision to still be there tomorrow, and the constellation's rule is flat
files, so each is one markdown file in the vault (`content/bearing/<slug>.md`: title,
date, where it sits, where it leads, the note as the body). `POST` and `DELETE /api/bearing`
are the only writes, they are refused under `NIWA_MODE`, and the values themselves are
read-only from `values.json` — the file is the editor.

---

**2026-09-24 — The bearing surfaces; it never scores.**
A values instrument that graded a decision would be a recommendation engine wearing the
reader's conscience. The sheet prints which values a placement sits in, which it leaves
untouched, what the reader named that region, and what they have written about each value.
The placement itself is the reader's judgment, made by hand. No number, no arrow that means
"better", no ranking of decisions against each other.

---

**2026-09-24 — The values file is edited in the page, and still a file.**
The first cut made `values.json` hand-edit only. That is honest and unkind: naming a region
means leaving the sheet, finding a key like `privacy+taste`, and coming back. The editor on
the desk writes the same file, pretty-printed, after a short pause, and the sheet redraws on
every keystroke. The file stays the source: it can be edited by hand, diffed, and carried to
another machine, and the page reads it fresh on load. No second store.

---

**2026-09-24 — The distribution measures words, not meaning, and says so.**
The garden's taste as a curve needs a likeness between texts. An embedding model would be
a dependency with a network call or a download, and a black box under a page whose whole
argument is that the reader can check the instrument. tf-idf cosine over titles, tags and
first lines is thirty lines, runs on the machine, and is wrong in ways the kin list makes
visible. If it is ever replaced, the kin list stays.

---

**2026-09-24 — One network call, on a press, to the pasted host.**
Reading the page behind a link is the only time the running garden leaves the machine. It
happens only when the reader presses "read the page", only to the host they pasted, and
only to boil the page down to a title and its first words. The spec names it; nothing else
fetches.

---

**2026-09-24 — No Japanese or Chinese characters anywhere in niwa.**
The garden, catalogue, bearing and the app's name carried glyphs — 庭, 目録, 指針 — as
titles. Param asked for them gone: the tool is his and the words should be his. The views
are named in English, the masthead reads `niwa` with the view's name under it, the app is
`niwa.app`, and its icon is a drawn ring with one rust stone instead of a glyph. This entry
is the one place the old glyphs remain, as the record of what was removed.

---

**2026-09-24 — Themes come from the garden's own likeness matrix, not a model.**
Word overlap missed the obvious: "feed" and "algorithm" never matched. The fix that keeps
the instrument checkable and on the machine is latent semantic analysis on the likeness
matrix the distribution already computes — the top forty eigenvectors of the Gram matrix,
by orthogonal iteration, in eighty lines of TypeScript with no dependency. The themes are
whatever this garden's words co-occur as; they are not named, and a curve on them is
still a position. Words stay as the second measure so the two can disagree in the open.
One guard: a text the themes cannot hold (its projection shorter than 0.09, where the
garden's own stones sit at 0.08 at the least) gets no theme placement, because folding
a near-zero vector in and normalising it would place noise with a straight face — the
first alien text tried, a baking guide, came out 0.70 kin to an essay on work. It reads
on words instead, and the reading says why.

---

**2026-09-24 — Threads have a direction, and it is the one writing gives them.**
A written link, a name in prose and a seed all point from the note that made them to the
thing they point at, and the influence ran the other way: the thing fed the note. A term
practised in a note fed the note; a note that points at code fed the code; twins feed each
other. The flow reads the garden with that orientation and no other, so "what does this
rest on" is answered by the writing rather than by a hand-drawn portrait. Roots and reach
are read within two hops: at six, nearly every stone reaches nearly every other, which is
true of the garden and useless to a reader.

---

**2026-09-24 — The bricks are grey until the reader says; the course is drawn from the marks.**
The site's fifth figure pre-labels its inputs signal and noise, and its own audit calls that
the hole: you never know what an input was worth until after it has bent you. In the garden
the inputs to any stone have already hit — they are the threads that flow into it, each with
the day it entered — so the fix the audit asked for can be literal: lay them in order, keep
them grey, and let the reader mark each one *toward* or *away* after the fact. The tool holds
and draws the marks and reads the counts back; it never suggests a mark, never weighs an
input by kind or age, and never shows the angle as a number — the site's degree was physics,
and here a number on the course would be a grade. The question the belief is trying to get
right is a line the reader puts in words; re-putting it keeps the old phrasing with its day,
so the target drifts the way the site's does, but because the reader moved it and the trail
says when.

---

**2026-09-24 — An input is dated by the day it arrived in the belief, read from git; the input's own date only when the record cannot say.**
The course's spine is the order the inputs came, and the garden's nearest date for that
— the day the input itself last changed — is the wrong event: a reading last touched in
September may have hit the belief in July. The belief's file has a history, because every
source the garden reads is a git repository, and the first commit in which an input's name
appears in that file is the day it actually arrived. That is what the sheet uses, marked
with a dot, and the card says _arrived_. Two cases cannot be dated this way and are not
pretended to be: a file with no history, and a name already present in the first commit on
record, which says only that it came before the record begins. Those keep the input's own
date and the card says _changed_. The same history gives the days the belief was steered.
The whole of it is `git log` on this machine; nothing is written to any repository.

---

**2026-09-24 — The chronology moves into the garden; the standalone stays as the specimen's home.**
The standalone number line (pvcomms/chronology) argued that a life has structure, conjuncture
and event layers and that self-narration collapses them into one. It could not load a person's
own dated notes, could not be edited in the page, could not zoom, and had nowhere to keep
anything — its own four specs. The garden already has flat files beside the vault, a desk that
writes them, stones an entry can be bound to, and, because it reads dated notes, a record of
which days the reader's writing speaks of. So the instrument moves in as the seventh view and
the four specs are met here: entries are markdown files with absolute dates at whatever
precision the reader knows, the desk sets down and edits, the wheel zooms, and the slug is a
stable id in the address. The standalone keeps its synthetic life, which the deployed garden
now serves read-only so a stranger can learn the instrument. Nothing seeds the reader's life
from memory: the garden strip shows every day the notes speak of, and which of them were
events is the reader's to say.

---

**2026-09-24 — A day is placed at the middle of the period it names, and its precision is drawn.**
Life events are rarely known to the day. Forcing a full date invents one; refusing coarse
dates loses the event. So a day is a string at year, month or day precision, placed at the
middle of its period and drawn with a whisker across it, and written back as `c. 2011`. The
one place this bites is the record's first age: taken at the middle of a coarse year, so a
life born in May 2001 whose first entry is `2001` reads _from age 0_, not _before you were
born_.

---

**2026-09-24 — The way asks a model, and the model is the one on this machine.**
Think Forward-Reverse ran on Gemini through a serverless function and scored each step's
confidence. Moving it into the garden meant deciding whether the garden may talk to a model at
all. It may, under two conditions the constellation already states: the host is named, and
the tool never decides. The host is Ollama at `127.0.0.1:11434` — the reader's own machine,
`NIWA_OLLAMA` to point elsewhere knowingly — and the model `qwen3.6:35b-a3b` with thinking
off, which answers a schema'd ask in about eight seconds; gpt-oss returned nothing under JSON
mode and was not chosen. What comes back is a proposal: capped, dated inside the way, lanes
checked against the reader's own, folded in as `proposed` and hollow until kept. No
confidence numbers cross over, because a number on a step is a grade. A deployed garden has
no model and says so rather than reaching for one.

---

**2026-09-24 — Standing at the then is a mode with a way back, not the instrument's home.**
The reader asked for a mode where the brain feels already at the destination. The technique
is real — prospective hindsight makes an outcome's causes easier to name — and so is its
failure: positive fantasy alone drains the effort it seems to summon. So the then is written
in the present tense and the desk counts the sentences that still look ahead; the memoir is
one chip away and says, at its foot, to stay a minute and go back to the steps; and the
obstacles with their when–then plans are on the same sheet as the picture, because they are
what turns it into effort.

---

**2026-09-24 — The alarm never decides whether a pathway will set the reader off; the reader's marks draw the line, and the toy body is a toy.**
The ask was an instrument to tell whether a decision will activate a person's defence and
coping mechanisms and put their nervous system on the hypervigilant road. No instrument can
know that about a person, and one that pretended to would be a horoscope. What it can do is
hold what the person knows about themselves — the triggers they have named and how hard each
hits, the defences that fire and what they cost, the brakes that work and how fast, how
loaded they are today — and let a pathway be marked against exactly that. The line the sheet
draws is the marks added up: charge times dose up, reach times room down, nothing weighted by
the tool. The run is the sandbox's physics, kept unchanged and named as a toy on the sheet,
driven by the person's own cues and braked by the person's own brakes. _How it went_ is asked
after the fact and counted; it is never turned into a score of the person's forecasts,
because a person learning their own alarm does not need a grade for it.

---

**2026-09-24 — The world is offered, never imposed, and letting it in makes it yours.**
A life is lived under conditions, and the ask was to place events in context — the pandemic,
ChatGPT — so a reader can judge associations for themselves. Shipping a list of public
happenings looks like the tool deciding what mattered. It is not, provided three things hold:
the list is drawn faintly and separately from the reader's own entries; nothing enters the
record until the reader clicks; and what enters is an ordinary entry in their own file,
tagged `world:<id>` only so the sheet knows not to offer it twice, which they can retitle,
move or take back. The reading counts them but never weighs them. Dates are the commonly
recorded ones; a reader who remembers otherwise writes it as they remember it.

---

**2026-09-24 — Associations are threads the reader draws, with four plain verbs.**
The instrument can show what sat beside what — plumb lines through every lane, a list of what
fell within a year — and stop there. Whether one thing led to another is a claim only the
reader can make, so a thread is drawn by hand from one entry to another with one of four
verbs — *led to*, *echoed*, *cut against*, *alongside* — and kept in the entry's own file. No
thread is proposed, none is scored, and the verbs are few on purpose: a richer vocabulary
would start to look like an ontology the tool was asking the reader to fill.

---

**2026-09-24 — Another life is a folder of the same shape, laid alongside read-only.**
The long ask is for people to enter one another's perceived experience. The first honest step
is the smallest: a second life is the same files — `life.json` and `entries/` — dropped under
`others/<name>/`, drawn beneath the reader's own line in their words, never merged and never
edited here. Relations are computed across the two lines the same way as within one. The
specimen serves as the first other, so the mechanism is visible before anyone shares a folder.
Comparing accounts of a shared event, and the consent that needs, is a later feature.

---

**2026-09-24 — The margin is on every view, and a note is filed by what was on the desk.**
An aside is lost if it has to wait for a form, so the margin is one tab at the edge of every
view rather than a page to go to, and the thing it is about is not asked for: each view
already knows what the reader picked, and puts it down for the margin to read. A note is
kept with that, the view, and the view's whole address — enough to go back to where it was
said. Nothing summarises, tags or ranks the notes; the reading counts. A voice note is only
ever written out on the reader's press, through the speech server already on this machine,
because a transcript is a model's proposal and the reader can correct it.

---

**2026-09-24 — The provenance holds the chain of custody; it is not an oracle of truth.**
The ask was an epistemic provenance: how do I know what I know, what is my belief mediated
through, how did the idea spread and who is spreading it across the public square, what are
their incentives, am I being fed a reframe — and a protocol whose objectivity "cannot be
disputed". Two parts of that no local instrument can do honestly. It cannot read the public
square: the garden makes one network call, on a press, to a host the reader pasted, and
crawling platforms would make it a different tool with a different privacy. And it cannot
grade a claim true or false: a truth score is a verdict the constellation forbids, and an
instrument that issued one with a straight face would be a horoscope. What a person *can*
know is the chain of custody — the hands a claim passed through before it reached them —
and that is what the view holds: each hand's channel, day, wording, link, what it gains,
what it runs on, its record, and the reader's own mark on whether the wording turned there.
The undisputable part is the record, not the claim: dated, quoted, drawn solid only where a
link was read once or the reader's own eyes were the channel, hollow everywhere else, so
the sheet cannot show more certainty than was earned. The wordings are compared as words
and the census counts the usual ones, which is checkable in the source; the interests are
what the reader wrote. The model on this machine is asked what to ask and what would settle
it, and its schema pins every answer to a hand that exists; it is never asked whether the
claim is so, and if it said so anyway the desk has nowhere to put it.

---

**2026-09-25 — The notice says the rule to the person it protects, and the round is one way, not the way.**
Every entry above since the bearing ends the same way: it surfaces, it never scores; the
reader's marks drew the line. The rule was written down eleven times and shown to the reader
nowhere — the README is on GitHub, and a masthead says what its view does, not what the whole
is for. The ask was for clear instructions, and for the reader to exercise their own
judgment: a tool to overthink with, on purpose, so as to come away with something informed
and grounded. So the notice is a twelfth view and its first paragraph is the stance, not the
manual. Overthinking is what a decision does with nowhere to go; the garden gives it
somewhere to go and something to check against, which is the reader's own record — dated,
counted, drawn hollow where unchecked — and the judgment stays theirs, said in the third
sentence rather than the last. The manual follows: one way round, ten steps, each an *if*
that names a view, because a reader holding a decision should not have to guess which sheet
it belongs on. It is one way and says so — the steps that apply, in any order, skip the
rest — since a tool that prescribed the order of thinking would be deciding after all. The
text is a content file the reader can rewrite, and the test keeps it honest in two
directions: a view with no card fails it, and so does a notice that stops saying, in so many
words, that it will not score, recommend, or say what is true.

---

**2026-09-25 — The oblique deals from the reader's decks and from the garden; Eno and Schmidt's deck stays theirs.**
The ask was Oblique Strategies inside the garden — a card, a click, a reframe — and the form
is worth having: an instrument that says nothing about the problem and still moves it. Two
decisions. First, the card texts of the 1975 deck are Eno and Schmidt's, and this repository
is public, so the garden does not ship them; it ships a starter deck in its own words and a
deck that is a markdown file the reader writes, one card per paragraph, into which a reader
who owns the deck may type whatever they like. Second, and the reason it belongs here rather
than in a browser tab: the garden already knows things about the reader that no printed deck
can — which stones have lain fallow, which ideas were named and never written, which terms
are theirs, what they said their values were, what they touched this week — and each of
those is a prompt when turned into one. So the garden deals too, and says which stone the
card came from, one press away. Every source is in the shuffle until struck, because a deck
that pre-selected would be the tool choosing; the deal is a seeded shuffle with no repeats,
because a card that keeps coming back looks like advice. The card is put on the desk so the
margin, not a new store, keeps what it turned up. Nothing ranks a card, and the sheet never
says what one means.

---

**2026-09-25 — The dialogue only asks: the questioner is a role the tool can hold, the answerer is not.**
Socratic questioning was asked for by its definition — disciplined, cooperative, systematic,
open-ended, to clarify meaning and uncover assumptions — and the definition is the design.
The one question was what the instrument may do with the model on this machine, and the
answer follows the rule already set for the way and the provenance: it may be asked what to
ask, never what is so. A Socratic questioner never answers; so the system prompt forbids
answering, agreeing, disagreeing, evaluating, summarising and every verdict word, the
schema pins each question to one of six families and to a phrase it quotes back, a closed
question is dropped at validation as it is at the reader's own input, and everything
proposed arrives hollow. The reader is the only answerer, and the only one who examines an
assumption: the ledger's dots fill in their hand, not the tool's. The six families are
shown as a wheel with the unasked segments dashed, because the discipline of asking across
all of them is the method and a reader should see where they have not gone — but no order is
imposed, since a tool that sequenced the questions would be steering the answers. The
thesis is never rewritten; it is re-put beside itself, and the desk reads the words that
moved, which is a fact about two sentences and not a judgment of either.

---

**2026-09-25 — The mask has no judge: the marks are the output, and an adherent may only point.**
The ask was an ideological Turing test for finding out one's true beliefs and values. In
Caplan's version adherents grade whether the rendition passes, and a grade is exactly the
verdict the constellation forbids — and, turned inward, it is also the wrong output: the
reader is not trying to fool anyone, they are trying to find the line. So the sentences of
the mask are marked by the reader afterwards — could say and mean, could say but do not,
could not write straight — and the desk shows the marked sentences back as what crossed and
what was refused, which is a fact about the reader in the reader's own hand. The model on
this machine is given the one role that only points: a committed adherent reading the case
in its own voice, naming the phrases its side would never use and the reasons it would have
given. Its system prompt forbids grading, arguing the matter and describing the writer;
every tell it names must quote the mask or it is dropped; everything arrives hollow. The
census of tells is a count with examples in both voices, never a fault list, because a hedge
in one's own case may be honesty and a sneer in the mask is information. The values each
case leans on are read by the bearing's own terms, so the sheet can say that both sides
lean on 'care' without saying who cares more.

---

**2026-09-25 — The tack never says how likely: the lean is the reader's mark, the ends are closed, and the hull owes no evidence.**
The ask was for directional accuracy with truth as a way of knowing — the stance in the
reader's own notes: beliefs pay rent in what they expect to see, update rather than flip,
keep the identity small, scout not soldier, the map is not the territory; and the
correction the same notes reach, that beliefs and commitments obey opposite laws and the
paralysis comes from applying one's rules to the other. The design follows the notes rather
than adding to them. A claim is sorted by one question the reader answers, the flinch, and
the tool never sorts for them. In the sails a belief carries a lean, but the lean is a
number the reader sets on a line and the tool only draws where it has been: it never
computes a probability, never says whether a step was too large or too small, and never
compares the lean to anything. The line stops at 1 and 99 because 0 and 1 are not
probabilities, and that is enforced at the boundary rather than advised. A step across the
middle is inked in the accent as a fact about the record, not as a fault. In the hull a
commitment is held without evidence by design — the notes call it an axiom, not a theorem —
so the route refuses to ask the model about a commitment at all, and the only thing the tool
keeps for one is the window: the day the reader said they would not reopen it before, and
whether they did. The model on this machine is asked one thing, what to go and look at, with
the system prompt forbidding likelihoods, advice and verdicts and the validator dropping
any look that carries one; the garden offers stones that share rare words with the claim.
Both arrive hollow. The whole sheet is read as counts, and 'the hull is empty' is said
because it is true of the record, not because the tool thinks there should be something in it.

---

**2026-09-26 — The sieve multiplies the reader's numbers and draws them; it never supplies one.**
The ask was for the primer's Bayes diagram — the population as a box, the hypotheses as
columns as wide as the prior, the evidence as a shade down each column, the posterior as the
shaded areas compared — built by hand, to compare relative weight and move toward what is so.
The garden's rule is that the tool never decides, and a posterior looks like a decision. It is
not one here, for two reasons that the design enforces rather than states. First, every number
is the reader's: the widths are typed or dragged by them before looking, and every shade is
their answer to one question — if this world were so, how many in a hundred of it would show
what I saw. The tool has no prior of its own, asks no model, and offers no default beyond the
even split it starts from. Second, what the desk reads back is the arithmetic of those numbers
and nothing else: 'what passes, by your numbers: 1 : 12.5' is a product, said in parts and in
a hundred, and 'for robber to draw level with honest would take a sighting weighing 12.5 to 1
for it' is a fact about the ratio, not advice to go and find one. The readings never say which
world is so, and the tests hold them to it. Two boundaries are kept for the same reason the
tack keeps its ends at 1 and 99: a shade stops there, because a world that says never cannot
come back and one that says always has stopped looking; a width is any positive number of
parts, because 'one in a hundred' is how a prior is said aloud and forcing it to a percentage
would put the tool's arithmetic where the reader's should be. The primer's snooper is kept as
the second specimen because the numbers are the point: a world a hundredth as wide can still
pass most of itself, and the box shows that in a way a sentence does not.

---

**2026-09-27 — The wish composes a practice from the reader's own lists and counts; it never says whether they are kind, and nothing has to be felt.**
The ask was a loving-kindness practice inside the garden, built on universal truths, with
custom pods and guided meditations made from the reader's true facts. The instrument follows
the traditional shape — self, benefactor, friend, neutral, difficult, all — because that
shape is the practice, and adds rings of the reader's own. Three decisions keep it inside the
garden's rules. First, every word of a sitting comes from a list the reader keeps: the
wishes, the truths, the facts, the names on the rings. The script is composed, not written,
by a pure function with a seed, so it can be tested and reproduced, and no model is asked to
be kind on the reader's behalf. Second, the truths are true of every being by construction —
"Every being has been afraid" — so saying one of the person the reader finds difficult is
not a claim about them and cannot be wrong; this is what lets the difficult ring be held at
all. Third, what the garden offers about the reader arrives hollow and in the record's words,
because a fact said back to someone in a sitting had better be one they chose and phrased.
The desk counts — sittings, minutes, days running, who was held and how often, whether the
difficult one was held — and says "not yet held" as a fact, never "you should". A sitting
may be left half-way and is still a sitting. The voice is the speech server on this machine
and nothing else, and the silences are kept as silence in the file rather than trimmed,
because the pauses are the practice.

---

**2026-09-27 — The break counts the two voices word by word and never says which is right; the three sentences are enough.**
The ask was Neff and Germer's Mindful Self-Compassion as a feature. Their practice has a
scale — the Self-Compassion Scale, a score of how self-compassionate you are — and the
garden's rule is that nothing scores a person against a norm, so the scale is out and stays
out. What is in is the practice itself, which needs no score: the self-compassion break, a
hand, and the question that does the work in the workbook — how would I treat a friend? The
design makes three choices. The three sentences are shown in the workbook's words but in grey,
and turn to ink only when the reader rewrites them, because the workbook says the words must
become one's own and the sheet can show that without grading it. The two voices are set side
by side and counted by family with every hit quoted — 'always', 'lazy', 'of course' — so the
reader can see the difference for themselves; the sheet says the friend's version drops the
labels, which is a fact about the words, and never that the reader is harsh, which would be a
verdict about the reader. And the break is complete after the three sentences: the friend, the
letter and afterwards are there if wanted, and the sheet says so, because a practice for a
moment of pain that demands a form is not a kindness. The workbook and the eight-week course
are named on the desk as the source, plainly, since the instrument is theirs made into a sheet.

---

**2026-09-27 — The overview draws a step to scale and leans once, where the reader asked it to; it never shames and never says a step is worth it.**
The ask was the overview effect turned on a step the reader keeps putting off: the life it
could open, shown so that it feels like theirs, and not taking the step felt as losing that
life. Four decisions keep it inside the garden's rules. First, the drawing is to scale at every
altitude: pulling back multiplies the frame and never bends it, so the dip becomes small only
by as much as it is short, and its depth — what the reader said it would cost — is never
shrunk. The overview is made of the reader's own proportions, not of a flattering axis. Second,
the dip is always drawn beside the life. The outcome pictured alone drains the effort it should
summon (Kappes & Oettingen 2011); drawn together, the sheet is a mental contrast whether the
reader means one or not. Third, the view leans once, where the reader asked it to: taking the
step is a press, and letting it go for today is a hold of 2.4 seconds while the road and the
life fade. That asymmetry is friction by request — the one place in the garden where an option
is made harder than another — and it is friction on the reader's own step toward the reader's
own written life; nothing ranks, recommends or says the step is worth it. Shame, which the ask
named as part of the mechanism, is not written anywhere: shame turns people away from what they
are ashamed of rather than toward it (Tangney & Dearing 2002), so a day let go is kept as a day
with its reason and the sheet says nothing about the reader. Fourth, the record keeps what was
said before beside what it was after, as pairs and counts. The alarm refuses to turn its marks
into an accuracy of the reader's forecasts, and so does this; but here the forecast is the
thing being looked at — bad feelings are forecast stronger and longer than they turn out
(Wilson & Gilbert 2005) — so the pairs are shown, and the only sentence about them says how
many came in under, at, or over what was said. One reading was cut before it shipped: the day
the dip is "made up" came from the curve's shape between now and the first mark, which the
reader never set, and a finding the reader did not mark is the tool deciding a category.

---

**2026-09-28 — The fence asks what a thing was for and leans once, the way Chesterton does; it never says whether it should come down, and never keeps one for being old.**
The ask was Chesterton's fence as a feature. The principle is a procedure more than a verdict:
a reformer who does not see the use of a fence may not clear it away until they can come back
and say what it was for (The Thing, 1929). Four decisions keep it inside the garden's rules.
First, how a reason is known is kept and drawn, the way the provenance draws a hand solid only
where the reader looked: a guess is pencilled, a use found out — by asking, by finding it
written, by watching it work — is inked, and the latch lifts only for a found one. The sheet
never says whether a reason is a good one; it shows which reasons are known and which are only
supposed. Second, the principle has a failure mode — keeping everything because it stands —
and the sheet is built against it: what the fence costs to keep is asked before anything else,
every reason is asked whether it still holds, a reason that no longer holds is drawn as a
broken rail, and nothing counts a fence's age in its favour. Third, the one lean: taking a fence
down before any use is found asks once more — down without knowing what it was for, sure? — and
is kept on the record as such. It never refuses. It is Chesterton's own lean and the reason the
instrument exists, and it is friction on a record, not a recommendation. Fourth, whether it
could go back up is asked beside the call, because a removal that cannot be undone is where an
unseen use costs most (Arrow & Fisher 1974); taking a fence down for a while, with a day to look
again, is a call of its own, and afterwards the reader marks what came through of what they
listed, so the next list has something to stand on — counts, never an accuracy. The rules in
the reader's own record are offered as fences already standing, each with the reason given
then and the day its file first appears, because a rule set down months ago is the fence whose
use is most likely to have been forgotten. No model is asked.

---

**2026-09-28 — The muster runs the reader's own numbers through four written rules and a room of them; it never places the reader in a quarter, never says a move was too large or too small, and the room's rules are on the sheet.**
The ask was Amanda Askell's soldier, scout, paladin and pacifist as a feature, in the sense of
priors, evidence, rationality, decision making and group rationality. Her essay (Paladin,
pacifist, soldier, scout, 2022) does no arithmetic, so the garden supplies the formal part and
names it as its own: a prior as a percent, a piece of evidence as a way and a weight, being after
what is so as moving by a piece's weight either way, being after your side as moving by all of
what is for it and a quarter of what is against, fighting as challenging what goes against you.
One consequence is kept rather than smoothed over: alone with the evidence the scout and the
paladin move as one, and the sheet draws them braided, because that is the essay's structure —
combativeness only shows in company. Four decisions keep it inside the garden's rules. First,
nothing places the reader. The tack never compares a lean with anything; the sieve multiplies
the reader's numbers and draws them. The muster does what the sieve does — it multiplies the
reader's own weights and sets the product beside the reader's own marks — and the shares it
reads back ("you moved 97% on the 3 that went your way and 10% on the 2 that went against you")
are the reader's numbers beside the reader's numbers, never against a norm of how far anyone
should move. The four figures are rules run on the same pieces, not judges; where the reader
stands on the field is a ring they drag there, and the reading only says where they put it.
Second, the room is a model, so its rules are written out on the sheet and named once in the
code, and it was tuned against runs rather than written to a conclusion; the spec reports what
it does, including the result that goes against the essay's headline — a room of soldiers on a
stage, starting on the wrong side, ends further off than a room that never talks. Third, the
essay's condition is a control, not a footnote: a court strikes what is shown up for everyone
and binds whoever fought a piece that held to take the whole of it; a stage rules nothing. An
earlier court bound every listener, which moved the pacifists as fast as the scouts; binding only
those who fought keeps the pacifists on the islands Askell describes. Fourth, what came out is
kept as pairs — where the reader stood, where their weights stood, how it came out — and never
turned into an accuracy of the reader's judgment, as the alarm and the overview refuse to. No
model is asked.

---

**2026-09-29 — The botec multiplies the reader's numbers and draws how far they could run; it never supplies a number, never says whether a thing is worth doing, and a line across the answer only counts the draws on each side.**
The ask was a back-of-the-envelope calculation as a button everywhere, to map anything out quickly —
the rough model used in global health and philanthropy to set benefits against costs. Four
decisions keep it inside the garden's rules. First, every number is the reader's. No model is asked
and no base rate is looked up; the one example an empty sheet draws is Fermi's own question and is
labelled as an example. A cost-effectiveness estimate is where a tool most easily starts deciding —
by ranking what the reader might fund — so the envelope does the arithmetic and stops: benefits
against costs is written as a line divided by another, and the reader draws a line across the
answer at 1, or wherever they like, named in their words; the sheet counts the draws on each side
and says nothing about what the count means. Envelopes are never set against each other. Second, a
guess may be a range, and the range is carried: a range is read as the middle nine in ten of what
the line could be, the convention of calibration training and of the estimation tools that already
exist, and five thousand draws are taken together, so the answer comes back as a spread. The spread
is shown as a hundred dots, each a hundredth of the draws, because a count reads more plainly than a
curve (Kay and colleagues' quantile dotplot), and what the answer leans on is each range moved from
its bottom to its top with the rest held at their middles — the reader's numbers beside the reader's
numbers, not advice on what to find out. Third, afterwards: what it came to is placed among the
draws, and the record counts how many came in under, inside and over the middle nine in ten, as the
overview counts under, at and over — never turned into an accuracy of the reader's estimating.
Fourth, it is on every view the way the margin is — a tab and a key, remembering what was on the
desk — because a calculation that has to be walked to is not done on the back of an envelope. No
dependency: the draws are a Latin hypercube in twenty lines and the inverse of the normal curve is
Acklam's, in the file.

---

**2026-09-30 — The form sets an argument out over its rows and says what the rows show; it never calls an argument valid, a premise true, or a translation right.**
The ask was propositional logic in the garden: let the reader write an argument's premises and
conclusion as propositions and see, as facts rather than a verdict, whether there is a row where
every premise holds and the conclusion does not, and which assumptions can't both be held. It sits
inside the dialogue rather than as a view of its own, because the dialogue is where a thesis is
already broken into assumptions and terms, and one key of letters serves the argument and the
ledger alike. It does not break the rule that an instrument never scores, for a reason worth
writing down: validity is a property of form, not of whether a sentence is so, and a row of the
table is checkable by anyone with a pencil. So the readings name rows — _1 of the 8 rows has every
premise holding and the conclusion not — r holds, c does not, l does not_ — and never use the words
valid, sound, true or fallacy; the dialogue's test that forbids verdict words runs over them.
Putting a sentence into a letter is the reader's act and an interpretation, so nothing proposes a
formalisation: the model is not asked, and each formula is said back with the sentences in place
of the letters so the reader can hear whether it says what they meant. Clashes are the smallest
sets of one, two or three that no row satisfies, each with at least one assumption in it (premises
alone that can't be held are already said by the argument); a clash that needs more than three to
show is reported as such rather than hunted for. Rows stop at ten letters. No dependency: the parser
is a recursive descent in a hundred lines and the rows are counted, not solved.

---

**2026-09-30 — The crowd teaches base rate neglect in whole people and sets the reader's guess beside the count; it never grades the guess, the test or the reader.**
The ask was an interactive way to show people who have never met the idea how base rate neglect
works. The garden already had the sieve, which draws Bayes as areas for a question the reader
brings; a newcomer has no question yet, only the classic one, and needs to be walked from it to the
count. Three decisions. First, the crowd is counted, not computed in front of the reader: a thousand
people, one dot each, is Gigerenzer's finding that natural frequencies are the form in which doctors
and everyone else get this right, and the dots are scattered by a seeded shuffle so the one who has
it is not the first seat and the picture holds still while the dials move. Second, the reader says
their number before any arithmetic, and afterwards it is set beside the crowd's count and beside the
typical answer as three bars; nothing calls it high, low or close, because the point of the page is
the gap and the reader can see it. A test forbids verdict words in every reading and every step.
Third, the dials are said in people (1 in 1,000; 99 in 100; 1.0 in 100) rather than as sensitivity
and specificity, and _from here_ shows three counts — the same crowd at half the rarity, with half
the flags, catching every one — so the reader can see which dial moves the answer without being told
which to turn. It keeps nothing, so the public build serves the same page. The situations carry
illustrative numbers and say so on the sheet.

---

**2026-09-30 — The half-second keeps a trace of what the reader did before they knew, and the desk counts it; it never says they were hooked.**
The ask was the Center's half-second instrument inside the garden. The port keeps the argument —
the gauges move at 150 ms, the words at 500, the meters do not move back — and adds the one thing
a garden adds to an instrument: a record. A trace is the events with their times, the meters and
weights as they stood, the bloom and gauges at their highest, and the reader's own answer to why
they kept scrolling beside what the trace shows. That pairing is the instrument's whole point and
the place where a lesser version would turn on the reader: "what the trace shows" is counts and
times only — cards seen, dwell in seconds, skips under a variable schedule, standing down 19 under
income — and the test runs every reading past a list of verdict words (hooked, weak, manipulated,
should, doomscrolling). The feed is invented and the body is a toy, and the page says so twice,
because a sheet that let the reader believe it had measured them would be the exact thing it
argues against. A kept trace is read, not re-run: the events are the record of one sitting, and
running the feed again on a kept file would write a second sitting over the first. No dependency:
the body is six numbers chasing six targets in thirty lines and the feed's learning is four
weights.

---

**2026-09-30 — The crowd teaches base rate neglect in whole people and sets the reader's guess beside the count; it never grades the guess, the test or the reader.**
The ask was an interactive way to show people who have never met the idea how base rate neglect
works. The garden already had the sieve, which draws Bayes as areas for a question the reader
brings; a newcomer has no question yet, only the classic one, and needs to be walked from it to the
count. Three decisions. First, the crowd is counted, not computed in front of the reader: a thousand
people, one dot each, is Gigerenzer's finding that natural frequencies are the form in which doctors
and everyone else get this right, and the dots are scattered by a seeded shuffle so the one who has
it is not the first seat and the picture holds still while the dials move. Second, the reader says
their number before any arithmetic, and afterwards it is set beside the crowd's count and beside the
typical answer as three bars; nothing calls it high, low or close, because the point of the page is
the gap and the reader can see it. A test forbids verdict words in every reading and every step.
Third, the dials are said in people (1 in 1,000; 99 in 100; 1.0 in 100) rather than as sensitivity
and specificity, and _from here_ shows three counts — the same crowd at half the rarity, with half
the flags, catching every one — so the reader can see which dial moves the answer without being told
which to turn. It keeps nothing, so the public build serves the same page. The situations carry
illustrative numbers and say so on the sheet.

---

**2026-09-30 — The distribution's guess at the reader's call is sealed at weigh time, opened after the call, and scored only against the base rate.**
The ask came from reading the Epistemic Garden's taste benchmark (agents predict what a person
would endorse from their archive, scored by Brier skill; models were badly calibrated until
given evidence-strength bands). The distribution already weighed a thing and kept the call, so
it had the record a forecast needs and no loop that used it. Four decisions. First, the guess is
the reader's own record, not a model: the calls on the eight nearest things they weighed, each
counted by its likeness, pulled toward the Laplace base rate as if that were two more calls — so
thin evidence stays near the base rate and the page names how much it rests on in words
(nothing near it, thin, some, a fair amount), which is the benchmark's evidence-band finding
turned into a sentence. Second, the guess is sealed into the choice file on the first keep and
never rewritten, and the base rate is sealed beside it, so scoring is prequential: each call is
measured against what the garden could have known that day. Third, the page does not show the
guess until the call is made, because a guess shown first would lean on the call it is meant to
predict, and the garden does not advise; the response carries it, the page holds it. Fourth,
the only number is skill over the base rate (1 − Brier_garden / Brier_base), said from ten calls,
because a Brier score alone rewards an easy record, and skill can only rise if the garden knows
something the base rate did not. Nothing grades the reader; a test runs every reading past a
list of verdict words. Words, not meaning: the likeness is the distribution's tf-idf, and the
kin a guess rests on are counted in the reveal so it can be checked.

---

**2026-09-30 — The panel reads the garden as markers over time, dated from git, and never adds them into one number.**
The ask was the second transfer from the Epistemic Garden lab: their measure of serendipity, which
read an online community as "a diverse set of biomarkers" rather than a KPI. Three decisions. First,
the dates come from git, not from file mtimes or frontmatter: memory, Fieldnotes and niwa-vault are
all repositories, one `git log --name-only` each costs about ten milliseconds, and the first commit
that holds a file is the only birth day the garden can check. A thread has no date of its own in the
record short of a `git log -S` per thread, so it is dated by the later of its two ends and the sheet
says that is the earliest it could have been drawn. Second, the lab's robustness check is kept as
two checks rather than one: without the ten most threaded stones, and without every stone that first
appears on a day when twenty or more did. The second matters more here than theirs did. The Notion
import on 22 Sep planted 194 stones in a day, and with the imports left out the share of stones that
use a glossary term falls from 20 in 100 to 3; a reader who could not take the import out would read
an import as a practice. Third, no line has a direction. "Alone" falling may be joining or may be one
hub that names everything, and the check that separates the two is on the sheet; a test runs every
word and reading past a list of verdict words. Deployed, the route reads the public snapshot and
dates each stone by its last change, and the sheet says so rather than drawing it as arrivals.

---

**2026-09-30 — The canon counts who reaches for a stone and gathers the strand; which strands are canon, what the story is and which stones carry it are the reader's.**
The ask was to build the canon from the Epistemic Garden's method in niwa: they took the hundred
most-quoted tweets in their community's archive, pulled semantic neighbours around each, had a
model rate every strand on cohesion, evolution and utility, and had it pick ten touchpoints. Four
decisions carry it into a garden that never decides. First, the quote count becomes who reaches
for a stone — a written link, a name in prose, a term in use — and is shown split by how, because
a glossary term used in forty notes and a note linked from forty others are different facts; the
order of the roots is that count and says so. Second, the model's three ratings become three
questions the reader answers in three words and a line, each printed beside the facts that bear
on it (threads inside the strand, the span in days, the builds it reaches) and none computed into
a mark. Third, the touchpoints are the reader's; the garden offers a few by position only — first,
latest, most reached-for, most threaded — dashed and with their because, the same stance as the
InPhO note: statistics choose which to ask, never the answer. Fourth, days come from the first
commit a file appears in, and when four or more stones share a day the reading says so, because a
folder imported at once draws a line that looks like an idea moving. The strand derivation lives
apart from `lib/canon.ts` so the page never imports the word index, which reads disk. No
dependency.

---

**2026-09-30 — The stones say how each thing came into the garden with six routes chosen beforehand, a model's proposal only when it can quote the stone, and the reader's own split said first; it never says which route is the better one.**
The ask was the Community Archive's relationship-genesis reading (a thousand friendships sorted
by how they started: a thread that sparked, a shared arena, a request for help) put to the
garden. Four decisions. First, the routes are fixed beforehand — read, told, asked, made,
lived, thought — rather than found by clustering, because six hundred stones are too few to
find stable types in and a fixed set can be counted over time; the page says the routes were
chosen, not found. Second, only two things say a stone's route outright (the Reader archive,
Fieldnotes Sources) and those are rules read fresh each time and never written; everything
else is a proposal from the model on this machine, and a proposal must carry a phrase copied
from the stone that is then found in it, or it is dropped — a because it cannot show is not a
because. The quote says the reason is real, not that the route is right, which is why the
reader's marks, the rules' and the proposals are counted apart and never merged. Third, the
proposals are written to a file, unlike the other model asks, because reading four hundred
stones takes a quarter of an hour and cannot be held in a page; the reader's own marks are
never written over, and the file is read again just before each write so a mark made while
the model reads survives. A file that is not JSON is refused, not read as empty, so the next
write cannot erase it. Fourth, the reader says their split before the count, drawn as a tick
across each bar, and the reading names only the widest gap in hundredths — the point is where
the reader thinks their ideas come from beside where the garden shows they came from. It lives
on the provenance as a second sheet, not a view of its own: the claim sheet asks how one thing
reached you; this asks it of everything kept.

---

**2026-09-30 — The slice fixes the deal, and never says the reader was swayed.**
The ask was a game that shows thin slicing and the biases in it. Three decisions. First, the
deal is fixed, not left to luck. In sixteen people a random deal would decide the result: by
luck alone the first second could agree with the year for anything from five to eleven of them.
So each team of eight holds the six moments at six of eight, the first second at six of eight
on Ash and four of eight on Birch, and half of each team is dealt with the first second
pointing away from where the moments come to; those eight are the people on whom the reader's
reliance on the first second can be counted. The cost is that it is a designed experiment, not
a sample of anything, and the sheet says so and says it shows what the reader's calls did, not
how well thin slices work. Second, the two teams differ and the reader is not told: Kahneman and
Klein's conditions are a regular environment and a chance to learn it, and the year is told
after every person so there is feedback to learn from. Six of eight and four of eight both lie
inside what a coin does over eight people, and the debrief says that, because it is the reason
a reader could not have told the teams apart. Third, it keeps nothing, and the readings are
counts. "Matched the year" replaces "right", because the year is dealt by the design and
matching it is not a claim about the reader; a test forbids the verdict words. The wording of
the first second names no one's sex, colour, age, accent, body or money: the five kinds are how
they came in, how sure they sounded, how much they were like you, where they had come from and
whether they looked the part.

---

**2026-09-30 — The voice does it to the reader first and keeps nothing; it never says they were fooled.**
The ask was the Center's familiar-voice instrument inside the garden. Three decisions. First, the
order stays the lab's: exposure under a cover task, a delay, then judgment, with the replies as the
delay, so the reader meets the illusory truth effect as something that happened to them before it
is named. Which eight statements repeat is drawn fresh each sitting, four so and four not, so no
single statement carries the effect. Second, the replies are built so that only feeling varies:
the content phrases are fixed and appear at every warmth, the paraphrase is the reader's own
sentence with the pronouns turned round (ELIZA's method, named on the sheet), and a test holds the
content word counts equal from warmth 0 to 4. That is what lets the debrief say the reader rated
the same information differently. Third, it keeps nothing. A record across sittings would measure
the reader's memory of the answers rather than the effect, and the sentence typed in B is the one
thing on the sheet that is theirs. The readings report means and differences and a test forbids
verdict words; a negative gap is reported as one sitting landing the other way, which is what it is.

---

**2026-09-30 — The toll lets the reader play the dictator game before it tells them what others did, and sets the four rounds side by side; it never says which round is the reader.**
The ask was a game that shows how giving in the dictator game can be about being seen more than
about the other person, that social media amplifies it, and how a signal works when trust is low
(the passage it quoted, and Yvain's "What is signaling, really?"). Three decisions.
First, the door is offered as the study offered it: after the split is chosen, as a surprise, with
the split the reader chose shown beside the door as two whole outcomes. The reading sets the door
against the two outcomes of the game it cannot beat — keep ten, or keep nine and send one — so the
point is arithmetic the reader can check, not a claim about them. Second, the feed is the garden's
own round, and the sheet says no study ran it; its door keeps a receipt, because a quiet exit is
the thing a feed does not have. The study's counts are the ones that could be checked: 11 of 40,
43 in 100, and "almost none" for the private condition, whose exact count we could not reach and
so do not print. Third, the signal is Spence's separating condition in a room of a hundred, walked
through the reader's own chain — high trust, low trust, high receipt, high signalling, the rules
change — with illustrative dollars chosen so each step flips the room, and said as illustrative.
The readings are dollars and counts; a test forbids verdict words (generous, selfish, fair, real
you) in every round, every reading and every step. It keeps nothing, so the public build serves the
same page.

---

**2026-09-30 — The unison uses the browser's own voice, plays nothing unasked, and cannot say which way the reader reads best.**
The ask was reading while listening, with the studies, as something to play. Three decisions.
First, the voice is `speechSynthesis` with local voices only (`localService`), English, and the
macOS novelty voices that sing, bubble or whisper left out; no dependency, no network, the same
on the public build. A voice that sends word boundaries is followed exactly; one that does not is
followed by an estimate from the time into the sentence at the pace measured so far. Sound starts
only on the reader's press, at a loudness they set first, because an unasked sound is exactly what
this garden must never make. Second, the passages are invented so prior knowledge cannot answer,
the order of the ways and of the passages is drawn fresh, and each passage carries the same four
kinds of question — the least a three-round sitting can do against a passage being easier.
Third, twelve questions cannot rank three ways for one person, so beside the reader's counts the
view says how often three rounds would spread that far if the way made no difference, at the
reader's own overall rate, computed exactly. The channels are a sketch of the working-memory
account the studies argue from, labelled as one; nothing is scored against it.

---

**2026-09-30 — The keel asks the same twelve positions twice with only a crowd changed, counts pushed back as moved, and keeps nothing; it never says which positions are worth holding.**
The ask was the Center's instrument Stop Flowing inside the garden. Three decisions. First, the
comparison is inside one sitting: one position of each topic pair gets a crowd made after the first
answer and placed on its far side, the other is asked again with no crowd, so the reader's own
noise is the baseline the pull is read against. The crowd is disclosed in full before anything is
counted. Second, a position that moved away from the crowd is marked pushed back and not held.
Reactance is still steering by the current, and the sheet says so, which is the instrument's
argument rather than a judgment of the reader. Third, the rooms and the articles make the second
half of the claim, coherence across rooms, into something the reader writes down themselves. It
keeps nothing, because a record across sittings would mostly measure memory of the twelve. The
readings report points and counts, and a test forbids verdict words.

---

**2026-12-03 — The instruments ship a second way, as plain files with no garden behind them; what a reader writes on one is held in the page and nowhere else.**
The ask was the instruments made lighter, with nothing of their owner in them, simple to
understand and use, on a static site. Four decisions. First, a separate build and not a mode of
the deployed garden. The stage holds only the views on the list, so the garden, the catalogue,
the API and the snapshot are absent from the output by construction, and a second check reads the
output for anything that should not be there. Second, the views are not forked. A sheet view talks
to its route, so the lite build answers the route's calls in the page with the same validators;
the alternative was seventeen edited copies that would drift. The cost is one wrapped `fetch`,
in that build only. Third, a lite reader can write and keep within the page, where the deployed
garden is read-only. With no server there is nothing to protect, and an instrument that cannot be
tried is a picture of one. Nothing persists, because a page that kept sheets in the browser would
be storing someone's beliefs where they did not ask it to. Fourth, the body face. The garden
fetches General Sans from a font host when a page opens; the lite build may load nothing from
anywhere else, so it sets Instrument Sans through `next/font`, which the build already uses for
the other three faces and which ships the files with the pages. No new dependency.
