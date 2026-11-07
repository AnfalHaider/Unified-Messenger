# scripts/ops — the operational scripts from the September 2026 releases

Moved here from `D:\um-scratch` on 2026-11-07 (owner decision) so they cannot vanish by surprise again
(lesson `v6-a-missing-script-looks-exactly-like-a-blocked-installer`). They are **reference, not a toolkit**:
each was written for one release or one check on the owner's PC, and each still names `D:\um-scratch`
paths and the installers that lived there (`release-6.1.3`, `release-6.2.0`, `release-6.2.1`, all
published, all deleted the same day). Edit the paths before running any of them.

What they encode, and why it cost a failure to learn:

| Script | Does | Pattern worth keeping |
|---|---|---|
| `install.ps1`, `install-release.ps1` | Installs a built Setup silently with an Inno log | Write your own report file: `Win32_Process` only says a process started. |
| `verify.ps1`, `verify-621.ps1` | Reads the owner's real `app.log` for `quitting`/`quit`/`startup`/`read` | The agent shell's `%APPDATA%` is a private copy; go through `Win32_Process`. |
| `release.ps1`, `release-621.ps1` | `gh release create ... --latest` with the Setup attached | Check `gh auth status` first and publish nothing if it fails; name the tag on every call. |
| `gh-install.ps1`, `gh-login.ps1`, `gh-diag.ps1` | winget install of GitHub CLI, device-flow sign-in, diagnosis | gh's config lives in the owner's real `%APPDATA%`; from a sandboxed shell it reads as "not logged in". Redact token-shaped text out of any report before reading it. |
| `hours.ps1` | Reads opening hours from the owner's real `config.json` | Its first answer was wrong (lesson `v6-an-ad-hoc-reader-of-real-data-gives-a-wrong-first-number`). |

A `v*` tag and a release still need the owner's permission, typed in the session that releases
(`AGENTS.md`, Boundaries). Scanned for token-, key- and number-shaped text before the move: none found.
