"use client";

import Link from "next/link";
import Sketch from "./Sketch";
import { LITE, LITE_HOME, liteView } from "@/lib/lite";
import { installLiteStore } from "@/lib/lite-store";

// Every view loads this file, so in the lite build the in-page store is in place before any
// of them mounts and asks for its sheets. Anywhere else it does nothing.
installLiteStore();

/**
 * The ways into the same garden: the whole drawn as a graph, listed, the
 * reader's values drawn as a sheet a decision can be set down on, the
 * garden's own taste as a curve a thing can be weighed against, the
 * threads given a direction so a stone's roots and reach can be read, and a
 * belief's course through what hit it, marked after the fact, the
 * reader's life as a number line, how a claim reached them, a card dealt to
 * come at a thing from an angle, a thesis questioned until its assumptions
 * are on the table, the other side's case written in its own voice and marked
 * for what the reader could mean, a claim sorted into the sails or the hull
 * and moved a tack at a time, a sighting sifted through every world at once
 * and the areas compared, the reader's people held in rings and wished well,
 * a break taken when something hurts, a step put off drawn to scale against
 * the life it opens, a fence looked into before it is cleared away, a claim
 * put to the soldier, the scout, the paladin and the pacifist and to a room of
 * them, a thing worked out on the back of an envelope, an intention taken into
 * the world a step at a time, a positive result set against how rare the thing
 * is, a feed run against a toy body with the trace of what the reader did in
 * the half-second before they knew, the garden read as markers over time and
 * never added up, the stories the garden tells as strands grown from what is
 * most reached for, a claim said twice and a reply said warmly with what each
 * did to the reader, what a dollar buys when it buys silence and what a signal
 * has to cost once no one takes a word for it, the same words to the eye and
 * the ear at once with what the studies found of each way to split them, twelve
 * positions answered alone and again with a crowd set against them with what
 * held and where it would be said — and, last, the notice at the gate that says
 * how to use all of it.
 */
const VIEWS = [
  { href: "/", label: "garden" },
  { href: "/catalogue", label: "catalogue" },
  { href: "/bearing", label: "bearing" },
  { href: "/distribution", label: "distribution" },
  { href: "/flow", label: "flow" },
  { href: "/course", label: "course" },
  { href: "/chronology", label: "chronology" },
  { href: "/alarm", label: "alarm" },
  { href: "/way", label: "way" },
  { href: "/margin", label: "margin" },
  { href: "/provenance", label: "provenance" },
  { href: "/oblique", label: "oblique" },
  { href: "/dialogue", label: "dialogue" },
  { href: "/mask", label: "mask" },
  { href: "/tack", label: "tack" },
  { href: "/sieve", label: "sieve" },
  { href: "/wish", label: "wish" },
  { href: "/break", label: "break" },
  { href: "/overview", label: "overview" },
  { href: "/fence", label: "fence" },
  { href: "/muster", label: "muster" },
  { href: "/botec", label: "botec" },
  { href: "/act", label: "act" },
  { href: "/crowd", label: "crowd" },
  { href: "/half-second", label: "half-second" },
  { href: "/canon", label: "canon" },
  { href: "/panel", label: "panel" },
  { href: "/slice", label: "slice" },
  { href: "/voice", label: "voice" },
  { href: "/toll", label: "toll" },
  { href: "/unison", label: "unison" },
  { href: "/keel", label: "keel" },
  { href: "/notice", label: "notice" },
] as const;

export type View = (typeof VIEWS)[number]["href"];

/**
 * What stands where the switcher would in the lite build. A lite page has no garden to walk,
 * so there is one way out (back to the list) and, in the place and the shape of a view's own
 * heading, the instrument's name, what it is in five words, and how to use it. The view's own
 * heading is put away by globals.css (`html[data-lite]`), so this is said once.
 */
function LiteHead({ current }: { current: string }) {
  const view = liteView(current);
  return (
    <div className="lite-head">
      <a href={LITE_HOME} className="lite-back meta">
        <span aria-hidden="true">←</span> instruments
      </a>
      {view && (
        <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-2">
          <h1
            className="display text-[40px] leading-none"
            style={{ color: "var(--ink)" }}
          >
            {view.slug}
          </h1>
          <div>
            <div className="meta" style={{ color: "var(--accent)" }}>
              {view.five}
            </div>
            <p
              className="hand mt-1 max-w-[34rem] text-[15.5px] leading-[1.3]"
              style={{ color: "var(--muted)" }}
            >
              {view.how}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ViewSwitch({ current }: { current: View }) {
  if (LITE) return <LiteHead current={current} />;
  return (
    <nav
      aria-label="Views"
      className="chip inline-flex max-w-full flex-wrap items-center justify-center p-[3px]"
      style={{
        background: "color-mix(in srgb, var(--surface) 80%, transparent)",
      }}
    >
      {VIEWS.map((v) => {
        const on = v.href === current;
        return (
          <Link
            key={v.href}
            href={v.href}
            aria-current={on ? "page" : undefined}
            className="view-tab rounded-full px-2.5 py-[5px] text-[10px] tracking-[0.14em] uppercase"
            style={{
              fontFamily: "var(--font-mono)",
              color: on ? "var(--ink)" : "var(--faint)",
            }}
          >
            <span className="relative inline-block">
              {v.label}
              {on && (
                <Sketch kind="underline" seed={v.label} color="var(--accent)" />
              )}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
