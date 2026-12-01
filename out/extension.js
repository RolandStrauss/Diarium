"use strict";var lr=Object.create;var De=Object.defineProperty;var ur=Object.getOwnPropertyDescriptor;var pr=Object.getOwnPropertyNames;var mr=Object.getPrototypeOf,fr=Object.prototype.hasOwnProperty;var yr=(t,e)=>{for(var r in e)De(t,r,{get:e[r],enumerable:!0})},mt=(t,e,r,a)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of pr(e))!fr.call(t,i)&&i!==r&&De(t,i,{get:()=>e[i],enumerable:!(a=ur(e,i))||a.enumerable});return t};var ie=(t,e,r)=>(r=t!=null?lr(mr(t)):{},mt(e||!t||!t.__esModule?De(r,"default",{value:t,enumerable:!0}):r,t)),hr=t=>mt(De({},"__esModule",{value:!0}),t);var jr={};yr(jr,{activate:()=>Br,createTimesheetTransfer:()=>Jt,deactivate:()=>Lr,mergeTimesheetTransfer:()=>it,parseTimesheetTransfer:()=>Yt});module.exports=hr(jr);var o=ie(require("vscode")),Ut=require("node:fs"),F=require("node:fs/promises"),at=require("node:os"),W=ie(require("node:path"));function gr(){let t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";return Array.from({length:32},()=>t[Math.floor(Math.random()*t.length)]).join("")}function ft(t){let e=gr();return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${t.cspSource} 'unsafe-inline'; script-src 'nonce-${e}';">
<title>Time Tracker</title>
<style>
:root { color-scheme: light dark; --line: var(--vscode-panel-border); --muted: var(--vscode-descriptionForeground); --accent: var(--vscode-focusBorder); --warning: var(--vscode-editorWarning-foreground); }
* { box-sizing: border-box; }
body { padding: 0 22px 28px; color: var(--vscode-foreground); background: var(--vscode-editor-background); font-family: var(--vscode-font-family); font-size: var(--vscode-font-size); }
header { position: sticky; top: 0; z-index: 3; background: var(--vscode-editor-background); border-bottom: 1px solid var(--line); padding: 12px 0 0; }
h1 { display: inline-block; font-size: 19px; margin: 0 22px 12px 0; font-weight: 600; }
.tabs { display: inline-flex; gap: 4px; }
button, input, select { font: inherit; color: inherit; }
button { border: 1px solid var(--line); background: var(--vscode-button-secondaryBackground); color: var(--vscode-button-secondaryForeground); padding: 5px 10px; cursor: pointer; border-radius: 2px; }
button:hover { background: var(--vscode-button-secondaryHoverBackground); }
button.primary { background: var(--vscode-button-background); color: var(--vscode-button-foreground); border-color: transparent; }
button[aria-selected="true"] { border-bottom: 2px solid var(--accent); }
input, select { min-height: 28px; padding: 4px 7px; border: 1px solid var(--vscode-input-border, var(--line)); background: var(--vscode-input-background); color: var(--vscode-input-foreground); border-radius: 2px; }
input:focus, select:focus, button:focus-visible { outline: 1px solid var(--accent); outline-offset: 1px; }
main { max-width: 1280px; margin: 0 auto; }
.toolbar, .filters, .period-controls, .totals, .quick-add { display: flex; flex-wrap: wrap; align-items: end; gap: 12px; }
.toolbar { justify-content: space-between; padding: 16px 0 10px; }
.filters, .period-controls { padding: 10px 0; }
label { display: grid; gap: 4px; color: var(--muted); font-size: 12px; }
.quick-add { border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); padding: 12px 0; margin-bottom: 12px; }
.quick-add h2 { font-size: 13px; margin: 0 10px 0 0; color: var(--vscode-foreground); }
.quick-add label.task { flex: 1 1 220px; }
.holiday-label { display: block; color: var(--vscode-editorInfo-foreground); white-space: normal; overflow-wrap: anywhere; }
.totals { align-items: center; padding: 10px 0 14px; gap: 24px; }
.metric { display: flex; align-items: baseline; gap: 7px; }
.metric strong { font-size: 17px; font-variant-numeric: tabular-nums; }
.metric span { color: var(--muted); }
.table-wrap { overflow: auto; border-top: 1px solid var(--line); max-height: 67vh; }
table { border-collapse: collapse; width: 100%; min-width: 720px; }
th, td { padding: 5px 7px; text-align: left; border-bottom: 1px solid var(--line); }
th { position: sticky; top: 0; z-index: 1; background: var(--vscode-editor-background); color: var(--muted); font-weight: 500; }
td.date, td.duration { white-space: nowrap; font-variant-numeric: tabular-nums; }
td.date { width: 140px; }
td.task { min-width: 220px; }
td.task input { width: 100%; }
td.time { width: 125px; }
td.duration { width: 100px; color: var(--muted); }
tr.weekend { background: color-mix(in srgb, var(--vscode-editorInfo-foreground) 7%, transparent); }
tr.incomplete { box-shadow: inset 3px 0 var(--warning); }
.warning-text { color: var(--warning); }
.print-task, .print-time { display: none; }
.subtle { color: var(--muted); }
.view[hidden] { display: none; }
.report-heading { display: flex; justify-content: space-between; align-items: end; gap: 12px; padding: 15px 0 7px; }
.report-heading h2 { font-size: 16px; margin: 0; }
.maintenance-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; padding: 16px 0; }
.maintenance-card { border: 1px solid var(--line); padding: 14px; }
.maintenance-card h2 { font-size: 14px; margin: 0 0 6px; }
.maintenance-card p { color: var(--muted); line-height: 1.5; margin: 0 0 12px; }
.maintenance-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.workspace-activity-grid { display: grid; gap: 16px; padding-bottom: 16px; }
.workspace-activity-card { border: 1px solid var(--line); padding: 14px; overflow: auto; }
.workspace-activity-card h3 { font-size: 15px; margin: 0 0 8px; overflow-wrap: anywhere; }
.workspace-activity-card h4 { font-size: 13px; margin: 16px 0 6px; }
.workspace-activity-card table { min-width: 560px; margin-top: 6px; }
.workspace-activity-card th { position: static; }
.workspace-activity-card .duration { text-align: right; }
.workspace-activity-total { margin-bottom: 8px; }
#tracked-active-file { overflow-wrap: anywhere; }
#file-times-table td.file { overflow-wrap: anywhere; }
#report-table { min-width: 640px; }
#report-table td.task { width: 34%; }
#report-table tr.weekend td:nth-child(2)::after { content: ' (Weekend)'; font-weight: 600; }
#print-warning { margin: 0 0 8px; color: var(--warning); }
.error { min-height: 20px; color: var(--vscode-errorForeground); padding: 5px 0; }
@media (forced-colors: active) {
	* { box-shadow: none !important; text-shadow: none !important; }
	body, header, th { background: Canvas; color: CanvasText; }
	button, input, select { border: 1px solid ButtonText; }
	button[aria-selected="true"] { border: 3px double Highlight; }
	button:focus-visible, input:focus, select:focus { outline: 2px solid Highlight; }
	tr.weekend { outline: 1px dashed CanvasText; outline-offset: -1px; }
	tr.incomplete { border-inline-start: 3px solid Highlight; }
	.error, .warning-text, #print-warning { color: CanvasText; }
}
@media (max-width: 700px) { body { padding: 0 10px 20px; } .toolbar { align-items: start; } .tabs { display: flex; flex-wrap: wrap; width: 100%; } .filters > label, .period-controls > label { flex: 1 1 130px; } }
@media print {
	@page { size: A4 landscape; margin: 7mm; }
	body { padding: 0; color: #111; background: #fff; font: 8pt Arial, sans-serif; }
	header { position: static; border: 0; padding: 0; }
	h1 { font-size: 14pt; margin: 0 0 4mm; color: #111; }
	.tabs, .screen-only, #entries-view, #holidays-view, #file-times-view, #workspace-activity-view, #maintenance-view, .error, #print-warning { display: none !important; }
	#report-view { display: block !important; }
	.table-wrap { overflow: visible; max-height: none; }
	.report-heading { padding: 0 0 2mm; }
	.report-heading h2 { font-size: 10pt; }
	#report-table { min-width: 0; width: 100%; font-size: 7pt; }
	#report-table th, #report-table td { padding: 1.1mm 1.5mm; border: 0.3pt solid #777; }
	#report-table th { position: static; background: #e8e8e8; color: #111; }
	#report-table tr.weekend { background: #e6e6e6; }
	#report-table tr.incomplete { box-shadow: inset 2pt 0 #111; }
	#report-table tr.incomplete td:last-child::after { content: ' Incomplete'; font-style: italic; }
	#report-table input { display: none !important; }
	#report-table .print-task, #report-table .print-time { display: inline !important; }
	#print-summary { color: #111; padding-top: 2mm; }
}
</style>
</head>
<body>
<header>
<h1>Time Tracker</h1>
<nav class="tabs" role="tablist" aria-label="Timesheet views" aria-orientation="horizontal">
<button id="entries-tab" role="tab" aria-selected="true" aria-controls="entries-view" tabindex="0">Entries</button>
<button id="report-tab" role="tab" aria-selected="false" aria-controls="report-view" tabindex="-1">Period report</button>
<button id="holidays-tab" role="tab" aria-selected="false" aria-controls="holidays-view" tabindex="-1">Public holidays</button>
<button id="file-times-tab" role="tab" aria-selected="false" aria-controls="file-times-view" tabindex="-1">File activity</button>
<button id="workspace-activity-tab" role="tab" aria-selected="false" aria-controls="workspace-activity-view" tabindex="-1">Workspace activity</button>
<button id="maintenance-tab" role="tab" aria-selected="false" aria-controls="maintenance-view" tabindex="-1">Maintenance</button>
</nav>
</header>
<main>
<section id="entries-view" class="view" role="tabpanel" aria-labelledby="entries-tab">
<div class="toolbar"><div><label for="year-select">Calendar year</label><select id="year-select"></select></div><p class="subtle">Add multiple entries per date. Overnight shifts are calculated automatically.</p></div>
<div class="period-controls">
<label>Summary period<select id="summary-kind" aria-label="Summary period"><option value="daily">Daily</option><option value="weekly">Weekly</option><option value="monthly">Monthly</option><option value="yearly">Yearly</option></select></label>
<label>Summary date<input id="summary-date" type="date" aria-label="Summary date" aria-describedby="entries-error"></label>
<div class="metric"><strong id="period-total">0h 00m</strong><span>period hours</span></div>
<div class="metric"><strong id="period-count">0</strong><span>completed entries</span></div>
<span id="period-range" class="subtle"></span>
</div>
<form id="add-form" class="quick-add" novalidate>
<h2>Add entry</h2>
<label>Date<input id="add-date" type="date" required aria-label="Entry date" aria-describedby="entries-error"></label>
<label class="task">Activity<input id="add-task" type="text" maxlength="240" required aria-label="Activity description" aria-describedby="entries-error"></label>
<label>Time In<input id="add-in" type="time" step="60" aria-label="Time In" aria-describedby="entries-error"></label>
<label>Time Out<input id="add-out" type="time" step="60" aria-label="Time Out" aria-describedby="entries-error"></label>
<button id="add-submit" class="primary" type="submit">Add entry</button>
</form>
<div class="filters">
<label>Filter by date<input id="filter-date" type="date" aria-label="Filter by date" aria-describedby="entries-error"></label>
<label>Filter by activity<input id="filter-task" type="search" placeholder="Search activities" aria-label="Filter by activity description"></label>
<button id="clear-filters" type="button">Clear filters</button>
</div>
<div class="totals" aria-live="polite">
<div class="metric"><strong id="entry-total">0h 00m</strong><span>filtered hours</span></div>
<div class="metric"><strong id="entry-count">0</strong><span>completed entries</span></div>
<span id="row-count" class="subtle"></span>
</div>
<div id="entries-error" class="error" role="alert" aria-live="assertive"></div>
<div class="table-wrap"><table aria-label="Daily time entries">
<thead><tr><th scope="col">Date</th><th scope="col">Activity</th><th scope="col">Time In</th><th scope="col">Time Out</th><th scope="col">Entry duration</th><th scope="col">Daily total</th><th scope="col">Action</th></tr></thead>
<tbody id="entries-body"></tbody>
</table></div>
</section>
<section id="holidays-view" class="view" role="tabpanel" aria-labelledby="holidays-tab" hidden>
<div class="toolbar"><div><h2>Public holidays</h2><p class="subtle">Add specific dates. Holidays label reports but do not add hours or affect estimates.</p></div></div>
<form id="holiday-form" class="quick-add" novalidate>
<label>Date<input id="holiday-date" type="date" required aria-describedby="holidays-error"></label>
<label class="task">Holiday name<input id="holiday-name" type="text" maxlength="240" required aria-describedby="holidays-error"></label>
<button class="primary" type="submit">Add holiday</button>
</form>
<div id="holidays-error" class="error" role="alert" aria-live="assertive"></div>
<div class="table-wrap"><table aria-label="Public holidays">
<thead><tr><th scope="col">Date</th><th scope="col">Holiday</th><th scope="col">Action</th></tr></thead>
<tbody id="holidays-body"></tbody>
</table></div>
</section>
<section id="file-times-view" class="view" role="tabpanel" aria-labelledby="file-times-tab" hidden>
<div class="toolbar"><div><h2>Automatic file tracking</h2><p class="subtle">Time accumulates while VS Code is focused and a local file is active, including idle periods. Totals stay separate from timesheet reports.</p></div></div>
<div class="totals" aria-live="polite">
<div class="metric"><strong id="tracked-total">0h 00m</strong><span>tracked time</span></div>
<div class="metric"><strong id="tracked-file-count">0</strong><span>files tracked</span></div>
<div class="metric"><strong id="tracked-active-file">No file active</strong><span>current file</span></div>
<span id="tracking-status" role="status"></span>
</div>
<div class="table-wrap"><table id="file-times-table" aria-label="Automatic file time totals">
<thead><tr><th scope="col">File path</th><th scope="col">Tracked time</th><th scope="col">Status</th></tr></thead>
<tbody id="file-times-body"></tbody>
</table></div>
</section>
<section id="workspace-activity-view" class="view" role="tabpanel" aria-labelledby="workspace-activity-tab" hidden>
<div class="toolbar"><div><h2>Workspace activity</h2><p class="subtle">Local workspace usage from the optional collectors. This view contains no source contents, file paths, task commands, or launch configuration data.</p></div></div>
<p id="workspace-activity-status" class="subtle" role="status"></p>
<div id="workspace-activity-content" class="workspace-activity-grid"></div>
</section>
<section id="report-view" class="view" role="tabpanel" aria-labelledby="report-tab" hidden>
<div class="period-controls screen-only">
<label>Period start<input id="period-start" type="date" aria-label="Period start date" aria-describedby="report-error"></label>
<label>Period end<input id="period-end" type="date" aria-label="Period end date" aria-describedby="report-error"></label>
<label>Hourly rate<input id="hourly-rate" type="number" min="0" step="any" placeholder="Not set" aria-label="Hourly rate" aria-describedby="report-error"></label>
<button id="save-period" type="button" hidden>Save period draft</button>
<button id="discard-period" type="button" hidden>Discard period draft</button>
<button id="save-rate" type="button" hidden>Save rate draft</button>
<button id="discard-rate" type="button" hidden>Discard rate draft</button>
<button id="print-button" class="primary" type="button" title="Choose print or PDF export">Print / Save PDF</button>
</div>
<div class="report-heading"><h2 id="report-title">Reporting period</h2><span id="report-days" class="subtle"></span></div>
<p id="print-warning" role="status">Print opens a landscape A4 PDF in your default viewer; use its Print command. You can also save a PDF directly to disk.</p>
<div id="report-error" class="error" role="alert" aria-live="assertive"></div>
<div class="table-wrap"><table id="report-table" aria-label="Custom reporting cycle">
<thead><tr><th scope="col">Date</th><th scope="col">Day</th><th scope="col">Activity</th><th scope="col">Time In</th><th scope="col">Time Out</th><th scope="col">Entry duration</th><th scope="col">Daily total</th></tr></thead>
<tbody id="report-body"></tbody>
</table></div>
<div id="print-summary" class="totals" aria-live="polite"></div>
</section>
<section id="maintenance-view" class="view" role="tabpanel" aria-labelledby="maintenance-tab" hidden>
<div class="toolbar"><div><h2>Maintenance</h2><p class="subtle">Manage portable timesheet data and automatic file activity. Existing confirmation and validation still apply.</p></div></div>
<div class="maintenance-grid">
<section class="maintenance-card" aria-labelledby="maintenance-timesheet-heading">
<h2 id="maintenance-timesheet-heading">Timesheet data</h2>
<p>Import or export manual entries and public holidays. Export files contain activity and holiday text; review them before sharing.</p>
<div class="maintenance-actions">
<button id="maintenance-import" type="button">Import data</button>
<button id="maintenance-export" class="primary" type="button">Export data</button>
<button id="maintenance-outlook" type="button">Import Outlook Calendar</button>
</div>
</section>
<section class="maintenance-card" aria-labelledby="maintenance-activity-heading">
<h2 id="maintenance-activity-heading">File activity</h2>
<p id="maintenance-tracking-status" role="status">Automatic tracking running</p>
<div class="maintenance-actions">
<button id="maintenance-toggle" type="button">Pause file tracking</button>
<button id="maintenance-exclusions" type="button">Manage exclusions</button>
<button id="maintenance-reset" type="button">Reset file activity</button>
</div>
</section>
<section class="maintenance-card" aria-labelledby="maintenance-views-heading">
<h2 id="maintenance-views-heading">Activity views</h2>
<p>Open the live timer or create a preview from the current file-activity snapshot.</p>
<div class="maintenance-actions">
<button id="maintenance-timer" type="button">Show floating timer</button>
<button id="maintenance-card" type="button">Preview time card</button>
</div>
</section>
<section class="maintenance-card" aria-labelledby="maintenance-workspace-activity-heading">
<h2 id="maintenance-workspace-activity-heading">Workspace activity</h2>
<p>Export or reset optional workspace, branch, language, task, and debug summaries. Exports include workspace and branch names.</p>
<div class="maintenance-actions">
<button id="maintenance-workspace-export" class="primary" type="button">Export workspace activity</button>
<button id="maintenance-workspace-reset" type="button">Reset workspace activity</button>
</div>
</section>
</div>
<div id="maintenance-error" class="error" role="alert" aria-live="assertive"></div>
</section>
</main>
<script nonce="${e}">
const vscode = acquireVsCodeApi();
const byId = (id) => document.getElementById(id);
let data = { entries: {}, holidays: [], periodStart: '2026-10-21', periodEnd: '2026-11-20', hourlyRate: null, fileTimes: {}, activeFile: null, paused: false, excluded: false, workspaceActivity: { status: 'disabled', gitStatus: 'unavailable', gitUnavailableReason: '', workspaces: [] } };
const drafts = {}; const pendingFormEntries = {};
let periodDraft = null; let rateDraft = null; let renderPending = false; let nextRequestId = 0;
let maintenanceActionPending = false;
const dateFormat = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
function esc(value) { return String(value || '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]); }
function dateObj(value) { return new Date(value + 'T00:00:00Z'); }
function dateText(value) { return dateFormat.format(dateObj(value)); }
function localDateValue() { const date = new Date(); return [String(date.getFullYear()).padStart(4, '0'), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-'); }
function validDate(value) {
 if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(value) || value.startsWith('0000-')) return false;
 const date = dateObj(value); return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
function dateString(date) {
 if (!Number.isFinite(date.getTime()) || date.getUTCFullYear() < 1 || date.getUTCFullYear() > 9999) throw new RangeError('Date is outside the supported four-digit calendar range.');
 return date.toISOString().slice(0, 10);
}
function addDays(value, amount) {
 if (!validDate(value) || !Number.isSafeInteger(amount)) throw new RangeError('Enter a valid calendar date.');
 const date = dateObj(value); date.setUTCDate(date.getUTCDate() + amount); return dateString(date);
}
function periodEnd(value) {
 if (!validDate(value)) throw new RangeError('Enter a valid period start date.');
 const [year, month, day] = value.split('-').map(Number); const date = dateObj(value);
 date.setUTCDate(1); date.setUTCFullYear(year, month + 1, 0);
 date.setUTCDate(Math.min(day, date.getUTCDate()) - 1); return dateString(date);
}
function minutes(entry) { if (!entry || !entry.timeIn || !entry.timeOut) return null; const a = entry.timeIn.match(/^([01]\\d|2[0-3]):([0-5]\\d)$/); const b = entry.timeOut.match(/^([01]\\d|2[0-3]):([0-5]\\d)$/); if (!a || !b) return null; const start = Number(a[1]) * 60 + Number(a[2]); let end = Number(b[1]) * 60 + Number(b[2]); if (end < start) end += 1440; return end - start; }
function durationText(value) { return Math.floor(value / 60) + 'h ' + String(value % 60).padStart(2, '0') + 'm'; }
function workspaceDurationText(seconds) { return durationText(Math.floor(Number(seconds || 0) / 60)); }
function setError(id, message) { byId(id).textContent = message || ''; }
function entriesFor(date) {
 const value = data.entries[date];
 const entries = Array.isArray(value) ? value : value ? [value] : [];
 return [...entries].sort((a, b) => {
  if (!a.timeIn) return b.timeIn ? 1 : 0;
  if (!b.timeIn) return -1;
  return a.timeIn.localeCompare(b.timeIn);
 });
}
function holidaysFor(date) { return data.holidays.filter((holiday) => holiday.date === date); }
function holidayLabels(date) { return holidaysFor(date).map((holiday) => '<span class="holiday-label">Public holiday: ' + esc(holiday.name) + '</span>').join(''); }
function renderHolidays() {
 const holidays = [...data.holidays].sort((a, b) => a.date.localeCompare(b.date) || a.name.localeCompare(b.name));
 byId('holidays-body').innerHTML = holidays.length ? holidays.map((holiday) =>
  '<tr><td class="date">' + esc(dateText(holiday.date)) + '</td><td>' + esc(holiday.name) + '</td><td><button type="button" data-holiday="' + esc(JSON.stringify(holiday)) + '" aria-label="Remove ' + esc(holiday.name) + ' on ' + esc(dateText(holiday.date)) + '">Remove</button></td></tr>').join('')
  : '<tr><td colspan="3" class="subtle">No public holidays added.</td></tr>';
 byId('holidays-body').querySelectorAll('button').forEach((button) => button.addEventListener('click', () =>
  vscode.postMessage({ type: 'deleteHoliday', holiday: JSON.parse(button.dataset.holiday), view: 'holidays' })));
}
function allEntries() { return Object.values(data.entries).reduce((entries, value) => entries.concat(Array.isArray(value) ? value : value ? [value] : []), []); }
function draftKey(date, id) { return id || 'new:' + date; }
function sameEntry(a, b) { return (!a && !b) || Boolean(a && b && a.id === b.id && a.date === b.date && a.task === b.task && a.timeIn === b.timeIn && a.timeOut === b.timeOut); }
function fieldError(input, errorId, message, focus = false) {
 input.setAttribute('aria-invalid', String(Boolean(message))); setError(errorId, message);
 if (message && focus) input.focus();
}
function validateRow(entry, fields, errorId, allowBlank) {
 Object.values(fields).forEach((input) => input.removeAttribute('aria-invalid'));
 let field; let message;
 if (fields.date && (!validDate(entry.date) || fields.date.validity.badInput)) { field = fields.date; message = 'Enter a valid calendar date.'; }
 else if ((!allowBlank || entry.timeIn || entry.timeOut) && !entry.task.trim()) { field = fields.task; message = 'Enter an activity description.'; }
 else if (fields.timeIn.validity.badInput || (entry.timeIn && !/^([01]\\d|2[0-3]):[0-5]\\d$/.test(entry.timeIn))) { field = fields.timeIn; message = 'Time In must use 24-hour HH:mm format.'; }
 else if (fields.timeOut.validity.badInput || (entry.timeOut && !/^([01]\\d|2[0-3]):[0-5]\\d$/.test(entry.timeOut))) { field = fields.timeOut; message = 'Time Out must use 24-hour HH:mm format.'; }
 if (field) { fieldError(field, errorId, message, true); return false; }
 setError(errorId, ''); return true;
}
function renderYearSelect() {
 const select = byId('year-select'); const current = Number(select.value) || new Date().getFullYear();
 const years = new Set(allEntries().map((entry) => Number(entry.date.slice(0, 4))));
 if (byId('filter-date').value) years.add(Number(byId('filter-date').value.slice(0, 4)));
 for (let year = Math.max(1, current - 10); year <= Math.min(9999, current + 10); year++) years.add(year);
 select.innerHTML = ''; Array.from(years).filter((year) => year >= 1 && year <= 9999).sort((a, b) => a - b).forEach((year) => { const option = document.createElement('option'); option.value = String(year); option.textContent = String(year); select.appendChild(option); });
 select.value = String(current);
}
function renderEntries() {
 const year = Number(byId('year-select').value) || new Date().getFullYear();
 const filterDate = byId('filter-date').value; const taskQuery = byId('filter-task').value.trim().toLowerCase();
 if (filterDate && !validDate(filterDate)) {
  fieldError(byId('filter-date'), 'entries-error', 'Enter a valid filter date.'); byId('entries-body').innerHTML = ''; updateEntryTotals([]); byId('row-count').textContent = '0 dates shown'; return;
 }
 const dates = new Set();
 if (filterDate) dates.add(filterDate);
 else { const count = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 366 : 365; for (let day = 0; day < count; day++) dates.add(addDays(String(year).padStart(4, '0') + '-01-01', day)); }
 if (taskQuery) allEntries().filter((entry) => entry.task.toLowerCase().includes(taskQuery)).forEach((entry) => dates.add(entry.date));
 const visible = Array.from(dates).sort().filter((date) => {
  if (filterDate && date !== filterDate) return false;
  return !taskQuery || entriesFor(date).some((entry) => entry.task.toLowerCase().includes(taskQuery));
 });
 byId('row-count').textContent = visible.length + (visible.length === 1 ? ' date shown' : ' dates shown');
 const visibleEntries = [];
 const rows = [];
 visible.forEach((date) => {
  const saved = taskQuery
   ? entriesFor(date).filter((entry) => entry.task.toLowerCase().includes(taskQuery))
   : entriesFor(date);
  const records = saved.length ? saved : [{ date, task: '', timeIn: '', timeOut: '' }];
  const completed = saved.map(minutes).filter((value) => value !== null);
  const dailyTotal = durationText(completed.reduce((sum, value) => sum + value, 0));
  records.forEach((original, index) => {
   const key = draftKey(date, original.id);
   const entry = drafts[key]?.entry || original;
   const value = minutes(entry); const incomplete = Boolean(entry.timeIn) !== Boolean(entry.timeOut);
   const savedEntry = original.id ? original : null;
   if (savedEntry) visibleEntries.push(savedEntry);
   rows.push('<tr data-date="' + date + '" data-id="' + esc(original.id || '') + '" data-expected="' + esc(JSON.stringify(savedEntry)) + '" class="' + (incomplete ? 'incomplete ' : '') + (dateObj(date).getUTCDay() % 6 === 0 ? 'weekend' : '') + '">' +
    '<td class="date">' + esc(dateText(date)) + (dateObj(date).getUTCDay() % 6 === 0 ? ' (Weekend)' : '') + (index === 0 ? holidayLabels(date) : '') + '</td>' +
    '<td class="task"><input data-field="task" value="' + esc(entry.task) + '" maxlength="240" aria-describedby="entries-error" aria-label="Activity for ' + esc(dateText(date)) + ', entry ' + (index + 1) + '"' + (drafts[key]?.pending || drafts[key]?.deleting ? ' disabled' : '') + '></td>' +
    '<td class="time"><input data-field="timeIn" type="time" step="60" value="' + esc(entry.timeIn) + '" aria-describedby="entries-error" aria-label="Time In for ' + esc(dateText(date)) + ', entry ' + (index + 1) + '"' + (drafts[key]?.pending || drafts[key]?.deleting ? ' disabled' : '') + '></td>' +
    '<td class="time"><input data-field="timeOut" type="time" step="60" value="' + esc(entry.timeOut) + '" aria-describedby="entries-error" aria-label="Time Out for ' + esc(dateText(date)) + ', entry ' + (index + 1) + '"' + (drafts[key]?.pending || drafts[key]?.deleting ? ' disabled' : '') + '></td>' +
    '<td class="duration ' + (incomplete ? 'warning-text' : '') + '" aria-label="Entry duration">' + (value === null ? (incomplete ? 'Incomplete' : '\u2014') : durationText(value)) + '</td>' +
    '<td class="duration">' + (index === 0 ? dailyTotal : '') + '</td>' +
    '<td><button type="button" data-action="delete" aria-label="Delete entry ' + (index + 1) + ' for ' + esc(dateText(date)) + '" ' + (savedEntry && !drafts[key]?.pending && !drafts[key]?.deleting ? '' : 'disabled') + '>Delete</button>' +
    (drafts[key]?.deleting ? ' <span>Deletion pending</span>' : '') +
    ' <button type="button" data-action="save" aria-label="Save draft for ' + esc(dateText(date)) + '"' + (drafts[key] ? '' : ' hidden') + (drafts[key]?.pending ? ' disabled' : '') + '>Save</button>' +
    ' <button type="button" data-action="discard" aria-label="Discard draft for ' + esc(dateText(date)) + '"' + (drafts[key] ? '' : ' hidden') + (drafts[key]?.pending ? ' disabled' : '') + '>Discard</button></td></tr>');
  });
 });
 byId('entries-body').innerHTML = rows.join('');
 byId('entries-body').querySelectorAll('input').forEach((input) => input.addEventListener('input', rememberRow));
 byId('entries-body').querySelectorAll('[data-action="save"]').forEach((button) => button.addEventListener('click', saveRow));
 byId('entries-body').querySelectorAll('[data-action="discard"]').forEach((button) => button.addEventListener('click', discardDraft));
 byId('entries-body').querySelectorAll('[data-action="delete"]').forEach((button) => button.addEventListener('click', deleteRow));
 updateEntryTotals(visibleEntries);
}
function updateEntryTotals(visibleEntries) {
 const values = visibleEntries.map(minutes).filter((value) => value !== null);
 byId('entry-total').textContent = durationText(values.reduce((sum, value) => sum + value, 0));
 byId('entry-count').textContent = String(values.length);
}
function saveRow(event) {
 saveEntryRow(event, 'entries-error', 'entries');
}
function rememberRow(event) {
 const row = event.target.closest('tr'); const date = row.dataset.date; const id = row.dataset.id; const key = draftKey(date, id);
 const previous = drafts[key];
 drafts[key] = { entry: { date, task: row.querySelector('[data-field="task"]').value, timeIn: row.querySelector('[data-field="timeIn"]').value, timeOut: row.querySelector('[data-field="timeOut"]').value, ...(id ? { id } : {}) }, id, expected: previous ? previous.expected : JSON.parse(row.dataset.expected), requestId: previous?.requestId, pending: false };
 const save = row.querySelector('[data-action="save"]'); if (save) save.hidden = false;
 const discard = row.querySelector('[data-action="discard"]'); if (discard) discard.hidden = false;
}
function deleteRow(event) {
 const row = event.target.closest('tr'); const date = row.dataset.date; const id = row.dataset.id; const key = draftKey(date, id);
 const expected = drafts[key]?.expected || JSON.parse(row.dataset.expected);
 drafts[key] = { entry: drafts[key]?.entry || expected, id, expected, deleting: true, pending: false };
 renderEntries(); renderReport();
}
function discardDraft(event) {
 const row = event.target.closest('tr'); delete drafts[draftKey(row.dataset.date, row.dataset.id)]; setError('entries-error', ''); setError('report-error', ''); renderEntries(); renderReport();
}
function renderSummary() {
 const selected = byId('summary-date').value; const kind = byId('summary-kind').value;
 if (!validDate(selected)) { fieldError(byId('summary-date'), 'entries-error', 'Enter a valid summary date.'); byId('period-total').textContent = '\u2014'; byId('period-count').textContent = '\u2014'; byId('period-range').textContent = ''; return; }
 let start = selected; let end = selected;
 try {
 if (kind === 'weekly') { const weekday = dateObj(selected).getUTCDay(); start = addDays(selected, -((weekday + 6) % 7)); end = addDays(start, 6); }
 if (kind === 'monthly') { start = selected.slice(0, 7) + '-01'; end = periodEnd(start); }
 if (kind === 'yearly') { start = selected.slice(0, 4) + '-01-01'; end = selected.slice(0, 4) + '-12-31'; }
 } catch (error) { fieldError(byId('summary-date'), 'entries-error', error.message); byId('period-total').textContent = '\u2014'; byId('period-count').textContent = '\u2014'; byId('period-range').textContent = ''; return; }
 if (byId('summary-date').getAttribute('aria-invalid') === 'true') { byId('summary-date').removeAttribute('aria-invalid'); setError('entries-error', ''); }
 const completed = allEntries().filter((entry) => entry.date >= start && entry.date <= end).map(minutes).filter((value) => value !== null);
 byId('period-total').textContent = durationText(completed.reduce((sum, value) => sum + value, 0));
 byId('period-count').textContent = String(completed.length);
 byId('period-range').textContent = dateText(start) + ' \u2013 ' + dateText(end);
}
function renderFileTimes() {
 const activeEligible = Boolean(data.activeFile && !data.paused && !data.excluded);
 const files = Object.entries(data.fileTimes || {}).filter(([file, milliseconds]) => Number.isFinite(milliseconds) && milliseconds >= 0 && (milliseconds > 0 || (file === data.activeFile && activeEligible)));
 files.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
 const total = files.reduce((sum, [, milliseconds]) => sum + milliseconds, 0);
 byId('tracked-total').textContent = durationText(Math.floor(total / 60000));
 byId('tracked-file-count').textContent = String(files.length);
 byId('tracked-active-file').textContent = data.activeFile || 'No file active';
 byId('tracking-status').textContent = data.excluded
  ? 'Current file excluded from automatic tracking'
  : data.paused ? 'Automatic tracking paused'
  : data.activeFile ? 'Automatic tracking running' : 'Waiting for a focused local file';
  byId('maintenance-tracking-status').textContent = byId('tracking-status').textContent;
  byId('maintenance-toggle').textContent = data.paused ? 'Resume file tracking' : 'Pause file tracking';
 byId('file-times-body').innerHTML = files.length
  ? files.map(([file, milliseconds]) => '<tr><td class="file">' + esc(file) + '</td><td class="duration">' + durationText(Math.floor(milliseconds / 60000)) + '</td><td>' + (file === data.activeFile ? (data.excluded ? 'Excluded' : data.paused ? 'Paused' : 'Active') : '') + '</td></tr>').join('')
  : '<tr><td colspan="3" class="subtle">No files tracked yet.</td></tr>';
}
function workspaceRows(rows, columns, emptyText) {
 if (!rows.length) return '<tr><td colspan="' + columns + '" class="subtle">' + esc(emptyText) + '</td></tr>';
 return rows.map((row) => '<tr>' + row.map((cell, index) => '<td' + (index > 0 ? ' class="duration"' : '') + '>' + esc(cell) + '</td>').join('') + '</tr>').join('');
}
function renderWorkspaceActivity() {
 const activity = data.workspaceActivity || { status: 'disabled', gitStatus: 'unavailable', gitUnavailableReason: '', workspaces: [] };
 const workspaces = Array.isArray(activity.workspaces) ? activity.workspaces : [];
 if (activity.status === 'unavailable') {
  byId('workspace-activity-status').textContent = 'Workspace activity is unavailable. Existing data was not changed.';
  byId('workspace-activity-content').innerHTML = '';
  return;
 }
 byId('workspace-activity-status').textContent = activity.status === 'disabled'
  ? (workspaces.length ? 'Workspace tracking is off. Saved activity remains available below.' : 'Workspace tracking is off. Enable diarium.workspaceActivity.enabled to start local collection.')
  : (workspaces.length ? 'Workspace tracking is on. Durations update after the next checkpoint.' : 'Workspace tracking is on. No activity has been recorded yet.');
 byId('workspace-activity-content').innerHTML = workspaces.map((workspace) => {
  const branches = Array.isArray(workspace.branches) ? workspace.branches : [];
  const extensions = Array.isArray(workspace.extensions) ? workspace.extensions : [];
  const tasks = Array.isArray(workspace.tasks) ? workspace.tasks : [];
  const debugSessions = Array.isArray(workspace.debugSessions) ? workspace.debugSessions : [];
  const branchEmpty = activity.gitStatus === 'available'
   ? 'No Git branch activity recorded for this workspace.'
   : 'Git branch activity unavailable' + (activity.gitUnavailableReason ? ': ' + activity.gitUnavailableReason : '.');
  return '<article class="workspace-activity-card"><h3>' + esc(workspace.name || 'Unknown workspace') + '</h3>' +
   '<div class="metric workspace-activity-total"><strong>' + esc(workspaceDurationText(workspace.totalSeconds)) + '</strong><span>open duration</span></div>' +
   '<h4>Git branches</h4><div><table aria-label="Git branch activity for ' + esc(workspace.name || 'Unknown workspace') + '"><thead><tr><th scope="col">Branch</th><th scope="col">Duration</th></tr></thead><tbody>' +
   workspaceRows(branches.map((branch) => [branch.name || 'Unknown', workspaceDurationText(branch.totalSeconds)]), 2, branchEmpty) + '</tbody></table></div>' +
   '<h4>Extensions and languages</h4><div><table aria-label="Extension and language activity"><thead><tr><th scope="col">Extension</th><th scope="col">Language</th><th scope="col">Edits</th><th scope="col">Saves</th></tr></thead><tbody>' +
   workspaceRows(extensions.map((extension) => [extension.displayName || 'Unknown', extension.languageId || 'Unknown', String(extension.editCount || 0), String(extension.saveCount || 0)]), 4, 'No extension or language activity recorded.') + '</tbody></table></div>' +
   '<h4>Tasks</h4><div><table aria-label="Task executions"><thead><tr><th scope="col">Task</th><th scope="col">Executions</th><th scope="col">Duration</th></tr></thead><tbody>' +
   workspaceRows(tasks.map((task) => [task.name || 'Unknown', String(task.executionCount || 0), workspaceDurationText(task.totalSeconds)]), 3, 'No task executions recorded.') + '</tbody></table></div>' +
   '<h4>Debug sessions</h4><div><table aria-label="Debug sessions"><thead><tr><th scope="col">Session</th><th scope="col">Executions</th><th scope="col">Duration</th></tr></thead><tbody>' +
   workspaceRows(debugSessions.map((session) => [session.name || 'Unknown', String(session.executionCount || 0), workspaceDurationText(session.totalSeconds)]), 3, 'No debug sessions recorded.') + '</tbody></table></div></article>';
 }).join('');
}
function renderReport() {
 const start = data.periodStart; const end = data.periodEnd;
 byId('period-start').value = periodDraft ? periodDraft.start : start; byId('period-end').value = periodDraft ? periodDraft.end : end;
 byId('hourly-rate').value = rateDraft ? rateDraft.value : (data.hourlyRate === null ? '' : String(data.hourlyRate));
 byId('save-period').hidden = byId('discard-period').hidden = !periodDraft;
 byId('save-rate').hidden = byId('discard-rate').hidden = !rateDraft;
 byId('period-start').disabled = byId('period-end').disabled = byId('save-period').disabled = byId('discard-period').disabled = Boolean(periodDraft?.pending);
 byId('hourly-rate').disabled = byId('save-rate').disabled = byId('discard-rate').disabled = Boolean(rateDraft?.pending);
 byId('report-title').textContent = 'Period report: ' + dateText(start) + ' to ' + dateText(end);
 let total = 0; const loggedDates = new Set(); const rows = [];
 for (let date = start; date <= end;) {
	const entries = entriesFor(date);
	const records = entries.length ? entries : [{ date, task: '', timeIn: '', timeOut: '' }];
	const completed = entries.map(minutes).filter((value) => value !== null);
	const dailyMinutes = completed.reduce((sum, value) => sum + value, 0);
	const dailyTotal = durationText(dailyMinutes);
	if (completed.length) { total += dailyMinutes; loggedDates.add(date); }
	for (const [index, original] of records.entries()) {
		const key = draftKey(date, original.id);
		const entry = drafts[key]?.entry || original;
		const value = minutes(entry);
		const incomplete = Boolean(entry.timeIn) !== Boolean(entry.timeOut);
		const weekday = dateObj(date).getUTCDay();
		const savedEntry = original.id ? original : null;
		const disabled = drafts[key]?.pending || drafts[key]?.deleting ? ' disabled' : '';
		rows.push('<tr data-date="' + date + '" data-id="' + esc(original.id || '') + '" data-expected="' + esc(JSON.stringify(savedEntry)) + '" class="' + (incomplete ? 'incomplete ' : '') + (weekday === 0 || weekday === 6 ? 'weekend' : '') + '"><td class="date">' + esc(date) + '</td><td>' + esc(new Intl.DateTimeFormat(undefined, { weekday: 'long', timeZone: 'UTC' }).format(dateObj(date))) + '</td><td class="task">' + (index === 0 ? holidayLabels(date) : '') + '<input data-field="task" value="' + esc(entry.task) + '" maxlength="240" aria-describedby="report-error" aria-label="Activity for ' + esc(dateText(date)) + ', entry ' + (index + 1) + '"' + disabled + '> ' + (drafts[key]?.deleting ? '<span class="screen-only">Deletion pending</span> ' : '') + '<button type="button" class="screen-only" data-action="save" aria-label="Save draft for ' + esc(dateText(date)) + '"' + (drafts[key] ? '' : ' hidden') + (drafts[key]?.pending ? ' disabled' : '') + '>Save</button> <button type="button" class="screen-only" data-action="discard" aria-label="Discard draft for ' + esc(dateText(date)) + '"' + (drafts[key] ? '' : ' hidden') + (drafts[key]?.pending ? ' disabled' : '') + '>Discard</button><span class="print-task"></span></td><td><input data-field="timeIn" type="time" step="60" value="' + esc(entry.timeIn) + '" aria-describedby="report-error" aria-label="Time In for ' + esc(dateText(date)) + ', entry ' + (index + 1) + '"' + disabled + '><span class="print-time">' + esc(entry.timeIn) + '</span></td><td><input data-field="timeOut" type="time" step="60" value="' + esc(entry.timeOut) + '" aria-describedby="report-error" aria-label="Time Out for ' + esc(dateText(date)) + ', entry ' + (index + 1) + '"' + disabled + '><span class="print-time">' + esc(entry.timeOut) + '</span></td><td class="duration">' + (value === null ? (incomplete ? 'Incomplete' : '\u2014') : durationText(value)) + '</td><td class="duration">' + (index === 0 ? dailyTotal : '') + '</td></tr>');
	}
  if (date === end) break;
  date = addDays(date, 1);
 }
 byId('report-body').innerHTML = rows.join('');
 byId('report-body').querySelectorAll('input').forEach((input) => input.addEventListener('input', rememberRow));
 byId('report-body').querySelectorAll('[data-action="save"]').forEach((button) => button.addEventListener('click', saveReportRow));
 byId('report-body').querySelectorAll('[data-action="discard"]').forEach((button) => button.addEventListener('click', discardDraft));
 byId('report-body').querySelectorAll('tr').forEach((row) => row.querySelector('.print-task').textContent = row.querySelector('[data-field="task"]').value);
 const days = loggedDates.size;
 byId('report-days').textContent = days + (days === 1 ? ' day logged' : ' days logged') + (Object.values(drafts).some((draft) => draft.entry.date >= start && draft.entry.date <= end) ? ' (saved entries only; drafts excluded)' : '');
 const rate = data.hourlyRate;
 const estimate = total / 60 * rate;
 byId('print-summary').innerHTML = '<div class="metric"><strong>' + durationText(total) + '</strong><span>Total hours</span></div><div class="metric"><strong>' + days + '</strong><span>Days logged</span></div>' + (rate === null ? '' : '<div class="metric screen-only"><strong>' + (Number.isFinite(estimate) ? new Intl.NumberFormat(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: false }).format(estimate) : 'Estimate exceeds supported range') + '</strong><span>Estimated value (informational)</span></div>');
}
function saveReportRow(event) {
 saveEntryRow(event, 'report-error', 'report');
}
function saveEntryRow(event, errorId, view) {
 const row = event.target.closest('tr'); const fields = { task: row.querySelector('[data-field="task"]'), timeIn: row.querySelector('[data-field="timeIn"]'), timeOut: row.querySelector('[data-field="timeOut"]') };
 const entry = { date: row.dataset.date, task: fields.task.value.trim(), timeIn: fields.timeIn.value, timeOut: fields.timeOut.value };
 const id = row.dataset.id; const key = draftKey(entry.date, id); const draft = drafts[key]; const expected = draft ? draft.expected : JSON.parse(row.dataset.expected);
 if (draft?.pending) return;
 if (draft?.deleting) {
  draft.pending = true; renderEntries(); renderReport();
  vscode.postMessage({ type: 'deleteEntry', date: entry.date, id, expected, view }); return;
 }
 const requestId = id ? undefined : 'row-' + (++nextRequestId);
 drafts[key] = { entry, id, expected, requestId, pending: false };
 if (!validateRow(entry, fields, errorId, true)) return;
 if (!id && !entry.task && !entry.timeIn && !entry.timeOut) { delete drafts[key]; renderEntries(); renderReport(); return; }
 drafts[key].pending = true;
 if (id && !entry.task && !entry.timeIn && !entry.timeOut) drafts[key].deleting = true;
 renderEntries(); renderReport();
 vscode.postMessage(id
  ? { type: 'saveEntry', entry, id, expected, view }
  : { type: 'createEntry', entry, requestId, view });
}
function render() { renderEntries(); renderSummary(); renderReport(); renderHolidays(); renderFileTimes(); renderWorkspaceActivity(); }
function setView(view, focusTab = false) {
 if (view === 'entries' && byId('entries-view').hidden) renderEntries();
 if (view === 'report' && byId('report-view').hidden) renderReport();
 byId('entries-view').hidden = view !== 'entries'; byId('report-view').hidden = view !== 'report'; byId('holidays-view').hidden = view !== 'holidays'; byId('file-times-view').hidden = view !== 'file-times'; byId('workspace-activity-view').hidden = view !== 'workspace-activity'; byId('maintenance-view').hidden = view !== 'maintenance';
 byId('entries-tab').setAttribute('aria-selected', String(view === 'entries')); byId('report-tab').setAttribute('aria-selected', String(view === 'report')); byId('holidays-tab').setAttribute('aria-selected', String(view === 'holidays')); byId('file-times-tab').setAttribute('aria-selected', String(view === 'file-times')); byId('workspace-activity-tab').setAttribute('aria-selected', String(view === 'workspace-activity')); byId('maintenance-tab').setAttribute('aria-selected', String(view === 'maintenance'));
 const tabs = ['entries', 'report', 'holidays', 'file-times', 'workspace-activity', 'maintenance'];
 tabs.forEach((name) => byId(name + '-tab').tabIndex = name === view ? 0 : -1);
 if (focusTab) byId(view + '-tab').focus();
}
const tabNames = ['entries', 'report', 'holidays', 'file-times', 'workspace-activity', 'maintenance'];
tabNames.forEach((name, index) => {
 const tab = byId(name + '-tab');
 tab.addEventListener('click', () => setView(name, true));
 tab.addEventListener('keydown', (event) => {
  let next = index;
  if (event.key === 'ArrowRight') next = (index + 1) % tabNames.length;
  else if (event.key === 'ArrowLeft') next = (index - 1 + tabNames.length) % tabNames.length;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = tabNames.length - 1;
  else return;
  event.preventDefault();
  setView(tabNames[next], true);
 });
});
const maintenanceActions = [
 ['maintenance-import', 'time-tracker.importTimesheet'],
 ['maintenance-export', 'time-tracker.exportTimesheet'],
 ['maintenance-toggle', 'time-tracker.toggleTracking'],
 ['maintenance-exclusions', 'time-tracker.manageExclusions'],
 ['maintenance-reset', 'time-tracker.resetFileTimes'],
 ['maintenance-workspace-export', 'time-tracker.exportWorkspaceActivity'],
 ['maintenance-workspace-reset', 'time-tracker.resetWorkspaceActivity'],
 ['maintenance-timer', 'time-tracker.showFloatingTimer'],
 ['maintenance-card', 'time-tracker.openTimeCard']
];
const maintenanceButtons = [...maintenanceActions.map(([id]) => id), 'maintenance-outlook'];
function setMaintenanceBusy(busy) {
 maintenanceActionPending = busy;
 maintenanceButtons.forEach((id) => { byId(id).disabled = busy; });
}
maintenanceActions.forEach(([id, command]) => byId(id).addEventListener('click', () => {
 if (maintenanceActionPending) return;
 setMaintenanceBusy(true);
 byId('maintenance-error').textContent = '';
 vscode.postMessage({ type: 'maintenanceAction', command });
}));
byId('maintenance-outlook').addEventListener('click', () => {
 if (maintenanceActionPending) return;
 setMaintenanceBusy(true);
 byId('maintenance-error').textContent = '';
 vscode.postMessage({ type: 'importOutlookCalendar', view: 'maintenance' });
});
byId('holiday-date').value = localDateValue();
byId('holiday-form').addEventListener('submit', (event) => {
 event.preventDefault();
 const date = byId('holiday-date'); const name = byId('holiday-name');
 if (!validDate(date.value) || date.validity.badInput) { fieldError(date, 'holidays-error', 'Enter a valid holiday date.', true); return; }
 if (!name.value.trim() || name.value.length > 240 || /[\\x00-\\x1f\\x7f]/.test(name.value)) { fieldError(name, 'holidays-error', 'Enter a holiday name of up to 240 characters without control characters.', true); return; }
 date.removeAttribute('aria-invalid'); name.removeAttribute('aria-invalid'); setError('holidays-error', '');
 vscode.postMessage({ type: 'addHoliday', holiday: { date: date.value, name: name.value.trim() }, view: 'holidays' });
});
byId('year-select').addEventListener('change', renderEntries);
byId('summary-kind').addEventListener('change', renderSummary);
byId('summary-date').value = localDateValue();
byId('summary-date').addEventListener('change', renderSummary);
byId('filter-date').addEventListener('change', () => { if (validDate(byId('filter-date').value)) { byId('filter-date').removeAttribute('aria-invalid'); renderYearSelect(); byId('year-select').value = String(Number(byId('filter-date').value.slice(0, 4))); } renderEntries(); });
byId('filter-task').addEventListener('input', renderEntries);
byId('clear-filters').addEventListener('click', () => { byId('filter-date').value = ''; byId('filter-task').value = ''; renderEntries(); });
byId('add-date').value = localDateValue();
byId('add-form').addEventListener('submit', (event) => {
 event.preventDefault();
 const submit = byId('add-submit');
 if (submit.disabled) return;
 const fields = { date: byId('add-date'), task: byId('add-task'), timeIn: byId('add-in'), timeOut: byId('add-out') };
 const entry = { date: fields.date.value, task: fields.task.value.trim(), timeIn: fields.timeIn.value, timeOut: fields.timeOut.value };
 if (!validateRow(entry, fields, 'entries-error', false)) return;
 const requestId = 'form-' + (++nextRequestId);
 pendingFormEntries[requestId] = entry;
 submit.disabled = true;
 vscode.postMessage({ type: 'createEntry', entry, requestId });
});
function rememberPeriod() {
 periodDraft = { start: byId('period-start').value, end: byId('period-end').value, expectedStart: periodDraft ? periodDraft.expectedStart : data.periodStart, expectedEnd: periodDraft ? periodDraft.expectedEnd : data.periodEnd, pending: false };
 byId('save-period').hidden = byId('discard-period').hidden = false;
}
byId('period-start').addEventListener('input', rememberPeriod);
byId('period-end').addEventListener('input', rememberPeriod);
byId('save-period').addEventListener('click', () => {
 const start = byId('period-start'); const end = byId('period-end');
 if (!periodDraft) rememberPeriod();
 periodDraft.start = start.value; periodDraft.end = end.value;
 if (!validDate(start.value)) { fieldError(start, 'report-error', 'Enter a valid period start date.', true); return; }
 if (!validDate(end.value)) { fieldError(end, 'report-error', 'Enter a valid period end date.', true); return; }
 if (end.value < start.value) { fieldError(end, 'report-error', 'Period end must be on or after period start.', true); return; }
 start.removeAttribute('aria-invalid'); end.removeAttribute('aria-invalid'); setError('report-error', ''); periodDraft.pending = true; renderReport();
 vscode.postMessage({ type: 'setPeriod', periodStart: start.value, periodEnd: end.value, expectedStart: periodDraft.expectedStart, expectedEnd: periodDraft.expectedEnd });
});
byId('hourly-rate').addEventListener('input', () => {
 rateDraft = { value: byId('hourly-rate').value, expectedValue: rateDraft ? rateDraft.expectedValue : data.hourlyRate, pending: false };
 byId('save-rate').hidden = byId('discard-rate').hidden = false;
});
byId('save-rate').addEventListener('click', () => {
 const input = byId('hourly-rate'); const value = input.value;
 rateDraft = rateDraft || { value, expectedValue: data.hourlyRate, pending: false }; rateDraft.value = value;
 if (input.validity.badInput || (value !== '' && (!Number.isFinite(Number(value)) || Number(value) < 0))) { fieldError(input, 'report-error', 'Enter a valid hourly rate of zero or more.', true); return; }
 input.removeAttribute('aria-invalid'); setError('report-error', ''); rateDraft.pending = true; renderReport();
 vscode.postMessage({ type: 'setHourlyRate', value, expectedValue: rateDraft.expectedValue });
});
byId('discard-period').addEventListener('click', () => { periodDraft = null; byId('period-start').removeAttribute('aria-invalid'); byId('period-end').removeAttribute('aria-invalid'); setError('report-error', ''); renderReport(); });
byId('discard-rate').addEventListener('click', () => { rateDraft = null; setError('report-error', ''); renderReport(); });
byId('print-button').addEventListener('click', () => {
 if (Object.keys(drafts).length || periodDraft || rateDraft) { setError('report-error', 'Save or discard unsaved changes before exporting the report.'); return; }
 vscode.postMessage({ type: 'requestReportAction' });
});
window.addEventListener('message', (event) => {
 const message = event.data;
 if (message.type === 'holidayAdded') {
  if (byId('holiday-date').value === message.holiday.date && byId('holiday-name').value.trim() === message.holiday.name) byId('holiday-name').value = '';
  setError('holidays-error', '');
  return;
 }
 if (message.type === 'entryCreated') {
  const key = Object.keys(drafts).find((candidate) => drafts[candidate].requestId === message.requestId);
  if (key) {
   const draft = drafts[key];
   if (sameEntry({ ...draft.entry, id: message.entry.id }, message.entry)) delete drafts[key];
   else {
    delete drafts[key];
    draft.id = message.entry.id; draft.expected = message.entry; draft.requestId = undefined; draft.pending = false;
    drafts[draftKey(draft.entry.date, draft.id)] = draft;
   }
  }
  const formEntry = pendingFormEntries[message.requestId];
  if (formEntry) {
   delete pendingFormEntries[message.requestId];
   byId('add-submit').disabled = false;
   if (byId('add-date').value === formEntry.date && byId('add-task').value.trim() === formEntry.task &&
    byId('add-in').value === formEntry.timeIn && byId('add-out').value === formEntry.timeOut) {
    byId('add-task').value = ''; byId('add-in').value = ''; byId('add-out').value = '';
   }
  }
  const active = document.activeElement;
  if (active && active.closest('tr[data-date]') && drafts[draftKey(active.closest('tr[data-date]').dataset.date, active.closest('tr[data-date]').dataset.id)]) {
   renderPending = true; renderFileTimes();
  } else { renderYearSelect(); render(); }
  return;
 }
 if (message.type === 'state' || message.type === 'saved') {
  data = message.data;
  Object.keys(drafts).forEach((key) => {
   const draft = drafts[key];
   const saved = draft.id ? entriesFor(draft.entry.date).find((entry) => entry.id === draft.id) : undefined;
   if ((draft.pending && draft.deleting && !saved) || (draft.pending && saved && sameEntry(saved, { ...draft.entry, id: draft.id }))) delete drafts[key];
  });
  if (Object.keys(drafts).some((key) => drafts[key].id && !sameEntry(drafts[key].expected, entriesFor(drafts[key].entry.date).find((entry) => entry.id === drafts[key].id)))) {
   const text = 'An entry changed elsewhere. Your draft is retained; copy it or discard it before editing the latest entry.';
   setError('entries-error', text); setError('report-error', text);
  }
  if (periodDraft?.pending && periodDraft.start === data.periodStart && periodDraft.end === data.periodEnd) periodDraft = null;
  if (rateDraft?.pending && (rateDraft.value === '' ? null : Number(rateDraft.value)) === data.hourlyRate) rateDraft = null;
  if ((periodDraft && (periodDraft.expectedStart !== data.periodStart || periodDraft.expectedEnd !== data.periodEnd)) || (rateDraft && rateDraft.expectedValue !== data.hourlyRate)) setError('report-error', 'A setting changed elsewhere. Your draft is retained; copy it or discard it before editing the latest value.');
  const active = document.activeElement;
  if (active && ((active.closest('tr[data-date]') && drafts[draftKey(active.closest('tr[data-date]').dataset.date, active.closest('tr[data-date]').dataset.id)]) || ((active.id === 'period-start' || active.id === 'period-end') && periodDraft) || (active.id === 'hourly-rate' && rateDraft))) { renderPending = true; renderFileTimes(); }
  else { renderYearSelect(); render(); }
 }
 if (message.type === 'fileTimes') { data.fileTimes = message.data.fileTimes; data.activeFile = message.data.activeFile; data.paused = message.data.paused; data.excluded = message.data.excluded; data.activeEligible = message.data.activeEligible; renderFileTimes(); }
 if (message.type === 'workspaceActivity') { data.workspaceActivity = message.data; renderWorkspaceActivity(); }
 if (message.type === 'maintenanceActionComplete') { setMaintenanceBusy(false); }
 if (message.type === 'maintenanceActionError') {
  setMaintenanceBusy(false);
  byId('maintenance-error').textContent = message.message;
 }
 if (message.type === 'error') {
  if (message.requestId && Object.hasOwn(pendingFormEntries, message.requestId)) {
   delete pendingFormEntries[message.requestId];
   byId('add-submit').disabled = false;
  }
  if (message.operation === 'saveEntry' || message.operation === 'deleteEntry' || message.operation === 'createEntry') {
   const draft = Object.values(drafts).find((item) => message.operation === 'createEntry'
    ? item.requestId === message.requestId : item.id === message.id);
   if (draft) draft.pending = false;
  }
  if (message.operation === 'setPeriod' && periodDraft) periodDraft.pending = false;
  if (message.operation === 'setHourlyRate' && rateDraft) rateDraft.pending = false;
  setError(message.view === 'report' ? 'report-error' : message.view === 'holidays' ? 'holidays-error' : 'entries-error', message.message);
  if (Object.keys(drafts).length || periodDraft || rateDraft) {
   vscode.postMessage({ type: 'ready' });
   const active = document.activeElement;
   if (active && (active.closest('tr[data-date]') || active.id === 'period-start' || active.id === 'period-end' || active.id === 'hourly-rate')) renderPending = true;
   else { renderEntries(); renderReport(); }
  }
 }
});
document.addEventListener('focusout', () => {
 if (renderPending) setTimeout(() => { if (renderPending) { renderPending = false; renderYearSelect(); render(); } }, 0);
});
vscode.postMessage({ type: 'ready' });
</script>
</body>
</html>`}function qe(t){if(!U(t.date))return"Enter a valid holiday date.";if(typeof t.name!="string"||!t.name.trim()||t.name.length>240||/[\x00-\x1f\x7f]/.test(t.name))return"Enter a holiday name of up to 240 characters without control characters."}function U(t){if(typeof t!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(t)||t.startsWith("0000-"))return!1;let[e,r,a]=t.split("-").map(Number),i=new Date(`${t}T00:00:00Z`);return i.getUTCFullYear()===e&&i.getUTCMonth()===r-1&&i.getUTCDate()===a}function Ae(t){return!!/^([01]\d|2[0-3]):[0-5]\d$/.test(t)}function ze(t){if(!Ae(t.timeIn)||!Ae(t.timeOut))return;let[e,r]=t.timeIn.split(":").map(Number),[a,i]=t.timeOut.split(":").map(Number),s=e*60+r,u=a*60+i;return u<s&&(u+=1440),u-s}function yt(t){return[...t].sort((e,r)=>e.timeIn?r.timeIn?e.timeIn.localeCompare(r.timeIn):-1:r.timeIn?1:0)}function ht(t){if(typeof t!="string"||!t.trim())throw new Error("The Outlook calendar file is empty.");let e=t.replace(/\r\n/g,`
`).replace(/\r/g,`
`).split(`
`),r=[];for(let l of e)/^[ \t]/.test(l)&&r.length?r[r.length-1]+=l.slice(1):r.push(l);function a(l){let f=l.indexOf(":");if(f<0)return{name:"",params:"",value:""};let y=l.slice(0,f).split(";");return{name:(y.shift()??"").toUpperCase(),params:y.join(";").toUpperCase(),value:l.slice(f+1)}}function i(l){return l.replace(/\\([nN])/g,`
`).replace(/\\,/g,",").replace(/\\;/g,";").replace(/\\\\/g,"\\").trim()}function s(l,f){let c=f.includes("VALUE=DATE")||/^\d{8}$/.test(l),y,k,D,$=0,I=0;if(c){let S=/^(\d{4})(\d{2})(\d{2})$/.exec(l);if(!S)return;y=S[1]?Number(S[1]):0,k=Number(S[2]),D=Number(S[3])}else{let S=/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})?Z?$/.exec(l);if(!S)return;if(y=Number(S[1]),k=Number(S[2]),D=Number(S[3]),$=Number(S[4]),I=Number(S[5]),l.endsWith("Z")){let V=new Date(Date.UTC(y,k-1,D,$,I));y=V.getFullYear(),k=V.getMonth()+1,D=V.getDate(),$=V.getHours(),I=V.getMinutes()}}let N=`${String(y).padStart(4,"0")}-${String(k).padStart(2,"0")}-${String(D).padStart(2,"0")}`;if(U(N))return{date:N,time:c?"":`${String($).padStart(2,"0")}:${String(I).padStart(2,"0")}`,allDay:c}}let u=[];for(let l=0;l<r.length;l++){if(r[l].toUpperCase()!=="BEGIN:VEVENT")continue;let f=[];for(l++;l<r.length&&r[l].toUpperCase()!=="END:VEVENT";l++)f.push(r[l]);let c=f.map(a);if(c.some(S=>S.name==="STATUS"&&S.value.trim().toUpperCase()==="CANCELLED"))continue;let y=c.find(S=>S.name==="SUMMARY"),k=c.find(S=>S.name==="DTSTART");if(!k)continue;let D=s(k.value.trim(),k.params);if(!D)continue;let $=c.find(S=>S.name==="DTEND"),I=$?s($.value.trim(),$.params):void 0,N=y?i(y.value):"Untitled calendar event";N&&(D.allDay?u.push({date:D.date,task:N,timeIn:"",timeOut:""}):I&&!I.allDay&&u.push({date:D.date,task:N,timeIn:D.time,timeOut:I.time}))}return u}function gt(t,e){if(!U(t)||!Number.isSafeInteger(e))throw new RangeError("Enter a valid calendar date and day offset.");let r=new Date(`${t}T00:00:00Z`);return r.setUTCDate(r.getUTCDate()+e),vt(r)}function vt(t){if(!Number.isFinite(t.getTime())||t.getUTCFullYear()<1||t.getUTCFullYear()>9999)throw new RangeError("Date is outside the supported four-digit calendar range.");return t.toISOString().slice(0,10)}function Ce(t){if(!U(t))throw new RangeError("Enter a valid period start date.");let[e,r,a]=t.split("-").map(Number),i=new Date(`${t}T00:00:00Z`);i.setUTCDate(1),i.setUTCFullYear(e,r+1,0);let s=i.getUTCDate();return i.setUTCDate(Math.min(a,s)-1),vt(i)}function we(t){if(!U(t.date))return"Enter a valid calendar date.";if(typeof t.task!="string"||!t.task.trim())return"Enter an activity description.";if(typeof t.timeIn!="string"||t.timeIn&&!Ae(t.timeIn))return"Time In must use 24-hour HH:mm format.";if(typeof t.timeOut!="string"||t.timeOut&&!Ae(t.timeOut))return"Time Out must use 24-hour HH:mm format."}function _(t){return`${Math.floor(t/60)}h ${String(t%60).padStart(2,"0")}m`}var bt=ie(require("pdfkit"));function Fe(t){let[e,r,a]=t.split("-").map(Number),i=new Date(0);return i.setUTCFullYear(e,r-1,a),new Intl.DateTimeFormat("en",{day:"2-digit",month:"short",year:"numeric",timeZone:"UTC"}).format(i)}function vr(t){let e=new Date(`${t}T00:00:00Z`),r=new Intl.DateTimeFormat("en",{weekday:"short",timeZone:"UTC"}).format(e);return e.getUTCDay()===0||e.getUTCDay()===6?`${r} (Weekend)`:r}function br(t,e){return yt(t[e]??[])}function Ve(t){return new Promise((e,r)=>{if(!U(t.periodStart))throw new Error("Cannot generate PDF: invalid period start date.");if(t.hourlyRate!==null&&(!Number.isFinite(t.hourlyRate)||t.hourlyRate<0))throw new Error("Cannot generate PDF: hourly rate must be finite and non-negative.");let a;try{a=t.periodEnd===void 0?Ce(t.periodStart):t.periodEnd}catch{throw new Error("Cannot generate PDF: period end is outside the supported calendar.")}if(!U(a)||a<t.periodStart)throw new Error("Cannot generate PDF: invalid period end or period end precedes period start.");let i=new bt.default({layout:"landscape",size:"A4",margins:{top:28,bottom:28,left:28,right:28},compress:!0}),s=[];i.on("data",x=>s.push(x)),i.on("error",r),i.on("end",()=>e(Buffer.concat(s)));let u=i.page.width-i.page.margins.left-i.page.margins.right,l=[70,70,u-70-70-48-48-60-70,48,48,60,70],f=3;i.font("Helvetica").fontSize(7.5);let c=i.currentLineHeight(!0),y=2,k=[],D=0,$=new Set;for(let x=t.periodStart;;x=gt(x,1)){let O=br(t.entries,x),j=(t.holidays??[]).filter(C=>C.date===x),q=O.length?O:[{date:x,task:"",timeIn:"",timeOut:""}],B=O.map(ze).filter(C=>C!==void 0),z=B.reduce((C,P)=>C+P,0),R=_(z);B.length&&($.add(x),D+=z);for(let[C,P]of q.entries()){if(O.length){let H=we(P);if(P.date!==x||H)throw new Error(`Cannot generate PDF: invalid entry for ${x}. ${H??"Entry date does not match."}`)}if(/[^\x20-\x7e]/.test(P.task))throw new Error(`Cannot generate PDF: activity for ${x} contains unsupported characters; only printable ASCII is supported.`);let se=C===0?j.map(H=>`Public holiday: ${H.name}`):[];if(se.some(H=>/[^\x20-\x7e]/.test(H)))throw new Error(`Cannot generate PDF: holiday for ${x} contains unsupported characters; only printable ASCII is supported.`);let G=[];for(let H of[...se,P.task]){let Y="";for(let K of H){if(i.widthOfString(Y+K)>l[2]-f*2){if(!Y)throw new Error(`Cannot generate PDF: activity for ${x} cannot fit in the activity column.`);G.push(Y),Y=""}Y+=K}(Y||!G.length)&&G.push(Y)}let me=ze(P),Q=!!P.timeIn!=!!P.timeOut,de=new Date(`${x}T00:00:00Z`).getUTCDay()%6===0;k.push({values:[Fe(x),vr(x),P.task,P.timeIn,P.timeOut,me===void 0?Q?"INCOMPLETE":"":_(me),C===0?R:""],taskLines:G,fill:Q?"#fff2cc":de?"#eeeeee":"#ffffff"})}if(x===a)break}let I=`Total hours: ${_(D)}     Days logged: ${$.size}`,N=`Generated ${Fe(new Date().toISOString().slice(0,10))}. Weekend and incomplete entries are labeled.`,S=["Date","Day","Activity","Time In","Time Out","Entry duration","Daily total"],V=`Reporting period: ${Fe(t.periodStart)} to ${Fe(a)}`,st=c+y,Te=22+c;if(i.font("Helvetica-Bold").fontSize(7.5),S.some((x,O)=>i.widthOfString(x)>l[O]-f*2))throw new Error("Cannot generate PDF: a column heading does not fit.");i.font("Helvetica").fontSize(7.5);for(let x of k)if(x.values.some((O,j)=>j!==2&&i.widthOfString(O)>l[j]-f*2))throw new Error("Cannot generate PDF: a report value does not fit in its column.");if(i.widthOfString(N)>u)throw new Error("Cannot generate PDF: report summary does not fit on the page.");if(i.font("Helvetica-Bold").fontSize(9),i.widthOfString(I)>u)throw new Error("Cannot generate PDF: report summary does not fit on the page.");if(i.font("Helvetica").fontSize(9),i.widthOfString(V)>u)throw new Error("Cannot generate PDF: period does not fit on the page.");let X=i.page.margins.left,A=0,oe=!1,je=(x,O,j,q=!1)=>{let B=c+y,z=X;i.rect(z,A,u,B).fill(j);for(let R=0;R<x.length;R++){let C=l[R];i.rect(z,A,C,B).lineWidth(.35).stroke("#999999"),i.font(q?"Helvetica-Bold":"Helvetica").fontSize(7.5).fillColor("#222222"),i.text(R===2?O[0]:x[R],z+f,A+y/2,{lineBreak:!1}),z+=C}A+=B},ue=()=>{oe?i.addPage():oe=!0,A=i.page.margins.top,i.font("Helvetica-Bold").fontSize(14).fillColor("#202020").text("Time Tracker",X,A,{lineBreak:!1}),A+=20,i.font("Helvetica").fontSize(9).fillColor("#333333").text(V,X,A,{lineBreak:!1}),A+=16,je(S,[S[2]],"#dddddd",!0)};ue();let pe=()=>i.page.height-i.page.margins.bottom,dt=()=>Math.max(1,Math.floor((pe()-A-y)/c));for(let x of k){let O=0,j=!0;for(;O<x.taskLines.length;){let q=Math.min(x.taskLines.length-O,dt());if(A+q*c+y>pe()){ue();continue}let B=x.taskLines.slice(O,O+q),z=j?x.values:[x.values[0],x.values[1],"","","","",""],R=X,C=q*c+y;i.rect(R,A,u,C).fill(x.fill);for(let P=0;P<z.length;P++){let se=l[P];i.rect(R,A,se,C).lineWidth(.35).stroke("#999999"),i.font("Helvetica").fontSize(7.5).fillColor("#222222"),(P===2?B:[z[P]]).forEach((G,me)=>{i.text(G,R+f,A+y/2+me*c,{lineBreak:!1})}),R+=se}A+=C,O+=q,j=!1,O<x.taskLines.length&&ue()}}A+Te>pe()&&ue(),A+=8,i.font("Helvetica-Bold").fontSize(9).fillColor("#202020").text(I,X,A,{lineBreak:!1}),A+=14,i.font("Helvetica").fontSize(7.5).fillColor("#555555").text(N,X,A,{lineBreak:!1}),i.end()})}var wt=require("node:perf_hooks");function Re(t){return{total:Object.values(t.fileTimes).reduce((e,r)=>e+r,0),current:t.activeFile&&Object.hasOwn(t.fileTimes,t.activeFile)?t.fileTimes[t.activeFile]:0}}function wr(t){if(t===void 0)return{};if(!t||typeof t!="object"||Array.isArray(t))throw new Error("Invalid stored file time data: expected an object of file paths and durations.");let e=Object.getPrototypeOf(t),r=e&&Object.getOwnPropertyDescriptor(e,"constructor")?.value;if(e!==null&&(Object.getPrototypeOf(e)!==null||typeof r!="function"||Function.prototype.toString.call(r)!==Function.prototype.toString.call(Object)))throw new Error("Invalid stored file time data: expected an object of file paths and durations.");let a=Object.create(null);for(let[i,s]of Object.entries(t)){if(!i||typeof s!="number"||!Number.isFinite(s)||s<0)throw new Error(`Invalid stored file time data for ${JSON.stringify(i)}: expected a non-negative finite duration.`);a[i]=s}return{...a}}var Oe=class{constructor(e,r,a=()=>wt.performance.now(),i=[]){this.persistFileTimes=r;this.now=a;Object.assign(this.fileTimes,wr(e)),this.excludedFiles=new Set(i)}persistFileTimes;now;fileTimes=Object.create(null);activeFile;startedAt;paused=!1;writeQueue=Promise.resolve();pendingSnapshots=new Set;excludedFiles;setActiveFile(e){let r=this.now();return this.accrueTime(r),this.activeFile=e||void 0,this.startedAt=this.isTracking()?r:void 0,this.persist()}setPaused(e){let r=this.now();return this.accrueTime(r),this.paused=e,this.startedAt=this.isTracking()?r:void 0,this.persist()}isExcluded(e){return this.excludedFiles.has(e)}setExcludedFiles(e){let r=this.now();return this.accrueTime(r),this.excludedFiles=new Set(e),this.startedAt=this.isTracking()?r:void 0,this.persist()}reset(){this.accrueTime(this.now());let e={...this.fileTimes},r=[...this.excludedFiles];this.pendingSnapshots.add(e);let a=this.writeQueue.then(async()=>{try{await this.persistFileTimes({},r)}catch(i){try{await this.persistFileTimes({...this.fileTimes},[...this.excludedFiles])}catch(s){throw new Error(`File time reset failed: ${String(i)}; recovery write failed: ${String(s)}. Retry saving file times.`)}throw i}this.subtractBaseline(this.fileTimes,e);for(let i of this.pendingSnapshots)i!==e&&this.subtractBaseline(i,e)}).finally(()=>this.pendingSnapshots.delete(e));return this.writeQueue=a.then(()=>{},()=>{}),a}checkpoint(){return this.accrueTime(this.now()),this.persist()}snapshot(){let e={...this.fileTimes};this.activeFile&&this.startedAt!==void 0&&Object.defineProperty(e,this.activeFile,{value:(this.fileTimes[this.activeFile]??0)+Math.max(0,this.now()-this.startedAt),enumerable:!0,configurable:!0,writable:!0});for(let[r,a]of Object.entries(e))a===0&&!(r===this.activeFile&&this.isTracking())&&delete e[r];return{fileTimes:e,activeFile:this.activeFile??null,paused:this.paused}}isTracking(){return!!this.activeFile&&!this.paused&&!this.excludedFiles.has(this.activeFile)}accrueTime(e){this.activeFile&&this.startedAt!==void 0&&(this.fileTimes[this.activeFile]=(this.fileTimes[this.activeFile]??0)+Math.max(0,e-this.startedAt)),this.startedAt=this.isTracking()?e:void 0}subtractBaseline(e,r){for(let[a,i]of Object.entries(r))if(Object.hasOwn(e,a)){let s=e[a]-i;s>0?e[a]=s:delete e[a]}}persist(){let e={...this.fileTimes},r=[...this.excludedFiles];this.pendingSnapshots.add(e);let a=this.writeQueue.then(()=>this.persistFileTimes({...e},r)).finally(()=>this.pendingSnapshots.delete(e));return this.writeQueue=a.then(()=>{},()=>{}),a}};var We=ie(require("vscode")),xt=require("node:crypto"),Et=ie(require("node:path"));function kt(t){let e=Math.floor(t/1e3);return[Math.floor(e/3600),Math.floor(e/60)%60,e%60].map(r=>String(r).padStart(2,"0")).join(":")}var Pe=class{constructor(e,r){this.snapshot=e;this.toggleTracking=r}snapshot;toggleTracking;panel;show(){if(this.panel){this.panel.reveal(this.panel.viewColumn,!0),this.update();return}let e=We.window.createWebviewPanel("timeTrackerFloatingTimer","Floating Timer",{viewColumn:We.ViewColumn.Beside,preserveFocus:!0},{enableScripts:!0,retainContextWhenHidden:!0,localResourceRoots:[]});this.panel=e;let r=e.webview.onDidReceiveMessage(async i=>{if(!(!i||typeof i!="object"||!("type"in i)))switch(i.type){case"ready":this.update();break;case"toggleTracking":await this.toggleTracking();break;case"hide":this.hide();break}}),a=e.onDidChangeViewState(()=>this.update());e.onDidDispose(()=>{r.dispose(),a.dispose(),this.panel=void 0}),e.webview.html=kr()}update(){if(!this.panel)return;let e=this.snapshot(),r=Re(e);this.panel.webview.postMessage({type:"timer",totalTime:kt(r.total),currentTime:kt(r.current),currentFile:e.activeFile?Et.basename(e.activeFile):"No local file active",paused:e.paused,status:e.paused?"Paused":e.excluded?"Excluded":e.activeFile?"Tracking":"Waiting for a focused local file"})}hide(){this.panel?.dispose()}dispose(){this.hide()}};function kr(){let t=(0,xt.randomBytes)(16).toString("hex");return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-${t}';">
<title>Floating Timer</title>
<style>
* { box-sizing: border-box; }
body { margin: 0; padding: 16px; color: var(--vscode-foreground); background: var(--vscode-editor-background); font-family: var(--vscode-font-family); }
main { max-width: 420px; margin: 0 auto; border: 1px solid var(--vscode-panel-border); border-top: 3px solid var(--vscode-focusBorder); padding: 20px; }
h1, dt { font-size: 12px; font-weight: 500; color: var(--vscode-descriptionForeground); }
h1 { margin: 0 0 16px; letter-spacing: .12em; text-transform: uppercase; }
dl { margin: 0; }
dd { margin: 4px 0 18px; font-family: var(--vscode-editor-font-family); font-variant-numeric: tabular-nums; font-size: clamp(22px, 7vw, 40px); }
#current-file { overflow-wrap: anywhere; }
#status { color: var(--vscode-descriptionForeground); }
.controls { display: flex; flex-wrap: wrap; gap: 8px; }
button { padding: 7px 14px; border: 1px solid var(--vscode-button-border, transparent); background: var(--vscode-button-secondaryBackground); color: var(--vscode-button-secondaryForeground); font: inherit; cursor: pointer; }
button:hover { background: var(--vscode-button-secondaryHoverBackground); }
button:focus-visible { outline: 2px solid var(--vscode-focusBorder); outline-offset: 2px; }
#toggle { background: var(--vscode-button-background); color: var(--vscode-button-foreground); }
#toggle:hover { background: var(--vscode-button-hoverBackground); }
button:disabled { cursor: wait; opacity: .6; }
@media (forced-colors: active) {
	main, button { border-color: ButtonText; background: Canvas; color: CanvasText; box-shadow: none; }
	button:focus-visible { outline-color: Highlight; }
	#toggle { background: ButtonFace; color: ButtonText; }
}
</style>
</head>
<body>
<main aria-label="Automatic file activity timer">
<h1>File activity</h1>
<dl>
<dt>Total tracked time</dt><dd id="total-time">00:00:00</dd>
<dt>Current file time</dt><dd id="current-time">00:00:00</dd>
</dl>
<p id="current-file">Waiting for tracking state</p>
<p id="status" role="status">Connecting</p>
<div class="controls">
<button id="toggle" type="button" aria-pressed="false" disabled>Pause</button>
<button id="hide" type="button">Hide timer</button>
</div>
</main>
<script nonce="${t}">
const vscode = acquireVsCodeApi();
const toggle = document.getElementById('toggle');
toggle.addEventListener('click', () => {
	toggle.disabled = true;
	vscode.postMessage({ type: 'toggleTracking' });
});
document.getElementById('hide').addEventListener('click', () => vscode.postMessage({ type: 'hide' }));
window.addEventListener('message', event => {
	const message = event.data;
	if (message.type !== 'timer') return;
	document.getElementById('total-time').textContent = message.totalTime;
	document.getElementById('current-time').textContent = message.currentTime;
	document.getElementById('current-file').textContent = message.currentFile;
	document.getElementById('status').textContent = message.status;
	toggle.textContent = message.paused ? 'Resume' : 'Pause';
	toggle.setAttribute('aria-pressed', String(message.paused));
	toggle.disabled = false;
});
vscode.postMessage({ type: 'ready' });
</script>
</body>
</html>`}var ge=require("node:crypto");var Tt=ie(require("node:path")),St=ie(require("pdfkit"));var It="All-time file activity across workspaces, including idle time while focused. Not a timesheet or billable-hours report. Durations display whole minutes; shares use unrounded time. Only file names are included; repeated names are numbered. Review file names before sharing.";function Dt(t){return t.generatedAt.replace("T"," ").replace("Z"," UTC")}function Ke(t,e=new Date){let r=Object.entries(t).map(([l,f])=>{if(!l||!Number.isFinite(f)||f<0)throw new Error("Time cards require non-negative, finite file durations and non-empty file names.");return{name:Tt.basename(l),milliseconds:f,percent:0}}).sort((l,f)=>f.milliseconds-l.milliseconds||l.name.localeCompare(f.name)),a=r.reduce((l,f)=>l+f.milliseconds,0);if(!Number.isFinite(a))throw new Error("The total tracked time is too large to export.");let i=new Map;for(let l of r)i.set(l.name,(i.get(l.name)??0)+1);let s=new Map,u=new Set(r.map(l=>l.name));for(let l of r){l.percent=a>0?l.milliseconds/a*100:0;let f=l.name;if(i.get(f)>1){let c=s.get(f)??0;do l.name=`${f} (${++c})`;while(u.has(l.name));s.set(f,c),u.add(l.name)}}return{generatedAt:e.toISOString(),totalMilliseconds:a,files:r}}function xr(t){return t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Me(t){return _(Math.floor(t/6e4))}function Je(t,e){let r=t.files.map(a=>`<li class="file-row">
<div class="file-detail"><span class="file-name">${xr(a.name)}</span>
<span class="file-time">${Me(a.milliseconds)} <small>${a.percent.toFixed(1)}%</small></span></div>
<div class="track" aria-hidden="true"><div class="bar" style="width:${a.percent}%"></div></div></li>`).join("");return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src ${e?`'nonce-${e.nonce}'`:"'none'"}; base-uri 'none'; form-action 'none';">
<title>Time Tracker - File activity card</title>
<style>
* { box-sizing: border-box; }
body { margin: 0; padding: 32px 18px; background: #e8ede9; color: #f5fff7; font-family: 'Trebuchet MS', sans-serif; }
.actions { max-width: 780px; margin: 0 auto 18px; display: flex; flex-wrap: wrap; gap: 10px; }
button { font: inherit; background: #163e39; color: #fff; border: 0; border-radius: 6px; padding: 10px 16px; cursor: pointer; }
button:hover { background: #245c50; }
button:focus-visible { outline: 3px solid #a34b00; outline-offset: 3px; }
.card { max-width: 780px; margin: auto; padding: clamp(24px, 5vw, 52px); border-radius: 22px; background: linear-gradient(135deg, #102d32, #1b5246 65%, #346447); box-shadow: 0 20px 60px #102d3233; animation: arrive .6s ease-out; }
.eyebrow { text-transform: uppercase; letter-spacing: .2em; font-size: 11px; color: #c3e0ce; margin: 0 0 14px; }
h1 { font: normal clamp(32px, 6vw, 52px) Georgia, serif; margin: 0 0 12px; }
.date, .note { color: #d0e4d7; font-size: 13px; line-height: 1.6; overflow-wrap: anywhere; }
.summary { display: flex; flex-wrap: wrap; gap: 32px; padding: 28px 0; margin: 24px 0; border-block: 1px solid #b4d1bc55; }
.summary strong { display: block; font: normal clamp(28px, 5vw, 42px) Georgia, serif; font-variant-numeric: tabular-nums; color: #ffe1a6; }
.summary span { display: block; margin-top: 8px; color: #d0e4d7; font-size: 13px; }
ul { list-style: none; margin: 0; padding: 0; }
.file-row { margin-bottom: 22px; break-inside: avoid; }
.file-detail { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 18px; margin-bottom: 9px; }
.file-name { overflow-wrap: anywhere; min-width: 0; flex: 1 1 220px; }
.file-time { white-space: nowrap; font-variant-numeric: tabular-nums; color: #ffe1a6; }
small { color: #d0e4d7; margin-left: 8px; }
.track { height: 7px; border-radius: 8px; background: #ffffff22; overflow: hidden; }
.bar { height: 100%; border-radius: inherit; background: linear-gradient(90deg, #7edcbb, #ffcc7d); transform-origin: left; animation: grow .8s ease-out; }
footer { border-top: 1px solid #b4d1bc55; margin-top: 30px; padding-top: 18px; }
@keyframes arrive { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@media (prefers-reduced-motion: reduce) { .card, .bar { animation: none; } }
@media (forced-colors: active) {
 body, .card { background: Canvas; color: CanvasText; box-shadow: none; }
 button { border: 1px solid ButtonText; background: ButtonFace; color: ButtonText; }
 button:focus-visible { outline-color: Highlight; }
 .eyebrow, .date, .note, .summary span, .file-time, small, .summary strong { color: CanvasText; }
 .summary, footer { border-color: CanvasText; }
 .track { border: 1px solid CanvasText; background: Canvas; }
 .bar { background: Highlight; }
}
@media print {
 @page { size: A4; margin: 14mm; }
 body { padding: 0; background: white; color: #111; }
 .actions { display: none; }
 .card { max-width: none; border-radius: 0; box-shadow: none; padding: 20px; background: white; color: #111; }
 .eyebrow, .date, .note, .summary span, .file-time, small, .summary strong { color: #111; }
 .summary, footer { border-color: #777; }
 .track { background: #ddd; border: 1px solid #777; }
 .bar { background: #333; }
 .card, .bar { animation: none; }
 h1, .summary, footer { break-inside: avoid; }
}
</style>
</head>
<body>
${e?'<nav class="actions" aria-label="Time card actions"><button id="save-html">Save HTML</button><button id="save-pdf">Save PDF</button><button id="refresh">Refresh snapshot</button></nav>':""}
<main class="card">
<p class="eyebrow">Time Tracker / File activity</p>
<h1>Time well spent.</h1>
<p class="date">Snapshot: <time datetime="${t.generatedAt}">${Dt(t)}</time></p>
<section class="summary" aria-label="Activity summary"><div><strong>${Me(t.totalMilliseconds)}</strong><span>Total tracked time</span></div><div><strong>${t.files.length}</strong><span>Files tracked</span></div></section>
<ul aria-label="Tracked files">${r||'<li class="note">No files tracked yet.</li>'}</ul>
<footer class="note">${It}</footer>
</main>
${e?`<script nonce="${e.nonce}">
const vscode = acquireVsCodeApi();
document.getElementById('save-html').addEventListener('click', () => vscode.postMessage({ type: 'export', format: 'html' }));
document.getElementById('save-pdf').addEventListener('click', () => vscode.postMessage({ type: 'export', format: 'pdf' }));
document.getElementById('refresh').addEventListener('click', () => vscode.postMessage({ type: 'refresh' }));
</script>`:""}
</body>
</html>`}function At(t){return t.files.some(e=>/[^\x20-\x7e\u00a0-\u00ff]/u.test(e.name))?Promise.reject(new Error("PDF cards support printable ASCII and Latin-1 file names only. Save HTML and print it from your browser for these file names.")):new Promise((e,r)=>{let a=new St.default({size:"A4",margin:44,compress:!0}),i=[];a.on("data",c=>i.push(c)),a.on("error",r),a.on("end",()=>e(Buffer.concat(i)));let s=a.page.width-88,u=0,l=()=>{a.rect(0,0,a.page.width,a.page.height).fill(a.linearGradient(0,0,a.page.width,a.page.height).stop(0,"#102d32").stop(.65,"#1b5246").stop(1,"#346447")),a.fillColor("#d0e4d7").font("Helvetica").fontSize(10).text("TIME TRACKER / FILE ACTIVITY",44,44),a.fillColor("#ffffff").font("Times-Roman").fontSize(32).text("Time well spent.",44,66),a.fillColor("#d0e4d7").font("Helvetica").fontSize(9).text(`Snapshot: ${Dt(t)}`,44,110),a.fillColor("#ffe1a6").font("Times-Roman").fontSize(24).text(`${Me(t.totalMilliseconds)}   /   ${t.files.length} files`,44,140),u=190},f=()=>{a.addPage(),l()};l();for(let c of t.files){a.font("Helvetica").fontSize(11);let y=a.heightOfString(c.name,{width:s}),k=y+44;u+k>a.page.height-130&&f(),a.fillColor("#ffffff").font("Helvetica").fontSize(11).text(c.name,44,u,{width:s}),u+=y+6,a.fillColor("#ffe1a6").fontSize(10).text(`${Me(c.milliseconds)}  /  ${c.percent.toFixed(1)}%`,44,u),u+=18,a.roundedRect(44,u,s,6,3).fill("#45665d"),c.percent>0&&a.rect(44,u,s*c.percent/100,6).fill(a.linearGradient(44,u,44+s,u).stop(0,"#7edcbb").stop(1,"#ffcc7d")),u+=20}t.files.length||(a.fillColor("#ffffff").font("Helvetica").fontSize(12).text("No files tracked yet.",44,u),u+=32),u+90>a.page.height-44&&f(),a.fillColor("#d0e4d7").font("Helvetica").fontSize(9).text(It,44,u+12,{width:s}),a.end()})}var ae=require("node:fs"),Ct=require("node:crypto"),Ft=ie(require("node:path")),ke=class extends Error{constructor(r){super(`Time Tracker is paused because its storage is in use. Close the other window and reload. If the owner crashed, close every VS Code window before removing ${r}, then reopen VS Code.`);this.lockFile=r}lockFile};function Ot(t){(0,ae.mkdirSync)(t,{recursive:!0});let e=Ft.join(t,"time-tracker.owner.lock"),r=JSON.stringify({pid:process.pid,token:(0,Ct.randomBytes)(16).toString("hex")});try{(0,ae.writeFileSync)(e,r,{flag:"wx"})}catch(a){throw a.code==="EEXIST"?new ke(e):a}return()=>{if((0,ae.readFileSync)(e,"utf8")!==r)throw new Error(`Storage ownership changed unexpectedly; the lock at ${e} was not removed.`);(0,ae.unlinkSync)(e)}}var fe=require("node:crypto");function Ye(t){return Object.entries(t.workspaces).map(([,e])=>{let r=new Map;for(let s of Object.values(e.branches??{})){let u=r.get(s.name);r.set(s.name,{name:s.name,totalSeconds:(u?.totalSeconds??0)+s.totalSeconds})}let a=new Map;for(let s of e.tasks??[]){let u=a.get(s.taskKey);a.set(s.taskKey,{name:s.name,executionCount:(u?.executionCount??0)+1,totalSeconds:(u?.totalSeconds??0)+s.seconds})}let i=new Map;for(let s of e.debugSessions??[]){let u=i.get(s.debugKey);i.set(s.debugKey,{name:s.name,executionCount:(u?.executionCount??0)+1,totalSeconds:(u?.totalSeconds??0)+s.seconds})}return{name:e.name,totalSeconds:e.totalSeconds,branches:[...r.values()].sort((s,u)=>u.totalSeconds-s.totalSeconds||s.name.localeCompare(u.name)),extensions:Object.values(e.extensions??{}).map(s=>({displayName:s.displayName,languageId:s.languageId,editCount:s.editCount,saveCount:s.saveCount})).sort((s,u)=>s.displayName.localeCompare(u.displayName)||s.languageId.localeCompare(u.languageId)),tasks:[...a.values()].sort((s,u)=>u.executionCount-s.executionCount||s.name.localeCompare(u.name)),debugSessions:[...i.values()].sort((s,u)=>u.executionCount-s.executionCount||s.name.localeCompare(u.name))}}).sort((e,r)=>r.totalSeconds-e.totalSeconds||e.name.localeCompare(r.name))}function Rt(t,e=new Date().toISOString()){if(!ne(e))throw new Error("Invalid workspace activity export timestamp.");return{kind:"diarium-workspace-activity",schemaVersion:1,exportedAt:e,workspaces:Ye(t)}}function Z(t){if(!t||typeof t!="object"||Array.isArray(t))return!1;let e=Object.getPrototypeOf(t);return e===Object.prototype||e===null||Object.getPrototypeOf(e)===null}function Er(t){if(typeof t!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(t))return!1;let[e,r,a]=t.split("-").map(Number),i=new Date(e,r-1,a);return i.getFullYear()===e&&i.getMonth()===r-1&&i.getDate()===a}function ne(t){return typeof t=="string"&&/^\d{4}-\d{2}-\d{2}T/.test(t)&&Number.isFinite(Date.parse(t))}function Tr(t){return(0,fe.createHash)("sha256").update(`${t.repositoryId}\0${t.name}`).digest("hex").slice(0,32)}function Pt(t,e,r){let a=t.trim()||"Unnamed task",i=e.trim()||"Unknown",s=r.trim()||"Unknown";return{taskKey:(0,fe.createHash)("sha256").update(JSON.stringify([a,i,s])).digest("hex").slice(0,32),name:a,source:i,type:s}}function Wt(t,e){let r=t.trim()||"Unknown",a=e.trim()||"Unnamed session";return{debugKey:(0,fe.createHash)("sha256").update(JSON.stringify([r,a])).digest("hex").slice(0,32),type:r,name:a}}function Mt(t,e){let r=e.find(a=>a.languageIds.includes(t));return r?{extensionId:r.extensionId,displayName:r.builtIn?"Built-in":r.displayName}:{extensionId:"unknown",displayName:"Unknown"}}function Sr(t){if(t===void 0)return{version:1,workspaces:Object.create(null),sessions:[]};if(!Z(t)||t.version!==1||!Z(t.workspaces)||!Array.isArray(t.sessions))throw new Error("Invalid stored workspace activity data. Restore a backup before using workspace tracking.");let e=Object.create(null);for(let[a,i]of Object.entries(t.workspaces)){if(!/^[a-f0-9]{32}$/.test(a)||!Z(i)||typeof i.name!="string"||!i.name||typeof i.totalSeconds!="number"||!Number.isSafeInteger(i.totalSeconds)||i.totalSeconds<0||i.branches!==void 0&&!Z(i.branches)||i.extensions!==void 0&&!Z(i.extensions)||i.tasks!==void 0&&!Array.isArray(i.tasks)||i.debugSessions!==void 0&&!Array.isArray(i.debugSessions))throw new Error("Invalid stored workspace activity data. Restore a backup before using workspace tracking.");let s=Object.create(null);for(let[c,y]of Object.entries(i.branches??{})){if(!Z(y)||typeof y.repositoryId!="string"||typeof y.name!="string"||!y.name||typeof y.totalSeconds!="number"||!Number.isSafeInteger(y.totalSeconds)||y.totalSeconds<0)throw new Error("Invalid stored workspace activity data. Restore a backup before using workspace tracking.");s[c]={repositoryId:y.repositoryId,name:y.name,totalSeconds:y.totalSeconds}}let u=Object.create(null);for(let[c,y]of Object.entries(i.extensions??{})){if(!Z(y)||typeof y.extensionId!="string"||!y.extensionId||typeof y.displayName!="string"||!y.displayName||typeof y.languageId!="string"||!y.languageId||typeof y.editCount!="number"||!Number.isSafeInteger(y.editCount)||y.editCount<0||typeof y.saveCount!="number"||!Number.isSafeInteger(y.saveCount)||y.saveCount<0||!ne(y.lastSeenAt))throw new Error("Invalid stored workspace activity data. Restore a backup before using workspace tracking.");u[c]={extensionId:y.extensionId,displayName:y.displayName,languageId:y.languageId,editCount:y.editCount,saveCount:y.saveCount,lastSeenAt:y.lastSeenAt}}let l=[];for(let c of i.tasks??[]){if(!Z(c)||typeof c.taskKey!="string"||!/^[a-f0-9]{32}$/.test(c.taskKey)||typeof c.name!="string"||!c.name||typeof c.source!="string"||!c.source||typeof c.type!="string"||!c.type||typeof c.startedAt!="string"||!ne(c.startedAt)||typeof c.endedAt!="string"||!ne(c.endedAt)||typeof c.seconds!="number"||!Number.isSafeInteger(c.seconds)||c.seconds<0||c.result!=="completed"&&c.result!=="failed"&&c.result!=="terminated"&&c.result!=="interrupted")throw new Error("Invalid stored workspace activity data. Restore a backup before using workspace tracking.");l.push({taskKey:c.taskKey,name:c.name,source:c.source,type:c.type,startedAt:c.startedAt,endedAt:c.endedAt,seconds:c.seconds,result:c.result})}let f=[];for(let c of i.debugSessions??[]){if(!Z(c)||typeof c.debugKey!="string"||!/^[a-f0-9]{32}$/.test(c.debugKey)||typeof c.type!="string"||!c.type||typeof c.name!="string"||!c.name||typeof c.startedAt!="string"||!ne(c.startedAt)||typeof c.endedAt!="string"||!ne(c.endedAt)||typeof c.seconds!="number"||!Number.isSafeInteger(c.seconds)||c.seconds<0||c.result!=="completed"&&c.result!=="interrupted")throw new Error("Invalid stored workspace activity data. Restore a backup before using workspace tracking.");f.push({debugKey:c.debugKey,type:c.type,name:c.name,startedAt:c.startedAt,endedAt:c.endedAt,seconds:c.seconds,result:c.result})}e[a]={name:i.name,totalSeconds:i.totalSeconds,branches:s,extensions:u,tasks:l,debugSessions:f}}let r=[];for(let a of t.sessions){if(!Z(a)||typeof a.workspaceId!="string"||!Object.hasOwn(e,a.workspaceId)||!Er(a.date)||typeof a.seconds!="number"||!Number.isSafeInteger(a.seconds)||a.seconds<0||!ne(a.startedAt)||!ne(a.endedAt))throw new Error("Invalid stored workspace activity data. Restore a backup before using workspace tracking.");r.push({workspaceId:a.workspaceId,date:a.date,seconds:a.seconds,startedAt:a.startedAt,endedAt:a.endedAt})}return{version:1,workspaces:e,sessions:r}}function Nt(t,e){return{id:(0,fe.createHash)("sha256").update(t).digest("hex").slice(0,32),name:e.trim()||"Workspace"}}function $t(t){return(0,fe.createHash)("sha256").update(t).digest("hex").slice(0,32)}function Bt(t){return t?.name?.trim()||(t?.commit?"Detached HEAD":"Unknown")}function Lt(t,e=Date.now()){let r=new Date(e),a=new Date(r.getFullYear(),r.getMonth(),r.getDate()-1),i=new Date(r.getFullYear(),r.getMonth(),r.getDate()-7),s=I=>`${I.getFullYear()}-${String(I.getMonth()+1).padStart(2,"0")}-${String(I.getDate()).padStart(2,"0")}`,u=s(a),l=s(i),f=s(r),c=I=>{let[N,S,V]=I.split("-").map(Number);return Date.UTC(N,S-1,V)},y=c(l),k=c(f),D=0,$=0;for(let I of t.sessions){I.date===u&&(D+=I.seconds);let N=c(I.date);N>=y&&N<k&&($+=I.seconds)}return{yesterdaySeconds:D,sevenDaySeconds:$}}function Ir(t,e){if(!Number.isSafeInteger(t)||!Number.isSafeInteger(e)||e<t)throw new Error("Invalid workspace interval.");let r=[],a=t;for(;a<e;){let i=new Date(a),s=new Date(i.getFullYear(),i.getMonth(),i.getDate()+1).getTime(),u=Math.min(e,s),l=Math.floor((u-a)/1e3);if(l>0){let f=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`;r.push({date:f,seconds:l,startedAt:new Date(a).toISOString(),endedAt:new Date(u).toISOString()})}a=u}return r}var Ne=class{constructor(e,r,a=Date.now){this.persist=r;this.now=a;this.record=Sr(e)}persist;now;record;enabled=!1;focused=!1;live;workspaceIdentity;branchIdentities=new Map;liveBranches=new Map;pendingWrites=Promise.resolve();resetPromise;snapshot(){return{version:1,workspaces:Object.fromEntries(Object.entries(this.record.workspaces).map(([e,r])=>[e,{name:r.name,totalSeconds:r.totalSeconds,branches:Object.fromEntries(Object.entries(r.branches??{}).map(([a,i])=>[a,{...i}])),extensions:Object.fromEntries(Object.entries(r.extensions??{}).map(([a,i])=>[a,{...i}])),tasks:(r.tasks??[]).map(a=>({...a})),debugSessions:(r.debugSessions??[]).map(a=>({...a}))}])),sessions:this.record.sessions.map(e=>({...e}))}}isEnabled(){return this.enabled}setEnabled(e){this.enabled!==e&&(this.enabled=e,e?this.startLive():this.settleAndPersist())}setFocused(e){this.focused!==e&&(this.focused=e,e?this.startLive():this.settleAndPersist())}setWorkspace(e){let r=this.now();this.settleAt(r),this.settleBranchesAt(r),this.live=void 0,this.liveBranches.clear(),this.workspaceIdentity=e,this.startLive(r),this.persistRecord()}checkpoint(){if(!this.live)return Promise.resolve();let e=this.now();return this.settleAt(e),this.settleBranchesAt(e),this.live=this.enabled&&this.focused&&this.workspaceIdentity?{identity:this.workspaceIdentity,startedAtMs:e}:void 0,this.liveBranches.clear(),this.startLiveBranches(e),this.persistRecord()}setBranches(e){let r=new Map;for(let s of e){let u=s.name.trim();s.repositoryId&&u&&r.set(s.repositoryId,{repositoryId:s.repositoryId,name:u})}if(!(r.size!==this.branchIdentities.size||[...r].some(([s,u])=>this.branchIdentities.get(s)?.name!==u.name)))return;let i=this.now();for(let[s,u]of this.liveBranches)r.get(s)?.name!==u.identity.name&&(this.settleBranchAt(u,i),this.liveBranches.delete(s));this.branchIdentities=r,this.startLiveBranches(i),this.persistRecord()}recordExtensionActivity(e,r,a=this.now()){if(!this.enabled||!this.workspaceIdentity)return;if(!e.extensionId||!e.displayName||!e.languageId||!Number.isFinite(a)||!Number.isFinite(new Date(a).getTime()))throw new Error("Invalid workspace extension activity.");let i=Object.hasOwn(this.record.workspaces,this.workspaceIdentity.id)?this.record.workspaces[this.workspaceIdentity.id]:{name:this.workspaceIdentity.name,totalSeconds:0,extensions:Object.create(null)};i.name=this.workspaceIdentity.name,i.extensions??=Object.create(null);let s=i.extensions[e.extensionId]??{extensionId:e.extensionId,displayName:e.displayName,languageId:e.languageId,editCount:0,saveCount:0,lastSeenAt:new Date(a).toISOString()};s.displayName=e.displayName,s.languageId=e.languageId,s.lastSeenAt=new Date(a).toISOString(),r==="edit"?s.editCount++:s.saveCount++,i.extensions[e.extensionId]=s,this.record.workspaces[this.workspaceIdentity.id]=i,this.persistRecord()}recordTaskExecution(e,r,a,i,s){if(!this.enabled)return;let u=new Date(a),l=new Date(i);if(!Number.isSafeInteger(a)||!Number.isSafeInteger(i)||i<a||!Number.isFinite(u.getTime())||!Number.isFinite(l.getTime()))throw new Error("Invalid workspace task activity.");let f=Object.hasOwn(this.record.workspaces,r.id)?this.record.workspaces[r.id]:{name:r.name,totalSeconds:0,tasks:[]};f.name=r.name,f.tasks??=[],f.tasks.push({...e,startedAt:u.toISOString(),endedAt:l.toISOString(),seconds:Math.floor((i-a)/1e3),result:s}),this.record.workspaces[r.id]=f,this.persistRecord()}recordDebugSession(e,r,a,i,s){if(!this.enabled)return;let u=new Date(a),l=new Date(i);if(!Number.isSafeInteger(a)||!Number.isSafeInteger(i)||i<a||!Number.isFinite(u.getTime())||!Number.isFinite(l.getTime()))throw new Error("Invalid workspace debug activity.");let f=Object.hasOwn(this.record.workspaces,r.id)?this.record.workspaces[r.id]:{name:r.name,totalSeconds:0,debugSessions:[]};f.name=r.name,f.debugSessions??=[],f.debugSessions.push({...e,startedAt:u.toISOString(),endedAt:l.toISOString(),seconds:Math.floor((i-a)/1e3),result:s}),this.record.workspaces[r.id]=f,this.persistRecord()}reset(){if(this.resetPromise)return this.resetPromise;let e={version:1,workspaces:Object.create(null),sessions:[]},r=this.pendingWrites.then(async()=>{await this.persist(e)});this.pendingWrites=r.then(()=>{},()=>{});let a=r.then(()=>{let i=this.now();this.record=e,this.live=this.enabled&&this.focused&&this.workspaceIdentity?{identity:this.workspaceIdentity,startedAtMs:i}:void 0,this.liveBranches.clear(),this.startLiveBranches(i)}).finally(()=>{this.resetPromise=void 0});return this.resetPromise=a,a}shutdown(){let e=this.now();return this.settleAt(e),this.settleBranchesAt(e),this.live=void 0,this.liveBranches.clear(),this.enabled=!1,this.focused=!1,this.persistRecord()}startLive(e=this.now()){!this.live&&this.enabled&&this.focused&&this.workspaceIdentity&&(this.live={identity:this.workspaceIdentity,startedAtMs:e}),this.startLiveBranches(e)}settleAndPersist(){let e=this.now();return this.settleAt(e),this.settleBranchesAt(e),this.live=void 0,this.liveBranches.clear(),this.persistRecord()}settleAt(e){if(!this.live)return;let r=this.live.identity;for(let a of Ir(this.live.startedAtMs,e)){this.record.sessions.push({workspaceId:r.id,date:a.date,seconds:a.seconds,startedAt:a.startedAt,endedAt:a.endedAt});let i=Object.hasOwn(this.record.workspaces,r.id)?this.record.workspaces[r.id]:{name:r.name,totalSeconds:0,branches:Object.create(null)};i.name=r.name,i.branches??=Object.create(null),i.totalSeconds+=a.seconds,this.record.workspaces[r.id]=i}}startLiveBranches(e){if(!(!this.live||!this.enabled||!this.focused))for(let[r,a]of this.branchIdentities)this.liveBranches.has(r)||this.liveBranches.set(r,{identity:a,startedAtMs:e})}settleBranchesAt(e){for(let r of this.liveBranches.values())this.settleBranchAt(r,e)}settleBranchAt(e,r){if(!this.workspaceIdentity)return;let a=Math.floor(Math.max(0,r-e.startedAtMs)/1e3);if(!a)return;let i=Object.hasOwn(this.record.workspaces,this.workspaceIdentity.id)?this.record.workspaces[this.workspaceIdentity.id]:{name:this.workspaceIdentity.name,totalSeconds:0,branches:Object.create(null)};i.name=this.workspaceIdentity.name,i.branches??=Object.create(null);let s=Tr(e.identity),u=i.branches[s]??{repositoryId:e.identity.repositoryId,name:e.identity.name,totalSeconds:0};u.totalSeconds+=a,i.branches[s]=u,this.record.workspaces[this.workspaceIdentity.id]=i}persistRecord(){let e=this.pendingWrites.then(async()=>{await this.persist(this.snapshot())});return this.pendingWrites=e.then(()=>{},()=>{}),e}};var Dr="time-tracker.data",Ar="timesheet.json",jt="time-tracker.file-times",_e="time-tracker.file-activity",Ht="excludedFiles",Ge="time-tracker.workspace-activity",Cr="2026-10-21",qt="time-tracker-timesheet",zt=1,ye=5*1024*1024,Fr=new Set(["time-tracker.importTimesheet","time-tracker.exportTimesheet","time-tracker.toggleTracking","time-tracker.manageExclusions","time-tracker.resetFileTimes","time-tracker.exportWorkspaceActivity","time-tracker.resetWorkspaceActivity","time-tracker.showFloatingTimer","time-tracker.openTimeCard"]),he,le,Vt=Promise.resolve(),Qe,Ze,E,ce=()=>{},Ee,Xe,et;function Kt(){return(0,ge.randomBytes)(16).toString("hex")}function Or(t){return(0,ge.createHash)("sha256").update(JSON.stringify([t.date,t.task,t.timeIn,t.timeOut])).digest("hex").slice(0,32)}function tt(t){return typeof t=="string"&&/^[a-f0-9]{32}$/.test(t)}function xe(){let t=o.workspace?.workspaceFolders;if(!t?.length)return;let e=o.workspace.name?.trim(),r=e||t[0].name?.trim()||"Workspace",a=JSON.stringify([e??"",t.map(i=>i.uri.scheme==="file"?`file:${i.uri.fsPath}`:`${i.uri.scheme}:${i.uri.path}`)]);return Nt(a,r)}function Rr(t){return Pt(t.name,t.source,t.definition.type)}function Pr(t){return Wt(t.type,t.name)}function rt(t={}){if(!t||typeof t!="object"||Array.isArray(t))throw new Error("The saved timesheet is invalid. Restore or repair the JSON file before continuing.");let e={},r=new Set;if(t.entries!==void 0){if(!t.entries||typeof t.entries!="object"||Array.isArray(t.entries))throw new Error("The saved timesheet entries are invalid. Restore or repair the JSON file before continuing.");for(let[l,f]of Object.entries(t.entries)){let c=!Array.isArray(f),y=c?[f]:f;e[l]=y.map(k=>{if(!k||typeof k!="object"||typeof k.date!="string"||typeof k.task!="string"||typeof k.timeIn!="string"||typeof k.timeOut!="string"||k.date!==l||we(k))throw new Error(`The saved entry for ${l} is invalid. Restore or repair the JSON file before continuing.`);let D=k.id===void 0&&c?Kt():k.id;if(!tt(D))throw new Error(`The saved entry for ${l} has an invalid identifier. Restore or repair the JSON file before continuing.`);if(r.has(D))throw new Error(`The saved entry for ${l} has a duplicate identifier. Restore or repair the JSON file before continuing.`);return r.add(D),{...k,id:D}}),e[l].length||delete e[l]}}let a=t.periodStart===void 0?Cr:t.periodStart;if(typeof a!="string"||!U(a))throw new Error("The saved period start is invalid. Restore or repair the JSON file before continuing.");let i=t.periodEnd;if(i===void 0)try{i=Ce(a)}catch{throw new Error("The saved period end is outside the supported calendar. Restore or repair the JSON file before continuing.")}if(typeof i!="string"||!U(i)||i<a)throw new Error("The saved period end is invalid. Restore or repair the JSON file before continuing.");let s=t.hourlyRate===void 0?null:t.hourlyRate;if(s!==null&&(typeof s!="number"||!Number.isFinite(s)||s<0))throw new Error("The saved hourly rate is invalid. Restore or repair the JSON file before continuing.");let u=t.holidays===void 0?[]:t.holidays;if(!Array.isArray(u)||u.some(l=>!l||typeof l!="object"||qe(l)||l.name!==l.name.trim())||new Set(u.map(l=>JSON.stringify([l.date,l.name]))).size!==u.length)throw new Error("The saved public holidays are invalid. Restore or repair the JSON file before continuing.");return{entries:e,periodStart:a,periodEnd:i,hourlyRate:s,holidays:u}}function nt(t){return Object.fromEntries(Object.entries(t).map(([e,r])=>[e,r.map(a=>({id:a.id,date:a.date,task:a.task,timeIn:a.timeIn,timeOut:a.timeOut}))]))}function ot(t){return t.map(e=>({date:e.date,name:e.name}))}function Wr(t,e){return t.id===e.id&&t.date===e.date&&t.task===e.task&&t.timeIn===e.timeIn&&t.timeOut===e.timeOut}function Jt(t,e=new Date){return{kind:qt,schemaVersion:zt,exportedAt:e.toISOString(),entries:nt(t.entries),holidays:ot(t.holidays)}}function Yt(t){if(Buffer.byteLength(t,"utf8")>ye)throw new Error(`The timesheet file is too large. The limit is ${ye} bytes.`);let e;try{e=JSON.parse(t)}catch{throw new Error("The selected timesheet file is not valid JSON.")}if(!e||typeof e!="object"||Array.isArray(e))throw new Error("The selected file is not a Time Tracker timesheet export.");let r=e,a=new Set(["kind","schemaVersion","exportedAt","entries","holidays"]);if(Object.keys(r).some(u=>!a.has(u)))throw new Error("The selected timesheet export contains unsupported fields.");if(r.kind!==qt||r.schemaVersion!==zt)throw new Error("The selected file uses an unsupported Time Tracker timesheet format.");let i=typeof r.exportedAt=="string"?new Date(r.exportedAt):void 0;if(!i||!Number.isFinite(i.getTime())||i.toISOString()!==r.exportedAt)throw new Error("The selected timesheet export has an invalid export timestamp.");if(!r.entries||typeof r.entries!="object"||Array.isArray(r.entries)||Object.values(r.entries).some(u=>!Array.isArray(u)))throw new Error("The selected timesheet export has invalid entries.");if(!Array.isArray(r.holidays))throw new Error("The selected timesheet export has invalid holidays.");let s=rt({entries:r.entries,holidays:r.holidays});return{entries:nt(s.entries),holidays:ot(s.holidays)}}function it(t,e){let r=new Map(Object.values(t.entries).flat().map(c=>[c.id,c])),a=nt(t.entries),i=0,s=0;for(let[c,y]of Object.entries(e.entries))for(let k of y){let D=r.get(k.id);if(D){Wr(D,k)||s++;continue}a[c]=[...a[c]??[],{...k}],r.set(k.id,k),i++}let u=new Set(t.holidays.map(c=>JSON.stringify([c.date,c.name]))),l=ot(t.holidays),f=0;for(let c of e.holidays){let y=JSON.stringify([c.date,c.name]);u.has(y)||(u.add(y),l.push({...c}),f++)}return{state:i||f?{...t,entries:a,holidays:l}:t,addedEntries:i,addedHolidays:f,skippedEntries:s}}function Le(t){return W.join(t.globalStorageUri.fsPath,Ar)}async function _t(t,e){let r=Le(t);await(0,F.mkdir)(W.dirname(r),{recursive:!0});let a=`${r}.${process.pid}.${(0,ge.randomBytes)(8).toString("hex")}.tmp`,i=await(0,F.open)(a,"wx");try{await i.writeFile(JSON.stringify(e,null,2),"utf8"),await i.close(),await(0,F.rename)(a,r)}catch(s){try{await i.close(),await(0,F.unlink)(a)}catch(u){let l=s instanceof Error?s.message:String(s),f=u instanceof Error?u.message:String(u);throw new AggregateError([s,u],`Could not save the timesheet: ${l}. Temporary file cleanup failed: ${f}`)}throw s}}async function Mr(t){try{let r=await(0,F.readFile)(Le(t),"utf8");return rt(JSON.parse(r))}catch(r){if(r.code!=="ENOENT")throw r}let e=rt(t.globalState.get(Dr));return await _t(t,e),e}function Nr(t){return o.workspace.getConfiguration?.("diarium")?.get(t,"")?.trim()??""}function $r(t){let e=o.workspace.workspaceFolders??[];if(W.isAbsolute(t))return{path:W.resolve(t),usedHostBase:!1};let r=e.length===1&&e[0].uri.scheme==="file"?e[0].uri.fsPath:(0,at.homedir)();return{path:W.resolve(r,t),usedHostBase:e.length!==1||e[0].uri.scheme!=="file"}}async function Be(t){let e=Nr(t);if(!e)return;let r=$r(e);r.usedHostBase&&o.window.showInformationMessage(`Relative ${t} has no single local workspace folder; using ${r.path}.`);try{if(!(await(0,F.stat)(r.path)).isDirectory())throw new Error("Configured path is not a directory.");return await(0,F.access)(r.path,Ut.constants.R_OK),r.path}catch{o.window.showWarningMessage(`Configured ${t} is unavailable at ${r.path}. Choose another folder or update the setting.`);return}}async function $e(t,e,r,a){let i=await Be("exportDirectory"),s=i?o.Uri.file(i):o.workspace.workspaceFolders?.[0]?.uri??o.Uri.file((0,at.homedir)()),u=await o.window.showSaveDialog({defaultUri:o.Uri.joinPath(s,t),filters:{[e==="html"?"HTML documents":e==="json"?"JSON documents":"PDF documents"]:[e]},saveLabel:`Save ${e.toUpperCase()}`});if(!u)return;let l=W.extname(u.fsPath).toLowerCase()===`.${e}`?u.fsPath:`${u.fsPath}.${e}`;if(a){let f=W.resolve(l),c=W.resolve(a);if(process.platform==="win32"?f.toLowerCase()===c.toLowerCase():f===c)throw new Error("Choose a different file; the active timesheet store cannot be overwritten by an export.")}return await(0,F.writeFile)(l,await r()),l}function Br(t){let e=[],r=!1,a=!1,i="Git branch tracking is unavailable in this window.",s=(n,m=!1,h)=>{let g=()=>{(async()=>{try{if(h){let b=await o.window.showErrorMessage("Time Tracker is paused because another VS Code window may be using its storage.",{modal:!0,detail:"Close the other window, then reload this window. If VS Code crashed, see the recovery instructions."},"Reload Window","Recovery Instructions");b==="Reload Window"?await o.commands.executeCommand("workbench.action.reloadWindow"):b==="Recovery Instructions"&&await o.window.showErrorMessage("Recover Time Tracker after an unexpected shutdown",{modal:!0,detail:`Close all VS Code windows and ensure their extension hosts have stopped. Then remove only this lock file and reopen VS Code:

${h}`},"Copy Lock Path")==="Copy Lock Path"&&await o.env.clipboard.writeText(h);return}if(await o.window.showErrorMessage(n,...m?["Export raw data"]:[])!=="Export raw data")return;let v=await o.window.showSaveDialog({filters:{"JSON documents":["json"]},saveLabel:"Export raw data containing file paths"});if(!v)return;let T={fileActivity:t.globalState.get(_e),fileTimes:t.globalState.get(jt),excludedFiles:t.globalState.get(Ht),workspaceActivity:t.globalState.get(Ge),legacyFileTimers:t.globalState.get("fileTimers")};await(0,F.writeFile)(v.fsPath,JSON.stringify(T,null,2),"utf8"),o.window.showInformationMessage(`Raw file activity data saved to ${v.fsPath}.`)}catch(p){let v=p instanceof Error?p.message:String(p);o.window.showErrorMessage(h?`Could not complete storage recovery: ${v}`:`Could not export raw file activity data: ${v}`)}})()},d=o.window.createStatusBarItem(o.StatusBarAlignment.Right,100);d.text="$(debug-pause) Time Tracker unavailable",d.tooltip=n,d.command="time-tracker.openTimesheet",d.show(),t.subscriptions.push(d,...["time-tracker.openTimesheet","time-tracker.openTimeCard","time-tracker.showFloatingTimer","time-tracker.hideFloatingTimer","time-tracker.toggleTracking","time-tracker.manageExclusions","time-tracker.resetFileTimes","time-tracker.exportTimesheet","time-tracker.importTimesheet","time-tracker.exportWorkspaceActivity","time-tracker.resetWorkspaceActivity"].map(p=>o.commands.registerCommand(p,g))),g()};try{le=Ot(t.globalStorageUri.fsPath);let n=t.globalState.get(_e),m=t.globalState.get(jt),h=t.globalState.get(Ht);if(n!==void 0){if(!n||typeof n!="object"||Array.isArray(n)||!("version"in n)||n.version!==1||!("fileTimes"in n)||n.fileTimes===void 0||!("excludedFiles"in n)||n.excludedFiles===void 0)throw new Error("Invalid stored file activity data. Restore a backup before using Time Tracker.");m=n.fileTimes,h=n.excludedFiles}if(h!==void 0){if(!Array.isArray(h)||h.some(d=>typeof d!="string"||!d))throw new Error("Invalid stored file exclusions. Restore a backup before using Time Tracker.");e=[...new Set(h)]}he=new Oe(m,async(d,p)=>t.globalState.update(_e,{version:1,fileTimes:d,excludedFiles:[...p]}),void 0,e);try{E=new Ne(t.globalState.get(Ge),async d=>t.globalState.update(Ge,d))}catch(d){E=void 0,r=!0;let p=d instanceof Error?d.message:String(d);o.window.showErrorMessage(p)}let g=o.workspace?.getConfiguration?.("diarium")?.get("workspaceActivity.enabled",!1)??!1;E&&(E.setEnabled(g),E.setWorkspace(xe()),E.setFocused(o.window.state.focused)),t.globalState.get("fileTimers")!==void 0&&o.window.showWarningMessage("Older fileTimers data remains separate and was not imported. Back up your VS Code profile and reconcile it before relying on file activity totals.")}catch(n){let m=n instanceof Error?n.message:String(n),h=!!le;if(le)try{le()}catch(g){let d=g instanceof Error?g.message:String(g);s(`${m} Could not release storage ownership: ${d}`);return}finally{le=void 0}s(m,h,n instanceof ke?n.lockFile:void 0);return}let u=new Set,l=!1,f=he,c=new Map,y=(n,m,h=Date.now())=>{let g=c.get(n);g&&(c.delete(n),E?.recordTaskExecution(g.identity,g.workspace,g.startedAtMs,h,m))},k=o.tasks?.onDidStartTask?.(n=>{if(l||!E?.isEnabled())return;let m=xe();m&&c.set(n.execution,{identity:Rr(n.execution.task),workspace:m,startedAtMs:Date.now()})})??{dispose:()=>{}},D=o.tasks?.onDidEndTask?.(n=>{y(n.execution,"completed")})??{dispose:()=>{}},$=o.tasks?.onDidEndTaskProcess?.(n=>{y(n.execution,n.exitCode===void 0?"terminated":n.exitCode===0?"completed":"failed")})??{dispose:()=>{}};Xe=()=>{for(let n of c.keys())y(n,"interrupted");c.clear()};let I=new Map,N=(n,m,h=Date.now())=>{let g=I.get(n);g&&(I.delete(n),E?.recordDebugSession(g.identity,g.workspace,g.startedAtMs,h,m))},S=o.debug?.onDidStartDebugSession?.(n=>{if(l||!E?.isEnabled())return;let m=xe();m&&I.set(n.id,{identity:Pr(n),workspace:m,startedAtMs:Date.now()})})??{dispose:()=>{}},V=o.debug?.onDidTerminateDebugSession?.(n=>{N(n.id,"completed")})??{dispose:()=>{}};et=()=>{for(let n of I.keys())N(n,"interrupted");I.clear()};let st=(o.extensions?.all??[]).flatMap(n=>{let m=n.packageJSON,h=(m.contributes?.languages??[]).map(g=>g.id).filter(g=>!!g);return h.length?[{extensionId:n.id,displayName:m.displayName?.trim()||m.name?.trim()||n.id,languageIds:h,builtIn:m.isBuiltin===!0||n.id.startsWith("vscode.")}]:[]}),Te=new Map,X=n=>{let m=Te.get(n);if(m)return m;let h=Mt(n,st);return Te.set(n,h),h},A=new Map,oe=new Map,je=o.workspace.onDidChangeTextDocument(n=>{if(l||!E?.isEnabled()||!o.workspace.getWorkspaceFolder(n.document.uri))return;let m=n.document.uri.toString(),h=A.get(m);h&&clearTimeout(h),oe.set(m,{document:n.document,languageId:n.document.languageId});let g=setTimeout(()=>{A.delete(m);let d=oe.get(m);if(oe.delete(m),l||!E?.isEnabled()||!d||!o.workspace.getWorkspaceFolder(d.document.uri))return;let p=X(d.languageId);E?.recordExtensionActivity({...p,languageId:d.languageId||"unknown"},"edit")},500);A.set(m,g)}),ue=o.workspace.onDidSaveTextDocument(n=>{if(l||!o.workspace.getWorkspaceFolder(n.uri))return;let m=n.languageId||"unknown",h=X(m);E?.recordExtensionActivity({...h,languageId:m},"save")}),pe={dispose:()=>{for(let n of A.values())clearTimeout(n);A.clear(),oe.clear()}};(async()=>{let n=o.extensions?.getExtension("vscode.git");if(!n)return;let m=n.isActive?n.exports:await n.activate();if(l||!m)return;let h=m.getAPI(1);a=!0,i="";let g=[],d=!1,p=()=>{if(d||l)return;for(let w of g)w.dispose();g=[];let b=[];for(let w of h.repositories)o.workspace.getWorkspaceFolder(w.rootUri)&&(b.push({repositoryId:$t(w.rootUri.toString()),name:Bt(w.state?.HEAD)}),w.onDidChangeState&&g.push(w.onDidChangeState(p)));E?.setBranches(b)},v=h.onDidChangeState?.(p),T=()=>{if(!d){d=!0,v?.dispose();for(let b of g)b.dispose();g=[],ce===p&&(ce=()=>{}),Ee===T&&(Ee=void 0)}};Ee=T,ce=p,p()})().catch(n=>{if(!l){let m=n instanceof Error?n.message:String(n);a=!1,i=m,o.window.showWarningMessage(`Git branch activity is unavailable: ${m}`)}});let x=()=>({status:r||!E?"unavailable":E.isEnabled()?"enabled":"disabled",gitStatus:a?"available":"unavailable",gitUnavailableReason:a?"":i,workspaces:E?Ye(E.snapshot()):[]}),O=()=>{let n=f.snapshot();return{...n,excluded:!!n.activeFile&&f.isExcluded(n.activeFile)}},j,q,B=Promise.resolve(),z=new Map,R=async()=>{if(j)return j;q||(q=Mr(t),Qe=q);try{return j=await q,j}finally{q=void 0,Qe=void 0}},C=n=>{if(l)return Promise.reject(new Error("Time Tracker is shutting down; reopen it before editing."));let m=B.then(async()=>{let h=await R(),g=n(h);if(g!==h){await _t(t,g),j=g;for(let d of u)await d.webview.postMessage({type:"saved",data:{...g,...O(),workspaceActivity:x()}})}});return B=m.then(()=>{},()=>{}),Vt=B,m},P=o.commands.registerCommand("time-tracker.exportTimesheet",async()=>{try{await B;let n=await R(),m=Jt(n),h=await $e(`time-tracker-timesheet-${m.exportedAt.slice(0,10)}.json`,"json",()=>Buffer.from(`${JSON.stringify(m,null,2)}
`,"utf8"),Le(t));h&&o.window.showInformationMessage(`Timesheet data saved to ${h}`)}catch(n){let m=n instanceof Error?n.message:String(n);o.window.showErrorMessage(`Could not export timesheet data: ${m}`)}}),se=o.commands.registerCommand("time-tracker.importTimesheet",async()=>{try{let n=await Be("importDirectory"),m=await o.window.showOpenDialog({canSelectFiles:!0,canSelectFolders:!1,canSelectMany:!1,filters:{"Time Tracker timesheet":["json"],"All files":["*"]},openLabel:"Import timesheet data",...n?{defaultUri:o.Uri.file(n)}:{}});if(!m?.length)return;let h=await(0,F.open)(m[0].fsPath,"r"),g;try{let b=await h.stat();if(!b.isFile())throw new Error("Select a regular JSON file.");if(b.size>ye)throw new Error(`The timesheet file is too large. The limit is ${ye} bytes.`);g=await h.readFile({encoding:"utf8"})}finally{await h.close()}let d=Yt(g);await B;let p=it(await R(),d);if(await o.window.showWarningMessage(`Import ${p.addedEntries} new entries and ${p.addedHolidays} new holidays? ${p.skippedEntries} conflicting entries will be skipped and existing local entries will be kept. Preferences will be kept.`,{modal:!0},"Import")!=="Import")return;let T;await C(b=>(T=it(b,d),T.state)),o.window.showInformationMessage(`Timesheet import complete: ${T.addedEntries} entries and ${T.addedHolidays} holidays added; ${T.skippedEntries} conflicting entries skipped because local entries were kept.`)}catch(n){let m=n instanceof Error?n.message:String(n);o.window.showErrorMessage(`Could not import timesheet data: ${m}`)}}),G=()=>{let n=x();for(let m of u)m.webview.postMessage({type:"workspaceActivity",data:n})},me=o.commands.registerCommand("time-tracker.exportWorkspaceActivity",async()=>{try{if(!E||r)throw new Error("Workspace activity data is unavailable.");if(await o.window.showWarningMessage("Export workspace activity? The file contains workspace and Git branch names.",{modal:!0,detail:"Review the JSON file before sharing it. It contains no source contents, file paths, task commands, or launch configuration data."},"Export")!=="Export")return;let m=Rt(E.snapshot()),h=await $e(`workspace-activity-${m.exportedAt.slice(0,10)}.json`,"json",()=>Buffer.from(`${JSON.stringify(m,null,2)}
`,"utf8"));h&&o.window.showInformationMessage(`Workspace activity saved to ${h}`)}catch(n){let m=n instanceof Error?n.message:String(n);o.window.showErrorMessage(`Could not export workspace activity: ${m}`)}}),Q=o.window.createStatusBarItem(o.StatusBarAlignment.Right,100);Q.command="time-tracker.openTimesheet",Q.text="$(watch) 0h 00m | 0h 00m",Q.tooltip=`Total tracked: 0h 00m
Current file: 0h 00m
Click to open Time Tracker`,Q.show();let de=r?"Usage unavailable":E?.isEnabled()?"":"Usage off",H=()=>{if(r||!E){de="Usage unavailable";return}if(!E.isEnabled()){de="Usage off";return}let n=Lt(E.snapshot()),m=_(Math.floor(n.yesterdaySeconds/60)),h=_(Math.floor(n.sevenDaySeconds/60));de=`Yesterday ${m} | 7d ${h}`};H();let Y=n=>{let m=n instanceof Error?n.message:String(n);o.window.showErrorMessage(`Could not save automatic file time data: ${m}`)},K=()=>{let n=O(),m=Re(n),h=_(Math.floor(m.total/6e4)),g=_(Math.floor(m.current/6e4)),d=n.activeFile?`Current file (${W.basename(n.activeFile)})`:"Current file";Q.text=`${n.paused?"$(debug-pause)":"$(watch)"} ${h} | ${g}`+(n.excluded?" Excluded":n.activeFile?"":" Waiting")+(de?` | ${de}`:"");let p=r?"Workspace usage unavailable":E?.isEnabled()?`Workspace tracking on, ${o.window.state.focused?"focused":"unfocused"}`:"Workspace tracking off";Q.tooltip=`Total tracked: ${h}
${d}: ${g}
${n.paused?`Automatic tracking paused
`:n.excluded?`Current file excluded
`:""}${p}
Click to open Time Tracker`,ve.update();for(let v of u)v.webview.postMessage({type:"fileTimes",data:n})},He=async n=>{K();try{await n}catch(m){Y(m)}K()},ct=()=>l?Promise.resolve():He(f.setPaused(!f.snapshot().paused)),ve=new Pe(O,ct),Gt=o.commands.registerCommand("time-tracker.showFloatingTimer",()=>ve.show()),Qt=o.commands.registerCommand("time-tracker.hideFloatingTimer",()=>ve.hide()),Zt=o.commands.registerCommand("time-tracker.toggleTracking",ct),Xt=o.commands.registerCommand("time-tracker.manageExclusions",async()=>{if(l){o.window.showErrorMessage("Time Tracker is shutting down.");return}let n=o.window.activeTextEditor,m=n?.document.uri.scheme==="file"?n.document.uri.fsPath:void 0,h=m?[m,...e.filter(v=>v!==m)]:e;if(!h.length){o.window.showInformationMessage("No local file is active and no files are excluded.");return}let g=await o.window.showQuickPick(h.map(v=>({label:`${f.isExcluded(v)?"Include":"Exclude"} ${W.basename(v)}`,description:v,file:v})),{placeHolder:"Choose a local file to exclude or include"});if(!g)return;let d=new Set(e);d.has(g.file)?d.delete(g.file):d.add(g.file),e=[...d];let p=f.setExcludedFiles(e);K();try{await p,o.window.showInformationMessage(`${W.basename(g.file)} is ${f.isExcluded(g.file)?"excluded":"included"}.`)}catch(v){Y(v)}K()}),er=o.commands.registerCommand("time-tracker.resetFileTimes",async()=>{if(l){o.window.showErrorMessage("Time Tracker is shutting down.");return}if(await o.window.showWarningMessage("Reset all automatic file activity across workspaces? Timesheet entries, exclusions, and exports will be kept.",{modal:!0},"Reset")==="Reset")try{await f.reset(),K(),o.window.showInformationMessage("Automatic file activity was reset.")}catch(m){Y(m),K()}}),tr=o.commands.registerCommand("time-tracker.resetWorkspaceActivity",async()=>{if(l){o.window.showErrorMessage("Time Tracker is shutting down.");return}if(!E||r){o.window.showErrorMessage("Workspace activity data is unavailable.");return}if(await o.window.showWarningMessage("Reset all workspace activity across workspaces? Manual entries, file activity, exclusions, preferences, and exports will be kept.",{modal:!0},"Reset")==="Reset")try{await E.reset(),G(),H(),K(),o.window.showInformationMessage("Workspace activity was reset.")}catch(m){let h=m instanceof Error?m.message:String(m);o.window.showErrorMessage(`Could not reset workspace activity: ${h}`)}}),Ue=()=>{if(l)return;let n=o.window.activeTextEditor,m=o.window.state.focused&&n?.document.uri.scheme==="file"?n.document.uri.fsPath:void 0;He(f.setActiveFile(m))};Ue();let rr=o.window.onDidChangeActiveTextEditor(Ue),ir=o.window.onDidChangeWindowState(()=>{Ue(),E?.setFocused(o.window.state.focused),H()}),ar=o.workspace?.onDidChangeWorkspaceFolders?.(()=>{E?.setWorkspace(xe()),ce(),H(),G()})??{dispose:()=>{}},nr=o.workspace?.onDidChangeConfiguration?.(n=>{if(!n.affectsConfiguration("diarium.workspaceActivity.enabled"))return;let m=o.workspace.getConfiguration("diarium").get("workspaceActivity.enabled",!1);E?.setEnabled(m),E?.setWorkspace(xe()),E?.setFocused(o.window.state.focused),m||pe.dispose(),ce(),H()})??{dispose:()=>{}},lt=setInterval(()=>{l||He(f.checkpoint())},6e4),ut=setInterval(()=>{l||(ce(),E?.checkpoint()?.then(()=>{H(),K(),G()}).catch(m=>{let h=m instanceof Error?m.message:String(m);o.window.showErrorMessage(`Could not save workspace activity: ${h}`)}))},6e4),pt=setInterval(K,1e3);Ze=()=>{l=!0,clearInterval(lt),clearInterval(ut),clearInterval(pt)};let or=o.commands.registerCommand("time-tracker.openTimeCard",()=>{let n;try{n=Ke(he?.snapshot().fileTimes??{})}catch(d){let p=d instanceof Error?d.message:String(d);o.window.showErrorMessage(`Could not generate the time card: ${p}`);return}let m=o.window.createWebviewPanel("timeTrackerCard","Time Card Preview",o.ViewColumn.One,{enableScripts:!0,localResourceRoots:[]}),h=()=>{m.webview.html=Je(n,{nonce:(0,ge.randomBytes)(16).toString("hex")})};h();let g=m.webview.onDidReceiveMessage(async d=>{try{if(d.type==="refresh")n=Ke(he?.snapshot().fileTimes??{}),h();else if(d.type==="export"){if(d.format!=="html"&&d.format!=="pdf")throw new Error("Choose HTML or PDF for the time card export.");let p=d.format,v=n,T=`time-card-${v.generatedAt.slice(0,10)}.${p}`,b=await $e(T,p,()=>p==="html"?Buffer.from(Je(v),"utf8"):At(v));b&&o.window.showInformationMessage(`Time card saved to ${b}`)}}catch(p){let v=p instanceof Error?p.message:String(p);o.window.showErrorMessage(`Could not generate or export the time card: ${v}`)}});m.onDidDispose(()=>g.dispose())}),sr=o.commands.registerCommand("time-tracker.openTimesheet",async()=>{if(l){o.window.showErrorMessage("Time Tracker is shutting down; reopen it before editing.");return}let n=o.window.createWebviewPanel("timeTracker","Time Tracker",o.ViewColumn.One,{enableScripts:!0,retainContextWhenHidden:!0}),m=!1;try{await R()}catch(d){n.dispose();let p=d instanceof Error?d.message:String(d);o.window.showErrorMessage(`Could not load ${Le(t)}: ${p}`);return}u.add(n),n.onDidDispose(()=>u.delete(n)),n.webview.html=ft(n.webview);let h=async()=>{await n.webview.postMessage({type:"state",data:{...await R(),...O(),workspaceActivity:x()}})};function g(d,p){if(!d||!p||d.id!==p.id||d.date!==p.date||d.task!==p.task||d.timeIn!==p.timeIn||d.timeOut!==p.timeOut)throw new Error("This entry changed in another view. Reload it before editing again.")}n.webview.onDidReceiveMessage(async d=>{if(!d||typeof d!="object"||typeof d.type!="string"){o.window.showErrorMessage("Invalid Time Tracker message.");return}try{switch(d.type){case"maintenanceAction":if(typeof d.command!="string"||!Fr.has(d.command))throw new Error("Choose a valid maintenance action.");if(l)throw new Error("Time Tracker is shutting down.");if(m)break;m=!0;try{await o.commands.executeCommand(d.command),await n.webview.postMessage({type:"maintenanceActionComplete"})}finally{m=!1}break;case"showFloatingTimer":ve.show();break;case"openTimeCard":await o.commands.executeCommand("time-tracker.openTimeCard");break;case"importOutlookCalendar":{let p=await Be("outlookImportDirectory")??await Be("importDirectory"),v=await o.window.showOpenDialog({canSelectFiles:!0,canSelectFolders:!1,canSelectMany:!1,filters:{"Outlook Calendar":["ics"],"All files":["*"]},openLabel:"Import Outlook Calendar",...p?{defaultUri:o.Uri.file(p)}:{}});if(!v?.length){await n.webview.postMessage({type:"maintenanceActionComplete"});break}let T=await(0,F.open)(v[0].fsPath,"r"),b;try{let L=await T.stat();if(!L.isFile())throw new Error("Select a regular Outlook calendar .ics file.");if(L.size>ye)throw new Error(`The calendar file is too large. The limit is ${ye} bytes.`);b=await T.readFile({encoding:"utf8"})}finally{await T.close()}let w=ht(b);if(!w.length)throw new Error("No timed or all-day calendar entries found in this Outlook .ics file.");await B;let J=await R(),M=new Set(Object.values(J.entries).flat().map(L=>JSON.stringify([L.date,L.task,L.timeIn,L.timeOut]))),ee=w.filter(L=>!M.has(JSON.stringify([L.date,L.task,L.timeIn,L.timeOut])));if(!ee.length){o.window.showInformationMessage("Outlook Calendar import complete: 0 entries added."),await n.webview.postMessage({type:"maintenanceActionComplete"});break}if(await o.window.showWarningMessage(`Import ${ee.length} calendar ${ee.length===1?"entry":"entries"}?`,{modal:!0},"Import")!=="Import"){await n.webview.postMessage({type:"maintenanceActionComplete"});break}let be=0;await C(L=>{let Se={...L.entries};for(let re of ee){let dr=JSON.stringify([re.date,re.task,re.timeIn,re.timeOut]);if(Object.values(Se).flat().some(Ie=>JSON.stringify([Ie.date,Ie.task,Ie.timeIn,Ie.timeOut])===dr))continue;let cr={...re,id:Or(re)};Se[re.date]=[...Se[re.date]??[],cr],be++}return be?{...L,entries:Se}:L}),o.window.showInformationMessage(`Outlook Calendar import complete: ${be} entries added.`),await n.webview.postMessage({type:"maintenanceActionComplete"});break}case"ready":await h();break;case"addHoliday":case"deleteHoliday":{let p=d.holiday;if(!p||typeof p!="object"||qe(p))throw new Error("Enter a valid holiday date and name.");let v={date:p.date,name:p.name.trim()};await C(T=>{let b=T.holidays.some(w=>w.date===v.date&&w.name===v.name);if(d.type==="addHoliday"&&b)throw new Error("This holiday already exists on that date.");if(d.type==="deleteHoliday"&&!b)throw new Error("This holiday was removed in another view.");return{...T,holidays:d.type==="addHoliday"?[...T.holidays,v]:T.holidays.filter(w=>w.date!==v.date||w.name!==v.name)}}),d.type==="addHoliday"&&await n.webview.postMessage({type:"holidayAdded",holiday:v});break}case"createEntry":case"saveEntry":{let p=d.entry;if(!p||typeof p.date!="string"||typeof p.task!="string"||typeof p.timeIn!="string"||typeof p.timeOut!="string"||!U(p.date))throw new Error("Enter a valid date, activity, and time values.");let v=!p.task.trim()&&!p.timeIn&&!p.timeOut,T=v&&d.type==="saveEntry"?void 0:we(p);if(T)throw new Error(T);if(d.type==="createEntry"){if(typeof d.requestId!="string"||!d.requestId||d.requestId.length>128)throw new Error("The new entry request is invalid. Try again.");let b={...p,id:Kt(),task:p.task.trim()},w=z.get(d.requestId);if(w){if(!(w.entry.date===b.date&&w.entry.task===b.task&&w.entry.timeIn===b.timeIn&&w.entry.timeOut===b.timeOut))throw new Error("The create-entry request is invalid.");await w.operation,await n.webview.postMessage({type:"entryCreated",requestId:d.requestId,entry:w.entry});break}let J=C(M=>({...M,entries:{...M.entries,[p.date]:[...M.entries[p.date]??[],b]}}));z.set(d.requestId,{entry:b,operation:J});try{await J}catch(M){throw z.delete(d.requestId),M}await n.webview.postMessage({type:"entryCreated",requestId:d.requestId,entry:b});break}if(!tt(d.id))throw new Error("Select a saved entry before editing it.");await C(b=>{let w=b.entries[p.date]??[],J=w.findIndex(te=>te.id===d.id),M=w[J];g(M,d.expected);let ee={...b.entries};if(v){let te=w.filter(be=>be.id!==d.id);te.length?ee[p.date]=te:delete ee[p.date]}else{let te=[...w];te[J]={...p,id:M.id,task:p.task.trim()},ee[p.date]=te}return{...b,entries:ee}});break}case"deleteEntry":if(!d.date||!U(d.date)||!tt(d.id))throw new Error("Select a valid entry to delete.");await C(p=>{let v=d.date,T=p.entries[v]??[],b=T.find(M=>M.id===d.id);g(b,d.expected);let w={...p.entries},J=T.filter(M=>M.id!==d.id);return J.length?w[v]=J:delete w[v],{...p,entries:w}});break;case"setPeriod":if(typeof d.periodStart!="string"||!U(d.periodStart))throw new Error("Enter a valid period start date.");if(typeof d.periodEnd!="string"||!U(d.periodEnd))throw new Error("Enter a valid period end date.");if(d.periodEnd<d.periodStart)throw new Error("Period end must be on or after period start.");await C(p=>{if(p.periodStart!==d.expectedStart||p.periodEnd!==d.expectedEnd)throw new Error("The reporting period changed in another view. Reload it before editing again.");return{...p,periodStart:d.periodStart,periodEnd:d.periodEnd}});break;case"setHourlyRate":{if(typeof d.value!="string"||d.value!==""&&!/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(d.value))throw new Error("Enter a valid hourly rate of zero or more.");let p=d.value===""?null:Number(d.value);if(p!==null&&(!Number.isFinite(p)||p<0))throw new Error("Enter a valid hourly rate of zero or more.");await C(v=>{if(v.hourlyRate!==d.expectedValue)throw new Error("The hourly rate changed in another view. Reload it before editing again.");return{...v,hourlyRate:p}});break}case"requestReportAction":{await B;let p=await R(),v=await o.window.showQuickPick([{label:"Print report",detail:"Open a PDF in your default viewer, then choose Print",value:"print"},{label:"Save as PDF",detail:"Choose a location and save a PDF file",value:"pdf"}],{placeHolder:"Choose how to export this report"});if(v?.value==="print"){try{let T=await Ve(p),b=W.join(t.globalStorageUri.fsPath,"print-reports");await(0,F.mkdir)(b,{recursive:!0});let w=await(0,F.mkdtemp)(W.join(b,"report-")),J=`timesheet-${p.periodStart}-to-${p.periodEnd}.pdf`,M=W.join(w,J);if(await(0,F.writeFile)(M,T),!await o.env.openExternal(o.Uri.file(M)))throw new Error("No PDF viewer could be opened. Use Save as PDF and open the file manually.");o.window.showInformationMessage("Report opened in your default PDF viewer. Use its Print command to print.")}catch(T){let b=T instanceof Error?T.message:String(T);o.window.showErrorMessage(`Could not open the report for printing: ${b}`)}break}if(v?.value==="pdf"){let T=`timesheet-${p.periodStart}-to-${p.periodEnd}.pdf`;try{let b=await $e(T,"pdf",()=>Ve(p));b&&o.window.showInformationMessage(`PDF saved to ${b}`)}catch(b){let w=b instanceof Error?b.message:String(b);o.window.showErrorMessage(`Could not save the PDF: ${w}`)}}break}}}catch(p){let v=p instanceof Error?p.message:String(p);if(d.type==="maintenanceAction"||d.type==="importOutlookCalendar"){await n.webview.postMessage({type:"maintenanceActionError",message:v});return}await n.webview.postMessage({type:"error",operation:d.type,id:d.id,requestId:d.requestId,view:d.view??(d.type==="setPeriod"||d.type==="setHourlyRate"?"report":"entries"),message:v})}})});t.subscriptions.push(sr,or,Gt,Qt,Zt,Xt,er,tr,P,me,se,ve,Q,rr,ir,ar,nr,je,ue,pe,k,D,$,S,V,{dispose:()=>clearInterval(lt)},{dispose:()=>clearInterval(ut)},{dispose:()=>clearInterval(pt)})}async function Lr(){Ze?.(),Ee?.(),Xe?.(),et?.();try{let e=(await Promise.allSettled([he?.setActiveFile(void 0),E?.shutdown(),Vt,Qe])).find(r=>r.status==="rejected");if(e&&e.status==="rejected")throw e.reason}finally{he=void 0,E=void 0,Ze=void 0,ce=()=>{},Ee=void 0,Xe=void 0,et=void 0,le?.(),le=void 0}}0&&(module.exports={activate,createTimesheetTransfer,deactivate,mergeTimesheetTransfer,parseTimesheetTransfer});
