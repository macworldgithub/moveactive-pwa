export type ActivityCategory = 'run' | 'walk' | 'cycle' | 'strength' | 'yoga' | 'hiit';

export interface WorkoutEntry {
  id: string;
  title: string;
  category: ActivityCategory;
  durationMin: number;
  calories: number;
  distanceKm?: number;
  dateISO: string; // YYYY-MM-DD in local time
  notes?: string;
  createdAt: number;
}

export interface DailyGoals {
  activeMinutes: number;
  calories: number;
  weeklyWorkouts: number;
}

export type ActiveTab = 'dashboard' | 'timer' | 'history';
