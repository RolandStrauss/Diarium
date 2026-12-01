import {
	addDays,
	durationMinutes,
	formatDuration,
	isValidDate,
	isIncomplete,
	sortEntriesByTimeIn,
	validateEntry,
	validateHoliday,
	type PublicHoliday,
	type ReportEntriesByDate,
	type TimeEntry,
} from './timeData';

export interface ReportExportData {
	entries: ReportEntriesByDate;
	periodStart: string;
	periodEnd: string;
	holidays?: PublicHoliday[];
}

export interface ReportExportEntry {
	date: string;
	day: string;
	activity: string;
	timeIn: string;
	timeOut: string;
	durationMinutes: number | null;
	dailyMinutes: number | null;
	weekend: boolean;
	incomplete: boolean;
	holidays: string[];
}

export interface ReportExportDocument {
	kind: 'time-tracker-report';
	schemaVersion: 1;
	exportedAt: string;
	period: {
		start: string;
		end: string;
	};
	totalMinutes: number;
	daysLogged: number;
	holidays: PublicHoliday[];
	entries: ReportExportEntry[];
}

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
] as const;

function reportDay(value: string): { name: string; weekend: boolean } {
	const date = new Date(`${value}T00:00:00Z`);
	return {
		name: new Intl.DateTimeFormat('en', { weekday: 'long', timeZone: 'UTC' }).format(date),
		weekend: date.getUTCDay() === 0 || date.getUTCDay() === 6,
	};
}

function includedHolidays(data: ReportExportData): PublicHoliday[] {
	const holidays = (data.holidays ?? [])
		.filter(holiday => holiday.date >= data.periodStart && holiday.date <= data.periodEnd)
		.map(holiday => ({ ...holiday }))
		.sort((left, right) => left.date.localeCompare(right.date) || left.name.localeCompare(right.name));
	for (const holiday of holidays) {
		const error = validateHoliday(holiday);
		if (error) {
			throw new Error(`Cannot export report: invalid holiday for ${holiday.date}. ${error}`);
		}
	}
	return holidays;
}

function createReportDocument(
	data: ReportExportData,
	exportedAt: string,
): ReportExportDocument {
	if (!isValidDate(data.periodStart) || !isValidDate(data.periodEnd) || data.periodEnd < data.periodStart) {
		throw new Error('Cannot export report: invalid period start or end.');
	}
	if (!Number.isFinite(Date.parse(exportedAt)) || new Date(exportedAt).toISOString() !== exportedAt) {
		throw new Error('Cannot export report: invalid export timestamp.');
	}

	const holidays = includedHolidays(data);
	const entries: ReportExportEntry[] = [];
	let totalMinutes = 0;
	let daysLogged = 0;
	for (let date = data.periodStart; ; date = addDays(date, 1)) {
		const day = reportDay(date);
		const saved = sortEntriesByTimeIn(data.entries[date] ?? []);
		const rows: TimeEntry[] = saved.length
			? saved
			: [{ date, task: '', timeIn: '', timeOut: '' }];
		const completed = saved.map(durationMinutes).filter((minutes): minutes is number => minutes !== undefined);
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
				const error = validateEntry(entry);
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
				durationMinutes: durationMinutes(entry) ?? null,
				dailyMinutes: index === 0 ? dailyMinutes : null,
				weekend: day.weekend,
				incomplete: isIncomplete(entry),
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

export function createReportJson(
	data: ReportExportData,
	exportedAt: string = new Date().toISOString(),
): ReportExportDocument {
	return createReportDocument(data, exportedAt);
}

function csvField(value: string | number | boolean): string {
	const text = String(value);
	return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function createReportCsv(
	data: ReportExportData,
	exportedAt: string = new Date().toISOString(),
): string {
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
				: entry.durationMinutes === null ? '' : formatDuration(entry.durationMinutes),
			entry.dailyMinutes === null ? '' : formatDuration(entry.dailyMinutes),
			entry.holidays.join(';'),
			entry.weekend,
			entry.incomplete,
		].map(csvField).join(','));
	}
	return `${lines.join('\r\n')}\r\n`;
}
