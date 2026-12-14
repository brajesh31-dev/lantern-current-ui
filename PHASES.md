# Release phases

1. Build eight independent controls, demos, and documentation; verify exact local source.
2. Configure GitHub Pages and verify a successful push workflow on exact main, plus the live source and version marker.
3. Verify open issues and pull requests are resolved, review Dependabot alerts, and dispatch the release with the exact SHA. A security review must not be claimed without inspecting the repository panel.
4. Authenticated workflow verifies or publishes only missing exact GitHub Packages artifacts, independently installs all nine, and checks integrity. It then verifies main and the queues again, creates a new tag and release, re-downloads its assets, and verifies checksums.
5. Public npm requires separate authorization and verification. Do not overwrite existing tags or versions.
