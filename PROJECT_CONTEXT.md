# The Dye Ledger — PROJECT_CONTEXT.md

January 1, 2027: WP-A11Y-01 Phase 1 v31.0.90, Table Semantics and Touch
Targets, gives every static and generated table header a scope, lifts dark
disabled text off the secondary colour, and gives the stat steppers a 44x44
touch area without moving a visible pixel. Data, storage, scoring, settlement,
restore and precache behavior are unchanged. The Classic score grid player cell
stays a td under OD-A1; converting it would break the Player Mode layout.
F3, the 60 fixed heights, stays open: height to min-height moves a rule between
override chains and one conversion shrank a control from 44px to 30px, and any
genuine fix breaks the v31.0.56 frozen-pixel contract by design. The reported
gross-stepper defect did not exist; the audit had read one stylesheet of three.
Full suite 1,768/1,768 with no skips. Validator PASS, lint 0 errors and the
93-warning baseline, simulation comparison 0 failures with 77/77 live-versus-
mirror exact matches, all seven layout checks passed. Release sanity reported
7 PASS, 1 WARN and 1 FAIL; the FAIL is the branch-name convention only, since
the release was prepared on codex/wp-a11y-01-phase1 rather than a release
branch, to keep the branch name recorded in the sealed evidence accurate.
No screen reader has been run against these changes; VoiceOver traversal,
focus landing and hardware Dynamic Type are Phase 2. Merge and device
acceptance are pending. See BUILD_NOTES_v31.0.90.md.

November 17, 2026: The WP-AUTO-01/02 collaboration supervisor, fake-only and
never used with real agents, is retired. Its 49 files under
scripts/collab-supervisor, tests/collab-* and tests/fixtures/collab-supervisor
are removed from main and preserved at tag archive/wp-auto-02-main; the Stage
2a work is at archive/wp-auto-02-stage2a. The _supervisor folder created by
Stage 1b is left in place, and any restore runs from the archive tag. No app
behavior changes.

November 17, 2026: O-G1 v31.0.89, Recovery Script Versions, versions both
recovery page scripts with the release, reducing the chance that an older
cached script runs beside a newer page without ruling it out. Validation now
requires both versioned sources; the staging test derives the version from
package.json. Data, storage, scoring, settlement, restore and precache behavior
are unchanged. The full suite passed 1,837/1,837 with no skips under a network
guard; lint, simulation comparison, release sanity and all seven layout checks
passed. Merge and device acceptance are pending. See BUILD_NOTES_v31.0.89.md.

November 15, 2026: WP-LIB-01 v31.0.88, Round Recovery, adds verified recovery
file export, isolated restore, and read-only viewing of accepted Ledgers.
The staging builder includes the recovery page. The full suite passed
1,837/1,837 with no skips; layout is NOT_RUN. Staging served the reviewed build.
On an iPhone 15 Pro Max (iOS 26.6.2, staging, synthetic rounds), John reported
passing offline save, Private-tab restore and read-only viewing; screenshots
corroborate part of this. Interrupted restore was not reproducible by hand and
rests on Chromium evidence. C-1 is observation only. Both narrow AC6
dispositions, the unestablished settlement impact, and the open AC-R8 and F-6
observations carry forward. Merge and production verification are pending.
See BUILD_NOTES_v31.0.88.md.

November 9, 2026: WP-STORE-01 v31.0.87, Storage Notice Clarity, separates
device storage estimates from score delivery and host review. The notice reports
main app data, backup and other local data, and removes its saved-rounds shortcut.
Thresholds, recovery, scoring, settlement and stored data behavior are unchanged.
I1 passed 34 targeted tests. Chromium measured one fewer read per refresh path
with identical write counts and keys. See BUILD_NOTES_v31.0.87.md.

November 8, 2026: WP-PRINT-01 v31.0.86, Report Print Fallback, adds trusted-tap
Print feedback and a passive HTML report-file fallback. Home Screen auto-print
is suppressed; accepted-report and unlock safeguards remain intact. A missing
afterprint no longer locks the next Print tap. Report fonts are bounded to the
local fonts folder; the export has its own strict security policy and uses fresh
download URLs. No scoring, settlement, historical record or storage-schema change.
Group 1 passed 16 print tests, 19 corrected legacy checks and 194 targeted
regressions (overlapping coverage), including a real Chrome download after actual
back-forward restoration. S3 passed 210/210; full suite 1,749/1,749 with no skips;
lint 0 errors/88 warnings; layout 7/7; release sanity 8 PASS/1 dirty-tree WARN;
simulation 77/77 exact, 57 warnings/1 pre-existing suspicious outcome; simulation
tests 4/4; stress 50/50, policy 1. Gates ran once without retries. All 19 generated
report artifacts were retained and restored to exact pre-gate bytes; no reports/
changes remain. Census retains only previously reviewed D1-A/D2 behavior; no new
persistence exception is accepted. HTML export is not PDF. Worker behavior is
unchanged apart from release identity.
Owner-attested iPhone results (iPhone 15 Pro Max, iOS 26.6.2, staging, synthetic
rounds; no artifacts retained): Home Screen direct Print opened native printing
only after a tap, produced a readable PDF that a recipient confirmed, and worked
again after reopening the accepted Ledger. Safari direct printing FAILED and is
not fixed; Safari's HTML fallback opened readably and printed to a readable PDF
with matching scores and settlement. Return preserved scores, settlement and Story
in both modes. Home Screen HTML fallback NOT_RUN; objective MET via Home Screen
direct printing; D9 not triggered; the reporter's Safari response is pending.
John accepted these limitations and authorized the merge. Independently verified:
staging served the reviewed build; PR #198 merged as abcb5a5 (tree equal to the
reviewed 5d11dbb) and GitHub Pages run 42525483809 succeeded.
See BUILD_NOTES_v31.0.86.md for final validation evidence and limitations.

November 8, 2026: WP-OFFLINE-01 v31.0.85, Offline Page Caching, separates app
and Ledger offline navigation while other pages retain honest browser failures.
Browser AC6 for a–d and f is accepted under John’s D1-A blank-draft exception
(six generated fields only). Upgrade AC6 is accepted under D2 Option A for the
reviewed synthetic no-games match only: the ordinary pre-update save changed
auto to stroke_net with unchanged resolved competition; settlement impact is
not established, and no coded exception was added. The old cache was contaminated
by observer/Ledger navigation and healed online before activation. The app’s own
update path removed the old cache, then offline app and Ledger reopening passed.

