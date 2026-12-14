# Verification

```sh
npm test
npm run build:pages
CHROMIUM_BIN=chromium npm run test:browser
```

Use Node.js 24 and a Chromium executable. The local suite checks eight independently packable components and their umbrella, including offline installs and tag isolation. The browser suite serves the assembled static build, exercises the gallery and every standalone route, and verifies native keyboard, mobile touch cancellation, reduced motion, wake intensity, and crossing pause/resume. Set `LANTERN_MOTION_EVIDENCE` to save sampled frames outside the checkout. This is not comprehensive cross-browser or WCAG certification.

GitHub Actions does not accept a green run from another SHA: the [release gate](../PHASES.md) compares immutable commit, Pages version marker, tag and exact package integrity before letting a release count as verified.
