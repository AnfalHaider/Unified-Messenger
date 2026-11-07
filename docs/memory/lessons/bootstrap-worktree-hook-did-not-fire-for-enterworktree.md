---
id: bootstrap-worktree-hook-did-not-fire-for-enterworktree
date: 2026-11-07
agent: claude
title: The CLAUDE.md sync hook is wired to WorktreeCreate only, and a worktree entered through EnterWorktree had no CLAUDE.md an hour later
triggers: [worktree, EnterWorktree, CLAUDE.md missing, AGENTS.md not loaded, sync-claude-md, WorktreeCreate, SessionStart, hook did not fire, settings.local.json, bootstrap, phase 0C]
files: [.claude/hooks/sync-claude-md.sh, AGENTS.md]
cost: A session working in a worktree had no CLAUDE.md, so a fresh session opened there would start without the project's rules; caught only because the bootstrap re-run smoke-tested the hook by hand.
evidence: 2026-11-07 — .claude/worktrees/um-builder-read-cap (created by the Builder session with EnterWorktree, cut from dev at ff2869a) had no CLAUDE.md; piping {"worktree_path": "<that path>"} into sh .claude/hooks/sync-claude-md.sh printed {"systemMessage":"Copied CLAUDE.md into ..."} and exit 0, and the file then existed (11 bytes); malformed and empty payloads exit 0 silently. .claude/settings.local.json wires the hook under hooks.WorktreeCreate only; its header comment claims SessionStart as well.
status: live
---

`CLAUDE.md` is kept out of git (`.git/info/exclude`), so a new worktree does not carry it and a session
started there loses the `@AGENTS.md` import — the whole rule set. `.claude/hooks/sync-claude-md.sh` exists to
copy it in, and it works: fed the real worktree path it copied the file and exited 0, and it exits 0 quietly on
a malformed or empty payload. But it is registered in `.claude/settings.local.json` under `WorktreeCreate`
only, and the worktree the Builder session made with `EnterWorktree` had no `CLAUDE.md` an hour after it was
created. Whether `EnterWorktree` never raised `WorktreeCreate`, or raised it with a payload the scraper did not
match, is **UNKNOWN** — the hook writes nothing when it does nothing, so there is no trace to read.

Two things follow. The hook's own comment says it is wired to `SessionStart` as well, to catch exactly this;
it is not, and adding that wiring is a change to `settings.local.json` that an agent is refused
(self-modification) — the owner adds it. And until then, a session that enters a worktree checks for
`CLAUDE.md` there itself before trusting that it has the rules: `ls CLAUDE.md` is cheaper than a session that
quietly runs without them.