S6: full suite 1,733/1,733, lint 0 errors/88 warnings, validate PASS, layout 7/7,
release sanity 8 PASS/1 dirty-tree WARN/0 FAIL, simulation 77/77 exact with
64 warnings and 1 pre-existing suspicious outcome, simulation tests 4/4, stress
50/50, whitespace PASS. The initial S4 174/177 fixture failure is retained; S4b
passed 4/4 and 177/177 after copying untracked current icons without staging them.
Under Option R, all 19 gate-generated artifacts were restored to their exact
pre-gate bytes; before/after evidence is retained. Physical iPhone acceptance
is NOT_RUN. See BUILD_NOTES_v31.0.85.md for the precise scope and limitations.

Backlog: meaningful setup-draft overwrite remains UNVERIFIED; render-time
featuredCompetition normalization and misleading update messages were observed
existing behavior, with broader effects unverified; a possible second update
prompt is UNVERIFIED. None was fixed as part of this package.

November 7, 2026: WP-SM-01 physical two-phone acceptance of v31.0.84 is
PASS (owner-attested), accepted by John with documented limitations. Round
DYE-276167 used iPhone 15 Pro Max / iPhone 15 Pro, iOS 26.6.2, Safari tabs.
Owner confirmed offline pending persistence, assigned-device/host takeover
reconciliation, 18-hole zero-pending Confirmed parity and matching totals, remote
exit, Ledger settlement and freeze persistence. Screenshots establish early-round
parity/assignments only; final outcomes are owner-attested. Home Screen mode and
AI-service success remain NOT_RUN; AI failed and facts-only fallback succeeded.
Netlify staging stays up under approved HX-2. Badge overlap of non-required Share
Code and script-check timing inside the stated round window were accepted.
The separate offline page-caching concern and AI failure cause remain open.
This supersedes the historical physical-phone NOT_RUN below for this scope, not
the broader staging/server matrix. See docs/audits/v31.0.84-physical-two-phone-acceptance.md.
Reviewed staging-host tooling adds -Netlify with -BuildOnly to
scripts/start-staging-preview.ps1, producing an isolated, staging-only upload
folder with the STAGING manifest label, noindex/robots protections and SHA-256
file list; tests/shared-match-netlify-build.test.js covers build safeguards.
No app runtime, release identity or SQL change.

October 30 v31.0.84 Assigned Device Reconciliation implements the approved client
fix for both canonical ownership and explicit host-authority gates. Pending cells,
paired writes, newer local intent, unreadable queue protection and frozen records
remain protected. Acceptance also reproduced/fixed untouched old DOM scores being
requeued on navigation; fresh input markers cover team and individual forms.
Actual retained DYE-682947 direct-table acceptance queued/drained 72 host takeover
writes; both assigned devices confirmed parity, remote navigation did not replay
old scores. Round completed, remote returned to Match, facts-only Story saved and
seven-page Ledger accepted/frozen. AI service unavailable; not an AI-service pass.
Physical two-phone acceptance NOT_RUN: owner confirmed no accessible staging URL.
No SQL/production execution; broader matrix paused pending termination-rule review.
See docs/audits/v31.0.84-assigned-device-reconciliation.md and BUILD_NOTES_v31.0.84.md.
This supersedes the earlier unfixed-blocker status below; historical evidence kept.
Final full suite 1,595/1,595, stress50/50, lint0 errors/88 warnings, validate,
simulation comparison77/77 and simulation tests4/4 pass. Targeted release sanity
flags the current staging branch name; no branch renamed and no commit created.

October 30 controlled staging verification on committed v31.0.83 / 733723c found
a new blocker: host takeover cloud scores do not reconcile on the assigned remote
device even with no pending writes. T3/T4 remain old; T1/T2 update. Reproduced after
removing test instrumentation/reloading and in both transport models. The guard
unconditionally excludes locally assigned players before timestamp/authority
resolution. No runtime fix approved/applied. See docs/audits/v31.0.83-controlled-staging-delivery.md
for the concrete proposed reconciliation fix and stop-at-failure gate.
Actual hosted PASS: four lost-ack immutable receipt replays, reload/backoff queue
retention, assignment-denial/recovery, real 401→one refresh→same-payload retry,
member private match-ID-only notifications, anonymous denial, 72 writes in paired
64+8 batches. 144/576, failed-refresh/outsider/closure-race/phone gates remain open.
Guarded optional preview fault panel and 36 passing tooling tests prepared; no app
version, SQL or production changes. All faults cancelled, original assignments
restored, plain app tabs retained with the divergent synthetic round for retest.
Normal preview rebuilt without injection. Accepted prior round/report unchanged.

October 29 approved v31.0.83 Shared Score Snapshot Reliability implemented on the
existing staging-verification branch, from clean a06bd02. A controlled live-engine
reproduction proved direct→RPC transition could acknowledge stale zero-score rows
for a newly entered 7/7 partner pair. This matches, but does not establish the cause
of, the earlier T4 gap. Every new queue operation now captures intent; legacy entries
upgrade from current canonical saved facts after receipt/session checks, while
existing captured retries remain immutable. Direct uploads still use current rows.
13 focused tests pass; final delivery/handoff rerun 47/47. Full suite 1564/1564,
stress 50/50, seven layout checks, validation and simulations pass; lint zero errors
and 88 existing warnings. Explicit release sanity flags only the current staging
branch name. See BUILD_NOTES_v31.0.83.md for results and limits.
Both retained staging tabs updated normally, kept DYE-682947 and its first two holes,
then saved hole 3 (gross 4/5/6/7) through their assigned scorers: operation receipts,
zero pending, both cards confirmed parity, scores survived reload. Accepted prior
Ledger still retained. No SQL, production deployment or settlement-engine change.
Previously missing cloud scores still use reviewed resend; no silent repair added.

October 29 staging RPC Restore executed and structurally verified on v31.0.82;
both real browser tabs resumed Operation receipts. DYE-682947 hole-2 takeover/
remote correction reached host, but two T4 cells needed the existing reviewed
resend flow before both cards confirmed parity (pending 0). Cause unestablished;
retain evidence, investigate and do not claim uninterrupted reliability. Original
accepted DYE-119214 unchanged by agent. Next operator run combines restored full
closure checks, known-payload replay and frozen-round audit. See latest section
of docs/audits/v31.0.81-staging-rpc-live-rehearsal.md. Production untouched.
This supersedes older 'staging remains rolled back' status below.

