---
id: v6-every-breakpoint-the-code-adds-is-a-width-to-render-on-both-sides
date: 2026-12-21
agent: claude
title: Every Phase 1 board passed at the drawing's two widths, and a media query the code added at 1280 pushed the window buttons off screen up to about 1410
triggers: [media query, breakpoint, max-width, 1279, 1280, 1366, title bar, overflow, window buttons, flex-shrink, tb, fresh-text, render widths, 1440, 1100, laptop width, Design sign-off, T1]
files: [v6/ui/tokens.css, docs/design/v6-phase1-honesty/signoff-1c8b3a2.md, docs/design/v6-phase1-honesty/README.md]
cost: On the Phase 1 branch (um-phase1-honesty, tip 1c8b3a2) Minimise, Maximise and Close were unreachable on a 1280 or 1366 wide screen, the common laptop widths, and the location pills were clipped. Two sign-off passes had already read the title bar as right. Found only because Chief of Staff asked for one render at 1280; fixed on the branch before it reached dev.
evidence: Design's addendum to signoff-1c8b3a2.md (829b153), 2026-12-21. The drawing names two widths, 1440 and 1100, and Design rendered every board at both, light and dark, 136 frames, and both passed. The branch added `@media (max-width: 1279px)` in tokens.css (the R5 title-bar block, 1c8b3a2:v6/ui/tokens.css line 550). At 1279 the content fit (1279 px). From 1280 the full freshness sentence ("Oldest Tue 6:10 pm · 1 reading · 3 not reading") is flex-shrink 0 and the bar's content was 1389 px at 1280, 1396 at 1300, 1408 at 1340, 1427 at 1400; the Close button sat at 1343 to 1389 in a 1280 window. 1440 fits, which is why 1440 and 1100 both looked right. Real location names are longer than the drawn ones, so the real overflow runs wider still.
status: live
---

A drawing names the widths it was drawn at, and a reviewer renders those. A media query in the code is a **third
thing**: it adds a width at which the layout changes, and the two drawn widths can both sit comfortably away from
it. Here 1100 was below the query and 1440 well above the overflow, so every frame was right and the one band between
them, 1280 to about 1410, was never looked at. That band is where common laptops live (1280, 1366).

The mechanism is worth keeping, because it will repeat: below the breakpoint the code hid the date part, so the bar
fitted; at and above it the full sentence came back, set not to shrink, and nothing else was allowed to give way. A
breakpoint does not remove the overflow, it moves where it starts, and the width just on the wide side of it is the
tightest place the wide layout ever has to fit. (Design's own words on the fix: a width threshold alone only moves
the problem; the part that may go must be able to truncate, and the bar must fit the window at every width from 1100.)

**Rules**

- **Every breakpoint the code adds or moves is a width to render**, on both sides of it (one pixel under and at it)
  and at the common laptop widths it spans, **1280 and 1366**, as well as the widths the drawing names.
- **A diff reader names each new or moved media query to Design** (and to QA), with its file and line, so it is on
  the list of widths before a sign-off is written. Reading the CSS is the only place the extra width shows; the
  drawing will not say it.
- **A screen with a fixed-size part** (`flex-shrink: 0`, a fixed width, `white-space: nowrap`) **needs a render at the
  narrowest width where that part is shown in full**, not only at the minimum window and the design width.
- **A bar that holds the window's own buttons must always fit the window.** If it does not, the user cannot close the
  app. Check the buttons' positions in the render, not only the text.
- Say which widths a sign-off covers. "Passed at 1440 and 1100" is true and was not enough; it must not read as "passed".

Related: the app's minimum window is 1100 (AGENTS.md, "no phone layout"), so the range to cover is 1100 and up, and
the check for a new query is the band between its two sides and the next drawn width.
