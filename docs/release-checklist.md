# Release checklist — UM · Release Ops

Cleared by Chief of Staff 2026-11-07; playbook points folded in 2026-12-09. Owner: **Release Ops**. A release is
`dev` → `main` → tag → GitHub release with `UnifiedMessenger6Setup.exe` attached. Installed copies read
`/releases/latest` and offer whatever is there (`v6/core/update.ts`), so every step below exists because
skipping it ships something to customers.

**The lane, from `AGENTS.md`.** Chief of Staff merges into `dev` → **two green smoke runs** → Release Ops asks,
with the evidence → **owner types "release <version>" in Release Ops** → Release Ops publishes → Chief of Staff
verifies the installed copy and closes the board row with the sha → the Librarian asks "log and lesson written?".
This file is the Release Ops part of that lane.

**State on 2026-12-09, for the first release since v6.2.1 (board R18).** `main` is 50f8605 (v6.2.1); `dev` is
ahead with docs, QA's test fixes and Release Ops' scripts, none of which a customer installs. The release content
is R1, the WhatsApp read-cap mark (`um-builder-read-cap`), once Chief of Staff has merged it into `dev` and QA's
two runs are green. `v6/cloud/` and `v6/site/` have not moved, so there is no deploy and no `rules:test`. Nothing
here is run until the owner types the word in Release Ops' chat.

## Rules that frame every step

- **Authorisation.** The owner types `release <version>` in **this** chat, and the same message carries (a)
  QA's two green gate runs — `npm run typecheck && npm test && npm run smoke`, with `npm run rules:test` as well
  if `cloud/` changed — pasted with their output, (b) Design's sign-off on the built screens (its sign-off line),
  or "no screen changed" from Chief of Staff's lane note, and (c) the version and CHANGELOG entry (Phase A). The
  two run summaries and the sign-off line are texts Chief of Staff hands me to put in front of the owner in A8;
  the owner pastes them into the same message as the word. A message missing any of these is refused, and I say
  which one. A relayed word is a report, not an authorisation.
- **Docs commits never wait for a go** (`AGENTS.md`): this file, my log, my board rows and `scripts/ops/` are
  committed on `dev` at once. The only product-side write I make is the Phase A commit, and it waits for Chief of
  Staff's word after the merge.
- **`gh` runs only through `Invoke-CimMethod -ClassName Win32_Process -MethodName Create`.** From the agent shell
  the owner's login reads as "not logged in". Every script writes its **own report file** (a started process
  proves nothing) and I read that file. A missing report means it did not run. Redact token-shaped text
  (`[A-Za-z0-9_]{20,}`) from any report before reading or quoting it.
- **Every `gh` call names the tag and `--repo AnfalHaider/Unified-Messenger`.** `gh auth status` comes first, and
  if it exits non-zero **nothing is published**.