October 29 approved v31.0.82 Host Takeover Handoff implemented. Active takeover
flags retire only on canonical cloud reconciliation with no pending partner writes,
readable queue and equal authorized non-stale server pair; history retained. Frozen
rounds excluded. Retained staging DYE-682947 recovered host T3 6→8, zero conflicts,
confirmed parity, no score re-entry, persists after reload. Full suite 1551/1551,
stress 50/50, layout/validate/lint/simulations pass. Targeted release sanity still
flags current codex branch instead of release/v31.0.82; branch unchanged.
See BUILD_NOTES_v31.0.82.md for exact counts/limits. Production unchanged;
staging RPC remains rolled back and Restore/service/phone gates remain pending.
User's prior uncommitted staging scripts and audit notes preserved. Do not run old
historical-payload reconstruction test; use known-payload-replay-checks.sql.

October 26 staging publication correction applied and audited; DYE-119214 completed
18/18 through host/remote UI with operation receipts, zero pending and confirmed
parity. Remote exited on host completion; seven-page Ledger accepted after saving
verified facts-only Story. Settlement matches earlier direct-upload baseline.
See docs/audits/v31.0.81-staging-rpc-live-rehearsal.md for evidence and remaining
gates. AI Story unavailable; private Realtime, failure/authority/batch/closure
matrices and hosted rollback/restore remain unverified. Production unchanged.
This supersedes the earlier publication-blocked/pending-application notes below.

**Version:** 1.0  
**Status:** Living Document  
**Purpose:** Single starting context for Claude, Codex, and future developers; ChatGPT may be an optional adviser.

October 25 publication correction approved and prepared, not yet applied to staging.
See proposal staging/PUBLICATION_FIX.md and runner -Action PublicationFix. Actual
old publication body reproduces shared_revision 23502; local combined SQL checks
90/90 and refusal checks 3/3 pass, runner/preflight 22/22 pass. Existing active and
closed records, nonempty receipts, scores, ACLs and delivery functions preserved.
No prerequisite commit needed. No app-runtime change; production unapproved.

October 25 staging RPC installed by operator and structurally verified from CSVs.
Live fresh-round publication now fails 23502: existing publish_shared_match_owner
inserts a whole matches composite, explicitly nulling newly required shared_revision
instead of using its default. Earlier local fixtures missed this compatibility path.
No correction applied; review docs/audits/v31.0.81-staging-rpc-install-review.md
before continuing. RPC rollback alone retains the added columns. Production
unchanged, baseline accepted round preserved, new synthetic test round local only.

October 25 staging RPC rehearsal authorized after v31.0.81 commit abe5799.
Staging-only one-phase runner and RPC_REHEARSAL.md prepared under the reviewed
proposal's staging folder. Preparation/refusal tests 21/21 pass; no database
connection or SQL execution yet. Operator must enter the staging database password
locally. Production remains separately unapproved. App/runtime unchanged.

October 25 approved v31.0.81 fix: Ledger report metadata now carries the effective
RoundRecord status. Final/provisional regression checks pass. The existing saved
staging host round reopened with its saved Story and unchanged printed report,
accepted successfully, and retained Ledger finalized after app reload. No scores
re-entered, no runtime settlement change, no production SQL. Full gate results:
see BUILD_NOTES_v31.0.81.md. Earlier acceptance-blocked notes are superseded.

October 25 full-round staging finding: direct-upload scoring completed 18/18 across
two origins; nine-hole reload recovery and automatic remote exit passed. Saved
facts-only Story opened a seven-page Ledger with independently reconciled settlement.
Acceptance is blocked: report.meta omits status while report UI requires 'final'.
No runtime fix applied; see staging/RESULTS.md for evidence and remaining gates.

October 25 staging delivery progress: same-account host/remote loopback instances
successfully joined, synchronized foursome assignments and delivered first-hole
team scores both ways using direct upload. Both Quick Scoreboards agree on team
net totals 4/4/5/6 and foursome totals 4/5. See staging/RESULTS.md for boundaries:
failure recovery, full-round finalization, RPC/rollback and physical-phone tests
remain unverified. Production unchanged.

October 24 staging verification preparation: current client remains v31.0.80
(2519e0e). Separate staging project confirmed as darbakmabpbkikisadop. See
supabase/proposals/shared-score-rpc-v31.0.77/staging/README.md for catalog-first
verification and guarded API preflight. No server SQL executed; production approval
remains separate. The October 24 staging catalog is now retained and compared:
no public application objects are present. A reviewed schema-only deployed
application baseline is required before RPC testing; see staging/BASELINE_REVIEW.md.
October 25: production public-schema export received; guarded staging baseline
package prepared and locally rehearsed with exact application catalog/ACL matches.
See staging/BASELINE_PACKAGE.md. No Supabase SQL executed; provider-setting
comparison and post-install staging audit precede the RPC upgrade.
First user staging attempt failed before COMMIT on residual provider-function
GRANTs. Those are removed; local absent/present-helper tests verify rollback and
provider ACL preservation. Corrected staging retry and its catalog audit remain
pending; no successful remote baseline installation has been confirmed.
Superseding update: October 25 query (16) confirms the corrected staging baseline
installed successfully and matches all audited application metadata and grants.
Evidence: docs/audits/v31.0.80-staging-installed-comparison.json. Do not reinstall.
Provider-settings comparison in both projects is next; RPC remains absent and
real-client delivery/service verification is pending. Production was not changed.
Supplied provider settings match schema/default permissions; production alone has
the automatic-RLS function/event trigger. A staging-only exact-copy package is
prepared and locally tested; see staging/AUTO_RLS_REVIEW.md. No assistant remote
execution. Staging alignment and verification precede the RPC rehearsal.
Query (18) now confirms staging automatic-RLS and schema/default settings match
production. No more baseline/settings installs. Next: real staging API/Auth/direct
delivery baseline; staging publishable key is not yet configured. RPC remains
uninstalled and production execution remains separately gated.
Live staging anonymous API preflight now passes Auth reachability, expected
anonymous match-table denial and missing-RPC observation. Evidence:
docs/audits/v31.0.80-staging-api-preflight.json. Email sign-in enabled/confirmation
required; guest sign-in disabled. Existing staged example.test users cannot receive
email codes; ordinary signed-in testing is pending a reachable test email/account.
User has created a staging account. Isolated local preview prepared at
http://127.0.0.1:5087/staging-sign-in.html, using preview-only password login and
unchanged runtime app sources. See staging/LOCAL_PREVIEW.md. Launcher:
scripts/start-staging-preview.ps1. Local isolation/asset/browser-mock checks pass;
actual user sign-in and score delivery remain pending. No emails were sent.
Preview helper login initially used the wrong Auth storage key; main Account UI
remained signed out. Corrected helper now derives the app's exported key; isolated
mocked handoff/reload checks pass. User must re-enter staging credentials once;
actual signed-in scoring tests have not yet run. Production Auth code unchanged.
User now confirmed staging signed-in identity. Synthetic course/eight players and
four teams prepared through actual UI; Shared Match host publication succeeded
with Direct upload and empty-card parity confirmed. The active test is Staging
Sync Test. Second local preview on port 5088 is open for same-account remote login;
its private credentials are user-entered. Pending: remote join, Calcutta picks,
foursome assignments and score delivery. These are local browser instances, not
physical phone acceptance; RPC remains absent.

