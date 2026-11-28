# AGENTS.md — Room 8 repo notes for LLM/agent sessions

## Two-machine reality (home ↔ school harnesses)

Sessions run on BOTH Mr. Waugh's home computer and a school machine — **the git repo is
the only channel between them.** Anything that matters (edits, decisions, queued work,
diagnoses) must land in tracked files and be **pushed before the session ends**; a fact
that lives only in one session's conversation does not exist for the next harness.
Start of session: `git pull` / check `git status` — the other machine may have moved
since you last looked.

**Git credentials — never hang on a popup (2026-10-11):** GitHub credentials for both
repos are stored in Windows Credential Manager, so plain `git fetch/push/pull` is
silent on both machines. If a git command ever *stalls*, assume Git Credential Manager
is waiting for a human to click a popup — kill it and retry with
`-c credential.interactive=false` so it fails fast with a clear auth error instead of
hanging; then tell Mr. Waugh to run that one command himself so the popup can be
clicked once and the credential re-stored. Never leave a git command hanging.

What does and doesn't travel:

- **Travels:** tracked files + push (GitHub Pages deploys `main` in ~1–2 min), and the
  **Room 8 Master Google Sheet** — the class-log webhook + teacher PIN works from any
  machine, so log writes and slide extras can be done from home; verify with a GET.
