---
title: "Plan 022: Add timesheet activity categories"
status: "Planning"
---

## Status

- Priority: P1
- Effort: S
- Risk: LOW
- Depends on: none
- Category: enhancement
- Status: TODO

## Why

Users need to classify work entries consistently without replacing the existing free-text Activity field.
The category dropdown adds a stable reporting dimension while preserving descriptions for detail.

## Product decisions

- Add the category as a separate field beside the existing Activity field.
- Use these five exact dropdown values:

```text
Meeting
Analysis
Development
Testing
Deployment
```

- Keep category selection optional for saved entries created before this plan.
- New entries require one category selected in the add-entry form.
- Existing entries without a category display `Uncategorized`.
- Do not allow custom category values.
- Keep free-text Activity editing and the existing `task` JSON field unchanged.
- Add `category` to the entry contract and portable timesheet JSON.
- Category text is not an hour estimate or billable-rate input.

## Scope

- Add the category dropdown to the add-entry form.
- Add the category dropdown to saved-entry rows in Entries and Period report.
- Add a Category column to Entries and Period report tables.
- Include category in period reports, printed reports, and PDFs.
- Include category in CSV and JSON report exports when plan 019 is implemented.
- Include category in timesheet JSON export and import.
- Update validation, accessibility labels, README, PRD, architecture, and tests.
- Do not add category filtering or category-based metrics in this plan.
- Do not migrate or rewrite existing stored entries automatically.

## Data compatibility

Store `category` as an optional string:

```json
{
  "date": "2026-11-30",
  "task": "Review implementation",
  "category": "Development",
  "timeIn": "09:00",
  "timeOut": "10:30"
}
```

Accept missing `category` values in existing stored entries and imported files.
Accept only the five allowed values when category is present.
Existing entry edits remain valid if the category is missing.
Do not infer or persist a category for legacy entries.

## Steps

1. Add `category?: ActivityCategory` to the timesheet entry types.
2. Define the five-category allowlist beside the existing time-entry validation.
3. Add category validation for create, edit, import, and Outlook-calendar entries.
4. Render a category dropdown in the add-entry form and existing entry rows.
5. Add Category columns to Entries, Period report, print markup, and PDF row data.
6. Preserve category in draft edits and optimistic save responses.
7. Preserve category in portable timesheet JSON export and import.
8. Add category to CSV and JSON report serialization when plan 019 is active.
9. Update README and the PRD baseline.

## Test plan

- Add entry succeeds with each allowed category.
- Add entry rejects a missing or unknown category.
- Existing entries with no category remain readable and show `Uncategorized`.
- Editing legacy entries preserves their missing category unless a category is selected.
- Inline category changes save and report the selected category.
- Category is retained through import, export, print, PDF, and CSV/JSON export.
- Unknown category values are rejected for create, edit, and import.
- Category fields support keyboard, accessible labels, and forced-colors rendering.

## Done criteria

- [ ] All five category values appear in add and edit dropdowns.
- [ ] New entries require a valid category.
- [ ] Existing entries remain compatible and display `Uncategorized`.
- [ ] Category appears in timesheet views and report output.
- [ ] Portable and report exports preserve valid category values.
- [ ] Tests and documentation match the implemented behavior.

## STOP conditions

- Custom categories or category administration would be required.
- Existing entries would need an automatic one-time rewrite.
- Category would replace or rename the existing Activity description.
- Category data would be exposed in file-activity tracking or unrelated views.
