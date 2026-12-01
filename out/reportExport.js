"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createReportJson = createReportJson;
exports.createReportCsv = createReportCsv;
const timeData_1 = require("./timeData");
const CSV_HEADERS = [
    'Date',
    'Day',
    'Activity',
    'Time In',
    'Time Out',
    'Entry Duration',
    'Daily Total',
    'Public Holidays',
    'Weekend',
    'Incomplete',
];
function reportDay(value) {
    const date = new Date(`${value}T00:00:00Z`);
    return {
        name: new Intl.DateTimeFormat('en', { weekday: 'long', timeZone: 'UTC' }).format(date),
        weekend: date.getUTCDay() === 0 || date.getUTCDay() === 6,
    };
}
function includedHolidays(data) {
    const holidays = (data.holidays ?? [])
        .filter(holiday => holiday.date >= data.periodStart && holiday.date <= data.periodEnd)
        .map(holiday => ({ ...holiday }))
        .sort((left, right) => left.date.localeCompare(right.date) || left.name.localeCompare(right.name));
    for (const holiday of holidays) {
        const error = (0, timeData_1.validateHoliday)(holiday);
        if (error) {
            throw new Error(`Cannot export report: invalid holiday for ${holiday.date}. ${error}`);
        }
    }
    return holidays;
}
function createReportDocument(data, exportedAt) {
    if (!(0, timeData_1.isValidDate)(data.periodStart) || !(0, timeData_1.isValidDate)(data.periodEnd) || data.periodEnd < data.periodStart) {
        throw new Error('Cannot export report: invalid period start or end.');
    }
    if (!Number.isFinite(Date.parse(exportedAt)) || new Date(exportedAt).toISOString() !== exportedAt) {
        throw new Error('Cannot export report: invalid export timestamp.');
    }
    const holidays = includedHolidays(data);
    const entries = [];
    let totalMinutes = 0;
    let daysLogged = 0;
    for (let date = data.periodStart;; date = (0, timeData_1.addDays)(date, 1)) {
        const day = reportDay(date);
        const saved = (0, timeData_1.sortEntriesByTimeIn)(data.entries[date] ?? []);
        const rows = saved.length
            ? saved
            : [{ date, task: '', timeIn: '', timeOut: '' }];
        const completed = saved.map(timeData_1.durationMinutes).filter((minutes) => minutes !== undefined);
        const dailyMinutes = completed.reduce((sum, minutes) => sum + minutes, 0);
        if (completed.length) {
            daysLogged++;
            totalMinutes += dailyMinutes;
        }
        const holidayNames = holidays
            .filter(holiday => holiday.date === date)
            .map(holiday => holiday.name);
        for (const [index, entry] of rows.entries()) {
            if (saved.length) {
                const error = (0, timeData_1.validateEntry)(entry);
                if (entry.date !== date || error) {
                    throw new Error(`Cannot export report: invalid entry for ${date}. ${error ?? 'Entry date does not match.'}`);
                }
            }
            entries.push({
                date,
                day: day.name,
                activity: entry.task,
                timeIn: entry.timeIn,
                timeOut: entry.timeOut,
                durationMinutes: (0, timeData_1.durationMinutes)(entry) ?? null,
                dailyMinutes: index === 0 ? dailyMinutes : null,
                weekend: day.weekend,
                incomplete: (0, timeData_1.isIncomplete)(entry),
                holidays: holidayNames,
            });
        }
        if (date === data.periodEnd) {
            break;
        }
    }
    return {
        kind: 'time-tracker-report',
        schemaVersion: 1,
        exportedAt,
        period: { start: data.periodStart, end: data.periodEnd },
        totalMinutes,
        daysLogged,
        holidays,
        entries,
    };
}
function createReportJson(data, exportedAt = new Date().toISOString()) {
    return createReportDocument(data, exportedAt);
}
function csvField(value) {
    const text = String(value);
    return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}
function createReportCsv(data, exportedAt = new Date().toISOString()) {
    const report = createReportDocument(data, exportedAt);
    const lines = [CSV_HEADERS.join(',')];
    for (const entry of report.entries) {
        lines.push([
            entry.date,
            entry.day,
            entry.activity,
            entry.timeIn,
            entry.timeOut,
            entry.incomplete
                ? 'INCOMPLETE'
                : entry.durationMinutes === null ? '' : (0, timeData_1.formatDuration)(entry.durationMinutes),
            entry.dailyMinutes === null ? '' : (0, timeData_1.formatDuration)(entry.dailyMinutes),
            entry.holidays.join(';'),
            entry.weekend,
            entry.incomplete,
        ].map(csvField).join(','));
    }
    return `${lines.join('\r\n')}\r\n`;
}
//# sourceMappingURL=reportExport.js.map