Review-only completion extension: owner approved common RPC/direct P7701 closure protection, identical-value no-ops, durable client preservation under remoteCompletionPending and mandatory client-before-server rollout. See supabase/proposals/shared-score-rpc-v31.0.77/README.md. The reviewed client patch is now implemented for v31.0.78 release preparation; production SQL remains unapproved.

## 1. Project Identity

The Dye Ledger is an iPhone-first, offline-first Progressive Web App for golf scoring, wagering, statistics, AI-generated storytelling, and long-term golf memories.

Mission:

> The fastest way to score a round today — and the best place to remember your golf life years from now.

Primary pillars:

1. Effortless Scoring
2. Competition
3. Player Improvement
4. Memories & Storytelling

Guiding principles:

- Tell the story.
- Maximize Return on Effort.
- Remember for the golfer.
- Keep scoring fast, simple, and reliable.
- Preserve user data.
- Prefer additive changes.

Current review work: **Shared score RPC proposal** on codex/shared-score-rpc-rollout-review, from committed v31.0.77 (91eac02), clean start. Review-only SQL is under supabase/proposals/shared-score-rpc-v31.0.77/, outside migration discovery. Corrected digest/record calls and non-destructive rollback/restore were rehearsed in disposable local PostgreSQL; Supabase staging/API/cache acceptance is still pending. The old RPC's completed-write gap now has an owner-approved review-only common guard, monotonic closure latch and tested client patch; no production SQL was applied. The reviewed client patch is promoted into v31.0.78; staging and production rollout remain separate. See the proposal README and docs/architecture/CONSTITUTIONAL_REVIEW_SHARED_RPC_PROPOSAL.md.

Current development release: **v31.0.80 — Team Names and Keyboard Persistence** on codex/v31.0.80-team-names-and-keyboard, from bab4802. Owner reported successful two-phone .79 acceptance with naming/keyboard exceptions on October 24. Approved focused UI fixes: host labels refresh through existing shared metadata, compact Play names, stable team-name inputs, deferred disruptive renders while typing and reuse of unchanged Account forms on token refresh. No scoring, settlement, frozen-record, identity or SQL changes. See BUILD_NOTES_v31.0.80.md.

Previous development release: **v31.0.79 — Preserved Score Resolution** on codex/v31.0.79-preserved-score-resolution, from ec9f966. Approved narrowed client-only scope: on-device review, Already reflected/Discard with reasons, IndexedDB audit before cleanup, separate frozen-record parity and proactive storage pressure. No Accept, amendments, financial changes or SQL. The amendment design is parked in docs/PARKED_ROUND_AMENDMENTS_PROPOSAL.md. The production catalog finding has a prominent summary at docs/DEPLOYED_SCHEMA_OPERATIONAL_STATUS.md. See BUILD_NOTES_v31.0.79.md.

Previous development release: **v31.0.78 — Closed-Round Score Preservation** on codex/v31.0.78-closed-round-score-preservation, from clean 3e5a7a0. Implements the approved client review patch: RPC/direct closed-round outcomes preserve unacknowledged operations durably before draining, report complete-with-exceptions, survive reload and retain read-only scoring, visible unsaved fields and honest parity. No scoring, settlement, frozen evidence or database changes. All participating devices must install this client before separately approved server completion protection. See BUILD_NOTES_v31.0.78.md and docs/architecture/CONSTITUTIONAL_REVIEW_v31.0.78.md.

Previous development release: **v31.0.77 — Shared Match Delivery Reliability** on codex/v31.0.77-shared-match-delivery, from committed .76 (1c6968e). Revised Phase 1 preserves direct uploads while making their weaker guarantees visible; durable non-terminal retry, session readiness, honest per-device status and non-truncating outbox retention are server-independent. RPC batching/immutable payloads are retained as a separately tested repository contract, not claimed deployed. Production catalog audit is complete: 10 cumulative migration effects present, 1 partial (.75A), 2 absent (July RoundRecord security and August score reliability). RPC deployment remains blocked by confirmed digest/broadcast compatibility defects; existing broad score RLS and identity-table over-grants are documented for separate review. No production changes or Phase 2 work. See BUILD_NOTES_v31.0.77.md and docs/DEPLOYED_SCHEMA_AUDIT_v31.0.77.md.

Previous development release: **v31.0.76 — Shared Round Ledger Recovery** on codex/v31.0.76-frozen-ledger-preview, from committed .75 (49f826f). John's current host has 24 local scored entries absent remotely despite an empty queue. Add explicit host review/resend through the durable paired-write path; preserve scores and generated Story, then use existing parity-gated completion. All-host takeover after Start no longer triggers the two-device setup warning; fresh starts retain the original requirement. Matching completed frozen reports open without another cloud wait. Host-only game removal under Play → Round rules uses existing policy-3 enabled flags; removed games contribute no buy-ins/payouts, remaining settlement rules and scores stay unchanged. No storage schema, identity/SQL or frozen-record changes. See BUILD_NOTES_v31.0.76.md.

Previous development release:  **v31.0.75 — Flamtana Hole Tees** on codex/v31.0.75-flamtana-hole-tees, from committed .74 (e828bfe). Flamtana Play team rows show each hole's specific source tee from the round snapshot rather than the overall combo setting. Display only; scoring, settlement, saving and course snapshots are unchanged. See BUILD_NOTES_v31.0.75.md.

Previous development release:  **v31.0.74 — Flamtana Event Options** on codex/v31.0.74-flamtana-event-options, from committed .73 (931b79a). John approved five independent competition choices, The Big Game naming, first/second pool percentages and split ties. New rounds use policy 3; older rounds and frozen history retain their original rules. Calcutta's existing rules remain, with a $120 default pool. Both phones need the update. See BUILD_NOTES_v31.0.74.md.

