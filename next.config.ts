import type { NextConfig } from "next";

// The lite build (scripts/build-lite.sh): the instruments alone, exported as plain files to sit
// under /instruments on a host that runs no server. See lib/lite.ts.
const lite = process.env.NEXT_PUBLIC_NIWA_LITE === "1";

const nextConfig: NextConfig = {
  ...(lite
    ? {
        output: "export" as const,
        basePath: "/instruments",
        // The staged tree holds only the lite views; the whole tree is typechecked by `pnpm test`.
        typescript: { ignoreBuildErrors: true },
      }
    : {}),
  // Reads outside the project root (~/.claude/memory, ~/Fieldnotes, ~/Code) at request
  // time. Nothing is bundled from there, so no tracing config is needed — but this app
  // is local-only by construction: never deploy it.
  serverExternalPackages: ["gray-matter"],
  // The dev server is the app (launchd runs `next dev`), so its "N" badge sat in
  // the Mac window over the filters. Compile and runtime errors still surface.
  devIndicators: false,
};

export default nextConfig;
