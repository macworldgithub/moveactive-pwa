import { createSeedWorkouts, DEFAULT_GOALS, toLocalDateISO } from '../data/presets';
import type { DailyGoals, WorkoutEntry } from '../types/activity';

const WORKOUTS_KEY = 'moveactive.workouts.v1';
const GOALS_KEY = 'moveactive.goals.v1';
const INITIALIZED_KEY = 'moveactive.initialized.v1';

export function loadWorkouts(): WorkoutEntry[] {
  try {
    const initialized = localStorage.getItem(INITIALIZED_KEY);
    const raw = localStorage.getItem(WORKOUTS_KEY);

    if (!initialized && !raw) {
      const seeded = createSeedWorkouts();
      saveWorkouts(seeded);
      localStorage.setItem(INITIALIZED_KEY, '1');
      return seeded;
    }

    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveWorkouts(workouts: WorkoutEntry[]): void {
  try {
    localStorage.setItem(WORKOUTS_KEY, JSON.stringify(workouts));
    localStorage.setItem(INITIALIZED_KEY, '1');
  } catch {
    // Ignore storage quota errors in private mode
  }
}

export function loadGoals(): DailyGoals {
  try {
    const raw = localStorage.getItem(GOALS_KEY);
    if (!raw) return DEFAULT_GOALS;
    const parsed = JSON.parse(raw);
    return {
      activeMinutes: Number(parsed.activeMinutes) > 0 ? Number(parsed.activeMinutes) : DEFAULT_GOALS.activeMinutes,
      calories: Number(parsed.calories) > 0 ? Number(parsed.calories) : DEFAULT_GOALS.calories,
      weeklyWorkouts: Number(parsed.weeklyWorkouts) > 0 ? Number(parsed.weeklyWorkouts) : DEFAULT_GOALS.weeklyWorkouts,
    };
  } catch {
    return DEFAULT_GOALS;
  }
}

export function saveGoals(goals: DailyGoals): void {
  try {
    localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
  } catch {
    // Ignore storage quota errors
  }
}

export function calculateStreak(workouts: WorkoutEntry[]): number {
  const activeDates = new Set(workouts.map((w) => w.dateISO));
  if (activeDates.size === 0) return 0;

  let streak = 0;
  const cursor = new Date();
  const todayISO = toLocalDateISO(cursor);

  // If user hasn't logged today yet, allow streak to continue from yesterday
  if (!activeDates.has(todayISO)) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (activeDates.has(toLocalDateISO(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export interface DaySummary {
  dateISO: string;
  label: string;
  minutes: number;
  calories: number;
  count: number;
}

export function getLast7DaysSummary(workouts: WorkoutEntry[]): DaySummary[] {
  const map = new Map<string, { minutes: number; calories: number; count: number }>();
  for (const w of workouts) {
    const prev = map.get(w.dateISO) ?? { minutes: 0, calories: 0, count: 0 };
    map.set(w.dateISO, {
      minutes: prev.minutes + w.durationMin,
      calories: prev.calories + w.calories,
      count: prev.count + 1,
    });
  }

  const days: DaySummary[] = [];
  const formatter = new Intl.DateTimeFormat(undefined, { weekday: 'short' });

  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateISO = toLocalDateISO(d);
    const entry = map.get(dateISO) ?? { minutes: 0, calories: 0, count: 0 };
    days.push({
      dateISO,
      label: i === 0 ? 'Today' : formatter.format(d),
      minutes: entry.minutes,
      calories: entry.calories,
      count: entry.count,
    });
  }

  return days;
}

export function exportWorkoutsAsJson(workouts: WorkoutEntry[], goals: DailyGoals): void {
  const payload = {
    app: 'Moveactive PWA',
    exportedAt: new Date().toISOString(),
    goals,
    workouts,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `moveactive-export-${toLocalDateISO()}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}
