---
id: bootstrap-cursor-transcripts-sit-one-level-deeper
date: 2026-11-07
agent: claude
title: Cursor's transcripts live one directory deeper than the documented glob, and the decoy folder beside them is bigger
triggers: [cursor, agent-transcripts, agent-tools, jsonl, phase 0D, no store, zero messages, store probe, mining, glob depth, bootstrap]
files: [scripts/mem.ps1, docs/memory/cursor/log.md]
cost: A probe at the documented level found nothing and read as "Cursor has no store"; picking the larger folder instead would have mined cached tool text as if it were conversation.
evidence: 2026-11-07 probe by the Pending Tasks session — transcripts at agent-transcripts/<uuid>/<uuid>.jsonl (96,219 bytes, 32 messages, one session, nothing since 2026-09-10); agent-tools/ beside it 120 KB of cached tool output; 18 project dirs, 5 with numeric ids like 1787925735464, the rest lowercase slugs.
status: live
---

Cursor keeps a project's transcripts at `agent-transcripts/<uuid>/<uuid>.jsonl` — **one directory deeper**
than a glob written at the documented level, so that glob returns zero files and the probe reports an empty
store. It is not empty; it is the "a zero-message result is a format mismatch, not an empty store" trap in
a new coat. Walk one level further before concluding anything.

Two more ways to pick wrong. Cursor mixes id schemes for its project directories (numeric ids beside
lowercase slugs), so a filter on either shape alone drops projects. And `agent-tools/`, which holds cached
tool output and no conversation, is **larger** than the transcripts folder beside it — size is not a way to
choose between them.

What the store actually says, for anyone dividing labour between the two agents: Cursor's whole contribution
to this repository is one session of 32 messages, nothing since 2026-09-10, one log entry and 10 of the
114 lessons; Claude holds 171 MB across 9 files, 9 log entries and 104 lessons. The two are not comparable,
and a plan written as though they were would be wrong.
