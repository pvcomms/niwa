/**
 * The lite build has no server. Every sheet view still asks `/api/<name>` for its sheets
 * and sends each one back to be kept, so in the lite build those calls are answered here,
 * in the page: the worked examples a deployed garden serves, and whatever the reader sets
 * down beside them, held in memory.
 *
 * Nothing is written anywhere and nothing leaves the page. A reload is a clean sheet.
 *
 * Each shelf says the same three things its route does: the key its sheets travel under,
 * the rest of what a GET carries, and the tidying done before a sheet is kept. The views
 * are not changed; they cannot tell this from the route.
 */
import { LITE, liteView } from "./lite.ts";

type Sheet = { slug: string } & Record<string, unknown>;

type Loaded = {
  /** The worked examples, in the order they are shown. */
  examples: Sheet[];
  /** Everything else a GET carries beside the sheets. */
  rest: Record<string, unknown>;
  /** What the route does to a sheet before keeping it. Throws on a sheet it will not keep. */
  tidy: (sent: unknown, today: string) => object;
};

type Shelf = {
  /** The key the sheets travel under in a GET. */
  list: string;
  /** The key one sheet travels under in a PUT. */
  key: string;
  /** A GET carrying one of these search params asks something else; this is the answer. */
  asks?: Record<string, unknown>;
  load: () => Promise<Loaded>;
};

const sheets = (xs: readonly object[]) => xs as unknown as Sheet[];

/**
 * An envelope remembers the view it was started at and links back to it. One started at a
 * view the lite build does not carry forgets where, so nothing points at a page that is not
 * there.
 */
export function carried(s: Sheet): Sheet {
  return typeof s.view === "string" && s.view && !liteView(s.view)
    ? { ...s, view: "", url: "" }
    : s;
}

const SHELVES: Record<string, Shelf> = {
  sieve: {
    list: "sieves",
    key: "sieve",
    load: async () => {
      const [{ SPECIMEN_SIEVES }, { validateSieve }] = await Promise.all([
        import("../content/sieve.ts"),
        import("./sieve.ts"),
      ]);
      return {
        examples: sheets(SPECIMEN_SIEVES),
        rest: { values: [], about: null },
        tidy: (x, t) => ({ ...validateSieve(x, t), touched: t }),
      };
    },
  },
  muster: {
    list: "musters",
    key: "muster",
    load: async () => {
      const [{ SPECIMEN_MUSTERS }, { validateMuster }] = await Promise.all([
        import("../content/muster.ts"),
        import("./muster.ts"),
      ]);
      return {
        examples: sheets(SPECIMEN_MUSTERS),
        rest: { about: null },
        tidy: (x) => validateMuster(x),
      };
    },
  },
  botec: {
    list: "botecs",
    key: "botec",
    asks: { head: { writable: true } },
    load: async () => {
      const [{ SPECIMEN_BOTECS }, { validateBotec }] = await Promise.all([
        import("../content/botec.ts"),
        import("./botec.ts"),
      ]);
      return {
        examples: sheets(SPECIMEN_BOTECS).map(carried),
        rest: {},
        tidy: (x) => validateBotec(x),
      };
    },
  },
  tack: {
    list: "claims",
    key: "claim",
    asks: { q: { looks: [] } },
    load: async () => {
      const [{ SPECIMEN_CLAIMS }, { validateClaim }] = await Promise.all([
        import("../content/tack.ts"),
        import("./tack.ts"),
      ]);
      return {
        examples: sheets(SPECIMEN_CLAIMS),
        rest: { values: [], about: null, model: null },
        tidy: (x, t) => ({ ...validateClaim(x, t), touched: t }),
      };
    },
  },
  fence: {
    list: "fences",
    key: "fence",
    load: async () => {
      const [{ SPECIMEN_FENCES }, { validateFence }] = await Promise.all([
        import("../content/fence.ts"),
        import("./fence.ts"),
      ]);
      return {
        examples: sheets(SPECIMEN_FENCES),
        rest: { about: null, standing: [] },
        tidy: (x) => validateFence(x),
      };
    },
  },
  overview: {
    list: "steps",
    key: "step",
    load: async () => {
      const [{ SPECIMEN_STEPS }, { validateStep }] = await Promise.all([
        import("../content/overview.ts"),
        import("./overview.ts"),
      ]);
      return {
        examples: sheets(SPECIMEN_STEPS),
        rest: { about: null },
        tidy: (x, t) => ({ ...validateStep(x, t), touched: t }),
      };
    },
  },
  dialogue: {
    list: "dialogues",
    key: "dialogue",
    asks: { stone: { questions: [], stone: null } },
    load: async () => {
      const [{ SPECIMEN_DIALOGUE, STARTER_BANK }, { validateDialogue }] =
        await Promise.all([
          import("../content/dialogue.ts"),
          import("./dialogue.ts"),
        ]);
      return {
        examples: sheets([SPECIMEN_DIALOGUE]),
        rest: { bank: STARTER_BANK, ownBank: false, model: null },
        tidy: (x, t) => ({ ...validateDialogue(x, t), touched: t }),
      };
    },
  },
  mask: {
    list: "masks",
    key: "mask",
    load: async () => {
      const [{ SPECIMEN_MASK }, { validateMask }] = await Promise.all([
        import("../content/mask.ts"),
        import("./mask.ts"),
      ]);
      return {
        examples: sheets([SPECIMEN_MASK]),
        rest: { values: [], about: null, model: null },
        tidy: (x, t) => ({ ...validateMask(x, t), touched: t }),
      };
    },
  },
  provenance: {
    list: "provenances",
    key: "provenance",
    asks: { stone: { evidence: null } },
    load: async () => {
      const [{ SPECIMEN_PROVENANCE }, { validateProvenance }] =
        await Promise.all([
          import("../content/specimen-provenance.ts"),
          import("./provenance.ts"),
        ]);
      return {
        examples: sheets([SPECIMEN_PROVENANCE]),
        rest: { model: null },
        tidy: (x, t) => validateProvenance(x, t),
      };
    },
  },
  "half-second": {
    list: "traces",
    key: "trace",
    load: async () => {
      const [{ SPECIMEN_TRACES }, { validateTrace }] = await Promise.all([
        import("../content/half-second.ts"),
        import("./half-second.ts"),
      ]);
      return {
        examples: sheets(SPECIMEN_TRACES),
        rest: { about: null },
        tidy: (x) => validateTrace(x),
      };
    },
  },
};

