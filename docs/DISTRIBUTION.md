# Distribution

| Channel | What establishes availability |
| --- | --- |
| Source | The exact checkout and local static Pages build. |
| Pages | A successful exact-main workflow plus the live `version.json` SHA and manifest version. |
| GitHub Packages | Nine scoped versions, independently confirmed via authenticated integrity and install/import checks. |
| GitHub Release | A new immutable stable tag on the intended SHA, with nine tarballs, browser ZIP, and downloaded verified checksum list. |
| Public npm | A separate npmjs.com lookup and authenticated publication under the relevant account. Not implied by GitHub Packages. |

This candidate has no assumed publication or live registry version. Use a verified source build or the offline tarball path while waiting.

```sh
out="$(mktemp -d)"
npm pack ./beacon --pack-destination "$out"
mkdir "$out/consumer"
cd "$out/consumer"
npm init -y
npm install --offline --ignore-scripts "$out"/brajesh31-dev-lantern-current-ui-beacon-*.tgz
```

Import the scoped package from a browser bundle. Accessing GitHub Packages usually requires mapping `@brajesh31-dev:registry=https://npm.pkg.github.com` and supplying a credential with package-read access via your private config; never commit credentials. For public npm use the public registry and verify the version independently. [Release phases](../PHASES.md).
