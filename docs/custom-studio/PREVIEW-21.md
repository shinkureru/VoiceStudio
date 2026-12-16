# Preview 21 — guarded Windows rehearsal

This marker triggers the Windows x64 preview at the commit that adds timeline safety, Taiwan Mandarin QA fixtures, remote recovery and preview updater isolation. Batch 16 web run 49783641295 succeeded; its Windows run was still compiling the native runtime when batch 21 work began. The new run supersedes the old preview and must pass independently. See INSTALL-TW.md and ACCEPTANCE-TW.md.

No production release, merge, signing, remote deployment or actual user GPU inference is requested. The preview still shares the original app identity; use an isolated test machine/account only. Verify the packaged marker and updater behavior before acceptance.
