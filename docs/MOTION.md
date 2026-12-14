# Motion design

![Three phases of the Signal Beacon: preload, transmission crest, and open rest](visuals/motion.svg)

1. **Latch:** a held native press builds tension without committing a value. A cancelled gesture does not open the beacon.
2. **Travel:** release starts the cover motion. The paper lamp becomes visible before the warmer glow and its water reflection.
3. **Crest:** a long hold makes the transient reflection notably brighter than a quick tap. A faint steady reflection remains after the crest.
4. **Settle or reverse:** opening and closing finite interpolation starts from the current visible pose and reaches an exact endpoint. Opening in reduced motion snaps directly to the steady state, without the crest or lean.

Wick Trim briefly overshoots brightness on large adjustments. The Crossing Timer advances a paper ferry and wake while it runs, freezes both on pause, and ends with no wake. Drift Dial scales its finite reflected wake by the size of the move; after travel no loop is left playing. Reduced motion gives discrete ferry positions and keeps the readable native progress without bobbing or wake animation.
