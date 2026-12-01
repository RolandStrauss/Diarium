import type { WorkspaceActivityRecord } from './workspaceActivity';

export interface FunMetricsAvailability {
	branches: boolean;
	extensions: boolean;
	tasks: boolean;
	debugSessions: boolean;
}

export interface FunMetric {
	id: string;
	label: string;
	value: string;
	detail: string;
	status: 'available' | 'empty' | 'unavailable';
}

export interface FunMetricsSnapshot {
	status: 'disabled' | 'enabled' | 'unavailable';
	period: { start: string; end: string } | undefined;
	isStale: boolean;
	metrics: FunMetric[];
}

interface FunMetricsOptions {
	enabled: boolean;
	available?: boolean;
	availability?: Partial<FunMetricsAvailability>;
	nowMs?: number;
}

function localDate(date: Date): string {
	return `${String(date.getFullYear()).padStart(4, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function localTimestampDate(timestamp: string): string {
	return localDate(new Date(timestamp));
}

function parseLocalDate(value: string): Date {
	const [year, month, day] = value.split('-').map(Number);
	return new Date(year, month - 1, day);
}

function addLocalDays(value: string, amount: number): string {
	const date = parseLocalDate(value);
	date.setDate(date.getDate() + amount);
	return localDate(date);
}

function weekStart(value: string): string {
	const date = parseLocalDate(value);
	const offset = (date.getDay() + 6) % 7;
	date.setDate(date.getDate() - offset);
	return localDate(date);
}

function durationText(seconds: number): string {
	const minutes = Math.floor(seconds / 60);
	return `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, '0')}m`;
}

function metric(
	id: string,
	label: string,
	value: string,
	detail = '',
	status: FunMetric['status'] = 'available',
): FunMetric {
	return { id, label, value, detail, status };
}

function compareNames(left: string, right: string): number {
	return left < right ? -1 : left > right ? 1 : 0;
}

function unavailable(id: string, label: string, detail: string): FunMetric {
	return metric(id, label, 'Unavailable', detail, 'unavailable');
}

function bestNamed<T>(
	values: T[],
	amount: (value: T) => number,
	name: (value: T) => string,
): T | undefined {
	return [...values].sort((left, right) =>
		amount(right) - amount(left) || compareNames(name(left), name(right)),
	)[0];
}

export function createFunMetrics(
	record: WorkspaceActivityRecord,
	options: FunMetricsOptions,
): FunMetricsSnapshot {
	if (!options.enabled) {
		return { status: 'disabled', period: undefined, isStale: false, metrics: [] };
	}
	if (options.available === false) {
		return { status: 'unavailable', period: undefined, isStale: false, metrics: [] };
	}

	const now = new Date(options.nowMs ?? Date.now());
	const today = localDate(now);
	const yesterday = addLocalDays(today, -1);
	const availability = {
		branches: options.availability?.branches ??
			Object.values(record.workspaces).some(workspace => workspace.branches !== undefined),
		extensions: options.availability?.extensions ??
			Object.values(record.workspaces).some(workspace => workspace.extensions !== undefined),
		tasks: options.availability?.tasks ??
			Object.values(record.workspaces).some(workspace => workspace.tasks !== undefined),
		debugSessions: options.availability?.debugSessions ??
			Object.values(record.workspaces).some(workspace => workspace.debugSessions !== undefined),
	};

	const secondsByDate = new Map<string, number>();
	for (const session of record.sessions) {
		secondsByDate.set(session.date, (secondsByDate.get(session.date) ?? 0) + session.seconds);
	}
	const usageDates = [...secondsByDate.entries()]
		.filter(([, seconds]) => seconds > 0)
		.map(([date]) => date)
		.sort();
	const usableDates = new Set(usageDates);

	const usageDays = new Set(usageDates);
	const streakEndingAt = (date: string): number => {
		let days = 0;
		let cursor = date;
		while (usageDays.has(cursor)) {
			days++;
			cursor = addLocalDays(cursor, -1);
		}
		return days;
	};
	const currentEnd = usageDays.has(today) ? today : usageDays.has(yesterday) ? yesterday : undefined;
	const currentStreak = currentEnd ? streakEndingAt(currentEnd) : 0;
	let longestStreak = 0;
	let cursorStreak = 0;
	let previousDate: string | undefined;
	for (const date of usageDates) {
		cursorStreak = previousDate === addLocalDays(date, -1) ? cursorStreak + 1 : 1;
		longestStreak = Math.max(longestStreak, cursorStreak);
		previousDate = date;
	}

	const longestDay = bestNamed(
		[...secondsByDate.entries()].filter(([, seconds]) => seconds > 0)
			.map(([date, seconds]) => ({ date, seconds })),
		item => item.seconds,
		item => item.date,
	);
	const mostWorkspace = bestNamed(
		Object.values(record.workspaces).filter(workspace => workspace.totalSeconds > 0),
		workspace => workspace.totalSeconds,
		workspace => workspace.name,
	);

	const branchTotals = new Map<string, {
		workspaceId: string;
		workspace: string;
		name: string;
		seconds: number;
	}>();
	for (const [workspaceId, workspace] of Object.entries(record.workspaces)) {
		for (const branch of Object.values(workspace.branches ?? {})) {
			const key = `${workspaceId}\0${branch.name}`;
			const existing = branchTotals.get(key);
			branchTotals.set(key, {
				workspaceId,
				workspace: workspace.name,
				name: branch.name,
				seconds: (existing?.seconds ?? 0) + branch.totalSeconds,
			});
		}
	}
	const branchCandidates = [...branchTotals.values()].filter(branch => branch.seconds > 0);
	const mostBranch = bestNamed(
		branchCandidates,
		branch => branch.seconds,
		branch => `${branch.workspace}\0${branch.name}`,
	);

	const extensions = new Map<string, {
		id: string;
		name: string;
		languageId: string;
		saveCount: number;
	}>();
	for (const workspace of Object.values(record.workspaces)) {
		for (const extension of Object.values(workspace.extensions ?? {})) {
			usableDates.add(localTimestampDate(extension.lastSeenAt));
			const existing = extensions.get(extension.extensionId);
			extensions.set(extension.extensionId, {
				id: extension.extensionId,
				name: extension.displayName,
				languageId: extension.languageId,
				saveCount: (existing?.saveCount ?? 0) + extension.saveCount,
			});
		}
	}
	const positiveExtensions = [...extensions.values()].filter(extension => extension.saveCount > 0);
	const mostExtension = bestNamed(
		positiveExtensions,
		extension => extension.saveCount,
		extension => extension.name,
	);
	const leastExtension = [...positiveExtensions].sort((left, right) =>
		left.saveCount - right.saveCount || compareNames(left.name, right.name),
	)[0];

	const branchWorkspaces = new Map<string, Set<string>>();
	for (const branch of branchCandidates) {
		const workspaces = branchWorkspaces.get(branch.name) ?? new Set<string>();
		workspaces.add(branch.workspaceId);
		branchWorkspaces.set(branch.name, workspaces);
	}
	const reusedBranches = [...branchWorkspaces.entries()]
		.filter(([, workspaces]) => workspaces.size >= 2)
		.map(([name]) => name)
		.sort(compareNames);

	const taskCountByDate = new Map<string, number>();
	for (const workspace of Object.values(record.workspaces)) {
		for (const task of workspace.tasks ?? []) {
			const date = localTimestampDate(task.startedAt);
			usableDates.add(date);
			taskCountByDate.set(date, (taskCountByDate.get(date) ?? 0) + 1);
		}
	}
	const busiestTaskDay = bestNamed(
		[...taskCountByDate.entries()].map(([date, count]) => ({ date, count })),
		item => item.count,
		item => item.date,
	);

	const debugCountByDate = new Map<string, number>();
	const debugCountByWorkspace = new Map<string, { id: string; name: string; count: number }>();
	for (const [workspaceId, workspace] of Object.entries(record.workspaces)) {
		const debugCount = workspace.debugSessions?.length ?? 0;
		if (debugCount) {
			debugCountByWorkspace.set(workspaceId, {
				id: workspaceId,
				name: workspace.name,
				count: debugCount,
			});
		}
		for (const session of workspace.debugSessions ?? []) {
			const date = localTimestampDate(session.startedAt);
			usableDates.add(date);
			debugCountByDate.set(date, (debugCountByDate.get(date) ?? 0) + 1);
		}
	}
	const busiestDebugDay = bestNamed(
		[...debugCountByDate.entries()].map(([date, count]) => ({ date, count })),
		item => item.count,
		item => item.date,
	);
	const busiestDebugWorkspace = bestNamed(
		[...debugCountByWorkspace.values()],
		workspace => workspace.count,
		workspace => workspace.name,
	);
	const busiestNoDebugDay = bestNamed(
		[...secondsByDate.entries()]
			.filter(([date, seconds]) => seconds > 0 && (debugCountByDate.get(date) ?? 0) === 0)
			.map(([date, seconds]) => ({ date, seconds })),
		item => item.seconds,
		item => item.date,
	);

	const weekSeconds = new Map<string, number>();
	for (const [date, seconds] of secondsByDate) {
		const start = weekStart(date);
		weekSeconds.set(start, (weekSeconds.get(start) ?? 0) + seconds);
	}
	const busiestWeek = bestNamed(
		[...weekSeconds.entries()].filter(([, seconds]) => seconds > 0)
			.map(([start, seconds]) => ({ start, seconds, end: addLocalDays(start, 6) })),
		week => week.seconds,
		week => week.start,
	);
	const longDayCount = [...secondsByDate.values()].filter(seconds => seconds > 28_800).length;
	const usableDateValues = [...usableDates].sort();
	const period = usableDateValues.length
		? { start: usableDateValues[0], end: usableDateValues[usableDateValues.length - 1] }
		: undefined;
	const isStale = !!period && period.end < yesterday;

	const metrics: FunMetric[] = [
		metric(
			'streaks',
			'Current and longest streak',
			`${currentStreak} days / ${longestStreak} days`,
			'A streak uses positive settled workspace time on consecutive local dates.',
		),
		mostWorkspace
			? metric('most-workspace', 'Most used workspace', mostWorkspace.name, durationText(mostWorkspace.totalSeconds))
			: metric('most-workspace', 'Most used workspace', 'No settled usage', '', 'empty'),
		availability.branches
			? mostBranch
				? metric(
					'most-branch',
					'Most used branch',
					`${mostBranch.name} - ${mostBranch.workspace}`,
					durationText(mostBranch.seconds),
				)
				: metric('most-branch', 'Most used branch', 'No branch usage', '', 'empty')
			: unavailable('most-branch', 'Most used branch', 'Git branch collector is unavailable.'),
		availability.extensions
			? mostExtension
				? metric(
					'most-language-extension',
					'Most used language extension',
					mostExtension.name,
					`${mostExtension.saveCount} saves`,
				)
				: metric('most-language-extension', 'Most used language extension', 'No positive save count', '', 'empty')
			: unavailable('most-language-extension', 'Most used language extension', 'Language extension collector is unavailable.'),
		availability.extensions
			? leastExtension
				? metric(
					'least-language-extension',
					'Least used language extension',
					leastExtension.name,
					`${leastExtension.saveCount} saves`,
				)
				: metric('least-language-extension', 'Least used language extension', 'No positive save count', '', 'empty')
			: unavailable('least-language-extension', 'Least used language extension', 'Language extension collector is unavailable.'),
		longestDay
			? metric('longest-day', 'Longest day', longestDay.date, durationText(longestDay.seconds))
			: metric('longest-day', 'Longest day', 'No settled usage', '', 'empty'),
		availability.branches
			? reusedBranches.length
				? metric('reused-branches', 'Re-used branch names', reusedBranches.join(', '), 'Used in at least two workspace identities.')
				: metric('reused-branches', 'Re-used branch names', 'None', 'No branch name is shared by two workspaces.', 'empty')
			: unavailable('reused-branches', 'Re-used branch names', 'Git branch collector is unavailable.'),
		availability.tasks
			? busiestTaskDay
				? metric('task-day', 'Day with most tasks executed', busiestTaskDay.date, `${busiestTaskDay.count} executions`)
				: metric('task-day', 'Day with most tasks executed', 'No task executions', '', 'empty')
			: unavailable('task-day', 'Day with most tasks executed', 'Task collector is unavailable.'),
		availability.debugSessions
			? busiestDebugDay
				? metric('debug-day', 'Day with most debug sessions started', busiestDebugDay.date, `${busiestDebugDay.count} starts`)
				: metric('debug-day', 'Day with most debug sessions started', 'No debug starts', '', 'empty')
			: unavailable('debug-day', 'Day with most debug sessions started', 'Debug collector is unavailable.'),
		availability.debugSessions
			? busiestNoDebugDay
				? metric(
					'busiest-no-debug',
					'Busiest day with least debugging',
					busiestNoDebugDay.date,
					`${durationText(busiestNoDebugDay.seconds)}, 0 debug starts`,
				)
				: metric('busiest-no-debug', 'Busiest day with least debugging', 'No qualifying day', '', 'empty')
			: unavailable('busiest-no-debug', 'Busiest day with least debugging', 'Debug collector is unavailable.'),
		availability.debugSessions
			? busiestDebugWorkspace
				? metric(
					'debug-workspace',
					'Project with most debug sessions started',
					busiestDebugWorkspace.name,
					`${busiestDebugWorkspace.count} starts`,
				)
				: metric('debug-workspace', 'Project with most debug sessions started', 'No debug starts', '', 'empty')
			: unavailable('debug-workspace', 'Project with most debug sessions started', 'Debug collector is unavailable.'),
		busiestWeek
			? metric(
				'busiest-week',
				'Busiest week',
				`${busiestWeek.start} to ${busiestWeek.end}`,
				durationText(busiestWeek.seconds),
			)
			: metric('busiest-week', 'Busiest week', 'No settled usage', '', 'empty'),
		metric(
			'long-days',
			'Days over eight working hours',
			String(longDayCount),
			'Counts days with strictly more than 480 settled minutes.',
		),
	];

	return { status: 'enabled', period, isStale, metrics };
}
