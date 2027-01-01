# v31.0.90 — Table Semantics and Touch Targets

## Change

WP-A11Y-01 Phase 1. Three accessibility changes and one test-harness fix. No data, storage, scoring, settlement, restore or service-worker precache behavior changes. The new cache name `the-dye-ledger-v31.0.90` replaces v31.0.89 on update.

**Table semantics.** Every static and generated `<th>` now carries a `scope`: 211 `scope="col"`, 3 `scope="row"` and 1 `scope="rowgroup"` across `index.html`, `app.js`, `ledger-report/report.js` and `ledger-report/stroke-play.js`. A screen reader reading a score cell can now announce which column and which player it belongs to. The Classic score grid player cell deliberately stays a `<td>`: converting it to `<th scope="row">` would break the Player Mode layout, because `style.css:706` lays out `.player-input-mode-active .score-grid td` as `display:block` and `.score-grid` sizing uses `td:first-child` and `td:nth-child(N)` with `!important` widths across six breakpoint blocks. That is a Phase 2 item, not a mechanical change.

**Dark disabled contrast.** `--color-content-disabled` in dark mode was `#b7c6bd`, the same value as `--color-content-secondary`, so a disabled control was indistinguishable from ordinary secondary text. It is now `#8f9e96`: 4.86:1 against `--color-surface-disabled`, which is the surface disabled buttons actually render on per `app-components.css:28`, and 5.50:1 against `--color-surface-card`. The change is registered in `tests/fixtures/design/dark-color-token-catalog.json`.

**Stat stepper touch area.** `.stat-step-btn` and `.stat-matrix-check` get a 44x44 CSS px touch area from a centred `::after` pseudo-element. `.stat-stepper` holds the visible width at 28-30px through `grid-template-columns`, so the hit area grows and no visible pixel moves. These are the Grind and Enhanced stat entry controls, used one-handed on a course.

**Test harness.** `data:` and `blob:` URLs are not network requests. The recovery-guard fault harness filters them through the new `tests/support/recovery-request-filter.js`, which closes three failures previously treated as intermittent.

## What was looked at and not changed

- The gross-score stepper was reported as having six competing height declarations between 25px and 44px. It does not. Measured at 320, 375, 430 and 1024 CSS px it is already 44x44, because `app-components.css` floors it. **The finding was made by reading `style.css` alone, and `index.html` loads three stylesheets.** No change was made. The audit error is recorded in the evidence folder.
- 60 fixed `height:Npx` declarations on text-bearing elements remain. Converting them to `min-height` is **not** a safe mechanical substitution: the two properties sit in different override chains, and one conversion shrank the stat stepper from 44px to 30px because `height:30px!important` had been silently floored by an `app-components.css` `min-height` all along. Separately, any genuine fix changes pixels by design and `tests/v31.0.56-token-consolidation.browser.test.js` asserts byte-identical screenshots against a frozen v31.0.55 baseline. Re-baselining that contract is a Product Owner decision and a separate work package.
- In light mode `--color-content-disabled` (#53605a, 6.59:1) has *more* contrast than `--color-content-secondary` (#5b6f68, 5.36:1), which inverts the usual convention. Not a conformance problem; left alone for Phase 2.

## Conformance note

WCAG 2.2 AA (SC 2.5.8) requires 24x24 CSS px, not 44x44. 44x44 is SC 2.5.5 (AAA) and Apple HIG. The stat stepper at 28-30px passed AA. The fix is justified on course ergonomics, not on conformance.

## Evidence and limitations

- Prepared on branch `codex/wp-a11y-01-phase1` from main at `b27b002` (v31.0.89 merged). The accessibility change is commit `ebc3eb3`; this release bump is the commit that follows it.
- Release checks on the final code: see the Checks section of the release commit message for the recorded numbers. All checks ran under a network guard that blocked outside requests from Node and Chrome.
- `tests/v31.0.50-saved-group-setups.test.js` — "landing selector loads legacy templates" — fails with a 30s timeout on `#savedGroupSetupLandingSelect`. **It fails on unmodified main as well** and was verified there directly: the same 14 files scored 114 of 115 on main with this as the only failure. It is not caused by this release and is not fixed by it. It needs its own look.
- `wp-lib-01-restored-export-controls` FU9 compares the served page against `git show HEAD:app.js`, so it fails on any uncommitted markup change. It was confirmed passing after `ebc3eb3`.
- The lint baseline is unchanged at 0 errors and 93 warnings. The earlier figure of 179 warnings reported in session notes was wrong; it came from a shell glob pulling in files the lint script does not cover.
- The suite reports 1,768 tests: 1,762 after PR #207 removed the 75 supervisor tests, plus the 6 new acceptance tests.
- No staging, production or physical-device acceptance has been run for this release. **No screen reader has been run against these changes.** `scope` attributes are verified by markup assertion only; VoiceOver traversal, focus landing, maximum Dynamic Type on hardware and outdoor legibility are Phase 2 and are not covered here.
- The narrow AC6 dispositions, the unestablished settlement impact, the open DL-35o AC-R8 and F-6 observations, and the unversioned `recovery-guard.js` loader all carry forward unchanged.
- v31.0.89 still has no post-merge production verification on record.

## Work package evidence

`dye-ledger-evidence/WP-A11Y-01` — Phase 1 plan (sealed, unedited), Amendment 01, S3 fixed-height triage, S3 deferral, and closeout. `manifest.txt` reseals all five.

Two process failures are recorded there rather than left implicit. The audit read one stylesheet of three and asserted a cascade outcome it had not measured, twice. Both were caught by execution, never by reading. For presentation-layer work in this codebase, a computed-style measurement is the only admissible evidence for a cascade finding.
