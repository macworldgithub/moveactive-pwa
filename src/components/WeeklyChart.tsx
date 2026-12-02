import type { DaySummary } from '../utils/storage';

interface WeeklyChartProps {
  days: DaySummary[];
  targetMinutes: number;
}

export function WeeklyChart({ days, targetMinutes }: WeeklyChartProps) {
  const maxMinutes = Math.max(targetMinutes, ...days.map((d) => d.minutes), 30);

  return (
    <section className="card" aria-label="7 day activity chart">
      <div className="card__header">
        <div>
          <h2>7-Day Momentum</h2>
          <p className="muted">Daily active minutes vs. {targetMinutes}m goal</p>
        </div>
        <span className="chip">
          {days.reduce((sum, d) => sum + d.minutes, 0)} min total
        </span>
      </div>

      <div className="chart-wrap">
        <div
          className="chart-goal-line"
          style={{ bottom: `${Math.min(100, (targetMinutes / maxMinutes) * 100)}%` }}
          title={`Goal: ${targetMinutes} min`}
        />
        <div className="chart-bars">
          {days.map((day) => {
            const heightPct = Math.max(4, Math.round((day.minutes / maxMinutes) * 100));
            const reachedGoal = day.minutes >= targetMinutes;
            return (
              <div key={day.dateISO} className="chart-col">
                <span className="chart-value">{day.minutes > 0 ? `${day.minutes}m` : ''}</span>
                <div className="chart-track">
                  <div
                    className={`chart-bar ${reachedGoal ? 'chart-bar--goal' : ''} ${
                      day.minutes === 0 ? 'chart-bar--empty' : ''
                    }`}
                    style={{ height: `${day.minutes === 0 ? 6 : heightPct}%` }}
                    title={`${day.label}: ${day.minutes} min · ${day.calories} kcal`}
                  />
                </div>
                <span className={`chart-label ${day.label === 'Today' ? 'chart-label--today' : ''}`}>
                  {day.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
