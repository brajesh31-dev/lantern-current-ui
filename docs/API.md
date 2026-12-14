# Component API

Each standalone module registers one native-backed Web Component. All expose `value` and `disabled` as properties and attributes. User changes emit one bubbling, composed `current-value-change` with `detail.value`; property or attribute updates render without emitting. Values round and clamp, and invalid values are ignored.

| Tag | Value | Default |
| --- | --- | --- |
| `current-beacon` | 0 closed, 1 open. Holding the native button changes transient tension, not the binary value. | 0 |
| `current-wick` | Integer brightness 0–100. | 44 |
| `current-berth` | 0 quay, 1 bend, 2 island. | 1 |
| `current-level` | Defensive copy of integer array `[lower, upper]` in 0–100; comma pair in markup. | [32, 72] |
| `current-hoist` | Integer rung 0–4. | 0 |
| `current-crossing` | Integer progress 0–100, with a 3.2-second run that can pause, resume and reset. Emits at completion, or when reset changes the value. Setting the value pauses first. | 0 |
| `current-signal` | Bitmask 1 travel, 2 wait, 4 arrive. Combine the bits. | 1 |
| `current-drift` | Integer channel position 0–100. A larger change leaves a larger temporary wake. | 50 |

The native button/select/range/checkbox expresses interactive state, and the decorative SVG is hidden from assistive technology. See [Accessibility](../ACCESSIBILITY.md).
