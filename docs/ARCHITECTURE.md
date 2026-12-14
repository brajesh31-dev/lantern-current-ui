# Architecture

Each top-level component folder contains a standalone HTML entry, a browser-only module with shadow styles and an original SVG, its own MIT text, and a package manifest. No canonical `src/`, runtime dependency, media server, shared JS import, or external asset is needed by a shipped component. The gallery's styles are separate from the component packages.

The umbrella entry imports all eight components. Independent tarballs register one element; umbrella subpaths can isolate registration but are not separate downloads. Native controls supply focus, keyboard and pointer behavior. Visual state follows the public value and any finite transient pose; decorative SVG never takes focus.

The static builder copies only named assets and emits `site/version.json` containing the build's `sha` and manifest `version`. GitHub uses the actual workflow `GITHUB_SHA`; a local preview without a provided hosted SHA keeps `sha: null`. The release gate checks both fields from live Pages against the exact main commit and intended package version.
