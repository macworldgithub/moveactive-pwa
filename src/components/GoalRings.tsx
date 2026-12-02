import { Flame, Timer, Trophy, Zap } from 'lucide-react';
import type { DailyGoals } from '../types/activity';

interface GoalRingsProps {
  todayMinutes: number;
  todayCalories: number;
  weeklyWorkouts: number;
  streakDays: number;
  goals: DailyGoals;
}

interface RingProps {
  value: number;
  max: number;
  color: string;
  trackColor: string;
  label: string;
  unit: string;
}

function ProgressRing({ value, max, color, trackColor, label, unit }: RingProps) {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const pct = max > 0 ? Math.min(1, value / max) : 0;
  const offset = circumference * (1 - pct);

  return (
    <div className="ring-card">
      <div className="ring-svg-wrap">
        <svg viewBox="0 0 112 112" className="ring-svg" aria-hidden="true">
          <circle
            cx="56"
            cy="56"
            r={radius}
            fill="none"
            stroke={trackColor}
            strokeWidth="10"
          />
          <circle
            cx="56"
            cy="56"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 56 56)"
            className="ring-progress"
          />
        </svg>
        <div className="ring-center">
          <span className="ring-pct">{Math.round(pct * 100)}%</span>
        </div>
      </div>
      <div className="ring-meta">
        <span className="ring-label">{label}</span>
        <strong className="ring-value">
          {value} <span className="ring-target">/ {max} {unit}</span>
        </strong>
      </div>
    </div>
  );
}

export function GoalRings({
  todayMinutes,
  todayCalories,
  weeklyWorkouts,
  streakDays,
  goals,
}: GoalRingsProps) {
  return (
    <section className="stats-grid" aria-label="Daily progress summary">
      <ProgressRing
        value={todayMinutes}
        max={goals.activeMinutes}
        color="#34d399"
        trackColor="rgba(52, 211, 153, 0.14)"
        label="Active Minutes"
        unit="min"
      />
      <ProgressRing
        value={todayCalories}
        max={goals.calories}
        color="#22d3ee"
        trackColor="rgba(34, 211, 238, 0.14)"
        label="Calories Burned"
        unit="kcal"
      />

      <div className="mini-kpi-column">
        <div className="mini-kpi">
          <div className="mini-kpi__icon mini-kpi__icon--amber">
            <Zap size={18} />
          </div>
          <div>
            <span className="mini-kpi__label">Current Streak</span>
            <strong className="mini-kpi__value">
              {streakDays} {streakDays === 1 ? 'day' : 'days'}
            </strong>
          </div>
        </div>

        <div className="mini-kpi">
          <div className="mini-kpi__icon mini-kpi__icon--emerald">
            <Trophy size={18} />
          </div>
          <div>
            <span className="mini-kpi__label">Weekly Sessions</span>
            <strong className="mini-kpi__value">
              {weeklyWorkouts} / {goals.weeklyWorkouts}
            </strong>
          </div>
        </div>

        <div className="mini-kpi-row">
          <span className="chip chip--subtle">
            <Timer size={13} /> {Math.max(0, goals.activeMinutes - todayMinutes)}m left today
          </span>
          <span className="chip chip--subtle">
            <Flame size={13} /> {Math.max(0, goals.calories - todayCalories)} kcal to go
          </span>
        </div>
      </div>
    </section>
  );
}
