# Accessibility

Buttons support native Space/Enter, ranges use the native arrow and Home/End keys, the berth uses a native select, and the signal board uses labeled checkboxes. The beacon supports holding Space as well as a pointer, without changing the value until native activation. The lock bands use native bounds. The timed ferry has an exposed named progress element, and native pause and reset buttons.

Artwork is decorative. The controls provide focus styling, inputs, and accessible native states regardless of visuals. Reduced motion suppresses transient beacon light, decorative wakes and bobbing, and smaller CSS transitions; the ferry still reports meaningful progress.

## Miniature desk

The desk uses visible text and two polite status areas to separate preview from applied state. The Apply and Restore buttons are available only while the draft differs from the applied cue. You can edit both settings with native controls before choosing either action. Neither color nor animation is needed to identify what will be applied.

Automated Chromium coverage includes 390-pixel controls, touch cancellation and reduced motion. Screen-reader combinations and forced-color behavior still require manual review; do not infer conformance from the automated checks.