Previous development release:  **v31.0.73 — Shared Match Sign-In Recovery** on codex/v31.0.73-shared-sign-in-recovery, from committed .72 (cd145a1). John requested actionable sign-in guidance after confirming reauthentication resolved the finish loop. The host gets a clear Account & Security path, local scores/outbox are retained, access-denied errors are distinguished, and confirmation stays unknown until access returns. Uses existing server account/owner rules; no identity, SQL, scoring or frozen-record changes. See BUILD_NOTES_v31.0.73.md. Other event-freeze restrictions remain.

Previous development release: **v31.0.72 — Flamtana Story and Round Finish** on codex/v31.0.72-flamtana-round-finish, from committed .71 (e850c1b). John approved verified AI team stories, reliable Save Story to Ledger preview, display-only wager projections and safe remote return to Match after host completion. Final amounts/evidence remain unchanged. Both phones need .72 for the completion handoff; no server deployment or database migration is required. See BUILD_NOTES_v31.0.72.md and the event runbook. Other freeze restrictions remain.

Previous development release: **v31.0.71 — Flamtana Play Readability** on codex/v31.0.71-flamtana-play-readability, from committed .70 (8508b2b). John authorized showing team tees instead of Team Index/Course HCP in Flamtana Play and moving the net/wager explanation into collapsed Round rules. Scoring, saving, settlement and shared sync are unchanged. See BUILD_NOTES_v31.0.71.md. Other event-freeze restrictions remain in effect.

Previous development release: **v31.0.70 — Flamtana Off-Low and Shared Scoring** on codex/v31.0.70-flamtana-scoring-and-sync, from committed .69 (98a5a67; application .68). John explicitly authorized changes during the freeze: new Flamtana rounds alone use net strokes off the lowest Course Handicap of all four teams (saved policy 2); existing unfinished rounds retain policy 1 and frozen results remain unchanged. Correct same-account score attribution and untouched host-row override behavior, route setup warnings accurately, align handicap previews and add Play Scoreboard standings for all four wagers. Both phones must use .70 for new off-low rounds. See BUILD_NOTES_v31.0.70.md and docs/FLAMTANA_EVENT_RUNBOOK.md. All other roadmap, archive and simulation-mirror work remains deferred until after October 16.

Previous release: **v31.0.59 — Play Screen Refinement**, merged in PR #156. Round rules follows scoring/save guidance; Classic has grouped navigation, readable hole facts, direct Scoreboard access and separate save/backup status. Scoring, saving, records and shared matches were unchanged. See `BUILD_NOTES_v31.0.59.md`. All eight manual iPhone acceptance checks for v31.0.58 passed, as confirmed by the Product Owner. Physical v31.0.59 and four-device Shared Match acceptance remain separate. Preferences/setup density resumes after the Flamtana sequence.

## 2. Development Roles

