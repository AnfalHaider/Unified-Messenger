---
id: v6-text-is-dimmed-by-ink-never-by-opacity-and-a-contrast-fix-is-proved-by-a-control-run
date: 2026-12-21
agent: claude
title: Dimming text by opacity cannot hold WCAG AA (2.59 to 3.63:1 measured); the fix was accepted only after axe reproduced the failure on the unmodified CSS (64 nodes) and then passed with ink (0)
triggers: [opacity, dim, dimmed row, as of, asof, WCAG, contrast, axe, color-contrast, B23, ink-2, ink-3, QA-R20-15, ruling 22, control run, not recorded day]
files: [v6/ui/tokens.css, docs/design/v6-phase1-honesty/dimming-tokens.css, docs/design/v6-phase1-honesty/README.md, v6/tests/smoke.spec.ts]
cost: The first Phase 1 build dimmed older readings with `opacity` (.62 on as-of rows, .85 on the dashed token and the opened-on-the-phone rows, .55 on a not-recorded day). QA's accessibility test on a gap seed (B23) failed at 2.6 to 3.6:1 against the 4.5:1 the suite requires; the fix needed a ruling (22), five CSS rules rewritten, and a retake of the pictures. Colour that means lateness was not available to carry it, because colour means lateness only.
evidence: Design's ruling 22 (`docs/design/v6-phase1-honesty/README.md`, ba8590f): "Opacity on text multiplies the ink with the ground and no step of it holds 4.5:1 (as-of rows at .62 measured 2.59 to 3.63:1, the dashed token at .85 measured 4.11:1)." Design's log entry for ruling 22: "axe color-contrast 64 failing nodes before (reproduces QA, incl. the not-recorded days on the coverage panel, which QA's list did not name), 0 after, light and dark." Builder's 2385860 replaced the five opacity rules; Design's own CSS header in `dimming-tokens.css`.
status: live
---

Opacity on a piece of text mixes it with whatever is behind it, so the contrast ratio depends on the ground and there is
no opacity that is safe on every surface. The palette already has the steps to carry "older": `--ink-2` and `--ink-3` pass
4.5:1 on every surface, with no new colour and no lateness colour.

- **Dim by ink and weight and a dashed border, never by opacity on anything that holds text.** The disabled-button
  opacity is the exception: a disabled control is exempt from the contrast rule.
- **A contrast fix is proved with a control.** Run the checker on the unmodified styles first and get the failure (here
  64 nodes, matching QA's), then on the fixed ones and get none. The control run also finds what the report did not name
  (the not-recorded days on the coverage panel).
- **Check both themes and every screen that carries the state**, not only the one the test names.
- **Say what dimming is in words as well**: the "As of" heading and the dashed border are what tell the owner the row is
  an earlier reading; the lighter ink only agrees with them.

Related: colour means lateness only, so a state that is not lateness is ink, ring, dashed or dotted (AGENTS.md hard
constraints).
