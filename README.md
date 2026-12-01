# Time Tracker

A local-first Visual Studio Code extension for recording daily work time and exporting configurable timesheet reports.

## Use

Run **Time Tracker: Open Timesheet** from the Command Palette.

- The status bar shows total file time and current-file time. Click it to open
  the Time Tracker panel.
- File activity starts automatically. It tracks local files while the VS Code
  window is focused, counts idle periods, pauses when focus leaves, and persists
  totals across sessions. Open **File activity** to review per-file totals.
- File activity uses VS Code extension storage across workspaces. It stores
  local file paths and durations. It does not track untitled or virtual files,
  and it stays separate from daily entries and PDF reports.
- Enable `diarium.workspaceActivity.enabled` to collect focused workspace open
  time, Git branch time, language extension edit and save counts, task runs, and
  debug sessions. Collection stays local and is disabled by default.
- Open **Workspace activity** for one view of those optional collectors. The
  view shows Unknown or unavailable states and never displays source contents,
  file paths, task commands, or launch configuration details.
- Open **Fun metrics** for read-only streaks, usage leaders, branch and language
  patterns, task and debug counts, and long-day summaries. It derives only from
  settled workspace activity and does not score productivity or attendance.
- Record multiple activity-and-time pairs per date. A time out earlier than time in is treated as an overnight shift.
  Overlapping ranges are allowed and summed independently.
- Edits to entries and report settings stay as drafts until you choose **Save** or **Discard**.
  Deleting an entry also requires saving its draft. Other drafts and saved values stay unchanged.
- Browse the 365 or 366 dates in a calendar year, filter by date or activity, and review filtered totals.
- Review daily, Monday-to-Sunday weekly, monthly, or yearly totals.
- Use **Public holidays** to add or remove named holidays on specific dates. Multiple holidays can share a date.
  Holidays appear in entries and period reports, including exported PDFs, but do not add hours or affect estimates.
  Dates do not repeat automatically. PDF holiday names, like activities, must use printable ASCII.
- Open **Period report** to choose inclusive start and end dates and configure an optional hourly rate.
  Save the period draft to apply it to the display, printed report, and PDF.
  **Print report** opens a landscape A4 PDF in your default PDF viewer; use the viewer's **Print** command to print it.
  A print copy is kept in extension storage without prompting for a save location.
  **Save as PDF**, **Save as CSV**, and **Save as JSON** let you choose where to
  save the selected period.
- CSV and JSON report exports use saved state only, include every date in the
  selected period, and require unsaved drafts to be saved or discarded first.
- Report JSON is a versioned `time-tracker-report` export and is separate from
  the merge-only portable timesheet JSON format.
- The hourly rate and estimated value stay on screen and are omitted from
  printed, PDF, CSV, and JSON reports.
- Timesheet PDFs use multiple landscape A4 pages when needed. Activities support printable ASCII only; unsupported
  characters are reported instead of truncating or corrupting the report.
- CSV preserves Unicode and quoted text. JSON preserves exact wall-clock values.
  Both omit file activity, file paths, and source contents.
- Incomplete time pairs are highlighted and excluded from totals. Entries and preferences are saved as JSON in VS Code extension storage and persist across restarts; existing extension-stored data is migrated automatically.
- The timesheet tabs support keyboard arrow, Home, and End navigation. Validation errors move focus to the affected
  field, and running, paused, excluded, and waiting states are announced as text.
- **Maintenance** brings timesheet import/export, file-tracking pause/resume,
  exclusions, reset, workspace-activity export and reset, floating timer,
  Outlook Calendar import, and time-card preview together. Existing confirmations
  and Command Palette commands remain available.
- Timesheet and timer webviews follow VS Code light and dark colors. All webviews include high-contrast fallbacks.
  Time-card motion stops for reduced-motion preferences, and print output uses readable grayscale.

The initial reporting period is 21 October to 20 November 2026. Existing periods retain their previously
calculated end date. The hourly estimate is informational and does not represent payroll or an invoice.

Only one VS Code window can use Time Tracker's shared storage at a time. Other
windows show an unavailable status and do not track or modify records. Close the
owning window, then choose **Reload Window** in the recovery dialog.

After an unexpected crash, a storage lock may remain. Choose **Recovery
Instructions** to view the steps and copy the lock path. Close all VS Code
windows and ensure their extension hosts have stopped. Then remove only that
lock file and reopen VS Code. Do not remove the timesheet or other storage files.

## Move timesheet data

Use **Export data** and **Import data** in **Maintenance**, or the matching Command Palette commands, to transfer
manual entries and public holidays between VS Code profiles or machines.

- Exports use a versioned UTF-8 JSON file.
- The file contains manual entries and holidays, including activity and holiday text.
  Review it before sharing because those descriptions can be sensitive.