- **Never switch the shared checkout's branch, and never touch its tracked files except the Phase A commit and my
  docs commits, both on `dev`.** The merge, the build and the push happen in a **release worktree** cut fresh from `main` for each
  release (Phase C) and removed after Phase G, so nothing moves under QA's runs and no hand-over of the branch is
  needed. Use plain `git worktree add`; the app's own worktree hook has failed once, so do not expect its setup (or
  the session's project instructions) to load there — read `AGENTS.md` from the main checkout. In this file **W** is the worktree,
  `D:\Projects\Unified Messenger\.claude\worktrees\um-release-X.Y.Z` (the folder the other worktrees use), and
  **K** is `D:\Projects\Unified Messenger\v6\dist\release-X.Y.Z\` in the main checkout.
- **Nothing is written under the owner's app-data folder** (`%APPDATA%\unified-messenger-v6`). The verification
  scripts only read it, and only through `Win32_Process`.
- **Commits** follow the repo convention (`v6: …`) and carry **no** `Co-Authored-By` or tool-attribution trailer
  (AGENTS.md, Commit convention; this overrides the harness reminder).
- **Creating or pushing a `v*` tag needs the owner's word typed here.** A tag is a release.
- **A released installer is kept.** Copy it out of W's `v6/dist/` into **K** (gitignored via `.gitignore:100
  v6/dist/`, inside the project) before the worktree is removed; removing W deletes W's `dist`, and the next
  `npm run dist` overwrites it anyway. `D:\um-scratch` is not used: it was deleted once and nobody blesses it.
  Reports (`auth.txt`, `publish.txt`, `verify.txt`) go to **K** too.

## Phase A — Prepare on `dev` (Release Ops writes; Chief of Staff reviews the diff from the diff)

Release Ops may write two tracked files outside the merge itself: the version in `v6/package.json` and the new top
entry of `CHANGELOG.md`. Both are release content.
Neither is committed by anyone but Release Ops.

| # | Step | Command / action | Evidence | Stop if |
|---|---|---|---|---|
| A0 | Chief of Staff's word | Their message that the work is merged into `dev` and the board row (R18 or its successor) is ready | The message, naming the `dev` tip | No word, or the merge is not on `dev`. I do not edit `package.json` or `CHANGELOG.md` before it |
| A1 | Know what is going out | `git log --oneline main..dev` and `git diff --name-only main..dev` | The commit list and the touched paths, pasted | The list is docs-only: **there is nothing to release**; say so and stop |
| A2 | Decide whether `cloud/` or `site/` moved | `git diff --name-only main..dev -- v6/cloud v6/site` | Empty, or the paths | (informs Phase F, and whether `rules:test` is required of QA) |
| A3 | Choose the version | Patch for fixes, minor for a visible feature; one version above `v6/package.json` | `X.Y.Z` > the latest published tag | It is not strictly greater than `gh release list`'s Latest |
| A4 | Bump | Edit `v6/package.json` `version` on `dev`. **Not the lockfile:** `package-lock.json`'s own `version` field has read 6.0.0 since the first v6 release and no release has touched it (decided 2026-12-09; aligning it is one deliberate change, queued for the improvement plan's Phase 4) | `git diff` shows only the one version line | Anything else changed |
| A5 | CHANGELOG entry | New `## vX.Y.Z` section, newest first, bullets a customer reads, wrapped like the rest | `npm run release:notes vX.Y.Z` prints the unwrapped body (A6) | The entry is missing, empty, or reads like a commit log |
| A6 | Notes shape | `cd v6; npm run release:notes vX.Y.Z` | Body printed and written to `v6/dist/release-notes-vX.Y.Z.md`; every bullet on one line (lesson `v6-release-notes-must-not-arrive-wrapped`) | A bullet is split, or the entry is not found |
| A7 | Commit | `git add v6/package.json CHANGELOG.md && git commit -m "v6: X.Y.Z, <what a customer gets>"` | The commit hash | Any other file is staged |
| A8 | Ask for the word | One message to the owner in this chat: the version, the CHANGELOG entry as it will be shown, the touched paths from A1, whether `cloud/` or `site/` moved, and the exact request for the pre-release evidence | The message itself | — |

The word, QA's two runs and Design's sign-off arrive **in one message** after A8. The runs must be on the commit
from A7 (or on a tree whose only difference from it is that commit); otherwise QA runs again.

## Phase B — Preconditions at the time of the word

| # | Step | Command | Evidence | Stop if |
|---|---|---|---|---|
| B1 | The word is the owner's, here | Read the message | `release X.Y.Z` typed in this chat, with QA run 1, QA run 2, Design sign-off | Anything missing or relayed |
| B2 | Auth | Script through `Win32_Process`: `gh auth status`, redacted, into **K**`\auth.txt` | `Logged in to github.com account AnfalHaider`, scopes include `repo` | Non-zero exit or no `repo` scope. **Publish nothing** and say so |
| B3 | Prior state captured | Same script: `gh release list --limit 3`, `git ls-remote --tags origin`, and `gh release view v<previous> --repo AnfalHaider/Unified-Messenger --json assets` for the previous release's asset **size** | Latest is the tag below X.Y.Z, `vX.Y.Z` is **not** already a tag or a release, and the previous asset's byte size is on record for E4 | The tag or release exists already |
| B4 | `dev` is the commit that was tested | `git rev-parse dev` in the main checkout | Equals the hash QA's two runs name (the A7 commit) | `dev` has moved since. QA runs again; I do not release an untested tree |
| B5 | `main` is free to check out in a worktree | `git worktree list` | No worktree has `main` checked out, and none is named `um-release-X.Y.Z` | `main` is checked out elsewhere. Stop and ask Chief of Staff |
| B6 | Fast-forward is possible | `git merge-base --is-ancestor main dev` (exit 0) | Exit 0. Today the merge-base equals `main`'s tip | Exit 1, meaning `main` has commits `dev` lacks. Stop; that is Chief of Staff's to reconcile |

