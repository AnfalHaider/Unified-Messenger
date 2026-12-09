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

## Parameterised release scripts (2026-11-07, Release Ops)

For the next release, with `docs/release-checklist.md`. Each takes `-Version X.Y.Z`, finds the kept folder
`v6\dist\release-<version>\` (K) in the main checkout itself, even when run from a worktree, writes its own report
there, and names no `D:\um-scratch` path. The September scripts above stay as they were.

**Run status (2026-11-07):** `release-preflight`, `release-proof` and `release-verify` are read-only and were run through
`Win32_Process` against the real state of v6.2.1. Preflight correctly STOPPED (tag and release exist); proof read
PASS for E1-E4 and E6 with the two lines that need a kept local installer reading UNKNOWN, not FAIL; verify read
MATCHES from the installed exe and the owner's `app.log`. The run found three bugs, now fixed: a Go template printed
an asset size as `1.44605339e+08`, `git ls-remote` ran outside the repo from a `Win32_Process` shell (so a tag that
existed read "ok"), and verify listed 883 reads in one report.

**Run status (2026-12-09, the v6.3.0 release):** all five have now run for real. `release-publish.ps1` created the
release, attached the 144,720,330-byte installer and printed the one asset (exit 0); `release-proof.ps1` printed
PASS on every line; `release-install.ps1` installed the uploaded asset (before 6.2.1, after 6.3.0, equal SHA256),
and `release-verify.ps1` read MATCHES. Two defects in `release-install.ps1`, fixed after that run but **not yet
re-run (UNKNOWN until the next install)**: (1) the Inno log was never written to `<K>\inno.log`, because
`Start-Process -ArgumentList` does not quote array elements and K's path contains a space, so Inno cut `/LOG=` at
the space and wrote its log to a file named `D:\Projects\Unified`, outside the project (found, recognised as the
install's log, moved into K as `inno.log`; "Installation process succeeded."). The argument is now one string with
the path quoted as Inno documents it, the report says `inno.log: present, N bytes` or `MISSING`, and it warns about
any file written in `D:\Projects` in the last ten minutes. (2) The report said "running before: 0" without saying
what that meant; it now says the quit-race part of an install was **not** exercised when the app was not running.

| New script | Replaces | What changed from the September original |
|---|---|---|
| `release-preflight.ps1` | the auth block of `release.ps1` | New: also stops if the tag or release exists or the previous version is not Latest, and records the previous installer's size for the proof. Publishes nothing. |
| `release-publish.ps1` | `release.ps1`, `release-621.ps1` | One tag taken from `-Version` (no hard-coded version, no "repair the old tag" step); refuses unless the tag is already on origin and the installer and notes exist in K; adds `--verify-tag`; redacts token-shaped text. |
| `release-proof.ps1` | the "what each recent release holds" tail of `release-621.ps1` | New: runs the checklist's E1-E4 and E6 as PASS/FAIL against the public API and the kept installer's byte size, instead of printing sizes for a person to compare. |
| `release-install.ps1` | `install.ps1`, `install-release.ps1` | Downloads the uploaded asset from the tag (not `v6\dist`) into K, prints both hashes, and takes the Inno log path from K. |
| `release-verify.ps1` | `verify.ps1`, `verify-621.ps1` | Takes the expected version and says MATCHES or DOES NOT MATCH; counts only for the marks lines, no payload lines. |

Not parameterised, still reference only: `gh-install.ps1`, `gh-login.ps1`, `gh-diag.ps1` (one-off sign-in) and
`hours.ps1` (a reader of real data).