- Imports merge into the local timesheet. Repeating the same import adds nothing.
- Existing local entries, reporting period, and hourly rate stay unchanged.
- Conflicting entry versions are skipped. The import adds all other entries and holidays while keeping local data unchanged.
- Automatic file paths, durations, exclusions, reports, and source contents are not exported or imported.
- Files larger than 5 MiB and unsupported schema versions are rejected.
- Configure `diarium.exportDirectory` for a default export folder,
  `diarium.importDirectory` for timesheet imports, and
  `diarium.outlookImportDirectory` for Outlook `.ics` imports.
- Settings accept absolute paths or paths relative to one local workspace folder.
  Empty or invalid settings keep the normal OS picker. Settings stay local and the extension never creates
  configured folders.

## Workspace activity

Workspace activity is an optional, local-only summary. Enable
`diarium.workspaceActivity.enabled` in VS Code settings to start collection.

- The **Workspace activity** tab groups open duration, branch duration,
  extension and language counts, task executions, and debug sessions by
  workspace.
- **Export workspace activity** creates a separate versioned UTF-8 JSON file.
  It warns that workspace and Git branch names may be sensitive.
- The export omits internal identifiers, file paths, source contents, task
  commands, launch configuration data, environment variables, and debug
  expressions.
- **Reset workspace activity** requires modal confirmation. It preserves manual
  entries, file activity, exclusions, preferences, and existing exports.
- A failed reset keeps prior durable workspace activity. A successful reset
  starts a new interval for an active, enabled workspace.
- **Fun metrics** shows 13 read-only cards from settled local history. Long
  days use a strict threshold of more than 480 minutes, and missing collectors
  display **Unavailable** instead of guessed zeros.
- Ties use the earliest date or the first alphabetical name. The tab displays
  that rule and the earliest-to-latest data period.

## Time cards

Run **Time Tracker: Preview Time Card** from the Command Palette, or choose
**Preview time card** in **Maintenance**.

- Cards summarize all-time automatic file activity across workspaces, not timesheet entries.
  They include idle time while VS Code is focused.
- The preview uses a green-and-gold gradient, animated progress bars, and a responsive layout.
  Motion stops when reduced motion is enabled and when printing. Browser forced-colors mode replaces decorative
  colors with system colors, while file durations and percentages remain text.
- **Save HTML** exports a standalone, offline card with no scripts or external assets.
  Open it in a browser to share or print. **Save PDF** exports a static A4 card using
  the existing PDF engine. Long lists continue across pages; no files are omitted.
- **Refresh snapshot** updates the preview. Exports use the displayed snapshot, not changing live totals.
  The snapshot timestamp uses UTC. Durations display whole minutes; percentages use unrounded time.
- Exports contain file names only, not directory paths. Repeated names are numbered.
  Review file names before sharing because names can contain sensitive information.
- PDF cards support printable ASCII and Latin-1 file names. For other characters, save HTML and use your
  browser's print-to-PDF option. The extension reports unsupported names instead of corrupting them.

Existing timesheet reports and tracking data remain unchanged. Exporting does not reset tracked time.

## Floating timer

Run **Time Tracker: Show Floating Timer**, or choose **Show floating timer** in **Maintenance**.

- The compact panel shows total and current-file activity as `HH:mm:ss`, updated every second.
  It reads the existing tracker; updates do not write storage every second.
- The panel opens beside the editor without taking focus. Keep it in a separate editor group,
  or use VS Code's **Move into New Window** action on its tab.
  This is a VS Code panel, not a desktop always-on-top overlay.
- **Pause** saves elapsed file time and stops all automatic file tracking, including idle time.
  **Resume** starts from the currently focused local file without counting the paused interval.
  File changes and window focus changes do not cancel a manual pause.
- **Hide timer**, closing the tab, or **Time Tracker: Hide Floating Timer** closes only the panel.
  Tracking continues unless paused. Showing the timer again restores live totals.
- **Time Tracker: Pause / Resume File Tracking** also works when the panel is closed.
  The status bar and File activity indicate a manual pause.
- Manual pause lasts for the current extension session. After restarting VS Code, automatic
  tracking resumes. Stored totals, daily entries, reports, and time cards remain unchanged.
- **Manage exclusions** in **Maintenance** or **Time Tracker: Manage File Exclusions** includes or excludes
  individual local file paths.
  Excluding a file preserves its past activity; exclusions survive restarts and resets.
- **Reset file activity** in **Maintenance** or **Time Tracker: Reset File Activity** asks for confirmation
  before clearing automatic totals
  across workspaces. It does not remove timesheet entries, exclusions, or exported files.

## Development

- `npm run compile` compiles the extension.
- `npm run lint` checks the source.
- `npm test` runs the VS Code extension tests against the bundled extension; the test runner downloads a VS Code instance when one is not already available.
- `npm run package:optimized` builds a smaller VSIX by excluding repository-only
  instructions and dependency-manager caches. Required PDF runtime dependencies
  remain included.


Made with ❤️ for better productivity
