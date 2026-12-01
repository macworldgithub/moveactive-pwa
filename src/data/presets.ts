import type { ActivityCategory, DailyGoals, WorkoutEntry } from '../types/activity';

export interface CategoryMeta {
  id: ActivityCategory;
  label: string;
  kcalPerMin: number;
  hasDistance: boolean;
  accent: string;
  bgTint: string;
  defaultTitle: string;
}

export const CATEGORIES: Record<ActivityCategory, CategoryMeta> = {
  run: {
    id: 'run',
    label: 'Run',
    kcalPerMin: 11,
    hasDistance: true,
    accent: '#34d399',
    bgTint: 'rgba(52, 211, 153, 0.14)',
    defaultTitle: 'Morning Tempo Run',
  },
  walk: {
    id: 'walk',
    label: 'Walk',
    kcalPerMin: 4.5,
    hasDistance: true,
    accent: '#38bdf8',
    bgTint: 'rgba(56, 189, 248, 0.14)',
    defaultTitle: 'Brisk Outdoor Walk',
  },
  cycle: {
    id: 'cycle',
    label: 'Cycle',
    kcalPerMin: 8.5,
    hasDistance: true,
    accent: '#22d3ee',
    bgTint: 'rgba(34, 211, 238, 0.14)',
    defaultTitle: 'Road Cycling Session',
  },
  strength: {
    id: 'strength',
    label: 'Strength',
    kcalPerMin: 7,
    hasDistance: false,
    accent: '#fb923c',
    bgTint: 'rgba(251, 146, 60, 0.14)',
    defaultTitle: 'Full Body Strength',
  },
  hiit: {
    id: 'hiit',
    label: 'HIIT',
    kcalPerMin: 12,
    hasDistance: false,
    accent: '#f43f5e',
    bgTint: 'rgba(244, 63, 94, 0.14)',
    defaultTitle: '20-Min HIIT Circuit',
  },
  yoga: {
    id: 'yoga',
    label: 'Yoga',
    kcalPerMin: 3.5,
    hasDistance: false,
    accent: '#a78bfa',
    bgTint: 'rgba(167, 139, 250, 0.14)',
    defaultTitle: 'Mobility & Flow',
  },
};

export const CATEGORY_LIST: CategoryMeta[] = Object.values(CATEGORIES);

export const DEFAULT_GOALS: DailyGoals = {
  activeMinutes: 45,
  calories: 450,
  weeklyWorkouts: 5,
};

export function toLocalDateISO(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function daysAgoISO(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return toLocalDateISO(d);
}

export function createSeedWorkouts(): WorkoutEntry[] {
  const now = Date.now();
  return [
    {
      id: 'seed-1',
      title: 'Morning 5K Run',
      category: 'run',
      durationMin: 28,
      calories: 310,
      distanceKm: 5.1,
      dateISO: daysAgoISO(0),
      notes: 'Steady aerobic pace along the park loop.',
      createdAt: now - 1000 * 60 * 180,
    },
    {
      id: 'seed-2',
      title: 'Core & Mobility Flow',
      category: 'yoga',
      durationMin: 20,
      calories: 75,
      dateISO: daysAgoISO(1),
      createdAt: now - 1000 * 60 * 60 * 24,
    },
    {
      id: 'seed-3',
      title: 'Upper Body Strength',
      category: 'strength',
      durationMin: 40,
      calories: 280,
      dateISO: daysAgoISO(2),
      createdAt: now - 1000 * 60 * 60 * 48,
    },
    {
      id: 'seed-4',
      title: 'Evening Spin Ride',
      category: 'cycle',
      durationMin: 35,
      calories: 298,
      distanceKm: 13.4,
      dateISO: daysAgoISO(3),
      createdAt: now - 1000 * 60 * 60 * 72,
    },
    {
      id: 'seed-5',
      title: 'Lunchtime Walk',
      category: 'walk',
      durationMin: 32,
      calories: 144,
      distanceKm: 2.7,
      dateISO: daysAgoISO(5),
      createdAt: now - 1000 * 60 * 60 * 120,
    },
  ];
}
