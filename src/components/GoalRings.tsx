import { Flame, Trophy, Zap } from 'lucide-react';
import type { DailyGoals } from '../types/activity';

interface GoalRingsProps {
  todayMinutes: number;
  todayCalories: number;
  weeklyCount: number;
  streakDays: number;
  goals: DailyGoals;
}

interface RingProps {
  value: number;
  target: number;
  color: string;
  trackColor: string;
  label: string;
  unit: string;
}

function CircularRing({ value, target, color, trackColor, label, unit }: RingProps) {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(1, target > 0 ? value / target : 0);
  const offset = circumference * (1 - pct);

  return (
    <div className="ring-card">
      <div className="ring-svg-wrap">
        <svg viewBox="0 0 108 108" className="ring-svg" aria-hidden="true">
          <circle cx="54" cy="54" r={radius} fill="none" stroke={trackColor} strokeWidth="10" />
          <circle
            cx="54"
            cy="54"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 54 54)"
            style={{ transition: 'stroke-dashoffset 0.5s ease' }}
          />
        </svg>
        <div className="ring-center">
          <span className="ring-value">{value}</span>
          <span className="ring-unit">/ {target}</span>
        </div>
      </div>
      <div className="ring-meta">
        <span className="ring-label">{label}</span>
        <span className="ring-pct">
          {Math.round(pct * 100)}% {unit}
        </span>
      </div>
    </div>
  );
}

export function GoalRings({
  todayMinutes,
  todayCalories,
  weeklyCount,
  streakDays,
  goals,
}: GoalRingsProps) {
  return (
    <section className="stats-grid" aria-label="Daily progress">
      <CircularRing
        value={todayMinutes}
        target={goals.activeMinutes}
        color="#34d399"
        trackColor="rgba(52, 211, 153, 0.14)"
        label="Active Minutes"
        unit="today"
      />
      <CircularRing
        value={todayCalories}
        target={goals.calories}
        color="#22d3ee"
        trackColor="rgba(34, 211, 238, 0.14)"
        label="Calories Burned"
        unit="kcal"
      />
      <div className="stat-mini-stack">
        <div className="mini-stat-card">
          <div className="mini-stat-icon streak">
            <Flame size={18} />
          </div>
          <div>
            <span className="mini-stat-label">Current Streak</span>
            <strong className="mini-stat-value">
              {streakDays} {streakDays === 1 ? 'day' : 'days'}
            </strong>
          </div>
        </div>
        <div className="mini-stat-card">
          <div className="mini-stat-icon weekly">
            <Trophy size={18} />
          </div>
          <div>
            <span className="mini-stat-label">This Week</span>
            <strong className="mini-stat-value">
              {weeklyCount} / {goals.weeklyWorkouts} sessions
            </strong>
          </div>
        </div>
        <div className="mini-stat-card">
          <div className="mini-stat-icon pace">
            <Zap size={18} />
          </div>
          <div>
            <span className="mini-stat-label">Daily Status</span>
            <strong className="mini-stat-value">
              {todayMinutes >= goals.activeMinutes ? 'Goal Hit!' : `${Math.max(0, goals.activeMinutes - todayMinutes)} min left`}
            </strong>
          </div>
        </div>
      </div>
    </section>
  );
}
