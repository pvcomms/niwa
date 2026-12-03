---
title: The lite build — the instruments alone, as plain files
status: shipped
created: 2026-12-03
---

# 045 — The lite build

## Why

The ask, in the reader's words: make it lighter, remove the personal material, make it simple to
understand and use, and put the instruments on a static site as a list with five words beside
each. Each one is a reframe: a way to see, hear or put a thing in context.

The deployed garden is a garden with instruments in it. A visitor who wants one instrument meets
a 3D graph, a switcher with thirty-three views and a specimen life first. The lite build is the
instruments with none of that around them, on a host that runs no server.

## What changes

- **A list, `content/lite.ts`.** Seventeen views that need no garden: sieve, crowd, muster, botec,
  tack, slice, dialogue, mask, provenance, fence, overview, oblique, voice, toll, unison, keel,
  half-second. Each has `five` (what it is, five words or fewer) and `how` (how to use it, said
  once). A view not on the list is not in the build.
- **A build, `scripts/build-lite.sh [OUT]`.** Stages `components/`, `lib/`, `content/`, the layout
  and only the listed pages in a scratch tree, builds with `NEXT_PUBLIC_NIWA_LITE=1` (static
  export, base path `/instruments`), writes `instruments.json` for the host's own index page,
  audits the output and hands over `out-lite/`.
- **A lite head.** Where the switcher would be: the way back to the list, the instrument's name,
  its five words and how to use it. Each view's own heading is put away. The margin strip and the
  botec strip are not mounted.
- **Sheets that work with no server.** `lib/lite-store.ts` answers a view's `/api/<name>` calls in
  the page: the worked examples a deployed garden serves, and whatever the reader sets down, held
  in memory and tidied by the route's own validator. A reader can write, keep, reopen and take off
  a sheet. Nothing is written anywhere; a reload is a clean sheet. The theme is not stored either.
- **Nothing a garden would have to answer.** Not drawn in the lite build: ask the garden and ask
  what to look at (tack), ask what to ask (dialogue, provenance), ask an adherent (mask), read a
  link once and the garden's evidence (provenance), the garden's deals (oblique), act on it
  (botec), the stones (provenance), the credit to another repository (keel). A worked envelope
  started at a view the build does not carry forgets where. A sheet with no folder behind it says
  the worked example is invented and nothing written is kept.
- **Nothing loaded from anywhere else.** The stylesheet line that fetches the body face from a font
  host is left out of the stage; the lite pages set Instrument Sans, which the build carries.

## What it never does

It never ships the garden, the catalogue, a route, the proxy or the baked snapshot: they are not
in the stage. It never keeps what a reader writes. It never calls a model or reads a link. It adds
no instrument and changes no instrument's reading: the views are the same code, and every reading
is still one a person judges.

## The check

`scripts/check-lite.mjs OUT` reads the files that would ship and refuses the build on any of: an
`api/` folder; a page the list does not name; a listed page missing; a home path; a path the
garden reads; a name; a memory note's id; the baked garden; a font host or CDN; a stylesheet,
script, image or frame from another host. `lib/lite.test.ts` holds the list to its own rules (a
page exists for every view, none is a view that reads the garden, five words or fewer, no garden
or person named) and tests the in-page shelf.

## Acceptance

```bash
pnpm test                 # tsc clean; 354 pass, 0 fail (13 in lib/lite.test.ts)
scripts/build-lite.sh     # lite check: 17 instruments, 200 files, no paths, names, note ids,
                          #   garden data or loads from another host
                          # built .../out-lite
ls out-lite/api           # No such file or directory
```

- [x] 3 Dec 2026, served from a static file server under `/instruments` with a policy that allows
      same-origin fetches only: all seventeen pages 200 and drawn with no console errors; on each,
      no request to another origin, no cookie, nothing in localStorage; the body set in the carried
      face; `/instruments/nope` and `/api/sieve` 404.
- [x] the same day, in the browser: a claim put down on the tack was kept through the in-page
      store (the address took its slug) with no garden or model control on the sheet; the botec's
      worked envelope links to the fence and to nothing outside the list; the oblique deals from
      the starter deck and says nothing of a garden; paper and sumi both drawn; 375px wide drawn.
- [x] 3 Dec 2026, on the public host after shipping the export built from 6b7cb13: the list and
      all seventeen pages 200 three times each once the old container had drained; an unlisted
      name, `/api/sieve` and `instruments.json` 404; the pages served with `connect-src 'self'` and
      the rest of the site with `connect-src 'none'`; none of the seventeen pages holds a home
      path, a name or a font host; in the browser the list, the sieve and the keel drawn with no
      console errors, no request to another origin, no cookie and nothing in localStorage, and the
      way back from an instrument lands on the list.

## Files

`content/lite.ts` (the list and its words), `lib/lite.ts` (`LITE`, `LITE_HOME`, `NO_FOLDER`,
`liteView`), `lib/lite-store.ts` (the in-page store), `lib/lite.test.ts`, `scripts/build-lite.sh`,
`scripts/check-lite.mjs`, the lite head in `components/ViewSwitch.tsx`, `html[data-lite]` and
`.lite-back` in `app/globals.css`, the lite branch in `app/layout.tsx` and `next.config.ts`, and
the gated controls in `Botec`, `Dialogue`, `HalfSecond`, `Keel`, `Mask`, `Muster`, `Oblique`,
`Provenance`, `Sieve` and `Tack`.