No branch is switched and no QA run needs to be held: the shared checkout stays on `dev` throughout, and Phase C
touches only W. (If QA has announced a timing run, `npm ci` and `npm run dist` wait for it to end: a timing run
gets the machine to itself, AGENTS.md.)

## Phase C — Merge and build (in the release worktree W, on `main`)

| # | Step | Command | Evidence | Stop if |
|---|---|---|---|---|
| C0 | Cut the worktree | From the main checkout: `git worktree add ".claude/worktrees/um-release-X.Y.Z" main` (plain git, not the app's hook) | `git -C <W> branch --show-current` prints `main`; `git -C <W> status -sb` clean | The add fails, or `main` is not the tip of `origin/main` (`git fetch origin main` then compare) |
| C1 | Merge | In W: `git merge --ff-only <the tip QA's second run names>` (on 2026-12-09 `dev` had moved on by docs commits, with `git diff <tested>..dev -- v6` empty; only the tested tip is exactly what was tested, so that is the commit released) | `Fast-forward` and the new tip hash; `git -C <W> log -1` is the A7 commit | Not a fast-forward |
| C2 | Same tree QA tested | `git -C <W> rev-parse HEAD` equals the hash in QA's pasted runs | Equal hashes | They differ |
| C3 | Install exactly what the lockfile says | In `<W>\v6`: `npm ci` (a fresh worktree has no `node_modules`) | Exit 0 | Non-zero |
| C4 | Fast gate, mine | In `<W>\v6`: `npm run typecheck && npm test` | Output pasted, with the test count | Any failure. **I never run `npm run smoke`; that is QA's** |
| C5 | Build the installer | In `<W>\v6`: `npm run dist` | `Built …\um-release-X.Y.Z\v6\dist\UnifiedMessenger6Setup.exe`; "EnableCookieEncryption and OnlyLoadAppFromAsar on" in the log | Inno Setup missing (`C:\Program Files (x86)\Inno Setup 6\ISCC.exe`) or any step failing |
| C6 | Keep it, measure it | Copy W's `v6\dist\UnifiedMessenger6Setup.exe` and `release-notes-vX.Y.Z.md` to **K**; `Get-FileHash -Algorithm SHA256`; byte length | SHA256 and size, recorded; the copy's hash equals the original's | — |
| C7 | The installer is this version | File's ProductVersion (`(Get-Item …).VersionInfo`) or the installed copy later | `X.Y.Z` | It reads another version. Rebuild; a fresh worktree has no stale `dist`, so this means `package.json` was not bumped |

Phase D then runs from W (`git -C <W> push …`), and the installer attached is the copy in **K**.

## Phase D — Push and publish (**requires the word; steps D1–D3 are the first writes to GitHub**)

| # | Step | Command | Evidence | Stop if |
|---|---|---|---|---|
| D1 | Tag the merged commit | `git tag -a vX.Y.Z -m "vX.Y.Z" HEAD` (existing tags are annotated) | `git rev-parse vX.Y.Z^{}` equals HEAD | The tag already exists |
| D2 | Push `main` | `git push origin main` | Remote tip equals HEAD (`git ls-remote origin refs/heads/main`). Note: pushing `v6/**` to `main` starts `.github/workflows/v6.yml`; it is post-push information, not the gate | Push rejected. Never force |
| D3 | Push the tag | `git push origin vX.Y.Z` (the one tag, never `--tags`) | `git ls-remote --tags origin vX.Y.Z` shows the peeled commit equal to HEAD | Rejected |
| D4 | Publish with the installer | Script via `Win32_Process`: `gh release create vX.Y.Z "<installer>" --repo AnfalHaider/Unified-Messenger --title "vX.Y.Z" --notes-file "v6/dist/release-notes-vX.Y.Z.md" --latest`, report to `release-X.Y.Z/publish.txt` | `gh` printed the release URL; exit 0 | Non-zero: do **not** retry blindly. Read the report, `gh release view vX.Y.Z`, and go to Recovery |

Not a draft, not a pre-release (`readRelease` returns `null` for either, so installed copies would be offered
nothing). The release is created by this one call, never "create, then upload", so a half-built release is never
public.

## Phase E — Prove it, per tag and against the bytes (lesson `v6-an-agent-can-publish-a-release-but-must-prove-which-tag-the-asset-landed-on`)

Run through `Win32_Process` with its own report. "There is an asset" is not proof.

| # | Check | How | Pass | Fail means |
|---|---|---|---|---|
| E1 | Latest is the new tag | GET `https://api.github.com/repos/AnfalHaider/Unified-Messenger/releases/latest`, read `tag_name` | `vX.Y.Z` | Wrong tag latest. Recovery |
| E2 | Not a draft or pre-release | Same JSON: `draft:false`, `prerelease:false` | Both false | Recovery |
| E3 | Asset name and size | Same JSON: the one asset is `UnifiedMessenger6Setup.exe`; `size` equals C6's byte count | Equal, and `browser_download_url` is on `github.com/AnfalHaider/Unified-Messenger/releases/download/vX.Y.Z/` | Mismatch |
| E4 | The tag below was not touched | GET `releases/tags/v<previous>`, read its asset `size` | **Differs** from E3's size (equal sizes on two tags is the wrong-tag signature) and equals what that release had before (recorded in B3) | Equal to E3: the installer is on the wrong tag. Recovery |
| E5 | The update reader agrees | in `<W>\v6`, `node -e` importing `core/update.ts`, `readRelease(<that JSON>, '<previous>')` and `readRelease(<that JSON>, 'X.Y.Z')` | First returns a release for `X.Y.Z`, second returns `null` | Either differs |
| E6 | Body is not wrapped | Release `body` from the JSON | Bullets match the A6 text one-to-one | Wrapped or cut |
| E7 | Bytes on the wire (optional, on request) | Download the asset to its own empty folder, compare SHA256 with C6 | Equal | Different |

Evidence for E1–E6 is pasted to the owner and Chief of Staff in one report. **Done is said with those outputs
beside it, or it is said as UNKNOWN.**

## Phase F — Live deploys are **not part of a release**

`npm run cloud:deploy` (Firestore rules) and `npm run site:deploy` (public pages) change what already-installed
copies read. They are **separate decisions**, not steps of this list, and nobody runs one by reflex.

- A release **does not** deploy. If A2 showed `v6/cloud/` moved, the rules change is a candidate for
  `cloud:deploy`; if `v6/site/` moved, `site:deploy`. If neither moved, there is nothing to deploy and the line
  in the report says so.
- Before either: the exact command is written out in chat (`firebase deploy --only firestore|hosting --project
  unified-messenger-5549a`), the owner's go is typed here, and for rules `npm run rules:test` must have been green in
  QA's runs. Afterwards: the time, the command and its output are logged through the Librarian.
- A rules deploy and an app release that depends on it are ordered by Chief of Staff and the owner: rules first
  when the new app reads something old rules forbid, the app first when old copies would break on new rules.

## Phase G — Hand back and verify the installed copy

| # | Step | Evidence |
|---|---|---|
| G1 | Close out W: first confirm **K** holds the installer, notes and reports, and that no shell of mine has W as its working directory (on 2026-12-09 one did, and `git worktree remove` failed with Permission denied after de-registering W; the folder then had to be deleted by hand); then from the main checkout `git worktree remove --force ".claude/worktrees/um-release-X.Y.Z"` (`--force` because `node_modules` and `dist` are untracked) and `git worktree prune`. Local `main` stays at the release commit | `git worktree list` no longer shows W; `git rev-parse main origin/main` equal; the main checkout is still on `dev` |
| G2 | **Close the record, in the repo** (one docs commit on `dev`): a top entry in `docs/plans/sessions/release-ops.md` with the version, the release commit, the tag, the asset size and SHA256, E1–E6 as printed, the evidence the owner pasted (the two run summaries and the sign-off line, by reference), and any deploy (or "none: `cloud/` and `site/` did not move"); and the board row (R18 or its successor) moved from OPEN to DONE with the sha and date. `docs/memory/claude/log.md` is the Librarian's: I send it the entry, I do not write there | The commit hash |
| G3 | Hand to Chief of Staff: the E1–E6 report, K's path, and G2's hash; then the Librarian's question, "log and lesson written?", answered: the entry above, and a lesson if the release taught one (a new file, never an edit) | The message |
| G4 | **Last step. Chief of Staff verifies the installed copy**: installs the **uploaded** asset, not the one in `dist` (`scripts/ops/release-install.ps1 -Version X.Y.Z`), then reads the owner's `app.log` (`scripts/ops/release-verify.ps1 -Version X.Y.Z`), both through `Win32_Process` and both writing a report to **K**: the installed exe says `MATCHES`, the old copy logged `quitting` and `quit`, a `startup` follows, and each WhatsApp account logs `read` with a chat count (60–120 s after launch). A `quitting` line **after** the installed files' timestamp is the shutdown race (AGENTS.md gotcha). `install.txt` also says whether the app was running before (if "running before: 0", the quit-race part was **not** exercised and the report says so) and whether `inno.log: present` landed in **K**; "MISSING" or a "WARNING: file(s) written outside the project" line is a defect to chase before the next release (v6.3.0's install wrote its log to `D:\Projects\Unified` because K's path has a space and the argument was not quoted; fixed in `release-install.ps1`, UNKNOWN until its next run). Chief of Staff closes the row with the sha. A release is **done** when this report is in hand, not before; until then the state is UNKNOWN | The two report files in **K**, counts only |

## Recovery (the wrong thing is public)

Decide from what is actually public (`gh release view` per tag), not from what the script printed.

- **Installer on the wrong tag** (the 6.2.0-on-6.1.3 mistake): put the right file back with
  `gh release upload <tag> <right installer> --repo AnfalHaider/Unified-Messenger --clobber` — this needs the right
  installer to still exist, which is why C6 keeps every one. Then re-run E1–E6 for **both** tags.
- **Wrong release marked latest:** `gh release edit <tag> --latest --repo …`, then E1.
- **A bad release nobody should be offered:** the owner decides between editing it to a draft (installed copies
  then see nothing, `readRelease` ignores drafts) and a corrective patch release. Deleting a published release or
  a tag is the owner's call and is destructive; I do not do it on my own.
- **Never** force-push `main`, move or delete a published tag, or re-run a step without reading its report first.
- Every recovery action is announced in chat before it runs and logged after.

## What stops the release, in one list

Auth fails or lacks `repo` · the word is not the owner's, not typed here, or arrived without QA's two green runs on
this commit and Design's sign-off · the version is not above Latest · `vX.Y.Z` already exists · dirty tree or not on
`main` · not a fast-forward · `dev` is not the commit QA tested · `main` is checked out in another worktree ·
typecheck or tests fail ·
`dist` fails or builds another version · any of E1–E6 fails after publishing (Recovery, not a retry).

## Decisions (Chief of Staff, 2026-11-07) and follow-ups

1. Kept installers live in `v6/dist/release-<version>/` (**K**). `D:\um-scratch` is not used.
2. The merge, build and push run in a release worktree **W** cut from `main` for each release and removed after Phase G.
3. The `scripts/ops/` release and verify scripts still name `D:\um-scratch` and 6.2.x. Version-parameterised copies are a
   **separate commit** under `scripts/ops/`, with a one-line note each on what changed from the September originals,
   reviewed on its own. Not part of this file. Done: 0299e95, 1363801 (preflight, proof and verify run against v6.2.1;
   publish and install still UNKNOWN until the first release).
4. 2026-12-09, the Session Family Playbook: this file now ends with the record in the repo (G2), the Librarian's
   question (G3) and Chief of Staff's installed-copy check as the last step (G4), and starts Phase A on Chief of
   Staff's word after the merge (A0).