/** One shelf, opened: what it loaded, what the reader has set down, which examples they took off. */
type Open = Loaded & { kept: Map<string, Sheet>; gone: Set<string> };

const opened = new Map<string, Promise<Open>>();

function open(name: string, shelf: Shelf): Promise<Open> {
  let o = opened.get(name);
  if (!o) {
    o = shelf
      .load()
      .then((l) => ({
        ...l,
        kept: new Map<string, Sheet>(),
        gone: new Set<string>(),
      }));
    opened.set(name, o);
  }
  return o;
}

/** The reader's own sheets, newest first, then the examples as they now stand. */
export function shelved(o: Pick<Open, "examples" | "kept" | "gone">): Sheet[] {
  const eg = new Set(o.examples.map((e) => e.slug));
  const own = [...o.kept.values()].filter((s) => !eg.has(s.slug)).reverse();
  const examples = o.examples
    .filter((e) => !o.gone.has(e.slug))
    .map((e) => o.kept.get(e.slug) ?? e);
  return [...own, ...examples];
}

/** Keep a sheet. A fresh one whose slug is taken gets a numbered one, as the stores do. */
export function keep(
  o: Pick<Open, "examples" | "kept" | "gone">,
  sheet: Sheet,
  fresh: boolean,
): Sheet {
  let slug = sheet.slug;
  if (fresh) {
    const taken = new Set(shelved(o).map((s) => s.slug));
    const base = slug;
    let n = 2;
    while (taken.has(slug)) slug = `${base}-${n++}`;
  }
  const kept = { ...sheet, slug };
  o.kept.delete(slug);
  o.kept.set(slug, kept);
  o.gone.delete(slug);
  return kept;
}

/** Take a sheet off. An example taken off stays off until the page is loaded again. */
export function drop(
  o: Pick<Open, "examples" | "kept" | "gone">,
  slug: string,
): boolean {
  const there = shelved(o).some((s) => s.slug === slug);
  o.kept.delete(slug);
  if (o.examples.some((e) => e.slug === slug)) o.gone.add(slug);
  return there;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

const none = () => new Response(null, { status: 404 });

const today = () => new Date().toISOString().slice(0, 10);

async function answer(
  url: URL,
  method: string,
  body: unknown,
): Promise<Response> {
  const name = url.pathname.slice("/api/".length).replace(/\/+$/, "");

  // The oblique deals from the starter deck alone; the margin has no notes to show beside it.
  if (name === "oblique" && method === "GET") {
    const { STARTER } = await import("../content/oblique.ts");
    return json({
      decks: [STARTER],
      garden: [],
      about: null,
      writable: false,
      dir: null,
    });
  }
  if (name === "margin" && method === "GET")
    return json({ notes: [], writable: false });

  const shelf = SHELVES[name];
  if (!shelf) return none();

  if (method === "GET") {
    for (const [param, reply] of Object.entries(shelf.asks ?? {}))
      if (url.searchParams.has(param)) return json(reply);
    const o = await open(name, shelf);
    return json({
      ...o.rest,
      [shelf.list]: shelved(o),
      writable: true,
      dir: null,
    });
  }

  if (method === "PUT") {
    let sent: Record<string, unknown> | null = null;
    try {
      sent = typeof body === "string" ? JSON.parse(body) : null;
    } catch {
      sent = null;
    }
    const o = await open(name, shelf);
    try {
      const sheet = o.tidy(sent?.[shelf.key], today()) as Sheet;
      return json(keep(o, sheet, sent?.fresh === true));
    } catch (e) {
      return json({ error: (e as Error).message }, 400);
    }
  }

  if (method === "DELETE") {
    const o = await open(name, shelf);
    return drop(o, url.searchParams.get("slug") ?? "")
      ? json({ gone: true })
      : none();
  }

  // POST asks a model or reads a link. There is neither here.
  return none();
}

/**
 * Answer every same-origin `/api/` call in the page. Called at module scope by the pieces
 * every lite view loads, so it is in place before a view mounts and asks for its sheets.
 * Outside the lite build, and outside a browser, it does nothing.
 */
export function installLiteStore() {
  if (!LITE || typeof window === "undefined") return;
  const w = window as typeof window & { __niwaLite?: true };
  if (w.__niwaLite) return;
  w.__niwaLite = true;
  const real = window.fetch.bind(window);
  window.fetch = (input, init) => {
    const href =
      typeof input === "string"
        ? input
        : input instanceof URL
          ? input.href
          : input.url;
    const url = new URL(href, window.location.href);
    if (
      url.origin !== window.location.origin ||
      !url.pathname.startsWith("/api/")
    )
      return real(input, init);
    const method = (
      init?.method ?? (input instanceof Request ? input.method : "GET")
    ).toUpperCase();
    return answer(url, method, init?.body);
  };
}
