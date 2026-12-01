"use strict";var fr=Object.create;var Oe=Object.defineProperty;var yr=Object.getOwnPropertyDescriptor;var gr=Object.getOwnPropertyNames;var hr=Object.getPrototypeOf,vr=Object.prototype.hasOwnProperty;var br=(e,t)=>{for(var r in t)Oe(e,r,{get:t[r],enumerable:!0})},yt=(e,t,r,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of gr(t))!vr.call(e,i)&&i!==r&&Oe(e,i,{get:()=>t[i],enumerable:!(a=yr(t,i))||a.enumerable});return e};var ie=(e,t,r)=>(r=e!=null?fr(hr(e)):{},yt(t||!e||!e.__esModule?Oe(r,"default",{value:e,enumerable:!0}):r,e)),wr=e=>yt(Oe({},"__esModule",{value:!0}),e);var Yr={};br(Yr,{activate:()=>Jr,createTimesheetTransfer:()=>Zt,deactivate:()=>Kr,mergeTimesheetTransfer:()=>nt,parseTimesheetTransfer:()=>Qt});module.exports=wr(Yr);var o=ie(require("vscode")),Jt=require("node:fs"),F=require("node:fs/promises"),ot=require("node:os"),N=ie(require("node:path"));function kr(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";return Array.from({length:32},()=>e[Math.floor(Math.random()*e.length)]).join("")}function gt(e){let t=kr();return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${e.cspSource} 'unsafe-inline'; script-src 'nonce-${t}';">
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
<button id="print-button" class="primary" type="button" title="Choose print, PDF, CSV, or JSON export">Print / Export</button>
</div>
<div class="report-heading"><h2 id="report-title">Reporting period</h2><span id="report-days" class="subtle"></span></div>
<p id="print-warning" role="status">Print opens a landscape A4 PDF in your default viewer. Export choices also save PDF, CSV, or JSON files directly to disk.</p>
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
<script nonce="${t}">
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
</html>`}function Ee(e){if(!B(e.date))return"Enter a valid holiday date.";if(typeof e.name!="string"||!e.name.trim()||e.name.length>240||/[\x00-\x1f\x7f]/.test(e.name))return"Enter a holiday name of up to 240 characters without control characters."}function B(e){if(typeof e!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(e)||e.startsWith("0000-"))return!1;let[t,r,a]=e.split("-").map(Number),i=new Date(`${e}T00:00:00Z`);return i.getUTCFullYear()===t&&i.getUTCMonth()===r-1&&i.getUTCDate()===a}function Fe(e){return!!/^([01]\d|2[0-3]):[0-5]\d$/.test(e)}function ye(e){if(!Fe(e.timeIn)||!Fe(e.timeOut))return;let[t,r]=e.timeIn.split(":").map(Number),[a,i]=e.timeOut.split(":").map(Number),s=t*60+r,d=a*60+i;return d<s&&(d+=1440),d-s}function Re(e){return[...e].sort((t,r)=>t.timeIn?r.timeIn?t.timeIn.localeCompare(r.timeIn):-1:r.timeIn?1:0)}function ht(e){if(typeof e!="string"||!e.trim())throw new Error("The Outlook calendar file is empty.");let t=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`).split(`
`),r=[];for(let u of t)/^[ \t]/.test(u)&&r.length?r[r.length-1]+=u.slice(1):r.push(u);function a(u){let f=u.indexOf(":");if(f<0)return{name:"",params:"",value:""};let y=u.slice(0,f).split(";");return{name:(y.shift()??"").toUpperCase(),params:y.join(";").toUpperCase(),value:u.slice(f+1)}}function i(u){return u.replace(/\\([nN])/g,`
`).replace(/\\,/g,",").replace(/\\;/g,";").replace(/\\\\/g,"\\").trim()}function s(u,f){let l=f.includes("VALUE=DATE")||/^\d{8}$/.test(u),y,k,I,C=0,E=0;if(l){let D=/^(\d{4})(\d{2})(\d{2})$/.exec(u);if(!D)return;y=D[1]?Number(D[1]):0,k=Number(D[2]),I=Number(D[3])}else{let D=/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})?Z?$/.exec(u);if(!D)return;if(y=Number(D[1]),k=Number(D[2]),I=Number(D[3]),C=Number(D[4]),E=Number(D[5]),u.endsWith("Z")){let J=new Date(Date.UTC(y,k-1,I,C,E));y=J.getFullYear(),k=J.getMonth()+1,I=J.getDate(),C=J.getHours(),E=J.getMinutes()}}let P=`${String(y).padStart(4,"0")}-${String(k).padStart(2,"0")}-${String(I).padStart(2,"0")}`;if(B(P))return{date:P,time:l?"":`${String(C).padStart(2,"0")}:${String(E).padStart(2,"0")}`,allDay:l}}let d=[];for(let u=0;u<r.length;u++){if(r[u].toUpperCase()!=="BEGIN:VEVENT")continue;let f=[];for(u++;u<r.length&&r[u].toUpperCase()!=="END:VEVENT";u++)f.push(r[u]);let l=f.map(a);if(l.some(D=>D.name==="STATUS"&&D.value.trim().toUpperCase()==="CANCELLED"))continue;let y=l.find(D=>D.name==="SUMMARY"),k=l.find(D=>D.name==="DTSTART");if(!k)continue;let I=s(k.value.trim(),k.params);if(!I)continue;let C=l.find(D=>D.name==="DTEND"),E=C?s(C.value.trim(),C.params):void 0,P=y?i(y.value):"Untitled calendar event";P&&(I.allDay?d.push({date:I.date,task:P,timeIn:"",timeOut:""}):E&&!E.allDay&&d.push({date:I.date,task:P,timeIn:I.time,timeOut:E.time}))}return d}function Pe(e,t){if(!B(e)||!Number.isSafeInteger(t))throw new RangeError("Enter a valid calendar date and day offset.");let r=new Date(`${e}T00:00:00Z`);return r.setUTCDate(r.getUTCDate()+t),vt(r)}function vt(e){if(!Number.isFinite(e.getTime())||e.getUTCFullYear()<1||e.getUTCFullYear()>9999)throw new RangeError("Date is outside the supported four-digit calendar range.");return e.toISOString().slice(0,10)}function Me(e){if(!B(e))throw new RangeError("Enter a valid period start date.");let[t,r,a]=e.split("-").map(Number),i=new Date(`${e}T00:00:00Z`);i.setUTCDate(1),i.setUTCFullYear(t,r+1,0);let s=i.getUTCDate();return i.setUTCDate(Math.min(a,s)-1),vt(i)}function ce(e){if(!B(e.date))return"Enter a valid calendar date.";if(typeof e.task!="string"||!e.task.trim())return"Enter an activity description.";if(typeof e.timeIn!="string"||e.timeIn&&!Fe(e.timeIn))return"Time In must use 24-hour HH:mm format.";if(typeof e.timeOut!="string"||e.timeOut&&!Fe(e.timeOut))return"Time Out must use 24-hour HH:mm format."}function bt(e){return!!e.timeIn!=!!e.timeOut}function V(e){return`${Math.floor(e/60)}h ${String(e%60).padStart(2,"0")}m`}var wt=ie(require("pdfkit"));function We(e){let[t,r,a]=e.split("-").map(Number),i=new Date(0);return i.setUTCFullYear(t,r-1,a),new Intl.DateTimeFormat("en",{day:"2-digit",month:"short",year:"numeric",timeZone:"UTC"}).format(i)}function xr(e){let t=new Date(`${e}T00:00:00Z`),r=new Intl.DateTimeFormat("en",{weekday:"short",timeZone:"UTC"}).format(t);return t.getUTCDay()===0||t.getUTCDay()===6?`${r} (Weekend)`:r}function Er(e,t){return Re(e[t]??[])}function Ke(e){return new Promise((t,r)=>{if(!B(e.periodStart))throw new Error("Cannot generate PDF: invalid period start date.");if(e.hourlyRate!==null&&(!Number.isFinite(e.hourlyRate)||e.hourlyRate<0))throw new Error("Cannot generate PDF: hourly rate must be finite and non-negative.");let a;try{a=e.periodEnd===void 0?Me(e.periodStart):e.periodEnd}catch{throw new Error("Cannot generate PDF: period end is outside the supported calendar.")}if(!B(a)||a<e.periodStart)throw new Error("Cannot generate PDF: invalid period end or period end precedes period start.");let i=new wt.default({layout:"landscape",size:"A4",margins:{top:28,bottom:28,left:28,right:28},compress:!0}),s=[];i.on("data",T=>s.push(T)),i.on("error",r),i.on("end",()=>t(Buffer.concat(s)));let d=i.page.width-i.page.margins.left-i.page.margins.right,u=[70,70,d-70-70-48-48-60-70,48,48,60,70],f=3;i.font("Helvetica").fontSize(7.5);let l=i.currentLineHeight(!0),y=2,k=[],I=0,C=new Set;for(let T=e.periodStart;;T=Pe(T,1)){let R=Er(e.entries,T),H=(e.holidays??[]).filter(O=>O.date===T),q=R.length?R:[{date:T,task:"",timeIn:"",timeOut:""}],j=R.map(ye).filter(O=>O!==void 0),z=j.reduce((O,W)=>O+W,0),M=V(z);j.length&&(C.add(T),I+=z);for(let[O,W]of q.entries()){if(R.length){let U=ce(W);if(W.date!==T||U)throw new Error(`Cannot generate PDF: invalid entry for ${T}. ${U??"Entry date does not match."}`)}if(/[^\x20-\x7e]/.test(W.task))throw new Error(`Cannot generate PDF: activity for ${T} contains unsupported characters; only printable ASCII is supported.`);let se=O===0?H.map(U=>`Public holiday: ${U.name}`):[];if(se.some(U=>/[^\x20-\x7e]/.test(U)))throw new Error(`Cannot generate PDF: holiday for ${T} contains unsupported characters; only printable ASCII is supported.`);let G=[];for(let U of[...se,W.task]){let _="";for(let K of U){if(i.widthOfString(_+K)>u[2]-f*2){if(!_)throw new Error(`Cannot generate PDF: activity for ${T} cannot fit in the activity column.`);G.push(_),_=""}_+=K}(_||!G.length)&&G.push(_)}let fe=ye(W),Z=!!W.timeIn!=!!W.timeOut,de=new Date(`${T}T00:00:00Z`).getUTCDay()%6===0;k.push({values:[We(T),xr(T),W.task,W.timeIn,W.timeOut,fe===void 0?Z?"INCOMPLETE":"":V(fe),O===0?M:""],taskLines:G,fill:Z?"#fff2cc":de?"#eeeeee":"#ffffff"})}if(T===a)break}let E=`Total hours: ${V(I)}     Days logged: ${C.size}`,P=`Generated ${We(new Date().toISOString().slice(0,10))}. Weekend and incomplete entries are labeled.`,D=["Date","Day","Activity","Time In","Time Out","Entry duration","Daily total"],J=`Reporting period: ${We(e.periodStart)} to ${We(a)}`,ct=l+y,De=22+l;if(i.font("Helvetica-Bold").fontSize(7.5),D.some((T,R)=>i.widthOfString(T)>u[R]-f*2))throw new Error("Cannot generate PDF: a column heading does not fit.");i.font("Helvetica").fontSize(7.5);for(let T of k)if(T.values.some((R,H)=>H!==2&&i.widthOfString(R)>u[H]-f*2))throw new Error("Cannot generate PDF: a report value does not fit in its column.");if(i.widthOfString(P)>d)throw new Error("Cannot generate PDF: report summary does not fit on the page.");if(i.font("Helvetica-Bold").fontSize(9),i.widthOfString(E)>d)throw new Error("Cannot generate PDF: report summary does not fit on the page.");if(i.font("Helvetica").fontSize(9),i.widthOfString(J)>d)throw new Error("Cannot generate PDF: period does not fit on the page.");let X=i.page.margins.left,A=0,oe=!1,ze=(T,R,H,q=!1)=>{let j=l+y,z=X;i.rect(z,A,d,j).fill(H);for(let M=0;M<T.length;M++){let O=u[M];i.rect(z,A,O,j).lineWidth(.35).stroke("#999999"),i.font(q?"Helvetica-Bold":"Helvetica").fontSize(7.5).fillColor("#222222"),i.text(M===2?R[0]:T[M],z+f,A+y/2,{lineBreak:!1}),z+=O}A+=j},pe=()=>{oe?i.addPage():oe=!0,A=i.page.margins.top,i.font("Helvetica-Bold").fontSize(14).fillColor("#202020").text("Time Tracker",X,A,{lineBreak:!1}),A+=20,i.font("Helvetica").fontSize(9).fillColor("#333333").text(J,X,A,{lineBreak:!1}),A+=16,ze(D,[D[2]],"#dddddd",!0)};pe();let me=()=>i.page.height-i.page.margins.bottom,lt=()=>Math.max(1,Math.floor((me()-A-y)/l));for(let T of k){let R=0,H=!0;for(;R<T.taskLines.length;){let q=Math.min(T.taskLines.length-R,lt());if(A+q*l+y>me()){pe();continue}let j=T.taskLines.slice(R,R+q),z=H?T.values:[T.values[0],T.values[1],"","","","",""],M=X,O=q*l+y;i.rect(M,A,d,O).fill(T.fill);for(let W=0;W<z.length;W++){let se=u[W];i.rect(M,A,se,O).lineWidth(.35).stroke("#999999"),i.font("Helvetica").fontSize(7.5).fillColor("#222222"),(W===2?j:[z[W]]).forEach((G,fe)=>{i.text(G,M+f,A+y/2+fe*l,{lineBreak:!1})}),M+=se}A+=O,R+=q,H=!1,R<T.taskLines.length&&pe()}}A+De>me()&&pe(),A+=8,i.font("Helvetica-Bold").fontSize(9).fillColor("#202020").text(E,X,A,{lineBreak:!1}),A+=14,i.font("Helvetica").fontSize(7.5).fillColor("#555555").text(P,X,A,{lineBreak:!1}),i.end()})}var Tr=["Date","Day","Activity","Time In","Time Out","Entry Duration","Daily Total","Public Holidays","Weekend","Incomplete"];function Sr(e){let t=new Date(`${e}T00:00:00Z`);return{name:new Intl.DateTimeFormat("en",{weekday:"long",timeZone:"UTC"}).format(t),weekend:t.getUTCDay()===0||t.getUTCDay()===6}}function Ir(e){let t=(e.holidays??[]).filter(r=>r.date>=e.periodStart&&r.date<=e.periodEnd).map(r=>({...r})).sort((r,a)=>r.date.localeCompare(a.date)||r.name.localeCompare(a.name));for(let r of t){let a=Ee(r);if(a)throw new Error(`Cannot export report: invalid holiday for ${r.date}. ${a}`)}return t}function kt(e,t){if(!B(e.periodStart)||!B(e.periodEnd)||e.periodEnd<e.periodStart)throw new Error("Cannot export report: invalid period start or end.");if(!Number.isFinite(Date.parse(t))||new Date(t).toISOString()!==t)throw new Error("Cannot export report: invalid export timestamp.");let r=Ir(e),a=[],i=0,s=0;for(let d=e.periodStart;;d=Pe(d,1)){let u=Sr(d),f=Re(e.entries[d]??[]),l=f.length?f:[{date:d,task:"",timeIn:"",timeOut:""}],y=f.map(ye).filter(C=>C!==void 0),k=y.reduce((C,E)=>C+E,0);y.length&&(s++,i+=k);let I=r.filter(C=>C.date===d).map(C=>C.name);for(let[C,E]of l.entries()){if(f.length){let P=ce(E);if(E.date!==d||P)throw new Error(`Cannot export report: invalid entry for ${d}. ${P??"Entry date does not match."}`)}a.push({date:d,day:u.name,activity:E.task,timeIn:E.timeIn,timeOut:E.timeOut,durationMinutes:ye(E)??null,dailyMinutes:C===0?k:null,weekend:u.weekend,incomplete:bt(E),holidays:I})}if(d===e.periodEnd)break}return{kind:"time-tracker-report",schemaVersion:1,exportedAt:t,period:{start:e.periodStart,end:e.periodEnd},totalMinutes:i,daysLogged:s,holidays:r,entries:a}}function xt(e,t=new Date().toISOString()){return kt(e,t)}function Dr(e){let t=String(e);return/[",\r\n]/.test(t)?`"${t.replace(/"/g,'""')}"`:t}function Et(e,t=new Date().toISOString()){let r=kt(e,t),a=[Tr.join(",")];for(let i of r.entries)a.push([i.date,i.day,i.activity,i.timeIn,i.timeOut,i.incomplete?"INCOMPLETE":i.durationMinutes===null?"":V(i.durationMinutes),i.dailyMinutes===null?"":V(i.dailyMinutes),i.holidays.join(";"),i.weekend,i.incomplete].map(Dr).join(","));return`${a.join(`\r
`)}\r
`}var Tt=require("node:perf_hooks");function $e(e){return{total:Object.values(e.fileTimes).reduce((t,r)=>t+r,0),current:e.activeFile&&Object.hasOwn(e.fileTimes,e.activeFile)?e.fileTimes[e.activeFile]:0}}function Cr(e){if(e===void 0)return{};if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Invalid stored file time data: expected an object of file paths and durations.");let t=Object.getPrototypeOf(e),r=t&&Object.getOwnPropertyDescriptor(t,"constructor")?.value;if(t!==null&&(Object.getPrototypeOf(t)!==null||typeof r!="function"||Function.prototype.toString.call(r)!==Function.prototype.toString.call(Object)))throw new Error("Invalid stored file time data: expected an object of file paths and durations.");let a=Object.create(null);for(let[i,s]of Object.entries(e)){if(!i||typeof s!="number"||!Number.isFinite(s)||s<0)throw new Error(`Invalid stored file time data for ${JSON.stringify(i)}: expected a non-negative finite duration.`);a[i]=s}return{...a}}var Ne=class{constructor(t,r,a=()=>Tt.performance.now(),i=[]){this.persistFileTimes=r;this.now=a;Object.assign(this.fileTimes,Cr(t)),this.excludedFiles=new Set(i)}persistFileTimes;now;fileTimes=Object.create(null);activeFile;startedAt;paused=!1;writeQueue=Promise.resolve();pendingSnapshots=new Set;excludedFiles;setActiveFile(t){let r=this.now();return this.accrueTime(r),this.activeFile=t||void 0,this.startedAt=this.isTracking()?r:void 0,this.persist()}setPaused(t){let r=this.now();return this.accrueTime(r),this.paused=t,this.startedAt=this.isTracking()?r:void 0,this.persist()}isExcluded(t){return this.excludedFiles.has(t)}setExcludedFiles(t){let r=this.now();return this.accrueTime(r),this.excludedFiles=new Set(t),this.startedAt=this.isTracking()?r:void 0,this.persist()}reset(){this.accrueTime(this.now());let t={...this.fileTimes},r=[...this.excludedFiles];this.pendingSnapshots.add(t);let a=this.writeQueue.then(async()=>{try{await this.persistFileTimes({},r)}catch(i){try{await this.persistFileTimes({...this.fileTimes},[...this.excludedFiles])}catch(s){throw new Error(`File time reset failed: ${String(i)}; recovery write failed: ${String(s)}. Retry saving file times.`)}throw i}this.subtractBaseline(this.fileTimes,t);for(let i of this.pendingSnapshots)i!==t&&this.subtractBaseline(i,t)}).finally(()=>this.pendingSnapshots.delete(t));return this.writeQueue=a.then(()=>{},()=>{}),a}checkpoint(){return this.accrueTime(this.now()),this.persist()}snapshot(){let t={...this.fileTimes};this.activeFile&&this.startedAt!==void 0&&Object.defineProperty(t,this.activeFile,{value:(this.fileTimes[this.activeFile]??0)+Math.max(0,this.now()-this.startedAt),enumerable:!0,configurable:!0,writable:!0});for(let[r,a]of Object.entries(t))a===0&&!(r===this.activeFile&&this.isTracking())&&delete t[r];return{fileTimes:t,activeFile:this.activeFile??null,paused:this.paused}}isTracking(){return!!this.activeFile&&!this.paused&&!this.excludedFiles.has(this.activeFile)}accrueTime(t){this.activeFile&&this.startedAt!==void 0&&(this.fileTimes[this.activeFile]=(this.fileTimes[this.activeFile]??0)+Math.max(0,t-this.startedAt)),this.startedAt=this.isTracking()?t:void 0}subtractBaseline(t,r){for(let[a,i]of Object.entries(r))if(Object.hasOwn(t,a)){let s=t[a]-i;s>0?t[a]=s:delete t[a]}}persist(){let t={...this.fileTimes},r=[...this.excludedFiles];this.pendingSnapshots.add(t);let a=this.writeQueue.then(()=>this.persistFileTimes({...t},r)).finally(()=>this.pendingSnapshots.delete(t));return this.writeQueue=a.then(()=>{},()=>{}),a}};var je=ie(require("vscode")),It=require("node:crypto"),Dt=ie(require("node:path"));function St(e){let t=Math.floor(e/1e3);return[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(r=>String(r).padStart(2,"0")).join(":")}var Be=class{constructor(t,r){this.snapshot=t;this.toggleTracking=r}snapshot;toggleTracking;panel;show(){if(this.panel){this.panel.reveal(this.panel.viewColumn,!0),this.update();return}let t=je.window.createWebviewPanel("timeTrackerFloatingTimer","Floating Timer",{viewColumn:je.ViewColumn.Beside,preserveFocus:!0},{enableScripts:!0,retainContextWhenHidden:!0,localResourceRoots:[]});this.panel=t;let r=t.webview.onDidReceiveMessage(async i=>{if(!(!i||typeof i!="object"||!("type"in i)))switch(i.type){case"ready":this.update();break;case"toggleTracking":await this.toggleTracking();break;case"hide":this.hide();break}}),a=t.onDidChangeViewState(()=>this.update());t.onDidDispose(()=>{r.dispose(),a.dispose(),this.panel=void 0}),t.webview.html=Ar()}update(){if(!this.panel)return;let t=this.snapshot(),r=$e(t);this.panel.webview.postMessage({type:"timer",totalTime:St(r.total),currentTime:St(r.current),currentFile:t.activeFile?Dt.basename(t.activeFile):"No local file active",paused:t.paused,status:t.paused?"Paused":t.excluded?"Excluded":t.activeFile?"Tracking":"Waiting for a focused local file"})}hide(){this.panel?.dispose()}dispose(){this.hide()}};function Ar(){let e=(0,It.randomBytes)(16).toString("hex");return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-${e}';">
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
<script nonce="${e}">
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
</html>`}var we=require("node:crypto");var Ct=ie(require("node:path")),At=ie(require("pdfkit"));var Ot="All-time file activity across workspaces, including idle time while focused. Not a timesheet or billable-hours report. Durations display whole minutes; shares use unrounded time. Only file names are included; repeated names are numbered. Review file names before sharing.";function Ft(e){return e.generatedAt.replace("T"," ").replace("Z"," UTC")}function Ye(e,t=new Date){let r=Object.entries(e).map(([u,f])=>{if(!u||!Number.isFinite(f)||f<0)throw new Error("Time cards require non-negative, finite file durations and non-empty file names.");return{name:Ct.basename(u),milliseconds:f,percent:0}}).sort((u,f)=>f.milliseconds-u.milliseconds||u.name.localeCompare(f.name)),a=r.reduce((u,f)=>u+f.milliseconds,0);if(!Number.isFinite(a))throw new Error("The total tracked time is too large to export.");let i=new Map;for(let u of r)i.set(u.name,(i.get(u.name)??0)+1);let s=new Map,d=new Set(r.map(u=>u.name));for(let u of r){u.percent=a>0?u.milliseconds/a*100:0;let f=u.name;if(i.get(f)>1){let l=s.get(f)??0;do u.name=`${f} (${++l})`;while(d.has(u.name));s.set(f,l),d.add(u.name)}}return{generatedAt:t.toISOString(),totalMilliseconds:a,files:r}}function Or(e){return e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Le(e){return V(Math.floor(e/6e4))}function _e(e,t){let r=e.files.map(a=>`<li class="file-row">
<div class="file-detail"><span class="file-name">${Or(a.name)}</span>
<span class="file-time">${Le(a.milliseconds)} <small>${a.percent.toFixed(1)}%</small></span></div>
<div class="track" aria-hidden="true"><div class="bar" style="width:${a.percent}%"></div></div></li>`).join("");return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src ${t?`'nonce-${t.nonce}'`:"'none'"}; base-uri 'none'; form-action 'none';">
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
${t?'<nav class="actions" aria-label="Time card actions"><button id="save-html">Save HTML</button><button id="save-pdf">Save PDF</button><button id="refresh">Refresh snapshot</button></nav>':""}
<main class="card">
<p class="eyebrow">Time Tracker / File activity</p>
<h1>Time well spent.</h1>
<p class="date">Snapshot: <time datetime="${e.generatedAt}">${Ft(e)}</time></p>
<section class="summary" aria-label="Activity summary"><div><strong>${Le(e.totalMilliseconds)}</strong><span>Total tracked time</span></div><div><strong>${e.files.length}</strong><span>Files tracked</span></div></section>
<ul aria-label="Tracked files">${r||'<li class="note">No files tracked yet.</li>'}</ul>
<footer class="note">${Ot}</footer>
</main>
${t?`<script nonce="${t.nonce}">
const vscode = acquireVsCodeApi();
document.getElementById('save-html').addEventListener('click', () => vscode.postMessage({ type: 'export', format: 'html' }));
document.getElementById('save-pdf').addEventListener('click', () => vscode.postMessage({ type: 'export', format: 'pdf' }));
document.getElementById('refresh').addEventListener('click', () => vscode.postMessage({ type: 'refresh' }));
</script>`:""}
</body>
</html>`}function Rt(e){return e.files.some(t=>/[^\x20-\x7e\u00a0-\u00ff]/u.test(t.name))?Promise.reject(new Error("PDF cards support printable ASCII and Latin-1 file names only. Save HTML and print it from your browser for these file names.")):new Promise((t,r)=>{let a=new At.default({size:"A4",margin:44,compress:!0}),i=[];a.on("data",l=>i.push(l)),a.on("error",r),a.on("end",()=>t(Buffer.concat(i)));let s=a.page.width-88,d=0,u=()=>{a.rect(0,0,a.page.width,a.page.height).fill(a.linearGradient(0,0,a.page.width,a.page.height).stop(0,"#102d32").stop(.65,"#1b5246").stop(1,"#346447")),a.fillColor("#d0e4d7").font("Helvetica").fontSize(10).text("TIME TRACKER / FILE ACTIVITY",44,44),a.fillColor("#ffffff").font("Times-Roman").fontSize(32).text("Time well spent.",44,66),a.fillColor("#d0e4d7").font("Helvetica").fontSize(9).text(`Snapshot: ${Ft(e)}`,44,110),a.fillColor("#ffe1a6").font("Times-Roman").fontSize(24).text(`${Le(e.totalMilliseconds)}   /   ${e.files.length} files`,44,140),d=190},f=()=>{a.addPage(),u()};u();for(let l of e.files){a.font("Helvetica").fontSize(11);let y=a.heightOfString(l.name,{width:s}),k=y+44;d+k>a.page.height-130&&f(),a.fillColor("#ffffff").font("Helvetica").fontSize(11).text(l.name,44,d,{width:s}),d+=y+6,a.fillColor("#ffe1a6").fontSize(10).text(`${Le(l.milliseconds)}  /  ${l.percent.toFixed(1)}%`,44,d),d+=18,a.roundedRect(44,d,s,6,3).fill("#45665d"),l.percent>0&&a.rect(44,d,s*l.percent/100,6).fill(a.linearGradient(44,d,44+s,d).stop(0,"#7edcbb").stop(1,"#ffcc7d")),d+=20}e.files.length||(a.fillColor("#ffffff").font("Helvetica").fontSize(12).text("No files tracked yet.",44,d),d+=32),d+90>a.page.height-44&&f(),a.fillColor("#d0e4d7").font("Helvetica").fontSize(9).text(Ot,44,d+12,{width:s}),a.end()})}var ae=require("node:fs"),Pt=require("node:crypto"),Mt=ie(require("node:path")),Te=class extends Error{constructor(r){super(`Time Tracker is paused because its storage is in use. Close the other window and reload. If the owner crashed, close every VS Code window before removing ${r}, then reopen VS Code.`);this.lockFile=r}lockFile};function Wt(e){(0,ae.mkdirSync)(e,{recursive:!0});let t=Mt.join(e,"time-tracker.owner.lock"),r=JSON.stringify({pid:process.pid,token:(0,Pt.randomBytes)(16).toString("hex")});try{(0,ae.writeFileSync)(t,r,{flag:"wx"})}catch(a){throw a.code==="EEXIST"?new Te(t):a}return()=>{if((0,ae.readFileSync)(t,"utf8")!==r)throw new Error(`Storage ownership changed unexpectedly; the lock at ${t} was not removed.`);(0,ae.unlinkSync)(t)}}var ge=require("node:crypto");function Ge(e){return Object.entries(e.workspaces).map(([,t])=>{let r=new Map;for(let s of Object.values(t.branches??{})){let d=r.get(s.name);r.set(s.name,{name:s.name,totalSeconds:(d?.totalSeconds??0)+s.totalSeconds})}let a=new Map;for(let s of t.tasks??[]){let d=a.get(s.taskKey);a.set(s.taskKey,{name:s.name,executionCount:(d?.executionCount??0)+1,totalSeconds:(d?.totalSeconds??0)+s.seconds})}let i=new Map;for(let s of t.debugSessions??[]){let d=i.get(s.debugKey);i.set(s.debugKey,{name:s.name,executionCount:(d?.executionCount??0)+1,totalSeconds:(d?.totalSeconds??0)+s.seconds})}return{name:t.name,totalSeconds:t.totalSeconds,branches:[...r.values()].sort((s,d)=>d.totalSeconds-s.totalSeconds||s.name.localeCompare(d.name)),extensions:Object.values(t.extensions??{}).map(s=>({displayName:s.displayName,languageId:s.languageId,editCount:s.editCount,saveCount:s.saveCount})).sort((s,d)=>s.displayName.localeCompare(d.displayName)||s.languageId.localeCompare(d.languageId)),tasks:[...a.values()].sort((s,d)=>d.executionCount-s.executionCount||s.name.localeCompare(d.name)),debugSessions:[...i.values()].sort((s,d)=>d.executionCount-s.executionCount||s.name.localeCompare(d.name))}}).sort((t,r)=>r.totalSeconds-t.totalSeconds||t.name.localeCompare(r.name))}function Nt(e,t=new Date().toISOString()){if(!ne(t))throw new Error("Invalid workspace activity export timestamp.");return{kind:"diarium-workspace-activity",schemaVersion:1,exportedAt:t,workspaces:Ge(e)}}function Q(e){if(!e||typeof e!="object"||Array.isArray(e))return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null||Object.getPrototypeOf(t)===null}function Fr(e){if(typeof e!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(e))return!1;let[t,r,a]=e.split("-").map(Number),i=new Date(t,r-1,a);return i.getFullYear()===t&&i.getMonth()===r-1&&i.getDate()===a}function ne(e){return typeof e=="string"&&/^\d{4}-\d{2}-\d{2}T/.test(e)&&Number.isFinite(Date.parse(e))}function Rr(e){return(0,ge.createHash)("sha256").update(`${e.repositoryId}\0${e.name}`).digest("hex").slice(0,32)}function $t(e,t,r){let a=e.trim()||"Unnamed task",i=t.trim()||"Unknown",s=r.trim()||"Unknown";return{taskKey:(0,ge.createHash)("sha256").update(JSON.stringify([a,i,s])).digest("hex").slice(0,32),name:a,source:i,type:s}}function Bt(e,t){let r=e.trim()||"Unknown",a=t.trim()||"Unnamed session";return{debugKey:(0,ge.createHash)("sha256").update(JSON.stringify([r,a])).digest("hex").slice(0,32),type:r,name:a}}function jt(e,t){let r=t.find(a=>a.languageIds.includes(e));return r?{extensionId:r.extensionId,displayName:r.builtIn?"Built-in":r.displayName}:{extensionId:"unknown",displayName:"Unknown"}}function Pr(e){if(e===void 0)return{version:1,workspaces:Object.create(null),sessions:[]};if(!Q(e)||e.version!==1||!Q(e.workspaces)||!Array.isArray(e.sessions))throw new Error("Invalid stored workspace activity data. Restore a backup before using workspace tracking.");let t=Object.create(null);for(let[a,i]of Object.entries(e.workspaces)){if(!/^[a-f0-9]{32}$/.test(a)||!Q(i)||typeof i.name!="string"||!i.name||typeof i.totalSeconds!="number"||!Number.isSafeInteger(i.totalSeconds)||i.totalSeconds<0||i.branches!==void 0&&!Q(i.branches)||i.extensions!==void 0&&!Q(i.extensions)||i.tasks!==void 0&&!Array.isArray(i.tasks)||i.debugSessions!==void 0&&!Array.isArray(i.debugSessions))throw new Error("Invalid stored workspace activity data. Restore a backup before using workspace tracking.");let s=Object.create(null);for(let[l,y]of Object.entries(i.branches??{})){if(!Q(y)||typeof y.repositoryId!="string"||typeof y.name!="string"||!y.name||typeof y.totalSeconds!="number"||!Number.isSafeInteger(y.totalSeconds)||y.totalSeconds<0)throw new Error("Invalid stored workspace activity data. Restore a backup before using workspace tracking.");s[l]={repositoryId:y.repositoryId,name:y.name,totalSeconds:y.totalSeconds}}let d=Object.create(null);for(let[l,y]of Object.entries(i.extensions??{})){if(!Q(y)||typeof y.extensionId!="string"||!y.extensionId||typeof y.displayName!="string"||!y.displayName||typeof y.languageId!="string"||!y.languageId||typeof y.editCount!="number"||!Number.isSafeInteger(y.editCount)||y.editCount<0||typeof y.saveCount!="number"||!Number.isSafeInteger(y.saveCount)||y.saveCount<0||!ne(y.lastSeenAt))throw new Error("Invalid stored workspace activity data. Restore a backup before using workspace tracking.");d[l]={extensionId:y.extensionId,displayName:y.displayName,languageId:y.languageId,editCount:y.editCount,saveCount:y.saveCount,lastSeenAt:y.lastSeenAt}}let u=[];for(let l of i.tasks??[]){if(!Q(l)||typeof l.taskKey!="string"||!/^[a-f0-9]{32}$/.test(l.taskKey)||typeof l.name!="string"||!l.name||typeof l.source!="string"||!l.source||typeof l.type!="string"||!l.type||typeof l.startedAt!="string"||!ne(l.startedAt)||typeof l.endedAt!="string"||!ne(l.endedAt)||typeof l.seconds!="number"||!Number.isSafeInteger(l.seconds)||l.seconds<0||l.result!=="completed"&&l.result!=="failed"&&l.result!=="terminated"&&l.result!=="interrupted")throw new Error("Invalid stored workspace activity data. Restore a backup before using workspace tracking.");u.push({taskKey:l.taskKey,name:l.name,source:l.source,type:l.type,startedAt:l.startedAt,endedAt:l.endedAt,seconds:l.seconds,result:l.result})}let f=[];for(let l of i.debugSessions??[]){if(!Q(l)||typeof l.debugKey!="string"||!/^[a-f0-9]{32}$/.test(l.debugKey)||typeof l.type!="string"||!l.type||typeof l.name!="string"||!l.name||typeof l.startedAt!="string"||!ne(l.startedAt)||typeof l.endedAt!="string"||!ne(l.endedAt)||typeof l.seconds!="number"||!Number.isSafeInteger(l.seconds)||l.seconds<0||l.result!=="completed"&&l.result!=="interrupted")throw new Error("Invalid stored workspace activity data. Restore a backup before using workspace tracking.");f.push({debugKey:l.debugKey,type:l.type,name:l.name,startedAt:l.startedAt,endedAt:l.endedAt,seconds:l.seconds,result:l.result})}t[a]={name:i.name,totalSeconds:i.totalSeconds,branches:s,extensions:d,tasks:u,debugSessions:f}}let r=[];for(let a of e.sessions){if(!Q(a)||typeof a.workspaceId!="string"||!Object.hasOwn(t,a.workspaceId)||!Fr(a.date)||typeof a.seconds!="number"||!Number.isSafeInteger(a.seconds)||a.seconds<0||!ne(a.startedAt)||!ne(a.endedAt))throw new Error("Invalid stored workspace activity data. Restore a backup before using workspace tracking.");r.push({workspaceId:a.workspaceId,date:a.date,seconds:a.seconds,startedAt:a.startedAt,endedAt:a.endedAt})}return{version:1,workspaces:t,sessions:r}}function Lt(e,t){return{id:(0,ge.createHash)("sha256").update(e).digest("hex").slice(0,32),name:t.trim()||"Workspace"}}function Ht(e){return(0,ge.createHash)("sha256").update(e).digest("hex").slice(0,32)}function Ut(e){return e?.name?.trim()||(e?.commit?"Detached HEAD":"Unknown")}function qt(e,t=Date.now()){let r=new Date(t),a=new Date(r.getFullYear(),r.getMonth(),r.getDate()-1),i=new Date(r.getFullYear(),r.getMonth(),r.getDate()-7),s=E=>`${E.getFullYear()}-${String(E.getMonth()+1).padStart(2,"0")}-${String(E.getDate()).padStart(2,"0")}`,d=s(a),u=s(i),f=s(r),l=E=>{let[P,D,J]=E.split("-").map(Number);return Date.UTC(P,D-1,J)},y=l(u),k=l(f),I=0,C=0;for(let E of e.sessions){E.date===d&&(I+=E.seconds);let P=l(E.date);P>=y&&P<k&&(C+=E.seconds)}return{yesterdaySeconds:I,sevenDaySeconds:C}}function Mr(e,t){if(!Number.isSafeInteger(e)||!Number.isSafeInteger(t)||t<e)throw new Error("Invalid workspace interval.");let r=[],a=e;for(;a<t;){let i=new Date(a),s=new Date(i.getFullYear(),i.getMonth(),i.getDate()+1).getTime(),d=Math.min(t,s),u=Math.floor((d-a)/1e3);if(u>0){let f=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`;r.push({date:f,seconds:u,startedAt:new Date(a).toISOString(),endedAt:new Date(d).toISOString()})}a=d}return r}var He=class{constructor(t,r,a=Date.now){this.persist=r;this.now=a;this.record=Pr(t)}persist;now;record;enabled=!1;focused=!1;live;workspaceIdentity;branchIdentities=new Map;liveBranches=new Map;pendingWrites=Promise.resolve();resetPromise;snapshot(){return{version:1,workspaces:Object.fromEntries(Object.entries(this.record.workspaces).map(([t,r])=>[t,{name:r.name,totalSeconds:r.totalSeconds,branches:Object.fromEntries(Object.entries(r.branches??{}).map(([a,i])=>[a,{...i}])),extensions:Object.fromEntries(Object.entries(r.extensions??{}).map(([a,i])=>[a,{...i}])),tasks:(r.tasks??[]).map(a=>({...a})),debugSessions:(r.debugSessions??[]).map(a=>({...a}))}])),sessions:this.record.sessions.map(t=>({...t}))}}isEnabled(){return this.enabled}setEnabled(t){this.enabled!==t&&(this.enabled=t,t?this.startLive():this.settleAndPersist())}setFocused(t){this.focused!==t&&(this.focused=t,t?this.startLive():this.settleAndPersist())}setWorkspace(t){let r=this.now();this.settleAt(r),this.settleBranchesAt(r),this.live=void 0,this.liveBranches.clear(),this.workspaceIdentity=t,this.startLive(r),this.persistRecord()}checkpoint(){if(!this.live)return Promise.resolve();let t=this.now();return this.settleAt(t),this.settleBranchesAt(t),this.live=this.enabled&&this.focused&&this.workspaceIdentity?{identity:this.workspaceIdentity,startedAtMs:t}:void 0,this.liveBranches.clear(),this.startLiveBranches(t),this.persistRecord()}setBranches(t){let r=new Map;for(let s of t){let d=s.name.trim();s.repositoryId&&d&&r.set(s.repositoryId,{repositoryId:s.repositoryId,name:d})}if(!(r.size!==this.branchIdentities.size||[...r].some(([s,d])=>this.branchIdentities.get(s)?.name!==d.name)))return;let i=this.now();for(let[s,d]of this.liveBranches)r.get(s)?.name!==d.identity.name&&(this.settleBranchAt(d,i),this.liveBranches.delete(s));this.branchIdentities=r,this.startLiveBranches(i),this.persistRecord()}recordExtensionActivity(t,r,a=this.now()){if(!this.enabled||!this.workspaceIdentity)return;if(!t.extensionId||!t.displayName||!t.languageId||!Number.isFinite(a)||!Number.isFinite(new Date(a).getTime()))throw new Error("Invalid workspace extension activity.");let i=Object.hasOwn(this.record.workspaces,this.workspaceIdentity.id)?this.record.workspaces[this.workspaceIdentity.id]:{name:this.workspaceIdentity.name,totalSeconds:0,extensions:Object.create(null)};i.name=this.workspaceIdentity.name,i.extensions??=Object.create(null);let s=i.extensions[t.extensionId]??{extensionId:t.extensionId,displayName:t.displayName,languageId:t.languageId,editCount:0,saveCount:0,lastSeenAt:new Date(a).toISOString()};s.displayName=t.displayName,s.languageId=t.languageId,s.lastSeenAt=new Date(a).toISOString(),r==="edit"?s.editCount++:s.saveCount++,i.extensions[t.extensionId]=s,this.record.workspaces[this.workspaceIdentity.id]=i,this.persistRecord()}recordTaskExecution(t,r,a,i,s){if(!this.enabled)return;let d=new Date(a),u=new Date(i);if(!Number.isSafeInteger(a)||!Number.isSafeInteger(i)||i<a||!Number.isFinite(d.getTime())||!Number.isFinite(u.getTime()))throw new Error("Invalid workspace task activity.");let f=Object.hasOwn(this.record.workspaces,r.id)?this.record.workspaces[r.id]:{name:r.name,totalSeconds:0,tasks:[]};f.name=r.name,f.tasks??=[],f.tasks.push({...t,startedAt:d.toISOString(),endedAt:u.toISOString(),seconds:Math.floor((i-a)/1e3),result:s}),this.record.workspaces[r.id]=f,this.persistRecord()}recordDebugSession(t,r,a,i,s){if(!this.enabled)return;let d=new Date(a),u=new Date(i);if(!Number.isSafeInteger(a)||!Number.isSafeInteger(i)||i<a||!Number.isFinite(d.getTime())||!Number.isFinite(u.getTime()))throw new Error("Invalid workspace debug activity.");let f=Object.hasOwn(this.record.workspaces,r.id)?this.record.workspaces[r.id]:{name:r.name,totalSeconds:0,debugSessions:[]};f.name=r.name,f.debugSessions??=[],f.debugSessions.push({...t,startedAt:d.toISOString(),endedAt:u.toISOString(),seconds:Math.floor((i-a)/1e3),result:s}),this.record.workspaces[r.id]=f,this.persistRecord()}reset(){if(this.resetPromise)return this.resetPromise;let t={version:1,workspaces:Object.create(null),sessions:[]},r=this.pendingWrites.then(async()=>{await this.persist(t)});this.pendingWrites=r.then(()=>{},()=>{});let a=r.then(()=>{let i=this.now();this.record=t,this.live=this.enabled&&this.focused&&this.workspaceIdentity?{identity:this.workspaceIdentity,startedAtMs:i}:void 0,this.liveBranches.clear(),this.startLiveBranches(i)}).finally(()=>{this.resetPromise=void 0});return this.resetPromise=a,a}shutdown(){let t=this.now();return this.settleAt(t),this.settleBranchesAt(t),this.live=void 0,this.liveBranches.clear(),this.enabled=!1,this.focused=!1,this.persistRecord()}startLive(t=this.now()){!this.live&&this.enabled&&this.focused&&this.workspaceIdentity&&(this.live={identity:this.workspaceIdentity,startedAtMs:t}),this.startLiveBranches(t)}settleAndPersist(){let t=this.now();return this.settleAt(t),this.settleBranchesAt(t),this.live=void 0,this.liveBranches.clear(),this.persistRecord()}settleAt(t){if(!this.live)return;let r=this.live.identity;for(let a of Mr(this.live.startedAtMs,t)){this.record.sessions.push({workspaceId:r.id,date:a.date,seconds:a.seconds,startedAt:a.startedAt,endedAt:a.endedAt});let i=Object.hasOwn(this.record.workspaces,r.id)?this.record.workspaces[r.id]:{name:r.name,totalSeconds:0,branches:Object.create(null)};i.name=r.name,i.branches??=Object.create(null),i.totalSeconds+=a.seconds,this.record.workspaces[r.id]=i}}startLiveBranches(t){if(!(!this.live||!this.enabled||!this.focused))for(let[r,a]of this.branchIdentities)this.liveBranches.has(r)||this.liveBranches.set(r,{identity:a,startedAtMs:t})}settleBranchesAt(t){for(let r of this.liveBranches.values())this.settleBranchAt(r,t)}settleBranchAt(t,r){if(!this.workspaceIdentity)return;let a=Math.floor(Math.max(0,r-t.startedAtMs)/1e3);if(!a)return;let i=Object.hasOwn(this.record.workspaces,this.workspaceIdentity.id)?this.record.workspaces[this.workspaceIdentity.id]:{name:this.workspaceIdentity.name,totalSeconds:0,branches:Object.create(null)};i.name=this.workspaceIdentity.name,i.branches??=Object.create(null);let s=Rr(t.identity),d=i.branches[s]??{repositoryId:t.identity.repositoryId,name:t.identity.name,totalSeconds:0};d.totalSeconds+=a,i.branches[s]=d,this.record.workspaces[this.workspaceIdentity.id]=i}persistRecord(){let t=this.pendingWrites.then(async()=>{await this.persist(this.snapshot())});return this.pendingWrites=t.then(()=>{},()=>{}),t}};var Wr="time-tracker.data",Nr="timesheet.json",zt="time-tracker.file-times",Ze="time-tracker.file-activity",Vt="excludedFiles",Qe="time-tracker.workspace-activity",$r="2026-10-21",Kt="time-tracker-timesheet",Yt=1,ve=5*1024*1024,Br=new Set(["time-tracker.importTimesheet","time-tracker.exportTimesheet","time-tracker.toggleTracking","time-tracker.manageExclusions","time-tracker.resetFileTimes","time-tracker.exportWorkspaceActivity","time-tracker.resetWorkspaceActivity","time-tracker.showFloatingTimer","time-tracker.openTimeCard"]),be,ue,_t=Promise.resolve(),Xe,et,S,le=()=>{},Ie,tt,rt;function Gt(){return(0,we.randomBytes)(16).toString("hex")}function jr(e){return(0,we.createHash)("sha256").update(JSON.stringify([e.date,e.task,e.timeIn,e.timeOut])).digest("hex").slice(0,32)}function it(e){return typeof e=="string"&&/^[a-f0-9]{32}$/.test(e)}function Se(){let e=o.workspace?.workspaceFolders;if(!e?.length)return;let t=o.workspace.name?.trim(),r=t||e[0].name?.trim()||"Workspace",a=JSON.stringify([t??"",e.map(i=>i.uri.scheme==="file"?`file:${i.uri.fsPath}`:`${i.uri.scheme}:${i.uri.path}`)]);return Lt(a,r)}function Lr(e){return $t(e.name,e.source,e.definition.type)}function Hr(e){return Bt(e.type,e.name)}function at(e={}){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("The saved timesheet is invalid. Restore or repair the JSON file before continuing.");let t={},r=new Set;if(e.entries!==void 0){if(!e.entries||typeof e.entries!="object"||Array.isArray(e.entries))throw new Error("The saved timesheet entries are invalid. Restore or repair the JSON file before continuing.");for(let[u,f]of Object.entries(e.entries)){let l=!Array.isArray(f),y=l?[f]:f;t[u]=y.map(k=>{if(!k||typeof k!="object"||typeof k.date!="string"||typeof k.task!="string"||typeof k.timeIn!="string"||typeof k.timeOut!="string"||k.date!==u||ce(k))throw new Error(`The saved entry for ${u} is invalid. Restore or repair the JSON file before continuing.`);let I=k.id===void 0&&l?Gt():k.id;if(!it(I))throw new Error(`The saved entry for ${u} has an invalid identifier. Restore or repair the JSON file before continuing.`);if(r.has(I))throw new Error(`The saved entry for ${u} has a duplicate identifier. Restore or repair the JSON file before continuing.`);return r.add(I),{...k,id:I}}),t[u].length||delete t[u]}}let a=e.periodStart===void 0?$r:e.periodStart;if(typeof a!="string"||!B(a))throw new Error("The saved period start is invalid. Restore or repair the JSON file before continuing.");let i=e.periodEnd;if(i===void 0)try{i=Me(a)}catch{throw new Error("The saved period end is outside the supported calendar. Restore or repair the JSON file before continuing.")}if(typeof i!="string"||!B(i)||i<a)throw new Error("The saved period end is invalid. Restore or repair the JSON file before continuing.");let s=e.hourlyRate===void 0?null:e.hourlyRate;if(s!==null&&(typeof s!="number"||!Number.isFinite(s)||s<0))throw new Error("The saved hourly rate is invalid. Restore or repair the JSON file before continuing.");let d=e.holidays===void 0?[]:e.holidays;if(!Array.isArray(d)||d.some(u=>!u||typeof u!="object"||Ee(u)||u.name!==u.name.trim())||new Set(d.map(u=>JSON.stringify([u.date,u.name]))).size!==d.length)throw new Error("The saved public holidays are invalid. Restore or repair the JSON file before continuing.");return{entries:t,periodStart:a,periodEnd:i,hourlyRate:s,holidays:d}}function st(e){return Object.fromEntries(Object.entries(e).map(([t,r])=>[t,r.map(a=>({id:a.id,date:a.date,task:a.task,timeIn:a.timeIn,timeOut:a.timeOut}))]))}function dt(e){return e.map(t=>({date:t.date,name:t.name}))}function Ur(e,t){return e.id===t.id&&e.date===t.date&&e.task===t.task&&e.timeIn===t.timeIn&&e.timeOut===t.timeOut}function Zt(e,t=new Date){return{kind:Kt,schemaVersion:Yt,exportedAt:t.toISOString(),entries:st(e.entries),holidays:dt(e.holidays)}}function Qt(e){if(Buffer.byteLength(e,"utf8")>ve)throw new Error(`The timesheet file is too large. The limit is ${ve} bytes.`);let t;try{t=JSON.parse(e)}catch{throw new Error("The selected timesheet file is not valid JSON.")}if(!t||typeof t!="object"||Array.isArray(t))throw new Error("The selected file is not a Time Tracker timesheet export.");let r=t,a=new Set(["kind","schemaVersion","exportedAt","entries","holidays"]);if(Object.keys(r).some(d=>!a.has(d)))throw new Error("The selected timesheet export contains unsupported fields.");if(r.kind!==Kt||r.schemaVersion!==Yt)throw new Error("The selected file uses an unsupported Time Tracker timesheet format.");let i=typeof r.exportedAt=="string"?new Date(r.exportedAt):void 0;if(!i||!Number.isFinite(i.getTime())||i.toISOString()!==r.exportedAt)throw new Error("The selected timesheet export has an invalid export timestamp.");if(!r.entries||typeof r.entries!="object"||Array.isArray(r.entries)||Object.values(r.entries).some(d=>!Array.isArray(d)))throw new Error("The selected timesheet export has invalid entries.");if(!Array.isArray(r.holidays))throw new Error("The selected timesheet export has invalid holidays.");let s=at({entries:r.entries,holidays:r.holidays});return{entries:st(s.entries),holidays:dt(s.holidays)}}function nt(e,t){let r=new Map(Object.values(e.entries).flat().map(l=>[l.id,l])),a=st(e.entries),i=0,s=0;for(let[l,y]of Object.entries(t.entries))for(let k of y){let I=r.get(k.id);if(I){Ur(I,k)||s++;continue}a[l]=[...a[l]??[],{...k}],r.set(k.id,k),i++}let d=new Set(e.holidays.map(l=>JSON.stringify([l.date,l.name]))),u=dt(e.holidays),f=0;for(let l of t.holidays){let y=JSON.stringify([l.date,l.name]);d.has(y)||(d.add(y),u.push({...l}),f++)}return{state:i||f?{...e,entries:a,holidays:u}:e,addedEntries:i,addedHolidays:f,skippedEntries:s}}function qe(e){return N.join(e.globalStorageUri.fsPath,Nr)}async function Xt(e,t){let r=qe(e);await(0,F.mkdir)(N.dirname(r),{recursive:!0});let a=`${r}.${process.pid}.${(0,we.randomBytes)(8).toString("hex")}.tmp`,i=await(0,F.open)(a,"wx");try{await i.writeFile(JSON.stringify(t,null,2),"utf8"),await i.close(),await(0,F.rename)(a,r)}catch(s){try{await i.close(),await(0,F.unlink)(a)}catch(d){let u=s instanceof Error?s.message:String(s),f=d instanceof Error?d.message:String(d);throw new AggregateError([s,d],`Could not save the timesheet: ${u}. Temporary file cleanup failed: ${f}`)}throw s}}async function qr(e){try{let r=await(0,F.readFile)(qe(e),"utf8");return at(JSON.parse(r))}catch(r){if(r.code!=="ENOENT")throw r}let t=at(e.globalState.get(Wr));return await Xt(e,t),t}function zr(e){return o.workspace.getConfiguration?.("diarium")?.get(e,"")?.trim()??""}function Vr(e){let t=o.workspace.workspaceFolders??[];if(N.isAbsolute(e))return{path:N.resolve(e),usedHostBase:!1};let r=t.length===1&&t[0].uri.scheme==="file"?t[0].uri.fsPath:(0,ot.homedir)();return{path:N.resolve(r,e),usedHostBase:t.length!==1||t[0].uri.scheme!=="file"}}async function Ue(e){let t=zr(e);if(!t)return;let r=Vr(t);r.usedHostBase&&o.window.showInformationMessage(`Relative ${e} has no single local workspace folder; using ${r.path}.`);try{if(!(await(0,F.stat)(r.path)).isDirectory())throw new Error("Configured path is not a directory.");return await(0,F.access)(r.path,Jt.constants.R_OK),r.path}catch{o.window.showWarningMessage(`Configured ${e} is unavailable at ${r.path}. Choose another folder or update the setting.`);return}}async function he(e,t,r,a){let i=await Ue("exportDirectory"),s=i?o.Uri.file(i):o.workspace.workspaceFolders?.[0]?.uri??o.Uri.file((0,ot.homedir)()),d=await o.window.showSaveDialog({defaultUri:o.Uri.joinPath(s,e),filters:{[t==="html"?"HTML documents":t==="json"?"JSON documents":t==="csv"?"CSV documents":"PDF documents"]:[t]},saveLabel:`Save ${t.toUpperCase()}`});if(!d)return;let u=N.extname(d.fsPath).toLowerCase()===`.${t}`?d.fsPath:`${d.fsPath}.${t}`;if(a){let f=N.resolve(u),l=N.resolve(a);if(process.platform==="win32"?f.toLowerCase()===l.toLowerCase():f===l)throw new Error("Choose a different file; the active timesheet store cannot be overwritten by an export.")}return await(0,F.writeFile)(u,await r()),u}function Jr(e){let t=[],r=!1,a=!1,i="Git branch tracking is unavailable in this window.",s=(n,m=!1,h)=>{let b=()=>{(async()=>{try{if(h){let g=await o.window.showErrorMessage("Time Tracker is paused because another VS Code window may be using its storage.",{modal:!0,detail:"Close the other window, then reload this window. If VS Code crashed, see the recovery instructions."},"Reload Window","Recovery Instructions");g==="Reload Window"?await o.commands.executeCommand("workbench.action.reloadWindow"):g==="Recovery Instructions"&&await o.window.showErrorMessage("Recover Time Tracker after an unexpected shutdown",{modal:!0,detail:`Close all VS Code windows and ensure their extension hosts have stopped. Then remove only this lock file and reopen VS Code:

${h}`},"Copy Lock Path")==="Copy Lock Path"&&await o.env.clipboard.writeText(h);return}if(await o.window.showErrorMessage(n,...m?["Export raw data"]:[])!=="Export raw data")return;let v=await o.window.showSaveDialog({filters:{"JSON documents":["json"]},saveLabel:"Export raw data containing file paths"});if(!v)return;let x={fileActivity:e.globalState.get(Ze),fileTimes:e.globalState.get(zt),excludedFiles:e.globalState.get(Vt),workspaceActivity:e.globalState.get(Qe),legacyFileTimers:e.globalState.get("fileTimers")};await(0,F.writeFile)(v.fsPath,JSON.stringify(x,null,2),"utf8"),o.window.showInformationMessage(`Raw file activity data saved to ${v.fsPath}.`)}catch(p){let v=p instanceof Error?p.message:String(p);o.window.showErrorMessage(h?`Could not complete storage recovery: ${v}`:`Could not export raw file activity data: ${v}`)}})()},c=o.window.createStatusBarItem(o.StatusBarAlignment.Right,100);c.text="$(debug-pause) Time Tracker unavailable",c.tooltip=n,c.command="time-tracker.openTimesheet",c.show(),e.subscriptions.push(c,...["time-tracker.openTimesheet","time-tracker.openTimeCard","time-tracker.showFloatingTimer","time-tracker.hideFloatingTimer","time-tracker.toggleTracking","time-tracker.manageExclusions","time-tracker.resetFileTimes","time-tracker.exportTimesheet","time-tracker.importTimesheet","time-tracker.exportWorkspaceActivity","time-tracker.resetWorkspaceActivity"].map(p=>o.commands.registerCommand(p,b))),b()};try{ue=Wt(e.globalStorageUri.fsPath);let n=e.globalState.get(Ze),m=e.globalState.get(zt),h=e.globalState.get(Vt);if(n!==void 0){if(!n||typeof n!="object"||Array.isArray(n)||!("version"in n)||n.version!==1||!("fileTimes"in n)||n.fileTimes===void 0||!("excludedFiles"in n)||n.excludedFiles===void 0)throw new Error("Invalid stored file activity data. Restore a backup before using Time Tracker.");m=n.fileTimes,h=n.excludedFiles}if(h!==void 0){if(!Array.isArray(h)||h.some(c=>typeof c!="string"||!c))throw new Error("Invalid stored file exclusions. Restore a backup before using Time Tracker.");t=[...new Set(h)]}be=new Ne(m,async(c,p)=>e.globalState.update(Ze,{version:1,fileTimes:c,excludedFiles:[...p]}),void 0,t);try{S=new He(e.globalState.get(Qe),async c=>e.globalState.update(Qe,c))}catch(c){S=void 0,r=!0;let p=c instanceof Error?c.message:String(c);o.window.showErrorMessage(p)}let b=o.workspace?.getConfiguration?.("diarium")?.get("workspaceActivity.enabled",!1)??!1;S&&(S.setEnabled(b),S.setWorkspace(Se()),S.setFocused(o.window.state.focused)),e.globalState.get("fileTimers")!==void 0&&o.window.showWarningMessage("Older fileTimers data remains separate and was not imported. Back up your VS Code profile and reconcile it before relying on file activity totals.")}catch(n){let m=n instanceof Error?n.message:String(n),h=!!ue;if(ue)try{ue()}catch(b){let c=b instanceof Error?b.message:String(b);s(`${m} Could not release storage ownership: ${c}`);return}finally{ue=void 0}s(m,h,n instanceof Te?n.lockFile:void 0);return}let d=new Set,u=!1,f=be,l=new Map,y=(n,m,h=Date.now())=>{let b=l.get(n);b&&(l.delete(n),S?.recordTaskExecution(b.identity,b.workspace,b.startedAtMs,h,m))},k=o.tasks?.onDidStartTask?.(n=>{if(u||!S?.isEnabled())return;let m=Se();m&&l.set(n.execution,{identity:Lr(n.execution.task),workspace:m,startedAtMs:Date.now()})})??{dispose:()=>{}},I=o.tasks?.onDidEndTask?.(n=>{y(n.execution,"completed")})??{dispose:()=>{}},C=o.tasks?.onDidEndTaskProcess?.(n=>{y(n.execution,n.exitCode===void 0?"terminated":n.exitCode===0?"completed":"failed")})??{dispose:()=>{}};tt=()=>{for(let n of l.keys())y(n,"interrupted");l.clear()};let E=new Map,P=(n,m,h=Date.now())=>{let b=E.get(n);b&&(E.delete(n),S?.recordDebugSession(b.identity,b.workspace,b.startedAtMs,h,m))},D=o.debug?.onDidStartDebugSession?.(n=>{if(u||!S?.isEnabled())return;let m=Se();m&&E.set(n.id,{identity:Hr(n),workspace:m,startedAtMs:Date.now()})})??{dispose:()=>{}},J=o.debug?.onDidTerminateDebugSession?.(n=>{P(n.id,"completed")})??{dispose:()=>{}};rt=()=>{for(let n of E.keys())P(n,"interrupted");E.clear()};let ct=(o.extensions?.all??[]).flatMap(n=>{let m=n.packageJSON,h=(m.contributes?.languages??[]).map(b=>b.id).filter(b=>!!b);return h.length?[{extensionId:n.id,displayName:m.displayName?.trim()||m.name?.trim()||n.id,languageIds:h,builtIn:m.isBuiltin===!0||n.id.startsWith("vscode.")}]:[]}),De=new Map,X=n=>{let m=De.get(n);if(m)return m;let h=jt(n,ct);return De.set(n,h),h},A=new Map,oe=new Map,ze=o.workspace.onDidChangeTextDocument(n=>{if(u||!S?.isEnabled()||!o.workspace.getWorkspaceFolder(n.document.uri))return;let m=n.document.uri.toString(),h=A.get(m);h&&clearTimeout(h),oe.set(m,{document:n.document,languageId:n.document.languageId});let b=setTimeout(()=>{A.delete(m);let c=oe.get(m);if(oe.delete(m),u||!S?.isEnabled()||!c||!o.workspace.getWorkspaceFolder(c.document.uri))return;let p=X(c.languageId);S?.recordExtensionActivity({...p,languageId:c.languageId||"unknown"},"edit")},500);A.set(m,b)}),pe=o.workspace.onDidSaveTextDocument(n=>{if(u||!o.workspace.getWorkspaceFolder(n.uri))return;let m=n.languageId||"unknown",h=X(m);S?.recordExtensionActivity({...h,languageId:m},"save")}),me={dispose:()=>{for(let n of A.values())clearTimeout(n);A.clear(),oe.clear()}};(async()=>{let n=o.extensions?.getExtension("vscode.git");if(!n)return;let m=n.isActive?n.exports:await n.activate();if(u||!m)return;let h=m.getAPI(1);a=!0,i="";let b=[],c=!1,p=()=>{if(c||u)return;for(let w of b)w.dispose();b=[];let g=[];for(let w of h.repositories)o.workspace.getWorkspaceFolder(w.rootUri)&&(g.push({repositoryId:Ht(w.rootUri.toString()),name:Ut(w.state?.HEAD)}),w.onDidChangeState&&b.push(w.onDidChangeState(p)));S?.setBranches(g)},v=h.onDidChangeState?.(p),x=()=>{if(!c){c=!0,v?.dispose();for(let g of b)g.dispose();b=[],le===p&&(le=()=>{}),Ie===x&&(Ie=void 0)}};Ie=x,le=p,p()})().catch(n=>{if(!u){let m=n instanceof Error?n.message:String(n);a=!1,i=m,o.window.showWarningMessage(`Git branch activity is unavailable: ${m}`)}});let T=()=>({status:r||!S?"unavailable":S.isEnabled()?"enabled":"disabled",gitStatus:a?"available":"unavailable",gitUnavailableReason:a?"":i,workspaces:S?Ge(S.snapshot()):[]}),R=()=>{let n=f.snapshot();return{...n,excluded:!!n.activeFile&&f.isExcluded(n.activeFile)}},H,q,j=Promise.resolve(),z=new Map,M=async()=>{if(H)return H;q||(q=qr(e),Xe=q);try{return H=await q,H}finally{q=void 0,Xe=void 0}},O=n=>{if(u)return Promise.reject(new Error("Time Tracker is shutting down; reopen it before editing."));let m=j.then(async()=>{let h=await M(),b=n(h);if(b!==h){await Xt(e,b),H=b;for(let c of d)await c.webview.postMessage({type:"saved",data:{...b,...R(),workspaceActivity:T()}})}});return j=m.then(()=>{},()=>{}),_t=j,m},W=o.commands.registerCommand("time-tracker.exportTimesheet",async()=>{try{await j;let n=await M(),m=Zt(n),h=await he(`time-tracker-timesheet-${m.exportedAt.slice(0,10)}.json`,"json",()=>Buffer.from(`${JSON.stringify(m,null,2)}
`,"utf8"),qe(e));h&&o.window.showInformationMessage(`Timesheet data saved to ${h}`)}catch(n){let m=n instanceof Error?n.message:String(n);o.window.showErrorMessage(`Could not export timesheet data: ${m}`)}}),se=o.commands.registerCommand("time-tracker.importTimesheet",async()=>{try{let n=await Ue("importDirectory"),m=await o.window.showOpenDialog({canSelectFiles:!0,canSelectFolders:!1,canSelectMany:!1,filters:{"Time Tracker timesheet":["json"],"All files":["*"]},openLabel:"Import timesheet data",...n?{defaultUri:o.Uri.file(n)}:{}});if(!m?.length)return;let h=await(0,F.open)(m[0].fsPath,"r"),b;try{let g=await h.stat();if(!g.isFile())throw new Error("Select a regular JSON file.");if(g.size>ve)throw new Error(`The timesheet file is too large. The limit is ${ve} bytes.`);b=await h.readFile({encoding:"utf8"})}finally{await h.close()}let c=Qt(b);await j;let p=nt(await M(),c);if(await o.window.showWarningMessage(`Import ${p.addedEntries} new entries and ${p.addedHolidays} new holidays? ${p.skippedEntries} conflicting entries will be skipped and existing local entries will be kept. Preferences will be kept.`,{modal:!0},"Import")!=="Import")return;let x;await O(g=>(x=nt(g,c),x.state)),o.window.showInformationMessage(`Timesheet import complete: ${x.addedEntries} entries and ${x.addedHolidays} holidays added; ${x.skippedEntries} conflicting entries skipped because local entries were kept.`)}catch(n){let m=n instanceof Error?n.message:String(n);o.window.showErrorMessage(`Could not import timesheet data: ${m}`)}}),G=()=>{let n=T();for(let m of d)m.webview.postMessage({type:"workspaceActivity",data:n})},fe=o.commands.registerCommand("time-tracker.exportWorkspaceActivity",async()=>{try{if(!S||r)throw new Error("Workspace activity data is unavailable.");if(await o.window.showWarningMessage("Export workspace activity? The file contains workspace and Git branch names.",{modal:!0,detail:"Review the JSON file before sharing it. It contains no source contents, file paths, task commands, or launch configuration data."},"Export")!=="Export")return;let m=Nt(S.snapshot()),h=await he(`workspace-activity-${m.exportedAt.slice(0,10)}.json`,"json",()=>Buffer.from(`${JSON.stringify(m,null,2)}
`,"utf8"));h&&o.window.showInformationMessage(`Workspace activity saved to ${h}`)}catch(n){let m=n instanceof Error?n.message:String(n);o.window.showErrorMessage(`Could not export workspace activity: ${m}`)}}),Z=o.window.createStatusBarItem(o.StatusBarAlignment.Right,100);Z.command="time-tracker.openTimesheet",Z.text="$(watch) 0h 00m | 0h 00m",Z.tooltip=`Total tracked: 0h 00m
Current file: 0h 00m
Click to open Time Tracker`,Z.show();let de=r?"Usage unavailable":S?.isEnabled()?"":"Usage off",U=()=>{if(r||!S){de="Usage unavailable";return}if(!S.isEnabled()){de="Usage off";return}let n=qt(S.snapshot()),m=V(Math.floor(n.yesterdaySeconds/60)),h=V(Math.floor(n.sevenDaySeconds/60));de=`Yesterday ${m} | 7d ${h}`};U();let _=n=>{let m=n instanceof Error?n.message:String(n);o.window.showErrorMessage(`Could not save automatic file time data: ${m}`)},K=()=>{let n=R(),m=$e(n),h=V(Math.floor(m.total/6e4)),b=V(Math.floor(m.current/6e4)),c=n.activeFile?`Current file (${N.basename(n.activeFile)})`:"Current file";Z.text=`${n.paused?"$(debug-pause)":"$(watch)"} ${h} | ${b}`+(n.excluded?" Excluded":n.activeFile?"":" Waiting")+(de?` | ${de}`:"");let p=r?"Workspace usage unavailable":S?.isEnabled()?`Workspace tracking on, ${o.window.state.focused?"focused":"unfocused"}`:"Workspace tracking off";Z.tooltip=`Total tracked: ${h}
${c}: ${b}
${n.paused?`Automatic tracking paused
`:n.excluded?`Current file excluded
`:""}${p}
Click to open Time Tracker`,ke.update();for(let v of d)v.webview.postMessage({type:"fileTimes",data:n})},Ve=async n=>{K();try{await n}catch(m){_(m)}K()},ut=()=>u?Promise.resolve():Ve(f.setPaused(!f.snapshot().paused)),ke=new Be(R,ut),er=o.commands.registerCommand("time-tracker.showFloatingTimer",()=>ke.show()),tr=o.commands.registerCommand("time-tracker.hideFloatingTimer",()=>ke.hide()),rr=o.commands.registerCommand("time-tracker.toggleTracking",ut),ir=o.commands.registerCommand("time-tracker.manageExclusions",async()=>{if(u){o.window.showErrorMessage("Time Tracker is shutting down.");return}let n=o.window.activeTextEditor,m=n?.document.uri.scheme==="file"?n.document.uri.fsPath:void 0,h=m?[m,...t.filter(v=>v!==m)]:t;if(!h.length){o.window.showInformationMessage("No local file is active and no files are excluded.");return}let b=await o.window.showQuickPick(h.map(v=>({label:`${f.isExcluded(v)?"Include":"Exclude"} ${N.basename(v)}`,description:v,file:v})),{placeHolder:"Choose a local file to exclude or include"});if(!b)return;let c=new Set(t);c.has(b.file)?c.delete(b.file):c.add(b.file),t=[...c];let p=f.setExcludedFiles(t);K();try{await p,o.window.showInformationMessage(`${N.basename(b.file)} is ${f.isExcluded(b.file)?"excluded":"included"}.`)}catch(v){_(v)}K()}),ar=o.commands.registerCommand("time-tracker.resetFileTimes",async()=>{if(u){o.window.showErrorMessage("Time Tracker is shutting down.");return}if(await o.window.showWarningMessage("Reset all automatic file activity across workspaces? Timesheet entries, exclusions, and exports will be kept.",{modal:!0},"Reset")==="Reset")try{await f.reset(),K(),o.window.showInformationMessage("Automatic file activity was reset.")}catch(m){_(m),K()}}),nr=o.commands.registerCommand("time-tracker.resetWorkspaceActivity",async()=>{if(u){o.window.showErrorMessage("Time Tracker is shutting down.");return}if(!S||r){o.window.showErrorMessage("Workspace activity data is unavailable.");return}if(await o.window.showWarningMessage("Reset all workspace activity across workspaces? Manual entries, file activity, exclusions, preferences, and exports will be kept.",{modal:!0},"Reset")==="Reset")try{await S.reset(),G(),U(),K(),o.window.showInformationMessage("Workspace activity was reset.")}catch(m){let h=m instanceof Error?m.message:String(m);o.window.showErrorMessage(`Could not reset workspace activity: ${h}`)}}),Je=()=>{if(u)return;let n=o.window.activeTextEditor,m=o.window.state.focused&&n?.document.uri.scheme==="file"?n.document.uri.fsPath:void 0;Ve(f.setActiveFile(m))};Je();let or=o.window.onDidChangeActiveTextEditor(Je),sr=o.window.onDidChangeWindowState(()=>{Je(),S?.setFocused(o.window.state.focused),U()}),dr=o.workspace?.onDidChangeWorkspaceFolders?.(()=>{S?.setWorkspace(Se()),le(),U(),G()})??{dispose:()=>{}},cr=o.workspace?.onDidChangeConfiguration?.(n=>{if(!n.affectsConfiguration("diarium.workspaceActivity.enabled"))return;let m=o.workspace.getConfiguration("diarium").get("workspaceActivity.enabled",!1);S?.setEnabled(m),S?.setWorkspace(Se()),S?.setFocused(o.window.state.focused),m||me.dispose(),le(),U()})??{dispose:()=>{}},pt=setInterval(()=>{u||Ve(f.checkpoint())},6e4),mt=setInterval(()=>{u||(le(),S?.checkpoint()?.then(()=>{U(),K(),G()}).catch(m=>{let h=m instanceof Error?m.message:String(m);o.window.showErrorMessage(`Could not save workspace activity: ${h}`)}))},6e4),ft=setInterval(K,1e3);et=()=>{u=!0,clearInterval(pt),clearInterval(mt),clearInterval(ft)};let lr=o.commands.registerCommand("time-tracker.openTimeCard",()=>{let n;try{n=Ye(be?.snapshot().fileTimes??{})}catch(c){let p=c instanceof Error?c.message:String(c);o.window.showErrorMessage(`Could not generate the time card: ${p}`);return}let m=o.window.createWebviewPanel("timeTrackerCard","Time Card Preview",o.ViewColumn.One,{enableScripts:!0,localResourceRoots:[]}),h=()=>{m.webview.html=_e(n,{nonce:(0,we.randomBytes)(16).toString("hex")})};h();let b=m.webview.onDidReceiveMessage(async c=>{try{if(c.type==="refresh")n=Ye(be?.snapshot().fileTimes??{}),h();else if(c.type==="export"){if(c.format!=="html"&&c.format!=="pdf")throw new Error("Choose HTML or PDF for the time card export.");let p=c.format,v=n,x=`time-card-${v.generatedAt.slice(0,10)}.${p}`,g=await he(x,p,()=>p==="html"?Buffer.from(_e(v),"utf8"):Rt(v));g&&o.window.showInformationMessage(`Time card saved to ${g}`)}}catch(p){let v=p instanceof Error?p.message:String(p);o.window.showErrorMessage(`Could not generate or export the time card: ${v}`)}});m.onDidDispose(()=>b.dispose())}),ur=o.commands.registerCommand("time-tracker.openTimesheet",async()=>{if(u){o.window.showErrorMessage("Time Tracker is shutting down; reopen it before editing.");return}let n=o.window.createWebviewPanel("timeTracker","Time Tracker",o.ViewColumn.One,{enableScripts:!0,retainContextWhenHidden:!0}),m=!1;try{await M()}catch(c){n.dispose();let p=c instanceof Error?c.message:String(c);o.window.showErrorMessage(`Could not load ${qe(e)}: ${p}`);return}d.add(n),n.onDidDispose(()=>d.delete(n)),n.webview.html=gt(n.webview);let h=async()=>{await n.webview.postMessage({type:"state",data:{...await M(),...R(),workspaceActivity:T()}})};function b(c,p){if(!c||!p||c.id!==p.id||c.date!==p.date||c.task!==p.task||c.timeIn!==p.timeIn||c.timeOut!==p.timeOut)throw new Error("This entry changed in another view. Reload it before editing again.")}n.webview.onDidReceiveMessage(async c=>{if(!c||typeof c!="object"||typeof c.type!="string"){o.window.showErrorMessage("Invalid Time Tracker message.");return}try{switch(c.type){case"maintenanceAction":if(typeof c.command!="string"||!Br.has(c.command))throw new Error("Choose a valid maintenance action.");if(u)throw new Error("Time Tracker is shutting down.");if(m)break;m=!0;try{await o.commands.executeCommand(c.command),await n.webview.postMessage({type:"maintenanceActionComplete"})}finally{m=!1}break;case"showFloatingTimer":ke.show();break;case"openTimeCard":await o.commands.executeCommand("time-tracker.openTimeCard");break;case"importOutlookCalendar":{let p=await Ue("outlookImportDirectory")??await Ue("importDirectory"),v=await o.window.showOpenDialog({canSelectFiles:!0,canSelectFolders:!1,canSelectMany:!1,filters:{"Outlook Calendar":["ics"],"All files":["*"]},openLabel:"Import Outlook Calendar",...p?{defaultUri:o.Uri.file(p)}:{}});if(!v?.length){await n.webview.postMessage({type:"maintenanceActionComplete"});break}let x=await(0,F.open)(v[0].fsPath,"r"),g;try{let L=await x.stat();if(!L.isFile())throw new Error("Select a regular Outlook calendar .ics file.");if(L.size>ve)throw new Error(`The calendar file is too large. The limit is ${ve} bytes.`);g=await x.readFile({encoding:"utf8"})}finally{await x.close()}let w=ht(g);if(!w.length)throw new Error("No timed or all-day calendar entries found in this Outlook .ics file.");await j;let Y=await M(),$=new Set(Object.values(Y.entries).flat().map(L=>JSON.stringify([L.date,L.task,L.timeIn,L.timeOut]))),ee=w.filter(L=>!$.has(JSON.stringify([L.date,L.task,L.timeIn,L.timeOut])));if(!ee.length){o.window.showInformationMessage("Outlook Calendar import complete: 0 entries added."),await n.webview.postMessage({type:"maintenanceActionComplete"});break}if(await o.window.showWarningMessage(`Import ${ee.length} calendar ${ee.length===1?"entry":"entries"}?`,{modal:!0},"Import")!=="Import"){await n.webview.postMessage({type:"maintenanceActionComplete"});break}let xe=0;await O(L=>{let Ce={...L.entries};for(let re of ee){let pr=JSON.stringify([re.date,re.task,re.timeIn,re.timeOut]);if(Object.values(Ce).flat().some(Ae=>JSON.stringify([Ae.date,Ae.task,Ae.timeIn,Ae.timeOut])===pr))continue;let mr={...re,id:jr(re)};Ce[re.date]=[...Ce[re.date]??[],mr],xe++}return xe?{...L,entries:Ce}:L}),o.window.showInformationMessage(`Outlook Calendar import complete: ${xe} entries added.`),await n.webview.postMessage({type:"maintenanceActionComplete"});break}case"ready":await h();break;case"addHoliday":case"deleteHoliday":{let p=c.holiday;if(!p||typeof p!="object"||Ee(p))throw new Error("Enter a valid holiday date and name.");let v={date:p.date,name:p.name.trim()};await O(x=>{let g=x.holidays.some(w=>w.date===v.date&&w.name===v.name);if(c.type==="addHoliday"&&g)throw new Error("This holiday already exists on that date.");if(c.type==="deleteHoliday"&&!g)throw new Error("This holiday was removed in another view.");return{...x,holidays:c.type==="addHoliday"?[...x.holidays,v]:x.holidays.filter(w=>w.date!==v.date||w.name!==v.name)}}),c.type==="addHoliday"&&await n.webview.postMessage({type:"holidayAdded",holiday:v});break}case"createEntry":case"saveEntry":{let p=c.entry;if(!p||typeof p.date!="string"||typeof p.task!="string"||typeof p.timeIn!="string"||typeof p.timeOut!="string"||!B(p.date))throw new Error("Enter a valid date, activity, and time values.");let v=!p.task.trim()&&!p.timeIn&&!p.timeOut,x=v&&c.type==="saveEntry"?void 0:ce(p);if(x)throw new Error(x);if(c.type==="createEntry"){if(typeof c.requestId!="string"||!c.requestId||c.requestId.length>128)throw new Error("The new entry request is invalid. Try again.");let g={...p,id:Gt(),task:p.task.trim()},w=z.get(c.requestId);if(w){if(!(w.entry.date===g.date&&w.entry.task===g.task&&w.entry.timeIn===g.timeIn&&w.entry.timeOut===g.timeOut))throw new Error("The create-entry request is invalid.");await w.operation,await n.webview.postMessage({type:"entryCreated",requestId:c.requestId,entry:w.entry});break}let Y=O($=>({...$,entries:{...$.entries,[p.date]:[...$.entries[p.date]??[],g]}}));z.set(c.requestId,{entry:g,operation:Y});try{await Y}catch($){throw z.delete(c.requestId),$}await n.webview.postMessage({type:"entryCreated",requestId:c.requestId,entry:g});break}if(!it(c.id))throw new Error("Select a saved entry before editing it.");await O(g=>{let w=g.entries[p.date]??[],Y=w.findIndex(te=>te.id===c.id),$=w[Y];b($,c.expected);let ee={...g.entries};if(v){let te=w.filter(xe=>xe.id!==c.id);te.length?ee[p.date]=te:delete ee[p.date]}else{let te=[...w];te[Y]={...p,id:$.id,task:p.task.trim()},ee[p.date]=te}return{...g,entries:ee}});break}case"deleteEntry":if(!c.date||!B(c.date)||!it(c.id))throw new Error("Select a valid entry to delete.");await O(p=>{let v=c.date,x=p.entries[v]??[],g=x.find($=>$.id===c.id);b(g,c.expected);let w={...p.entries},Y=x.filter($=>$.id!==c.id);return Y.length?w[v]=Y:delete w[v],{...p,entries:w}});break;case"setPeriod":if(typeof c.periodStart!="string"||!B(c.periodStart))throw new Error("Enter a valid period start date.");if(typeof c.periodEnd!="string"||!B(c.periodEnd))throw new Error("Enter a valid period end date.");if(c.periodEnd<c.periodStart)throw new Error("Period end must be on or after period start.");await O(p=>{if(p.periodStart!==c.expectedStart||p.periodEnd!==c.expectedEnd)throw new Error("The reporting period changed in another view. Reload it before editing again.");return{...p,periodStart:c.periodStart,periodEnd:c.periodEnd}});break;case"setHourlyRate":{if(typeof c.value!="string"||c.value!==""&&!/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(c.value))throw new Error("Enter a valid hourly rate of zero or more.");let p=c.value===""?null:Number(c.value);if(p!==null&&(!Number.isFinite(p)||p<0))throw new Error("Enter a valid hourly rate of zero or more.");await O(v=>{if(v.hourlyRate!==c.expectedValue)throw new Error("The hourly rate changed in another view. Reload it before editing again.");return{...v,hourlyRate:p}});break}case"requestReportAction":{await j;let p=await M(),v=await o.window.showQuickPick([{label:"Print report",detail:"Open a PDF in your default viewer, then choose Print",value:"print"},{label:"Save as PDF",detail:"Choose a location and save a PDF file",value:"pdf"},{label:"Save as CSV",detail:"Save the complete reporting period as a flat table",value:"csv"},{label:"Save as JSON",detail:"Save a versioned machine-readable report envelope",value:"json"}],{placeHolder:"Choose how to export this report"});if(v?.value==="print"){try{let x=await Ke(p),g=N.join(e.globalStorageUri.fsPath,"print-reports");await(0,F.mkdir)(g,{recursive:!0});let w=await(0,F.mkdtemp)(N.join(g,"report-")),Y=`timesheet-${p.periodStart}-to-${p.periodEnd}.pdf`,$=N.join(w,Y);if(await(0,F.writeFile)($,x),!await o.env.openExternal(o.Uri.file($)))throw new Error("No PDF viewer could be opened. Use Save as PDF and open the file manually.");o.window.showInformationMessage("Report opened in your default PDF viewer. Use its Print command to print.")}catch(x){let g=x instanceof Error?x.message:String(x);o.window.showErrorMessage(`Could not open the report for printing: ${g}`)}break}if(v?.value==="pdf"){let x=`timesheet-${p.periodStart}-to-${p.periodEnd}.pdf`;try{let g=await he(x,"pdf",()=>Ke(p));g&&o.window.showInformationMessage(`PDF saved to ${g}`)}catch(g){let w=g instanceof Error?g.message:String(g);o.window.showErrorMessage(`Could not save the PDF: ${w}`)}}if(v?.value==="csv"){let x=`timesheet-${p.periodStart}-to-${p.periodEnd}.csv`;try{let g=await he(x,"csv",()=>Buffer.from(Et(p),"utf8"));g&&o.window.showInformationMessage(`CSV report saved to ${g}`)}catch(g){let w=g instanceof Error?g.message:String(g);o.window.showErrorMessage(`Could not save the CSV report: ${w}`)}}if(v?.value==="json"){let x=`timesheet-report-${p.periodStart}-to-${p.periodEnd}.json`;try{let g=await he(x,"json",()=>Buffer.from(`${JSON.stringify(xt(p),null,2)}
`,"utf8"));g&&o.window.showInformationMessage(`JSON report saved to ${g}`)}catch(g){let w=g instanceof Error?g.message:String(g);o.window.showErrorMessage(`Could not save the JSON report: ${w}`)}}break}}}catch(p){let v=p instanceof Error?p.message:String(p);if(c.type==="maintenanceAction"||c.type==="importOutlookCalendar"){await n.webview.postMessage({type:"maintenanceActionError",message:v});return}await n.webview.postMessage({type:"error",operation:c.type,id:c.id,requestId:c.requestId,view:c.view??(c.type==="setPeriod"||c.type==="setHourlyRate"?"report":"entries"),message:v})}})});e.subscriptions.push(ur,lr,er,tr,rr,ir,ar,nr,W,fe,se,ke,Z,or,sr,dr,cr,ze,pe,me,k,I,C,D,J,{dispose:()=>clearInterval(pt)},{dispose:()=>clearInterval(mt)},{dispose:()=>clearInterval(ft)})}async function Kr(){et?.(),Ie?.(),tt?.(),rt?.();try{let t=(await Promise.allSettled([be?.setActiveFile(void 0),S?.shutdown(),_t,Xe])).find(r=>r.status==="rejected");if(t&&t.status==="rejected")throw t.reason}finally{be=void 0,S=void 0,et=void 0,le=()=>{},Ie=void 0,tt=void 0,rt=void 0,ue?.(),ue=void 0}}0&&(module.exports={activate,createTimesheetTransfer,deactivate,mergeTimesheetTransfer,parseTimesheetTransfer});
