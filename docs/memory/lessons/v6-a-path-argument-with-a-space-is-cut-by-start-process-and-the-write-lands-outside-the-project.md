---
id: v6-a-path-argument-with-a-space-is-cut-by-start-process-and-the-write-lands-outside-the-project
date: 2026-12-09
agent: claude
title: A path with a space passed as a Start-Process argument element is cut at the space, so the program writes where nobody looked, and here it wrote outside the project
triggers: [Start-Process, ArgumentList, /LOG=, Inno Setup, inno.log, space in path, Unified Messenger, quoting, stray file, D:\Projects, release-install.ps1, installer log missing, K, release folder]
files: [scripts/ops/release-install.ps1, scripts/ops/README.md, docs/release-checklist.md]
cost: The v6.3.0 install worked but wrote no `inno.log` into the release folder. Its log landed in a 37,638-byte file named `D:\Projects\Unified`, outside the project folder, which the rules forbid writing to. Found one install later, by Chief of Staff noticing "inno.log: not present"; no harm done, one accidental write outside the project to report to the owner.
evidence: 2026-12-09, release-install.ps1 -Version 6.3.0 through Win32_Process. The file's own first lines showed `Setup command line: ... /LOG=D:\Projects\Unified Messenger\v6\dist\release-6.3.0\inno.log` and the file sat at D:\Projects\Unified. The folder the log was asked for has a space in it ("Unified Messenger"); the earlier September scripts used D:\um-scratch, which has none, so they never met this. Fixed in 2f1e3fa (one argument string with /LOG="path"), not yet re-run.
status: live
---

`Start-Process -ArgumentList 'a','b','/LOG=<path>'` joins the elements with spaces and does **not** quote any of
them. A path that contains a space therefore reaches the program as two arguments, `/LOG=D:\Projects\Unified` and
`Messenger\v6\...`. Inno Setup read the first as a file called `Unified` in `D:\Projects` and wrote its log there.
The install itself succeeded, which is why nothing complained: a wrong output path is not an error to the program,
it is just a different file.

- **Pass one string, with the path quoted the way the program documents it:**
  `-ArgumentList "/VERYSILENT /SUPPRESSMSGBOXES /NORESTART /LOG=`"$inno`""`. Inno's form is `/LOG="filename"`.
- **The project's own folder has a space in its name**, so every script that hands a project path to another program
  as an argument meets this. Quote at the call, not by hoping the path is short.
- **A report must say where a promised output went.** `release-install.ps1` now prints `inno.log: present, N bytes`
  or `MISSING`, and warns about any file written in `D:\Projects` in the last ten minutes, so the next miss is a line
  in the report rather than a discovery one install later. A silent missing log reads like a blocked installer
  (see [[v6-a-missing-script-looks-exactly-like-a-blocked-installer]]).
- **Clean up what you find:** the stray file was recognised from its first lines (Inno's header, our Setup's path)
  and moved into the release folder as `inno.log`, not deleted, so the evidence survived and nothing was left behind.
  Check what a stray file is before moving it; this one was ours.

Related, different quoting trap: [[v6-win32-process-quoting-fails-silently]] (nested quotes in a `Win32_Process`
command line). That one is about the line that starts the script; this one is about the arguments the script
passes on.
