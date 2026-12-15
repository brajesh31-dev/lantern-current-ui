# Architecture

Each top-level component folder contains a standalone HTML entry, a browser-only module with shadow styles and an original SVG, its own MIT text, and a package manifest. No canonical `src/`, runtime dependency, media server, shared JS import, or external asset is needed by a shipped component. The gallery's styles are separate from the component packages.

The umbrella entry imports all eight components. Independent tarballs register one element; umbrella subpaths can isolate registration but are not separate downloads. Native controls supply focus, keyboard and pointer behavior. Visual state follows the public value and any finite transient pose; decorative SVG never takes focus.

The static builder copies only named assets and emits `site/version.json` containing the build's `sha` and manifest `version`. GitHub uses the actual workflow `GITHUB_SHA`; a local preview without a provided hosted SHA keeps `sha: null`. The release gate checks both fields from live Pages against the exact main commit and intended package version.

## From gesture to application state

```mermaid
flowchart LR
  H[Native button, range, select or checkbox] --> U[User interaction]
  U --> W[Component accepts or clamps value]
  W --> E[One public user-change event]
  W --> V[Art and native feedback update]
  P[Programmatic property assignment] --> V
  E --> D[Desk example reads both controls]
  D --> N[Preview only]
  N -->|Apply cue| A[Remember in tab]
  A -->|Restore| P
```

The [miniature lantern desk](../examples/lantern-desk/index.html) adds the separate approval boundary. Its draft and applied cue are not part of any control's internal state. Programmatic restore sets the public values, then renders the shared preview once; it does not rely on synthetic user-change events. All values are in memory and reset on reload. The controlled quantities are visual brightness and caption selection for the paper exhibit, not signals to physical hardware.