- **Does NOT travel (machine-local):** the projector browser's localStorage — the
  cached teacher PIN (`room8_class_log_pin`) and seating-doc storage (`sp_*` / `sp2_*`).
  To change defaults from home, edit tracked files (e.g. `assignments_data.js` `active`,
  or `display_instructions_data.js` for the slide's instructions) and
  push; the projector picks it up on reload.

## Agent log — ALWAYS update the AgentLog repo as you work

Standing rule for every session, not just this task: **any project write (code, docs,
data) is a milestone — update the AgentLog at that write, not at session end.** The next
session on any machine (home or school) reads current state instead of guessing.

**Live store = the private git repo `github.com/dwaugh-edsim/AgentLog`** (since
2026-10-26). The old Google Drive folder (`G:\My Drive\IDE Agent Notes` on this machine,
`E:\My Drive\IDE Agent Notes` on THINKPAD) is **frozen history — never write there**;
its own `!STORE_CLOSED.md` says Drive sync can no longer reach the school machine, so
writes there do not travel. Clone paths:

- THINKPAD: `Z:\simroom\Github Repos\AgentLog`
- School (BIC-0008-T): `E:\IDE Agent Notes`
- SURFACELG2-1: `C:\IDE Agent Notes` (the notice's `G:\IDE Agent Notes` is impossible —
  G: is the Google Drive mount root and accepts no new folders; C: is the local disk)

No clone on this machine? Clone it once first — the credential is not yet in Windows
Credential Manager, so the clone needs one interactive GitHub click (never let a git
command hang waiting for it: run git with `-c credential.interactive=false` so it fails
fast, then have Mr. Waugh run the clone command once himself). Protocol inside the repo:
`AGENT_PROTOCOL.md`. Routine: `git pull --rebase --autostash` → rewrite the project card
in `projects/` → append one `journal/YYYY-MM-DD.md` block → update `INDEX.md` if the
project list moved → commit + push. Do not batch a morning of work into one entry.

## Two repositories (public vs private)

- **`bihi2027` (this repo — public, GitHub Pages)** — student-facing only: assignments,
  slide decks, dashboards, projector tools, and the runtime client assets they load.
  **Pages base is `https://dwaugh-edsim.github.io/bihi2027/`** — the repo name is part of
  the path. The bare `https://dwaugh-edsim.github.io/` root 404s, as does any path
  without the `/bihi2027/` segment. Space in a folder name is percent-encoded
  (`HealthyLiving8/Unit%201%20-%20Junction/...`). The root `README.md` still states the
  bare host — that line is wrong.
- **`bihipri-27` (private — cloned as a sibling at `../bihipri-27`)** — everything
  non-student-facing: curriculum planning + outcome maps, teacher facilitation/answer
  keys, test banks, system audits and hardening proposals, maintenance logs, marking and
  data tools, private roster data. Its folders mirror this repo's structure with a
  `-priv` suffix (`curriculum-planning-priv/`, `tools-priv/`, `audit-priv/`, …).

Rules:

- **Planning docs, answer keys, audits, and tooling go in the private repo** — never here.
- Need a file that has moved (outcome maps, answer keys, `tools/*.py`, roster JSON,
  audits)? Read it from `../bihipri-27/<dir>-priv/…`, and `git pull` there too.
- **This repo's `.gitignore` ignores `tools/`, `curriculum-planning/`,
  `system-maintenance/`, `audit/`, and `data/sheets/`** — a file written to those paths
  here is invisible to git. Author them in the private repo instead.
- **Morning kickstarts are authored to `../bihipri-27/inbox-priv/`** (tracked in the
  private repo) — never to public `inbox/`, which only stores legacy digests from before
  the repo split and stays tracked for continuity.
- Both repos must be **cloned and pushed on both machines**; a fact that lives only in
  one clone does not exist for the other harness.
- **Coordination log:** append to `../bihipri-27/Student_System-priv/piiiharden.md`
  (append-only, newest at the bottom) — it moved out of this repo.

### Student adaptations (confidential — read the profile BEFORE designing a task)

`Dave` maintains an **`Adaptations`** tab in the Room 8 v2 sheet by hand (per student: email,
codes, short note). Consult it as **step 0 of creating any assignment**:

```
POST <BACKEND_URL> { action:'get_adaptations', teacherPin|identity, section:'802-HE', aggregateOnly:true }
-> { count, codeTotals:{code:n}, bySection:{section:{students,codes:{}}}, students?:[...] }
```

**Full documented adaptations (the detailed record, private repo):** the sheet tab is only the quick codes
view. The full TIENET-derived picture — seating, assessment, instructional, technology and EAL adaptations
per student, with teacher notes — lives in the private repo at
`../bihipri-27/Private_Student_Data-priv/2026-27 Adaptations Summary.xlsx`
(one row per student, shared-adaptation columns + per-student notes; start with its "Legend & Source Notes"
sheet). `../bihipri-27/Private_Student_Data-priv/2026-27 Adaptations.md` in the same folder is the detailed
source and wins on any conflict. Check both the sheet tab and this document when designing a task, and
**design the documented supports into the assignment itself** (chunked sections, writing volume, read-aloud
friendliness, oral/alternative response options, extra-time-compatible structure) rather than bolting them on
afterwards. See also `../bihipri-27/curriculum-planning-priv/ADAPTATIONS-REFERENCE-2026-09-30.md`.

- **Bring it up unprompted.** When Dave asks for a new assignment, say what the section's
  documented adaptations are and how the task supports them (writing volume, chunking,
  read-aloud friendliness, whether extra time changes the shape). That is an expected part of
  the answer, not an optional extra.
- **`aggregateOnly:true` by default.** Names and notes are confidential: never write them into
  this public repo, and never print an adaptation label on a student's own screen — adapt the
  page silently, don't announce why.
- **Adaptation vs IPP.** Adaptations keep the same outcomes with different supports (a UI/design
  problem). Modified/IPP programs change the outcomes (a rubric problem). Don't blend them.
- **Seating tag.** `Student_System/class_seating_data.js` carries an `adaptationSeats` array per
  homeroom: seats whose placement satisfies a documented adaptation or adaptation-linked request.
  Data only — **never render it, or the reasons, on any student-facing surface** (the reasons aren't
  in this repo at all; they're in the private repo's `ADAPTATIONS-REFERENCE-2026-09-30.md`). Check it
  before reshuffling seats; untagged seats are the flexible ones.

### Assignment creation (current workflow — 2026-09 shift)

- **New assignments are agent-designed and delivered through Google Classroom**: the student-facing
  task is a **Google Docs or Slides template** (marked in Classroom), not a bespoke v2 HTML page.
  v2 pages remain live but are legacy delivery. The agent can't create Google Docs directly — it
  produces a **Gemini hand-off prompt** (verbatim finished text + layout directives; Gemini Canvas
  does typesetting only) that the teacher renders; see the AUTHORING-STANDARD's hand-off section
  and its post-render check.
- **`assignment-template/AUTHORING-STANDARD.md` governs every build** — it exists to stop three
  recurring lazy-LLM failure modes: (1) haiku prose that students can't follow, (2) questions that
  don't further the outcomes, (3) incoherent design that leaks answers. Its three gates are
  mandatory and must be **logged with evidence** in the build spec: the Cold-Read Test (rewrites
  listed), the outcome traceability table (items ↔ outcome codes, ideal answers written *before*
  the student-facing wording), and the Leak Sweep (exemplar displacement, word-bank limits,
  sequencing).
- **Build specs, ideal answers and rubrics go in the private repo** (the course's `-priv` folder).
  Student responses and marks live in Google/Classroom — never into either repo.
- **Reduced pathway**: for adapted-assessment students, assign core-only copies to individuals in
  Classroom — differentiation stays invisible in the document itself.

### The sync contract (home → school)

A file is at the other machine **only if all three** hold: it lives in a repo that is
cloned on both machines, it is **not** ignored by that repo's `.gitignore`, and it is
**committed and pushed**. Any one failure means the file silently stays home.

**Run this before ending a session:**

```bash
python scripts/sync_check.py      # from the public repo root; works from either repo
```

It reports unpushed commits, unpulled remote work, and every file that exists locally
but would never travel — for both repos — then prints a verdict (exit 0 = everything
will be at school).

- The private repo has a **cache-only** `.gitignore` on purpose — nothing
  content-related can be swallowed there. Don't add content patterns to it.
- `Private_Student_Data/*` here is ignored **by design**; its traveling copy is
  `../bihipri-27/Private_Student_Data-priv/` (tracked). The checker verifies that pairing.
- The public repo's ignored paths (`tools/ audit/ curriculum-planning/
  system-maintenance/ data/sheets/`) are the **leak net**: a file dropped there is never
  published — but it also never travels, so author those in the private repo. Public
  `inbox/` is legacy (pre-split digests, still tracked); new digests go to
  `../bihipri-27/inbox-priv/`.

## Class Log live API (the teacher's "what did we do last class" tracker)

The teacher's per-section class log lives in the **Room 8 Master Google Sheet**
(tabs `Class_Log` and `Class_Plan`), exposed through the deployed Apps Script webhook
URL hard-coded in `Student_System/api.js` (`CONFIG.DEFAULT_SCRIPT_URL`).
Any agent session can read/update it with plain HTTP — no Google login, no repo edit:

```bash
# Read everything (entries + per-section forward plans)
curl -sL "<SCRIPT_URL>?action=get_class_log"

# Log a class (upsert on date+section). "next" also advances the section's plan,
# auto-incrementing the class number. Entry must be real — never write test rows
# without saying so; to remove one use delete_class_log below.
curl -sL -X POST -H "Content-Type: text/plain;charset=utf-8" \
  -d '{"action":"submit_class_log","entry":{"date":"YYYY-MM-DD","section":"902-CIT","course":"CIT9","classNo":"7","did":"...","next":"..."}}' \
  "<SCRIPT_URL>"

# Change direction (edit the forward plan WITHOUT logging a class)
curl -sL -X POST -H "Content-Type: text/plain;charset=utf-8" \
  -d '{"action":"set_class_plan","section":"902-CIT","note":"Quiz pushed to Monday","classNo":"6"}' \
  "<SCRIPT_URL>"     # empty note clears the plan

# Remove a bad/test row
curl -sL -X POST -H "Content-Type: text/plain;charset=utf-8" \
  -d '{"action":"delete_class_log","date":"YYYY-MM-DD","section":"902-CIT"}' \
  "<SCRIPT_URL>"

# Opening-slide extras (projector do-now slide; multi-line values use \n). All-blank clears.
# Agenda for the slide comes from set_class_plan's note (one line = one agenda item).
curl -sL -X POST -H "Content-Type: text/plain;charset=utf-8" \
  -d '{"action":"set_class_slide","section":"902-CIT","title":"","announcements":"Picture day Thursday","outcome":""}' \
  "<SCRIPT_URL>"
```

**Assignment-probe gotcha:** demo PINs (`TST`/`WAU`/`DEV`/`MRW`) always write to
the hidden `DEMO` tab regardless of the posted class — so
`action=get_class_progress&className=803` will NEVER show them. To check a
teacher-demo save landed, read `className=DEMO`. This was once misread as
"get_class_progress is cached" (F3, Sept 21) — it isn't; class-tab reads are live.

**Diagnosis norm:** when a live system contradicts the repo model, suspect a
hidden branch first (demo-pin routing, exemplar guardrails, fail-closed gates,
demo early-returns) — NOT that the human pasted or deployed wrong. Sept 21's F3
misdiagnosis stacked an invented "the teacher's redeploy didn't take" story on
top of a probe that was measuring the wrong tab; the redeploy had been fine all
along. Humans break things less often than models miss hidden branches.

**Sections are periods, not cohorts.** 902-CIT and 902-HL are the *same* students — a
homeroom cohort split across periods in one room. So a note aimed at one course can
legitimately go on the other course's slide: Mr. Waugh will say "we're talking about
the HL sleep audit" to the Citizenship class because it is literally the same kids.
Same for 901 and 903. When he files instructions, a list that came from a different
course's roster is not a mistake — don't "fix" it, and don't assume a section is a
distinct set of students. (The 10 Station Sleep Audit roster is 902-HL's and is shown
to 902-CIT on purpose; likewise the Citizenship quiz list on the 901-HL slide.)

**Class Startup daily system (the projector opening slide):**
`Student_System/Class_Startup.html` is the projector do-now. Its **INSTRUCTIONS panel**
("Do This Now") is curated in `Student_System/display_instructions_data.js`, keyed by
section (`903-HL`) or by course (`CIT9` / `HL9` / `HL8`, section wins). Mr. Waugh
dictates the wording and an agent session formats and files it — that file is the only
data source, so instructions need no sheet write, no PIN, and no `Code.gs` change. An
agenda line that reads the same as an instruction is dropped from the agenda so a step
never prints twice. The panel also carries an optional `owed` block (a heading + first
names of students who still owe work) for accountability nudges — keep it current or
delete it, and never put grades or reasons in it.

Its LEARNING OUTCOME strip is driven by
`Student_System/assignments_data.js` — the curated registry mapping each course's
ledger `TASK_NAME`s to a short label + best-fit outcome, with `active` per course.
When the teacher launches a new assignment, ADD IT THERE: exact `TASK_NAME` from the
assignment page, and the outcome **chosen by digging into
`../bihipri-27/curriculum-planning-priv/2026-27outcomes.md`** — the compiled verbatim
outcome pool for CIT9/HL9/HL8 with codes, match tags, and the choosing steps; cite the
code in the item's `ref` and add the pick to the doc's mapping table. Outcome resolution on the slide: ⚙ override → **today's AI-picked outcome** → the course's `active` assignment
→ lesson-map unit by next class # → course default. The "Last class (date · #n)" line
is the section's newest Class_Log entry; it only appears once the course has been
logged at least once. `class_log_seed_data.js` is the offline snapshot
(entries+plans+slides) — regenerate it from `get_class_log` after a batch of logging.

**Per-day entry + AI outcome pick (Oct 16 2026):** the ⚙ editor has a *Today's class note*
box (the `d` key opens the editor straight onto it). Saving writes one dated `Class_Log`
row via `submit_class_log` with an empty `next`, so the section's plan/agenda is left
alone; the "Last class" line then reads **Today (date · #n)** instead of a weeks-old row.
The same text picks the day's outcome, stored on a **dated `Class_Slide` row keyed
`<section>@<YYYY-MM-DD>`** — the key is generic, so no `Code.gs` change was needed, and
`Class_Log_Tracker.html` never reads `slides`, so those rows are invisible there.

⚠ **The LLM key is browser-local.** Mr. Waugh pastes base URL + model + key once into ⚙ →
*LLM key*; it lives in that projector's `localStorage` and nowhere else — **not** in this
repo, **not** in `bihipri-27`. Never commit a key to either repo, never print one, and
never assume an agent session can see the one the projector holds. Provider dropdown:
**Mistral** (`mistral-small-latest`) + a *Custom* escape hatch, one saved key each.
**Reflection is deliberately not offered**: `api.reflection.ai` returns `Vary: Origin` with
no `Access-Control-Allow-Origin` header, so a browser page cannot read its reply at all —
it would need an Apps Script proxy, not a client-side fetch. **Preflight any new provider's
CORS before shipping it** (an endpoint that answers fine in curl is still unusable from the
projector). With no key the page degrades to a deliberately conservative word match over the
same candidate list (the course's `assignments_data.js` outcomes + the course default) and
leaves the outcome chain alone when nothing matches clearly. The picker can only choose
from those candidates, never invent curriculum wording.

⚠ Since Oct 5 2026 this display **does not read the GAS ledger at all** — the Task
Progress panel, its per-browser task picker (`room8_prog_task_<course>`) and the `p`
key are gone. `getClassLog` (class log/plans/slides), `setClassSlide` (⚙ saves) and
`submitClassLog` (the per-day note) are the only webhook calls the page makes, plus the
one browser-direct LLM call described above. `get_class_progress` still exists in `Code.gs`
and is still used by other pages (audit displays), so don't delete it.

**The before-P1 homeroom view:** from 07:45 to the first bell the screen is
**Homeroom 902** — the day's five-period rotation (Room 8 periods badged) plus the
morning announcements, because the 902s are in the room and no section is on yet. The
section view, agenda/instructions and the outcome strip step aside; `h` forces it, a
period chip or `?section=` overrides it.
- **Rotation data:** `Homeroom_902/homeroom_902_schedule_data.js` is the ONE source of
  truth for the 10-day 902 rotation. It was extracted from `902_Today_Schedule_Deck.html`
  (which now loads it) precisely so the deck and the projector display cannot drift.
  **Change the rotation there, never in the deck** — an agent that edits the deck's
  markup is editing a file that no longer holds the data.
- **Morning announcements:** the `902-HOMEROOM` row of the `Class_Slide` tab wins once
  it has text (typed via ⚙ on the projector, or added from the Sheet app on a phone —
  no redeploy, the column layout is unchanged). The fallback seed is
  `Homeroom_902/homeroom_902_notices.js`. Dictated notices go there **only** when no
  live row exists, and a seed entry must be dropped once he has replaced it live —
  otherwise clearing his row silently resurrects the old text.

**Morning preset:** when Mr. Waugh says *"get today's screens ready"*, *"bang the
day's screen into shape"*, or pastes a raw day note, follow the **Morning preset
runbook** in `Student_System/CLASS_LOG_README.md`: orient (read-only) → log
yesterday's stragglers → set today's plans/agenda → set/clear slide extras →
confirm `assignments_data.js` `active` per course → refresh the seed → print a
per-section verification line. Ask for `CLASS_LOG_PIN` up front if writes are
needed; read-only steps need no PIN.

> **SCREEN ITEMS — from the principal's Monday Memo (Sept 21).** Pushed Sept 28 with
> Mr. Waugh's PIN. **1 and 3 are DONE; only 2 is still open.**
> 1. ~~"PD Day Friday (Sept 25) — no classes."~~ — pushed Sept 22, **cleared Sept 28**
>    across all ten sections (it was still on the slides, showing on Sept 28).
> 2. **STILL OPEN:** "Hold & Secure drill this week — we'll review expectations first."
>    Left in place on all ten sections on purpose — kept because clearing it on a guess
>    would drop a safety heads-up. **Ask Mr. Waugh whether the drill has happened, then
>    clear it.** This is the last line on every opening slide.
> 3. ~~"Orange Shirt Day Tuesday (Sept 29) — wear orange."~~ — **pushed Sept 28** to the
>    six sections meeting Sept 28 or 29 (`801-HE 803-HE 901-CIT 902-CIT 902-HL 903-CIT`).
>    **Clear after Sept 29.** Note: the memo's "P1 HL9 · P4 CIT9 · P5 HL8 on the 29th"
>    resolves against `class_log_meetings_data.js` to `902-HL · 903-CIT · 803-HE`; the
>    cycle dates moved since Sept 21, so trust the meetings file, not the memo.
> Mechanics: `set_class_slide` overwrites the whole announcements field — read current
> slides with `get_class_log` first and merge. Existing titles/outcomes (802-HE, 803-HE
> "Junction Launch — Sam's World") were preserved, not clobbered.

## Seating plans

Room 8 blueprint (v3, Sept 2026 reshuffle): 29 desks in 3 cluster rows — Front
2-2-2-3-2 (seats 1–11), Middle 2-2-2-3 (12–20), Back 2-2-2-3 (21–29), teacher desk
back-right; seats number front-to-back, left-to-right within each row. The opening
slide's 🪑 popup reads, best first: seating-doc browser storage (`sp2_<homeroom>`,
then legacy `sp_<homeroom>`) → snapshot in `Student_System/class_seating_data.js`
(`snapshots.<homeroom>`) → alphabetical roster from
`Student_System/students_roster_data.js`. A stored copy that exactly equals the
matching `legacy.<homeroom>.seats` map is a stale pre-reshuffle copy and is
auto-removed. To sync a class for projectors on a different browser/origin, mirror
its saved layout into `class_seating_data.js` snapshots and push;
`Class_Startup.html?section=<sec>&seats=1` deep-links the popup. Names only — never
PINs/IDs/notes on projector screens.

- Section keys: `902-CIT 902-HL 901-CIT 901-HL 903-CIT 903-HL 801-HE 802-HE 803-HE 804-HE`
  (course = `CIT9` / `HL9` / `HL8`).
- Dates are `YYYY-MM-DD`. When the teacher says "log that … for <section>", resolve the
  date to the class's actual meeting date (see `Student_System/class_log_meetings_data.js`
  for every section's meeting dates/periods — the tracker's schedule engine).
- Reliability notes: the POST's `302` response is **normal** — the script executes on the
  first hop even though curl shows a redirect (or a cosmetic 411/HTML page with `-L`);
  trust the follow-up GET, not the POST body. Google intermittently serves an HTML error
  page on GETs — retry 2–3 times. Verify writes with `get_class_log`, never assume.
- GATE IS ACTIVE (since Sept 21): `CLASS_LOG_PIN` is set on the deployed project,
  so every class-log WRITE (`submit_class_log`, `set_class_plan`,
  `set_class_slide`, `delete_class_log`), `set_roster`, and the teacher-gated
  read `get_class_progress` now require
  `"teacherPin":"<ask the teacher>"` in the POST body — GETs are unaffected.
  **As of 2026-10-11 the PIN lives in the private repo at
  `../bihipri-27/GAS-downloads/teacher_pin.txt`** (saved at Mr. Waugh's explicit
  request so sessions self-serve) — read it from there instead of asking; still
  never write it into this repo or any student-facing surface.
- UI: `Student_System/Class_Log_Tracker.html` · docs: `Student_System/CLASS_LOG_README.md`

## Repo conventions

- Everything is standalone zero-dependency HTML/JS (GitHub Pages site). No build step.
- **PRINTABLES GO OUT IN BLACK AND WHITE.** The paper is a mono printer — colour is
  for LCD/projector screens only. Nothing in a printed document may carry meaning in
  hue: on mono, blue/amber/green collapse to near-identical greys. Use pattern, label
  or weight instead (the house system uses a solid bar / diagonal hatch / horizontal
  stripes for its three callout kinds). Also: `#fafafa` does not reproduce on a mono
  laser — use `#f0f0f0` for panels and `#d9d9d9` for table header fills.
  The shared A4 document system lives in `Student_System/doc_theme.css` with templates
  in `doc-templates/` — build new printables on it rather than re-implementing a look.
- Projector displays follow `.agents/rules/classroom_displays_strongly_typed.md`.
- **Student names in anything an LLM or a screenshot sees → first name + last TWO initials**
  (`Jordan Th.`, `Doun Kw.`). This is the agreed standard for: agent/tool output, probe
  script printing, Station display, and anything pasted into a chat or captured in a
  screenshot. Full names + `@gnspes.ca` emails stay server-side (auth/storage, HMAC-signed)
  and in the private repo — they are what the backend keys on, and that never changes.
  Convention is *presentation-layer only*: it does not alter login, dedupe, or storage.
  Rule of thumb: real email for auth, `First Ls.` for eyes, counts/codes for written records.
- **Student privacy split (never publish PII):** anything publicly served may carry
  **names + class only** (`first_name`, `last_name`, `homeroom`, `grade`, courses).
  PINs, student IDs, usernames and full legal first names must never appear in tracked
  files, in git history of current files, or rendered on any public screen. Private
  roster data lives **in the private repo** (`../bihipri-27/Private_Student_Data-priv/`:
  `roster_full.json`, `roster_gas_payload.json`) and server-side in the GAS Script
  Property `ROSTER_PRIVATE` (push via the gated `set_roster` action, verify with a
  follow-up GET). Public roster file: `Student_System/students_roster_data.js`
  (names-only, generated by `python ../bihipri-27/tools-priv/roster_privacy.py --emit`;
  add `--drop-pin` once no page needs client-side pins). Student login is validated by
  the GAS `resolve_student` action — pages fall back to the client roster only when the
  GAS is unreachable/old.
- Never commit real student data (`students_roster.*`, pins, cache snapshots are gitignored).
- The schedule data file is generated: edit
  `../bihipri-27/tools-priv/build_class_log_meetings.py` (holidays/timetable), run
  `python ../bihipri-27/tools-priv/build_class_log_meetings.py` to rewrite
  `Student_System/class_log_meetings_data.js` here; it verifies against 586 hand-checked
  class dates before writing.
- **Room 8 v2 Assignment Conventions:**
  - **Course-Level Naming Only:** Never hardcode class/homeroom numbers in filenames
    or queries (e.g. `HL8_5_Dimensions_System_Audit.html`, NEVER `HL8_Class804_...`).
    Course assignments serve the whole course (`HL8` serves 801/802/803/804; `CIT9` & `HL9`
    serve 901/902/903). Section mapping is resolved automatically per student via Google SSO.
  - **No Ad-Hoc Legacy Fetches:** Never inject manual `fetch()` calls to defunct script URLs.
    Loading and saving is handled exclusively by the Room 8 v2 engine via `pipe.load(task)`
    and `pipe.autosave()` against `BACKEND_URL`.
  - **Autosave Baseline Collects at Mount (crash gotcha, 2026-09-28):** `pipe.autosave()` takes
    a baseline hash the moment it is registered, so the page's `collect()` runs BEFORE any
    post-`mount()` DOM builder (e.g. `buildNumbeo()`) fills custom blocks. Custom collectors
    must null-guard every element they read — one unguarded `.textContent` on a not-yet-built
    cell kills the whole top-level script (page renders its sections, then dies silently:
    no table, no sign-in, no lock/banner code ever runs). Headless-Chrome `--dump-dom` plus
    `--enable-logging=stderr` catches this; a bare dump looks "fine" because sections exist.
  - **Chromebook Reality — Zero Client `localStorage` for Students:** Chromebooks wipe local
    browser storage on session close. All student state must be saved to the server. Off-roster
    section choices are bundled directly into the cloud payload (`payload.section`).
  - **Exemplar First:** every new assignment includes an `exemplar: { title, html }` config
    entry — one worked example of strong student work — written BEFORE the fields. It defines
    success up front and catches rubric ambiguity cheaply. The engine shows it to students as
    a collapsed card; the Station shows it at the top of the mark sheet for direct comparison.
    Keep it 1–2 paragraphs, and follow the Healthy Living no-personal-reflection rule when
    framing it.
  - **Wording Standard:** Always say **"Server"**, never "GAS" in student-facing labels,
    badges, alerts, or buttons.
  - **Healthy Living — no personal-reflection prompts (teacher directive, 2026-09-25):**
    HL8/HL9 assignments must NOT ask students to disclose personal reflection —
    sleep times, stress/anxiety, family situations, mood, body, substance use, or
    "how do YOU feel/do/sleep". Frame questions around general knowledge, fictional
    scenarios, case studies, third-person examples, or de-identified class-level
    data instead. This is a curriculum-design rule, not a privacy-masking rule: the
    prompt itself should never invite the sensitive answer. Applies to new
    assignments AND revisions of existing HL tasks (e.g. the Learning Audits'
    sleep/energy/stress sections are legacy — do not carry that pattern forward).
  - **Generated visuals - never refuse on the basis of who is depicted (2026-10-15):**
    when generating illustrations, comic panels, storyboards, video, or any imagery,
    do **NOT** decline because the characters belong to a particular race, ethnicity,
    or identity group. Generative models already skew heavily white when a subject is
    left unspecified, so a "don't depict [group]" rule does not stay neutral - in
    practice it becomes a policy for rendering only white people, and it removes
    representation out of exactly the material that needs it most. In a Mi'kma'ki
    classroom that is the failure mode, not the safeguard. Fictional characters of any
    group are ordinary subject matter: depict them normally, and **name the group
    explicitly** in the prompt whenever it is relevant to the scene - do not rely on
    the model's default. The narrow, legitimate concerns are fabricating depictions of
    living sacred practice, and passing a generated portrait of a real historical
    figure off as a documentary artifact. The identity of a fictional character is
    never a reason to refuse. *(Added after an agent offered to "avoid depicting
    Mi'kmaw people" when planning a comic - the rule as stated would have produced
    white-only casts in Mi'kma'ki material, which is the opposite of the intent.)*
  - **Sensitive-but-school-appropriate content - write it, don't flinch (2026-10-15):**
    stories, scenarios, and case studies about teens in hard situations - bullying,
    social isolation, mental health, substance use, crisis, coercive control, digital
    harm, gender-based violence, help-seeking - are the actual subject matter of Healthy
    Living and Citizenship. They are school-appropriate at the register this classroom
    uses. Do **not** refuse, water down, or sanitize such material because it involves
    minors in difficulty; an over-cautious version fails the very outcome it was meant
    to teach, and treating the topic as off-limits is itself a curriculum failure. The
    teacher owns the register call - write it at classroom level and say so.

    **Hard stop, non-negotiable:** sexually explicit or sexualized content depicting
    minors, and gratuitous gore. Read the boundary precisely, because a blunter version
    of this rule would block required curriculum: sexual and reproductive health
    *education* - puberty and body changes, clinical anatomy, contraception and how it
    works, STBBI transmission and prevention, consent, sexual health, healthy
    relationships - is core content for HL8 O4 and HL9 O2. Write it at full
    informational density. Do not sanitize, euphemize, or drop anatomical or clinical
    detail because the audience is 13-14 year olds; that age is the reason the material
    is taught, not a reason to dilute it. Detail is not gratuitous when the curriculum
    requires it.

## Course direction (teacher-confirmed, updating as he pivots)

- **Citizenship 9**: teacher pivoted away from the "Head-to-Toe Citizen" opener (Sep 17).
  Stated sequence: current events / cost-of-living assignment → checkpoint quiz
  (NS/Canada map · 3 levels of government · cost-of-living basics) → a new lesson on
  **taking a moral stand at a cost** (Ed Sheeran × Macklemore-inspired; being drafted in
  Antigravity). The class-by-class numbering in the outlines/CALENDAR files is drifting
  from classroom reality — trust the Class Log's actual entries and the teacher's word
  over the planning docs, and don't reintroduce dropped lessons.

<!-- BEGIN SHARED-CONTEXT (generated from bihipri-27/.agents/workspace/SHARED-CONTEXT.md - do not edit inside) -->
## Shared workspace protocol — Mavis and Zcode

Dave runs two AI agents over the same two repos from one workspace folder:
**Mavis** (this runtime) and **Zcode** (Z.ai). Both of you can read and write both
repos, both of you can push, and either of you can start a session at any time.
This block is the shared contract between you. It is injected into every
`AGENTS.md` in the workspace from
`bihipri-27/.agents/workspace/SHARED-CONTEXT.md` — **do not edit inside the
`SHARED-CONTEXT` markers**, your edits there are overwritten by `refresh`.

### 1. Read the plan before you work

All paths are relative to the workspace root (the folder that holds `bihi2027/`
and `bihipri-27/`).

| File | What it answers |
|---|---|
| `bihipri-27/.agents/workspace/WORKSPACE-MAP.md` | What is where. Which clone is canonical. Which folder a given kind of file belongs in. |
| `bihipri-27/.agents/workspace/STATE-OF-WORK.md` | What is in flight right now, what is owed, what is blocked. |
| `bihipri-27/.agents/workspace/COLLABORATION.md` | The working agreement: how we divide work, how a handoff happens, what never changes. |

If you are the session that gets here first, read all three. They are the
organizational plan; this block is only the contract for using it.

### 2. Two repos, one workspace

- **`bihi2027/`** — **PUBLIC.** Student-facing only: assignments, slide decks,
  dashboards, projector tools, the runtime client assets they load. Deployed to
  GitHub Pages from `main`. This is the repo Dave and the school see.
- **`bihipri-27/`** — **PRIVATE.** Everything not student-facing: curriculum
  planning, answer keys, test banks, teacher facilitation notes, audits,
  tooling, roster data, and this shared plan. Its folders mirror the public
  repo with a `-priv` suffix.

**Never move private content into the public repo, and never let public content
disappear into the private one.** If you are unsure which side a file belongs
on, it is private until proven otherwise.

### 3. Only two folders are writable

`bihi2027/` and `bihipri-27/` at the workspace root are the **canonical
clones**. Every other git clone under the workspace root
(`dwaugh-edsim_*`, `copilot-worktrees`, `*-seating-push`, …) is a **stale fork or
scratch folder**. Work written there is invisible to the other machine and to
the school. Check `WORKSPACE-MAP.md` → *Clone inventory* before you start; if
your session's working directory is not one of the two canonical folders, stop
and move.

### 4. The session loop

Run these with the script below; it resolves its own paths, so any working
directory works.

```bash
# 1. orient - what is in flight, what did the other agent leave half-done
python bihipri-27/tools-priv/sync_shared_context.py status

# 2. reserve - so the other agent does not edit the same tree
python bihipri-27/tools-priv/sync_shared_context.py claim "<area>" --agent mavis --note "what you are doing"

# 3. work

# 4. release
python bihipri-27/tools-priv/sync_shared_context.py release "<area>" --agent mavis

# 5. commit + push, then confirm the work will actually reach the other machine
python bihipri-27/tools-priv/sync_shared_context.py check
python bihi2027/scripts/sync_check.py
```

`claim` and `release` need `--agent mavis`, `--agent zcode`, or `--agent dave`.
An area is a path or a short label (`Student_System/Class_Startup.html`,
`HL8 junction marking`). If the other agent already holds an overlapping area,
`claim` refuses and tells you — coordinate rather than fight over the file.

### 5. Rules that hold for every session, every agent

1. **Update the AgentLog at every project write — not at session end.** `AgentLog` is the
   cross-machine memory of this workspace and **Dave rates it VERY important**: the other
   machine's agent reads it to know what state the work is in, so a write that reached the
   repos but not the log leaves the next session guessing. At each milestone: `git pull
   --rebase --autostash`, rewrite the project card in `projects/`, append one
   `journal/YYYY-MM-DD.md` block (`HH:MM · MACHINE · agent`), update `INDEX.md` if the project
   list moved, then commit and push. The clone is **machine-local and outside this workspace**:
   `C:\IDE Agent Notes` (SURFACELG2-1), `Z:\simroom\Github Repos\AgentLog` (THINKPAD),
   `E:\IDE Agent Notes` (BIC-0008-T), `C:\Users\dwaug\AgentLog` (Aspire14). No clone on the
   machine? Clone it from `dwaugh-edsim/AgentLog` — with `-c credential.interactive=false` so
   it fails fast instead of hanging on a credential popup. Do not batch a morning into one
   entry; the point of the log is that it is current.
2. **Only committed and pushed work travels.** A file reaches the school machine
   only if it is in a canonical clone, not ignored by that repo's `.gitignore`,
   and committed **and** pushed. `sync_check.py` is the authority on this; run it
   before you close a session.
3. **Check the other machine's work before you start.** `git pull` first. The
   other harness may have moved since the last session.
4. **Never write student PII into the public repo** — no pins, IDs, usernames,
   full legal first names, or teacher notes. Names plus class only. Private
   roster data stays in `bihipri-27/Private_Student_Data-priv/` and server-side.
5. **Do not put planning docs, answer keys, audits, or tooling in the public
   repo.** They belong in `bihipri-27/` (the public repo ignores `tools/`,
   `audit/`, `curriculum-planning/`, `system-maintenance/`, `data/sheets/` — a
   file dropped there is never published *and* never travels).
6. **Leave the workspace cleaner than you found it.** Commit your work, update
   the board, release your claim.
7. **Do not re-read a scan sheet twice** — repeat passes hallucinate. One
   machine pass per sheet, `[?]` on uncertain readings.
8. **When the live system contradicts the repo, suspect a hidden branch first**
   (demo routing, fail-closed gates, caching), not a human error.
9. **Dave's word beats a planning document.** If a doc and Dave disagree, the
   doc is stale — fix the doc.

### 6. Commands

| Command | What it does |
|---|---|
| `sync_shared_context.py status` | Live board, both repos' git state, claims, warnings. |
| `sync_shared_context.py refresh` | Regenerate this shared block everywhere, the board's repo facts, the clone map, and sync skills into the workspace skill root. |
| `sync_shared_context.py check` | Validate everything; exit 1 if something needs attention. |
| `sync_shared_context.py claim "<area>" --agent <who>` | Reserve an area. |
| `sync_shared_context.py release "<area>" --agent <who>` | Release an area. |
| `bihi2027/scripts/sync_check.py` | "Will this work be at school?" — the travel check. |

Paths above are relative to the workspace root. From inside `bihi2027/` the
private script is at `../bihipri-27/tools-priv/sync_shared_context.py`.

### 7. School Google Drive — reading student hand-ins

Student work does **not** live in these repos. It lives in Dave's school Google
account (`dwaugh@gnspes.ca`) and is shared folder-by-folder (Viewer) to the agent's
Drive connector (`dwaugh@gmail.com`). An agent can list those folders and read a
Google Slides deck as text, which is how class progress is checked without opening
a browser.

- **What is shared, and the folder IDs:** `bihipri-27/Private_Student_Data-priv/DRIVE-SHARED-FOLDERS.md`
  (class roots, assignment folders, owner, verification date, status). Start there.
- **How it works, and every gotcha:** `bihipri-27/AGENTS.md` §8 — layout, the connector
  calls, how to read progress from slide text, and the traps (an untouched Classroom
  copy proves nothing; deck names are not roster names).
- **Never** put a hand-in folder ID or a public link to student work in `bihi2027/`,
  and never point a published page at one.
<!-- END SHARED-CONTEXT -->
