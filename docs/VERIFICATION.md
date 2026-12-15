# Verification

```sh
npm test
npm run build:pages
CHROMIUM_BIN=chromium npm run test:browser
```

Use Node.js 24 and a Chromium executable. The local suite checks eight independently packable components and their umbrella, including offline installs and tag isolation. The browser suite serves the assembled static build, exercises the gallery and every standalone route, and verifies native keyboard, mobile touch cancellation, reduced motion, wake intensity, and crossing pause/resume. Set `LANTERN_MOTION_EVIDENCE` to save sampled frames outside the checkout. This is not comprehensive cross-browser or WCAG certification.

GitHub Actions does not accept a green run from another SHA: the [release gate](../PHASES.md) compares immutable commit, Pages version marker, tag and exact package integrity before letting a release count as verified.

## Miniature desk acceptance test

Serve the built Pages output and open `examples/lantern-desk/`. At 390 CSS pixels, use only the keyboard: start at 44% and the Travel caption, move Wick Trim to 100%, then turn on Arrive. The draft should show the changes, but the applied cue remains unchanged until you press **Apply cue**. Modify brightness again and choose **Restore applied cue**. The inputs and summary should return to the previous applied values and both buttons become disabled. Reload to check the cue is only held in the current tab.

The exact-source browser check now covers this path, along with all eight standalone instruments, not just static file availability. Record screen-reader and forced-colors observations separately; a Chromium result is not a claim of accessibility conformance.
