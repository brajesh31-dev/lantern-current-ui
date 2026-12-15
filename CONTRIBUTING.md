# Contributing

Keep one file per commit. Preserve standalone module isolation, licenses, and API behavior unless a breaking change is explicitly accepted. Test the root gallery and each changed component solo. Include before, threshold, and settled screenshots for choreography changes. Verify keyboard, mobile sizing, and reduced motion. Run the commands in [Verification](docs/VERIFICATION.md).

## Review a change

For physical-feeling motion, identify the input, temporary pose and committed value separately. Record whether the issue appears after a tap, a hold, or a cancellation. The beacon must show a different short-tap versus held crest; the crossing timer must preserve progress during pause. Do not edit the gallery to conceal a standalone regression.

Run `npm test`, `npm run build:pages` and `npm run test:browser` with Chromium available. Use the standalone and gallery URLs and a narrow viewport. If updating a composed example, confirm the user-change event and programmatic restore are not confused. Preserve original illustrated assets and released archives. Keep one changed file per meaningful commit. Use [security](SECURITY.md) for private vulnerability reports and the [code of conduct](CODE_OF_CONDUCT.md) for community expectations.
