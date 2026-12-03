/**
 * The lite build: the instruments alone, with no garden behind them.
 *
 * `scripts/build-lite.sh` stages only the views listed in `content/lite.ts`, leaves out the
 * API and every view that reads the garden, and exports plain files that any file server can
 * hold. There is no server behind a lite page, so nothing a reader types can be sent or
 * kept: the calls a view makes to `/api/<name>` are answered in the page by
 * `lib/lite-store.ts`.
 *
 * The list is the whole of what ships. A view not named there is not in the build.
 */
import { LITE_VIEWS, type LiteView } from "../content/lite.ts";

export { LITE_VIEWS, type LiteView };

/** True only inside the lite build. Read at build time, so the other branch is dropped. */
export const LITE = process.env.NEXT_PUBLIC_NIWA_LITE === "1";

/** Where the lite pages hang: the list of them, on the host site, outside this app. */
export const LITE_HOME = "/instruments";

/**
 * What a sheet says of where it is kept when there is no folder behind it. A deployed garden
 * is showing a specimen. A lite page is showing a worked example, and holds what the reader
 * writes only until they leave.
 */
export const NO_FOLDER = LITE
  ? "the worked example is invented · nothing you write here is kept: it is gone when you leave the page"
  : "fiction, like the rest of the specimen";

/** The lite view at a path such as `/sieve`, if there is one. */
export function liteView(pathname: string): LiteView | null {
  const slug = pathname.replace(/^\/+|\/+$/g, "");
  return LITE_VIEWS.find((v) => v.slug === slug) ?? null;
}
