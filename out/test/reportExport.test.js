"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const assert = __importStar(require("node:assert"));
const reportExport_1 = require("../reportExport");
suite('Report export', () => {
    test('builds a versioned JSON envelope from every saved report row', () => {
        const report = (0, reportExport_1.createReportJson)({
            periodStart: '2026-10-24',
            periodEnd: '2026-10-26',
            entries: {
                '2026-10-24': [
                    { date: '2026-10-24', task: 'Overnight', timeIn: '22:30', timeOut: '01:15' },
                    { date: '2026-10-24', task: 'Overlap', timeIn: '22:00', timeOut: '23:00' },
                ],
                '2026-10-25': [
                    { date: '2026-10-25', task: 'Partial', timeIn: '09:00', timeOut: '' },
                ],
            },
            holidays: [
                { date: '2026-10-24', name: 'Founders Day' },
                { date: '2026-10-24', name: 'Festival' },
            ],
        }, '2026-11-26T09:00:00.000Z');
        assert.strictEqual(report.kind, 'time-tracker-report');
        assert.strictEqual(report.schemaVersion, 1);
        assert.deepStrictEqual(report.period, { start: '2026-10-24', end: '2026-10-26' });
        assert.strictEqual(report.totalMinutes, 225);
        assert.strictEqual(report.daysLogged, 1);
        assert.strictEqual(report.entries.length, 4);
        assert.deepStrictEqual(report.entries[0], {
            date: '2026-10-24',
            day: 'Saturday',
            activity: 'Overlap',
            timeIn: '22:00',
            timeOut: '23:00',
            durationMinutes: 60,
            dailyMinutes: 225,
            weekend: true,
            incomplete: false,
            holidays: ['Festival', 'Founders Day'],
        });
        assert.strictEqual(report.entries[1].durationMinutes, 165);
        assert.strictEqual(report.entries[1].dailyMinutes, null);
        assert.strictEqual(report.entries[2].incomplete, true);
        assert.strictEqual(report.entries[3].activity, '');
        assert.strictEqual(report.entries[3].dailyMinutes, 0);
        assert.ok(!Object.hasOwn(report, 'hourlyRate'));
        assert.ok(!JSON.stringify(report).includes('filePath'));
    });
    test('writes complete UTF-8 CSV with stable quoting and duration values', () => {
        const csv = (0, reportExport_1.createReportCsv)({
            periodStart: '2024-02-29',
            periodEnd: '2024-03-01',
            entries: {
                '2024-02-29': [
                    {
                        date: '2024-02-29',
                        task: 'Plan, "review"\nUnicode café',
                        timeIn: '22:30',
                        timeOut: '01:15',
                    },
                    {
                        date: '2024-02-29',
                        task: 'Partial',
                        timeIn: '09:00',
                        timeOut: '',
                    },
                ],
            },
            holidays: [{ date: '2024-02-29', name: 'Special; day' }],
        }, '2026-11-26T09:00:00.000Z');
        assert.ok(csv.startsWith('Date,Day,Activity,Time In,Time Out,Entry Duration,Daily Total,Public Holidays,Weekend,Incomplete\r\n'));
        assert.match(csv, /Partial,09:00,,INCOMPLETE,2h 45m,Special; day,false,true/);
        assert.match(csv, /"Plan, ""review""\nUnicode café",22:30,01:15,2h 45m,,Special; day,false,false/);
        assert.match(csv, /2024-03-01,Friday,,,,,0h 00m,,false,false\r\n$/);
        assert.strictEqual(csv.split('\r\n').filter(line => line.startsWith('2024-03-01,')).length, 1);
    });
    test('exports an empty report and rejects invalid ranges or timestamps', () => {
        const report = (0, reportExport_1.createReportJson)({
            periodStart: '2026-10-21',
            periodEnd: '2026-10-21',
            entries: {},
        }, '2026-11-26T09:00:00.000Z');
        assert.strictEqual(report.totalMinutes, 0);
        assert.strictEqual(report.daysLogged, 0);
        assert.strictEqual(report.entries.length, 1);
        assert.strictEqual(report.entries[0].durationMinutes, null);
        assert.strictEqual(report.entries[0].dailyMinutes, 0);
        assert.throws(() => (0, reportExport_1.createReportJson)({
            periodStart: '2026-10-22',
            periodEnd: '2026-10-21',
            entries: {},
        }), /invalid period/);
        assert.throws(() => (0, reportExport_1.createReportJson)({
            periodStart: '2026-10-21',
            periodEnd: '2026-10-21',
            entries: {},
        }, 'yesterday'), /timestamp/);
    });
});
//# sourceMappingURL=reportExport.test.js.map