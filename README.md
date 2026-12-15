![Lantern Current lock-room plate, a floating lantern reflected in indigo water](docs/visuals/hero.svg)

# Lantern Current UI

[🎛️ Live gallery](https://brajesh31-dev.github.io/lantern-current-ui/) · [🏮 Miniature lantern desk](https://brajesh31-dev.github.io/lantern-current-ui/examples/lantern-desk/) · [📦 Releases](https://github.com/brajesh31-dev/lantern-current-ui/releases) · [⚖️ MIT](LICENSE)

Eight browser-native river instruments drawn in indigo, paper and brass. Hold the Signal Beacon to load the latch, then release: the cover travels first, the lamp warms the channel, and the first reflection crest fades into an open, quiet state.

![Signal Beacon preload, reflection crest, and open rest](docs/visuals/motion.svg)

## Contents

- [Component collection](#component-collection)
- [Try from source](#try-from-source)
- [Use an instrument](#use-an-instrument)
- [Practice with the miniature lantern desk](#practice-with-the-miniature-lantern-desk)
- [Documentation](#documentation)

## Component collection

The entries below are standalone demos to serve from the checkout. npm names identify separate installable component archives; use the offline recipe until the version is published in your chosen registry.

| Standalone | Tag | Operation | Registry command after publication |
| --- | --- | --- | --- |
| [Signal Beacon](beacon/index.html) | `current-beacon` | Hold the latch, then release to light the river. | `npm install @brajesh31-dev/lantern-current-ui-beacon` |
| [Wick Trim](wick/index.html) | `current-wick` | Dim a lamp to an ember or warm it to reading light. | `npm install @brajesh31-dev/lantern-current-ui-wick` |
| [Berth Selector](berth/index.html) | `current-berth` | Route the ferry to the quay, bend, or island landing. | `npm install @brajesh31-dev/lantern-current-ui-berth` |
| [Lock Water Band](level/index.html) | `current-level` | Set the lower and upper limits without crossing the bands. | `npm install @brajesh31-dev/lantern-current-ui-level` |
| [Lantern Hoist](hoist/index.html) | `current-hoist` | Raise the lantern four rungs, or release it back to the boat. | `npm install @brajesh31-dev/lantern-current-ui-hoist` |
| [Crossing Timer](crossing/index.html) | `current-crossing` | Run a crossing, hold its place, or return it to the starting bank. | `npm install @brajesh31-dev/lantern-current-ui-crossing` |
| [Signal Board](signal/index.html) | `current-signal` | Light the travel, waiting, and arrival panels independently. | `npm install @brajesh31-dev/lantern-current-ui-signal` |
| [Drift Dial](drift/index.html) | `current-drift` | Move the buoy across an eddy: a wider throw leaves a longer wake. | `npm install @brajesh31-dev/lantern-current-ui-drift` |

## Try from source

```sh
npm run build:pages
python3 -m http.server 8080 --directory site
```

Open `http://localhost:8080/`, or `http://localhost:8080/beacon/` for one instrument. No runtime dependencies. To install an actual package without an online registry, use the [tarball recipe](docs/DISTRIBUTION.md).

## Use an instrument

```html
<current-beacon value="0"></current-beacon>
<output id="river-state">Closed</output>
<script type="module">
  import "./beacon/beacon.js";
  document.querySelector("current-beacon").addEventListener("current-value-change", ({detail}) => {
    document.querySelector("#river-state").value = detail.value ? "Open" : "Closed";
  });
</script>
```

This example assumes a file served from the source root. Importing one module registers one element; the umbrella entry registers all eight. A programmatic `value` change updates the control without emitting an event.

## Practice with the miniature lantern desk

The [desk example](examples/lantern-desk/index.html) shows how to combine Wick Trim and Signal Board into a review-before-apply interaction. It begins at **44% brightness** with **Travel** selected. Move brightness or change a caption: the preview updates, but **Applied in this tab** does not. Select **Apply cue** to record the draft in memory, or **Restore applied cue** to restore both controls silently. Reloading starts a new session.

The same pattern works for user interface preferences that should not take effect immediately. The example uses only each instrument's documented value and event. It neither reads the illustrated SVG nor changes any of the eight original instruments.

## Documentation

| Topic | Guide |
| --- | --- |
| Value ranges, defaults and events | [API](docs/API.md) |
| Material cues, thresholds and rest | [Motion design](docs/MOTION.md) |
| Native inputs and reduced motion | [Accessibility](ACCESSIBILITY.md) |
| Source structure and build identity | [Architecture](docs/ARCHITECTURE.md) |
| Exact release gate, Pages, GitHub Packages and npmjs | [Distribution](docs/DISTRIBUTION.md) · [Release phases](PHASES.md) |
| Verification | [Local tests](docs/VERIFICATION.md) |
| Contributions and support | [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Security](SECURITY.md) |
| Original art and integration index | [Notices](NOTICE.md) · [llms.txt](llms.txt) |

A candidate checkout or Pages preview does not mean the artifacts, tag, GitHub Packages, or public npm versions are published. Each channel is verified independently. The instrument art and scheduling examples are not suitable for navigating or controlling real equipment.

Original work by Brajesh Kumar under the [MIT License](LICENSE).
