# Preview 16 — Windows x64 rehearsal gate

Batches 12–16: Windows-only artifact build, integrity verifier and no-tool instructions, responsive script editor, one engine-specific local audio-quality snapshot, and project search improvements. This marker triggers the fork-only Windows x64 preview workflow at the current commit. No production release, merge, deployment or signing is requested.

Review [INSTALL-TW.md](INSTALL-TW.md), [WINDOWS-PREVIEW.md](WINDOWS-PREVIEW.md), [SCRIPT-WORKBENCH.md](SCRIPT-WORKBENCH.md), [QUALITY-PRESET.md](QUALITY-PRESET.md) and [ACCEPTANCE-TW.md](ACCEPTANCE-TW.md).

Project search now matches all normalized terms across name/subtitle, with a persistent clear action and memoized filtering. Existing project/library separation, sort, selection and deletion confirmation remain unchanged. Verify multi-term and full-width input, clear, keyboard focus, selection reset and narrow layout. No persistence change.

Acceptance: latest web CI and Windows preview jobs must succeed; then verify the exact artifact and run isolated Windows/manual model tests. The Windows workflow keeps the upstream application identity and updater feed and is not yet a safe replacement for the stable installation. A pending/failed run does not establish an installable artifact.
