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
const funMetrics_1 = require("../funMetrics");
const workspaceId = (character) => character.repeat(32);
suite('Fun metrics', () => {
    const now = new Date(2026, 10, 30, 12, 0).getTime();
    const session = (id, date, seconds) => ({
        workspaceId: id,
        date,
        seconds,
        startedAt: `${date}T09:00:00.000Z`,
        endedAt: `${date}T10:00:00.000Z`,
    });
    function record() {
        return {
            version: 1,
            workspaces: {
                [workspaceId('a')]: {
                    name: 'Alpha',
                    totalSeconds: 36_001,
                    branches: {
                        one: { repositoryId: 'repo-a', name: 'main', totalSeconds: 20_000 },
                        two: { repositoryId: 'repo-b', name: 'shared', totalSeconds: 10_000 },
                    },
                    extensions: {
                        zeta: {
                            extensionId: 'zeta',
                            displayName: 'Zeta',
                            languageId: 'zeta',
                            editCount: 4,
                            saveCount: 2,
                            lastSeenAt: '2026-11-30T10:00:00.000Z',
                        },
                        alpha: {
                            extensionId: 'alpha',
                            displayName: 'Alpha Extension',
                            languageId: 'alpha',
                            editCount: 3,
                            saveCount: 5,
                            lastSeenAt: '2026-11-30T10:00:00.000Z',
                        },
                    },
                    tasks: [
                        {
                            taskKey: 'task-1',
                            name: 'Build',
                            source: 'npm',
                            type: 'shell',
                            startedAt: '2026-11-29T10:00:00.000Z',
                            endedAt: '2026-11-29T10:01:00.000Z',
                            seconds: 60,
                            result: 'completed',
                        },
                        {
                            taskKey: 'task-1',
                            name: 'Build',
                            source: 'npm',
                            type: 'shell',
                            startedAt: '2026-11-30T10:00:00.000Z',
                            endedAt: '2026-11-30T10:01:00.000Z',
                            seconds: 60,
                            result: 'completed',
                        },
                    ],
                    debugSessions: [{
                            debugKey: 'debug-1',
                            type: 'node',
                            name: 'API',
                            startedAt: '2026-11-29T11:00:00.000Z',
                            endedAt: '2026-11-29T11:01:00.000Z',
                            seconds: 60,
                            result: 'completed',
                        }],
                },
                [workspaceId('b')]: {
                    name: 'Beta',
                    totalSeconds: 36_001,
                    branches: {
                        three: { repositoryId: 'repo-c', name: 'shared', totalSeconds: 30_000 },
                        four: { repositoryId: 'repo-d', name: 'alpha', totalSeconds: 10_000 },
                    },
                    extensions: {
                        alpha: {
                            extensionId: 'alpha',
                            displayName: 'Alpha Extension',
                            languageId: 'alpha',
                            editCount: 1,
                            saveCount: 2,
                            lastSeenAt: '2026-11-30T10:00:00.000Z',
                        },
                    },
                    tasks: [{
                            taskKey: 'task-2',
                            name: 'Test',
                            source: 'npm',
                            type: 'shell',
                            startedAt: '2026-11-30T11:00:00.000Z',
                            endedAt: '2026-11-30T11:01:00.000Z',
                            seconds: 60,
                            result: 'completed',
                        }],
                    debugSessions: [
                        {
                            debugKey: 'debug-2',
                            type: 'node',
                            name: 'Web',
                            startedAt: '2026-11-28T10:00:00.000Z',
                            endedAt: '2026-11-28T10:01:00.000Z',
                            seconds: 60,
                            result: 'completed',
                        },
                        {
                            debugKey: 'debug-2',
                            type: 'node',
                            name: 'Web',
                            startedAt: '2026-11-29T12:00:00.000Z',
                            endedAt: '2026-11-29T12:01:00.000Z',
                            seconds: 60,
                            result: 'completed',
                        },
                    ],
                },
            },
            sessions: [
                session(workspaceId('a'), '2026-11-22', 3_600),
                session(workspaceId('a'), '2026-11-28', 10_000),
                session(workspaceId('a'), '2026-11-29', 28_801),
                session(workspaceId('b'), '2026-11-30', 6_000),
            ],
        };
    }
    test('derives all 13 cards with stable ties from settled workspace activity', () => {
        const snapshot = (0, funMetrics_1.createFunMetrics)(record(), {
            enabled: true,
            availability: { branches: true, extensions: true, tasks: true, debugSessions: true },
            nowMs: now,
        });
        assert.strictEqual(snapshot.status, 'enabled');
        assert.deepStrictEqual(snapshot.period, { start: '2026-11-22', end: '2026-11-30' });
        assert.strictEqual(snapshot.metrics.length, 13);
        assert.strictEqual(snapshot.metrics.find(metric => metric.id === 'streaks')?.value, '3 days / 3 days');
        assert.strictEqual(snapshot.metrics.find(metric => metric.id === 'most-workspace')?.value, 'Alpha');
        assert.strictEqual(snapshot.metrics.find(metric => metric.id === 'most-branch')?.value, 'shared - Beta');
        assert.strictEqual(snapshot.metrics.find(metric => metric.id === 'most-language-extension')?.value, 'Alpha Extension');
        assert.strictEqual(snapshot.metrics.find(metric => metric.id === 'least-language-extension')?.value, 'Zeta');
        assert.strictEqual(snapshot.metrics.find(metric => metric.id === 'longest-day')?.value, '2026-11-29');
        assert.strictEqual(snapshot.metrics.find(metric => metric.id === 'reused-branches')?.value, 'shared');
        assert.strictEqual(snapshot.metrics.find(metric => metric.id === 'task-day')?.value, '2026-11-30');
        assert.strictEqual(snapshot.metrics.find(metric => metric.id === 'debug-day')?.value, '2026-11-29');
        assert.strictEqual(snapshot.metrics.find(metric => metric.id === 'busiest-no-debug')?.value, '2026-11-30');
        assert.strictEqual(snapshot.metrics.find(metric => metric.id === 'debug-workspace')?.value, 'Beta');
        assert.strictEqual(snapshot.metrics.find(metric => metric.id === 'long-days')?.value, '1');
    });
    test('uses Monday-to-Sunday week totals across year boundaries and DST dates', () => {
        const originalTimezone = process.env.TZ;
        process.env.TZ = 'America/New_York';
        try {
            const data = {
                version: 1,
                workspaces: {
                    [workspaceId('a')]: { name: 'Alpha', totalSeconds: 9_600 },
                },
                sessions: [
                    session(workspaceId('a'), '2026-12-28', 3_600),
                    session(workspaceId('a'), '2027-01-03', 6_000),
                    session(workspaceId('a'), '2027-01-04', 5_000),
                    session(workspaceId('a'), '2026-03-08', 10_000),
                ],
            };
            const snapshot = (0, funMetrics_1.createFunMetrics)(data, { enabled: true, nowMs: now });
            const week = snapshot.metrics.find(metric => metric.id === 'busiest-week');
            assert.strictEqual(week?.value, '2026-03-02 to 2026-03-08');
        }
        finally {
            if (originalTimezone === undefined) {
                delete process.env.TZ;
            }
            else {
                process.env.TZ = originalTimezone;
            }
        }
    });
    test('clears disabled metrics and marks missing collectors unavailable', () => {
        const data = record();
        delete data.workspaces[workspaceId('a')].branches;
        delete data.workspaces[workspaceId('b')].branches;
        delete data.workspaces[workspaceId('a')].extensions;
        delete data.workspaces[workspaceId('b')].extensions;
        delete data.workspaces[workspaceId('a')].tasks;
        delete data.workspaces[workspaceId('b')].tasks;
        delete data.workspaces[workspaceId('a')].debugSessions;
        delete data.workspaces[workspaceId('b')].debugSessions;
        const disabled = (0, funMetrics_1.createFunMetrics)(data, { enabled: false, nowMs: now });
        assert.deepStrictEqual(disabled.metrics, []);
        assert.strictEqual(disabled.status, 'disabled');
        const snapshot = (0, funMetrics_1.createFunMetrics)(data, {
            enabled: true,
            availability: {
                branches: false,
                extensions: false,
                tasks: false,
                debugSessions: false,
            },
            nowMs: now,
        });
        for (const id of [
            'most-branch', 'most-language-extension', 'least-language-extension',
            'reused-branches', 'task-day', 'debug-day', 'busiest-no-debug', 'debug-workspace',
        ]) {
            assert.strictEqual(snapshot.metrics.find(metric => metric.id === id)?.status, 'unavailable', id);
            assert.strictEqual(snapshot.metrics.find(metric => metric.id === id)?.value, 'Unavailable', id);
        }
    });
    test('falls back to yesterday, reports a stale period, and ignores exactly 480 minutes', () => {
        const data = {
            version: 1,
            workspaces: { [workspaceId('a')]: { name: 'Alpha', totalSeconds: 57_601 } },
            sessions: [
                session(workspaceId('a'), '2026-11-28', 28_800),
                session(workspaceId('a'), '2026-11-29', 28_801),
            ],
        };
        const snapshot = (0, funMetrics_1.createFunMetrics)(data, { enabled: true, nowMs: now });
        assert.strictEqual(snapshot.isStale, false);
        assert.strictEqual(snapshot.metrics.find(metric => metric.id === 'streaks')?.value, '2 days / 2 days');
        assert.strictEqual(snapshot.metrics.find(metric => metric.id === 'long-days')?.value, '1');
        const stale = (0, funMetrics_1.createFunMetrics)(data, {
            enabled: true,
            nowMs: new Date(2026, 11, 2, 12, 0).getTime(),
        });
        assert.strictEqual(stale.isStale, true);
        assert.strictEqual(stale.metrics.find(metric => metric.id === 'streaks')?.value, '0 days / 2 days');
    });
});
//# sourceMappingURL=funMetrics.test.js.map