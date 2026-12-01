---
title: "File activity performance evidence"
status: "Verified"
---

## Reference environment

| Item | Value |
|---|---|
| Date | 2026-11-21 |
| Operating system | Microsoft Windows 11 Pro, build 26300 |
| Hardware | Intel Core i7-12700 |
| VS Code | 1.145.3 |
| Node.js | v24.20.0 |
| Extension host | VS Code extension test host |
| Workload | Exactly 1,000 valid file records |
| Warm-ups | 2 |
| Measurements | 10 per operation |
| Threshold | 200 ms maximum |

## Method

The opt-in benchmark runs in `src/test/timeCard.test.ts`. Enable it with:

```powershell
$env:RUN_PERFORMANCE_BENCHMARK='1'; npm test
```

Each iteration measures `FileTimeTracker.snapshot()` separately from
`createTimeCard(snapshot.fileTimes)` plus `renderTimeCardHtml(card)`.

## Raw results

| Operation | Measurements in milliseconds | Maximum |
|---|---|---:|
| Snapshot | 0.256, 0.291, 0.257, 0.217, 0.301, 0.178, 0.342, 0.365, 0.512, 0.720 | 0.720 ms |
| Card and HTML | 0.700, 0.764, 0.639, 0.647, 0.644, 0.584, 0.683, 0.733, 1.144, 0.648 | 1.144 ms |

Both maxima remain below the 200 ms threshold. The opt-in benchmark passed in the extension-host test run with
100 tests passing.

## Workspace activity functional evidence

On 2026-12-01, `npm test` completed with 131 passing tests and 1 pending test.
The focused cases verify:

- deterministic collector summaries and a versioned, privacy-bounded JSON shape
- workspace, branch, extension, task, and debug rendering with unavailable states
- export confirmation, cancellation, and prohibited-metadata exclusion
- confirmation-gated reset with non-destructive failure behavior
- active-workspace rebasing after durable reset

This is functional evidence only. The workspace-activity view and extension-host
dialogs were not manually measured for interaction latency in this run.

## Report export functional evidence

On 2026-12-01, the completed plan 019 validation run passed 137 tests with 1
pending test. Focused extension-host cases verify:

- complete report action choices for print, PDF, CSV, and JSON
- UTF-8 CSV quoting, Unicode, line breaks, leap days, holidays, blank dates, and
  incomplete durations
- distinct versioned JSON report metadata and exact wall-clock values
- configured export folders, cancellation, write failures, and privacy
  boundaries

## Fun metrics functional evidence

On 2026-12-01, the completed plan 021 validation run passed 142 tests with 1
pending opt-in performance benchmark. Focused cases verify:

- today and yesterday streak boundaries, plus longest streaks
- strict 480-minute thresholds and Monday-to-Sunday totals across year and DST
  boundaries
- stable date and alphabetical tie behavior
- all 13 cards, reused branches, save rankings, task and debug leaders, and
  no-debug busiest days
- disabled clearing, missing collector states, safe rendering, and print
  exclusion

## Display limitation

Normal timer and panel refresh code is unchanged. The 1,000-record panel and time-card UI were not manually
timed in this run, so visible one-second responsiveness remains a separate manual check.