**John — Product Owner**
- Sets product direction and approves work packages and scope.
- Makes owner decisions under [workflow §16](docs/03_CODEX_WORKFLOW.md#16-actions-requiring-product-owner-approval).
- Tests and accepts releases and explicitly accepts remaining risk.

**Claude — Planner and Independent Reviewer**
- Drafts work packages and acceptance criteria.
- Reviews Codex's implementation plans, implementations and evidence independently.
- Reports findings and escalates scope or permission changes.

**Codex — Implementer and Tester**
- Inspects the repository and produces implementation plans.
- Implements approved scope, tests and self-reviews.
- Reports risks, assumptions, evidence and manual acceptance limits.

**ChatGPT — Optional Adviser**
- May provide advice; owns no planning, review or approval gate.

**GitHub Desktop**
- Tool for local Git review, commits, branches and push/pull/fetch, subject to workflow §16.

**GitHub.com**
- Tool for pull requests, merges, Actions and Pages deployment, subject to workflow §16.

See [the shared handoff protocol](docs/07_CLAUDE_CODEX_HANDOFF.md).

## 3. Branching Rules

Production branch:

```text
main
```

Release branches:

```text
release/vXX.X.XX
```

Rules:
- Never develop directly on `main`.
- Start each release branch from updated `main`.
- One release = one branch.
- One release = one Codex chat.
- One release = one Pull Request.
- Do not continue normal work on a release branch after it has merged.
- Once deployed, a version is frozen. Later code changes get a new version.

## 4. Standard Release Process

1. Discuss feature/bug with Claude.
2. Assign scope and version.
3. Switch GitHub Desktop to `main`.
4. Fetch and pull latest `main`.
5. Create release branch.
6. Open new Codex chat.
7. Confirm repo path, branch, key files, docs.
8. Ask Codex for implementation plan before edits.
9. Review plan with Claude.
10. Claude accepts the plan (John has approved the work package).
11. Codex implements.
12. Codex checks and self-reviews.
13. Review summary with Claude.
14. Review diffs in GitHub Desktop.
15. Commit.
16. Push branch.
17. Create PR.
18. Merge to `main`.
19. Wait for GitHub Actions.
20. Validate production.

## 5. Codex Workflow

Codex should always begin by reading this file and relevant docs.

Before edits, Codex must provide:
- files expected to change
- implementation approach
- risks
- assumptions
- data model impacts
- persistence impacts
- backward compatibility considerations
- testing plan

After implementation, Codex must provide:
- changed files
- implementation summary
- checks run
- self-review findings
- unresolved issues
- manual test checklist
- git status/diff summary

Follow [Actions Requiring Product Owner Approval](docs/03_CODEX_WORKFLOW.md#16-actions-requiring-product-owner-approval).

## 6. Product Guardrails

Always preserve:
- iPhone-first UX
- offline-first operation
- local-first architecture
- saved match compatibility
- template compatibility
- Supabase Course Library behavior
- responsive desktop support
- minimal scoring friction
- accurate settlements
- clear reports
- Recent App Errors empty during normal workflows

Prefer:
- small focused releases
- additive changes
- render-layer fixes before data mutation
- existing pathways over duplicate pathways
- graceful failure states

Avoid:
- unrelated refactoring
- overcomplicated UI
- hidden behavior changes
- scoring/settlement changes without testing

## 7. Current Status

Current development: **v31.0.47 — Approved Course Revision**, on `codex/v31.0.47-course-revision`. Adds an explicit maintainer-only return-to-Draft action and protected server function. Server deployment and live acceptance are pending; v31.0.46 remains the production baseline. See `BUILD_NOTES_v31.0.47.md` for ownership, catalog visibility, and deployment details.

Production baseline when this file was created:

```text
v30.3.42
```

Recent releases:
- v30.3.41 — Effortless Scoring Polish
- v30.3.42 — Duplicate Course Dropdown Fix and initial documentation work

Current release implementation (updated August 27, 2026):

```text
v31.0.09 — Release Assurance & Offline Ledger Reliability
```

## 8. Near-Term Roadmap

Updated October 10, 2026: the [Visual and Usability Development Roadmap](docs/VISUAL_DEVELOPMENT_ROADMAP.md) is the current visual-program sequence. v31.0.58 delivers narrow Player Mode score labels, Play consistency, SVG tab icons, compact top navigation and Insights presentation in development. v31.0.59 Play Screen Refinement is merged. The approved Flamtana .60/.61/.62 sequence takes priority over all further roadmap work; afterward resume Preferences/setup density, consolidated Results status and consistent overlays, then separately scoped useful Insights and actionable empty states. Bottom navigation remains deferred. v31.0.58 manual iPhone acceptance passed; v31.0.59 iPhone and four-device Shared Match acceptance remain open; roadmap inclusion is not deployment. Later release numbers are assigned during planning.

The approved Games Development Roadmap also includes input/visual refinements: clearer game selection, simpler settings, contextual hole inputs, compact active-game navigation, visible skins/carry details, shared rules examples, and balance drill-ins. Integrate these with related game releases, preserve existing specialty headers, and validate small-iPhone usability before acceptance.

Approved October 3, 2026: [Games Development Roadmap](docs/GAMES_DEVELOPMENT_ROADMAP.md) extends this sequence with four-device acceptance, reusable group setups/shared rules, wager explanations, Dots/Trash, house-rule and Wolf flexibility, and later Trip/Event and selected-format expansion. Preserve existing release commitments; assign versions during release planning. Payment tracking is excluded; calculated game results and recommended settlements remain in scope.

1. v30.3.78 — Scores, Summary Usability & Player Insights (deployed)
2. v30.3.79 — Shared Match Summary Optimization, Expanded Round Analytics, and clear Scores/Quick Scoreboard roles (deployed)
3. v30.3.80 — Match Setup Navigation & Readiness Redesign (deployed)
   - Hub-and-spoke setup overview
   - Course & Round
     - Recent, favorite, nearby, and search-ready course discovery
     - Contextual, golfer-initiated location permission; never required for setup
   - Players
   - Games & Stat Tracking
   - Scoring Control
   - Advanced Options seeded from Preferences
4. v30.3.81 — Competition Rules Contract & Handicap Audit (deployed)
   - Versioned Game Rules Catalog
   - WHS calculation precision and game-specific allowances
   - Explicit Skins carryover and wager contracts
   - Nassau Gross/Net presentation and Match Play finality wording
   - Quiet Match overview using destination status badges without a duplicate readiness checklist
5. v30.3.82 — Match-Derived Product Experience System (completed)
   - Treat the v30.3.80 Match experience as the reference for Scores, Library, and More
   - Standardize tab identity cards, quiet overview pages, destination cards, focused drill-ins, left-aligned destination headers, return behavior, status language, spacing, disclosures, and primary-action hierarchy
   - Preserve each tab's distinct job; Play and Insights remain unchanged in this release
6. v30.3.83 — Play Focus, Reliable App Updates & Approach Performance (completed)
   - Make hole navigation the first actionable Play control and move compact Round Progress below Add Memory
   - Preserve current-hole facts, scoring, games, Save Hole, Shared Match, and the complete Quick Scoreboard without calculation or behavior changes
   - Replace broad active-round update blocking with visible-unsaved-entry and in-flight-operation safety checks
   - Save local state before activation and show explicit checking, ready, installing, paused, current-version, and successful-update states
7. v30.3.84 — AI Recap Governance & Content Reliability (completed)
   - Recover the deployed `round-recap` Supabase Edge Function source into version control and inventory the live function without changing production
   - Establish one authoritative, versioned content specification covering tone, structure, fact precedence, Featured Competition, Memories, notes, weather, incomplete rounds, provisional money, privacy, sensitive content, and unsupported inference
   - Make deterministic Round facts binding when user notes or generated prose conflict; keep AI storytelling subordinate to scoring, game results, and settlement
   - Define concise output limits, supported section omission, draft/edit/accept behavior, attribution, and post-freeze Amendment Session boundaries
   - Add deterministic contradiction checks and canned acceptance fixtures for normal, incomplete, no-notes, weather-heavy, dramatic, one-sided, Shared Match, stats-heavy, social, and sensitive-content rounds
   - Validate any server change only in an explicitly configured non-production environment; deployment requires separate Product Owner approval
8. v30.3.85 — Round Completion & Story Reliability (completed)
   - Explicit stat review before automatic finish
   - Editable active-round Memories with stable attribution
   - Clear post-round AI Recap generation and review
   - Match Summary lifecycle and print reliability follow-up
   - Versioned two-team Nassau Best N scoring for one to six players per team, including unequal rosters and incomplete-hole protection
   - Game-specific Nassau allowance recommendations/customization, inherited Press policy, and fail-closed Shared Match compatibility
   - Explicit Course Net versus Match Net scorecards, including signed plus-handicap Course Net allocation
9. v30.3.86 — Scoring Integrity & Audit Remediation (in development)
   - Route every Nassau result through the authoritative saved Best N policy
   - Apply and round each Game Handicap before allocating relative strokes
   - Preserve completed-round Memories pending Amendment Sessions and keep Shared Match Memories append-only pending conflict-safe revision sync
   - Redact private diagnostics, repair structural HTML, and strengthen release coverage
   - Define unequal-team Nassau stakes as per losing player, divided equally among winning players
10. Insights Foundation
   - Versioned filter/result contracts, local legacy adapter, eligibility rules, and data-coverage audit
   - Question-first, deterministic, offline analytics before AI coaching
11. v30.3.92 — Beta Account Activation (in development)
   - Preserve six-digit email OTP, session restoration, sign-out, and optional local scoring
   - Require explicit first-time creation of the Account holder’s own permanent Golfer Identity
   - Never identify or merge a golfer by name, nickname, email, phone, GHIN, or Device
   - Keep all historical local player/Round linking and cloud upload deferred
   - Keep the tracked production-associated Account gate disabled until separate schema and activation approval
12. Cloud Security & Ownership Activation
13. Library & Courses Navigation
   - Canonical course coordinates, provenance, correction, and catalog-backed nearby lookup
   - On-device nearby sorting for saved courses when trustworthy coordinates are available
   - Apply the shared design system to Rounds, Golfers, Courses, Match Templates, and Memories after ownership/catalog boundaries are ready
11. Scores Experience Synthesis
   - Apply the shared design system to Round Status, Scorecards, Games & Results, Statistics, and Notes & Memories
   - Preserve authoritative scoring, settlement, completed-round history, and the established Quick Scoreboard/Match Summary boundaries
12. Insights Experience Synthesis
   - Organize insights around golfer questions: My Game, Scoring Trends, Hole Performance, Games & Competition, and Round Comparisons
   - Continue deriving analytics from authoritative Round facts rather than duplicating history
13. Stand-Alone Play Mode UX, Shared Match Language, Accessibility & Production Hardening
   - Keep Play distinct as the current-hole scoring instrument
   - Evaluate compact active-play chrome, mobile scoring rows, progressive game detail, explicit completion feedback, and one authoritative save/advance action
14. Amendment Sessions
15. Local-First Memory Photo Attachments
   - Add optional Camera or Photo Library capture to Add Memory with preview, replace, and remove actions
   - Resize and compress on device, preserve orientation, and strip unnecessary metadata including GPS by default
   - Store versioned media in IndexedDB under stable Memory and Round identifiers; never put image data in localStorage
   - Preserve local-only/offline use and all existing Memories, rounds, scoring, Shared Match, and RoundRecords
   - Defer cloud upload/sharing, collaborative galleries, moderation, AI image analysis, and broader privacy UI to separately authorized work
15. Foundational Games Expansion
   - Wolf
   - Sixes / Round Robin
   - Best Ball
16. Event Edition Foundation

UX work follows a progressive-disclosure program rather than a whole-app rewrite. Each release simplifies one complete workflow while preserving local-first storage, scoring truth, Shared Match authority, and backward compatibility. See `docs/UX_PRODUCT_STRATEGY.md`.

## 9. Foundational Games

Audit and harden:
- Match Play
- Nassau
- Gross Skins
- Net Skins
- 9-Point

Add before Event Edition:
- Wolf — implemented in v31.0.42, with follow-up presentation work through v31.0.46; expand group sizes later.
- Sixes / Round Robin — implemented in v31.0.40.
- Best Ball — existing team best-ball functionality is the foundation; additional variants follow separate scope review.

Stableford can be developed later and should not delay the core wagering/group-game library.

Future:
- Press Engine extensions — build on existing manual and threshold-prompted presses.
- Junk Games Framework — configurable Dots/Trash, preserving SSP.
- See the approved Games Development Roadmap for phases, dependencies, and acceptance targets.

## 10. Documentation Strategy

Maintain practical documentation alongside code.

Important docs:
- `docs/01_Development_Playbook.md`
- `docs/02_Release_Workflow.md`
- `PROJECT_CONTEXT.md`
- future Codex workflow guide
- future roadmap document
- future architecture guide

Focus now on practical owner/operator documentation, not overbuilt public-company documentation.

## 11. Release Notes Rules

Each release includes:

```text
BUILD_NOTES_vXX.X.XX.md
```

Build notes should cover only the current release. Historical build notes may remain in Git, but release artifacts should include only current release notes.

## 12. Versioning Rules

Before production:
- release branch may receive multiple fixes
- version remains the same

After production:
- version is frozen
- later code changes require a new version

## 13. Weather Context Direction

Weather context should:
- capture only after match creation/start
- use normal browser geolocation permission behavior
- be non-blocking
- fail gracefully
- not populate Recent App Errors for expected failures
- round stored coordinates to reduce precision
- use a no-secret API such as Open-Meteo if appropriate
- store weather with the match/round, not templates
- feed AI Round Recap naturally, not as a forced paragraph

Expected handled failure states:
- permission denied
- offline
- geolocation unavailable
- timeout
- API unavailable
- malformed response

## 14. Long-Term Vision

The Dye Ledger becomes three products in one:

**During the Round**  
Fastest, easiest scoring app.

**After the Round**  
Best recap, competition, settlement, and reporting experience.

**Years Later**  
A golfer’s personal golf history, memory system, improvement journal, and storytelling engine.

Long-term possibilities:
- Event Edition
- AI Trip/Event Recaps
- Round UUID
- Memory System
- Photo integration
- Player Development
- Historical Analytics
- AI Coaching
- One-Thumb Scoring
- Native iOS/Android wrapper after PWA maturity

The app is not intended to become a social network. Sharing should use existing social platforms.

## 15. Starter Prompt for Codex

```text
You are working on The Dye Ledger.

Use the local repository at:

C:\Projects\JJL-Golf-App

Before making any changes, read PROJECT_CONTEXT.md and the docs folder.

Confirm:
1. active branch
2. current app version
3. key files found
4. relevant docs read

Do not edit files yet.

After confirming, wait for the release-specific planning prompt.
```

## 16. Starter Prompt for Claude

```text
We are continuing development of The Dye Ledger.

John is product owner. Claude plans and independently reviews; Codex implements,
tests and self-reviews. ChatGPT may be an optional adviser with no workflow gate.

Read PROJECT_CONTEXT.md, docs/03_CODEX_WORKFLOW.md,
docs/07_CLAUDE_CODEX_HANDOFF.md, the Constitution where relevant and the newest
BUILD_NOTES_v*.md. Obtain the version from package.json and inspect Git for the
current branch, revision and working-tree changes. Use the dated status entries
and approved work package for priorities and limits; do not infer a new priority
from historical release notes.

Plan and review only the owner-approved scope. Follow workflow §16 for approvals
and the handoff protocol for exact review fingerprints, findings and evidence.

Preserve the iPhone-first, offline-first, local-first product and its historical
facts. Report any constitutional conflict before implementation.
```

## 17. Closing Principle

The Dye Ledger should become easier to use as it becomes more powerful.

Every release should either:
- reduce effort during the round
- improve competition accuracy
- enrich the story
- preserve memories
- improve reliability
- prepare the architecture for future growth

## 18. Current release — v30.3.88

v30.3.88 is a focused Course Library Reliability release with a deterministic AI Recap weather-coverage refinement. It treats common United States country labels as one matching identity, prevents an identical reviewed scorecard import from creating another local record, paginates cloud hole catalogs beyond 1,000 rows, protects complete local tees from partial cloud responses, and guarantees verified match-start weather appears either naturally in the recap or in a final Weather section after Memories. Existing course records, round snapshots, local persistence keys, scoring, settlement, and Supabase data remain unchanged; cleanup of historical duplicates is deliberately deferred.

## 19. Current development release — v30.3.89

v30.3.89 is a Shared Match Reliability & Reporting release. It adds explicit Round Progress synchronization, parity-gated Shared Match completion, delayed older-hole convergence coverage, clearer synchronization states, responsive settlement rows, complete Greenies net positions, additive full-name/nickname fields, accurate build timestamps, clearer turning-point headings, and deterministic PDF section pagination. It preserves all existing local rounds and introduces no production database or policy change.

## 20. Current development release — v30.3.96

v30.3.96 repairs the production Identity foundation and initial Shared Match publication boundary discovered after v30.3.95. It adds an idempotent Account/Golfer Identity activation migration, a server-authoritative Owner/organizer publication RPC, and safe explicit sync diagnostics. It preserves local-only scoring, all existing local rounds, Shared Match facts, and production data; it does not change scoring or settlement logic.

## 21. Current development release — v30.3.97

v30.3.97 is a narrow Shared Match join hotfix. After the authenticated `join_shared_match` RPC admits the joining Device, the browser no longer attempts a second direct membership insert that the least-privilege RLS policy correctly rejects. Ordinary post-join membership refresh, scoring assignments, synchronization, local-only scoring, existing rounds, and all historical cloud rows remain unchanged. This release has no database migration and makes no scoring or settlement change.

## 22. Current development release — v30.3.98

v30.3.98 is a focused joined-score reconciliation hotfix. Routine membership refresh is update-only, and joined Devices upload authorized score entries without rewriting host-owned Match, team, player, assignment, or notes records. Pending scores remain local after failure and can be replayed with Sync Now after upgrade. This release has no database migration and makes no scoring, handicap, game, settlement, recap, or reporting calculation change.

## 23. Current development release — v30.3.99

v30.3.99 makes `DYE-######` the only code issued when a Match becomes shared for the first time. New Shared Matches, local-to-shared conversions, and subsequent rounds receive a fresh canonical code. Existing canonical Shared Matches retain their code when edited. Legacy Shared Match records are not migrated or reused through normal setup; the user is directed to Create New Match. No local or cloud records are deleted.

## 24. Current development release — v31.0.01

v31.0.01 is the Shared Match Reliability Foundation release. It adds a durable changed-score outbox, atomic idempotent server acknowledgements, monotonic Match revisions, private Realtime wake-up notifications, bounded polling fallback, and an independent Device heartbeat. Existing local rounds and scoring calculations are preserved. The additive migration is tracked but not applied to any environment by implementation.

## 25. Current development release — v31.0.02

v31.0.02 is the Ledger Entry reporting release. Ledger Entry becomes the default and recommended Export type while Match Summary and Classic Scorecard remain available. The report declares handicap basis, unit, and provenance; renders Presses as separate nested ledgers; includes an accepted AI recap or deterministic fallback; and reads memories and weather from the effective RoundRecord. It is read-only, supports completed local rounds and Shared Matches, and introduces no database migration.

## 26. Completed release — v31.0.04

v31.0.04 makes completing or ending a round explicit, reviewable, host-controlled, and recovery-safe. It preserves completed-round facts and provides clear routes to the summary, Ledger Entry, prior round, or a new Match.

## 27. Completed release — v31.0.05

v31.0.05 stabilizes Course Library publishing with protected approved records, atomic draft publishing, batched tee and hole writes, scoped refresh, progress, retry, and local recovery. Its two production migrations must remain applied and operationally verified.

## 28. Completed release — v31.0.06

v31.0.06 establishes interchangeable Play input modes over one authoritative controller and Round data contract. Classic Mode remains the safe baseline; presentation modes must never duplicate scoring, handicap, competition, settlement, synchronization, derived-statistic, or reporting logic.

## 29. Completed release — v31.0.07

v31.0.07 introduces Player Mode, None/Casual/Enhanced/Grind stat capture, derived GIR, explicit directional facts, and the two-editable-golfer Grind safeguard.

## 30. Completed release — v31.0.08

v31.0.08 removes duplicate Player Mode score entry and uses one collapsible score-and-stat card per golfer. Classic Mode and all shared calculation, persistence, synchronization, and reporting paths remain unchanged.

## 31. Completed release — v31.0.09

v31.0.09 is a release-assurance and offline Ledger reliability release. The default test command automatically discovers every repository test file. Ledger Entry attempts an audited online Story first, but service, connectivity, timeout, length, or fact-verification failure discards that response and supplies a deterministic story built only from authoritative Round facts. The report is no longer blocked by Story service availability. This release changes no scoring, settlement, Shared Match, Course Library, localStorage, or database schema.

## 32. Completed release — v31.0.10

v31.0.10 expands the dedicated Ledger Entry statistics pages to use the advanced facts already captured in Enhanced and Grind modes. It adds recovery rates by lie, tee-shot dispersion and consequences, 3×3 approach dispersion, scrambling by approach-miss axis, putting context, performance by par, penalty-free rate, and tracking-completeness disclosure. Sections appear only when their required facts exist; unknown and partial inputs remain outside denominators. No scoring, settlement, Shared Match, Course Library, localStorage, or database schema changes are included.

## 33. Current development release — v31.0.11

v31.0.11 restores Add Memory access in Player Mode and adds confirmed deletion for editable local-round Memories while preserving completed-round and Shared Match protections. Grind now supports up to four golfers per scoring device. In assigned-player Shared Matches, eligibility follows the device's actual assignments rather than the total field visible to a host. Five or more editable golfers continue to receive Enhanced controls. No scoring, settlement, Ledger Entry, Course Library, localStorage schema, or database changes are included.

## 34. Near-term sequence after v31.0.11

1. Complete real-device Player/Classic and two-device Shared Match acceptance.
2. Continue Player Mode usability refinement without changing Classic Mode.
3. Implement lifecycle-based navigation and reduce screen clutter.
4. Preserve Trip Mode as a pre-beta product milestone.
5. Complete beta hardening only after calculation parity, offline behavior, Shared Match reliability, accessibility, and full regression gates are satisfied.
# v30.3.90 Shared Match code compatibility

New Shared Matches use only `DYE-######`. Existing 12-character Shared Match identifiers remain joinable through the normal Match workflow without re-keying an active or historical match. Join codes remain locators, not Account, Golfer Identity, Device, role, participation, or scoring-assignment keys.
# v30.3.91 Match Summary Clarity & Layout

- Retains separate Course Net and Featured Competition Match Net Classic Scorecards.
- Truthfully labels double-bogey avoidance and strengthens evidence boundaries for AI recaps.
- Improves Match Summary hierarchy, reconciliation placement, scorecard readability, and print break controls without changing saved round facts.
