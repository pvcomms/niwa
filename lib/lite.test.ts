import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { LITE, LITE_VIEWS, NO_FOLDER, liteView } from "./lite.ts";
import {
  carried,
  drop,
  installLiteStore,
  keep,
  shelved,
} from "./lite-store.ts";

const ROOT = path.join(import.meta.dirname, "..");

// What the lite build must never carry: the garden itself, and every view that reads it.
const GARDEN_ONLY = [
  "garden",
  "catalogue",
  "bearing",
  "flow",
  "course",
  "chronology",
  "alarm",
  "way",
  "margin",
  "wish",
  "break",
  "act",
  "canon",
  "panel",
  "notice",
];

test("every lite view is a page that exists, named once", () => {
  const slugs = LITE_VIEWS.map((v) => v.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) {
    assert.match(slug, /^[a-z0-9][a-z0-9-]*$/);
    assert.ok(
      fs.existsSync(path.join(ROOT, "app", slug, "page.tsx")),
      `app/${slug}/page.tsx`,
    );
  }
});

test("no lite view is one that reads the garden", () => {
  for (const slug of GARDEN_ONLY) assert.equal(liteView(`/${slug}`), null);
});

test("each says what it is in five words or fewer, and how to use it", () => {
  for (const v of LITE_VIEWS) {
    const words = v.five.trim().split(/\s+/);
    assert.ok(words.length >= 2 && words.length <= 5, `${v.slug}: ${v.five}`);
    assert.ok(v.how.trim().length > 20, `${v.slug} says how`);
    assert.ok(v.how.length <= 240, `${v.slug} says how briefly`);
  }
});

test("the words beside an instrument name nobody and no garden", () => {
  for (const v of LITE_VIEWS)
    assert.doesNotMatch(
      `${v.five} ${v.how}`,
      /\b(niwa|garden|vault|memory|stone|param|specimen)\b/i,
      v.slug,
    );
});

test("a path finds its view with or without slashes", () => {
  assert.equal(liteView("/sieve")?.slug, "sieve");
  assert.equal(liteView("sieve/")?.slug, "sieve");
  assert.equal(liteView("/half-second")?.slug, "half-second");
  assert.equal(liteView("/"), null);
});

test("outside the lite build nothing is switched on", () => {
  assert.equal(LITE, false);
  assert.equal(NO_FOLDER, "fiction, like the rest of the specimen");
  // no window, no lite flag: this must do nothing and must not throw
  installLiteStore();
});

test("an envelope started at a view that is not carried forgets where", () => {
  const far = carried({ slug: "a", view: "/catalogue", url: "/catalogue" });
  assert.equal(far.view, "");
  assert.equal(far.url, "");
  const near = { slug: "b", view: "/fence", url: "/fence?slug=x" };
  assert.equal(carried(near), near);
  const none = { slug: "c", view: "", url: "" };
  assert.equal(carried(none), none);
});

const shelf = () => ({
  examples: [{ slug: "eg-one" }, { slug: "eg-two" }],
  kept: new Map<string, { slug: string } & Record<string, unknown>>(),
  gone: new Set<string>(),
});

test("a fresh shelf is the worked examples in their order", () => {
  assert.deepEqual(
    shelved(shelf()).map((s) => s.slug),
    ["eg-one", "eg-two"],
  );
});

test("the reader's sheets come first, newest first", () => {
  const o = shelf();
  keep(o, { slug: "mine" }, true);
  keep(o, { slug: "mine-too" }, true);
  assert.deepEqual(
    shelved(o).map((s) => s.slug),
    ["mine-too", "mine", "eg-one", "eg-two"],
  );
});

test("a fresh sheet whose slug is taken gets a numbered one", () => {
  const o = shelf();
  assert.equal(keep(o, { slug: "eg-one" }, true).slug, "eg-one-2");
  assert.equal(keep(o, { slug: "eg-one" }, true).slug, "eg-one-3");
  assert.equal(keep(o, { slug: "mine" }, true).slug, "mine");
  assert.equal(keep(o, { slug: "mine" }, true).slug, "mine-2");
});

test("keeping an example again changes it where it stands", () => {
  const o = shelf();
  keep(o, { slug: "eg-two", note: "changed" }, false);
  const now = shelved(o);
  assert.deepEqual(
    now.map((s) => s.slug),
    ["eg-one", "eg-two"],
  );
  assert.equal(now[1].note, "changed");
  // the example the build carries is not written over
  assert.equal("note" in o.examples[1], false);
});

test("a sheet taken off is gone, and an example stays gone", () => {
  const o = shelf();
  keep(o, { slug: "mine" }, true);
  assert.equal(drop(o, "mine"), true);
  assert.equal(drop(o, "eg-one"), true);
  assert.equal(drop(o, "eg-one"), false);
  assert.equal(drop(o, "never-there"), false);
  assert.deepEqual(
    shelved(o).map((s) => s.slug),
    ["eg-two"],
  );
});

test("an example taken off comes back if the reader keeps it again", () => {
  const o = shelf();
  drop(o, "eg-one");
  keep(o, { slug: "eg-one" }, false);
  assert.deepEqual(
    shelved(o).map((s) => s.slug),
    ["eg-one", "eg-two"],
  );
});
